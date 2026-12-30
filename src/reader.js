'use strict';
(() => {
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const {items,groups,eqs,refs,math,symbols,notes}=JSON.parse($('#reference-data').textContent);
const addressable={...items,...eqs}, home='0PSC',landing='map/'+home, bookName='Intersection multiplicity';
const left=$('#left'), right=$('#right'), content=$('#content'), drawer=$('#drawer'), finder=$('#search-box'), query=$('#query'), results=$('#results'), settings=$('#settings');
const mobile=matchMedia('(max-width: 775px)');
const storage='intersection-rank-reading-v1:';
const load=(k,def)=>{try{return JSON.parse(localStorage.getItem(storage+k))??def}catch{return def}};
const save=(k,v)=>{try{localStorage.setItem(storage+k,JSON.stringify(v))}catch{}};
const escape=x=>String(x).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const icon=id=>`<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
const code=tag=>`<span class="tag">${tag}</span>`;
const tool=(action,key,title,tag='')=>`<button class="icon" data-do="${action}" data-id="${tag}" aria-label="${escape(title)}" title="${escape(title)}">${icon(key)}</button>`;
const link=(t,title='',cls='')=>`<a class="${cls}" href="#${t}">${escape(title||addressable[t]?.title||t)}</a>`;
let view='read',focus=home,route='',drawerStack=[],selected=0,recent=load('recent',[]).filter(t=>items[t]),bookmarks=load('saved',[]).filter(t=>addressable[t]),shelfMode='saved';
let size=load('size',1),theme=load('theme','light'),previews=load('previews',true),showProof=load('proofs',true);
if(theme==='paper')theme='warm';
let changing=false,revision=0,toastHandle,frame;
const positions=load('positions-reference',{});
const mathCache=new Map(), groupKeys=Object.keys(groups), totalTags=Object.keys(addressable).length;
const closureResults=['0GAL','0IND','0SYM','0HSM','0BOX','0BAL'];
const proofGroups = [
 [['LPOS','Alterations'],['LGAB','Generic fiber'],['LDOM','Cone addition']],
 [['LLIN','Normal line'],['LLFT','Lifting'],['LALT','Normal bundle']],
 [['LCOV','Symmetric cover'],['LSYM','Transversality'],['LEXM','Two curves']],
 [['CPOS','Positivity'],['CCLS','Class on a cover'],['CGLB','Sections']],
 [['CGEO','Intersection'],['CFUN','Fundamental class'],['CRES','Restriction']],
 [['CSET','Finite sets'],['CFIX','Fixed vectors'],['CINV','Exactness']],
 [['CNUM','Positivity'],['CCMP','Intersection'],['CTWO','Comparison']],
 [['CROT','Root action'],['CARP','Representation'],['CFRE','Freeness']],
 [['CLIN','Continuous line'],['CMOD','Modules'],['CRNK','Dimension']],
 [['0NUM','Positivity'],['0FST','First comparison'],['0SEC','Second comparison']],
 [['0RFT','Fontaine map'],['0DIA','Base change'],['0DSP','Support']],
 [['0NCP','Normal cover'],['0AVG','Invariant maps'],['0EUL','Euler characteristic']],
 [['0DCT','Descent'],['0VDS','Two maps to V'],['0TOP','Second comparison']],
 [['0OMG','Generic rank'],['0RKP','Independence'],['0ORI','Parameters']],
 [['0PEV','Pairing'],['0RKV','Normalization'],['0INS','Closed fiber']],
 [['0NRS','Finite stages'],['0DVR','Residue field'],['0FRP','Intersection']],
 [['0PSC','Positivity'],['0PUS','Integration'],['0SQP','Alternating sums']],
 [['0IRY','Four ordered lines'],['0FRY','Closed fibers'],['0UNI','Uniqueness']],
 [['0TRA','Normal reduction'],['0EDG','First comparison'],['0RST','Averaging']],
 [['0EQV','Equivariance'],['0QEI','Alternating sums'],['0FQA','Field automorphisms']],
 [['0KEX','Extension'],['0ECK','Perfect classes'],['0IMP','Length']],
 [['0MIN','Integration'],['0MTC','Product formula'],['0MPO','Positivity']],
 [['0INT','Intersection formula'],['0GAL','Joint length'],['0CLS','Intersection class']]
];
function proofLinks(tag){
 const mainProof=proofGroups.find(tags=>tags.some(([t])=>t===tag));
 if(!mainProof)return '';
 return '<nav class="proof-pages" aria-label="Three results in the proof">'+mainProof.map(([t,label])=>'<a data-full href="#'+t+'" '+(tag===t?'aria-current="page"':'')+'>'+code(t)+'<span>'+label+'</span></a>').join('')+'</nav>';
}
const theoryGroups=['lengths','coefficients','products','tensor','abelian'];
const selectedTags=['0PSC','CNUM','LPOS','CPOS','CARP','CSET','CGEO','CTST','0TOP','0VDS','0DCT','0DIA','0DSP','0EDG','0NUM','0SEC','0NCP','0FST','0OMG','0ORI','0PEV','0RKV','0PUS','0INS','0SQP','0KEX','0QEI','0MIN','0POS','0INT','0GAL','0CLS','0ONE','0IND','0SYM','0FIN','0SCM','0LEN','0PRD'];
const owner=t=>eqs[t]?.owner||t;
const sectionLink=id=>link('section/'+id,groups[id].title);
function textTitle(d){return d.title.replace(/^The (.*)$/,(m,x)=>x[0].toUpperCase()+x.slice(1))}
function renderMath(container){
 for (const n of $$('[data-m]:empty',container)){
  const k=+n.dataset.m;
  if(!mathCache.has(k)){
   const [tex,block]=math[k];
   mathCache.set(k,katex.renderToString(tex,{displayMode:!!block,strict:false,throwOnError:true,output:'htmlAndMathml',macros:{...mathMacros}}));
  }
  n.innerHTML=mathCache.get(k);
 }
}
function fitMath(root=document){
 for(const m of $$('.blockmath',root)){
  if(!m.clientWidth)continue;
  const k=Number(m.dataset.m);
  if(m.dataset.narrow){m.innerHTML=mathCache.get(k);delete m.dataset.narrow}
  m.style.fontSize=''; m.removeAttribute('tabindex');m.removeAttribute('aria-label');
  const fit=()=>(m.clientWidth-6)/Math.max(1,m.querySelector('.katex-html')?.scrollWidth||1);
  let ratio=fit();
  if(ratio<.89&&math[k][2]){
   const key='n'+k;
   if(!mathCache.has(key))mathCache.set(key,katex.renderToString(math[k][2],{displayMode:true,strict:false,throwOnError:true,macros:{...mathMacros}}));
   m.innerHTML=mathCache.get(key);m.dataset.narrow='yes';ratio=fit()
  }
  if(ratio<.99)m.style.fontSize=Math.max(.80,ratio)+'em';
  if(m.scrollWidth>m.clientWidth+1){
   m.tabIndex=0;m.setAttribute('aria-label','Formula, scroll horizontally');
  }
 }
}
const draw=(node,html)=>{node.innerHTML=html;renderMath(node);fitMath(node)};
function message(text){
 const box=$('#toast'); (document.querySelector('dialog[open]')||document.body).append(box);
 box.textContent=text;box.classList.add('show');clearTimeout(toastHandle);
 toastHandle=setTimeout(()=>box.classList.remove('show'),2000);
}
function permalink(t) {return location.href.split('#')[0]+'#'+t}
async function copyText(txt,done){
 try{await navigator.clipboard.writeText(txt);message(done)}
 catch{
  const el=document.createElement('textarea');el.value=txt;
  el.style.cssText='position:fixed;left:0;bottom:0;opacity:.001;';
  (document.querySelector('dialog[open]')||document.body).append(el);el.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();
  if(ok)message(done);else window.prompt('Copy this text',txt)
 }
}
function updateSaved(){
 for (const el of $$('[data-do="save"]')){
  const state=bookmarks.includes(el.dataset.id);
  el.innerHTML=icon(state?'saved':'bookmark');
  el.title=state?'Remove bookmark':'Bookmark this entry';el.setAttribute('aria-label',el.title);el.setAttribute('aria-pressed',state);
 }
 $('#shelf').classList.toggle('filled',bookmarks.length>0);
}
function saveItem(t){
 const was=bookmarks.includes(t);
 bookmarks=was?bookmarks.filter(x=>x!==t):[t,...bookmarks];
 save('saved',bookmarks);updateSaved();
 message(was?'Bookmark removed':'Saved '+t);
 if(drawer.open&&drawer.dataset.mode==='shelf')openShelf(shelfMode);
}
function prefs(){
 document.documentElement.dataset.size=size;
 document.documentElement.dataset.theme=theme;
 settings.innerHTML=`<div class="setrow"><strong>Reading settings</strong>${tool('prefs','x','Close settings')}</div>
 <div class="font-controls"><button data-do="smaller" aria-label="Smaller text" ${size===0?'disabled':''}>A−</button><button data-do="standard" aria-label="Reset text size">${['Small','Standard','Large','Larger'][size]}</button><button data-do="larger" aria-label="Larger text" ${size===3?'disabled':''}>A+</button></div>
 <div class="themes">${['light','warm','night'].map(t=>`<button data-do="theme" data-id="${t}" aria-pressed="${theme===t}"><span class="sample ${t}">Aa</span>${t.slice(0,1).toUpperCase()+t.slice(1)}</button>`).join('')}</div>
 <div class="setrows">${[['proofs',showProof,'Show proofs by default'],['previews',previews,'Preview references']].map(([k,v,title])=>`<button role="switch" aria-checked="${v}" data-do="${k}"><span>${title}</span><i></i></button>`).join('')}</div>`;
 requestAnimationFrame(()=>fitMath())
}
function toggleSettings(open=settings.hidden){
 settings.hidden=!open;
 $('#prefs').setAttribute('aria-expanded',open);
 if(open){hideMenu();settings.querySelector('button').focus({preventScroll:true})}
}

function menu(open) {
 const on=open&&mobile.matches;
 document.body.classList.toggle('menu',on);left.hidden=!on;
 $('#openMenu').setAttribute('aria-expanded',on);
 content.inert=on;right.inert=on;
 if(on){
   left.innerHTML=`<p class="mobile-head">Contents ${tool('hideMenu','x','Close contents')}</p>
    <div class="mobile-nav"><a href="#map/0PSC">Proof map</a><a href="#index">Table of contents</a><a href="#0PSC">Positivity by integration</a><a href="#0VDS">Two maps to V</a><a href="#0DIA">Base change of the Fontaine map</a><a href="#0NUM">Numerical proof</a><a href="#0INT">Intersection formula</a><a href="#0FIN">Cone over R</a><a href="#representations">Continuous representations</a><a href="#alterations">Alterations</a><a href="#lengths">Lengths and products</a><a href="#references">Bibliography</a>
    <a href="#index/symbols">Symbols</a><a href="#index/equations">Equations</a>
    <button data-do="shelf">Bookmarks</button><button data-do="prefs">Reading settings</button></div>
    <h2>Sections</h2>${groupKeys.map(sectionLink).join('')}`;
   $('button',left).focus({preventScroll:true})
 }
}
function hideMenu(){menu(false)}
function nav(){
 for(const a of $$('[data-nav]')){
  const which=a.dataset.nav;
  if(which==='map')a.href='#'+(view==='read'||view==='representations'||view==='alterations'?'map/'+focus:landing);
  if(which===view||which==='representations'&&['read','section'].includes(view)&&continuousGroups.includes(items[focus]?.group)||which==='lengths'&&['read','section'].includes(view)&&theoryGroups.includes(items[focus]?.group))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
}
function crumbs(...parts){
 const toc=view==='index'?'':link('index','Table of contents');
 $('#crumbs').innerHTML=[link(landing,'Proof map'),toc,...parts].filter(Boolean).map(s=>`<span>${s}</span>`).join('<span class="sep">/</span>')
}
function miniList(tags,cls=''){
 return `<div class="connections ${cls}">${tags.map(t=>`<a href="#${t}">${code(t)}<span>${escape(textTitle(addressable[t]))}</span></a>`).join('')}</div>`;
}
function section(title,tags,klass='',cap=6){
 if(!tags.length)return '';
 return `<section class="conn-block"><h2>${title}</h2>${miniList(tags.slice(0,cap),klass)}${tags.length>cap?`<details class="extra"><summary>${tags.length-cap} more</summary>${miniList(tags.slice(cap))}</details>`:''}</section>`
}
function symbolsFor(d){
 const rows=symbols.filter(r=>r.where.includes(d.tag)||r.where.includes(d.group)||r.tag===d.tag);
 return rows.sort((a,b)=>+(b.tag===d.tag)-+(a.tag===d.tag))
}
function symbolRows(rows){
 return rows.map(r=>`<section class="symbol-line"><div class="prose sym-head">${r.symbol}<a href="#${r.tag}" title="${escape(items[r.tag].title)}">${code(r.tag)}</a></div><div class="prose">${r.gloss}</div></section>`).join('')
}
function notation(t){
 const d=items[t],rows=symbolsFor(d);
 openDrawer(drawerTop('Notation · '+t)+`<div class="drawer-in"><p class="symbols-intro">${escape(groups[d.group].title)} · <a href="#index/symbols">All symbols</a></p>${symbolRows(rows)}</div>`,'notation')
}
function citeTag(t) {
 const d=addressable[t],kind=items[t]?.kind||'Equation';
 const full=`${bookName}, ${kind} ${t} (${d.title}).`;
 openDrawer(drawerTop('Cite '+t)+`<div class="drawer-in citation"><p>${escape(full)}</p>
 <button class="link-button" data-do="citation" data-id="${t}">Copy citation</button> · <button class="link-button" data-do="copy" data-id="${t}">Copy local link</button>
 <h2>LaTeX</h2><pre>${escape(texCite(t))}</pre><button class="link-button" data-do="bibtex" data-id="${t}">Copy LaTeX</button>
 ${d.proofs?.length?'<h2>Proof links</h2>'+d.proofs.map(p=>'<p><button data-do="copy" data-id="'+t+'/'+p.id+'">Copy link</button> · '+escape(p.title)+'</p>').join(''):''}</div>`,'cite')
}
function texCite(t){return `\\emph{Intersection multiplicity}, ${items[t]?.kind||'Equation'}~\\texttt{${t}} (${addressable[t].title}).`}
function actions(d){
 return `<div class="article-actions">
 <a href="#map/${d.tag}">${icon('tree')}Proof map</a>
 ${symbolsFor(d).length?`<button data-do="notation" data-id="${d.tag}">${icon('note')}Notation</button>`:''}
 ${tool('copy','link','Copy link to '+d.tag,d.tag)}${tool('save','bookmark','Bookmark entry',d.tag)}</div>`
}
function entryUsers(d){
 return d.kind==='Construction'?[...new Set([...d.used,...d.back])]:d.used
}
function referencedConstructions(d){
 return d.refs.filter(t=>items[t]?.kind==='Construction'&&!d.uses.includes(t))
}
function constructionLinks(d){
 const tags=referencedConstructions(d);
 return section(tags.length===1?'Construction':'Constructions',tags)
}
function sourceLink(k){
 const b=refs[k];
 const label=b.title?'<em>'+escape(b.title)+'</em>':'['+escape(b.code)+']';
 return '<a href="#references/'+k+'" class="cit">'+label+'</a>';
}
function connections(d){
 const {uses,back}=d,used=entryUsers(d);
 const constructions=referencedConstructions(d);
 const peers=closureResults.includes(d.tag)?closureResults.filter(t=>t!==d.tag&&!uses.includes(t)):[];
 const cited=back.filter(t=>!used.includes(t)&&!peers.includes(t));
 const more=d.see.filter(t=>!back.includes(t)&&!used.includes(t)&&!peers.includes(t)&&!constructions.includes(t));

 return actions(d)+section('Absolute integral closures',peers)+
 constructionLinks(d)+section('Proof inputs',uses,'',6)+section('Used in',used.filter(t=>!peers.includes(t)),'',d.kind==='Construction'?8:4)+
 (cited.length?`<details class="conn-block extra"><summary>${cited.length} other ${cited.length===1?'reference':'references'}</summary>${miniList(cited)}</details>`:'')+
 (d.cites.length?`<section class="conn-block"><h2>Bibliography</h2><div class="sources">${d.cites.map(sourceLink).join(' ')}</div></section>`:'')+
 section('See also',more,'',4)
}
function mapLink(t){
 return `<a class="icon map-link" href="#map/${t}" title="Proof map for ${t}" aria-label="Proof map for ${t}">${icon('tree')}</a>`
}
function heading(d,mini=false){
 const title=escape(d.title);
 const name=`${d.kind} ${d.tag}`;
 return `<a class="tag-heading" data-full href="#${d.tag}" title="${title}">${name}.</a>`;
}
function prepend(p,mark){return p.startsWith('<p>')?'<p>'+mark+' '+p.slice(3):'<p>'+mark+'</p>'+p}
function proofHtml(d,p,mini=false){
 const ident=d.tag+'/'+p.id;
 const expanded=(!mini&&showProof)||route===ident;
 const label=p.title==='Proof'?'Proof':p.title==='Uniqueness'||p.title==='Existence'?'Proof of '+p.title.toLowerCase():p.title;
 const proofStart=`<button class="proof-toggle" data-do="toggle-proof" aria-expanded="${expanded}" title="${expanded?'Hide':'Show'} proof">${escape(label)}.</button>`;
 const stop=`<span class="qed" aria-label="End of proof">□</span>`;
 const remark=p.html.search(/<h3>Remark(?:s| on [^<]+)?<\/h3>/);
 const core=remark<0?p.html:p.html.slice(0,remark);
 let inner=core.replace(/<\/p>$/,stop+'</p>')+(core.endsWith('</p>')?'':`<div class="endproof">${stop}</div>`);
 if(remark>=0)inner+=p.html.slice(remark);
 if(inner.startsWith('<p>'))inner=inner.replace(/^<p>(.*?)<\/p>/,(_,first)=>'<p><span class="first-proof">'+first+'</span></p>');
 if(mini)inner=inner.replaceAll('id="eq-','id="preview-eq-');
 return `<section class="proof prose ${expanded?'':'folded'}" data-key="${p.id}" data-token="${ident}">${prepend(inner,proofStart)}</section>`
}
function setProof(el,open){
 el.classList.toggle('folded',!open);
 const button=$('.proof-toggle',el); button.setAttribute('aria-expanded',open);
 button.title=(open?'Hide':'Show')+' proof';
 if(open)fitMath(el)
}
function article(d,mini=false,inMap=false){
 const proofs=d.proofs.map(p=>proofHtml(d,p,mini)).join('');
 const mathKind=['Theorem','Corollary','Proposition','Lemma'].includes(d.kind);
 return `<article class="entry" data-tag="${d.tag}" id="${mini?'preview':'entry'}-${d.tag}" aria-label="${d.kind} ${d.tag}. ${escape(d.title)}">
 ${!mini&&view==='section'?mapLink(d.tag):''}<div class="prose statement ${mathKind?'assertion':''}">${inMap?d.body:prepend(mini?d.body.replaceAll('id="eq-','id="preview-eq-'):d.body,heading(d,mini))}</div>${proofs}
 </article>`
}
function actionList(d){
 return `<div class="entry-tools"><a href="#section/${d.group}/${d.tag}">View in section</a>${d.proofs.map(p=>`<a href="#${d.tag}/${p.id}" data-full>${d.proofs.length===1?'Proof':p.title.replace(/^Proof (?:by|in) /,'')}</a>`).join('')}<button data-do="cite" data-id="${d.tag}">Cite</button></div>`
}
function noteVisit(tag){
 if(recent[0]===tag)return;
 recent=[tag,...recent.filter(t=>t!==tag)].slice(0,32);save('recent',recent);
}
function showEntry(d,eq){
 view='read';focus=d.tag;
 document.body.dataset.view='read';
 document.title=d.kind+' '+d.tag+' · '+d.title+' — '+bookName;
 crumbs(continuousGroups.includes(d.group)?link('representations','Representations'):alterationGroups.includes(d.group)?link('alterations','Alterations'):theoryGroups.includes(d.group)? link('lengths','Length theory'):'',sectionLink(d.group),`${d.kind} <a href="#${d.tag}">${d.tag}</a>${eq?' / Equation '+link(eq,eq):''} (<button data-do="cite" data-id="${eq||d.tag}">cite</button>)`);
 draw(content,`<h1 class="sr-only">${escape(d.title)}</h1><div class="mobile-actions">${actions(d)}</div>${proofLinks(d.tag)}`+article(d)+actionList(d));
 right.innerHTML=connections(d);
 if(eq) {
  const node=$('#eq-'+eq,content);
  if(node?.closest('.proof'))setProof(node.closest('.proof'),true);
  node?.classList.add('target')
 }
 noteVisit(d.tag);
}
function showSection(id,key){
 const g=groups[id];view='section';focus=g.items.includes(key)?key:g.items[0];
 document.body.dataset.view='section';
 document.title=g.title+' — '+bookName;
 crumbs(continuousGroups.includes(id)?link('representations','Representations'):alterationGroups.includes(id)?link('alterations','Alterations'):theoryGroups.includes(id)?link('lengths','Length theory'):'',escape(g.title));
 draw(content,`<h1>${escape(g.title)}</h1>`+g.items.map(k=>article(items[k])).join(''));
 right.innerHTML=`<div class="rail-group"><h2>In this section</h2>${g.items.map(t=>`<a class="in-section" href="#section/${id}/${t}">${code(t)}<span>${escape(textTitle(items[t]))}</span></a>`).join('')}</div>
 <div class="rail-group"><button class="link-button" data-do="section-proofs">Hide proofs</button></div>`;
 const mark=document.getElementById('entry-'+key);if(mark)mark.classList.add('target');
 updateSectionToggle();
}
function updateSectionToggle(){
 const el=$('[data-do=section-proofs]');
 if(el)el.textContent=$('.proof:not(.folded)',content)?'Hide proofs':'Show proofs'
}
function indexRows(tags,star=false){
 return tags.map(t=>{
  const d=addressable[t],desc=d.kind||'Equation';
  return `<div class="index-line" data-index="${t}"><a class="registry" href="#${t}">${code(t)}<span class="index-title">${escape(d.title)}</span><span class="kind">${desc}</span></a>${!star&&items[t]?mapLink(t):''}${star?tool('save','bookmark','Bookmark',t):tool('peek','eye','Preview '+t,t)}</div>`
 }).join('')
}
function showIndex(key=''){
 view='index';focus=home;document.body.dataset.view='index';
 const tabs=[['','Table of contents'],['all','All tags'],['definitions','Definitions'],['symbols','Symbols'],['equations','Equations']];
 const active=tabs.find(([k])=>k===key)||tabs[0];
 const isEq=key==='equations',isDef=key==='definitions',isSym=key==='symbols',isToc=active[0]==='';
 document.title=active[1]+' — '+bookName;
 crumbs(isToc?'Table of contents':active[1]);
 const heading=`<h1>${active[1]}</h1><div class="index-tabs">${tabs.map(([k,v])=>`<a class="${active[0]===k?'active':''}" href="#index${k?'/'+k:''}">${k?v:'Sections'}</a>`).join('')}</div>`;
 const data=Object.entries(groups).map(([id,g])=>{
   const title=`<h2>${sectionLink(id)}</h2>`;
   if(isToc)return `<li id="topic-${id}" class="toc-row">${sectionLink(id)} <button class="expand-toc" aria-label="Show tags in ${escape(g.title)}" aria-expanded="false" data-do="toc" data-id="${id}">${g.items.length} entries ${icon('chevron')}</button><div class="subtoc" hidden>${indexRows(g.items)}</div></li>`;
   if(isSym){
    const rows=symbols.filter(r=>items[r.tag].group===id);
    if(!rows.length)return '';
    return `<section class="index-block" id="topic-${id}">${title}${symbolRows(rows)}</section>`
   }
   const tags=isEq?g.items.flatMap(t=>items[t].eqs):isDef?g.items.filter(t=>/Definition|Notation|Convention|Construction/.test(items[t].kind)):g.items.flatMap(t=>[t,...items[t].eqs]);
   return tags.length?`<section class="index-block" id="topic-${id}">${title}${indexRows(tags)}</section>`:''
 }).join('');
 draw(content,heading+(isToc?'<ul class="toc">'+data+'</ul>':data));
 right.innerHTML=isToc?section('Selected results',selectedTags)+`<div class="rail-group"><a href="#lengths">Lengths and products</a><a href="#map/0PSC">Proof map</a></div>`+(recent.length?section('Recently viewed',recent.slice(0,4)):''):`<section class="rail-group"><h2>On this page</h2><div class="jumps">${groupKeys.filter(g=>$('#topic-'+g)).map(g=>`<button data-do="jump" data-id="topic-${g}">${escape(groups[g].title)}</button>`).join('')}</div></section>`
}
function refContent(b){
 return `<div class="ref-line"><span class="ref-code">[${b.code}]</span><div class="prose">${b.body}</div></div>`
}
function showRefs(key){
 view='references';focus=home;document.body.dataset.view='references';focus=home;document.title='Bibliography — '+bookName;
 crumbs('Bibliography',refs[key]?'['+refs[key].code+']':'');
 draw(content,'<h1>Bibliography</h1>'+
 Object.values(refs).map(b=>`<section class="ref-entry ${key===b.key?'target':''}" id="source-${b.key}">${refContent(b)}
 ${b.used.length?`<div class="ref-back"><span>Cited in</span> ${b.used.map(t=>`<a href="#${t}" title="${escape(items[t].title)}">${code(t)}</a>`).join(' ')}</div>`:''}</section>`).join(''));
 right.innerHTML=`<h2>Bibliography</h2><div class="ref-jump">${Object.values(refs).map(b=>`<a href="#references/${b.key}" class="${key===b.key?'active':''}">[${b.code}]</a>`).join(' ')}</div>`;
}
function showMissing(){
 document.body.dataset.view='index';view='index';right.innerHTML='';crumbs('Unknown tag');
 content.innerHTML='<h1>Unknown tag</h1><p><a href="#index">Table of contents</a> · <a href="#0INT">Intersection formula</a></p>';
}
/* MAP */


const continuousGroups=['continuous-intersection','arithmetic','representations','continuous','dimension','fundamental','valuation-lines','scalar-ideals','perfectoid-model'];
const alterationGroups=['alterations','tangent-cones'];
function showAlterations(){
 view='alterations';document.body.dataset.view=view;focus='LPOS';
 document.title='The proof by alterations — '+bookName;crumbs('Alterations');
 const d=items.LGAB;
 const blocks=alterationGroups.map(id=>'<section class="index-block" id="alteration-'+id+'"><h2>'+sectionLink(id)+'</h2>'+indexRows(groups[id].items)+'</section>');
 draw(content,'<h1>The proof by alterations</h1><div class="entry-tools"><a href="#map/LPOS">Proof map</a><a href="#LPOS">Lau’s theorem</a><a href="#LEXM">Two curves</a><a href="#references/Lau">Source</a></div><article class="entry" data-tag="LGAB"><div class="prose statement assertion">'+prepend(d.body,heading(d))+'</div></article>'+blocks.join(''));
 right.innerHTML=section('The three steps',['LGAB','LDOM','LPOS'])+section('Tangent cones',['LLIN','LLFT','LSYM','LCOV','LEXM'])+section('Other proofs',['CNUM','CPOS','0PSC','0NUM']);
}
function showRepresentations(){
 view='representations';document.body.dataset.view=view;focus='CNUM';
 document.title='Continuous representations — '+bookName;
 crumbs('Continuous representations');
 const entry=t=>'<article class="entry" data-tag="'+t+'"><div class="prose statement assertion">'+prepend(items[t].body,heading(items[t]))+'</div></article>';
 const blocks=continuousGroups.map(id=>'<section class="index-block" id="continuous-'+id+'"><h2>'+sectionLink(id)+'</h2>'+indexRows(groups[id].items)+'</section>');
 draw(content,'<h1>Continuous representations</h1><div class="entry-tools"><a href="#map/CNUM">Proof map</a><a href="#CARP">Arithmetic representation</a><a href="#CTWO">Two comparisons</a><a href="#map/CPOS">Class comparison</a></div>'+entry('CTWO')+blocks.join(''));
 right.innerHTML='<div class="rail-group"><h2>In this chapter</h2><div class="jumps">'+continuousGroups.map(id=>'<button data-do="jump" data-id="continuous-'+id+'">'+escape(groups[id].title)+'</button>').join('')+'</div></div>'+
 section('The two comparisons',['CTST','CTWO','0DSN','0TOP'])+section('The representation',['CARP','CSET','CFRE','CPFD'])+section('Before pairing',['CCLS','CFUN','CGEO'])+section('Other proofs',['CPOS','LPOS','0PSC','0NUM','0SCM','0POS']);
}
function showLengths(){
 view='lengths';document.body.dataset.view=view;focus='0PRD';
 document.title='Lengths and tensor products — '+bookName;
 crumbs('Lengths and tensor products');
 const entry=t=>`<article class="entry" data-tag="${t}"><div class="prose statement ${items[t].kind==='Definition'?'':'assertion'}">${prepend(items[t].body,heading(items[t]))}</div></article>`;
 const splitAt=k=>groups.products.items.indexOf(k);
 const parts=[['Lengths on abelian categories','lengths'],['Scalar extension','coefficients'],['The cone over a local ring','products',0,splitAt('0APR')],['Finite approximation','products',splitAt('0APR'),splitAt('0SQZ')],['Products of lengths','products',splitAt('0SQZ')],['Functoriality of the product','tensor'],['Supplement on finite abelian categories','abelian']];
 draw(content,`<h1>Lengths and tensor products</h1>${entry('0LNG')}
 <section class="index-block" id="length-closures"><h2>Absolute integral closures</h2>${indexRows(['0LAM','0TRN','0JNT','0WIT','0ONE','0GAL','0HSM','0IND','0SYM','0RFI','0REL','0EXI','0LEN','0SWP','0BOX','0PNT','0BAL'])}</section>
 <section class="index-block" id="length-galois"><h2>Products with closed fibers</h2>${indexRows(['0SIM','0NRM','0GSP','0GRC','0PUN','0GUN','0GEX','0NUN','0PME','0FUB','0GAM'])}</section>
 <div class="entry-tools"><a href="#0PRD">General product theorem</a><a href="#0PRD/unique">Uniqueness</a><a href="#0PRD/local">Special case</a><a href="#0PRD/exist">Existence</a></div>
 ${parts.map(([title,k,from,to],i)=>`<section class="index-block" id="length-part-${i}"><h2>${title}</h2>${indexRows(groups[k].items.slice(from,to))}</section>`).join('')}`);
 right.innerHTML=`<div class="rail-group"><h2>In this chapter</h2><div class="jumps"><button data-do="jump" data-id="length-closures">Absolute integral closures</button><button data-do="jump" data-id="length-galois">Galois extension</button>${parts.map(([label],i)=>`<button data-do="jump" data-id="length-part-${i}">${label}</button>`).join('')}</div></div>`+
 section('Ordered classes',['0PSC','0IRY','0OMG','0ORI','0PEV','0RKV','0PUS','0INS','0SQP','0IMP','0UNI','0QRY','0EQV'])+section('In the intersection formula',['0NUM','0POS','0LAM','0SIM','0WIT','0JNT','0FST','0DIA','0SEC','0INT','0GAL','0CLS','0IND','0HSM'])+section('General results',['0LYR','0RPR','0APP','0PRD','0TEN'])+
 `<div class="rail-group"><a href="#map/0GSP">Proof map for abelian coefficients</a><a href="#map/0PRD">Proof map for the product</a><a href="#map/0TEN">Proof map for the monoidal structure</a><a href="#map/0GAL">Proof map for the joint length</a></div>`+section('Cone over R',['0SCM','0PNT','0BAL','0FIN']);
}
const redirect={'0NAT':'0ETA','0PRE':'0INT','0ABS':'0INT','0HIS':'references','0ORG':'map/0INT','0ACK':'references','0DRP':'0RPL'};
function readRoute(){
 let [base,...more]=(location.hash.slice(1)||landing).split('/');
 const up=base.toUpperCase();
 if(Object.hasOwn(redirect,up))return redirect[up];
 if(Object.hasOwn(addressable,up))base=up;
 if(base==='map'){
  more[0]=owner((more[0]||home).toUpperCase());
  if(more[0]==='0NAT')more[0]='0ETA';
  if(more[0]==='0INT'&&more[1]==='numerical')more.splice(0,2,'0NUM');
  const at=more.indexOf('at',1);
  if(at>0&&more[at+1]){
   // Legacy addresses can refer to results now in an independent section.
   const input=more[at+1]=more[at+1].toUpperCase()==='0NAT'?'0ETA':more[at+1].toUpperCase();
   if(Object.hasOwn(items,input)&&Object.hasOwn(items,more[0])){
    const reaches=(t,seen=new Set())=>{
     if(t===input)return true;
     if(seen.has(t))return false;
     seen.add(t);return items[t].uses.some(u=>reaches(u,seen))
    };
    if(!reaches(more[0])){
     for(const t of ['0INT','0CON','0RPL','0XPR','0FIN'])if(reaches(t))return 'map/'+t+(t===input?'':'/at/'+input);
     return 'map/'+input;
    }
   }
  }
 }
 if(base==='section'&&more[1]){
  more[1]=more[1].toUpperCase();
  if(more[1]==='0NAT')return 'section/abelian/0ETA';
  if(Object.hasOwn(items,more[1]))more[0]=items[more[1]].group
 }
 if(base==='index'&&Object.hasOwn(groups,more[0]))base='section';
 return [base,...more].join('/');
}
function remember(){
 if(changing||!route||readRoute()!==route)return;
 const opened=$$('.proof:not(.folded)',content).map(el=>el.dataset.token);
 const state={ed:2,tag:route,y:window.scrollY,opened,details:$$('[data-do=toc][aria-expanded=true]',content).map(b=>b.dataset.id)};
 if(view==='map')state.gstate=graphState();
 try{history.replaceState(state,'',location.href)}catch{}
 if(view==='read'&&items[focus]){
  positions[focus]={...state,tag:focus,width:window.innerWidth};
  save('positions-reference',positions)
 }
}
function jump(el,align='start'){
 if(!el)return;
 for(let parent=el;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
 if(el.closest('.proof.folded'))setProof(el.closest('.proof'),true);
 fitMath(el);el.scrollIntoView({block:align,behavior:'instant'})
}
function toggleToc(btn,opened=btn.getAttribute('aria-expanded')!=='true'){
 btn.setAttribute('aria-expanded',opened);
 btn.setAttribute('aria-label',(opened?'Hide':'Show')+' tags in '+groups[btn.dataset.id].title);
 btn.nextElementSibling.hidden=!opened;
}
function routeTarget(name,id,sub){
 if(Object.hasOwn(eqs,name))return $('#eq-'+name,content);
 if(name==='section'&&items[sub])return document.getElementById('entry-'+sub);
 if(name==='references'&&Object.hasOwn(refs,id))return document.getElementById('source-'+id);
 if(id&&Object.hasOwn(items,name))return $$('.proof',content).find(d=>d.dataset.key===id);
}
function render(state=null){
 const pass=++revision;
 changing=true;hideMenu();toggleSettings(false);closeDialog();
 route=readRoute();
 if(location.hash.slice(1)!==route)try{history.replaceState(state,'','#'+route)}catch{}
 const [name,id,sub]=route.split('/');
 const restore=state?.ed===2&&state.tag===route&&typeof state.y==='number';
 if(Object.hasOwn(items,name))showEntry(items[name]);
 else if(Object.hasOwn(eqs,name))showEntry(items[eqs[name].owner],name);
 else if(name==='map'&&(!id||Object.hasOwn(items,id)))showMap(id||home,restore?state.gstate:null,sub,route.split('/at/')[1]);
 else if(name==='index')showIndex(id);
 else if(name==='lengths')showLengths();
 else if(name==='representations')showRepresentations();
 else if(name==='alterations')showAlterations();
 else if(name==='section'&&Object.hasOwn(groups,id))showSection(id,sub);
 else if(name==='references')showRefs(id);
 else showMissing();
 nav();updateSaved();
 if(restore){
  if(view!=='map'||state.gstate?.reader===diagram.chosen)for(const d of $$('.proof',content))setProof(d,state.opened.includes(d.dataset.token));
  for(const b of $$('[data-do=toc]',content))if(state.details?.includes(b.dataset.id))toggleToc(b,true);
  updateSectionToggle();
 }
 const target=routeTarget(name,id,sub);
 content.focus({preventScroll:true});
 const place=()=>{
  if(pass!==revision)return;
  fitMath(content);
  if(restore)window.scrollTo(0,state.y);
  else if(target)jump(target,Object.hasOwn(eqs,name)?'center':'start');
  else window.scrollTo(0,0)
 };
 place();
 requestAnimationFrame(()=>document.fonts.ready.then(()=>{
  if(pass!==revision)return;
  if(restore||target)place();else fitMath(content);
  changing=false;remember()
 }));
}
function go(to,resume=false){
 if(!to)return;
 if(to===route){
  closeDialog();hideMenu();toggleSettings(false);
  if(view==='map'&&to===landing){
   render();return
  }
  const target=routeTarget(...to.split('/'));
  if(target)jump(target);else window.scrollTo(0,0);
  return
 }
 remember();
 const state=resume&&positions[to]?.width===window.innerWidth?positions[to]:null;
 try{history.pushState(state,'','#'+to)}catch(e){if(e.name!=='SecurityError')throw e;location.hash=to;return}
 render(state)
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('popstate',e=>render(e.state));
window.addEventListener('hashchange',()=>{if(route!==readRoute())render(history.state)});
function recordLater(){if(changing)return;clearTimeout(frame);frame=setTimeout(remember,170)}
window.addEventListener('scroll',recordLater,{passive:true});
window.addEventListener('pagehide',remember);
document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open)fitMath(e.target)},true);

// A reference opens at the side of the reading surface. Its stack is local to the drawer.
function openDrawer(html,mode){
 if(finder.open)finder.close();hideMenu();toggleSettings(false);
 drawer.dataset.mode=mode; if($('#toast')?.closest('dialog'))document.body.append($('#toast'));
 if(!drawer.open)drawer.showModal();
 draw(drawer,html);drawer.scrollTop=0;updateSaved();
 $('.drawer-top [data-do="close"]',drawer)?.focus({preventScroll:true});
}
function drawerTop(label,full='',back=false){
 return `<div class="drawer-top">${back?tool('unpeek','back','Previous preview'):''}<div id="drawer-title">${label}</div>${full?`<a href="#${full}" class="open-full" data-full>Open entry ${icon('arrow')}</a>`:''}${tool('close','x','Close panel')}</div>`;
}
function preview(id,fromHistory=false){
 const [t,key]=id.split('/');
 if(!fromHistory){
  if(drawer.open&&drawer.dataset.mode==='notation'){
   const prev=drawer.querySelector('#drawer-title').textContent.slice(-4);
   drawerStack=[{id:'notation/'+prev,scroll:drawer.scrollTop}];
  }else if(drawer.open&&drawer.dataset.mode==='preview'){
   const old=drawerStack.at(-1);
   if(old.id===id){drawer.scrollTop=0;return}
   old.scroll=drawer.scrollTop;old.opened=$$('.proof:not(.folded)',drawer).map(d=>d.dataset.token)
  }else drawerStack=[];
  drawerStack.push({id})
 }
 if(t==='notation'&&items[key]){notation(key);drawer.scrollTop=drawerStack.at(-1).scroll||0;return}
 let out='',routeTo=id;
 if(Object.hasOwn(items,t)){
   const d=items[t];
   out=article(d,true)+constructionLinks(d)+section('Proof inputs',d.uses)+section('Used in',entryUsers(d),'',8);
 }else if(Object.hasOwn(eqs,t)){
   const e=eqs[t],d=items[e.owner];
   out=`<article class="entry" data-tag="${t}"><h2>Equation ${t}. ${escape(e.title)}</h2>
    <div class="prose"><div class="display">${e.formula}</div></div>
    <button class="link-button" data-do="tex" data-id="${t}">Copy LaTeX</button>
    </article>${section('In this '+d.kind.toLowerCase(),[d.tag])}${section('Referenced in',e.used)}`;
 }else if(t==='references'&&Object.hasOwn(refs,key)){
   const b=refs[key];out=`<div class="ref-detail">${refContent(b)}${section('Cited in',b.used)}</div>`
 }else{go(id);return}
 const html=drawerTop(t==='references'?'Source':'Quick reference',routeTo,drawerStack.length>1)+`<div class="drawer-in">${out}</div>`;
 openDrawer(html,'preview');
 const last=drawerStack.at(-1);
 if(fromHistory){
   for (const el of $$('.proof',drawer))setProof(el,last.opened?.includes(el.dataset.token));
   drawer.scrollTop=last.scroll||0
 }else if(key&&items[t]){
   const p=$$('.proof',drawer).find(x=>x.dataset.key===key);if(p)jump(p)
 }
}
function openShelf(mode='saved'){
 shelfMode=mode;
 const tags=mode==='saved'?bookmarks:recent;
 const tabs=`<div class="index-tabs"><button data-do="shelf" data-id="saved" class="${mode==='saved'?'active':''}">Bookmarks</button><button data-do="shelf" data-id="recent" class="${mode==='recent'?'active':''}">Recently read</button></div>`;
 const list=tags.length?indexRows(tags,true)+(mode==='recent'?'<p class=\"recent-info\">Recent entries reopen at the last saved reading position in this browser.</p>':''):`<div class="no-items">${icon('bookmark')}<h2>No bookmarks yet</h2><p>The bookmark beside each tag saves its entry in this browser.</p></div>`;
 openDrawer(drawerTop('Reading list')+`<div class="drawer-in">${tabs}${list}</div>`,'shelf')
}
function closeDialog(){
 if(drawer.open)drawer.close();
 if(finder.open)finder.close()
}
for(const dlg of [drawer,finder])dlg.addEventListener('close',()=>{if($('#toast')?.closest('dialog')===dlg)document.body.append($('#toast'))});
for(const dlg of [drawer,finder])dlg.addEventListener('click',e=>{
 if(e.target!==dlg)return;
 const r=dlg.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()
});
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 .replace(/λ/g,'lambda').replace(/χ/g,'chi').replace(/⊗/g,'otimes').replace(/π/g,'pi').replace(/γ/g,'gamma')
 .replace(/([defj])\s*\^\s*\+/g,'$1+').replace(/[\\(){}\[\]$_^:;,–—.-]/g,' ').replace(/\s+/g,' ').trim();
// The parameter-fiber length λ and the absolute-closure length Λ have distinct tags.
const symbolKey=s=>norm(s.replace(/Λ|Lambda/g,'CapitalLambda'));
const symbolMatch=new Map();
for (const entry of symbols){
 for(const text of [entry.tex,...entry.keywords.split(' ')]){
  const key=symbolKey(text);
  if(!key||(!text.includes('_')&&text!==entry.tex&&!text.includes('+')))continue;
  if(!symbolMatch.has(key))symbolMatch.set(key,new Set());
  symbolMatch.get(key).add(entry.tag)
 }
}
const searchIndex=[
 ...Object.values(items).map(i=>({t:i.tag,tag:i.tag,kind:i.kind,title:i.title,body:i.text,aliases:i.aliases+' '+groups[i.group].title})),
 ...Object.values(eqs).map(e=>({t:e.tag,tag:e.tag,kind:'Equation',title:e.title,body:e.tex,aliases:items[e.owner].title})),
 ...Object.values(refs).map(b=>({t:'references/'+b.key,tag:b.code,kind:'Source',title:b.text.replace(/https:.*$/,'').replace(/\s+/g,' ').trim().replace(/[, .]+$/,'').slice(0,103),body:b.text,aliases:b.key}))
].map(d=>({...d,head:norm(d.title),aux:norm(d.aliases),full:norm(d.body),type:norm(d.kind)}));
function score(d,q,words,symbol){
 const t=d.tag.toLowerCase();
 if(q===t)return 2000;
 if(symbolMatch.get(symbol)?.has(d.t))return 1650;
 if(t.startsWith(q))return 1200;
 let rank=0;
 for(const w of words) {
  if(t===w)rank+=500;
  else if(d.head.includes(w))rank+=60;
  else if(d.type===w)rank+=45;
  else if(d.aux.includes(w))rank+=30;
  else if(d.full.includes(w))rank+=8;
  else return 0
 }
 if(d.head===q)rank+=350;
 if(d.head.includes(q))rank+=170;
 if(d.full.includes(q))rank+=22;
 if(d.kind==='Theorem')rank+=2;
 return rank
}
function updateQuery(){
 const raw=query.value.replace(/^#?(tag\s+)?/i,''),q=norm(raw),words=q.split(' '),symbol=symbolKey(raw);
 let entries,head;
 if(!q){
  let keys=[...new Set([...recent.slice(0,3),'0PSC','CNUM','CARP','0TOP','0VDS','0DCT','0DIA','0EDG','0PUS','0SQP','0NUM','0INT','0BOX','0RPL','0FIN','0LEN','0REL'])];
  entries=keys.map(t=>searchIndex.find(o=>o.t===t));head='Reading history and main entries'
 } else {
  entries=searchIndex.map(o=>[score(o,q,words,symbol),o]).filter(i=>i[0]>0).sort((a,b)=>b[0]-a[0]).map(i=>i[1]);
  head=entries.length+' '+(entries.length===1?'match':'matches');
 }
 results.innerHTML=`<div class="smallcap">${head}</div>`+entries.map((o,i)=>`<a href="#${o.t}" role="option" id="choice-${i}" tabindex="-1" data-i="${i}">${code(o.tag)}<span>${escape(o.title)}</span><em>${o.kind}</em></a>`).join('')+
 (!entries.length?'<p class="empty-search">Try a four-character tag or a word such as “Fontaine”.</p>':'');
 results.scrollTop=0;selectResult(0,false)
}
function selectResult(i,scroll=true){
 const all=$$('[role="option"]',results);
 if(!all.length){query.removeAttribute('aria-activedescendant');return}
 all[selected]?.setAttribute('aria-selected','false');
 selected=(i+all.length)%all.length;const opt=all[selected];opt.setAttribute('aria-selected','true');
 query.setAttribute('aria-activedescendant',opt.id);
 if(scroll)opt.scrollIntoView({block:'nearest'})
}
function search(){
 closeDialog();toggleSettings(false);hideMenu();
 query.value='';updateQuery();finder.showModal();query.focus()
}
results.addEventListener('mousemove',e=>{
 const a=e.target.closest('[role="option"]');if(a)selectResult(+a.dataset.i,false)
});
query.addEventListener('input',updateQuery);
query.addEventListener('keydown',e=>{
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();selectResult(selected+(e.key==='ArrowUp'?-1:1))}
 if(e.key==='Enter'){
  e.preventDefault();const a=$('[aria-selected=true]',results);
  if(a)go(a.getAttribute('href').slice(1))
 }
});
function handleAction(btn){
 const t=btn.dataset.id;
 switch(btn.dataset.do){
  case 'hideMenu':hideMenu();break;
  case 'menu':menu(!document.body.classList.contains('menu'));break;
  case 'search':search();break;
  case 'notation':notation(t);break;
  case 'close':closeDialog();break;
  case 'copy':copyText(permalink(t),'Link copied');break;
  case 'tex':copyText(eqs[t].tex,'LaTeX copied');break;
  case 'save':saveItem(t);break;
  case 'return':history.back();break;
  case 'prefs':toggleSettings();break;
  case 'larger':case 'standard':case 'smaller':
    size=btn.dataset.do==='standard'?1:Math.min(3,Math.max(0,size+(btn.dataset.do==='larger'?1:-1)));save('size',size);prefs();break;
  case 'toggle-proof':{
   const el=btn.closest('.proof');setProof(el,el.classList.contains('folded'));updateSectionToggle();remember();break
  }
  case 'square':{
   const fig=btn.closest('.intersection-square');
   fig.dataset.face=t;
   for(const option of $$('button[data-do="square"]',fig))option.setAttribute('aria-pressed',option===btn?'true':'false');
   break
  }
  case 'section-proofs':{
    const open=!$('.proof:not(.folded)',content);
    for(const el of $$('.proof',content))setProof(el,open);
    updateSectionToggle();remember();break
  }
  case 'cite':citeTag(t);break;
  case 'citation':copyText(bookName+', '+(items[t]?.kind||'Equation')+' '+t+' ('+addressable[t].title+').','Citation copied');break;
  case 'bibtex':copyText(texCite(t),'LaTeX copied');break;
  case 'toc':toggleToc(btn);remember();break;
  case 'proofs':showProof=!showProof;save('proofs',showProof);prefs();for(const d of $$('.proof',content))setProof(d,showProof);updateSectionToggle();remember();break;
  case 'previews':previews=!previews;save('previews',previews);prefs();break;
  case 'theme':theme=t;save('theme',theme);prefs();break;
  case 'shelf':openShelf(t||'saved');break;
  case 'peek':preview(t);break;
  case 'unpeek':drawerStack.pop();preview(drawerStack.at(-1).id,true);break;
  case 'jump':jump(document.getElementById(t));break;
 }
}
document.addEventListener('click',e=>{
 if(!settings.hidden&&!e.target.closest('#settings,#prefs'))toggleSettings(false);
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
 const btn=e.target.closest('[data-do]');if(btn){e.preventDefault();handleAction(btn);return}
 const a=e.target.closest('a[href^="#"]');
 if(!a)return;
 const id=a.getAttribute('href').slice(1);
 if(!id||id==='content')return;
 e.preventDefault();
 const inDrawer=drawer.contains(a)&&['preview','notation'].includes(drawer.dataset.mode);
 const inText=a.closest('.prose,.sources');
 if(!a.hasAttribute('data-full')&&(inDrawer||(previews&&inText))&&id!==route){
   preview(id)
 }else go(id,a.hasAttribute('data-resume')||(drawer.contains(a)&&drawer.dataset.mode==='shelf'&&shelfMode==='recent'))
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  hideMenu();
  if(!settings.hidden){toggleSettings(false);$('#prefs').focus()}
  return
 }
 if(e.isComposing)return;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search();return}
 if(e.target.closest('input,textarea,select,[contenteditable=true]')||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='/'){e.preventDefault();search()}
 if(e.key==='Tab'&&document.body.classList.contains('menu')){
  const focusables=$$('a,button,summary',left).filter(n=>n.getClientRects().length);
  const first=focusables[0],last=focusables.at(-1);
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }
});
mobile.onchange=()=>{left.inert=false;content.inert=false;hideMenu()};

let resizeFrame;
window.addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{fitMath();if(view==='map')resizeGraph()})});
window.addEventListener('beforeprint',()=>{
 for(const el of $$('.proof.folded',content)){el.dataset.print='true';setProof(el,true)}
 fitMath(content);
});
window.addEventListener('afterprint',()=>{$$('[data-print]',content).forEach(d=>{delete d.dataset.print;setProof(d,false)})});
prefs();render(history.state);
})();

