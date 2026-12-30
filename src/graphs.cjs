'use strict';
const {chromium}=require('playwright'),{pathToFileURL}=require('url'),path=require('path'),assert=require('node:assert/strict'),fs=require('fs');
const url=pathToFileURL(path.resolve(process.env.SERRE_OUTPUT||'../docs/index.html')).href;
const out=path.resolve(process.env.SERRE_TEST_OUT||'.browser-checks');
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({headless:true,args:['--disable-background-networking']});
 const p=await b.newPage({viewport:{width:1310,height:930}});
 const error=[],network=[];
 p.on('pageerror',e=>error.push(e.message));
 p.on('console',e=>{if(e.type()==='error')error.push(e.text().slice(0,180))});
 await p.route(/^https?:/,r=>{network.push(r.request().url());return r.abort()});
 await p.goto(url+'#map/0INT');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(90);
 for(const w of [1310,390]){
  await p.setViewportSize({width:w,height:910});
  const report=await p.evaluate(async w=>{
   const d=JSON.parse(document.querySelector('#reference-data').textContent);
   const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
   const move=t=>{history.replaceState(null,'','#map/'+t);window.dispatchEvent(new PopStateEvent('popstate'))};
   const click=s=>$(s).click();
   const overflow=[],missing=[],cuts=[],leaks=[];
   let count=0;
   for (const [t,node] of Object.entries(d.items)){
    move(t);
    if(!$('#vertex-'+t))missing.push(t);
    if($('#map-text article')?.dataset.tag!==t||!$('#map-text .statement'))missing.push('reading-'+t);
    if(t==='0INT'&&$('#map-window').scrollWidth>$('#map-window').clientWidth)leaks.push('initial width');
    if($('[data-g=all]')&&!$('[data-g=all]').disabled)click('[data-g=all]');
    if(w===1310||['0PSC','0VDS','0DCT','0DSP','0NCP','0TOP','0OMG','0PEV','0RKV','0INS','0NRS','0FRP','0VEC','0PUS','0FRY','0IRY','0TRA','0UNI','0EQV','0SCA','0FQA','0KEX','0QTO','0QEI','0MIN','0MTC','0MDI','0MPO','0INT','0POS','0NUM','0WIT','0SIM','0NRM','0JNT','0LAM','0FLT','0SCL','0HSM','0BAL','0GAL','0CLS','0ONE','0PTF','0STG','0RFI','0IND','0GSP','0PME','0PUN','0FUB','0GRC','0GUN','0GEX','0WVT','0MFT','0RFT','0PDI','0DIA','0NUN','0SML','0DCL','0SPN','0JLB','0KCL','0ADD','0EUL','0SEC','0VAN','0FCL','0DCT','0COI','0SCX','0SVN','0GEN','0RPL','0PRD','0TPR','0BOX','0REL','0SWP','0SCM','0FIN','0XPR'].includes(t)){
     const boxes=$$('.vertex').map(el=>({key:el.id.slice(7),x:parseFloat(el.style.left),y:parseFloat(el.style.top),w:el.offsetWidth,h:el.offsetHeight}));
     for(const edge of $$('.connectors .edge')){
      count++;
      const {start,end}=edge.dataset;
      const valid=boxes.filter(b=>![start,end].includes(b.key));
      const box=edge.getBBox(),viewport=edge.ownerSVGElement;
       if(box.x<0||box.y<0||box.x+box.width>viewport.width.baseVal.value||box.y+box.height>viewport.height.baseVal.value)leaks.push([t,'clipped',start,end]);
       const extent=edge.getTotalLength();
      for(let j=1;j<extent;j+=6){
       let pt=edge.getPointAtLength(j);
       const bad=valid.find(b=>pt.x>b.x+.3&&pt.x<b.x+b.w-.3&&pt.y>b.y+.3&&pt.y<b.y+b.h-.3);
       if(bad){cuts.push([t,start,end,bad.key]);break}
      }
      if(!d.notes[end]?.[start])missing.push([t,start,end]);
     }
    }
    if(document.documentElement.scrollWidth>w+1)leaks.push(t);
    for(const el of $$('.vertex')){
     if(el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2)overflow.push([t,el.id,el.scrollHeight,el.clientHeight]);
    }
    if(node.uses.length&& !$('#vertex-'+t+' .expansion'))missing.push('control-'+t);
   }
   move('0INT');
   click('#assume-lengths');click('[data-g=all]');
   if($('#vertex-0PRD')||!$('#vertex-0PAD')||!$('#vertex-0KRG')||!$('#vertex-0ACY')||!$('#vertex-0TOR')||!$('#vertex-0GAL')||!$('#vertex-0KCL')||!$('#vertex-0DCL.given')||!$('#vertex-0GSP')||!$('#vertex-0GSE'))leaks.push('incorrect assumptions');
   click('#assume-lengths');
   if(!$('#vertex-0SPN'))click('[data-g=all]');
   if(!$('#vertex-0SPN')||!$('#vertex-0GFL'))leaks.push('theory did not open');
   if(['0ONE','0PTF','0RFI','0EXI','0GUN','0EVA','0STG'].some(k=>!$('#vertex-'+k)))leaks.push('missing input for the class or the normalized length');
   if(['0GEX','0SFM','0TRF','0NUN','0PDI','0LFT','0SYM','0LEN','0SWP','0CON','0SCL','0RPL','0BOX','0IND','0RIG','0SPZ','0BAL','0MEM','0TPR','0XPR','0RNG','0PRD','0TEN','0CNE','0PAR'].some(k=>$('#vertex-'+k)))leaks.push('extraneous dependence in the main proof');
   move('0PSC');
   for(const key of ['0DCT-0VDS','0VDS-0TRA','0TRA-0TOP','0DIA-0TOP','0EDG-0TOP','0TOP-0SQP','0SQP-0PSC']){
    const path=$('#e-'+key);
    if(!path||path.getTotalLength()<=0)leaks.push('missing proof edge '+key);
   }
   if($('#map-window').scrollWidth>$('#map-window').clientWidth+1)leaks.push('main graph too wide');
   click('[data-g=all]');
   if(['0IRY','0SQP','0VDS','0DCT','0DSN','0DSP','0FRY','0OMG','0RKP','0RST','0PEV','0RKV','0INS','0TRA','0EDG','0TOP','0PUS','0GEN','0KRG','0DIA','0HIL','0SFC','0SIM','0TOR'].some(k=>!$('#vertex-'+k)))leaks.push('missing integration input');
   if(['0NRS','0FRP','0DVR','0NUM','0JNT','0INT','0EQV','0FQA','0GSP','0CLS','0QRY','0ECK','0IMP','0MIN','0QEI','0MVA'].some(k=>$('#vertex-'+k)))leaks.push('unrelated result in the integration proof');
   click('#assume-lengths');
   if(!$('#vertex-0FRY')||!$('#vertex-0OMG')||!$('#vertex-0RKP')||!$('#vertex-0TRA')||$('#vertex-0SFC')||$('#vertex-0HIL'))leaks.push('dimension hypotheses for integration');
   if(!$('#vertex-0PEV')||!$('#vertex-0RKV')||!$('#vertex-0INS')||$('#vertex-0NRS'))leaks.push('transpose inputs under length theory');
   move('0KEX');click('[data-g=all]');
   if(!$('#vertex-0ECK')||!$('#vertex-0IMP')||!$('#vertex-0TOR')||$('#vertex-0PSC')||$('#vertex-0NUM')||$('#vertex-0POS'))leaks.push('extension from perfect modules');
   move('0QEI');click('[data-g=all]');
   if(['0QTO','0EQF','0EQV','0SQP','0TAM','0EQB','0KRG'].some(k=>!$('#vertex-'+k)))leaks.push('missing equivariant input');
   move('0MPO');click('[data-g=all]');
   if(['0MIN','0MDI','0MTC','0MVA','0TRA','0ADC'].some(k=>!$('#vertex-'+k)))leaks.push('missing joint input');
   move('0POS');click('[data-g=all]');
   if(['0NUM','0JNT','0LAM','0DET','0WIT','0SIM','0PRM','0NRM','0COL','0STG','0GEL','0GSE','0GFL','0SEC','0FST','0NCP','0DSP','0EUL','0RNK','0DSN','0SCX','0DCT','0AVG','0SVN','0GEN','0DIA','0WVT','0MFT','0RFT','0CMV','0ADC','0KRG','0TOR','0LYR','0PAD'].some(k=>!$('#vertex-'+k)))leaks.push('missing input for numerical positivity');
   if(['0FCL','0VAN','0COI','0GTR','0GRC','0GSP','0FUB','0DCL','0SPN','0MOB','0SML','0GAM','0GEX','0SFM','0TRF','0NUN','0ONE','0CLS','0KCL','0FTR','0PTF','0GRD','0FGM','0SQT','0ACT','0INT','0GAL','0PUN','0UNQ','0RFI','0REL','0GUN','0EVA','0EXI','0TRN','0IND','0BOX','0LEN','0SWP','0PRD','0BAL','0PDI','0LFT','0TWR'].some(k=>$('#vertex-'+k)))leaks.push('extraneous input in the numerical proof');
   move('0PDI');click('[data-g=all]');
   if(['0WVT','0LFT','0PAD'].some(k=>!$('#vertex-'+k)))leaks.push('missing input to the finite-level diagonal');
   if(['0MFT','0ADC','0CMV','0RFT'].some(k=>$('#vertex-'+k)))leaks.push('unnecessary closed point completion in the finite-level diagonal');
   move('0GEX');click('[data-g=all]');
   if(['0GUN','0GSP','0SFM','0TRF','0GAM','0DCL','0MOB','0EVA'].some(k=>!$('#vertex-'+k)))leaks.push('missing input for the greatest extension');
   if(['0NUN','0NUM','0JNT','0BOX'].some(k=>$('#vertex-'+k)))leaks.push('extraneous dependence in the greatest extension');
   move('0HSM');click('[data-g=all]');
   if(['0PRD','0PBC','0RPR','0PNT','0UNQ','0GSP'].some(k=>!$('#vertex-'+k)))leaks.push('missing input for multiplicities');
   if(['0ACT','0GAL','0IND','0GUN','0SYM','0BAL','0INT'].some(k=>$('#vertex-'+k)))leaks.push('circular dependence of multiplicities on the normalized joint length');
   move('0FIN');click('[data-g=all]');
   if(!$('#vertex-0PRD')||!$('#vertex-0MEM')||!$('#vertex-0RPR')||!$('#vertex-0PNT')||$('#vertex-0XPR'))leaks.push('incorrect cone dependencies');
   return {width:w,roots:Object.keys(d.items).length,count,cuts,missing,overflow,leaks}
  },w);
  console.log(JSON.stringify(report).slice(0,2000));
  fs.writeFileSync(out+'/graph-check-'+w+'.json',JSON.stringify(report,null,2));
  if(report.overflow.length||report.cuts.length||report.missing.length||report.leaks.length)process.exitCode=1;
  await p.screenshot({path:out+'/overview-'+w+'.png'});
  await p.locator('[data-g=reset]').click();await p.screenshot({path:out+'/reset-'+w+'.png'});
 }
 console.log('Browser errors',error,'Unexpected network',network);assert.equal(error.length+network.length,0);await b.close()
})().catch(e=>{console.error(e);process.exit(1)})

