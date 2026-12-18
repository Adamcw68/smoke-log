const test=require('node:test');
const assert=require('node:assert/strict');
const portal=require('./portaldata.js');
const certs=require('./certificate.js');

function find(address){
  const view=portal.demoView('rwm');
  return view.certificates.filter(function(c){return c.address.indexOf(address)===0})[0];
}

test('a service report matches the agency layout and leaves the tenant off',function(){
  const cert=find('18 River');
  const view=certs.viewModel(Object.assign({},cert,{contact:'Jane Tenant',p1:'0400 111 222',postal:'0400 111 222\njane.tenant@example.com\nPO Box 1'}));
  assert.equal(view.title,'SERVICE REPORT');
  assert.equal(view.brand,'Clarence Coast Smoke Alarms');
  assert.equal(view.phone,'0412 092 233');
  assert.equal(view.attention,'c/- Ray White Maclean/Yamba');
  assert.doesNotMatch(view.complianceLead,/All alarms installed or serviced/);
  assert.doesNotMatch(view.legend,/Hardwired Alarm, Replaceable Battery/);
  assert.doesNotMatch(view.batteryNote,/New batteries have been installed in all alarms/);
  assert.deepEqual(view.postal,['PO Box 1']);
  assert.equal(view.reportDate,'12/08/2026');
  assert.equal(view.serviceAddress,'18 River Street, Maclean NSW 2463');
  assert.equal(view.serviceReason,'Subscription Service');
  assert.equal(view.inspector,'Adam Westerman');
  assert.equal(view.lastInspection,'12/08/2025');
  assert.equal(view.compliant,true);
  assert.equal(view.alarms[0].product,'240V Photoelectric Alarm');
  assert.equal(view.alarms[0].location,'Hallway');
  assert.equal(view.alarms[0].expiry,'08/2031');
  assert.equal(view.alarms[0].action,'Serviced');
  assert.equal(view.alarms[0].reason,'Annual Maintenance');
  assert.equal(view.alarms[1].product,'Lithium Battery Photoelectric Alarm');
  assert.equal(view.alarms[1].location,'Bedroom 1');
  assert.equal(view.alarms[1].action,'Serviced');
  assert.match(view.complianceLead,/Clarence Coast Smoke Alarms/);
  assert.ok(view.laws.some(function(law){return law.indexOf('Australian Standard 3786')>=0}));
  const bytes=certs.buildCertificatePdf(cert);
  const text=certs.pdfText(bytes);
  assert.match(text,/^%PDF-1\.4/);
  assert.match(text,/SERVICE REPORT/);
  assert.match(text,/Clarence Coast Smoke Alarms/);
  assert.match(text,/0412 092 233/);
  assert.match(text,/c\/- Ray White Maclean\/Yamba/);
  assert.match(text,/0\.94 0\.18 0\.20/);
  assert.match(text,/\/Subtype \/Image/);
  assert.equal(text.includes('(CC) Tj'),false);
  assert.equal(text.includes('(v) Tj'),false);
  assert.match(text,/ c\n/);
  assert.equal(text.includes(' arc\n'),false);
  assert.match(text,/Report Date: 12\/08\/2026/);
  assert.match(text,/Valid until: 12\/08\/2027/);
  assert.match(text,/SERVICE DETAILS/);
  assert.match(text,/18 River Street, Maclean NSW 2463/);
  assert.match(text,/Subscription Service/);
  assert.match(text,/Adam Westerman/);
  assert.match(text,/12\/08\/2025/);
  assert.match(text,/240V Photoelectric Alarm/);
  assert.match(text,/Hallway/);
  assert.match(text,/08\/2031/);
  assert.match(text,/Serviced/);
  assert.match(text,/Annual Maintenance/);
  assert.match(text,/Building Legislation Amendment/);
  assert.match(text,/Australian Standard 3786/);
  assert.match(text,/a new battery was fitted on this visit/);
  assert.match(text,/240V: mains-powered \\\(hard-wired\\\), battery can be changed/);
  assert.match(text,/240V lithium: mains-powered \\\(hard-wired\\\)/);
  assert.equal(/\bHW\b/.test(text),false);
  assert.equal(text.includes('All alarms installed or serviced'),false);
  assert.match(text,/0\.94 0\.18 0\.20/);
  assert.equal(text.includes('Smoke Alarms Australia'),false);
  assert.equal(text.includes('SMOKE ALARMS AUSTRALIA'),false);
  assert.equal(text.includes('Jane Tenant'),false);
  assert.equal(text.includes('0400 111 222'),false);
  assert.equal(text.includes('jane.tenant@example.com'),false);
  const owned=certs.viewModel({agencyCode:'Private Owner',address:'7 Owner Street, Yamba NSW 2464',date:'2026-08-12',owner:'Pat Owner',contact:'Jane Tenant',alarms:[]});
  assert.equal(owned.attention,'Attention: Pat Owner');
  assert.equal(owned.attention.includes('c/-'),false);
  const unnamed=certs.viewModel({agencyCode:'Private',address:'7 Owner Street, Yamba NSW 2464',date:'2026-08-12',contact:'Jane Tenant',alarms:[]});
  assert.equal(unnamed.attention,'Attention: The owner');
  const mains=certs.viewModel({agencyCode:'RWM',address:'1 Sample Street, Yamba NSW 2464',date:'2026-08-12',tech:'Craig Robinson',alarms:[{n:1,location:'Hallway',type:'Photo-Electric',power:'240v, Lithium',expiry:'08/2036',result:'pass'}]});
  assert.equal(mains.alarms[0].product,'240V Lithium Photoelectric Alarm');
  assert.equal(mains.inspector,'Craig Robinson');
  assert.match(mains.legend,/240V lithium: mains-powered \(hard-wired\), sealed battery/);
  assert.equal(/\bHW\b/.test(mains.legend+mains.alarms[0].product),false);
  const blank=certs.viewModel({agencyCode:'RWM',address:'1 Sample Street, Yamba NSW 2464',tech:'',ident:'',date:'',lastInspection:'',alarms:[]});
  assert.equal(blank.inspector,'');
  assert.equal(blank.jobNumber,'');
  assert.equal(blank.reportDate,'');
  assert.equal(blank.lastInspection,'');
  assert.equal(JSON.stringify(unnamed).includes('Jane Tenant'),false);
  const ownedPdf=certs.pdfText(certs.buildCertificatePdf({agencyCode:'Private Owner',address:'7 Owner Street, Yamba NSW 2464',date:'2026-08-12',owner:'0400 111 222',tech:'Adam Westerman',alarms:[{n:1,location:'Hallway',type:'Photo-Electric',power:'240v',expiry:'08/2031',result:'pass'}]}));
  assert.match(ownedPdf,/Attention: The owner/);
  assert.equal(ownedPdf.includes('c/-'),false);
  assert.equal(ownedPdf.includes('Private Owner'),false);
  const dueCert=certs.complianceModel(cert,{due:'2028-01-01'});
  assert.equal(dueCert.title,'COMPLIANCE CERTIFICATE');
  assert.equal(dueCert.validUntil,'12/08/2027');
  assert.equal(view.validUntil,'12/08/2027');
  assert.equal(certs.complianceModel({date:'2024-02-29',alarms:[{result:'pass'}]}).validUntil,'28/02/2025');
  assert.equal(certs.complianceModel({date:'2026-01-31',alarms:[{result:'pass'}]}).validUntil,'31/01/2027');
  const dueText=certs.pdfText(certs.buildCompliancePdf(cert,{due:'2027-08-12'}));
  assert.match(dueText,/COMPLIANCE CERTIFICATE/);
  assert.match(dueText,/SERVICE DETAILS/);
  assert.match(dueText,/Valid until/);
  assert.match(dueText,/12\/08\/2027/);
  assert.match(dueText,/240V Photoelectric Alarm/);
  assert.match(dueText,/240V: mains-powered \\\(hard-wired\\\), battery can be changed/);
  assert.match(dueText,/Clarence Coast Smoke Alarms/);
  assert.match(dueText,/0412 092 233/);
  assert.equal(dueText.includes('01/01/2028'),false);
  assert.equal(dueText.includes('Adam Westerman'),false);
  assert.equal(dueText.includes('Inspected by'),false);
  const ownedCompliance=certs.pdfText(certs.buildCompliancePdf({agencyCode:'Private Owner',address:'7 Owner Street, Yamba NSW 2464',date:'2026-08-12',owner:'Pat Owner',tech:'Adam Westerman',contact:'Jane Tenant',p1:'0400 111 222',alarms:[{n:1,location:'Hallway',type:'Photo-Electric',power:'240v',expiry:'08/2031',result:'pass'}]}));
  assert.match(ownedCompliance,/Attention: Pat Owner/);
  assert.match(ownedCompliance,/Valid until: 12\/08\/2027/);
  assert.match(ownedCompliance,/240V Photoelectric Alarm/);
  assert.equal(ownedCompliance.includes('c/-'),false);
  assert.equal(ownedCompliance.includes('Adam Westerman'),false);
  assert.equal(ownedCompliance.includes('Jane Tenant'),false);
  assert.equal(ownedCompliance.includes('0400 111 222'),false);
  const html=require('fs').readFileSync('index.html','utf8');
  assert.match(html,/id="ccopen">Compliance certificate/);
  assert.match(html,/h\.startsWith\('compliance\/'\)/);
  assert.match(dueText,/fitted or checked every alarm/);
  assert.equal(dueText.includes('Jane Tenant'),false);
  assert.equal(dueText.includes('Smoke Alarms Australia'),false);
  const failed=certs.complianceModel(find('9 Church'),{due:'2027-10-02'});
  assert.equal(failed.validUntil,'');
  assert.match(failed.statement,/did not pass the checks/);
  assert.equal(certs.fileName(cert),'18 River Street Maclean - Service report.pdf');
  assert.equal(certs.complianceFileName(cert),'18 River Street Maclean - Compliance certificate.pdf');
  assert.match(text,/\/F2 16 Tf/);
  assert.match(text,/18 River Street, Maclean NSW 2463/);
  const start=text.match(/startxref\n(\d+)/);
  assert.equal(text.slice(+start[1],+start[1]+4),'xref');
});

