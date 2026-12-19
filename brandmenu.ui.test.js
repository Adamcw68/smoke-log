/* Select Brand, model, and agency menus stay open through a live-sync refresh. */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('fs');
const path=require('path');
const {spawn}=require('child_process');
let puppeteer=null;
try{puppeteer=require('puppeteer-core')}catch(e){puppeteer=null}

const PORT=8793;
const BASE='http://127.0.0.1:'+PORT+'/';
const ART='/opt/cursor/artifacts';
let browser,server;

function job(){
  return {id:'j1',row:1,section:'Holiday',agent:'Ray White Maclean/Yamba',tech:'',last:'',due:'2026-11-14',ident:'',street:'9 Synthetic St',town:'Yamba',addr:'9 Synthetic St, Yamba NSW 2464',directions:'',contact:'Pat',p1:'0400111222',p2:'',ptype:'House',beds:2,alarms:1,ladder:'Sm',exp:['11/2036'],ic:'',notes:'',extra:[],svc:'2026-11-14T01:00:00+11:00',order:1,arch:null,src:'Synthetic'};
}
function form(){
  return {tech:'Adam Westerman',date:'2026-11-14',ident:'Unit 4',agent:'Ray White Maclean/Yamba',agentSet:true,tenancy:'Holiday',tenancySet:true,addr:'9 Synthetic St, Yamba NSW 2464',ptype:'House',levels:1,beds:2,alarms:1,ladder:'Sm',asPrev:false,asPhotos:false,asPhotosSet:false,photos:[],comments:'keep me',done:false,updated:'2026-11-14T01:00:00.000Z',al:[{isNew:false,newAns:'No',mount:'Ceiling',room:'Hallway',bedno:'2',other:'',adjacent:'Bed 1',power:['240v'],sensor:['Photo-Electric'],manufacturer:'',model:'',db:'85',expiry:'11/2036',yn:{cleaned:'Yes'},photos:[]}]};
}

test.before(async()=>{
  if(!puppeteer)return;
  fs.mkdirSync(ART,{recursive:true});
  server=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:'/workspace',stdio:'ignore'});
  for(let i=0;i<40;i++){try{const r=await fetch(BASE);if(r.ok)return}catch(e){}await new Promise(res=>setTimeout(res,150))}
  throw new Error('server did not start');
});
test.after(async()=>{if(browser)await browser.close();if(server)server.kill()});

async function openJob(page){
  await page.evaluateOnNewDocument((jobs,forms)=>{
    window.CCSA_SYNC_DISABLED=true;
    localStorage.setItem('ccsa.jobs.v1',JSON.stringify(jobs));
    localStorage.setItem('ccsa.forms.v1',JSON.stringify(forms));
    localStorage.setItem('ccsa.settings.v1',JSON.stringify({tech:'Adam Westerman',techV:2,techRecent:[]}));
  },[job()],{j1:form()});
  await page.goto(BASE,{waitUntil:'domcontentloaded'});
  await page.evaluate(()=>{location.hash='#job/j1'});
  await page.waitForSelector('[data-brand="0"]');
  await page.evaluate(()=>document.querySelector('[data-brand="0"]').scrollIntoView({block:'center'}));
}

async function tapSelect(page,selector){
  await page.evaluate(sel=>document.querySelector(sel).scrollIntoView({block:'center'}),selector);
  const box=await (await page.$(selector)).boundingBox();
  const x=box.x+Math.min(20,box.width/2),y=box.y+box.height/2;
  if(page.viewport()&&page.viewport().hasTouch)await page.touchscreen.tap(x,y);
  else await page.mouse.click(x,y);
}

