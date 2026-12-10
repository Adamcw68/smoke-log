const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const portal=require('./portaldata.js');
const admin=require('./portaladmin.js');

const TENANT=portal.SAMPLE_TENANT;

function textOf(value){return JSON.stringify(value)}
function rwm(){return portal.demoView('rwm')}

test('portal dates are shown as DD/MM/YYYY and alarm expiry stays MM/YYYY',function(){
  assert.equal(portal.prettyDate('2026-12-09'),'09/12/2026');
  assert.equal(portal.prettyDate('2026-08-12'),'12/08/2026');
  assert.equal(portal.prettyDate(''),'');
});

test('known agencies map onto the four portal logins and a legacy name is kept',function(){
  assert.equal(portal.agencyFromCode('RWY').id,'rwm');
  assert.equal(portal.agencyFromCode('Ray White Yamba').id,'rwm');
  assert.equal(portal.agencyFromCode('Ray White Maclean').code,'Ray White Maclean/Yamba');
  assert.equal(portal.agencyFromCode('Raine & Horne').id,'rh');
  assert.equal(portal.agencyFromCode('R&H').name,'Raine & Horne Maclean/Yamba');
  assert.equal(portal.agencyFromCode('LIFE').code,'Lifestyle Maclean/Yamba');
  assert.equal(portal.agencyFromCode('LIFE').id,'lifestyle');
  assert.equal(portal.agencyFromCode('LJ Hooker Iluka').id,'ljh');
  assert.equal(portal.agencyFromCode('LJH').name,'LJH Iluka');
  assert.equal(portal.agencyFromCode('McKimms').id,'mckimms');
  assert.equal(portal.agencyFromCode('Ray White Grafton').id,'rwg');
  assert.equal(portal.agencyFromCode('Ray White Grafton').code,'Ray White Grafton');
  assert.notEqual(portal.agencyFromCode('Ray White Grafton').id,portal.agencyFromCode('Ray White Maclean').id);
  assert.equal(portal.agencyFromCode('Private Owner').privateOwner,true);
  assert.equal(portal.agencyFromCode('Private').id,'');
  assert.equal(portal.agencyFromCode('Elders').id,'elders');
  assert.equal(portal.agencyFromCode('Elders').code,'Elders Real Estate Clarence Valley');
  assert.equal(portal.agencyFromCode('Dougherty Property').id,'dougherty');
  assert.equal(portal.agencyFromCode('Yamba Valley').id,'yamba-valley');
  assert.equal(portal.agencies().some(function(a){return a.name==='Private Owner'||a.name==='Elders'}),false);
  assert.deepEqual(portal.agencies().map(function(a){return a.name}),['Ray White Maclean/Yamba','Lifestyle Maclean/Yamba','Raine & Horne Maclean/Yamba','LJH Iluka','McKimms Grafton','Ray White Grafton','Dougherty Property Grafton','Elders Real Estate Clarence Valley','Yamba Valley Real Estate']);
  assert.equal(portal.agencyFromCode('LJHooker Iluka').id,'ljh');
  assert.equal(portal.agencyFromCode('LJ Hooker-Iluka').code,'LJH Iluka');
  assert.equal(portal.agencyFromCode('Lifestyle OCR!! junk').id,'lifestyle');
  assert.equal(portal.agencyFromCode('Coast Homes').needsAgency,true);
  assert.equal(portal.agencyFromCode('Coast Homes').id,'');
  assert.equal(portal.agencyFromCode(''),null);
});