test('replace and fail are printed and a long visit stays a valid PDF',function(){
  const replaced=find('15 Short');
  const failed=find('9 Church');
  const replaceText=certs.pdfText(certs.buildCertificatePdf(replaced));
  const failText=certs.pdfText(certs.buildCertificatePdf(failed));
  assert.match(replaceText,/Replaced/);
  assert.match(replaceText,/07\/2036/);
  assert.match(failText,/Failed/);
  assert.equal(failText.includes('fitted or checked every alarm'),false);
  assert.equal(failText.includes('All alarms installed or serviced'),false);
  assert.match(failText,/Lounge/);
  assert.match(failText,/9V Photoelectric Alarm/);
  assert.match(failText,/10\/2026/);
  assert.equal(failText.includes('0400 111 222'),false);
  const alarms=[];
  for(let i=0;i<30;i++)alarms.push({n:i+1,location:'Ceiling, Bedroom '+(i+1)+' near the long hallway outside the laundry and beside the stair',type:'Photo-Electric',power:'240v',expiry:'08/2031',result:i===4?'fail':'pass'});
  const many=Object.assign({},failed,{alarms:alarms,result:'fail',statement:failed.statement});
  const manyText=certs.pdfText(certs.buildCertificatePdf(many));
  assert.match(manyText,/^%PDF-1\.4/);
  assert.match(manyText,/Bedroom 30/);
  assert.match(manyText,/continued/);
  assert.equal((manyText.match(/endobj/g)||[]).length>=6,true);
});

