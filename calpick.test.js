const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('fs');
const path=require('path');
const pick=require('./calpick.js');

const SHARED='a7rbih2gfr6rcfol434u08lt4k@group.calendar.google.com';
const CRAIG='craig@clarencecoastsmokealarms.com.au';
const ADAM='bearus69@gmail.com';

function memory(){
  const box={};
  return {getItem:function(k){return Object.prototype.hasOwnProperty.call(box,k)?box[k]:null},setItem:function(k,v){box[k]=v},dump:function(){return box}};
}

test('every account defaults to the smoke alarm calendar',function(){
  [ADAM,CRAIG,'',null,'Sam Lee'].forEach(function(email){
    const choice=pick.defaultChoice(email);
    assert.equal(choice.id,SHARED);
    assert.equal(choice.id,pick.SHARED_ID);
    assert.notEqual(choice.id,'primary');
    assert.equal(choice.missing,false);
  });
  assert.equal(pick.loginHint(' Craig@ClarenceCoastSmokeAlarms.com.au '),CRAIG);
  assert.equal(pick.loginHint(''),'');
});

test('a calendar list never falls back to primary or the first calendar',function(){
  const onlyPrimary=[{id:CRAIG,summary:'Craig',primary:true}];
  const missed=pick.chooseFromList(CRAIG,onlyPrimary);
  assert.equal(missed.id,SHARED);
  assert.equal(missed.missing,true);
  assert.match(missed.error,/personal calendar is not used/);
  assert.notEqual(missed.id,'primary');
  assert.notEqual(missed.id,CRAIG);

  const otherFirst=[
    {id:'other@group.calendar.google.com',summary:'Other jobs',primary:false},
    {id:CRAIG,summary:'Craig',primary:true}
  ];
  const other=pick.chooseFromList(CRAIG,otherFirst);
  assert.equal(other.id,SHARED);
  assert.equal(other.missing,true);
  assert.notEqual(other.id,'other@group.calendar.google.com');

  assert.equal(pick.chooseFromList(ADAM,[]).id,SHARED);
  assert.equal(pick.chooseFromList(ADAM,null).missing,true);
  assert.equal(pick.chooseFromList('',[{id:'primary',summary:'Primary calendar',primary:true}]).id,SHARED);

  const withShared=[
    {id:CRAIG,summary:'Craig',primary:true},
    {id:SHARED,summary:'Smoke alarms',primary:false}
  ];
  const hit=pick.chooseFromList(CRAIG,withShared);
  assert.equal(hit.id,SHARED);
  assert.equal(hit.missing,false);
  assert.equal(hit.summary,'Smoke alarms');
  assert.equal(hit.error,'');
  assert.equal(pick.chooseFromList(ADAM,withShared).id,SHARED);
});

test('a saved primary or personal calendar migrates to the smoke alarm calendar',function(){
  const store=memory();
  const remembered=pick.remember(store,CRAIG,{id:'primary',summary:'Primary calendar',updated:'2026-01-01T00:00:00.000Z'});
  assert.equal(remembered.id,SHARED);
  assert.equal(remembered.source,'migrated');
  assert.equal(remembered.replaced,'primary');
  assert.equal(JSON.parse(store.dump()[pick.STORE_KEY])[CRAIG].id,SHARED);
  assert.notEqual(JSON.parse(store.dump()[pick.STORE_KEY])[CRAIG].id,'primary');

  store.setItem(pick.STORE_KEY,JSON.stringify({
    [CRAIG]:{id:'primary',summary:'Primary calendar',updated:'2026-01-01T00:00:00.000Z'},
    [ADAM]:{id:ADAM,summary:'Adam',updated:'2026-01-01T00:00:00.000Z'},
    'sam@example.com':{id:'sam-jobs@group.calendar.google.com',summary:'Sam jobs',updated:'2026-01-01T00:00:00.000Z'}
  }));
  const craig=pick.recall(store,CRAIG);
  assert.equal(craig.id,SHARED);
  assert.equal(craig.source,'migrated');
  assert.equal(craig.replaced,'primary');
  assert.equal(pick.migrateStore(store,[{id:ADAM,summary:'Adam',primary:true}]),true);
  assert.equal(pick.recall(store,ADAM).id,SHARED);
  assert.equal(pick.recall(store,'sam@example.com').id,'sam-jobs@group.calendar.google.com');
  assert.equal(pick.migrateStore(store),false);
  assert.equal(pick.settle({id:'primary'},CRAIG).id,SHARED);
  assert.equal(pick.settle({id:'primary'},CRAIG).blocked,true);
  assert.match(pick.settle({id:ADAM},ADAM).error,/personal calendar/);
  assert.equal(pick.settle(null,CRAIG).id,SHARED);
  assert.equal(pick.settle(null,CRAIG).blocked,false);
  assert.equal(pick.settle({id:'craig-jobs@group.calendar.google.com',summary:'Craig jobs'},CRAIG).id,'craig-jobs@group.calendar.google.com');
});