test('a building name with @ and a long digit run can be published',function(){
  assert.equal(portal.scrubString('Seaview @ Iluka'),'Seaview at Iluka');
  assert.equal(portal.scrubString('Block 12345678'),'Block 1234567 8');
  assert.equal(portal.scrubString('Call jane.tenant@example.com or 0400 111 222'),'Call or');
  const built=portal.buildPortal([
    {id:'sea',agent:'RWM',addr:'1 Seaview Street, Iluka NSW 2466',street:'1 Seaview Street',town:'Iluka',ident:'Seaview @ Iluka',section:'Permanent',alarms:1,arch:'2026-11-15T01:00:00.000Z',due:'2027-11-15',last:'2025-11-15',tech:'Adam Westerman'},
    {id:'other',agent:'Coast Homes',addr:'9 Other Street, Yamba NSW 2464',street:'9 Other Street',town:'Yamba',ident:'Lot 123456789',section:'Permanent',alarms:0,arch:null}
  ],{
    sea:{agent:'RWM',agentSet:true,addr:'1 Seaview Street, Iluka NSW 2466',ident:'Seaview @ Iluka',tenancy:'Permanent',date:'2026-11-15',done:true,tech:'Adam Westerman',alarms:1,al:[{room:'Hallway @ rear',power:['240v'],sensor:['Photo-Electric'],expiry:'11/2036',yn:{comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'}}]}
  },'2026-11-15','2026-11-15T00:00:00.000Z');
  const job=built.agencies.rwm.jobs.filter(function(row){return row.ident.indexOf('Seaview')===0})[0];
  assert.equal(job.ident,'Seaview at Iluka');
  assert.equal(job.ident.indexOf('@'),-1);
  assert.equal(/[0-9]{8}/.test(JSON.stringify(built.agencies)),false);
  assert.equal(built.agencies.rwm.certificates[0].alarms[0].location.indexOf('@'),-1);
  assert.equal(portal.publishCheck('jobs','rwm',job),'');
  assert.equal(built.needsAgency.length,1);
  assert.equal(built.needsAgency[0].agent,'Coast Homes');
  assert.equal(built.needsAgency[0].ident,'Lot 1234567 89');
  const bad=Object.assign({},job,{ident:'Seaview @ Iluka'});
  assert.equal(portal.publishCheck('jobs','rwm',bad),'identifier contains @');
  const summary=portal.publishSummary({records:4,agencies:1,held:[{label:'9 Other Street',reason:'address contains @'}],needs:built.needsAgency,denied:0,attempted:1});
  assert.equal(summary,'Published 4. Held back 1: 9 Other Street (address contains @). Needs agency: 9 Other Street, Yamba NSW 2464 (Coast Homes)');
  assert.match(portal.publishSummary({records:0,agencies:0,denied:2,attempted:2}),/admins document/);
  assert.equal(portal.publishSummary({records:3,agencies:1}).indexOf('admins'),-1);
});

test('a portal record drops tenant names, phones and emails',function(){
  const sample=portal.demoInput();
  const built=portal.buildPortal(sample.jobs,sample.forms,sample.today,sample.now);
  const raw=textOf(built);
  assert.equal(portal.bundleClean(built).join(';'),'');
  assert.equal(raw.includes(TENANT.name),false);
  assert.equal(raw.includes(TENANT.phone),false);
  assert.equal(raw.includes(TENANT.phone2),false);
  assert.equal(raw.includes(TENANT.email),false);
  assert.equal(raw.includes('0400111222'),false);
  assert.equal(raw.includes('phoneLine'),false);
  assert.equal(raw.includes('"contact"'),false);
  assert.equal(portal.tenantHits(built).length,0);
});

test('each agency sees only its own properties',function(){
  const built=portal.demoPortal();
  const mine=portal.visibleAgency(built,'rwm');
  const theirs=portal.visibleAgency(built,'lifestyle');
  const rh=portal.visibleAgency(built,'rh');
  const mineText=textOf(mine);
  const theirText=textOf(theirs);
  assert.match(mineText,/18 River Street, Maclean NSW 2463/);
  assert.match(mineText,/9 Church Street/);
  assert.doesNotMatch(mineText,/21 Yamba Street/);
  assert.doesNotMatch(mineText,/4 Clarence Street/);
  assert.match(theirText,/21 Yamba Street, Yamba NSW 2464/);
  assert.doesNotMatch(theirText,/River Street, Maclean/);
  assert.equal(theirs.code,'Lifestyle Maclean/Yamba');
  assert.equal(rh.code,'Raine & Horne Maclean/Yamba');
  assert.match(textOf(rh),/4 Clarence Street/);
  assert.equal(portal.visibleAgency(built,'elders').jobs.length,0);
  const addresses=new Set();
  Object.keys(built.agencies).forEach(function(id){
    built.agencies[id].jobs.forEach(function(job){
      const key=id+'|'+job.address;
      assert.equal(job.agencyId,id);
      assert.equal(addresses.has(job.id),false);
      addresses.add(job.id);
    });
  });
});

test('a service stays valid for 12 calendar months, including a leap day',function(){
  assert.equal(portal.addMonths('2026-08-12',12),'2027-08-12');
  assert.equal(portal.addMonths('2026-01-31',12),'2027-01-31');
  assert.equal(portal.addMonths('2024-02-29',12),'2025-02-28');
  assert.equal(portal.addMonths('2023-03-01',12),'2024-03-01');
  const built=portal.buildPortal([
    {id:'leap',agent:'RWM',addr:'1 Leap Street, Yamba NSW 2464',street:'1 Leap Street',town:'Yamba',due:'',last:'',alarms:1,arch:'2024-02-29T01:00:00.000Z'}
  ],{
    leap:{agent:'RWM',addr:'1 Leap Street, Yamba NSW 2464',date:'2024-02-29',done:true,tech:'Adam Westerman',alarms:1,al:[{room:'Hallway',power:['240v'],sensor:['Photo-Electric'],expiry:'02/2034',yn:{comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'}}]}
  },'2024-03-01','2024-03-01T00:00:00.000Z');
  const job=built.agencies.rwm.jobs[0];
  assert.equal(job.due,'2025-02-28');
  assert.equal(built.agencies.rwm.properties[0].due,'2025-02-28');
  assert.equal(portal.complianceStatus({result:'pass',due:job.due,today:'2024-06-01'}),'compliant');
  assert.equal(portal.complianceStatus({result:'pass',due:job.due,today:'2025-03-01'}),'overdue');
});

test('compliance is compliant, due soon, overdue or failed',function(){
  const today='2026-11-13';
  assert.equal(portal.complianceStatus({result:'pass',due:'2027-08-12',today:today}),'compliant');
  assert.equal(portal.complianceStatus({result:'replace',due:'2027-07-01',today:today}),'compliant');
  assert.equal(portal.complianceStatus({result:'pass',due:'2026-11-20',today:today}),'due soon');
  assert.equal(portal.complianceStatus({result:'pass',due:'2026-09-01',today:today}),'overdue');
  assert.equal(portal.complianceStatus({result:'fail',due:'2027-10-02',today:today}),'failed');
  assert.notEqual(portal.complianceStatus({result:'',due:'2027-08-12',today:today}),'compliant');
  const view=rwm();
  const by=Object.fromEntries(view.properties.map(function(p){return [p.address,p]}));
  assert.equal(by['18 River Street, Maclean NSW 2463'].compliance,'compliant');
  assert.equal(by['6 Wharf Street, Maclean NSW 2463'].compliance,'due soon');
  assert.equal(by['42 Cameron Street, Maclean NSW 2463'].compliance,'overdue');
  assert.equal(by['9 Church Street, Maclean NSW 2463'].compliance,'failed');
  assert.equal(by['15 Short Street, Townsend NSW 2463'].compliance,'compliant');
  assert.equal(by['3 Union Street, Maclean NSW 2463'].compliance,'compliant');
  const counts=portal.counts(view.properties);
  assert.equal(counts.properties,6);
  assert.equal(counts.compliant,3);
  assert.equal(counts['due soon'],1);
  assert.equal(counts.overdue,1);
  assert.equal(counts.failed,1);
});

test('jobs keep status and dates and leave out the tenant',function(){
  const view=rwm();
  const wharf=view.jobs.filter(function(j){return j.address.indexOf('6 Wharf')===0});
  const booked=wharf.filter(function(j){return j.status==='booked'})[0];
  const done=wharf.filter(function(j){return j.status==='completed'})[0];
  assert.ok(booked&&done);
  assert.equal(booked.appointment,'2026-11-20');
  assert.equal(booked.appointmentTime,'09:30');
  assert.equal(booked.result,'');
  assert.equal(done.serviceDate,'2025-11-20');
  assert.equal(done.result,'pass');
  assert.equal(textOf(booked).includes(TENANT.name),false);
  const cameron=view.jobs.filter(function(j){return j.address.indexOf('42 Cameron')===0})[0];
  assert.equal(cameron.status,'upcoming');
  assert.equal(cameron.appointment,'');
  assert.equal(cameron.priorDate,'2025-09-01');
  const church=view.certificates.filter(function(c){return c.address.indexOf('9 Church')===0})[0];
  assert.equal(church.result,'fail');
  assert.equal(church.alarms[1].result,'fail');
  assert.equal(church.alarms[1].power,'9v');
  assert.equal(church.alarms[1].location,'Ceiling, Lounge');
  assert.equal(church.alarms[1].expiry,'10/2026');
  const replaced=view.certificates.filter(function(c){return c.address.indexOf('15 Short')===0})[0];
  assert.equal(replaced.result,'replace');
  assert.equal(replaced.alarms[0].result,'replace');
  assert.equal(replaced.alarms[0].expiry,'07/2036');
  const river=view.certificates.filter(function(c){return c.address.indexOf('18 River')===0})[0];
  assert.deepEqual(river.alarms.map(function(a){return a.location}),['Ceiling, Hallway','Ceiling, Bedroom 1']);
  assert.deepEqual(river.alarms.map(function(a){return a.type}),['Photo-Electric','Photo-Electric']);
  assert.deepEqual(river.alarms.map(function(a){return a.power}),['240v','Lithium']);
  assert.ok(river.alarms.every(function(a){return a.expiry==='08/2031'&&a.result==='pass'}));
  assert.match(river.statement,/Adam Westerman/);
  assert.match(river.statement,/does not include tenant names/);
});

test('a later booking keeps the completed visit',function(){
  const view=rwm();
  const remote=view.jobs.filter(function(j){return j.status==='completed'});
  const local=Object.assign({},view,{jobs:view.jobs.filter(function(j){return j.status!=='completed'}),certificates:[],retractCertificates:[]});
  const stale=view.jobs.filter(function(j){return j.status==='booked'&&j.address.indexOf('3 Union')===0})[0];
  const plan=portal.planWrites(local,remote.concat([Object.assign({},stale,{id:'old-booking',status:'booked'})]),'2026-11-13');
  assert.ok(plan.deleteJobIds.indexOf('old-booking')>=0);
  assert.ok(plan.jobs.every(function(j){return j.status!=='completed'}));
  const church=plan.properties.filter(function(p){return p.address.indexOf('9 Church')===0})[0];
  assert.equal(church.compliance,'failed');
  const undone=portal.buildPortal([{id:'river',agent:'RWM',addr:'18 River Street, Maclean NSW 2463',street:'18 River Street',town:'Maclean',due:'2027-08-12',arch:null}],{river:{agent:'RWM',addr:'18 River Street, Maclean NSW 2463',date:'2026-08-12',done:false,alarms:2,al:[]}},'2026-11-13','2026-11-13T00:00:00.000Z');
  assert.ok(undone.agencies.rwm.retractCertificates.indexOf(undone.agencies.rwm.jobs[0].propertyId+'-2026-08-12')>=0);
  assert.equal(undone.agencies.rwm.certificates.length,0);
});

test('a finished job keeps a blank technician blank on the service report',function(){
  const job={id:'plain',agent:'RWM',addr:'2 Sample Street, Yamba NSW 2464',street:'2 Sample Street',town:'Yamba',ident:'',last:'',alarms:1,arch:null,tech:''};
  const form={agent:'RWM',addr:job.addr,date:'',done:true,tech:'',alarms:1,al:[{room:'Hallway',power:['240v'],sensor:['Photo-Electric'],expiry:'',yn:{comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'}}]};
  const cert=portal.localCertificate(job,form);
  assert.equal(cert.tech,'');
  assert.equal(cert.date,'');
  assert.equal(cert.ident,'');
  assert.equal(cert.lastInspection,'');
  assert.equal(cert.alarms[0].power,'240v');
  assert.equal(JSON.stringify(cert).includes('Adam Westerman'),false);
  assert.equal(portal.localCertificate(job,Object.assign({},form,{done:false})),null);
  const owned=portal.localCertificate({id:'own',agent:'Private Owner',addr:'7 Owner Street, Yamba NSW 2464',arch:null,tech:'Craig Robinson'},{agent:'Private Owner',addr:'7 Owner Street, Yamba NSW 2464',done:true,tech:'Craig Robinson',date:'2026-08-12',alarms:0,al:[]});
  assert.equal(owned.agencyCode,'Private Owner');
  assert.equal(owned.tech,'Craig Robinson');
});

test('expiry is MM/YYYY and a blank agency is not published',function(){
  assert.equal(portal.expiryOf('8/2031'),'08/2031');
  assert.equal(portal.expiryOf('2031-08'),'08/2031');
  assert.equal(portal.expiryOf('11/30'),'');
  assert.equal(portal.expiryOf('0400 111 222'),'');
  const built=portal.buildPortal([{id:'x',agent:'',addr:'1 Test Street, Yamba NSW 2464',contact:'Jane Tenant',p1:'0400 111 222'}],{},'2026-11-13','2026-11-13T00:00:00.000Z');
  assert.deepEqual(built.agencies,{});
  const owned=portal.buildPortal([{id:'own',agent:'Private Owner',addr:'7 Owner Street, Yamba NSW 2464',contact:'Jane Tenant',p1:'0400 111 222',owner:'Pat Owner'}],{own:{agent:'Private Owner',addr:'7 Owner Street, Yamba NSW 2464',date:'2026-08-12',done:true,alarms:1,al:[]}},'2026-11-13','2026-11-13T00:00:00.000Z');
  assert.deepEqual(owned.agencies,{});
  assert.equal(JSON.stringify(owned).includes('Jane Tenant'),false);
  assert.equal(JSON.stringify(owned).includes('Pat Owner'),false);
});

test('rules lists match the published keys',function(){
  const rules=fs.readFileSync('firestore.rules','utf8');
  function listed(marker){
    const line=rules.split('\n').filter(function(row){return row.indexOf(marker+': ')>=0})[0];
    return line.split(': ')[1].trim().split(',');
  }
  assert.deepEqual(listed('portal-property-keys'),portal.PROPERTY_KEYS);
  assert.deepEqual(listed('portal-job-keys'),portal.JOB_KEYS);
  assert.deepEqual(listed('portal-certificate-keys'),portal.CERT_KEYS);
  const built=portal.demoPortal();
  Object.keys(built.agencies).forEach(function(id){
    built.agencies[id].properties.forEach(function(row){assert.equal(portal.sameKeys(row,portal.PROPERTY_KEYS),true)});
    built.agencies[id].jobs.forEach(function(row){assert.equal(portal.sameKeys(row,portal.JOB_KEYS),true)});
    built.agencies[id].certificates.forEach(function(row){
      assert.equal(portal.sameKeys(row,portal.CERT_KEYS),true);
      assert.ok(row.statement.length<900);
      row.alarms.forEach(function(alarm){assert.equal(portal.sameKeys(alarm,portal.ALARM_KEYS),true)});
    });
  });
});

test('password fields start hidden and the eye button does not submit the form',function(){
  const html=portal.passwordField({id:'password',name:'password',autocomplete:'current-password',required:true});
  assert.match(html,/type="password"/);
  assert.match(html,/id="password"/);
  assert.match(html,/name="password"/);
  assert.match(html,/autocomplete="current-password"/);
  assert.match(html,/aria-label="Show password"/);
  assert.match(html,/type="button"/);
  assert.doesNotMatch(html,/type="submit"/);
  const admin=portal.passwordField({id:'portalpass',autocomplete:'new-password',value:'Secret&<>"'});
  assert.match(admin,/id="portalpass"/);
  assert.match(admin,/autocomplete="new-password"/);
  assert.match(admin,/value="Secret&amp;&lt;&gt;&quot;"/);
  assert.match(fs.readFileSync('portal/app.js','utf8'),/passwordField\(\{id:'password'/);
  assert.match(fs.readFileSync('portaladmin.js','utf8'),/passwordField\(\{id:'portalpass'/);
  assert.match(fs.readFileSync('portal/app.css','utf8'),/\.pweye\{[^}]*width:44px/);
});

test('the service worker leaves the portal alone and does not clear site data',function(){
  const sw=fs.readFileSync('sw.js','utf8');
  const html=fs.readFileSync('index.html','utf8');
  assert.match(sw,/ccsa-v2\.66\.1-20261210/);
  assert.match(sw,/requests\.js/);
  assert.match(sw,/portaldata\.js/);
  assert.ok(sw.includes('if(/\\/portal(?:\\/|$)/.test(u.pathname))return;'));
  assert.doesNotMatch(sw,/indexedDB\.deleteDatabase|localStorage\.clear|caches\.keys\(\)\.then\(k=>Promise\.all\(k\.map/);
  assert.match(html,/APP_VERSION='2\.66\.1 \(20261210\)'/);
  assert.match(html,/portaladmin\.js/);
  assert.match(html,/portalNudge/);
});

test('setup steps name the console work and the admin panel does not show a tenant',function(){
  const steps=portal.setupSteps('uid-adam','adamcw68.github.io');
  assert.match(steps,/ccsa-smoke-log/);
  assert.match(steps,/Email\/Password/);
  assert.match(steps,/Authorized domains/);
  assert.match(steps,/adamcw68\.github\.io/);
  assert.match(steps,/admins/);
  assert.match(steps,/uid-adam/);
  assert.match(steps,/firestore:rules/);
  assert.match(steps,/Storage is not used/);
  assert.match(steps,/Google Calendar/);
  assert.match(portal.authError('auth/unauthorized-domain','adamcw68.github.io'),/adamcw68\.github\.io/);
  assert.match(portal.authError('auth/operation-not-allowed','adamcw68.github.io'),/Email\/Password/);
  const html=admin.panelHTML();
  assert.match(html,/Agency portal/);
  assert.match(html,/Open agency portal/);
  assert.match(html,/Email\/Password/);
  assert.match(html,/adamcw68\.github\.io/);
  assert.doesNotMatch(html,/Jane Tenant|0400 111 222|jane\.tenant@example\.com/);
  assert.doesNotMatch(fs.readFileSync('portaladmin.js','utf8'),/Other agency/);
  assert.match(fs.readFileSync('index.html','utf8'),/function agentSelect/);
  assert.match(fs.readFileSync('index.html','utf8'),/agencyChoices/);
});

test('an admin login sees every agency and an agent login stays on one agency',function(){
  assert.equal(portal.portalRole(true,null),'admin');
  assert.equal(portal.portalRole(true,{role:'agent',agencyId:'rwm',disabled:false}),'admin');
  assert.equal(portal.portalRole(false,{role:'agent',agencyId:'lifestyle',disabled:false}),'agent');
  assert.equal(portal.portalRole(false,{role:'agent',agencyId:'rwm',disabled:true}),'disabled');
  assert.equal(portal.portalRole(false,null),'unlinked');
  const ids=portal.agencies().map(function(a){return a.id});
  assert.deepEqual(ids,['rwm','lifestyle','rh','ljh','mckimms','rwg','dougherty','elders','yamba-valley']);
  assert.equal(ids.indexOf('private'),-1);
  const built=portal.demoPortal();
  const parts=['rwm','lifestyle','rh'].map(function(id){
    const bucket=built.agencies[id];
    return {jobs:bucket.jobs,certificates:bucket.certificates,properties:portal.rollup(bucket.jobs,built.today,bucket)};
  });
  const all=portal.stackAgency(parts);
  assert.equal(all.name,'All agencies');
  assert.ok(all.jobs.length>parts[0].jobs.length);
  const text=JSON.stringify(all);
  assert.equal(text.includes('Jane Tenant'),false);
  assert.equal(text.includes('0400 111 222'),false);
  assert.equal(text.toLowerCase().includes('xero'),false);
  const app=fs.readFileSync('portal/app.js','utf8');
  assert.equal(/xero/i.test(app),false);
  assert.match(app,/Sign in with Google/);
  assert.match(app,/admins/);
  const rules=fs.readFileSync('firestore.rules','utf8');
  assert.match(rules,/allow read: if portalKind\(kind\) && \(isAdmin\(\) \|\| ownsAgency\(agencyId\)\)/);
  assert.match(rules,/allow get: if signedIn\(\) && \(request\.auth\.uid == uid \|\| isAdmin\(\)\)/);
  const cfg=require('./firebase-config.js');
  assert.equal(cfg.authDomainFor('adamcw68.github.io','ccsa-smoke-log.firebaseapp.com'),'ccsa-smoke-log.firebaseapp.com');
  assert.equal(cfg.authDomainFor('ccsa-smoke-log.firebaseapp.com','ccsa-smoke-log.firebaseapp.com'),'ccsa-smoke-log.firebaseapp.com');
});
