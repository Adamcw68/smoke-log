/* Individual worksheet download and the per-agent pack. Nothing is sent off the phone. */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('fs');
const path=require('path');
const {spawn}=require('child_process');
let puppeteer=null;
try{puppeteer=require('puppeteer-core')}catch(e){puppeteer=null}

const PORT=8777;
const BASE='http://127.0.0.1:'+PORT+'/';
let browser,server;

test.before(async()=>{
  if(!puppeteer)return;
  server=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:'/workspace',stdio:'ignore'});
  for(let i=0;i<40;i++){try{const r=await fetch(BASE);if(r.ok)return}catch(e){}await new Promise(res=>setTimeout(res,150))}
  throw new Error('server did not start');
});
test.after(async()=>{if(browser)await browser.close();if(server)server.kill()});

test('a job card and the worksheet can download one PDF, and an agent pack lists only that agent',{timeout:90000},async(t)=>{
  if(!puppeteer)return t.skip('puppeteer-core is not installed');
  browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
  const page=await browser.newPage();
  await page.setViewport({width:390,height:900,deviceScaleFactor:2});
  await page.evaluateOnNewDocument(()=>{window.CCSA_SYNC_DISABLED=true});
  await page.goto(BASE,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.CCSACertificate&&typeof renderList==='function');
  const made=await page.evaluate(()=>{
    function job(id,addr,agent,extra){return Object.assign({id:id,row:1,section:'Permanent',agent:agent,tech:'',last:'',due:'',ident:'',street:addr.split(',')[0],town:'Yamba',addr:addr,directions:'',contact:'Jane Tenant',p1:'0400 111 222',p2:'',ptype:'',beds:null,alarms:1,ladder:'',exp:[],ic:'',notes:'',extra:[],svc:'2026-08-12T01:00:00.000Z',order:1,arch:null,src:'Sheet'},extra||{})}
    const yn={comply:'Yes',located:'Yes',button:'Yes',affixed:'Yes',cleaned:'Yes',battery:'Yes'};
    const alarm={mount:'Ceiling',room:'Hallway',power:['240v'],sensor:['Photo-Electric'],yn:yn,expiry:'08/2031'};
    JOBS=[
      job('life','18 River Street, Maclean NSW 2463','Lifestyle Maclean/Yamba'),
      job('old','4 Beach Street, Yamba NSW 2464','Lifestyle Maclean/Yamba',{arch:'2026-05-04T01:00:00.000Z',order:2}),
      job('rw','9 Church Street, Maclean NSW 2463','Ray White Maclean/Yamba',{order:3})
    ];
    FORMS={
      life:{done:true,agent:'Lifestyle Maclean/Yamba',addr:'18 River Street, Maclean NSW 2463',date:'2026-08-12',tech:'Adam Westerman',alarms:1,al:[alarm],photos:[]},
      old:{done:true,agent:'Lifestyle Maclean/Yamba',addr:'4 Beach Street, Yamba NSW 2464',date:'2026-05-04',tech:'Adam Westerman',alarms:1,al:[alarm],photos:[]},
      rw:{done:true,agent:'Ray White Maclean/Yamba',addr:'9 Church Street, Maclean NSW 2463',date:'2026-06-01',tech:'Adam Westerman',alarms:1,al:[alarm],photos:[]}
    };
    UI.q='';UI.filter='all';
    renderList();
    const one=CCSACertificate.buildOneWorksheet(JOBS[0],FORMS.life,'');
    return {name:one.name,pdf:String.fromCharCode.apply(null,one.bytes.slice(0,8)),button:document.querySelector('[data-pdf="life"]').textContent,bar:document.querySelector('#agentpdf').textContent};
  });
  assert.equal(made.name,'18 River Street Maclean - Worksheet.pdf');
  assert.equal(made.pdf,'%PDF-1.4');
  assert.equal(made.button,'Download PDF');
  assert.equal(made.bar,'PDFs by agent');
  await page.click('#agentpdf');
  await page.waitForSelector('#agentgate');
  await page.select('#agentpick','lifestyle');
  const listed=await page.$eval('#agentin',el=>el.innerText);
  assert.match(listed,/18 River Street/);
  assert.match(listed,/4 Beach Street/);
  assert.equal(listed.includes('Church'),false);
  await page.evaluate(()=>{document.getElementById('agentgate').scrollIntoView({block:'center'})});
  fs.mkdirSync('/opt/cursor/artifacts',{recursive:true});
  await page.screenshot({path:path.join('/opt/cursor/artifacts','pdf-by-agent.png')});
  await page.evaluate(()=>{document.getElementById('agentclose').click();location.hash='#job/old'});
  await page.waitForSelector('#jpdf');
  const archived=await page.$eval('#jpdf',el=>el.textContent);
  assert.equal(archived,'Download PDF');
  const fromCard=await page.evaluate(()=>{
    const j=JOBS.find(x=>x.id==='old');
    return CCSACertificate.buildOneWorksheet(j,FORMS.old,'').name;
  });
  assert.match(fromCard,/4 Beach Street Yamba - Worksheet\.pdf/);
});