test('a day export is a worksheets PDF and a separate certificates PDF',function(){
  const passYn={comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'};
  const alarm=function(extra){return Object.assign({room:'Hallway',power:['240v'],sensor:['Photo-Electric'],manufacturer:'Brooks',model:'PE123',expiry:'8/2031',yn:passYn},extra||{})};
  const jobs=[
    {id:'late',agent:'Ray White Maclean/Yamba',addr:'4 Afternoon Street, Yamba NSW 2464',section:'Permanent',svc:'2026-08-12T14:00:00',order:2,row:2,contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'early',agent:'Lifestyle Maclean/Yamba',addr:'1 Morning Street, Maclean NSW 2463',section:'Holiday',svc:'2026-08-12T09:00:00',order:1,row:1,contact:'Jane Tenant',p1:'0400 111 222',tech:'Adam Westerman'},
    {id:'own',agent:'Private Owner',addr:'7 Owner Street, Yamba NSW 2464',section:'Permanent',svc:'2026-08-12T11:00:00',order:3,row:3,contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'open',agent:'Ray White Maclean/Yamba',addr:'8 Unfinished Street, Yamba NSW 2464',svc:'2026-08-12T10:00:00',order:4,row:4},
    {id:'other',agent:'Ray White Maclean/Yamba',addr:'2 Other Day Street, Yamba NSW 2464',svc:'2026-08-13T09:00:00',order:1,row:1},
    {id:'fail',agent:'Ray White Maclean/Yamba',addr:'9 Church Street, Maclean NSW 2463',section:'Permanent',svc:'2026-08-12T15:30:00',order:5,row:5,tech:'Adam Westerman'}
  ];
  const forms={
    late:{done:true,agent:'Ray White Maclean/Yamba',agentSet:true,tenancy:'Permanent',addr:jobs[0].addr,date:'2026-08-12',tech:'Adam Westerman',alarms:1,comments:'0400 111 222\nBattery changed',al:[alarm()]},
    early:{done:true,agent:'Lifestyle Maclean/Yamba',agentSet:true,tenancy:'Holiday',addr:jobs[1].addr,date:'2026-08-12',tech:'Adam Westerman',alarms:1,al:[alarm({power:['HW']})]},
    own:{done:true,agent:'Private Owner',agentSet:true,tenancy:'Permanent',addr:jobs[2].addr,date:'2026-08-12',tech:'Adam Westerman',alarms:1,al:[alarm()]},
    open:{done:false,agent:'Ray White Maclean/Yamba',addr:jobs[3].addr,date:'2026-08-12',tech:'Adam Westerman',alarms:1,al:[alarm()]},
    other:{done:true,agent:'Ray White Maclean/Yamba',addr:jobs[4].addr,date:'2026-08-13',tech:'Adam Westerman',alarms:1,al:[alarm()]},
    fail:{done:true,agent:'Ray White Maclean/Yamba',addr:jobs[5].addr,date:'2026-08-12',tech:'Adam Westerman',alarms:1,al:[alarm({yn:{comply:'No',located:'Yes',button:'Yes',affixed:'Yes'}})]}
  };
  const plan=certs.dayPlan(jobs,forms,{date:'2026-08-12',agency:''});
  assert.equal(plan.worksheetFile,'CCSA-worksheets-2026-08-12.pdf');
  assert.equal(plan.certificateFile,'CCSA-certificates-2026-08-12.pdf');
  assert.deepEqual(plan.worksheets.map(function(item){return item.id}),['early','own','late','fail']);
  assert.deepEqual(plan.certificates.map(function(item){return item.id}),['early','own','late']);
  assert.deepEqual(plan.notes.map(function(item){return item.id+':'+item.reason}),['fail:No compliance certificate']);
  assert.deepEqual(plan.skipped.map(function(item){return item.id+':'+item.reason}),['open:Not finished']);
  const files=certs.buildDayFiles(jobs,forms,{date:'2026-08-12',photos:{early:[{caption:'Hallway photo',bytes:Buffer.from([0xff,0xd8])}]}});
  const sheets=certs.pdfText(files.worksheetBytes);
  const certText=certs.pdfText(files.certificateBytes);
  assert.match(sheets,/\/Count 8/);
  assert.match(sheets,/Smoke Alarm Testing & Maintenance Log/);
  assert.match(sheets,/OFFICE USE ONLY/);
  assert.match(sheets,/ABN 7063 0700 875/);
  assert.match(sheets,/tick:a1_power_240v/);
  assert.match(sheets,/Worksheet v2/);
  assert.equal(sheets.includes('SERVICE REPORT'),false);
  assert.equal(sheets.includes('COMPLIANCE CERTIFICATE'),false);
  assert.ok(sheets.indexOf('1 Morning Street')<sheets.indexOf('7 Owner Street'));
  assert.ok(sheets.indexOf('7 Owner Street')<sheets.indexOf('4 Afternoon Street'));
  assert.ok(sheets.indexOf('4 Afternoon Street')<sheets.indexOf('9 Church Street'));
  assert.match(sheets,/Brooks/);
  assert.match(sheets,/PE123/);
  assert.match(sheets,/08\/2031/);
  assert.equal(sheets.includes('Hallway photo'),false);
  assert.equal(sheets.includes('DCTDecode'),false);
  assert.equal(/\bHW\b/.test(sheets),false);
  assert.equal(sheets.includes('Jane Tenant'),false);
  assert.equal(sheets.includes('0400 111 222'),false);
  assert.equal(sheets.includes('2 Other Day Street'),false);
  assert.equal(sheets.includes('8 Unfinished Street'),false);
  const typedJob={id:'typed',agent:'Ray White Maclean/Yamba',addr:'5 Typed Street, Yamba NSW 2464',svc:'2026-08-12T12:00:00',order:6,row:6,contact:'Jane Tenant',p1:'0400 999 888'};
  const withTyped=jobs.concat([typedJob]);
  const typedForms=Object.assign({},forms,{typed:{done:true,dateSet:true,date:'2026-12-10',doneAt:'2026-08-12T02:00:00.000Z',agent:'Ray White Maclean/Yamba',addr:typedJob.addr,tech:'Adam Westerman',alarms:1,al:[alarm()]}});
  const left=certs.dayPlan(withTyped,typedForms,{date:'2026-08-12',agency:''});
  assert.deepEqual(left.omitted.map(function(item){return item.id+':'+item.reason}),['open:Not finished','typed:Worksheet date 10/12/2026','fail:No compliance certificate']);
  assert.equal(left.omitted.some(function(item){return item.id==='early'||item.id==='other'}),false);
  assert.equal(left.omitted.map(function(item){return item.address}).join(' ').includes('Jane Tenant'),false);
  assert.equal(left.omitted.map(function(item){return item.address}).join(' ').includes('0400'),false);
  assert.equal(left.omitted.find(function(item){return item.id==='typed'}).address,'5 Typed Street, Yamba NSW 2464');
  const only=certs.dayPlan([jobs[1]],{early:forms.early},{date:'2026-08-12',agency:''});
  assert.deepEqual(only.omitted,[]);
  assert.match(certText,/\/Count 3/);
  assert.match(certText,/COMPLIANCE CERTIFICATE/);
  assert.equal(certText.includes('SERVICE REPORT'),false);
  assert.equal(certText.includes('WORKSHEET'),false);
  assert.equal(certText.includes('Inspected by'),false);
  assert.equal(certText.includes('Adam Westerman'),false);
  assert.equal(certText.includes('9 Church Street'),false);
  assert.match(certText,/Valid until: 12\/08\/2027/);
  assert.match(certText,/Attention: The owner/);
  assert.match(certText,/240V Photoelectric Alarm/);
  assert.equal(certText.includes('Jane Tenant'),false);
  assert.equal(certText.includes('0400 111 222'),false);
  const html=require('fs').readFileSync('index.html','utf8');
  assert.match(html,/id="dayopen">Day PDF/);
  assert.match(html,/id="dayws">Download worksheets PDF/);
  assert.match(html,/id="daycc">Download certificates PDF/);
  assert.match(html,/id="dayregen">Regenerate/);
  assert.match(html,/id="dayzip">Download ZIP for email/);
  assert.match(html,/buildDayZip/);
  assert.match(html,/data-job=/);
  assert.match(html,/None left out/);
  assert.match(html,/CCSACertificate\.buildDayFiles/);
  assert.equal(html.includes('dayWorksheetPhotos'),false);
  assert.equal(html.includes('Service reports only'),false);
});

test('a day ZIP has certificate and worksheet folders and unpacks',function(){
  const pdf=require('./pdflib.js');
  const passYn={comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'};
  const alarm=function(extra){return Object.assign({room:'Hallway',power:['240v'],sensor:['Photo-Electric'],manufacturer:'Brooks',model:'PE123',expiry:'8/2031',yn:passYn},extra||{})};
  const jobs=[
    {id:'late',agent:'Ray White Maclean/Yamba',addr:'4 Afternoon Street, Yamba NSW 2464',street:'4 Afternoon Street',town:'Yamba',svc:'2026-08-12T14:00:00',order:2,row:2,contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'early',agent:'Lifestyle Maclean/Yamba',addr:'1 Morning Street, Maclean NSW 2463',street:'1 Morning Street',town:'Maclean',svc:'2026-08-12T09:00:00',order:1,row:1,contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'early%7Ccopy',agent:'Lifestyle Maclean/Yamba',addr:'1 Morning St, Maclean NSW 2463',street:'1 Morning St',town:'Maclean',svc:'2026-08-12T09:05:00',order:6,row:6,contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'open',agent:'Ray White Maclean/Yamba',addr:'8 Unfinished Street, Yamba NSW 2464',street:'8 Unfinished Street',svc:'2026-08-12T10:00:00',order:4,row:4},
    {id:'other',agent:'Ray White Maclean/Yamba',addr:'2 Other Day Street, Yamba NSW 2464',street:'2 Other Day Street',svc:'2026-08-13T09:00:00',order:1,row:1},
    {id:'fail',agent:'Ray White Maclean/Yamba',addr:'9 Church Street, Maclean NSW 2463',street:'9 Church Street',town:'Maclean',svc:'2026-08-12T10:30:00',order:5,row:5,contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'slash',agent:'Ray White Maclean/Yamba',addr:'Unit 2/9 Queen Street, Yamba NSW 2464',street:'Unit 2/9 Queen St / "North"',town:'Yamba',svc:'2026-08-12T12:00:00',order:3,row:3}
  ];
  function done(addr,yn){return {done:true,date:'2026-08-12',agent:'Ray White Maclean/Yamba',agentSet:true,addr:addr,tech:'Adam Westerman',alarms:1,al:[alarm(yn?{yn:yn,power:['HW']}:{power:['HW']})]}}
  const forms={
    late:done(jobs[0].addr),
    early:Object.assign(done(jobs[1].addr),{doneAt:'2026-08-12T01:00:00.000Z',rev:1}),
    'early%7Ccopy':Object.assign(done(jobs[2].addr),{rev:9,updated:'2026-08-12T08:00:00.000Z'}),
    open:Object.assign(done(jobs[3].addr),{done:false}),
    other:Object.assign(done(jobs[4].addr),{date:'2026-08-13'}),
    fail:done(jobs[5].addr,{comply:'No',located:'Yes',button:'Yes',affixed:'Yes'}),
    slash:done(jobs[6].addr)
  };
  const combined=certs.buildDayFiles(jobs,forms,{date:'2026-08-12'});
  assert.match(certs.pdfText(combined.worksheetBytes),/1 Morning/);
  assert.match(certs.pdfText(combined.certificateBytes),/COMPLIANCE CERTIFICATE/);
  assert.equal(certs.pdfText(combined.certificateBytes).includes('9 Church Street'),false);
  const zip=certs.buildDayZip(jobs,forms,{date:'2026-08-12'});
  assert.equal(zip.name,'CCSA-day-pdfs-2026-08-12.zip');
  assert.deepEqual(zip.worksheets.map(function(file){return file.id}),['early','fail','slash','late']);
  assert.deepEqual(zip.certificates.map(function(file){return file.id}),['early','slash','late']);
  assert.equal(zip.files.some(function(file){return file.id==='early%7Ccopy'||file.id==='open'||file.id==='other'}),false);
  function checkPdf(file,folder,title){
    assert.match(file.name,new RegExp('^'+folder+'/'));
    assert.match(file.name,new RegExp(' - '+title+'\\.pdf$'));
    assert.equal(/[\\:*?"<>|]/.test(file.name),false);
    assert.equal(file.data[0],0x25);
    const text=certs.pdfText(file.data);
    assert.match(text,/%PDF-1\.4/);
    assert.match(text,/%%EOF/);
    assert.equal(/\bHW\b/.test(text),false);
    assert.match(text,/240v|240V/);
    assert.match(text,/08\/2031/);
    assert.equal(text.includes('Jane Tenant'),false);
    assert.equal(text.includes('0400'),false);
    return text;
  }
  zip.worksheets.forEach(function(file){
    const text=checkPdf(file,'Worksheets','Worksheet');
    assert.match(text,/12\/08\/2026/);
    assert.equal(text.includes('COMPLIANCE CERTIFICATE'),false);
  });
  zip.certificates.forEach(function(file){
    const text=checkPdf(file,'Certificates','Certificate');
    assert.match(text,/COMPLIANCE CERTIFICATE/);
    assert.match(text,/12\/08\/2026/);
    assert.equal(text.includes('WORKSHEET'),false);
  });
  assert.match(zip.worksheets[2].name,/Worksheets\/Unit 2-9 Queen Street/);
  assert.match(zip.certificates[1].name,/Certificates\/Unit 2-9 Queen Street/);
  const morning=certs.pdfText(zip.worksheets[0].data);
  assert.match(morning,/1 Morning/);
  assert.equal(morning.includes('4 Afternoon'),false);
  const entries=pdf.unzipStore(zip.zip);
  assert.deepEqual(entries.map(function(entry){return entry.name}).slice(0,2),['Certificates/','Worksheets/']);
  const pdfs=entries.filter(function(entry){return /\.pdf$/.test(entry.name)});
  assert.equal(pdfs.length,zip.files.length);
  assert.deepEqual(pdfs.map(function(entry){return entry.name}),zip.files.map(function(file){return file.name}));
  pdfs.forEach(function(entry){
    assert.equal(entry.data[0],0x25);
    assert.equal(entry.data[1],0x50);
    assert.equal(entry.data[2],0x44);
    assert.equal(entry.data[3],0x46);
  });
  const names=certs.uniquePdfNames(['Worksheets/1 Oak St - Worksheet.pdf','Worksheets/1 Oak St - Worksheet.pdf']);
  assert.deepEqual(names,['Worksheets/1 Oak St - Worksheet.pdf','Worksheets/1 Oak St - Worksheet-2.pdf']);
});

test('a finished morning job stays on the Sydney day and a left-out job is named',function(){
  const morning='2026-11-22T21:00:00.000Z';
  const alarm={room:'Hallway',power:['240v'],yn:{comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'}};
  const jobs=[
    {id:'utc',agent:'Ray White Maclean/Yamba',addr:'12 River St, Yamba NSW 2464',svc:morning,order:1,row:1},
    {id:'sliced',agent:'Ray White Maclean/Yamba',addr:'14 Beach Pde, Iluka NSW 2466',svc:morning,order:2,row:2},
    {id:'dmy',agent:'Lifestyle Maclean/Yamba',addr:'9 Loose St, Yamba NSW 2464',svc:'',order:3,row:3},
    {id:'arch',agent:'Ray White Maclean/Yamba',addr:'3 Archived St, Maclean NSW 2463',svc:'2026-11-23T09:30:00+11:00',arch:'2026-11-23T00:30:00.000Z',order:4,row:4},
    {id:'open',agent:'Ray White Maclean/Yamba',addr:'8 Unfinished Street, Yamba NSW 2464',svc:'2026-11-23T10:00:00+11:00',order:5,row:5},
    {id:'craig',agent:'LJH Iluka',addr:'2 Craig Agency St, Iluka NSW 2466',svc:'2026-11-23T11:00:00+11:00',order:6,row:6},
    {id:'chosen',agent:'Ray White Maclean/Yamba',addr:'5 Chosen St, Yamba NSW 2464',svc:'2026-11-23T08:00:00+11:00',order:7,row:7}
  ];
  const forms={
    utc:{done:true,date:'',agent:'Ray White Maclean/Yamba',agentSet:true,addr:jobs[0].addr,tech:'Craig Robinson',alarms:1,al:[alarm]},
    sliced:{done:true,date:'2026-11-22',agent:'Ray White Maclean/Yamba',agentSet:true,addr:jobs[1].addr,tech:'Craig Robinson',alarms:1,al:[alarm]},
    dmy:{done:true,date:'23/11/2026',agent:'Lifestyle Maclean/Yamba',agentSet:true,addr:jobs[2].addr,tech:'Craig Robinson',alarms:1,al:[alarm]},
    open:{done:false,date:'2026-11-23',agent:'Ray White Maclean/Yamba',addr:jobs[4].addr,alarms:1,al:[alarm]},
    craig:{done:true,date:'2026-11-23',agent:'LJH Iluka',agentSet:true,addr:jobs[5].addr,tech:'Craig Robinson',alarms:1,al:[alarm]},
    chosen:{done:true,date:'2026-11-21',agent:'Ray White Maclean/Yamba',agentSet:true,addr:jobs[6].addr,alarms:1,al:[alarm]}
  };
  assert.equal(certs.jobDay(jobs[0],forms.utc),'2026-11-23');
  assert.equal(certs.jobDay(jobs[1],forms.sliced),'2026-11-23');
  assert.equal(certs.jobDay(jobs[2],forms.dmy),'2026-11-23');
  assert.equal(certs.jobDay(jobs[6],forms.chosen),'2026-11-21');
  assert.equal(certs.jobFinished(jobs[3],null),true);
  assert.equal(certs.jobFinished(jobs[4],forms.open),false);
  const plan=certs.dayPlan(jobs,forms,{date:'2026-11-23',agency:''});
  assert.deepEqual(plan.worksheets.map(function(item){return item.id}),['utc','sliced','arch','craig','dmy']);
  assert.equal(plan.worksheets.some(function(item){return item.id==='chosen'||item.id==='open'}),false);
  assert.deepEqual(plan.skipped.map(function(item){return item.id+':'+item.reason}),['open:Not finished']);
  assert.equal(certs.dayPlan(jobs,forms,{date:'2026-11-22',agency:''}).worksheets.length,0);
  const oneAgency=certs.dayPlan(jobs,forms,{date:'2026-11-23',agency:'rwm'});
  assert.deepEqual(oneAgency.worksheets.map(function(item){return item.id}),['utc','sliced','arch']);
  assert.deepEqual(oneAgency.skipped.map(function(item){return item.id+':'+item.reason}),['open:Not finished','craig:Different agency','dmy:Different agency']);
  const files=certs.buildDayFiles(jobs,forms,{date:'2026-11-23',agency:''});
  const sheets=certs.pdfText(files.worksheetBytes);
  assert.match(sheets,/12 River St/);
  assert.match(sheets,/9 Loose St/);
  assert.match(sheets,/3 Archived St/);
  assert.equal(sheets.includes('8 Unfinished Street'),false);
  assert.equal(sheets.includes('5 Chosen St'),false);
});

test('a stale worksheet date follows a later appointment and keeps an earlier or future visit',function(){
  const alarm={room:'Hallway',power:['240v'],yn:{comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'}};
  const today='2026-11-23T06:00:00.000Z';
  function row(id,addr,svc,date,jobOver,formOver){
    return {
      job:Object.assign({id:id,agent:'Ray White Maclean/Yamba',addr:addr,svc:svc,order:1,row:1},jobOver||{}),
      form:Object.assign({done:true,date:date,agent:'Ray White Maclean/Yamba',agentSet:true,addr:addr,tech:'Craig Robinson',alarms:1,al:[alarm],updated:today},formOver||{})
    };
  }
  const afternoon=row('afternoon','12 River St, Yamba NSW 2464','2026-11-23T16:15:00+11:00','2026-11-19');
  const later=row('later','14 Beach Pde, Iluka NSW 2466','2026-11-23T16:30:00+11:00','2026-11-09');
  const morning=row('morning','7 Early St, Yamba NSW 2464','2026-11-23T08:30:00+11:00','2026-11-07');
  const early=row('early','4 Early Visit St, Maclean NSW 2463','2026-11-28T09:00:00+11:00','2026-11-23',{arch:'2026-11-23T05:00:00.000Z'});
  const typed=row('typed','5 Chosen St, Yamba NSW 2464','2026-11-13T09:00:00+11:00','2026-11-16',{},{dateSet:true});
  const agreed=row('agreed','2 Old St, Yamba NSW 2464','2026-11-02T09:00:00+11:00','2026-11-02',{arch:today});
  assert.equal(certs.jobDay(afternoon.job,afternoon.form),'2026-11-23');
  assert.equal(certs.jobDay(later.job,later.form),'2026-11-23');
  assert.equal(certs.jobDay(morning.job,morning.form),'2026-11-23');
  assert.equal(certs.jobDay(early.job,early.form),'2026-11-23');
  assert.equal(certs.jobDay(typed.job,typed.form),'2026-11-16');
  assert.equal(certs.jobDay(agreed.job,agreed.form),'2026-11-02');
  const stamped=certs.completionPatch({date:'2026-11-19'},true,today);
  assert.equal(stamped.doneAt,today);
  assert.equal(stamped.date,'2026-11-23');
  assert.equal(stamped.dateAuto,true);
  assert.equal(certs.jobDay({id:'new',svc:'2026-11-23T16:15:00+11:00',addr:'1 New St'},stamped),'2026-11-23');
  const kept=certs.completionPatch({date:'2026-11-16',dateSet:true},true,today);
  assert.equal(kept.date,'2026-11-16');
  assert.equal(kept.dateAuto,undefined);
  const cleared=certs.completionPatch(stamped,false);
  assert.equal(cleared.done,false);
  assert.equal(cleared.doneAt,'');
  assert.equal(cleared.date,'2026-11-19');
  assert.equal(cleared.dateAuto,false);
  const manualOff=certs.completionPatch(kept,false);
  assert.equal(manualOff.date,'2026-11-16');
  const fresh=certs.completionPatch({},true,'2026-12-08T14:00:00.000Z');
  assert.equal(fresh.date,'2026-12-09');
  assert.equal(certs.completionPatch(fresh,false).date,'');
  const legacy={done:true,date:'2026-08-12'};
  assert.equal(certs.jobDay({id:'old',addr:'1 Old St'},legacy),'2026-08-12');
  const again=certs.completionPatch(stamped,true,'2026-11-24T00:00:00.000Z');
  assert.equal(again.doneAt,today);
  const jobs=[afternoon,later,morning,early,typed,agreed].map(function(row){return row.job});
  const forms={};
  [afternoon,later,morning,early,typed,agreed].forEach(function(row){forms[row.job.id]=row.form});
  const plan=certs.dayPlan(jobs,forms,{date:'2026-11-23',agency:''});
  assert.deepEqual(plan.worksheets.map(function(item){return item.id}).sort(),['afternoon','early','later','morning']);
  assert.equal(plan.worksheets.some(function(item){return item.id==='typed'||item.id==='agreed'}),false);
  assert.equal(certs.dayPlan(jobs,forms,{date:'2026-11-02'}).worksheets.map(function(item){return item.id}).join(','),'agreed');
  assert.equal(certs.dayPlan(jobs,forms,{date:'2026-11-16'}).worksheets.map(function(item){return item.id}).join(','),'typed');
  const older=certs.completionPatch({date:'2026-11-01',dateSet:true,done:false},true,'2026-11-23T06:00:00.000Z');
  assert.equal(older.date,'2026-11-01');
  assert.equal(certs.jobDay({id:'kept',svc:'2026-11-01T09:00:00+11:00',addr:'1 Kept St'},older),'2026-11-01');
  const todayPlan=certs.dayPlan([{id:'kept',svc:'2026-11-01T09:00:00+11:00',addr:'1 Kept St',agent:'Ray White Maclean/Yamba'}],{kept:Object.assign({agent:'Ray White Maclean/Yamba',addr:'1 Kept St',tech:'Craig Robinson',alarms:1,al:[{room:'Hallway',power:['240v'],yn:{comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'}}]},older)},{date:'2026-11-01',agency:''});
  assert.deepEqual(todayPlan.worksheets.map(function(item){return item.id}),['kept']);
  const typedDec={done:true,doneAt:'2026-12-09T14:00:00.000Z',date:'2026-12-09',dateSet:true,agent:'Ray White Maclean/Yamba',addr:'9 Typed St',tech:'Craig Robinson',alarms:1,al:[{room:'Hallway',power:['240v'],yn:{comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'}}]};
  const decJob={id:'dec9',svc:'2026-12-04T09:00:00+11:00',addr:'9 Typed St',agent:'Ray White Maclean/Yamba'};
  assert.equal(certs.jobDay(decJob,typedDec),'2026-12-09');
  assert.deepEqual(certs.dayPlan([decJob],{dec9:typedDec},{date:'2026-12-09',agency:''}).worksheets.map(function(item){return item.id}),['dec9']);
  assert.equal(certs.dayPlan([decJob],{dec9:typedDec},{date:'2026-12-10',agency:''}).worksheets.length,0);
});

test('the worksheet is the 2-page v2 log and keeps every alarm',function(){
  const yn={comply:'Yes',located:'Yes',button:'Yes',affixed:'No',cleaned:'Yes',battery:'Yes'};
  function alarm(n){
    return {mount:n===1?'Ceiling':'Wall',room:n===1?'Bedroom':'Other',bedno:n===1?'2':'',other:n===2?'Stairs':'',adjacent:'Bed 1',power:['HW','Lithium'],sensor:['Photo-Electric'],manufacturer:'Brooks',model:'PE'+n,db:'92',expiry:'8/2031',yn:yn,isNew:n===2};
  }
  const job={id:'form',agent:'Lifestyle Maclean/Yamba',addr:'18 River Street, Maclean NSW 2463',ident:'River',tech:'Adam Westerman',contact:'Jane Tenant',p1:'0400 111 222'};
  const form={done:true,agent:'Lifestyle Maclean/Yamba',agentSet:true,tenancy:'Holiday',addr:job.addr,ident:'River',date:'2026-08-12',tech:'Adam Westerman',ptype:'House',levels:2,beds:3,alarms:2,ladder:'XL',asPrev:true,asPhotos:false,comments:'0400 111 222\nBattery changed',al:[alarm(1),alarm(2)]};
  const one=certs.buildDayFiles([job],{form:form},{date:'2026-08-12',abn:'12 345 678 901'});
  const text=certs.pdfText(one.worksheetBytes);
  assert.equal(one.worksheetFile,'CCSA-worksheets-2026-08-12.pdf');
  assert.match(text,/\/Count 2/);
  assert.match(text,/Worksheet v2  \|  Page 1 of 2/);
  assert.match(text,/Worksheet v2  \|  Page 2 of 2/);
  assert.match(text,/ABN 12 345 678 901/);
  assert.match(text,/0412 092 233/);
  assert.match(text,/Property ID/);
  assert.match(text,/River/);
  assert.match(text,/Technician/);
  assert.match(text,/Adam Westerman/);
  assert.match(text,/Date of service/);
  assert.match(text,/12\/08\/2026/);
  assert.match(text,/tick:ptype_house/);
  assert.equal(text.includes('tick:ptype_unit'),false);
  assert.match(text,/tick:levels_2/);
  assert.match(text,/tick:beds_3/);
  assert.match(text,/tick:ladder_xl/);
  assert.match(text,/tick:loc_as_prev/);
  assert.equal(text.includes('tick:loc_as_photos'),false);
  assert.match(text,/tick:job_tenancy_holiday/);
  assert.equal(text.includes('tick:job_tenancy_perm'),false);
  assert.match(text,/tick:visit_annual/);
  assert.match(text,/Bedroom 2/);
  assert.match(text,/Stairs/);
  assert.match(text,/tick:a1_mount_ceiling/);
  assert.match(text,/tick:a2_mount_wall/);
  assert.equal(text.includes('tick:a1_mount_wall'),false);
  assert.match(text,/tick:a1_power_240v/);
  assert.match(text,/tick:a1_power_lithium/);
  assert.match(text,/tick:a1_sensor_photo/);
  assert.equal(text.includes('tick:a1_power_9v'),false);
  assert.equal(/\bHW\b/.test(text),false);
  assert.match(text,/08\/2031/);
  assert.match(text,/tick:a1_comply_yes/);
  assert.match(text,/tick:a1_affixed_no/);
  assert.match(text,/tick:a1_battery_na/);
  assert.equal(text.includes('tick:a1_battery_yes'),false);
  assert.equal(text.includes('tick:a1_battery_no'),false);
  assert.match(text,/tick:a2_new_yes/);
  assert.match(text,/tick:a2_cleaned_na/);
  assert.match(text,/tick:a1_result_fail/);
  assert.match(text,/tick:overall_fail/);
  assert.match(text,/AS3786\*1/);
  assert.match(text,/Australian Standard AS3786 - 1993/);
  assert.match(text,/Section 186A of the Environmental Planning and Assessment/);
  assert.match(text,/Regulation 2006/);
  assert.match(text,/Building Code of Australia/);
  assert.match(text,/Battery changed/);
  assert.match(text,/Alarm 1 adjacent: Bed 1/);
  assert.equal(text.includes('Insect surface spray'),false);
  assert.equal(text.includes('synthetic smoke'),false);
  assert.equal(text.includes('Jane Tenant'),false);
  assert.equal(text.includes('0400 111 222'),false);
  const manyAl=[];
  for(let i=0;i<8;i++)manyAl.push(alarm(i+1));
  const many=certs.pdfText(certs.buildDayFiles([job],{form:Object.assign({},form,{alarms:8,al:manyAl})},{date:'2026-08-12'}).worksheetBytes);
  const pages=many.match(/\/Count (\d+)/);
  assert.equal(+pages[1],4);
  assert.match(many,/alarm:8/);
  assert.match(many,/PE8/);
  assert.match(many,/Page 4 of 4/);
  assert.match(many,/ABN 7063 0700 875/);
  const single=certs.pdfText(certs.buildDayFiles([job],{form:Object.assign({},form,{alarms:1,al:[alarm(1)]})},{date:'2026-08-12'}).worksheetBytes);
  assert.match(single,/\/Count 2/);
  assert.match(single,/alarm:1/);
  assert.match(single,/row:5/);
  assert.equal(single.includes('alarm:4'),false);
  assert.match(single,/tick:a1_mount_ceiling/);
  assert.equal(single.includes('tick:a1_mount_wall'),false);
  assert.equal(single.includes('Insect'),false);
  assert.equal(single.includes('synthetic smoke'),false);
  const sma=Object.assign({},alarm(1),{manufacturer:'Clipsal',model:'755PSMA4',power:['9v'],expiry:'2026-08-12',isNew:false,newAns:'No'});
  const smaText=certs.pdfText(certs.buildDayFiles([job],{form:Object.assign({},form,{alarms:1,al:[sma],comments:''})},{date:'2026-08-12'}).worksheetBytes);
  assert.match(smaText,/tick:a1_power_240v/);
  assert.match(smaText,/08\/2026/);
  assert.equal((smaText.match(/12\/08\/2026/g)||[]).length,1);
  assert.equal(smaText.includes('tick:a1_power_9v'),true);
});

test('one worksheet and one agent pack download without another agency or a tenant',function(){
  const fs=require('fs');
  const yn={comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes',cleaned:'Yes',battery:'Yes'};
  function alarm(){
    return {mount:'Ceiling',room:'Hallway',power:['HW'],sensor:['Photo-Electric'],manufacturer:'Brooks',model:'PE',expiry:'08/2031',yn:yn};
  }
  const life={id:'life',agent:'Lifestyle Maclean/Yamba',addr:'18 River Street, Maclean NSW 2463',street:'18 River Street',tech:'Adam Westerman',contact:'Jane Tenant',p1:'0400 111 222'};
  const lifeForm={done:true,doneAt:'2026-08-12T01:00:00.000Z',agent:'Lifestyle Maclean/Yamba',addr:life.addr,date:'2026-08-12',tech:'Adam Westerman',alarms:1,al:[alarm()]};
  const archived={id:'old',agent:'Lifestyle Maclean/Yamba',addr:'4 Beach Street, Yamba NSW 2464',street:'4 Beach Street',arch:'2026-05-04T01:00:00.000Z',tech:'Adam Westerman',contact:'Pat Sample',p1:'0412 000 111'};
  const archivedForm={done:true,agent:'Lifestyle',addr:archived.addr,date:'2026-05-04',tech:'Adam Westerman',alarms:1,al:[alarm()]};
  const other={id:'rw',agent:'Ray White Maclean/Yamba',addr:'9 Church Street, Maclean NSW 2463',street:'9 Church Street',tech:'Adam Westerman'};
  const otherForm={done:true,agent:'Ray White Maclean/Yamba',addr:other.addr,date:'2026-06-01',tech:'Adam Westerman',alarms:1,al:[alarm()]};
  const open={id:'open',agent:'Lifestyle Maclean/Yamba',addr:'2 New Street, Yamba NSW 2464',street:'2 New Street'};
  const jobs=[life,archived,other,open];
  const forms={life:lifeForm,old:archivedForm,rw:otherForm,open:{agent:'Lifestyle Maclean/Yamba',done:false,date:'2026-12-01',alarms:1,al:[alarm()]}};
  const one=certs.buildOneWorksheet(life,lifeForm,'12 345 678 901');
  const text=certs.pdfText(one.bytes);
  assert.equal(one.name,'18 River Street Maclean - Worksheet.pdf');
  assert.match(text,/^%PDF-1\.4/);
  assert.match(text,/\/Count 2/);
  assert.match(text,/Worksheet v2/);
  assert.match(text,/tick:a1_power_240v/);
  assert.equal(text.includes('Insect surface spray'),false);
  assert.equal(/\bHW\b/.test(text),false);
  assert.equal(text.includes('Jane Tenant'),false);
  assert.equal(text.includes('0400 111 222'),false);
  const plan=certs.agentPlan(jobs,forms,{agency:'lifestyle',label:'Lifestyle Maclean/Yamba'});
  assert.deepEqual(plan.worksheets.map(function(item){return item.id}),['old','life']);
  assert.equal(plan.skipped.some(function(item){return item.id==='rw'&&item.reason==='Different agency'}),true);
  assert.equal(plan.skipped.some(function(item){return item.id==='open'&&item.reason==='Not finished'}),true);
  assert.equal(plan.worksheetFile,'CCSA-worksheets-Lifestyle-Maclean-Yamba.pdf');
  const packed=certs.buildAgentFiles(jobs,forms,{agency:'lifestyle',label:'Lifestyle Maclean/Yamba'});
  const packedText=certs.pdfText(packed.worksheetBytes);
  assert.match(packedText,/18 River Street/);
  assert.match(packedText,/4 Beach Street/);
  assert.equal(packedText.includes('9 Church Street'),false);
  assert.equal(packedText.includes('Pat Sample'),false);
  assert.equal(packedText.includes('0412 000 111'),false);
  if(packed.certificateBytes){
    const certText=certs.pdfText(packed.certificateBytes);
    assert.equal(certText.includes('Jane Tenant'),false);
    assert.equal(certText.includes('0400 111 222'),false);
    assert.equal(certText.includes('Inspected by'),false);
    assert.match(certText,/Valid until/);
  }
  const html=fs.readFileSync('index.html','utf8');
  assert.match(html,/data-pdf=/);
  assert.match(html,/id="jpdf"/);
  assert.match(html,/id="agentpdf"/);
  assert.match(html,/function downloadJobPdf/);
  assert.match(html,/buildAgentFiles/);
  const arch=html.slice(html.indexOf('function archiveJobs'),html.indexOf('function restoreJobs'));
  assert.match(arch,/pushArchivedIds\(ids\)/);
});

test('a day PDF prints one copy of a property and leaves the stored jobs alone',function(){
  const alarm={room:'Hallway',power:['240v'],sensor:['Photo-Electric'],manufacturer:'Brooks',model:'PE123',expiry:'8/2031',yn:{comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'}};
  const finished={done:true,doneAt:'2026-08-12T02:00:00.000Z',date:'2026-08-12',rev:1,updated:'2026-08-12T02:00:00.000Z',agent:'Ray White Maclean/Yamba',agentSet:true,tech:'Adam Westerman',alarms:1,al:[alarm]};
  const stub={done:false,updated:'2026-08-12T06:00:00.000Z',rev:4,date:'2026-08-12',agent:'Ray White Maclean/Yamba',alarms:1,al:[alarm]};
  const jobs=[
    {id:'18river%7Cst',addr:'18 River Street, Maclean NSW 2463',street:'18 River Street',town:'Maclean',agent:'Ray White Maclean/Yamba',svc:'2026-08-12T09:00:00',order:2,row:2,contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'18river|st',addr:'18 River St, Maclean NSW 2463',street:'18 River St',town:'Maclean',agent:'Ray White Maclean/Yamba',svc:'2026-08-12T09:00:00',order:1,row:1},
    {id:'18river|st#off-20260812',addr:'18 River Street, Maclean NSW 2463',street:'18 River Street',town:'Maclean',agent:'Ray White Maclean/Yamba',svc:'2026-08-12T11:00:00',order:3,row:3,contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'three',addr:'3 Little High St, Yamba NSW 2464',street:'3 Little High St',town:'Yamba',agent:'Ray White Maclean/Yamba',svc:'2026-08-12T10:00:00',order:4,row:4},
    {id:'five',addr:'5 Little High Street, Yamba NSW 2464',street:'5 Little High Street',town:'Yamba',agent:'Ray White Maclean/Yamba',svc:'2026-08-12T10:30:00',order:5,row:5}
  ];
  const forms={
    '18river|st':Object.assign({addr:jobs[1].addr},finished),
    '18river|st#off-20260812':Object.assign({addr:jobs[2].addr},stub),
    three:Object.assign({addr:jobs[3].addr},finished,{rev:3}),
    five:Object.assign({addr:jobs[4].addr},finished)
  };
  const before=JSON.stringify(jobs);
  const plan=certs.dayPlan(jobs,forms,{date:'2026-08-12',agency:''});
  assert.deepEqual(plan.worksheets.map(function(item){return item.id}),['18river|st','three','five']);
  assert.deepEqual(plan.certificates.map(function(item){return item.id}),['18river|st','three','five']);
  assert.equal(plan.omitted.some(function(item){return item.id==='18river%7Cst'||item.id==='18river|st#off-20260812'}),false);
  assert.equal(JSON.stringify(jobs),before);
  const text=certs.pdfText(certs.buildDayFiles(jobs,forms,{date:'2026-08-12'}).worksheetBytes);
  assert.match(text,/18 River St/);
  assert.equal(text.includes('18 River Street'),false);
  assert.match(text,/3 Little High/);
  assert.match(text,/5 Little High/);
  assert.equal(/\bHW\b/.test(text),false);
  assert.equal(text.includes('Jane Tenant'),false);
  assert.equal(text.includes('0400 111 222'),false);
  const newer=Object.assign({},finished,{rev:1,updated:'2026-08-12T01:00:00.000Z'});
  const older=Object.assign({},finished,{rev:1,updated:'2026-08-11T01:00:00.000Z'});
  const pair=certs.dayPlan(
    [{id:'a',addr:'9 Church St, Maclean NSW 2463',street:'9 Church St',town:'Maclean',agent:'Ray White Maclean/Yamba',svc:'2026-08-12T09:00:00',order:1},{id:'b',addr:'9 Church Street, Maclean NSW 2463',street:'9 Church Street',town:'Maclean',agent:'Ray White Maclean/Yamba',svc:'2026-08-12T09:00:00',order:2}],
    {a:Object.assign({addr:'9 Church St, Maclean NSW 2463'},older),b:Object.assign({addr:'9 Church Street, Maclean NSW 2463'},newer)},
    {date:'2026-08-12'}
  );
  assert.deepEqual(pair.worksheets.map(function(item){return item.id}),['b']);
});

test('compliance certificates group by the full agency name for a date range',function(){
  const yn={comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes'};
  function alarm(){return {room:'Hallway',power:['240v'],sensor:['Photo-Electric'],yn:yn}}
  function done(addr,agent,date){
    return {done:true,date:date,agent:agent,agentSet:true,addr:addr,tech:'Adam Westerman',alarms:1,al:[alarm()]};
  }
  const jobs=[
    {id:'rw',agent:'RWY',addr:'12 Example St, Yamba NSW 2464',street:'12 Example St',town:'Yamba',contact:'Jane Tenant',p1:'0400 111 222'},
    {id:'life',agent:'Lifestyle',addr:'4 Sample St, Yamba NSW 2464',street:'4 Sample St',town:'Yamba',contact:'Pat Sample',p1:'0412 000 111'},
    {id:'rh',agent:'R&H',addr:'9 Other St, Maclean NSW 2463',street:'9 Other St',town:'Maclean'},
    {id:'old',agent:'Lifestyle',addr:'2 Earlier St, Yamba NSW 2464',street:'2 Earlier St',town:'Yamba'},
    {id:'open',agent:'RWY',addr:'8 Unfinished St, Yamba NSW 2464',street:'8 Unfinished St',town:'Yamba'}
  ];
  const forms={
    rw:done(jobs[0].addr,'RWY','2026-12-11'),
    life:done(jobs[1].addr,'Lifestyle','2026-12-11'),
    rh:done(jobs[2].addr,'R&H','2026-12-12'),
    old:done(jobs[3].addr,'Lifestyle','2026-11-01'),
    open:{done:false,date:'2026-12-11',agent:'RWY',addr:jobs[4].addr,alarms:1,al:[alarm()]}
  };
  const before=JSON.stringify({jobs:jobs,forms:forms});
  const day=certs.agencyBoard(jobs,forms,{from:'2026-12-11',to:'2026-12-11'});
  assert.equal(day.groups.filter(function(g){return g.name==='Ray White Maclean/Yamba'})[0].count,1);
  assert.equal(day.groups.filter(function(g){return g.name==='Lifestyle Maclean/Yamba'})[0].count,1);
  assert.equal(day.groups.filter(function(g){return g.name==='Raine & Horne Maclean/Yamba'})[0].count,0);
  assert.equal(day.groups.some(function(g){return g.name==='RWY'||g.name==='R&H'||g.name==='Lifestyle'}),false);
  const range=certs.agencyBoard(jobs,forms,{from:'2026-12-12',to:'2026-12-11'});
  const rh=range.groups.filter(function(g){return g.id==='rh'})[0];
  assert.equal(rh.count,1);
  assert.equal(rh.file,'Raine & Horne Maclean Yamba 2026-12-11 to 2026-12-12 - Compliance certificates.pdf');
  assert.equal(range.groups.filter(function(g){return g.id==='lifestyle'})[0].count,1);
  assert.equal(range.groups.filter(function(g){return g.id==='rwm'})[0].count,1);
  const packed=certs.buildAgentFiles(jobs,forms,{agency:'rwm',from:'2026-12-11',to:'2026-12-12',label:'Ray White Maclean/Yamba'});
  const text=certs.pdfText(packed.certificateBytes);
  assert.match(text,/12 Example St, Yamba NSW 2464/);
  assert.match(text,/\/F2 16 Tf/);
  assert.equal(text.includes('4 Sample St'),false);
  assert.equal(text.includes('Jane Tenant'),false);
  assert.equal(text.includes('0400 111 222'),false);
  assert.equal(/\bHW\b/.test(text),false);
  assert.equal(JSON.stringify({jobs:jobs,forms:forms}),before);
  const html=require('fs').readFileSync('index.html','utf8');
  assert.match(html,/id="agencycerts">Certificates by agency/);
  assert.match(html,/agencyBoard/);
});
