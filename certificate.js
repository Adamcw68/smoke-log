/* Compliance certificate PDF for one published visit.
   The bytes are built from the portal certificate record only.
   The worksheet PDF is a different file and can contain phone numbers, so it is not reused. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.CCSACertificate=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const PAGE_W=595.28;
  const PAGE_H=841.89;
  const ACCENT=[0.05,0.42,0.38];
  const RED=[0.94,0.18,0.20];
  const INK=[0.224,0.208,0.212];
  const MUTED=[0.373,0.357,0.361];
  const LINE=[0.788,0.776,0.776];
  const OK=[0.106,0.498,0.227];
  const BAD=[0.710,0.086,0.110];
  const PAPER=[0.965,0.961,0.961];
  const WHITE=[1,1,1];
  const LOGO_W=192;
  const LOGO_H=192;
  const LOGO_FLATE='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';

  function visitApi(){
    if(typeof CCSAVisit!=='undefined'&&CCSAVisit.describe)return CCSAVisit;
    if(typeof require==='function'){try{return require('./visittype.js')}catch(e){return null}}
    return null;
  }
  function visitLine(form){
    const api=visitApi();
    const described=api&&api.describe?api.describe(form):null;
    return described&&described.kind==='off'?safeLine(described.line):'';
  }
  function dataApi(){
    if(typeof CCSAPortalData!=='undefined')return CCSAPortalData;
    if(typeof require==='function'){
      try{return require('./portaldata.js')}catch(e){return null}
    }
    return null;
  }
  function ascii(v){
    return String(v==null?'':v).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/[^\x20-\x7E]/g,' ');
  }
  function esc(v){
    return ascii(v).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
  }
  function num(n){return (Math.round(n*100)/100).toFixed(2)}
  function rgb(c){return num(c[0])+' '+num(c[1])+' '+num(c[2])}
  function widthOf(text,size,bold){
    return ascii(text).length*size*(bold?0.56:0.52);
  }
  function wrap(text,size,maxW,bold){
    const words=ascii(text).split(/\s+/).filter(Boolean);
    const lines=[];
    let cur='';
    words.forEach(function(word){
      const next=cur?cur+' '+word:word;
      if(widthOf(next,size,bold)<=maxW)cur=next;
      else{
        if(cur)lines.push(cur);
        cur=word;
      }
    });
    if(cur)lines.push(cur);
    return lines.length?lines:[''];
  }
  function looksContact(s){
    const text=String(s||'');
    if(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text))return true;
    if(/(?:\+?61|0)[ \-]*[2-478](?:[ \-]*\d){8}\b/.test(text))return true;
    return false;
  }
  function safeLine(v){
    const s=ascii(v).replace(/\s+/g,' ').trim();
    if(!s||looksContact(s))return '';
    return s;
  }
  function dmy(value){
    const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value||'').slice(0,10));
    if(!m)return '';
    return m[3]+'/'+m[2]+'/'+m[1];
  }
  function validUntilDate(iso,compliant){
    if(!compliant)return '';
    const data=dataApi();
    const next=data&&data.addMonths?data.addMonths(String(iso||'').slice(0,10),12):'';
    return dmy(next);
  }
  function party(code){
    const data=dataApi();
    const found=data&&data.agencyFromCode?data.agencyFromCode(code):null;
    if(found&&found.privateOwner)return {privateOwner:true,agency:''};
    if(found&&found.name)return {privateOwner:false,agency:found.name};
    return {privateOwner:false,agency:safeLine(code)};
  }
  function reportLocation(location){
    return safeLine(String(location||'').replace(/^(Ceiling|Wall),\s*/i,''));
  }
  function productDescription(alarm){
    const power=String(alarm&&alarm.power||'').toLowerCase();
    const type=String(alarm&&alarm.type||'');
    const sensor=/photo/i.test(type)?'Photoelectric':/ion/i.test(type)?'Ionisation':/heat/i.test(type)?'Heat':(safeLine(type)||'Smoke');
    const hardwired=/240/.test(power);
    const nine=/9v/.test(power);
    const lith=/lithium/.test(power);
    if(hardwired&&lith)return '240V Lithium '+sensor+' Alarm';
    if(lith)return 'Lithium Battery '+sensor+' Alarm';
    if(hardwired)return '240V '+sensor+' Alarm';
    if(nine)return '9V '+sensor+' Alarm';
    return sensor+' Alarm';
  }
  function actionFor(result){
    const r=String(result||'').toLowerCase();
    if(r==='replace')return 'Replaced';
    if(r==='fail')return 'Failed';
    if(r==='incomplete')return 'Incomplete';
    return 'Serviced';
  }
  const LAWS=[
    'Building Legislation Amendment (Smoke Alarms) Act 2005 No 57',
    'Section 146A of the Environmental Planning and Assessment Act 1979',
    'Australian Standard 3786',
    'Section 3.7.2.2 (houses) / Part E2, Spec 2.2a 3(c)(i) (units) of the Building Code of Australia'
  ];
  const LEGEND='240V: mains-powered (hard-wired), battery can be changed. 9V: battery only, battery can be changed. 240V lithium: mains-powered (hard-wired), sealed battery. Lithium: battery only, sealed battery.';
  function viewModel(cert,mode){
    cert=cert||{};
    const compliance=mode==='compliance';
    const who=party(cert.agencyCode);
    const owner=safeLine(cert.owner||cert.ownerName||'');
    let attention='';
    if(who.privateOwner)attention=owner?'Attention: '+owner:'Attention: The owner';
    else if(owner&&who.agency)attention='Attention: '+owner+' c/- '+who.agency;
    else if(who.agency)attention='c/- '+who.agency;
    else if(owner)attention='Attention: '+owner;
    const postal=[];
    String(cert.postal||'').split(/\n/).forEach(function(line){
      const clean=safeLine(line);
      if(clean)postal.push(clean);
    });
    const off=cert.visitKind==='off';
    const failed=(cert.alarms||[]).some(function(a){return String(a&&a.result||'').toLowerCase()==='fail'});
    const allPassed=(cert.alarms||[]).length>0&&(cert.alarms||[]).every(function(a){
      const r=String(a&&a.result||'').toLowerCase();
      return r==='pass'||r==='replace';
    });
    let validUntil=validUntilDate(cert.date,!failed);
    let serviceReason='Subscription Service';
    let rowReason='Annual Maintenance';
    if(off){
      serviceReason='Off-annual service';
      rowReason=safeLine(cert.visitReason)||'Off-annual service visit';
      if(allPassed)validUntil=validUntilDate(cert.date,true);
      else if(failed)validUntil='';
      else validUntil=dmy(cert.priorDue);
    }
    const alarms=(cert.alarms||[]).map(function(a){
      return {
        n:a.n,
        product:productDescription(a),
        location:reportLocation(a.location),
        expiry:a.expiry||'',
        action:actionFor(a.result),
        reason:rowReason
      };
    });
    return {
      title:compliance?'COMPLIANCE CERTIFICATE':'SERVICE REPORT',
      brand:'Clarence Coast Smoke Alarms',
      phone:'0412 092 233',
      attention:attention,
      postal:postal,
      reportDate:dmy(cert.date),
      validUntil:validUntil,
      serviceAddress:safeLine(cert.address),
      jobNumber:safeLine(cert.ident||''),
      serviceReason:serviceReason,
      inspector:compliance?'':safeLine(cert.tech),
      hideInspector:compliance,
      lastInspection:dmy(cert.lastInspection),
      compliant:!alarms.some(function(a){return a.action==='Failed'}),
      complianceLead:'Clarence Coast Smoke Alarms fitted or checked every alarm in the table below. This visit was recorded against:',
      failLead:'Clarence Coast Smoke Alarms inspected the alarms below. A row marked Failed did not pass the checks recorded on this visit.',
      laws:LAWS.slice(),
      batteryNote:'Where an alarm uses a battery that can be changed, a new battery was fitted on this visit.',
      alarms:alarms,
      legend:LEGEND,
      footer:'Tenant names, phone numbers and email addresses are not on this report.'
    };
  }
  function namedFile(source,kind){
    const api=addressApi();
    if(api&&api.downloadName)return api.downloadName(source,kind);
    return (kind==='compliance'?'Compliance certificate':kind==='report'?'Service report':'Worksheet')+'.pdf';
  }
  function fileName(cert){
    return namedFile({address:cert&&cert.address,street:cert&&cert.street,town:cert&&cert.town},'report');
  }
  function Doc(){
    this.ops=[];
    this.pages=[];
    this.top=0;
  }
  Doc.prototype.breakPage=function(){
    if(this.ops.length)this.pages.push(this.ops.join(''));
    this.ops=[];
    this.top=0;
  };
  Doc.prototype.need=function(h){
    if(this.top+h>PAGE_H-52){
      this.breakPage();
      this.header(true);
    }
  };
  Doc.prototype.cmd=function(s){this.ops.push(s)};
  Doc.prototype.rect=function(x,fromTop,w,h,color){
    const y=PAGE_H-fromTop-h;
    this.cmd(rgb(color)+' rg\n'+num(x)+' '+num(y)+' '+num(w)+' '+num(h)+' re f\n');
  };
  Doc.prototype.text=function(font,size,x,fromTop,str,color,tracking){
    const y=PAGE_H-fromTop-size;
    this.cmd(rgb(color)+' rg\nBT\n/'+font+' '+size+' Tf\n'+num(tracking||0)+' Tc\n1 0 0 1 '+num(x)+' '+num(y)+' Tm\n('+esc(str)+') Tj\nET\n');
  };
  Doc.prototype.roundPath=function(x,fromTop,w,h,r){
    const y=PAGE_H-fromTop-h;
    const x0=x,y0=y,x1=x+w,y1=y+h;
    const k=r*0.5523;
    const c=function(x1,y1,x2,y2,x3,y3){return num(x1)+' '+num(y1)+' '+num(x2)+' '+num(y2)+' '+num(x3)+' '+num(y3)+' c\n'};
    this.cmd(num(x0+r)+' '+num(y0)+' m\n'
      +num(x1-r)+' '+num(y0)+' l\n'
      +c(x1-r+k,y0,x1,y0+r-k,x1,y0+r)
      +num(x1)+' '+num(y1-r)+' l\n'
      +c(x1,y1-r+k,x1-r+k,y1,x1-r,y1)
      +num(x0+r)+' '+num(y1)+' l\n'
      +c(x0+r-k,y1,x0,y1-r+k,x0,y1-r)
      +num(x0)+' '+num(y0+r)+' l\n'
      +c(x0,y0+r-k,x0+r-k,y0,x0+r,y0)
      +'h\n');
  };
  Doc.prototype.logo=function(x,fromTop,size){
    this.rect(x,fromTop,size,size,WHITE);
    const inset=3.2;
    const y=PAGE_H-(fromTop+inset)-(size-inset*2);
    this.cmd('q\n'+num(size-inset*2)+' 0 0 '+num(size-inset*2)+' '+num(x+inset)+' '+num(y)+' cm\n/Im1 Do\nQ\n');
    this.roundPath(x,fromTop,size,size,6);
    this.cmd(rgb(RED)+' RG\n2.2 w\n1 J 1 j\nS\n');
  };
  Doc.prototype.checkBox=function(x,fromTop){
    const s=12;
    const y=PAGE_H-fromTop-s;
    this.roundPath(x,fromTop,s,s,2);
    this.cmd(rgb(RED)+' rg\nf\n');
    this.cmd('1 1 1 RG\n1.6 w\n1 J 1 j\n'+num(x+2.3)+' '+num(y+5.4)+' m\n'+num(x+4.8)+' '+num(y+2.7)+' l\n'+num(x+9.7)+' '+num(y+8.8)+' l\nS\n');
  };
  Doc.prototype.bullet=function(x,fromTop){
    const cy=PAGE_H-fromTop-4.4;
    const r=2.7;
    const k=r*0.5523;
    const c=function(x1,y1,x2,y2,x3,y3){return num(x1)+' '+num(y1)+' '+num(x2)+' '+num(y2)+' '+num(x3)+' '+num(y3)+' c\n'};
    this.cmd(rgb(INK)+' rg\n'+num(x)+' '+num(cy+r)+' m\n'
      +c(x+k,cy+r,x+r,cy+k,x+r,cy)
      +c(x+r,cy-k,x+k,cy-r,x,cy-r)
      +c(x-k,cy-r,x-r,cy-k,x-r,cy)
      +c(x-r,cy+k,x-k,cy+r,x,cy+r)
      +'f\n');
  };
  Doc.prototype.header=function(continued,kicker){
    this.logo(36,14,46);
    this.text('F1',8,92,16,kicker||'SERVICE REPORT',MUTED,0.7);
    this.text('F2',13,92,30,'Clarence Coast Smoke Alarms',INK);
    this.text('F1',8,92,48,'0412 092 233',MUTED);
    const ruleY=PAGE_H-68;
    this.cmd(rgb(RED)+' RG\n2.2 w\n36 '+num(ruleY)+' m '+num(PAGE_W-36)+' '+num(ruleY)+' l S\n');
    if(continued)this.text('F1',8,470,16,'continued',MUTED);
    this.top=82;
  };
  Doc.prototype.finish=function(){
    if(this.ops.length)this.pages.push(this.ops.join(''));
    this.ops=[];
    return this.pages;
  };

  function drawCertificate(cert,mode){
    const view=viewModel(cert,mode);
    const doc=new Doc();
    doc.header(false,view.title);
    if(view.serviceAddress){
      wrap(view.serviceAddress,16,PAGE_W-72,true).forEach(function(line){
        doc.text('F2',16,36,doc.top,line,INK);
        doc.top+=20;
      });
      doc.top+=6;
    }
    const dateY=doc.top;
    doc.text('F1',9,360,dateY,'Report Date: '+(view.reportDate||''),INK);
    if(view.validUntil)doc.text('F1',9,360,dateY+12,'Valid until: '+view.validUntil,INK);
    wrap(view.attention,9,300,false).forEach(function(line){
      doc.text('F1',9,36,doc.top,line,INK);
      doc.top+=12;
    });
    view.postal.forEach(function(line){
      doc.text('F1',9,36,doc.top,line,INK);
      doc.top+=12;
    });
    doc.top=Math.max(doc.top,dateY+(view.validUntil?26:14))+12;
    const detailY=doc.top;
    doc.text('F2',9,36,detailY,'SERVICE DETAILS',INK);
    doc.cmd(rgb(INK)+' RG\n0.6 w\n36 '+num(PAGE_H-detailY-11)+' m 118 '+num(PAGE_H-detailY-11)+' l S\n');
    const addrX=36+widthOf('SERVICE DETAILS',9,true)+8;
    const addrLines=wrap(view.serviceAddress,10,300-(addrX-36),true);
    addrLines.forEach(function(line,i){
      doc.text('F2',10,addrX,detailY+i*13,line,INK);
    });
    const side=[
      ['Job Number',view.jobNumber],
      ['Service Reason',view.serviceReason]
    ];
    if(view.validUntil)side.push(['Valid until',view.validUntil]);
    if(!view.hideInspector)side.push(['Inspected by',view.inspector]);
    side.push(['Last Inspection Date',view.lastInspection]);
    let sy=detailY;
    side.forEach(function(pair){
      doc.text('F1',8,380,sy,pair[0],MUTED);
      if(pair[1])doc.text('F2',9,380,sy+11,pair[1],INK);
      sy+=24;
    });
    doc.top=detailY+Math.max(addrLines.length,1)*13+12;
    if(view.compliant)doc.checkBox(36,doc.top);
    const lead=view.compliant?view.complianceLead:view.failLead;
    wrap(lead,8.5,330,false).forEach(function(line){
      doc.text('F1',8.5,54,doc.top,line,INK);
      doc.top+=11;
    });
    doc.top+=2;
    view.laws.forEach(function(law){
      const lines=wrap(law,8,320,false);
      doc.bullet(40,doc.top);
      lines.forEach(function(line){
        doc.text('F1',8,54,doc.top,line,INK);
        doc.top+=11;
      });
      doc.top+=3;
    });
    doc.top+=6;
    wrap(view.batteryNote,8,500,false).forEach(function(line){
      doc.text('F1',8,36,doc.top,line,INK);
      doc.top+=10;
    });
    doc.top+=8;
    const cols=[
      {label:'Product Description',x:36,w:190},
      {label:'Location',x:210,w:90},
      {label:'Expiry Date',x:300,w:70},
      {label:'Action',x:375,w:70},
      {label:'Reason',x:450,w:110}
    ];
    function tableHead(){
      doc.need(16);
      cols.forEach(function(col){doc.text('F2',7.5,col.x,doc.top,col.label,INK)});
      doc.cmd(rgb(RED)+' RG\n1.2 w\n36 '+num(PAGE_H-doc.top-11)+' m '+num(PAGE_W-36)+' '+num(PAGE_H-doc.top-11)+' l S\n');
      doc.top+=16;
    }
    tableHead();
    if(!view.alarms.length){
      doc.text('F1',8,36,doc.top,'No alarms were recorded on this report.',MUTED);
      doc.top+=12;
    }
    view.alarms.forEach(function(alarm){
      const product=wrap(alarm.product,8,180,false);
      const loc=wrap(alarm.location||'',8,84,false);
      const lines=Math.max(product.length,loc.length,1);
      const h=lines*10+4;
      if(doc.top+h>PAGE_H-70){
        doc.breakPage();
        doc.header(true);
        tableHead();
      }
      product.forEach(function(line,i){doc.text('F1',8,cols[0].x,doc.top+i*10,line,INK)});
      loc.forEach(function(line,i){doc.text('F1',8,cols[1].x,doc.top+i*10,line,INK)});
      doc.text('F1',8,cols[2].x,doc.top,alarm.expiry||'',INK);
      doc.text('F1',8,cols[3].x,doc.top,alarm.action,INK);
      doc.text('F1',8,cols[4].x,doc.top,alarm.reason,INK);
      doc.top+=h;
    });
    doc.top+=10;
    wrap(view.legend,7,PAGE_W-72,false).forEach(function(line){
      doc.need(10);
      doc.text('F1',7,36,doc.top,line,MUTED);
      doc.top+=9;
    });
    doc.top+=8;
    doc.need(12);
    doc.text('F1',7,36,doc.top,view.footer,MUTED);
    return doc.finish();
  }
  function b64bytes(s){
    const bin=atob(s);
    const out=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i)&255;
    return out;
  }
  function logoStream(){
    if(logoStream.cache)return logoStream.cache;
    const bytes=b64bytes(LOGO_FLATE);
    let s='';
    for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));
    logoStream.cache=s;
    return s;
  }
  function buildPdf(pages){
    const n=pages.length||1;
    const contents=pages.length?pages:['BT\n/F1 12 Tf\n36 800 Td\n(Empty certificate) Tj\nET\n'];
    const objs=[];
    objs[1]='<< /Type /Catalog /Pages 2 0 R >>';
    const kids=[];
    for(let i=0;i<n;i++)kids.push((6+i*2)+' 0 R');
    objs[2]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>';
    objs[3]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
    objs[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';
    const logo=logoStream();
    objs[5]={stream:logo,dict:'<< /Type /XObject /Subtype /Image /Width '+LOGO_W+' /Height '+LOGO_H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /Length '+logo.length+' >>'};
    contents.forEach(function(stream,i){
      const pageNum=6+i*2;
      const contentNum=pageNum+1;
      objs[pageNum]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Contents '+contentNum+' 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R >> >> >>';
      objs[contentNum]={stream:stream};
    });
    let body='%PDF-1.4\n';
    const offsets=[0];
    for(let i=1;i<objs.length;i++){
      if(objs[i]==null)continue;
      offsets[i]=body.length;
      if(objs[i].stream!=null){
        const stream=objs[i].stream;
        const dict=objs[i].dict||('<< /Length '+stream.length+' >>');
        body+=i+' 0 obj '+dict+' stream\n'+stream+'endstream\nendobj\n';
      }else body+=i+' 0 obj '+objs[i]+' endobj\n';
    }
    const xrefAt=body.length;
    const size=offsets.length;
    let xref='xref\n0 '+size+'\n';
    xref+='0000000000 65535 f \n';
    for(let i=1;i<size;i++)xref+=String(offsets[i]||0).padStart(10,'0')+' 00000 n \n';
    body+=xref+'trailer << /Size '+size+' /Root 1 0 R >>\nstartxref\n'+xrefAt+'\n%%EOF\n';
    const out=new Uint8Array(body.length);
    for(let i=0;i<body.length;i++)out[i]=body.charCodeAt(i)&255;
    return out;
  }
  function buildCertificatePdf(cert){
    return buildPdf(drawCertificate(cert||{}));
  }
  function complianceModel(cert,extra){
    extra=extra||{};
    const report=viewModel(cert||{});
    const due=report.compliant?report.validUntil:'';
    const ok=!!(report.compliant&&due);
    return {
      title:'COMPLIANCE CERTIFICATE',
      brand:'Clarence Coast Smoke Alarms',
      phone:report.phone,
      attention:report.attention,
      address:report.serviceAddress,
      statement:ok?report.complianceLead:report.failLead,
      validUntil:ok?due:'',
      validLabel:ok?'Valid until':'',
      date:report.reportDate,
      alarms:report.alarms.map(function(a){return {product:a.product,location:a.location}}),
      footer:report.footer
    };
  }
  function drawCompliance(cert){
    return drawCertificate(cert,'compliance');
  }
  function buildCompliancePdf(cert,extra){
    return buildPdf(drawCompliance(cert||{},extra||{}));
  }
  function complianceFileName(cert){
    return namedFile({address:cert&&cert.address,street:cert&&cert.street,town:cert&&cert.town},'compliance');
  }
  function isoDate(value){
    const s=String(value||'').slice(0,10);
    return /^\d{4}-\d{2}-\d{2}$/.test(s)?s:'';
  }
  function pad2(n){return String(n).padStart(2,'0')}
  /* A date-only value is that day. A clock time is the Australia/Sydney day, not the UTC date. */
  function calendarDay(value){
    if(value==null||value==='')return '';
    if(typeof value==='number')return isNaN(value)?'':sydneyDate(value);
    const s=String(value).trim();
    if(!s)return '';
    let m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if(m)return m[1]+'-'+m[2]+'-'+m[3];
    m=/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/.exec(s);
    if(m){
      let y=+m[3];if(y<100)y+=2000;
      const d=+m[1],mo=+m[2];
      if(d>=1&&d<=31&&mo>=1&&mo<=12)return String(y)+'-'+pad2(mo)+'-'+pad2(d);
    }
    const t=Date.parse(s);
    if(!isNaN(t))return sydneyDate(t);
    m=/^(\d{4}-\d{2}-\d{2})/.exec(s);
    return m?m[1]:'';
  }
  function sydneyDate(ms){
    const fmt=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',year:'numeric',month:'2-digit',day:'2-digit'});
    const p=Object.fromEntries(fmt.formatToParts(new Date(ms)).map(function(x){return [x.type,x.value]}));
    return p.year+'-'+p.month+'-'+p.day;
  }
  function slicedDay(value){
    const m=/^(\d{4}-\d{2}-\d{2})/.exec(String(value||'').trim());
    return m?m[1]:'';
  }
  function anchorDay(job,form){
    const stamps=[form&&form.updated,form&&form.doneAt,job&&job.updated,job&&job.arch].map(calendarDay).filter(Boolean);
    return stamps.sort().slice(-1)[0]||'';
  }
  /* Finished work keeps a date the technician typed. Otherwise it uses the Sydney day
     it was completed. A stale date yields to a later appointment only when that
     appointment is not still in the future. */
  function jobDay(job,form){
    const svcDay=calendarDay(job&&job.svc);
    const raw=String(form&&form.date!=null?form.date:'').trim();
    const written=calendarDay(raw);
    if(jobFinished(job,form)){
      if(form&&form.dateSet&&written)return written;
      const doneDay=calendarDay(form&&form.doneAt);
      if(doneDay)return doneDay;
      const anchor=anchorDay(job,form);
      const slice=slicedDay(job&&job.svc);
      const utc=/Z$/i.test(String(job&&job.svc||'').trim());
      if(svcDay&&written&&svcDay>written){
        const future=!!(anchor&&svcDay>anchor);
        if(!future&&(anchor||(utc&&written===slice)))return svcDay;
      }
      if(written)return written;
      return svcDay;
    }
    if(!written)return svcDay;
    const dateOnly=/^\d{4}-\d{2}-\d{2}$/.test(raw)||/^\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}$/.test(raw);
    const slice=slicedDay(job&&job.svc);
    const utc=/Z$/i.test(String(job&&job.svc||'').trim());
    if(dateOnly&&utc&&svcDay&&slice&&written===slice&&written!==svcDay)return svcDay;
    return written;
  }
  function completionPatch(form,on,when){
    const next=Object.assign({},form||{});
    const stamp=when||new Date().toISOString();
    if(on){
      next.done=true;
      if(!next.doneAt)next.doneAt=stamp;
      if(!next.dateSet){
        if(!next.dateAuto)next.dateBeforeDone=next.date||'';
        next.date=calendarDay(stamp)||next.date||'';
        next.dateAuto=true;
      }
    }else{
      next.done=false;
      next.doneAt='';
      if(next.dateAuto&&!next.dateSet){
        next.date=next.dateBeforeDone||'';
        next.dateAuto=false;
        next.dateBeforeDone='';
      }
    }
    return next;
  }
  function jobFinished(job,form){
    return !!((form&&form.done)||(job&&job.arch));
  }
  function routeKey(job){
    job=job||{};
    const when=job.svc?Date.parse(job.svc):NaN;
    if(!isNaN(when))return '0|'+String(when).padStart(14,'0')+'|'+String(job.row||0).padStart(5,'0')+'|'+String(job.addr||'');
    const order=job.order!=null?String(job.order).padStart(5,'0'):'z';
    return '1|'+order+'|'+String(job.row||0).padStart(5,'0')+'|'+String(job.addr||'');
  }
  function agencyMatch(job,form,agencyId){
    if(!agencyId)return true;
    const data=dataApi();
    const code=(form&&form.agent)||(job&&job.agent)||'';
    const found=data&&data.agencyFromCode?data.agencyFromCode(code):null;
    if(agencyId==='private')return !!(found&&found.privateOwner);
    return !!(found&&(found.id===agencyId||found.code===agencyId));
  }
  function dayFileName(date){
    const day=isoDate(date)||'undated';
    return {worksheetFile:'CCSA-worksheets-'+day+'.pdf',certificateFile:'CCSA-certificates-'+day+'.pdf',zipFile:'CCSA-day-pdfs-'+day+'.zip'};
  }
  function fileSlug(value){
    const slug=String(value||'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,48);
    return slug||'job';
  }
  function oneFileName(job,form){
    return namedFile({
      street:job&&job.street,
      town:job&&job.town,
      address:(form&&form.addr)||(job&&job.addr)||(job&&job.address)||''
    },'worksheet');
  }
  function zipPdfName(source,kind){
    const api=addressApi();
    const label=api&&api.fileLabel?api.fileLabel(source):fileSlug((source&&(source.address||source.street))||'Property');
    const folder=kind==='certificate'?'Certificates':'Worksheets';
    const title=kind==='certificate'?'Certificate':'Worksheet';
    return folder+'/'+label+' - '+title+'.pdf';
  }
  function rangeOf(options){
    options=options||{};
    let from=isoDate(options.from||'');
    let to=isoDate(options.to||'');
    if(!from&&options.date)from=isoDate(options.date);
    if(!to&&options.date)to=from;
    if(from&&to&&to<from){const swap=from;from=to;to=swap}
    return {from:from,to:to};
  }
  function inRange(day,range){
    if(!range.from&&!range.to)return true;
    if(!day)return false;
    if(range.from&&day<range.from)return false;
    if(range.to&&day>range.to)return false;
    return true;
  }
  function groupFileName(label,range){
    const place=namedFile({address:String(label||'').replace(/\//g,' ')},'certificates').replace(/ - Compliance certificates\.pdf$/,'');
    let when='';
    if(range.from&&range.to&&range.from!==range.to)when=' '+range.from+' to '+range.to;
    else if(range.from||range.to)when=' '+(range.from||range.to);
    const safe=String(place+when).replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim();
    return (safe||'Agency')+' - Compliance certificates.pdf';
  }
  function agentFileName(label){
    const slug=fileSlug(label||'agent');
    return {worksheetFile:'CCSA-worksheets-'+slug+'.pdf',certificateFile:'CCSA-certificates-'+slug+'.pdf'};
  }
  /* Worksheet v2: 2-page A4 log, five alarms per pair. Another pair is added for alarms 6-10, 11-15, and so on. */
  const FORM_ABN='7063 0700 875';
  const V2_RED=[215/255,38/255,45/255];
  const V2_DARK=[43/255,43/255,43/255];
  const V2_GREY=[107/255,107/255,107/255];
  const V2_LINE=[201/255,205/255,211/255];
  const V2_HEAD=[241/255,243/255,245/255];
  const V2_ALT=[250/255,251/255,252/255];
  const V2_FIELD=[252/255,252/255,253/255];
  const V2_BOX=[138/255,143/255,152/255];
  const V2_ML=28;
  const V2_MR=PAGE_W-28;
  const V2_CW=V2_MR-V2_ML;
  const HELV=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  const HELV_BOLD=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
  function hw(text,size,bold){
    const table=bold?HELV_BOLD:HELV;
    let u=0;
    const s=ascii(text);
    for(let i=0;i<s.length;i++){
      const c=s.charCodeAt(i);
      u+=c>=32&&c<=126?table[c-32]:556;
    }
    return u*size/1000;
  }
  function v2Chunks(word,size,maxW,bold){
    if(hw(word,size,bold)<=maxW)return [word];
    const bits=word.split(/(-)/).filter(Boolean);
    if(bits.length>1){
      const out=[];
      let cur='';
      bits.forEach(function(bit){
        const next=cur+bit;
        if(!cur||hw(next,size,bold)<=maxW)cur=next;
        else{
          if(cur)out.push(cur);
          if(hw(bit,size,bold)<=maxW)cur=bit;
          else{
            v2Chunks(bit,size,maxW,bold).forEach(function(part){out.push(part)});
            cur='';
          }
        }
      });
      if(cur)out.push(cur);
      return out;
    }
    const out=[];
    let cur='';
    for(let i=0;i<word.length;i++){
      const next=cur+word.charAt(i);
      if(!cur||hw(next,size,bold)<=maxW)cur=next;
      else{out.push(cur);cur=word.charAt(i)}
    }
    if(cur)out.push(cur);
    return out;
  }
  function v2Pieces(text,size,maxW,bold){
    const raw=ascii(text).split(/\s+/).filter(Boolean);
    const words=[];
    raw.forEach(function(word){v2Chunks(word,size,maxW,bold).forEach(function(part){words.push(part)})});
    const lines=[];
    let cur='';
    words.forEach(function(word){
      const next=cur?cur+' '+word:word;
      if(!cur||hw(next,size,bold)<=maxW)cur=next;
      else{lines.push(cur);cur=word}
    });
    if(cur)lines.push(cur);
    return lines.length?lines:[''];
  }
  function v2Text(doc,x,baseline,str,size,bold,color,align){
    str=ascii(str);
    if(!str)return;
    const w=hw(str,size,!!bold);
    let dx=x;
    if(align==='c')dx=x-w/2;
    else if(align==='r')dx=x-w;
    doc.text(bold?'F2':'F1',size,dx,PAGE_H-baseline-size,str,color||V2_DARK);
  }
  function v2Fill(doc,x,y,w,h,color){
    doc.cmd(rgb(color)+' rg\n'+num(x)+' '+num(y)+' '+num(w)+' '+num(h)+' re f\n');
  }
  function v2Stroke(doc,x,y,w,h,color,width){
    doc.cmd(rgb(color)+' RG\n'+num(width||0.6)+' w\n'+num(x)+' '+num(y)+' '+num(w)+' '+num(h)+' re S\n');
  }
  function v2Line(doc,x1,y1,x2,y2,color,width){
    doc.cmd(rgb(color)+' RG\n'+num(width||0.6)+' w\n'+num(x1)+' '+num(y1)+' m '+num(x2)+' '+num(y2)+' l S\n');
  }
  function v2Round(doc,x,y,w,h,r,fill){
    const fromTop=PAGE_H-(y+h);
    if(fill){
      doc.roundPath(x,fromTop,w,h,r);
      doc.cmd(rgb(fill)+' rg\nf\n');
    }
    doc.roundPath(x,fromTop,w,h,r);
    doc.cmd(rgb(V2_LINE)+' RG\n0.8 w\nS\n');
  }
  function v2Logo(doc,x,y,w,h){
    doc.cmd('q\n'+num(w)+' 0 0 '+num(h)+' '+num(x)+' '+num(y)+' cm\n/Im1 Do\nQ\n');
  }
  function tickName(name){
    return ascii(name).replace(/[^A-Za-z0-9_]+/g,'');
  }
  function v2Check(doc,x,y,size,on,name){
    v2Fill(doc,x,y,size,size,[1,1,1]);
    v2Stroke(doc,x,y,size,size,V2_BOX,0.7);
    if(!on)return;
    const id=tickName(name);
    if(id)doc.cmd('% tick:'+id+'\n');
    const x1=x+size*0.22,y1=y+size*0.46;
    const x2=x+size*0.42,y2=y+size*0.22;
    const x3=x+size*0.80,y3=y+size*0.76;
    doc.cmd(rgb(V2_RED)+' RG\n1.2 w\n1 J 1 j\n'+num(x1)+' '+num(y1)+' m\n'+num(x2)+' '+num(y2)+' l\n'+num(x3)+' '+num(y3)+' l\nS\n');
  }
  function v2Tick(doc,x,y,label,on,name,size,fs){
    size=size||9;
    fs=fs||7.5;
    v2Check(doc,x,y,size,!!on,name);
    v2Text(doc,x+size+3,y+1.6,label,fs,false,V2_DARK);
    return x+size+3+hw(label,fs,false);
  }
  function v2Field(doc,x,y,w,h){
    if(w<=0||h<=0)return;
    v2Fill(doc,x,y,w,h,V2_FIELD);
    v2Stroke(doc,x,y,w,h,V2_LINE,0.6);
  }
  function v2FieldText(doc,x,y,w,h,str,size,opt){
    opt=opt||{};
    v2Field(doc,x,y,w,h);
    str=ascii(str||'').replace(/\s+/g,' ').trim();
    if(!str||w<8||h<6)return;
    const pad=opt.pad!=null?opt.pad:3;
    const maxW=Math.max(4,w-pad*2);
    const maxH=Math.max(4,h-3);
    let s=size||8;
    const min=opt.min||4.5;
    let lines=v2Pieces(str,s,maxW,false);
    while(s>min&&(lines.length*(s+0.8)>maxH||lines.some(function(line){return hw(line,s,false)>maxW+0.2}))){
      s=Math.round((s-0.25)*100)/100;
      lines=v2Pieces(str,s,maxW,false);
    }
    const lh=s+0.7;
    const block=lines.length*lh;
    let top=y+h-(Math.max(1.5,(h-block)/2))-s*0.78;
    const lowest=y+1.4;
    if(top-(lines.length-1)*lh<lowest)top=lowest+(lines.length-1)*lh;
    lines.forEach(function(line,i){
      v2Text(doc,x+pad,top-i*lh,line,s,false,[0,0,0]);
    });
  }
  function v2Section(doc,y,title,sub){
    v2Fill(doc,V2_ML,y-3,3,12,V2_RED);
    v2Text(doc,V2_ML+8,y,title,9,true,V2_DARK);
    if(sub)v2Text(doc,V2_ML+12+hw(title,9,true),y+0.4,sub,6.6,false,V2_GREY);
    return y-8;
  }
  function v2Footer(doc,page,total){
    v2Text(doc,V2_ML,20,'*1 Australian Standard AS3786 - 1993',6.5,false,V2_GREY);
    const note='*2 According to Section 186A of the Environmental Planning and Assessment (Smoke Alarm) Regulation 2006 and the Building Code of Australia';
    let ns=6.5;
    const room=V2_CW-hw('Worksheet v2  |  Page '+page+' of '+total,6.5,false)-8;
    while(ns>5&&hw(note,ns,false)>room)ns-=0.25;
    v2Text(doc,V2_ML,12,note,ns,false,V2_GREY);
    v2Text(doc,V2_MR,12,'Worksheet v2  |  Page '+page+' of '+total,6.5,false,V2_GREY,'r');
  }
  function serviceDateLabel(value){
    const s=String(value||'').trim();
    let m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s);
    if(m)return m[3]+'/'+m[2]+'/'+m[1];
    m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
    if(m){
      const day=+m[1],month=+m[2];
      if(day>=1&&day<=31&&month>=1&&month<=12)return pad2(day)+'/'+pad2(month)+'/'+m[3];
    }
    return '';
  }
  function expiryOnly(value){
    const s=String(value||'').trim();
    let m=/^(\d{1,2})\/(\d{4})$/.exec(s);
    if(m){
      const month=+m[1];
      if(month>=1&&month<=12)return pad2(month)+'/'+m[2];
    }
    m=/^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(s);
    if(m){
      const month=+m[2];
      if(month>=1&&month<=12)return pad2(month)+'/'+m[1];
    }
    m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
    if(m){
      const month=+m[2];
      if(month>=1&&month<=12)return pad2(month)+'/'+m[3];
    }
    return '';
  }
  function chosenPower(power){
    const on={};
    (Array.isArray(power)?power:String(power||'').split(/[,/]/)).forEach(function(raw){
      const s=String(raw||'').trim();
      if(!s)return;
      if(/^(hw|hard\s*wired|hardwired|mains)$/i.test(s)||/^240/i.test(s))on['240v']=true;
      else if(/^9/i.test(s))on['9v']=true;
      else if(/ni/i.test(s))on['Ni-Mh']=true;
      else if(/lith/i.test(s))on.Lithium=true;
    });
    return on;
  }
  function chosenSensor(sensor){
    const on={};
    (Array.isArray(sensor)?sensor:String(sensor||'').split(/[,/]/)).forEach(function(raw){
      const s=String(raw||'').trim();
      if(/ion/i.test(s))on.Ionization=true;
      else if(/photo/i.test(s))on['Photo-Electric']=true;
      else if(/heat/i.test(s))on.Heat=true;
    });
    return on;
  }
  function alarmEditApi(){
    if(typeof CCSAAlarm!=='undefined'&&CCSAAlarm.normalizePower)return CCSAAlarm;
    if(typeof require==='function'){try{return require('./alarmedit.js')}catch(e){return null}}
    return null;
  }
  function sheetApi(){
    if(typeof SheetFill!=='undefined'&&SheetFill.tenancyForForm)return SheetFill;
    if(typeof require==='function'){try{return require('./sheetfill.js')}catch(e){return null}}
    return null;
  }
  function isSma4(alarm){
    return /sma\s*4/i.test(String(alarm&&alarm.model||''));
  }
  function powerFlags(alarm){
    const api=alarmEditApi();
    const on={};
    const list=api&&api.normalizePower?api.normalizePower(alarm&&alarm.power):null;
    if(list)list.forEach(function(p){on[p]=true});
    else{
      const chosen=chosenPower(alarm&&alarm.power);
      Object.keys(chosen).forEach(function(k){if(chosen[k])on[k]=true});
    }
    if(isSma4(alarm))on['240v']=true;
    return on;
  }
  function sensorFlags(alarm){
    return chosenSensor(alarm&&alarm.sensor);
  }
  function scrubNote(line,job){
    let s=ascii(line).replace(/\s+/g,' ').trim();
    if(!s)return '';
    [job&&job.contact,job&&job.p1,job&&job.p2].forEach(function(raw){
      const ban=String(raw||'').trim();
      if(ban.length<3)return;
      const re=new RegExp(ban.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'ig');
      s=s.replace(re,' ');
    });
    s=s.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,' ');
    s=s.replace(/(?:\+?61|0)[ \-]*[2-478](?:[ \-]*\d){8}\b/g,' ');
    s=s.replace(/\s+/g,' ').trim();
    if(!s||looksContact(s))return '';
    return s;
  }
  function locationText(alarm){
    if(!alarm||!alarm.present)return '';
    if(alarm.room==='Bedroom'){
      const n=safeLine(alarm.bedno);
      return n?'Bedroom '+n:'Bedroom';
    }
    if(alarm.room==='Other')return safeLine(alarm.other)||'Other';
    return safeLine(alarm.room);
  }
  function asPhotosFlag(form){
    if(!form)return false;
    if(form.asPhotosSet)return !!form.asPhotos;
    if(form.asPhotos)return true;
    const n=+form.alarms||0;
    if((form.photos||[]).length)return true;
    for(let i=0;i<n;i++){
      if((((form.al||[])[i]||{}).photos||[]).length)return true;
    }
    return false;
  }
  function visitReasonId(form){
    if(!form||form.visitKind!=='off')return '';
    const id=String(form.visitReason||'');
    if(id==='callout'||id==='replacement'||id==='tenancy'||id==='reattend'||id==='other')return id;
    return 'callout';
  }
  function alarmOutcome(alarm){
    const data=dataApi();
    return data&&data.alarmResult?data.alarmResult(alarm):'';
  }
  function ynState(alarm,key){
    if(!alarm||!alarm.present)return '';
    const yn=alarm.yn||{};
    const powers=powerFlags(alarm);
    const isNew=!!(alarm.isNew||alarm.newAns==='Yes');
    if(key==='new'){
      if(isNew)return 'Yes';
      if(alarm.newAns==='No')return 'No';
      return '';
    }
    if(key==='battery'){
      if(powers.Lithium)return 'N/A';
      return yn.battery==='Yes'||yn.battery==='No'?yn.battery:'';
    }
    if(key==='cleaned'){
      if(isNew)return 'N/A';
      return yn.cleaned==='Yes'||yn.cleaned==='No'?yn.cleaned:'';
    }
    const v=yn[key];
    return v==='Yes'||v==='No'?v:'';
  }
  function passFail(alarm){
    const r=alarmOutcome(alarm);
    if(r==='pass'||r==='replace')return 'Pass';
    if(r==='fail')return 'Fail';
    return '';
  }
  function actionCodes(alarm){
    if(!alarm||!alarm.present)return '';
    const order=['SV','NB','LI','NEW','RO','RFT','RB','RFS','RBP','BP','TMP','RF','NR','SAL'];
    const codes=[];
    function add(c){if(order.indexOf(c)>=0&&codes.indexOf(c)<0)codes.push(c)}
    const powers=powerFlags(alarm);
    const lith=!!powers.Lithium;
    const isNew=!!(alarm.isNew||alarm.newAns==='Yes');
    const yn=alarm.yn||{};
    if(!isNew&&yn.button==='Yes'&&yn.cleaned==='Yes'&&safeLine(alarm.db))add('SV');
    if(!lith&&yn.battery==='Yes')add('NB');
    if(lith)add('LI');
    if(isNew)add('NEW');
    String(alarm.codes||alarm.actions||'').split(/[^A-Za-z]+/).forEach(function(raw){add(String(raw||'').toUpperCase())});
    codes.sort(function(a,b){return order.indexOf(a)-order.indexOf(b)});
    return codes.join(', ');
  }
  function collectNotes(form,job,alarms){
    const lines=[];
    String(form&&form.comments||'').split(/\n/).forEach(function(line){
      const s=scrubNote(line,job);
      if(s)lines.push(s);
    });
    (alarms||[]).forEach(function(a){
      if(!a||!a.present)return;
      const adj=safeLine(a.adjacent);
      if(adj)lines.push('Alarm '+a.n+' adjacent: '+adj);
      const made=expiryOnly(a.mfd);
      if(made)lines.push('Alarm '+a.n+' made '+made);
    });
    const ladder=safeLine(form&&form.ladder);
    if(ladder&&['Sm','Med','Lg','XL'].indexOf(ladder)<0)lines.push('Ladder: '+ladder);
    const beds=String(form&&form.beds||'');
    if(beds&&['1','2','3','4','5'].indexOf(beds)<0&&+beds>5)lines.push('Bedrooms: '+beds);
    const levels=String(form&&form.levels||'');
    if(levels&&['1','2','3'].indexOf(levels)<0&&+levels>3)lines.push('Levels: '+levels);
    return lines;
  }
  function nextDueLabel(job,form,result){
    const data=dataApi();
    if(!data||!data.dueOf)return '';
    const stored=isoDate(job&&job.due);
    if(stored)return serviceDateLabel(stored);
    const service=isoDate(form&&form.date);
    if(form&&form.visitKind==='off'){
      if(result==='pass'||result==='replace'||isoDate(form.priorDue))return serviceDateLabel(data.dueOf(job,form,service));
      return '';
    }
    if(result==='pass'||result==='replace')return serviceDateLabel(data.dueOf(job,form,service));
    return '';
  }
  function tenancyOfForm(form,job){
    const sheets=sheetApi();
    const name=sheets&&sheets.tenancyForForm?sheets.tenancyForForm(form||{},job||{},{}):'';
    if(name==='Holiday'||name==='Permanent')return name;
    const raw=String((form&&form.tenancy)||(job&&job.section)||'');
    if(/^hol/i.test(raw))return 'Holiday';
    if(/^perm/i.test(raw))return 'Permanent';
    return '';
  }
  function propertyTypeOf(view){
    const known=['House','Unit','Townhouse','Duplex','Villa','Other'];
    if(known.indexOf(view.ptype)>=0)return {tick:view.ptype,other:view.ptype==='Other'?view.ptypeOther:''};
    if(view.ptype)return {tick:'Other',other:view.ptype};
    return {tick:'',other:''};
  }
  function worksheetView(job,form,abn){
    job=job||{};
    form=form||{};
    const who=party(form.agent||job.agent||'');
    const n=+(form.alarms)||((form.al)||[]).length||0;
    const alarms=[];
    for(let i=0;i<n;i++){
      const src=(form.al||[])[i]||{};
      alarms.push(Object.assign({},src,{n:i+1,present:true,yn:src.yn||{}}));
    }
    const data=dataApi();
    const result=data&&data.serviceResult?data.serviceResult(Object.assign({},form,{alarms:n,al:alarms})):'';
    const ten=tenancyOfForm(form,job);
    const reason=visitReasonId(form);
    return {
      abn:safeLine(abn)||FORM_ABN,
      ident:safeLine(form.ident||job.ident||''),
      agent:who.privateOwner?'Private Owner':(who.agency||safeLine(form.agent||job.agent||'')),
      address:safeLine(form.addr||job.addr||job.street||''),
      tech:safeLine(form.tech||job.tech||''),
      date:serviceDateLabel(form.date),
      ptype:safeLine(form.ptype),
      ptypeOther:safeLine(form.ptypeOther),
      levels:form.levels||'',
      beds:form.beds||'',
      alarmCount:n,
      ladder:safeLine(form.ladder),
      asPrev:!!form.asPrev,
      asPhotos:asPhotosFlag(form),
      visitKind:form.visitKind==='off'?'off':'annual',
      visitReason:reason,
      visitOther:reason==='other'?safeLine(form.visitOther):'',
      tenancy:ten,
      alarms:alarms,
      notes:collectNotes(form,job,alarms),
      result:result,
      nextDue:nextDueLabel(job,form,result),
      accessTenant:job.visit==='tenant'||form.access==='tenant',
      accessKeys:job.visit==='keys'||form.access==='keys',
      accessVacant:job.visit==='vacant'||form.access==='vacant'||form.vacant==='yes',
      obs:{
        allPass:result==='pass'&&n>0,
        anyNew:alarms.some(function(a){return a.isNew||a.newAns==='Yes'}),
        anyReplace:alarms.some(function(a){return alarmOutcome(a)==='replace'}),
        callout:form.visitKind==='off'&&reason==='callout'
      }
    };
  }
  function drawV2Page1(doc,view,rows,page,total){
    doc.cmd('% worksheet-v2\n');
    const H=PAGE_H,ML=V2_ML,MR=V2_MR,CW=V2_CW;
    v2Logo(doc,ML,H-64,30,30);
    v2Text(doc,ML+36,H-46,'Clarence Coast Smoke Alarms',14,true,V2_RED);
    v2Text(doc,ML+36,H-59,'ABN '+view.abn+'   |   Phone 0412 092 233',8,false,V2_GREY);
    const bx=MR-150,bw=150,bh=46,by=H-72;
    v2Round(doc,bx,by,bw,bh,4,null);
    v2Text(doc,bx+6,by+bh-11,'OFFICE USE ONLY',6.5,true,V2_GREY);
    [['office_initial','Initial Compliance'],['office_certificate','Certificate'],['office_invoice','Invoice'],['office_database','Database']].forEach(function(pair,i){
      const col=i%2,row=Math.floor(i/2);
      v2Tick(doc,bx+6+col*74,by+bh-26-row*13,pair[1],false,pair[0],8,6.6);
    });
    let y=H-90;
    v2Text(doc,PAGE_W/2,y,'Smoke Alarm Testing & Maintenance Log',13,true,V2_DARK,'c');
    v2Line(doc,ML,y-7,MR,y-7,V2_RED,1.2);
    y=v2Section(doc,y-24,'JOB DETAILS','');
    const labW=62;
    const r1=y;
    v2Text(doc,ML,r1-11,'Date of service',7.5,true,V2_GREY);
    v2FieldText(doc,ML+labW,r1-16,80,15,view.date,8);
    v2Text(doc,ML+labW+84,r1-11,'DD/MM/YYYY',6.5,false,V2_GREY);
    v2Text(doc,ML+290,r1-11,'Technician',7.5,true,V2_GREY);
    v2FieldText(doc,ML+290+labW,r1-16,CW-290-labW,15,view.tech,8);
    const r2=r1-21;
    v2Text(doc,ML,r2-11,'Property address',7.5,true,V2_GREY);
    v2FieldText(doc,ML+78,r2-16,CW-78,15,view.address,8);
    const r3=r2-21;
    v2Text(doc,ML,r3-11,'Property ID',7.5,true,V2_GREY);
    v2FieldText(doc,ML+labW,r3-16,120,15,view.ident,8);
    v2Text(doc,ML+196,r3-11,'Agent',7.5,true,V2_GREY);
    v2FieldText(doc,ML+222,r3-16,150,15,view.agent,7.5,{min:6});
    v2Text(doc,ML+382,r3-11,'Tenancy',7.5,true,V2_GREY);
    let xx=v2Tick(doc,ML+416,r3-14,'PERM',view.tenancy==='Permanent','job_tenancy_perm',9,7.5);
    v2Tick(doc,xx+10,r3-14,'Holiday',view.tenancy==='Holiday','job_tenancy_holiday',9,7.5);
    const r4=r3-21;
    v2Text(doc,ML,r4-11,'Visit type',7.5,true,V2_GREY);
    const off=view.visitKind==='off';
    xx=v2Tick(doc,ML+labW,r4-14,'Annual service',!off,'visit_annual',9,7.5);
    xx=v2Tick(doc,xx+8,r4-14,'Off-annual service visit:',off,'visit_off',9,7);
    [['callout','Callout / beeping / faulty'],['replacement','Alarm replacement'],['tenancy','Change of tenancy'],['reattend','Re-attend'],['other','Other']].forEach(function(pair){
      xx=v2Tick(doc,xx+5,r4-14,pair[1],off&&view.visitReason===pair[0],'visit_reason_'+pair[0],8,6.4);
    });
    const r5=r4-19;
    v2Text(doc,ML+labW,r5-10,'Other reason:',7,false,V2_GREY);
    v2FieldText(doc,ML+labW+52,r5-14,CW-labW-52,13,view.visitOther,7.5);
    y=v2Section(doc,r5-28,'PROPERTY','');
    const ptype=propertyTypeOf(view);
    const p1=y;
    v2Text(doc,ML,p1-11,'Property type',7.5,true,V2_GREY);
    xx=ML+78;
    ['House','Unit','Townhouse','Duplex','Villa','Other'].forEach(function(o){
      xx=v2Tick(doc,xx,p1-14,o,ptype.tick===o,'ptype_'+o.toLowerCase(),9,7.5)+8;
    });
    v2Text(doc,xx+2,p1-11,'Other:',7,false,V2_GREY);
    v2FieldText(doc,xx+28,p1-15,Math.max(36,MR-(xx+28)),13,ptype.other,7.5,{min:6});
    const p2=p1-19;
    v2Text(doc,ML,p2-11,'No. of levels',7.5,true,V2_GREY);
    xx=ML+78;
    [1,2,3].forEach(function(o){
      xx=v2Tick(doc,xx,p2-14,String(o),String(view.levels)===String(o),'levels_'+o,9,7.5)+8;
    });
    v2Text(doc,xx+10,p2-11,'No. of bedrooms',7.5,true,V2_GREY);
    xx=xx+10+hw('No. of bedrooms',7.5,true)+8;
    [1,2,3,4,5].forEach(function(o){
      xx=v2Tick(doc,xx,p2-14,String(o),String(view.beds)===String(o),'beds_'+o,9,7.5)+6;
    });
    v2Text(doc,xx+8,p2-11,'No. of smoke alarms',7.5,true,V2_GREY);
    v2FieldText(doc,xx+8+hw('No. of smoke alarms',7.5,true)+6,p2-15,28,13,view.alarmCount?String(view.alarmCount):'',8);
    const p3=p2-19;
    v2Text(doc,ML,p3-11,'Ladder required',7.5,true,V2_GREY);
    xx=ML+78;
    ['Sm','Med','Lg','XL'].forEach(function(o){
      xx=v2Tick(doc,xx,p3-14,o,view.ladder===o,'ladder_'+o.toLowerCase(),9,7.5)+8;
    });
    v2Text(doc,xx+8,p3-11,'Alarm locations',7.5,true,V2_GREY);
    xx=xx+8+hw('Alarm locations',7.5,true)+8;
    xx=v2Tick(doc,xx,p3-14,'As per previous',!!view.asPrev,'loc_as_prev',9,7.5)+8;
    v2Tick(doc,xx,p3-14,'As per photos',!!view.asPhotos,'loc_as_photos',9,7.5);
    const cols=[['No.',22],['Location (room)',100],['Mount',52],['Manufacturer',70],['Model',62],['Power',96],['Sensor',84],['Expiry',53.28]];
    y=v2Section(doc,p3-30,'ALARM DETAILS','   one row per alarm   |   power: 240V = mains (Clipsal SMA4 = 240V)   |   expiry MM/YYYY = replace-by date');
    const nrow=5,rh=84,hh=22;
    const top=y;
    const xs=[ML];
    cols.forEach(function(col){xs.push(xs[xs.length-1]+col[1])});
    v2Fill(doc,ML,top-hh,CW,hh,V2_HEAD);
    cols.forEach(function(col,i){
      const cx=xs[i]+col[1]/2;
      if(i===7){
        v2Text(doc,cx,top-8,'Expiry',7,true,V2_DARK,'c');
        v2Text(doc,cx,top-17,'MM/YYYY',7,true,V2_DARK,'c');
      }else v2Text(doc,cx,top-14,col[0],7,true,V2_DARK,'c');
    });
    const bodyTop=top-hh;
    for(let r=0;r<nrow;r++){
      const ry=bodyTop-(r+1)*rh;
      if(r%2)v2Fill(doc,ML,ry,CW,rh,V2_ALT);
      drawDetailRow(doc,rows[r]||{n:r+1,present:false},xs,cols,ry,rh);
    }
    const bottom=bodyTop-nrow*rh;
    v2Stroke(doc,ML,bottom,CW,top-bottom,V2_LINE,0.6);
    v2Line(doc,ML,bodyTop,MR,bodyTop,V2_LINE,0.6);
    for(let r=1;r<nrow;r++){
      const yy=bodyTop-r*rh;
      v2Line(doc,ML,yy,MR,yy,V2_LINE,0.6);
    }
    for(let i=1;i<xs.length-1;i++)v2Line(doc,xs[i],bottom,xs[i],top,V2_LINE,0.6);
    v2Text(doc,ML,bottom-11,'Location examples: Hallway, Entryway, Bedroom (add no.), Lounge, Dining, Laundry, Garage, Kitchen, Sunroom, Stairs. Add adjacent detail in Notes if needed.',6.2,false,V2_GREY);
    v2Text(doc,ML,bottom-20,'Power may be more than one, e.g. 240V + 10yr lithium backup. Record dB and test results on page 2.',6.2,false,V2_GREY);
    v2Footer(doc,page,total);
  }
  function drawDetailRow(doc,alarm,xs,cols,ry,rh){
    const n=alarm.n||0;
    doc.cmd('% row:'+n+'\n');
    if(alarm.present)doc.cmd('% alarm:'+n+'\n');
    v2Text(doc,xs[0]+cols[0][1]/2,ry+rh/2-4,String(n),11,true,V2_DARK,'c');
    v2FieldText(doc,xs[1]+3,ry+6,cols[1][1]-6,rh-12,locationText(alarm),8,{multi:true,min:6.5});
    v2Tick(doc,xs[2]+4,ry+rh/2+4,'Ceiling',alarm.present&&alarm.mount==='Ceiling','a'+n+'_mount_ceiling',10,7);
    v2Tick(doc,xs[2]+4,ry+rh/2-16,'Wall',alarm.present&&alarm.mount==='Wall','a'+n+'_mount_wall',10,7);
    v2FieldText(doc,xs[3]+3,ry+6,cols[3][1]-6,rh-12,alarm.present?safeLine(alarm.manufacturer):'',8,{multi:true,min:6});
    v2FieldText(doc,xs[4]+3,ry+6,cols[4][1]-6,rh-12,alarm.present?safeLine(alarm.model):'',8,{multi:true,min:6});
    const powers=alarm.present?powerFlags(alarm):{};
    const px=xs[5];
    v2Tick(doc,px+3,ry+rh/2+4,'240V',!!powers['240v'],'a'+n+'_power_240v',8,6.2);
    v2Tick(doc,px+42,ry+rh/2+4,'9V',!!powers['9v'],'a'+n+'_power_9v',8,6.2);
    v2Tick(doc,px+3,ry+rh/2-16,'Ni-Mh',!!powers['Ni-Mh'],'a'+n+'_power_nimh',8,6.2);
    v2Tick(doc,px+42,ry+rh/2-16,'10yr lithium',!!powers.Lithium,'a'+n+'_power_lithium',8,6.2);
    const sensors=alarm.present?sensorFlags(alarm):{};
    const sx=xs[6];
    v2Tick(doc,sx+3,ry+rh/2+4,'Photo-Electric',!!sensors['Photo-Electric'],'a'+n+'_sensor_photo',8,6);
    v2Tick(doc,sx+3,ry+rh/2-16,'Ionization',!!sensors.Ionization,'a'+n+'_sensor_ion',8,6);
    v2Tick(doc,sx+48,ry+rh/2-16,'Heat',!!sensors.Heat,'a'+n+'_sensor_heat',8,6);
    v2FieldText(doc,xs[7]+2,ry+6,cols[7][1]-4,rh-12,alarm.present?expiryOnly(alarm.expiry):'',8,{min:6});
  }
  function drawV2Page2(doc,view,rows,page,total){
    doc.cmd('% worksheet-v2\n');
    const H=PAGE_H,ML=V2_ML,MR=V2_MR,CW=V2_CW;
    v2Logo(doc,ML,H-48,16,16);
    v2Text(doc,ML+22,H-38,'Smoke Alarm Testing & Maintenance Log',10,true,V2_DARK);
    v2Text(doc,ML+22,H-49,'Clarence Coast Smoke Alarms  |  0412 092 233',7,false,V2_GREY);
    v2Text(doc,MR-196,H-42,'Property address',7,true,V2_GREY,'r');
    v2FieldText(doc,MR-190,H-50,190,16,view.address,7.5,{min:5.5});
    v2Line(doc,ML,H-56,MR,H-56,V2_RED,1.2);
    let y=v2Section(doc,H-72,'ALARM CHECKS & ACTIONS','   tick Yes / No as in the app   |   N/A: battery = lithium sealed, cleaned = new alarm');
    const checks=[['New alarm?','new'],['Complies AS3786*1','comply'],['New battery','battery'],['Located correctly*2','located'],['Test button works','button'],['Firmly affixed','affixed'],['Cleaned','cleaned']];
    const actionW=108;
    const each=(CW-22-34-48-actionW-26)/checks.length;
    const cols2=[['No.',22]].concat(checks.map(function(c){return [c[0],each]})).concat([['dB @ 3m',34],['Result',48],['Action / observation codes',actionW],['Photo',26]]);
    const xs=[ML];
    cols2.forEach(function(col){xs.push(xs[xs.length-1]+col[1])});
    const top=y,hh=26,rh=58,nrow=5;
    v2Fill(doc,ML,top-hh,CW,hh,V2_HEAD);
    cols2.forEach(function(col,i){
      const cx=xs[i]+col[1]/2;
      const name=col[0];
      if(name==='Action / observation codes'){
        v2Text(doc,cx,top-11,'Action / observation',6.2,true,V2_DARK,'c');
        v2Text(doc,cx,top-20,'codes (see key)',6.2,true,V2_DARK,'c');
      }else if(checks.some(function(c){return c[0]===name})){
        const words=name.split(' ');
        if(words.length===1)v2Text(doc,cx,top-16,name,6.1,true,V2_DARK,'c');
        else{
          v2Text(doc,cx,top-11,words.slice(0,-1).join(' '),5.8,true,V2_DARK,'c');
          v2Text(doc,cx,top-20,words[words.length-1],5.8,true,V2_DARK,'c');
        }
      }else v2Text(doc,cx,top-16,name,6.3,true,V2_DARK,'c');
    });
    const bodyTop=top-hh;
    for(let r=0;r<nrow;r++){
      const ry=bodyTop-(r+1)*rh;
      if(r%2)v2Fill(doc,ML,ry,CW,rh,V2_ALT);
      drawCheckRow(doc,rows[r]||{n:r+1,present:false},xs,cols2,checks,ry,rh);
    }
    const bottom=bodyTop-nrow*rh;
    v2Stroke(doc,ML,bottom,CW,top-bottom,V2_LINE,0.6);
    v2Line(doc,ML,bodyTop,MR,bodyTop,V2_LINE,0.6);
    for(let r=1;r<nrow;r++)v2Line(doc,ML,bodyTop-r*rh,MR,bodyTop-r*rh,V2_LINE,0.6);
    for(let i=1;i<xs.length-1;i++)v2Line(doc,xs[i],bottom,xs[i],top,V2_LINE,0.6);
    y=v2Section(doc,bottom-18,'ACTION / OBSERVATION CODES','   write codes in the Action column, separated by commas');
    const codes=[['SV','Tested, sound tested & cleaned'],['NB','New battery installed'],['LI','Lithium / 10yr battery (sealed)'],['NEW','Installed new alarm'],['RO','Replaced - out of date / expired'],['RFT','Replaced - faulty'],['RB','Replaced - burnt out'],['RFS','Replaced - failed sound test / no sound'],['RBP','Replaced - beeping / chirping'],['BP','Base plate only on arrival - alarm fitted'],['TMP','Temporary alarm installed'],['RF','RF / interconnected alarm'],['NR','Not required / removed'],['SAL','Alarms salvaged']];
    const kw=CW/3,rowsK=5,kStep=13;
    const kyTop=y-2;
    const kh=rowsK*kStep+8;
    v2Round(doc,ML,kyTop-kh,CW,kh,3,V2_ALT);
    codes.forEach(function(pair,k){
      const col=Math.floor(k/rowsK),row=k%rowsK;
      const x=ML+6+col*kw;
      const yy=kyTop-14-row*kStep;
      v2Text(doc,x,yy,pair[0],7.5,true,V2_RED);
      const maxW=kw-34;
      let ds=7.2;
      while(ds>5.5&&hw(pair[1],ds,false)>maxW)ds-=0.25;
      v2Text(doc,x+26,yy,pair[1],ds,false,V2_DARK);
    });
    y=v2Section(doc,kyTop-kh-16,'VISIT OBSERVATIONS','');
    const obs=[['obs_all_pass','All alarms tested & passed',view.obs.allPass],['obs_stra','NSW STRA compliant',false],['obs_interconn','All alarms interconnected',false],['obs_new','New alarm(s) installed',view.obs.anyNew],['obs_replaced','Faulty / expired alarm(s) replaced',view.obs.anyReplace],['obs_notreq','Alarm not required / removed',false],['obs_batt_tenant','Tenant had tried to change battery',false],['obs_callout','Service call - alarm beeping',view.obs.callout],['obs_salvaged','Alarms salvaged',false]];
    const oy=y-2;
    obs.forEach(function(item,k){
      const col=k%3,row=Math.floor(k/3);
      v2Tick(doc,ML+2+col*(CW/3),oy-14-row*16,item[1],!!item[2],item[0],9,7.2);
    });
    const accessY=oy-14-3*16;
    v2Text(doc,ML+2,accessY+2,'Access:',8,true,V2_GREY);
    xxAccess(doc,view,accessY);
    y=v2Section(doc,accessY-20,'NOTES / COMMENTS','');
    const nh=64;
    v2FieldText(doc,ML,y-nh-2,CW,nh,view.notes.join(' | '),8,{multi:true,min:6});
    y=v2Section(doc,y-nh-16,'RESULT & SIGN-OFF','');
    const sy=y-2;
    v2Text(doc,ML,sy-11,'Overall result',7.5,true,V2_GREY);
    let xx=v2Tick(doc,ML+70,sy-15,'Pass / compliant',view.result==='pass'||view.result==='replace','overall_pass',10,8);
    xx=v2Tick(doc,xx+10,sy-15,'Fail / follow-up required',view.result==='fail','overall_fail',10,8);
    v2Tick(doc,xx+12,sy-15,'Initial compliance',false,'overall_initial',10,8);
    const sy2=sy-22;
    v2Text(doc,ML,sy2-11,'Next service due',7.5,true,V2_GREY);
    v2FieldText(doc,ML+72,sy2-18,74,16,view.nextDue,8);
    v2Text(doc,ML+150,sy2-11,'DD/MM/YYYY',6.5,false,V2_GREY);
    v2Text(doc,ML+214,sy2-11,'Technician signature',7.5,true,V2_GREY);
    v2Field(doc,ML+296,sy2-18,140,16);
    v2Text(doc,ML+444,sy2-11,'Date',7.5,true,V2_GREY);
    v2Field(doc,ML+466,sy2-18,CW-466,16);
    v2Footer(doc,page,total);
  }
  function xxAccess(doc,view,y){
    let xx=v2Tick(doc,V2_ML+46,y,'Tenant present',!!view.accessTenant,'access_tenant',9,7.5);
    xx=v2Tick(doc,xx+10,y,'Keys from agent',!!view.accessKeys,'access_keys',9,7.5);
    v2Tick(doc,xx+10,y,'Vacant / changeover',!!view.accessVacant,'access_vacant',9,7.5);
  }
  function drawCheckRow(doc,alarm,xs,cols2,checks,ry,rh){
    const n=alarm.n||0;
    doc.cmd('% row:'+n+'\n');
    if(alarm.present)doc.cmd('% alarm:'+n+'\n');
    v2Text(doc,xs[0]+cols2[0][1]/2,ry+rh/2-4,String(n),10,true,V2_DARK,'c');
    checks.forEach(function(pair,j){
      const x0=xs[j+1];
      const state=ynState(alarm,pair[1]);
      if(pair[1]==='battery'||pair[1]==='cleaned'){
        v2Tick(doc,x0+3,ry+rh-16,'Yes',state==='Yes','a'+n+'_'+pair[1]+'_yes',8,6.5);
        v2Tick(doc,x0+3,ry+rh-31,'No',state==='No','a'+n+'_'+pair[1]+'_no',8,6.5);
        v2Tick(doc,x0+3,ry+3,'N/A',state==='N/A','a'+n+'_'+pair[1]+'_na',8,6.5);
      }else{
        v2Tick(doc,x0+3,ry+rh/2+2,'Yes',state==='Yes','a'+n+'_'+pair[1]+'_yes',8,6.5);
        v2Tick(doc,x0+3,ry+rh/2-14,'No',state==='No','a'+n+'_'+pair[1]+'_no',8,6.5);
      }
    });
    let i=1+checks.length;
    v2FieldText(doc,xs[i]+2,ry+5,cols2[i][1]-4,rh-10,alarm.present?safeLine(alarm.db):'',8,{min:6});
    i++;
    const result=passFail(alarm);
    v2Tick(doc,xs[i]+3,ry+rh/2+2,'Pass',result==='Pass','a'+n+'_result_pass',8,6.5);
    v2Tick(doc,xs[i]+3,ry+rh/2-14,'Fail',result==='Fail','a'+n+'_result_fail',8,6.5);
    i++;
    v2FieldText(doc,xs[i]+2,ry+4,cols2[i][1]-4,rh-8,actionCodes(alarm),7,{multi:true,min:5.5});
    i++;
    const photo=!!(alarm.present&&(alarm.photos||[]).length);
    v2Check(doc,xs[i]+cols2[i][1]/2-5,ry+rh/2-5,10,photo,'a'+n+'_photo');
  }
  function drawWorksheet(job,form,abn){
    const view=worksheetView(job,form,abn);
    const doc=new Doc();
    const per=5;
    const groups=Math.max(1,Math.ceil(view.alarms.length/per));
    const total=groups*2;
    for(let g=0;g<groups;g++){
      const slice=[];
      for(let i=0;i<per;i++){
        const src=view.alarms[g*per+i];
        slice.push(src||{n:g*per+i+1,present:false,yn:{}});
      }
      if(g)doc.breakPage();
      drawV2Page1(doc,view,slice,g*2+1,total);
      doc.breakPage();
      drawV2Page2(doc,view,slice,g*2+2,total);
    }
    return doc.finish();
  }
  function printPlan(jobs,forms,options){
    options=options||{};
    forms=forms||{};
    const date=options.date?isoDate(options.date):'';
    const agency=options.agency||'';
    const data=dataApi();
    const rows=(jobs||[]).filter(function(job){
      if(!job)return false;
      if(date&&jobDay(job,forms[job.id])!==date)return false;
      return true;
    }).sort(function(a,b){
      const da=jobDay(a,forms[a.id])||'',db=jobDay(b,forms[b.id])||'';
      if(da!==db)return da<db?-1:1;
      const ka=routeKey(a),kb=routeKey(b);
      return ka<kb?-1:ka>kb?1:0;
    });
    const worksheets=[];
    const notes=[];
    const skipped=[];
    rows.forEach(function(job){
      const form=forms[job.id]||null;
      const address=String((form&&form.addr)||job.addr||job.street||'Untitled job');
      const id=String(job.id||'');
      if(!agencyMatch(job,form,agency)){
        if(jobFinished(job,form))skipped.push({id:id,address:address,reason:'Different agency'});
        return;
      }
      if(!jobFinished(job,form)){
        skipped.push({id:id,address:address,reason:'Not finished'});
        return;
      }
      const sheet=Object.assign({alarms:(job.alarms||1),al:[],agent:job.agent||'',tech:job.tech||'',done:true},form||{},{
        date:date||(form&&form.date)||jobDay(job,form)||'',
        addr:(form&&form.addr)||job.addr||job.street||'',
        agent:(form&&form.agent)||job.agent||''
      });
      if(job.arch)sheet.done=true;
      const cert=data&&data.localCertificate?data.localCertificate(job,sheet):null;
      if(!cert){
        skipped.push({id:id,address:address,reason:'No worksheet to print'});
        return;
      }
      const passing=(cert.result==='pass'||cert.result==='replace')&&!!complianceModel(cert).validUntil;
      const item={id:id,address:cert.address||address,worksheet:true,certificate:passing,job:job,form:sheet,cert:cert};
      worksheets.push(item);
      if(!passing)notes.push({id:item.id,address:item.address,reason:'No compliance certificate'});
    });
    const certificates=worksheets.filter(function(item){return item.certificate});
    return {
      date:date,
      agency:agency,
      worksheetCount:worksheets.length,
      certificateCount:certificates.length,
      worksheets:worksheets,
      certificates:certificates,
      notes:notes,
      skipped:skipped
    };
  }
  function publicAddress(job,form){
    const candidates=[form&&form.addr,job&&job.addr,job&&job.street];
    for(let i=0;i<candidates.length;i++){
      const clean=safeLine(candidates[i]);
      if(clean)return clean;
    }
    return 'Untitled job';
  }
  /* Jobs booked that day, finished that day, or printed that day, which are missing from a file. */
  function dayOmissions(jobs,forms,plan){
    plan=plan||{};
    const date=plan.date||'';
    if(!date)return [];
    const inSheet={};
    const inCert={};
    (plan.worksheets||[]).forEach(function(item){if(item&&item.id)inSheet[item.id]=true});
    (plan.certificates||[]).forEach(function(item){if(item&&item.id)inCert[item.id]=true});
    const out=[];
    (jobs||[]).forEach(function(job){
      if(!job)return;
      const form=(forms||{})[job.id]||null;
      const printed=jobDay(job,form);
      const related=calendarDay(job.svc)===date||calendarDay(form&&form.doneAt)===date||printed===date;
      if(!related)return;
      const id=String(job.id||'');
      if(inSheet[id]&&inCert[id])return;
      let reason='';
      if(inSheet[id])reason='No compliance certificate';
      else if(!jobFinished(job,form))reason='Not finished';
      else if(plan.agency&&!agencyMatch(job,form,plan.agency))reason='Different agency';
      else if(printed&&printed!==date)reason='Worksheet date '+dmy(printed);
      else{
        const skipped=(plan.skipped||[]).filter(function(item){return item&&item.id===id})[0];
        reason=skipped&&skipped.reason?skipped.reason:'Not in this PDF';
      }
      out.push({id:id,address:publicAddress(job,form),reason:reason});
    });
    out.sort(function(a,b){
      const ja=(jobs||[]).filter(function(job){return job&&String(job.id)===a.id})[0];
      const jb=(jobs||[]).filter(function(job){return job&&String(job.id)===b.id})[0];
      const ka=routeKey(ja),kb=routeKey(jb);
      return ka<kb?-1:ka>kb?1:0;
    });
    return out;
  }
  function addressApi(){
    if(typeof CCSAAddress!=='undefined'&&CCSAAddress.dedupeDayJobs)return CCSAAddress;
    if(typeof require==='function'){try{return require('./addressfind.js')}catch(e){return null}}
    return null;
  }
  /* Same property once for this day. Stored jobs are not changed. */
  function dayForm(forms,job){
    if(!forms||!job||forms[job.id]==null)return null;
    return forms[job.id];
  }
  function dayCopies(jobs,forms,date){
    if(!date)return (jobs||[]).filter(Boolean);
    const pool=(jobs||[]).filter(function(job){
      if(!job)return false;
      const form=dayForm(forms,job);
      return calendarDay(job.svc)===date||calendarDay(form&&form.doneAt)===date||jobDay(job,form)===date;
    });
    const api=addressApi();
    return api&&api.dedupeDayJobs?api.dedupeDayJobs(pool,forms):pool;
  }
  function dayPlan(jobs,forms,options){
    options=options||{};
    const date=options.date?isoDate(options.date):'';
    const source=dayCopies(jobs,forms,date);
    const plan=printPlan(source,forms,options);
    const names=dayFileName(plan.date);
    plan.worksheetFile=names.worksheetFile;
    plan.certificateFile=names.certificateFile;
    plan.zipFile=names.zipFile;
    plan.omitted=dayOmissions(source,forms,plan);
    return plan;
  }
  function agentPlan(jobs,forms,options){
    options=Object.assign({},options||{});
    const range=rangeOf(options);
    delete options.date;
    delete options.from;
    delete options.to;
    const source=(range.from||range.to)?(jobs||[]).filter(function(job){
      return inRange(jobDay(job,(forms||{})[job.id]),range);
    }):jobs;
    const plan=printPlan(source,forms,options);
    const names=agentFileName(options.label||options.agency||'agent');
    plan.from=range.from;
    plan.to=range.to;
    plan.worksheetFile=names.worksheetFile;
    plan.certificateFile=(range.from||range.to)?groupFileName(options.label||options.agency||'Agency',range):names.certificateFile;
    return plan;
  }
  /* RWY and RWM are the one Ray White Maclean/Yamba record. Names stay in full. */
  function agencyBoard(jobs,forms,options){
    const range=rangeOf(options);
    const data=dataApi();
    const known=data&&data.agencies?data.agencies():[];
    const source=(jobs||[]).filter(function(job){
      return inRange(jobDay(job,(forms||{})[job.id]),range);
    });
    const seen={};
    function row(id,name){
      const plan=printPlan(source,forms,{agency:id});
      return {id:id,name:name,count:plan.certificateCount,file:groupFileName(name,range)};
    }
    const groups=[];
    ['rwm','rh','lifestyle'].forEach(function(id){
      const found=known.filter(function(a){return a.id===id})[0];
      if(!found)return;
      seen[id]=true;
      groups.push(row(id,found.name));
    });
    known.forEach(function(a){
      if(seen[a.id])return;
      const item=row(a.id,a.name);
      if(item.count)groups.push(item);
    });
    const owned=row('private','Private Owner');
    if(owned.count)groups.push(owned);
    const total=groups.reduce(function(n,g){return n+g.count},0);
    return {from:range.from,to:range.to,groups:groups,total:total};
  }
  function buildOneWorksheet(job,form,abn){
    const pages=drawWorksheet(job||{},form||{},abn);
    return {name:oneFileName(job,form),bytes:pages.length?buildPdf(pages):null};
  }
  function packPrinted(plan,abn){
    const pages=[];
    plan.worksheets.forEach(function(item){
      drawWorksheet(item.job,item.form,abn).forEach(function(page){pages.push(page)});
    });
    plan.worksheetBytes=pages.length?buildPdf(pages):null;
    const certPages=[];
    plan.certificates.forEach(function(item){
      drawCompliance(item.cert).forEach(function(page){certPages.push(page)});
    });
    plan.certificateBytes=certPages.length?buildPdf(certPages):null;
    return plan;
  }
  function pdfLib(){
    if(typeof CCSAPdf!=='undefined'&&CCSAPdf.zipStore)return CCSAPdf;
    if(typeof require==='function'){try{return require('./pdflib.js')}catch(e){return null}}
    return null;
  }
  function uniquePdfNames(names){
    const used={};
    return (names||[]).map(function(name){
      let n=String(name||'worksheet.pdf');
      if(!used[n]){used[n]=1;return n}
      const base=n.replace(/\.pdf$/i,'');
      let i=2;
      while(used[base+'-'+i+'.pdf'])i++;
      n=base+'-'+i+'.pdf';
      used[n]=1;
      return n;
    });
  }
  function zipSource(item,kind){
    if(kind==='certificate')return {address:(item.cert&&item.cert.address)||item.address,street:item.job&&item.job.street,town:item.job&&item.job.town};
    return {address:(item.form&&item.form.addr)||(item.job&&item.job.addr)||item.address,street:item.job&&item.job.street,town:item.job&&item.job.town};
  }
  function zipFolder(items,kind,bytesFor){
    const rows=[];
    (items||[]).forEach(function(item){
      const data=bytesFor(item);
      if(!data)return;
      rows.push({id:item.id,address:item.address,kind:kind,name:zipPdfName(zipSource(item,kind),kind),data:data});
    });
    const names=uniquePdfNames(rows.map(function(row){return row.name}));
    rows.forEach(function(row,i){row.name=names[i]});
    return rows;
  }
  /* Worksheets and certificates, one PDF per property. The combined day files are unchanged. */
  function buildDayZip(jobs,forms,options){
    options=options||{};
    const plan=dayPlan(jobs,forms,options);
    const worksheets=zipFolder(plan.worksheets,'worksheet',function(item){
      const pages=drawWorksheet(item.job,item.form,options.abn);
      return pages.length?buildPdf(pages):null;
    });
    const certificates=zipFolder(plan.certificates,'certificate',function(item){
      const pages=drawCompliance(item.cert);
      return pages.length?buildPdf(pages):null;
    });
    const files=worksheets.concat(certificates);
    const lib=pdfLib();
    const stored=[{name:'Certificates/',data:new Uint8Array(0)},{name:'Worksheets/',data:new Uint8Array(0)}].concat(files.map(function(file){return {name:file.name,data:file.data}}));
    const zip=lib&&files.length?lib.zipStore(stored):null;
    return {name:plan.zipFile,files:files,worksheets:worksheets,certificates:certificates,zip:zip,count:files.length};
  }
  function buildDayFiles(jobs,forms,options){
    options=options||{};
    return packPrinted(dayPlan(jobs,forms,options),options.abn);
  }
  function buildAgentFiles(jobs,forms,options){
    options=options||{};
    return packPrinted(agentPlan(jobs,forms,options),options.abn);
  }
  function pdfText(bytes){
    const list=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes||[]);
    let s='';
    for(let i=0;i<list.length;i++)s+=String.fromCharCode(list[i]);
    return s;
  }

  return {viewModel:viewModel,complianceModel:complianceModel,fileName:fileName,complianceFileName:complianceFileName,calendarDay:calendarDay,jobDay:jobDay,jobFinished:jobFinished,completionPatch:completionPatch,dayFileName:dayFileName,dayPlan:dayPlan,buildDayFiles:buildDayFiles,buildDayZip:buildDayZip,uniquePdfNames:uniquePdfNames,buildOneWorksheet:buildOneWorksheet,agentPlan:agentPlan,agencyBoard:agencyBoard,buildAgentFiles:buildAgentFiles,buildCertificatePdf:buildCertificatePdf,buildCompliancePdf:buildCompliancePdf,buildPdf:buildPdf,pdfText:pdfText};
});
