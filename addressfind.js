/* Address search for the job list and the agency portal.
   A typed street can use St or Street, 1/14 or Unit 1 14, and any part of the suburb.
   Matching does not depend on letter case, commas or extra spaces. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.CCSAAddress=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const SUFFIX={
    st:'street',street:'street',
    rd:'road',road:'road',
    ave:'avenue',av:'avenue',avenue:'avenue',
    dr:'drive',drive:'drive',
    ct:'court',crt:'court',court:'court',
    pl:'place',place:'place',
    cres:'crescent',cr:'crescent',crescent:'crescent',
    tce:'terrace',ter:'terrace',terrace:'terrace',
    pde:'parade',parade:'parade',
    hwy:'highway',highway:'highway',
    ln:'lane',lane:'lane',
    cl:'close',close:'close',
    bvd:'boulevard',blvd:'boulevard',boulevard:'boulevard',
    cct:'circuit',cir:'circuit',circuit:'circuit',
    esp:'esplanade',esplanade:'esplanade',
    wy:'way',way:'way',
    sq:'square',square:'square'
  };

  function canon(text){
    let s=String(text||'').toLowerCase().replace(/['’.]/g,'').replace(/&/g,' and ');
    s=s.replace(/[^a-z0-9/]+/g,' ').replace(/\s+/g,' ').trim();
    s=s.replace(/\bu(\d+)\s*\/\s*(\d+)\b/g,'$1/$2');
    s=s.replace(/\bu(\d+)\s+(\d+)\b/g,'$1/$2');
    s=s.replace(/\b(\d+)\s*\/\s*(\d+)\b/g,'$1/$2');
    s=s.replace(/\b(?:unit|apt|apartment|flat|shop|u)\s+(\d+)\s+(\d+)\b/g,'$1/$2');
    s=s.replace(/\b(?:unit|apt|apartment|flat|shop|u)\s+(\d+\/\d+)\b/g,'$1');
    s=s.split(' ').map(function(word){return SUFFIX[word]||word}).join(' ');
    return s.replace(/\s+/g,' ').trim();
  }
  function hay(parts){
    const list=Array.isArray(parts)?parts:[parts];
    return canon(list.filter(function(part){return part!=null&&String(part).trim()!==''}).join(' '));
  }
  function matches(parts,query){
    const raw=String(query||'').trim();
    if(!raw)return true;
    const needle=canon(raw);
    if(!needle)return false;
    const found=hay(parts);
    return needle.split(' ').every(function(word){return found.indexOf(word)>=0});
  }
  function tidy(v){return String(v||'').replace(/\s+/g,' ').trim()}
  function trimEdge(v){return tidy(v).replace(/^[,]+|[,]+$/g,'').trim()}
  /* Street (including a unit) on the first line, suburb and postcode on the second. */
  function addressLines(addr,street,town){
    addr=tidy(addr);
    street=tidy(street);
    town=tidy(town);
    if(street&&addr.toLowerCase().indexOf(street.toLowerCase())===0){
      return {line1:street,line2:trimEdge(addr.slice(street.length))};
    }
    if(town){
      const at=addr.toLowerCase().lastIndexOf(town.toLowerCase());
      if(at>0){
        const line1=trimEdge(addr.slice(0,at));
        const line2=trimEdge(addr.slice(at));
        if(line1)return {line1:line1,line2:line2};
      }
    }
    const comma=addr.lastIndexOf(',');
    if(comma>0)return {line1:trimEdge(addr.slice(0,comma)),line2:trimEdge(addr.slice(comma+1))};
    if(addr)return {line1:addr,line2:''};
    return {line1:street||town,line2:street&&town?town:''};
  }
  function jobFields(job,form){
    job=job||{};
    form=form||{};
    return [job.addr,job.street,job.town,job.ident,job.agent,job.contact,job.section,form.addr,form.ident];
  }
  /* A typed search looks at every job, including archived and completed ones.
     An empty search returns the list unchanged so the to-do / done / archived tabs still apply. */
  function searchJobs(jobs,forms,query){
    const q=String(query||'');
    if(!q.trim())return (jobs||[]).slice();
    return (jobs||[]).filter(function(job){
      return matches(jobFields(job,forms&&job&&forms[job.id]),q);
    });
  }
  /* Firestore doc ids encode "|" as %7C. Both spellings are the same job id. */
  function canonicalJobId(id){
    let s=String(id==null?'':id);
    for(let i=0;i<2;i++){
      if(s.indexOf('%')<0)break;
      try{
        const next=decodeURIComponent(s);
        if(next===s)break;
        s=next;
      }catch(e){break}
    }
    return s;
  }
  const PLACE=/\b(?:nsw|qld|vic|tas|sa|wa|act|nt)\b/gi;
  const STREET_WORD={street:1,road:1,avenue:1,drive:1,court:1,place:1,crescent:1,terrace:1,parade:1,highway:1,lane:1,close:1,boulevard:1,circuit:1,esplanade:1,way:1,square:1};
  /* Street number and name only. Suburb, state and postcode are a suffix, not a different property. */
  function propertyKey(job,form){
    job=job||{};
    form=form||{};
    const addr=tidy((form.addr)||job.addr||'');
    const street=tidy(job.street||'');
    const town=tidy(job.town||'');
    const lines=addressLines(addr||street,street,town);
    let s=canon(lines.line1||street||addr);
    const blob=addr+' '+street+' '+town;
    const hadPlace=/,/.test(addr)||PLACE.test(blob)||/\b\d{4}\b/.test(blob)||!!town;
    PLACE.lastIndex=0;
    s=s.replace(PLACE,' ').replace(/\b\d{4}\b/g,' ').replace(/\s+/g,' ').trim();
    PLACE.lastIndex=0;
    if(hadPlace){
      const words=s.split(' ').filter(Boolean);
      const hasSuffix=words.some(function(word){return STREET_WORD[word]});
      const hasNumber=words.some(function(word){return /\d/.test(word)});
      const last=words[words.length-1];
      if(hasSuffix&&hasNumber&&words.length>=3&&last&&!STREET_WORD[last]&&!/\d/.test(last)){
        words.pop();
        s=words.join(' ');
      }
    }
    return s;
  }
  function formForJob(forms,job){
    if(!forms||!job||forms[job.id]==null)return null;
    return forms[job.id];
  }
  function formRank(form){
    const finished=form&&form.done&&form.doneAt?1:0;
    const rev=+(form&&form.rev);
    const updated=Date.parse(form&&form.updated);
    return {finished:finished,rev:isFinite(rev)&&rev>0?rev:0,updated:isNaN(updated)?0:updated};
  }
  /* Output helper. The jobs array and each job are left unchanged. */
  function dedupeDayJobs(jobs,forms){
    const list=(jobs||[]).filter(function(job){return job&&job.id!=null});
    function better(current,job){
      if(!current)return job;
      const a=formRank(formForJob(forms,current));
      const b=formRank(formForJob(forms,job));
      if(a.finished!==b.finished)return b.finished>a.finished?job:current;
      if(a.rev!==b.rev)return b.rev>a.rev?job:current;
      if(a.updated!==b.updated)return b.updated>a.updated?job:current;
      return current;
    }
    const byId=new Map();
    list.forEach(function(job){
      const id=canonicalJobId(job.id);
      byId.set(id,better(byId.get(id)||null,job));
    });
    const byAddr=new Map();
    const order=[];
    byId.forEach(function(job){
      const key=propertyKey(job,formForJob(forms,job));
      if(!key){order.push(job);return}
      const prev=byAddr.get(key);
      if(!prev){byAddr.set(key,job);order.push(job);return}
      const winner=better(prev,job);
      byAddr.set(key,winner);
      const at=order.indexOf(prev);
      if(at>=0)order[at]=winner;
    });
    const chosen=new Set(order);
    return list.filter(function(job){return chosen.has(job)});
  }
  /* A download name Adam can read. Slashes and other filename marks are removed.
     State and postcode are left off so the street and suburb stay easy to see. */
  function fileSafe(v){
    return String(v||'').replace(/[\\:*?"<>|\u0000-\u001f]+/g,' ').replace(/\//g,'-').replace(/\s+/g,' ').trim();
  }
  function fileLabel(input){
    input=input||{};
    const addr=fileSafe(input.address||input.addr||'');
    let line='';
    if(addr){
      line=addr.replace(/,?\s*(NSW|QLD|VIC|SA|WA|TAS|NT|ACT)\b\s*\d{0,4}\s*$/i,'').replace(/,/g,' ');
      line=fileSafe(line);
    }
    if(!line){
      const street=fileSafe(input.street);
      const town=fileSafe(input.town);
      line=street;
      if(town&&line.toLowerCase().indexOf(town.toLowerCase())<0)line=(line+' '+town).trim();
      if(!line)line=town;
    }
    return (line||'Property').slice(0,90);
  }
  function downloadName(input,kind){
    const labels={
      worksheet:'Worksheet',
      worksheets:'Worksheets',
      compliance:'Compliance certificate',
      certificates:'Compliance certificates',
      report:'Service report'
    };
    return fileLabel(input)+' - '+(labels[kind]||labels.worksheet)+'.pdf';
  }
  return {canon:canon,matches:matches,jobFields:jobFields,searchJobs:searchJobs,addressLines:addressLines,canonicalJobId:canonicalJobId,propertyKey:propertyKey,dedupeDayJobs:dedupeDayJobs,fileLabel:fileLabel,downloadName:downloadName};
});