test('the brand menu stays open across sync and a brand can be chosen',{timeout:120000},async(t)=>{
  if(!puppeteer)return t.skip('puppeteer-core is not installed');
  const html=fs.readFileSync('index.html','utf8');
  assert.match(html,/APP_VERSION='2\.77\.0 \(20261218\)'/);
  assert.match(fs.readFileSync('sw.js','utf8'),/ccsa-v2\.77\.0-20261218/);
  browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
  const viewports=[
    {width:390,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:2,shot:'brand_menu_phone.png'},
    {width:1280,height:800,deviceScaleFactor:1,shot:'brand_menu_desktop.png'}
  ];
  for(const viewport of viewports){
    const page=await browser.newPage();
    page.on('pageerror',err=>{throw err});
    await page.setViewport(viewport);
    await openJob(page);
    await tapSelect(page,'[data-brand="0"]');
    const held=await page.evaluate(()=>{
      const before=document.querySelector('[data-brand="0"]');
      before.dataset.mark='brand';
      const opened=before.matches(':open')&&document.activeElement===before;
      const bed=document.querySelector('[data-path="al.0.bedno"]').value;
      const comments=document.querySelector('[data-path="comments"]').value;
      applySyncResult({jobs:JOBS,forms:FORMS,dropJobs:[],dropPhotos:[],pullPhotos:[]});
      const after=document.querySelector('[data-mark="brand"]');
      return {opened:opened,label:before.selectedOptions[0].textContent,same:before===after,open:after.matches(':open'),focused:document.activeElement===after,bed:document.querySelector('[data-path="al.0.bedno"]').value,bedBefore:bed,comments:document.querySelector('[data-path="comments"]').value,commentsBefore:comments,hold:syncPaintHold};
    });
    assert.equal(held.opened,true,'brand menu opens');
    assert.equal(held.label,'Select brand');
    await page.screenshot({path:path.join(ART,viewport.shot)});
    assert.equal(held.same,true,'sync does not replace the open brand menu');
    assert.equal(held.open,true,'brand menu stays open after sync');
    assert.equal(held.focused,true);
    assert.equal(held.bed,'2');
    assert.equal(held.bedBefore,'2');
    assert.equal(held.comments,'keep me');
    assert.equal(held.commentsBefore,'keep me');
    assert.equal(held.hold,true);
    await page.select('[data-brand="0"]','Brooks');
    const chosen=await page.evaluate(()=>{
      const s=document.querySelector('[data-brand="0"]');
      const models=[...document.querySelector('[data-model="0"]').options].map(o=>o.value);
      return {brand:s.value,saved:FORMS.j1.al[0].manufacturer,models:models,comments:document.querySelector('[data-path="comments"]').value,bed:document.querySelector('[data-path="al.0.bedno"]').value,db:document.querySelector('[data-path="al.0.db"]').value,adjacent:document.querySelector('[data-path="al.0.adjacent"]').value};
    });
    assert.equal(chosen.brand,'Brooks');
    assert.equal(chosen.saved,'Brooks');
    assert.ok(chosen.models.indexOf('EIB650i')>=0);
    assert.ok(chosen.models.indexOf('PFC-450')>=0);
    assert.equal(chosen.models.indexOf('755LPSMA4'),-1);
    assert.equal(chosen.comments,'keep me');
    assert.equal(chosen.bed,'2');
    assert.equal(chosen.db,'85');
    assert.equal(chosen.adjacent,'Bed 1');
    await tapSelect(page,'[data-model="0"]');
    const modelHeld=await page.evaluate(()=>{
      const s=document.querySelector('[data-model="0"]');
      s.dataset.mark='model';
      const before=s;
      applySyncResult({jobs:JOBS,forms:FORMS,dropJobs:[],dropPhotos:[],pullPhotos:[]});
      const after=document.querySelector('[data-mark="model"]');
      return {open:after.matches(':open'),same:before===after,brand:FORMS.j1.al[0].manufacturer};
    });
    assert.equal(modelHeld.open,true,'model menu stays open after sync');
    assert.equal(modelHeld.same,true);
    assert.equal(modelHeld.brand,'Brooks');
    await page.select('[data-model="0"]','EIB3016');
    assert.equal(await page.evaluate(()=>FORMS.j1.al[0].model),'EIB3016');
    await tapSelect(page,'#agent');
    const agentHeld=await page.evaluate(()=>{
      const s=document.querySelector('#agent');
      s.dataset.mark='agent';
      const before=s;
      applySyncResult({jobs:JOBS,forms:FORMS,dropJobs:[],dropPhotos:[],pullPhotos:[]});
      const after=document.querySelector('[data-mark="agent"]');
      return {open:after.matches(':open'),same:before===after,agent:after.value,brand:FORMS.j1.al[0].manufacturer,model:FORMS.j1.al[0].model};
    });
    assert.equal(agentHeld.open,true,'agency menu stays open after sync');
    assert.equal(agentHeld.same,true);
    assert.equal(agentHeld.brand,'Brooks');
    assert.equal(agentHeld.model,'EIB3016');
    await page.evaluate(()=>document.querySelector('#agent').blur());
    await page.waitForFunction(()=>syncPaintHold===false);
    const afterBlur=await page.evaluate(()=>({brand:FORMS.j1.al[0].manufacturer,model:FORMS.j1.al[0].model,comments:document.querySelector('[data-path="comments"]').value,bed:document.querySelector('[data-path="al.0.bedno"]').value,shown:document.querySelector('[data-brand="0"]').value}));
    assert.equal(afterBlur.brand,'Brooks');
    assert.equal(afterBlur.model,'EIB3016');
    assert.equal(afterBlur.comments,'keep me');
    assert.equal(afterBlur.bed,'2');
    assert.equal(afterBlur.shown,'Brooks');
    await page.select('[data-brand="0"]','Other');
    const other=await page.evaluate(()=>{
      const c=document.querySelector('[data-custom="brand0"]');
      return {hidden:c.hidden,focused:document.activeElement===c,comments:document.querySelector('[data-path="comments"]').value};
    });
    assert.equal(other.hidden,false);
    assert.equal(other.focused,true);
    assert.equal(other.comments,'keep me');
    await page.close();
  }
});
