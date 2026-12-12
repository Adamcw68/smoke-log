const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
require('./transfer.js');
const sync=require('./livesync.js');

function job(id,over){
  return Object.assign({id:id,addr:id+' Street, Yamba NSW 2464',agent:'RWY',svc:'2026-12-04T09:00:00+11:00',order:1},over||{});
}
function doneForm(over){
  return Object.assign({done:true,doneAt:'2026-12-10T04:00:00.000Z',updated:'2026-12-10T04:00:00.000Z',rev:2,date:'2026-12-10',comments:'Hallway',alarms:1,al:[]},over||{});
}
function stubForm(over){
  return Object.assign({done:false,updated:'2026-12-11T01:00:00.000Z',rev:1,date:'2026-12-04',comments:'',alarms:1,al:[]},over||{});
}

test('a job-only change does not write the form, and a less complete form is not written',function(){
  const form=doneForm();
  const remote={job:job('a',{svc:'2026-12-04T09:00:00+11:00'}),form:form};
  const jobOnly=sync.planJobWrite(job('a',{svc:'2026-12-11T09:00:00+11:00'}),form,remote);
  assert.equal(jobOnly.includeForm,false);
  assert.equal(jobOnly.jobOnly,true);
  assert.equal(jobOnly.downgrade,false);
  const built=sync.buildJobWrite(job('a',{svc:'2026-12-11T09:00:00+11:00'}),form,remote,{deviceId:'dev-phone',appVersion:'2.67.0 (20261210)',writtenAt:'server-time',updated:'2026-12-11T00:00:00.000Z'});
  assert.equal(built.merge,true);
  assert.equal(built.body.form,undefined);
  assert.equal(built.body.deviceId,'dev-phone');
  assert.equal(built.body.appVersion,'2.67.0 (20261210)');
  assert.equal(built.body.writtenAt,'server-time');
  assert.equal(built.body.job.svc,'2026-12-11T09:00:00+11:00');
  const stale=sync.planJobWrite(job('a'),stubForm({updated:null}),{job:job('a'),form:doneForm()});
  assert.equal(stale.includeForm,false);
  assert.equal(stale.downgrade,true);
  assert.equal(stale.flip,true);
  const untick=sync.planJobWrite(job('a'),stubForm({updated:'2026-12-11T02:00:00.000Z',rev:3}),{job:job('a'),form:doneForm()});
  assert.equal(untick.includeForm,true);
  assert.equal(untick.flip,true);
  const src=fs.readFileSync('livesync.js','utf8');
  assert.match(src,/runTransaction/);
  assert.match(src,/serverTimestamp/);
  assert.match(src,/merge:\s*true/);
  assert.match(src,/flushAllowed\(pulledUid,listenerUid/);
});

test('flush waits for the first pull and a finished worksheet is not left looking synced',function(){
  assert.equal(sync.flushAllowed('','','uid'),false);
  assert.equal(sync.flushAllowed('','uid','uid'),false);
  assert.equal(sync.flushAllowed('other','uid','uid'),false);
  assert.equal(sync.flushAllowed('uid','','uid'),true);
  assert.equal(sync.flushAllowed('uid','uid','uid'),true);
  assert.equal(sync.flushAllowed('uid','uid',''),false);
  assert.equal(sync.statusLabel({configured:true,user:{uid:'u'},phase:'synced',pendingJobs:27}),'27 worksheets waiting to sync');
  assert.equal(sync.statusLabel({configured:true,user:{uid:'u'},phase:'synced',pendingJobs:0}),'Synced');
  const panel=sync.panelHTML({configured:true,user:{email:'adam@example.com',uid:'u'},phase:'offline',pendingJobs:27,error:'27 worksheets are still only on this device. They will sync when the connection is back.'});
  assert.match(panel,/27 worksheets waiting to sync/);
  assert.match(panel,/id="syncnow"/);
  assert.match(panel,/still only on this device/);
  const done={done:true,doneAt:'2026-12-11T04:00:00.000Z',updated:'2026-12-11T04:00:00.000Z',rev:3,date:'2026-12-11',alarms:1,al:[{yn:{cleaned:'Yes'}}]};
  const stub={done:false,updated:'2026-12-08T00:00:00.000Z',date:'2026-12-04',alarms:1,al:[]};
  const job={id:'a',addr:'1 Circle St, Yamba NSW 2464',agent:'RWY'};
  const pushed=sync.reconcile(
    {jobs:[Object.assign({},job,{updated:'2026-12-11T04:00:00.000Z'})],forms:{a:done},photos:[],tombstones:[]},
    {jobs:[Object.assign({},job,{updated:'2026-12-08T00:00:00.000Z'})],forms:{a:stub},photos:[],tombstones:[]}
  );
  assert.equal(pushed.forms.a.done,true);
  assert.equal(pushed.forms.a.doneAt,'2026-12-11T04:00:00.000Z');
  assert.ok(pushed.pushJobs.indexOf('a')>=0);
  const kept=sync.reconcile(
    {jobs:[job],forms:{a:stub},photos:[],tombstones:[]},
    {jobs:[Object.assign({},job,{updated:'2026-12-11T04:00:00.000Z'})],forms:{a:done},photos:[],tombstones:[]}
  );
  assert.equal(kept.forms.a.done,true);
  assert.equal(kept.pushJobs.indexOf('a'),-1);
  const held=sync.drainOps([{op:'job',id:'a'}],false);
  assert.equal(held.send.length,0);
  assert.equal(sync.drainOps(held.keep,true).send.length,1);
  const src=fs.readFileSync('livesync.js','utf8');
  assert.match(src,/visibilitychange/);
  assert.match(src,/function syncNow/);
  const rules=fs.readFileSync('firestore.rules','utf8');
  assert.match(rules,/function stickyWorksheet/);
  assert.match(rules,/function jobAudit/);
  assert.match(rules,/match \/users\/\{userId\}\/jobs\/\{jobId\}/);
  assert.match(rules,/appVersion/);
  const sw=fs.readFileSync('sw.js','utf8');
  assert.match(sw,/fetch\(e\.request\)\.then/);
  assert.match(sw,/\\\.\(html\|js\)\$/);
});

test('three completed jobs are not marked not-done by one sync',function(){
  const jobs=[job('a'),job('b'),job('c')];
  const localForms={a:doneForm(),b:doneForm(),c:doneForm()};
  const remoteForms={a:stubForm(),b:stubForm(),c:stubForm()};
  const out=sync.reconcile(
    {jobs:jobs,forms:localForms,photos:[],tombstones:[]},
    {jobs:jobs,forms:remoteForms,photos:[],tombstones:[]}
  );
  assert.equal(out.blocked,true);
  assert.match(out.warning,/3 completed jobs/);
  assert.match(out.warning,/kept on this phone/);
  assert.equal(out.forms.a.done,true);
  assert.equal(out.forms.b.done,true);
  assert.equal(out.forms.c.done,true);
  assert.ok(out.forms.a.doneAt);
  const two=sync.reconcile(
    {jobs:[job('a'),job('b')],forms:{a:doneForm(),b:doneForm()},photos:[],tombstones:[]},
    {jobs:[job('a'),job('b')],forms:{a:stubForm(),b:stubForm()},photos:[],tombstones:[]}
  );
  assert.equal(two.blocked,false);
  assert.equal(two.forms.a.done,false);
  assert.equal(two.forms.b.done,false);
});

test('archive and done changes stamp the worksheet revision',function(){
  const html=fs.readFileSync('index.html','utf8');
  assert.match(html,/f\.rev=\(\+f\.rev\|\|0\)\+1/);
  assert.match(html,/function finishOnArchive\(ids\)\{[\s\S]*touch\(id\)/);
  assert.match(html,/function undoArch\(prev,msg\)\{[\s\S]*touch\(id\)/);
  assert.match(html,/guardSnapshot:guardSnapshot/);
  assert.match(html,/saveSyncBackup\('downgrade-guard'\)/);
  assert.match(html,/appVersion:APP_VERSION/);
});
