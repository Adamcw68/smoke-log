/* Which Google Calendar this signed-in technician reads and updates.
   Smoke-alarm jobs use the shared calendar. A personal (primary) calendar is
   never the default, never a fallback, and never selected for those jobs.
   A job remembers the calendar it came from, and a colour update is only sent there. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.CCSACalPick=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const ADAM_EMAIL='bearus69@gmail.com';
  const SHARED_ID='a7rbih2gfr6rcfol434u08lt4k@group.calendar.google.com';
  const SHARED_NAME='Smoke alarm calendar';
  const BLOCK_MSG='The personal calendar is not used. Smoke alarms stay on the smoke alarm calendar.';
  const MISSING_MSG='The smoke alarm calendar was not found on this Google account. The personal calendar is not used.';
  const EVENTS_SCOPE='https://www.googleapis.com/auth/calendar.events';
  const LIST_SCOPE='https://www.googleapis.com/auth/calendar.calendarlist.readonly';
  const STORE_KEY='ccsa.calpick.v1';

  function clean(v){return String(v==null?'':v).replace(/\s+/g,' ').trim()}
  function emailOf(v){return clean(v).toLowerCase()}
  function loginHint(email){
    const e=emailOf(email);
    return e.indexOf('@')>0?e:'';
  }
  function defaultChoice(){
    return {id:SHARED_ID,summary:SHARED_NAME,source:'default',missing:false,error:''};
  }
  function readMap(storage){
    try{
      const raw=storage&&storage.getItem?storage.getItem(STORE_KEY):'';
      const data=raw?JSON.parse(raw):{};
      return data&&typeof data==='object'&&!Array.isArray(data)?data:{};
    }catch(e){return {}}
  }
  function writeMap(storage,map){
    if(!storage||!storage.setItem)return;
    storage.setItem(STORE_KEY,JSON.stringify(map));
  }
  function normaliseList(items){
    return (items||[]).map(function(item){
      if(!item||!item.id)return null;
      return {id:String(item.id),summary:clean(item.summary)||String(item.id),primary:!!item.primary};
    }).filter(Boolean);
  }
  function primaryId(list){
    const row=normaliseList(list).filter(function(item){return item.primary})[0];
    return row?row.id:'';
  }
  /* "primary", the account email, and the calendar flagged primary are the personal calendar. */
  function isPersonal(id,email,list){
    const value=clean(id);
    if(!value||value===SHARED_ID)return false;
    if(value.toLowerCase()==='primary')return true;
    if(emailOf(email)&&emailOf(value)===emailOf(email))return true;
    const real=primaryId(list);
    return !!real&&value===real;
  }
  function peek(storage,email){
    const e=emailOf(email);
    if(!e)return null;
    const row=readMap(storage)[e];
    if(!row||!row.id)return null;
    return {id:String(row.id),summary:clean(row.summary)||String(row.id),updated:row.updated||''};
  }
  function remember(storage,email,choice){
    const e=emailOf(email);
    if(!e||!choice||!choice.id)return null;
    const personal=isPersonal(choice.id,e);
    const id=personal?SHARED_ID:String(choice.id);
    const summary=personal?SHARED_NAME:(clean(choice.summary)||id);
    const map=readMap(storage);
    const row={id:id,summary:summary,updated:personal?new Date().toISOString():(choice.updated||new Date().toISOString())};
    map[e]=row;
    writeMap(storage,map);
    return {id:row.id,summary:row.summary,updated:row.updated,source:personal?'migrated':'saved',replaced:personal?String(choice.id):''};
  }
  function recall(storage,email){
    const e=emailOf(email);
    if(!e)return null;
    const row=peek(storage,e);
    if(!row)return null;
    if(isPersonal(row.id,e)){
      const migrated=remember(storage,e,{id:SHARED_ID,summary:SHARED_NAME});
      return migrated?Object.assign({},migrated,{source:'migrated',replaced:String(row.id)}):null;
    }
    return {id:row.id,summary:row.summary,updated:row.updated,source:'saved',replaced:''};
  }
  function migrateStore(storage,list){
    const map=readMap(storage);
    let changed=false;
    Object.keys(map).forEach(function(email){
      const row=map[email];
      if(!row||!row.id||!isPersonal(row.id,email,list))return;
      map[email]={id:SHARED_ID,summary:SHARED_NAME,updated:new Date().toISOString()};
      changed=true;
    });
    if(changed)writeMap(storage,map);
    return changed;
  }
  function chooseFromList(email,items){
    const list=normaliseList(items);
    const shared=list.filter(function(item){return item.id===SHARED_ID})[0];
    if(shared)return {id:SHARED_ID,summary:shared.summary||SHARED_NAME,source:'default',missing:false,error:''};
    return {id:SHARED_ID,summary:SHARED_NAME,source:'default',missing:true,error:MISSING_MSG};
  }
  function settle(choice,email,list){
    if(choice&&choice.id&&!isPersonal(choice.id,email,list)){
      return {id:String(choice.id),summary:clean(choice.summary)||String(choice.id),source:choice.source||'saved',blocked:false,replaced:'',error:choice.error||'',missing:!!choice.missing};
    }
    const had=!!(choice&&choice.id);
    return {id:SHARED_ID,summary:SHARED_NAME,source:had?'migrated':'default',blocked:had,replaced:had?String(choice.id):'',error:had?BLOCK_MSG:'',missing:false};
  }
  function pickerRows(list,choice,email){
    const selected=settle(choice,email,list);
    const rows=normaliseList(list).filter(function(item){
      return item.id!==selected.id&&item.id!==SHARED_ID&&!isPersonal(item.id,email,list);
    });
    if(selected.id!==SHARED_ID)rows.unshift({id:selected.id,summary:selected.summary||selected.id,primary:false});
    const shared=normaliseList(list).filter(function(item){return item.id===SHARED_ID})[0];
    rows.unshift({id:SHARED_ID,summary:(shared&&shared.summary)||SHARED_NAME,primary:false});
    return rows;
  }
  function withChoice(list,choice){return pickerRows(list,choice)}
  /* "primary" and the account's real primary id are the same calendar.
     Callers still must not read or write that calendar. */
  function sameCalendar(a,b,list){
    const left=String(a||''),right=String(b||'');
    if(!left||!right)return false;
    if(left===right)return true;
    const real=primaryId(list);
    if(!real)return false;
    const norm=function(id){return id==='primary'?real:id};
    return norm(left)===norm(right);
  }
  /* A job is patched only on the calendar it was imported from.
     A personal calendar is never a patch target. */
  function patchCalendarId(job,activeId,list,email){
    const own=job&&job.calCalendarId?String(job.calCalendarId):'';
    const target=own||String(activeId||'');
    if(!target||isPersonal(target,email,list))return '';
    return target;
  }
  function mayPatch(job,activeId,list,email){
    const own=job&&job.calCalendarId?String(job.calCalendarId):'';
    const active=String(activeId||'');
    if(isPersonal(own,email,list)||isPersonal(active,email,list))return false;
    if(!own)return !!active;
    return sameCalendar(own,active,list);
  }
  return {
    ADAM_EMAIL:ADAM_EMAIL,SHARED_ID:SHARED_ID,SHARED_NAME:SHARED_NAME,
    BLOCK_MSG:BLOCK_MSG,MISSING_MSG:MISSING_MSG,
    EVENTS_SCOPE:EVENTS_SCOPE,LIST_SCOPE:LIST_SCOPE,STORE_KEY:STORE_KEY,
    loginHint:loginHint,defaultChoice:defaultChoice,recall:recall,remember:remember,
    migrateStore:migrateStore,isPersonal:isPersonal,settle:settle,pickerRows:pickerRows,
    normaliseList:normaliseList,chooseFromList:chooseFromList,withChoice:withChoice,
    sameCalendar:sameCalendar,patchCalendarId:patchCalendarId,mayPatch:mayPatch
  };
});
