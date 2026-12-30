'use strict';
const {chromium}=require('playwright'),{pathToFileURL}=require('url'),path=require('path'),fs=require('fs');
const url=pathToFileURL(path.resolve(process.env.SERRE_OUTPUT||'../docs/index.html')).href;
const out=path.resolve(process.env.SERRE_TEST_OUT||'.browser-checks');
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({headless:true,args:['--disable-background-networking']});
 const p=await b.newPage({viewport:{width:1350,height:930}});
 let error=[],network=[];
 p.on('pageerror',e=>error.push(e.message));
 p.on('console',e=>{if(e.type()==='error')error.push(e.text().slice(0,180))});
 await p.route(/^https?:/,r=>{network.push(r.request().url());return r.abort()});
 await p.goto(url);await p.evaluate(()=>document.fonts.ready);
 let logs=[];
 console.log('Checking reference',url);
 for(const w of [1440,1024,777,390,320]){
  await p.setViewportSize({width:w,height:850});
  let result=await p.evaluate(async w=>{
    const d=JSON.parse(document.querySelector('#reference-data').textContent);
    let out=[],bad=[],seenTags=[],long=[];
    const all=(s,ctx=document)=>Array.from(ctx.querySelectorAll(s));
    const shown=x=>x.getBoundingClientRect().width>0.01;
    const wait=()=>new Promise(res=>requestAnimationFrame(res));
    const move=t=>{history.replaceState(null,'','#'+t);window.dispatchEvent(new PopStateEvent('popstate'))};
    const views=[...Object.keys(d.items),...Object.keys(d.groups).map(g=>'section/'+g),'lengths','index','index/all','index/equations','index/definitions','index/symbols','references','map/0PSC','map/0PSC/at/0TOP','map/0PSC/at/0VDS','map/0VDS','map/0DCT','map/0NCP','map/0DSP','map/0PUS','map/0PSC/at/0TRA','map/0FRY','map/0VEC','map/0IMP','map/0QRY','map/0UNI','map/0EQV','map/0HIL','map/0FQA','map/0KEX','map/0QEI','map/0MIN','map/0MPO','map/0MDI','map/0INT','map/0TOR','map/0NIL','map/0ACY','map/0KRG','map/0INT/at/0RPL','map/0INT/at/0CON','map/0NUM','map/0SIM','map/0NRM','map/0WIT','map/0NUM/at/0SIM','map/0LAM','map/0JNT','map/0FLT','map/0SCL','map/0NUM/at/0SEC','map/0GSP','map/0GSP/at/0GFL','map/0FUB','map/0PUN','map/0PME','map/0GRC','map/0GUN','map/0GEX','map/0DCL','map/0SPN','map/0GAM','map/0NUN','map/0TRF','map/0MOB','map/0SML','map/0POS','map/0EUL/at/0KRG','map/0EUL','map/0GTR','map/0VAN','map/0SCX','map/0GEN','map/0SVN','map/0DCT','map/0COI','map/0FCL','map/0NUM/at/0FCL','map/0NUM/at/0VAN','map/0NUM/at/0GEN','map/0NUM/at/0DCT','map/0KSZ','map/0SEC','map/0FIB','map/0RPL','map/0DIA','map/0WVT','map/0RFT','map/0PDI','map/0MFT','map/0NUM/at/0DIA','map/0NUM/at/0RFT','map/0ADC','map/0LFT','map/0SEP','map/0EXM','map/0PRD','map/0TPR','map/0REL','map/0FST','map/0PNT','map/0FIN','map/0MEM','map/0SWP','map/0LYR','map/0RPR','map/0SCM','map/0BCH','map/0KPR','map/0BOX','map/0BAL','map/0DBL','map/0XPR','map/0BOX/at/0BIM','map/0NAT/at/0APX','map/0INT/at/0BOX','map/0SEP/integral','map/0INT/numerical','map/0TST','map/0PRD/local','map/0PRD/unique'];
    const alltags=[...Object.keys(d.items),...Object.keys(d.eqs),'index','references','map','section','lengths'];
    for (const t of views) {
      move(t);
      const main=document.querySelector('main');
      if(document.querySelector('.adjacent,a[rel=prev],a[rel=next]'))bad.push([t,'ordered navigation']);
      if (d.items[t]&&main.querySelector('article')?.dataset.tag!==t)bad.push(['wrong tag',t]);
      for(const el of all('details',main))el.open=true;
      if(t==='index')for(const el of all('.expand-toc',main))el.click();
      await wait();
      for(const a of all('main a[href^="#"],header a[href^="#"],#right a[href^="#"]')){
       const hash=a.getAttribute('href').slice(1),[target,key]=hash.split('/');
       if(!alltags.includes(target)||(target==='section'&&key&&!d.groups[key])||(target==='map'&&key&&!d.items[key])||(target==='references'&&key&&!d.refs[key])||(d.items[target]&&key&&!d.items[target].proofs.some(el=>el.id===key)))bad.push([t,hash]);
      }
      for(const el of all('[id^="eq-"]',main))seenTags.push(el.id.slice(3));
      if(main.querySelector('.katex-error,[data-m]:empty'))bad.push([t,'math missing']);
      if(document.documentElement.scrollWidth>w+1)out.push([t,'page',document.documentElement.scrollWidth]);
      for(const el of all('.prose, .vertex, .inspect, .map-toolbar, .layout h1:not(.sr-only), .crumb, .index-line, .display, [role="option"], .bar, .ref-line, .map-heading')){
       if(!shown(el)||el.closest('dialog'))continue;
       if(el.scrollWidth>el.clientWidth+3)out.push([t,el.className||el.tagName,el.scrollWidth,el.clientWidth,el.textContent.slice(0,78)]);
      }
      for(const fig of all('.intersection-square',main)){
        if(!shown(fig))continue;
        for(const which of ['classes','spaces']){
          fig.querySelector('button[data-id="'+which+'"]').click();
          if(fig.dataset.face!==which)bad.push([t,'square switch',which]);
          for(const node of all('.square-corner,.square-body',fig))if(node.scrollWidth>node.clientWidth+2)bad.push([t,'square overflow',which,node.scrollWidth,node.clientWidth]);
        }
      }
      for(const el of all('.math',main)){
       if(!shown(el))continue;
       const r=el.getBoundingClientRect(),m=el.closest('.prose').getBoundingClientRect();
       if(r.width>m.width+3)long.push([t,el.dataset.m,r.width,m.width])
      }
      for(const el of all('.blockmath',main)){
       if(!shown(el))continue;
       if(el.scrollWidth>el.clientWidth+2)long.push([t,'block '+el.dataset.m,el.scrollWidth,el.clientWidth])
       // KaTeX's internal boxes can overhang without moving. Test actual scrollability.
       if(el.scrollHeight>el.clientHeight){
        el.scrollTop=el.scrollHeight;
        if(el.scrollTop)bad.push([t,'formula scrolls vertically',el.dataset.m,el.scrollTop]);
        el.scrollTop=0;
       }
      }
    }
    if(w===1440){
     for (const [t,eq] of Object.entries(d.eqs)) {
       move(t);const node=document.querySelector('main #eq-'+t);
       if(!node||!shown(node)||!node.classList.contains('target')||document.querySelector('article').dataset.tag!==eq.owner)bad.push([t,'eq link']);
     }
    }
    return {w,bad,out,long,eqs:new Set(seenTags).size,expected:Object.keys(d.eqs).length,views:views.length}
  },w);
  console.log(JSON.stringify({width:w,eqs:result.eqs,invalid:result.bad.length,overflow:result.out.length,long:result.long.length,views:result.views,example:result.out.slice(0,2),bad:result.bad.slice(0,2)}));
  logs.push(result);
 }
 fs.writeFileSync(out+'/audit.json',JSON.stringify({logs,error,network},null,2));console.log('Browser errors',error.slice(0,3),'network',network);await b.close();
 if(error.length||network.length||logs.some(e=>e.bad.length||e.out.length||e.long.length||e.eqs!==e.expected))process.exitCode=1
})().catch(e=>{console.error(e);process.exit(1)});