test('two technicians can keep a non-personal calendar, and that choice survives a new store read',function(){
  const store=memory();
  const craigList=[
    {id:CRAIG,summary:'Craig',primary:true},
    {id:'craig-jobs@group.calendar.google.com',summary:'Craig jobs',primary:false}
  ];
  const adamList=[{id:SHARED,summary:'Smoke alarms',primary:false}];
  assert.equal(pick.chooseFromList(ADAM,adamList).id,SHARED);
  assert.equal(pick.chooseFromList(CRAIG,craigList).id,SHARED);
  pick.remember(store,CRAIG,{id:'craig-jobs@group.calendar.google.com',summary:'Craig jobs',updated:'2026-11-23T01:00:00.000Z'});
  pick.remember(store,ADAM,{id:SHARED,summary:'Smoke alarm calendar',updated:'2026-11-23T01:00:00.000Z'});
  const again=pick.recall(store,CRAIG);
  assert.equal(again.id,'craig-jobs@group.calendar.google.com');
  assert.equal(pick.recall(store,ADAM).id,SHARED);
  assert.notEqual(again.id,pick.recall(store,ADAM).id);
  const rows=pick.pickerRows(craigList,{id:'primary',summary:'Primary calendar'},CRAIG);
  assert.equal(rows.some(function(row){return row.primary||row.id==='primary'||row.id===CRAIG}),false);
  assert.equal(rows[0].id,SHARED);
  assert.equal(rows.some(function(row){return row.id==='craig-jobs@group.calendar.google.com'}),true);
});

test('a job on the personal calendar is not read or updated',function(){
  const jobs='craig-jobs@group.calendar.google.com';
  const job={id:'a',calCalendarId:jobs};
  const list=[{id:CRAIG,summary:'Craig',primary:true},{id:SHARED,summary:'Smoke alarms',primary:false}];
  assert.equal(pick.mayPatch(job,jobs,list,CRAIG),true);
  assert.equal(pick.mayPatch(job,SHARED,list,CRAIG),false);
  assert.equal(pick.patchCalendarId(job,SHARED,list,CRAIG),jobs);
  assert.equal(pick.mayPatch({id:'old'},SHARED,list,CRAIG),true);
  assert.equal(pick.patchCalendarId({id:'old'},SHARED,list,CRAIG),SHARED);
  assert.equal(pick.mayPatch({calCalendarId:'primary'},CRAIG,list,CRAIG),false);
  assert.equal(pick.patchCalendarId({calCalendarId:'primary'},CRAIG,list,CRAIG),'');
  assert.notEqual(pick.patchCalendarId({calCalendarId:'primary'},CRAIG,list,CRAIG),CRAIG);
  assert.notEqual(pick.patchCalendarId({calCalendarId:'primary'},CRAIG,list,CRAIG),'primary');
  assert.equal(pick.mayPatch({calCalendarId:'primary'},SHARED,list,CRAIG),false);
  assert.equal(pick.mayPatch({id:'old'},'primary',list,CRAIG),false);
  assert.equal(pick.patchCalendarId({id:'old'},'primary',list,CRAIG),'');
  assert.equal(pick.mayPatch({calCalendarId:CRAIG},SHARED,list,CRAIG),false);
  assert.equal(pick.patchCalendarId({calCalendarId:CRAIG},CRAIG,list,CRAIG),'');
  assert.equal(pick.isPersonal('primary',CRAIG,list),true);
  assert.equal(pick.isPersonal(CRAIG,CRAIG,list),true);
  assert.equal(pick.isPersonal(SHARED,ADAM,list),false);
  assert.equal(pick.isPersonal(jobs,CRAIG,list),false);
});

test('the phone app and saved calendar settings do not fall back to primary',function(){
  const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  const sync=fs.readFileSync(path.join(__dirname,'livesync.js'),'utf8');
  assert.match(html,/GCAL_ID='a7rbih2gfr6rcfol434u08lt4k@group\.calendar\.google\.com'/);
  assert.match(html,/personalCalendar\(/);
  assert.match(html,/The personal calendar is not used/);
  assert.doesNotMatch(html,/calCalendarId=real\.id/);
  assert.doesNotMatch(html,/id:'primary'|id:"primary"/);
  assert.match(sync,/acceptedCalendar\(/);
  assert.doesNotMatch(sync,/calendarId:'primary'|id:'primary'/);
});
