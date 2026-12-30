
// Each vertex is a tag. The graph is assembled from the proof dependencies,
// retaining a single vertex for a result used in several arguments.
const compactNames={
 LPOS:'Positivity',LGAB:'Generic fiber',LAPP:'Approximation',LDEF:'Normal cone',LGEN:'Generic section',
 LALT:'Regular alteration',LLIN:'Normal line',LLFT:'Lift of the section',LDOM:'Cone addition',
 LSYM:'Transversality',LCOV:'Symmetric cover',LEXM:'Tangent curves',
 CSET:'Finite sets',CINV:'Exact invariants',CTRC:'Small trace',CLRG:'Infinite rank',
 CTEN:'Tensor with a line',CFIX:'Fixed vectors',CSEP:'Power basis',CEVA:'Evaluation',CPFD:'Three formulas',
 CPOS:'Positivity',CCLS:'Class on a cover',CACT:'Two actions',CSQR:'Summable errors',
 CRES:'Finite restriction',CFUN:'Fundamental class',CGEO:'Intersection formula',CGLB:'Global sections',
 CACY:'Acyclic twists',CSHE:'Arithmetic sheaf',CSEC:'Sections of twists',CGEN:'Scalar generators',
 CVEC:'Coherent sheaves',CNOR:'Norm polynomial',CCHT:'Chart cohomology',CSPA:'Valuation space',
 CSTG:'Root stages',CIDS:'Scalar ideals',CLIM:'Closed submodules',CDIV:'Division',CRTP:'Power approximation',
 CCAN:'Cancellation',CFIN:'Finite precision',CMUL:'Integral multiples',CKOS:'Twisted Koszul',CPER:'Perfect twists',
 CNUM:'Positivity',CTWO:'Two comparisons',CCMP:'CM intersection',
 CTST:'Testing by descent',CCOV:'Normal cover',CFRE:'Freeness',CARP:'Arithmetic module',
 CLIN:'Continuous line',CROT:'Action of the roots',CEXT:'Finite base change',
 CCOH:'Coherent objects',CSUP:'Euler characteristic',CPRO:'Base change',CXPR:'Independent factors',
 CCRK:'Parameter sequences',CPAI:'Intersection pairing',CDIM:'Module dimension',
 CLEN:'Continuous length',CRED:'Perfectness',CINS:'Closed intersections',CSUM:'Summable products',
 CCOM:'Exact completion',CRNK:'Projectives by rank',CREP:'Representations',CMOD:'Modules',
 CTWR:'Realizing length',CVAL:'Tensor function',CREG:'Regularity',CSUB:'Subdivision',CISO:'Finite precision',
 "0KEX": "From perfect modules",
 "0QEI": "Equivariant sums",
 "0QTO": "Smooth homology",
 "0MIN": "Integrating in any order",
 "0MPO": "Several domains",
 "0MTC": "A perfect test module",
 "0MDI": "Joint support",
 "0MVA": "Vanishing for torsion",
"0PSC": "Positivity by integration",
 "0SQP": "Integration of classes",
 "0PUS": "Transpose of pullback",
 "0PEV": "The pairing",
 "0RKV": "Normalizing the pairing",
 "0INS": "Closed fiber formula",
 "0IRY": "Four ordered lines",
 "0ORI": "Parameter formulas",
 "0OMG": "Class of generic rank",
 "0RKP": "Supported pairing",
 "0RST": "Finite averaging",
 "0NRS": "Normalized restriction",
 "0DVR": "The residue field",
 "0FRP": "Finite stages",
 "0ECK": "Perfect classes",
 "0IMP": "Length by integration",
 "0TOP": "Second comparison",
 "0EDG": "First comparison",
 "0TRA": "Normal reduction",
 "0VDS": "Two maps to V",
 "0FVR": "Homology layers",
 "0VEC": "Ordered classes",
 "0ARC": "Closed cones",
 "0VUP": "Positive maps",
 "0VCL": "Lengths and functionals",
 "0VDV": "Nilpotent thickenings",
 "0XTM": "Exterior products",
 "0ALC": "Classes on a closed fiber",
 "0JAC": "Order separation",
 "0FRY": "The positive ray",
 "0CTY": "Positive functionals",
 "0PAV": "Sum over a finite orbit",
 "0RKM": "Finite matrix comparison",
 "0FRA": "Rank on a finite stage",
 "0QRY": "Real dimensions from ℚ",
 "0URT": "Changing scalars",
 "0SOL": "One closed fiber",
 "0HIL": "Multiplicity rigidity",
 "0CUR": "Curve orders",
 "0PRJ": "Exceptional curves",
 "0SFC": "Surface rigidity",
 "0SCV": "Generic coefficients",
 "0BRT": "A common surface",
 "0UNI": "Unique product length",
 "0ORR": "Symmetry of one factor",
 "0HOM": "The marginal",
 "0SCA": "Substitutions",
 "0LVL": "Descent to constants",
 "0DIS": "Finite symmetry",
 "0MVL": "Lattice of lengths",
 "0AHR": "Averaging a length",
 "0IVL": "Length on ideals",
 "0SMO": "Smooth modules",
 "0EQV": "Forgetting the action",
 "0EQF": "Equivariant intersections",
 "0EQD": "Equivariant layers",
 "0EQA": "Classes with an action",
 "0EQB": "Index bound",
 "0TEQ": "Permutation modules",
 "0TAM": "Character twists",
 "0GVE": "The domain in the field",
 "0FQA": "Field automorphisms",
 '0ACT':'Finite symmetries','0ONE':'Tensor product module','0PTF':'Closed fiber module','0RFI':'Coefficient length','0STG':'Fixed rings',
 '0ANN':'Defining ideal','0LOS':'Higher Tor and product','0RIM':'Images on Tor','0TRP':'Tor lengths','0CUT':'One parameter','0ACN':'Cone acyclicity','0CIF':'Two evaluations',
 '0RIG':'Residue field action','0PRM':'Parameters and degree','0PAD':'Completion at p','0SYM':'Classification','0EVA':'Evaluation',
 '0PBC':'Base change','0HSM':'Multiplicities','0LAM':'Parameter fiber','0JNT':'Joint length','0WIT':'Common closed fiber','0GAL':'Normalization','0JLB':'Closed fiber bound','0IND':'Independence','0TRN':'Koszul class',
 '0GRD':'Closed subschemes','0SQT':'Class of a submodule','0FGM':'Finite modules and K₀','0FTR':'Supported classes','0KCL':'Descent of classes','0CLS':'Intersection class',
 '0PCT':'Perfectoid criterion','0MTR':'Tower evaluation','0FRM':'Regular subrings','0GEL':'Scalar colength','0GSE':'Small discriminants','0GFL':'Interpolation',
 '0SIM':'Tensor of closed fibers','0NRM':'Dividing by degree','0GSP':'Invariant product','0GRC':'Ring coefficients','0GUN':'Uniqueness','0GEX':'Arbitrary lengths','0NUN':'Two extensions',
 '0PME':'Product lengths','0FUB':'Normalized restriction','0PUN':'Product uniqueness',
 '0MOB':'Module objects','0SPN':'Spans at each stage','0DCL':'Colimit of algebras','0GAM':'Initial fixed ring',
 '0SML':'Scalar comparison','0SFM':'Finite subobjects','0TRF':'Greatest extension',
 '0SQZ':'Square-zero extension','0TST':'One test algebra',
 '0ASC':'Associativity','0BCP':'Change of rings','0TEN':'Monoidal structure',
 '0SPC':'Specializing equations','0FLC':'Lengths by equations','0SPZ':'Specializing Tor',
 '0NUM':'Serre positivity', '0INT':'Intersection formula', '0POS':'Serre positivity','0FIN':'Cone formula','0LEN':'Normalized length',
 '0FAB':'Finite categories','0PCN':'Cone of functions','0FUN':'Right exact functors','0MAT':'Hom and tensor','0REX':'Tensor of categories',
 '0OUT':'Product of cones','0EVL':'Diagonal test','0APX':'Associative tests','0ETA':'Length as a map',
 '0DBL':'Doubling modules','0BIM':'Balanced tensors','0XPR':'External products',
 '0BOX':'Joint length over R','0BAL':'Tensoring the points','0FNC':'Convergence','0CNE':'Cone over R',
 '0RPR':'Tensor on the cone','0PNT':'Points over R','0ECN':'Euler characteristic','0SCM':'Finite CM modules',
 '0BCH':'Change of base','0KPR':'Field product','0LYR':'Nilpotent ideal','0REL':'Extending a length',
 '0SWP':'Interchange','0LIN':'Interpolation maps','0MEM':'Bounded quotients',
 '0LNG':'Length','0RNG':'The class of lengths','0BND':'Power torsion','0FLT':'Flat local maps','0CAT':'Rings with length',
 '0DET':'Finite presentations','0CRT':'Tensor criterion','0COL':'Extension to colimits','0CLM':'Directed colimits',
 '0PAR':'Artinian pairing','0APP':'Finite approximation','0EST':'Error estimate','0EXT':'Tensor and Tor bounds',
 '0PRD':'Product of lengths','0TPR':'Power torsion product','0AUT':'Automorphisms','0WGT':'Normalized multiplicity',
 '0SND':'Parameter bounds','0UNQ':'Uniqueness','0INF':'Finite extensions','0FIB':'One closed fiber','0MON':'Powers of ideals',
 '0TWR':'Regular subring','0SCL':'Parameter roots','0ORD':'Order bound','0FIX':'Constant functions',
 '0ITP':'Interpolation','0DEG':'Generic degree','0LOC':'Coset space','0EXI':'Existence of the length',
 '0PFD':'Perfectoidization','0SEP':'Finite separation','0HKM':'Perfectoid base change',
 '0TRC':'Trace pairing','0BAS':'Frobenius and bases','0FLD':'Integral bases','0SUB':'Subdivision of charts',
 '0VLT':'Divisibility','0PWR':'Powers on a chart','0BDY':'Boundary estimate','0DSC':'Small discriminants',
 '0GLU':'Gluing','0ROT':'Extending roots','0OVR':'Overlap','0CMP':'Torsion modules',
 '0KSZ':'Parameter quotients','0ASY':'Asymptotic length','0CMV':'Completed closure','0STR':'Parameter sequences','0CRI':'One fiber criterion',
 '0RES':'Regular closed fiber','0RSD':'Residue field bound','0SCX':'Scalar extension','0DCT':'K-theory descent','0COI':'Coinvariants','0KTH':'Koszul generator','0ORB':'Galois orbits',
 '0DSN':'Connective coefficients','0AVG':'Invariant maps','0GTR':'Sum of conjugates','0EUL':'Euler characteristics','0LFT':'Witt vector lift',
 '0DIA':'Fontaine base change','0DSP':'Support ideal','0NCP':'Finite normal cover','0WVT':'Relative Witt vectors','0RFT':'Relative Fontaine map','0MFT':'Tilt at the closed point','0PDI':'Polynomial diagonal','0NIL':'Koszul factor','0KRG':'Bhatt’s theorem','0ACY':'Tor bound','0CON':'Lower bound','0TOR':'Higher Tor vanishing','0ADC':'Completion and Tor',
 '0SVN':'Serre vanishing','0GEN':'Generic point','0RNK':'Generic rank','0VAN':'Averaging on a cover','0FCL':'Class on one factor','0FST':'First comparison','0SEC':'Second comparison','0RPL':'Joint comparison',
 '0SPL':'Regular case','0LAR':'Value at one','0POL':'Coefficients','0REG':'Regular cover','0EXM':'Fixed intersection'
};
const compactName=t=>compactNames[t]||textTitle(items[t]);
const lengthTag=t=>theoryGroups.includes(items[t].group);
const integrationMap=t=>['0PSC','0PUS','0INS','0RKV','0OMG','0RKP','0RST','0SQP','0TOP','0EDG','0TRA','0VDS','0IRY','0IMP','0ECK','0KEX'].includes(t);
const knownLengthInputs=()=>traceMap(diagram.root,null,true).nodes.filter(t=>integrationMap(diagram.root)?
 t==='0FRY':lengthTag(t)&&rawDeps(t).length);
let diagram;
function graphState(){
 const g=diagram,v=$('#map-window');
 if(!v||!g)return null;
 return {reader:g.chosen,open:[...g.open],chosen:g.chosen,sep:g.sep,mode:g.mode,zoom:g.zoom,auto:g.auto,left:v.scrollLeft,top:v.scrollTop,held:[...g.held]};
}
function rawDeps(t){
 const g=diagram;
 if(t==='0SEP'&&g.sep!=='both'){
  const sets={'char-p':['0FIX'],integral:['0FIX','0DSC','0PWR','0BDY'],perfectoid:['0FIX','0PFD']};
  return sets[g.sep]
 }
 if(t==='0PRD'&&g.mode==='unique')return ['0DET','0SQZ'];
 if(t==='0PRD'&&g.mode==='local')return ['0DET'];
 return items[t].uses
}
// The two columns of the introductory proof on phones preserve the same
// dependencies as the wider diagram. Expanded maps use the common layout.
const phoneRows={
 '0PSC':[['0DCT','0DIA','0EDG','0TOR','0IRY'],['0VDS','0TRA','0TOP','0SQP','0PSC']],
 '0NUM':[['0NCP','0DIA','0JNT','0TOR'],['0FST','0SEC','0NUM']]
};
// Keep the two base changes and the descent test visible on the positivity map
// even when the rest of the second comparison is collapsed.
const comparisonInputs={'0TOP':['0TRA','0DIA'],'0TRA':['0VDS'],'0VDS':['0DCT']};
function narrowProof(root,open){
 return window.innerWidth<776&&open?.size===1&&open.has(root)&&phoneRows[root]&&!phoneRows[root].flat().some(t=>diagram.held.has(t))
}
function traceMap(root,open,includeHeld=false){
 const nodes=new Set(),edges=[];
 function visit(t){
  if(nodes.has(t))return;
  nodes.add(t);
  if(!includeHeld&&diagram.held.has(t))return;
  const inputs=open&&!open.has(t)
   ? (root==='0PSC' ? comparisonInputs[t]||[] : [])
   : rawDeps(t);
  for(const u of inputs){
   edges.push([u,t]);visit(u)
  }
 }
 visit(root);
 // Show the use of one visible input in another on the main maps. Remove
 // redundant shortcuts to the conclusion, retaining only actual proof edges.
 if(open?.has(root)&&(['0NUM','0PSC','0SEC','0TOP'].includes(root)&&window.innerWidth>=776||narrowProof(root,open))){
  const inputs=rawDeps(root),through=new Set();
  for(const tag of inputs){
   if(diagram.held.has(tag))continue;
   for(const u of rawDeps(tag)){
    if(!inputs.includes(u))continue;
    through.add(u);
    if(!open.has(tag))edges.push([u,tag])
   }
  }
  return {nodes:[...nodes],edges:edges.filter(([u,t])=>t!==root||!through.has(u))}
 }
 return {nodes:[...nodes],edges}
}
function defaultOpen(t){
 const set=new Set([t]);
 if(mobile.matches||window.innerHeight<660)return set;
 if(t==='CNUM'){set.add('CTWO');set.add('CCOV')}
 if(t==='LPOS'){set.add('LDOM');set.add('LGAB')}
 if(t==='CPOS')set.add('CCLS');
 if(t==='CGEO')set.add('CFUN');
 if(t==='CFRE')set.add('CSET');
 if(t==='0POS')set.add('0NUM');
 if(t==='0INT')set.add('0TOR');
 if(t==='0TPR')set.add('0PRD');
 if(t==='0TOR')set.add('0ACY');
 if(t==='0SEP'&&diagram.sep==='integral')set.add('0DSC');
 return set
}
function switchVariant(to,gstate){
 remember();
 const st={ed:2,tag:to,y:window.scrollY,details:[],gstate:{...gstate,reader:null}};
 try{history.pushState(st,'','#'+to)}catch{go(to);return}
 render(st)
}
// A location identifies a theorem and optionally a selected input within its
// proof. Opening a link needs no stored state. Back and Forward also restore
// the exact branches, reading position and zoom from the current session.
function mapAddress(g=diagram){
 let path='map/'+g.root;
 if(g.root==='0PRD'&&['unique','local'].includes(g.mode))path+='/'+g.mode;
 if(g.root==='0SEP'&&g.sep!=='both')path+='/'+g.sep;
 if(g.chosen!==g.root)path+='/at/'+g.chosen;
 return path
}
function saveMapAddress(push=false){
 const path=mapAddress();
 if(route!==path){
  try{
   if(push)history.pushState(null,'','#'+path);
   else history.replaceState(null,'','#'+path);
   route=path
  }catch{}
 }
 remember()
}
function revealInput(g,tag){
 if(tag===g.root||!Object.hasOwn(items,tag))return;
 if(traceMap(g.root,g.open).nodes.includes(tag)){g.chosen=tag;return}
 // Prefer a short path. No linear ordering of the sections is used.
 const queue=[g.root],from=new Map([[g.root,null]]);
 for(const t of queue){
  if(t===tag){
   for(let p=from.get(t);p;p=from.get(p))g.open.add(p);
   g.chosen=tag;return
  }
  if(g.held.has(t))continue;
  for(const u of rawDeps(t)){
   if(from.has(u))continue;
   from.set(u,t);queue.push(u)
  }
 }
}
function selectedContent(d,g,held){
 let proofs=d.proofs,body=d.body;
 if(d.tag==='0SEP'&&g.sep!=='both')proofs=proofs.filter(p=>p.id===g.sep);
 if(d.tag==='0PRD'&&['unique','local'].includes(g.mode))proofs=proofs.filter(p=>p.id===g.mode);
 if(held)proofs=[];
 return {...d,proofs,body}
}
function readInGraph(g,d,eligible,held){
 const tag=d.tag,chosen=selectedContent(d,g,held);
 const sectionURL='section/'+d.group+'/'+tag;
 const detail=$('#map-selected');
 const kind=d.kind+' '+tag;
 const heading=kind+'. '+textTitle(d);
 let path=tag;
 if(tag==='0PRD'&&['unique','local'].includes(g.mode))path+='/'+g.mode;
 if(tag==='0SEP'&&g.sep!=='both')path+='/'+g.sep;
 const active=tag+'-'+path+'-'+held;
 const title=escape(heading);
 const assumptions=held?'<p class="given-note">Taken as given. <button class="link-button" data-g="assume" data-tag="'+tag+'">Include proof</button></p>':'';
 // Leave the text in place when the reader opens a neighboring branch.
 if(detail.dataset.shown!==active){
  detail.dataset.shown=active;
  document.title=(tag===g.root?'Proof map · ':g.root+' · ')+tag+' · '+d.title+' — '+bookName;
  detail.innerHTML=`<div class="graph-reading">
    <div class="map-detail-head"><h2 aria-live="polite"><a data-full href="#${path}">${title}</a></h2>
    <div class="map-tools">
     ${symbolsFor(d).length?tool('notation','note','Notation for '+tag,tag):''}
     ${tool('save','bookmark','Bookmark entry',tag)}
    </div></div>
    ${assumptions}
    <div id="map-text"></div>${proofLinks(d.tag)}
    <div class="entry-tools">
     <a data-full href="#${tag}">Open entry</a>
     <a href="#${sectionURL}">View in section</a>
     <button data-do="cite" data-id="${tag}">Cite</button>
     <button data-g="back-map">Back to graph</button>
    </div>
   </div><aside id="map-relations" aria-label="Connections of ${kind}"></aside>`;
  draw($('#map-text'),article(chosen,false,true));
  noteVisit(tag);
  updateSaved()
 }
 const jumpTo=(k,description='')=>{
  const inner=`${code(k)}<span>${escape(textTitle(items[k]))}</span>`;
  const local=g.nodes.includes(k)||eligible.includes(k)&&!held;
  const act=local?`<button class="link-button" data-g="follow" data-tag="${k}" title="Read ${k} here">${inner}</button>`:
    `<a href="#map/${k}" title="Open the proof map of ${k}">${inner}</a>`;
  return `<li>${act}${description?'<p>'+escape(description)+'</p>':''}</li>`
 };
 const edgeList=(name,rows)=>rows.length?`<section class="edge-list"><h3>${name}</h3><ul>${rows.join('')}</ul></section>`:'';
 const usedHere=g.edges.filter(([k])=>k===tag).map(([,u])=>u);
 const outgoing=usedHere.map(k=>jumpTo(k,notes[k][tag]));
 const otherUses=entryUsers(d).filter(k=>!usedHere.includes(k)&&(!g.nodes.includes(k)||d.kind==='Construction'));
 const inputNote=k=>tag==='0PRD'&&g.mode==='local'?'A finite presentation descends to an Artinian subalgebra of the second factor.':notes[tag][k];
 const inputs=held?[]:eligible.map(k=>jumpTo(k,inputNote(k)));
 const sources=d.cites.filter(k=>chosen.body.includes('#references/'+k+'"')||chosen.proofs.some(p=>p.html.includes('#references/'+k+'"')));
 const buttons=[];
 if(alterationGroups.includes(d.group))buttons.push('<a href="#alterations">Alterations</a>');
 if(continuousGroups.includes(d.group))buttons.push('<a href="#representations">Representations</a>');
 if(tag!==g.root)buttons.push(`<a href="#map/${tag}">Focus map</a>`);
 if(tag!==g.root&&eligible.length&&!held)buttons.push(`<button data-g="assume" data-tag="${tag}">Take as given</button>`);
 const group=groups[d.group];
 const side=$('#map-relations');
 side.innerHTML=`<div class="map-section"><a href="#${sectionURL}">${escape(group.title)}</a></div>
  ${buttons.length?'<div class="map-links">'+buttons.join('')+'</div>':''}
  ${constructionLinks(d)}
  ${edgeList('Proof inputs',inputs)}
  ${edgeList('Used here',outgoing)}
  ${['0DIA','0SEC','0DSP','0RFT','0NCP','0TOP','0FST','0VDS','0DCT'].includes(tag)?edgeList('Positivity',['0NUM','0PSC'].filter(k=>!usedHere.includes(k)).map(k=>jumpTo(k))):''}
  ${tag==='0PSC'?edgeList('Definitions and normalization',['0VEC','0OMG','0PEV','0RKV','0PUS','0INS','0ORI'].map(k=>jumpTo(k))):''}
  ${tag==='0PSC'?edgeList('Consequences',['0KEX','0QEI','0MIN','0POS'].map(k=>jumpTo(k))):''}
  ${tag==='0PSC'?edgeList('Other proofs',['CNUM','CPOS','LPOS','0NUM','0INT'].map(k=>jumpTo(k))):''}
  ${tag==='CNUM'?edgeList('Continuous representations',['CLIN','CARP','CFRE','CTST','CPOS','CGEO'].map(k=>jumpTo(k))):''}
  ${tag==='LPOS'?edgeList('Lau and Gabber',['LALT','LDEF','LLIN','LLFT','LEXM'].map(k=>jumpTo(k))):''}
  ${tag==='CPOS'?edgeList('Fundamental class',['CARP','CFUN','CRES','CGEO'].map(k=>jumpTo(k))):''}
  ${tag==='0NUM'?edgeList('Related proofs',['0PSC','0INT','0POS'].map(k=>jumpTo(k))):''}
  ${tag==='0INT'?edgeList('Related formulas',['0NUM','0IND','0SYM','0JLB','0FIN'].map(k=>jumpTo(k))):''}
  ${edgeList(outgoing.length?'Also used in':'Used in',otherUses.map(k=>jumpTo(k)))}
  ${sources.length?`<section class="edge-list"><h3>Sources</h3><div class="sources">${sources.map(sourceLink).join(' ')}</div></section>`:''}
  ${!inputs.length&&!outgoing.length&&!otherUses.length&&d.back.length?section('Referenced in',d.back,'',5):''}`;
 $('#copy-map').dataset.id=mapAddress();
}


const positivityMaps=[['0PSC','Integration'],['CNUM','Continuous representations'],['CPOS','Class on a cover'],['LPOS','Alterations'],['0NUM','Lengths']];
function proofRoutes(t){
 const rail=positivityMaps.map(([root,label])=>'<a href="#map/'+root+'"'+(root===t?' aria-current="page"':'')+'>'+label+'</a>').join('');
 return '<nav class="proof-routes" aria-label="Proofs of positivity">'+rail+'</nav>'
}
function showMap(t,state,variant,at){
 view='map';focus=t;document.body.dataset.view=view;
 const d=items[t];
 document.title='Proof map · '+t+' — '+bookName;
 $('#crumbs').replaceChildren();
 right.innerHTML='';
 const mode=t==='0PRD'&&['local','unique'].includes(variant)?variant:'all';
 const sep=state?.sep||(['integral','perfectoid','char-p'].includes(variant)?variant:(t==='0SEP'?'both':'perfectoid'));
 const g=diagram={root:t,chosen:state?.chosen||t,held:new Set((state?.held||[]).filter(k=>items[k])),mode,sep,zoom:state?.zoom||1,auto:state?.auto||'start'};
 g.open=state?new Set(state.open):defaultOpen(t);
 if(at&&!state){
  if(variant==='at'&&g.sep==='perfectoid'&&!traceMap(t,null,true).nodes.includes(at))g.sep='both';
  revealInput(g,at)
 }
 const opts=(values,which)=>values.map(([value,name])=>`<option value="${value}" ${value===which?'selected':''}>${escape(name)}</option>`).join('');
 const goals=groupKeys.map(id=>`<optgroup label="${escape(groups[id].title)}">${opts(groups[id].items.map(k=>[k,k+'  '+textTitle(items[k])]),t)}</optgroup>`).join('');
 const switches=[];
 if(t==='0PRD')switches.push(`<select id="map-product" aria-label="Parts of the product theorem">${opts([['all','Existence and uniqueness'],['unique','Uniqueness in general'],['local','Uniqueness by descent to a subalgebra']],g.mode)}</select>`);
 const reachable=traceMap(t,null,true).nodes;
 if(reachable.includes('0SEP')&&!reachable.includes('0HKM')){
   switches.push(`<label id="sep-controls">Separation <select id="map-sep" aria-label="Separation argument">${opts([['both','All proofs'],['perfectoid','Perfectoidization'],['integral','Integral elements'],...(t==='0SEP'?[['char-p','Characteristic p']]:[])],g.sep)}</select></label>`)
 }
 content.innerHTML=`<div class="map-heading"><h1>Proof map</h1><select id="map-for" aria-label="Choose a result">${goals}</select>
 ${switches.join('')}</div>
 ${proofRoutes(t)}
 <div class="map-frame">
 <div class="map-toolbar">
 <div class="map-actions"><button data-g="stage" title="Show one more layer of inputs">One level deeper</button><button data-g="all">Expand all</button><button data-g="reset">Reset</button></div>
 ${!lengthTag(t)&&knownLengthInputs().length?integrationMap(t)?'<label class="map-accept" title="Use the closed fiber theorem and normalization as inputs, leaving the comparisons open."><input type="checkbox" id="assume-lengths">Assume dimension and normalization</label>':'<label class="map-accept" title="Leave each general result about lengths visible without its proof. The application to absolute integral closures stays open."><input type="checkbox" id="assume-lengths">Assume length theory</label>':''}
 <div class="map-zoom"><button data-g="out" aria-label="Zoom out">−</button><button data-g="actual" title="Actual size" aria-label="Actual size" id="zoom-readout"></button><button data-g="in" aria-label="Zoom in">+</button><button data-g="fit" title="Fit the diagram">Fit</button></div></div>
 <div id="map-window" tabindex="0" role="region" aria-label="Proof dependencies. Arrows point from a result to its use.">
 <div id="map-surface"><div id="map-canvas"></div></div></div>
 <div class="map-caption"><div id="map-hint"></div><span id="map-count"></span><button class="icon" id="copy-map" data-do="copy" aria-label="Copy link to selected result in this graph" title="Copy link to selected result in this graph">${icon('link')}</button></div></div>
 <div id="accepted"></div><div id="map-selected"></div>`;
 $('#map-for').onchange=e=>go('map/'+e.target.value);
 $('#map-product')?.addEventListener('change',e=>{
   const state=graphState();state.mode=e.target.value;
   switchVariant('map/0PRD'+(state.mode==='all'?'':'/'+state.mode),state);
 });
 $('#map-sep')?.addEventListener('change',e=>{
  g.sep=e.target.value;g.auto='start';
  if(g.root==='0SEP'){
   g.open=defaultOpen(t);
   const updated=graphState();
   g.sep=route.split('/')[2]||'both';
   switchVariant('map/0SEP'+(updated.sep==='both'?'':'/'+updated.sep),updated);
   return
  }
  if(g.open.has('0SEP')&&g.sep==='integral')g.open.add('0DSC');
  drawGraph();saveMapAddress()
 });
 $('#assume-lengths')?.addEventListener('change',event=>{
  const tags=knownLengthInputs();
  for(const k of tags)if(event.target.checked)g.held.add(k);else g.held.delete(k);
  drawGraph();saveMapAddress()
 });
 const v=$('#map-window');
 let drag;
 v.addEventListener('pointerdown',evt=>{
  if(evt.pointerType==='touch'||evt.button||evt.target.closest('button,a')||evt.clientX-v.getBoundingClientRect().left>v.clientWidth||evt.clientY-v.getBoundingClientRect().top>v.clientHeight)return;
  drag={x:evt.clientX+v.scrollLeft,y:evt.clientY+v.scrollTop};v.setPointerCapture(evt.pointerId);v.classList.add('dragging');
 });
 v.addEventListener('pointermove',evt=>{if(drag){v.scrollLeft=drag.x-evt.clientX;v.scrollTop=drag.y-evt.clientY}});
 v.addEventListener('lostpointercapture',()=>{drag=null;v.classList.remove('dragging')});
 v.addEventListener('scroll',recordLater,{passive:true});
 drawGraph(null,state);
 saveMapAddress()
}
function edgePaths(graph,edges){
 // Dagre's dummy vertices are lanes through intervening columns. Stay in
 // each lane until the column ends, then turn in the space between columns.
 const [along,cross,size,span]=['x','y','width','height'];
 const pair=(a,b)=>[a,b].map(n=>Math.round(n*10)/10).join(',');
 const paths=edges.map(([u,v])=>{
  const a=graph.node(u),b=graph.node(v);
  const p=graph.edge({v:u,w:v}).points;
  const stops=[a,...p.filter((_,i)=>i>0&&i<p.length-1&&i%2===0),b];
  return {u,v,a,b,p,stops}
 });
 for(const tag of graph.nodes()){
  const n=graph.node(tag);
  for(const key of ['u','v']){
   const own=paths.filter(item=>item[key]===tag);
   const coord=e=>key==='u'?e.p[1][cross]:e.p.at(-2)[cross];
   const other=e=>key==='u'?e.stops[1][cross]:e.stops.at(-2)[cross];
   own.sort((e,f)=>(coord(e)-coord(f))||(other(e)-other(f)));
   const interval=Math.min(14,(n[span]-14)/Math.max(1,own.length-1));
   own.forEach((e,i)=>{e[key+'Port']=n[cross]+(i-(own.length-1)/2)*interval});
  }
 }
 return paths.map(e=>{
  const {a,b,stops}=e;
  let x=a[along]+a[size]/2, y=e.uPort, out='M'+pair(x,y);
  for(const p of stops.slice(1)){
   const end=p[along]-b[size]/2,height=p===b?e.vPort:p[cross];
   const d=end-x;
   out+=' C'+pair(x+.49*d,y)+' '+pair(end-.49*d,height)+' '+pair(end,height);
   if(p!==b){x=p[along]+b[size]/2;y=height;out+=' L'+pair(x,y)}
  }
  return out
 })
}
function phoneProofLayout(g,graph,edges,width){
 const [left,right]=phoneRows[g.root],w=Math.min(179,Math.max(136,Math.floor((width-57)/2)));
 const h=61,gap=36,step=83;
 const place=(tag,column,row)=>{
   const n=graph.node(tag);
   Object.assign(n,{width:w,height:h,x:8+w/2+column*(w+gap),y:14+h/2+step*row})
 };
 left.forEach((t,i)=>place(t,0,i));
 right.forEach((t,i)=>place(t,1,i+(t===g.root ? (left.length-right.length)/2 : 0)));
 g.w=2*w+gap+16;g.h=28+(left.length-1)*step+h;
 const paths=edges.map(([a,b])=>{
  const from=graph.node(a),to=graph.node(b);
  if(from.x===to.x)return 'M'+from.x+','+(from.y+h/2)+' V'+(to.y-h/2);
  const x=from.x+w/2,end=to.x-w/2;
  const y=from.y+Math.sign(to.y-from.y)*9,dest=to.y+Math.sign(from.y-to.y)*14;
  return 'M'+x+','+y+' C'+(x+gap*.44)+','+y+' '+(end-gap*.44)+','+dest+' '+end+','+dest
 });
 return paths
}
function drawGraph(anchor=null,state=null){
 const g=diagram,v=$('#map-window'),canvas=$('#map-canvas');
 const before=anchor&&$('#vertex-'+anchor)?.getBoundingClientRect();
 const {nodes,edges}=traceMap(g.root,g.open);
 g.nodes=nodes;g.edges=edges;
 if(!nodes.includes(g.chosen))g.chosen=nodes.includes(anchor)?anchor:g.root;
 const graph=new dagre.graphlib.Graph();

 g.wide=window.innerWidth>=776;g.viewport=window.innerWidth;
 const small=g.small=mobile.matches&&window.innerWidth<580;
 const intro=g.intro=g.root==='0PSC'&&g.open.size===1&&g.open.has(g.root)&&g.wide;
 const introWidth=Math.min(174,Math.max(127,Math.floor((v.clientWidth-154)/6)));
 graph.setGraph({rankdir:'LR',marginx:intro?10:small?7:17,marginy:16,ranksep:intro?26:small?31:49,nodesep:small?11:14,edgesep:12,ranker:'network-simplex'}).setDefaultEdgeLabel(()=>({}));
 for(const tag of nodes)graph.setNode(tag,{width:intro?introWidth:small?151:178,height:intro?62:small?64:58});
 for(const [a,b] of edges)graph.setEdge(a,b);
 g.graph=graph;
 let paths;
 g.folded=Boolean(narrowProof(g.root,g.open));
 if(g.folded)paths=phoneProofLayout(g,graph,edges,v.clientWidth);
 else{
 dagre.layout(graph);
 // Long edges can be routed above or below the bounding box of the vertices.
 const points=graph.edges().flatMap(e=>graph.edge(e).points);
 const extraTop=Math.max(0,...points.map(p=>16-p.y));
 const extraBottom=Math.max(0,...points.map(p=>p.y+16-graph.graph().height));
 if(extraTop)for(const pt of new Set([...points,...nodes.map(k=>graph.node(k))]))pt.y+=extraTop;
 g.graph=graph;g.w=Math.ceil(graph.graph().width);g.h=Math.ceil(graph.graph().height+extraTop+extraBottom);
 paths=edgePaths(graph,edges);
 }
 const arrows=edges.map(([a,b],i)=>`<path id="e-${a}-${b}" class="edge" data-start="${a}" data-end="${b}" d="${paths[i]}" marker-end="url(#arrow-tip)"><title>${a} is used in ${b}</title></path>`).join('');
 const vertexes=nodes.map(tag=>{
   const {x,y,width:w,height:h}=graph.node(tag),d=items[tag],inputs=rawDeps(tag);
   const open=g.open.has(tag),held=g.held.has(tag);
   const title=escape(d.kind+' '+tag+'. '+d.title);
   const control=inputs.length?`<button class="expansion" data-g="branch" data-tag="${tag}" aria-expanded="${open&&!held}" title="${held?'Include proof':open?'Hide inputs':'Show inputs'}" aria-label="${held?'Include proof of ':open?'Hide inputs of ':'Show inputs of '}${tag}">${held?'✓':open?'−':'+'}</button>`:'';
   return `<div id="vertex-${tag}" class="vertex${tag===g.root?' goal':''}${held?' given':''}" style="left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px">
    <button class="inspect" title="${title}" aria-label="${title}" data-g="inspect" data-tag="${tag}"><span class="v-code">${tag}</span><span class="v-label">${escape(compactName(tag))}</span></button>${control}</div>`
 }).join('');
 const markers=['arrow-tip','arrow-lit'].map(id=>`<marker id="${id}" markerWidth="7" markerHeight="7" refX="6.6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0L7,3.5L0,7Z"/></marker>`).join('');
 canvas.innerHTML=`<svg class="connectors" width="${g.w}" height="${g.h}" aria-hidden="true"><defs>${markers}</defs>${arrows}</svg>`+vertexes;
 canvas.style.width=g.w+'px';canvas.style.height=g.h+'px';
 const total=traceMap(g.root).nodes.length;
 $('#map-count').textContent=(nodes.length===total?'':nodes.length+' of ')+total+(total===1?' tag':' tags');
 const exhausted=nodes.every(t=>g.open.has(t)||g.held.has(t)||!rawDeps(t).length);
 $('[data-g=all]').disabled=exhausted;$('[data-g=stage]').disabled=exhausted;
 if($('#sep-controls'))$('#sep-controls').hidden=!nodes.includes('0SEP');
 scaleGraph();
 if(state){v.scrollLeft=state.left;v.scrollTop=state.top}
 else if(before&&nodes.includes(anchor)){
   const after=$('#vertex-'+anchor).getBoundingClientRect();
   v.scrollLeft+=after.left-before.left;v.scrollTop+=after.top-before.top;
   if(g.open.has(anchor)&&!g.held.has(anchor)){
    const pt=graph.node(anchor),horiz=(pt.x+pt.width/2+9)*g.zoom-v.clientWidth;
    if((pt.x-pt.width/2-pt.width-58)*g.zoom<v.scrollLeft)v.scrollLeft=Math.max(0,horiz);
    const offset=(pt.y-pt.height/2)*g.zoom-v.scrollTop;
    if(offset<0||offset+pt.height*g.zoom>v.clientHeight)v.scrollTop=pt.y*g.zoom-v.clientHeight/2;
   }
 }else if(g.zoom*g.w>v.clientWidth||g.zoom*g.h>v.clientHeight)locateVertex(g.chosen);
 updateChoice();recordLater();
}
function scaleGraph(){
 const g=diagram,v=$('#map-window'),s=$('#map-surface'),c=$('#map-canvas');
 const max=g.folded?g.h+8:Math.max(325,Math.min(600,window.innerHeight*.54));
 v.style.height=Math.ceil(Math.min(max,Math.max(g.nodes.length===1?105:196,g.h+8)))+'px';
 const fit=Math.min((v.clientWidth-4)/g.w,(v.clientHeight-4)/g.h,1);
 if(g.auto==='fit'){
  g.zoom=fit;
  if(g.small)v.style.height=Math.ceil(Math.max(216,g.h*g.zoom+7))+'px';
 }
 if(g.auto==='overview')g.zoom=Math.max(g.small ? .33 : .26,fit);
 if(g.auto==='start')g.zoom=Math.max(g.root==='0TOP'&&g.open.size===1&&g.wide ? .70 : .78,fit);
 const w=Math.ceil(g.w*g.zoom),h=Math.ceil(g.h*g.zoom);
 s.style.width=w+'px';s.style.height=h+'px';
 c.style.transform='scale('+g.zoom+')';
 c.classList.toggle('overview',g.zoom<.67);
 c.style.setProperty('--label-size',Math.min(41,12.4/g.zoom)+'px');
 c.style.setProperty('--thin-line',Math.min(4.3,1.12/g.zoom)+'px');
 const leaf=g.nodes.length===1&&!rawDeps(g.root).length;
 const exhausted=$('[data-g=all]').disabled;
 const arrow='Input <span aria-hidden="true">⟶</span> result. ';
 $('#map-hint').innerHTML=leaf?'No tagged inputs.':g.zoom<.67?'Select a tag to zoom in.':
  g.nodes.length===1?'Use + to show inputs.':arrow+(exhausted?'Select a result to read it below.':'<span class="wide-instruction">Select a result to read it below. </span>Use + to show inputs.');
 $('#zoom-readout').textContent=Math.round(g.zoom*100)+'%';
 $('[data-g=in]').disabled=g.zoom>=1.999;
 $('[data-g=out]').disabled=g.zoom<=.06001;
 v.classList.toggle('pannable',w>v.clientWidth||h>v.clientHeight);
}
function locateVertex(t){
 const v=$('#map-window'),s=$('#map-surface'),node=diagram.graph.node(t);
 if(!node)return;
 v.scrollLeft=s.offsetLeft+node.x*diagram.zoom-v.clientWidth/2;
 v.scrollTop=s.offsetTop+node.y*diagram.zoom-v.clientHeight/2
}
function zoomGraph(op){
 const g=diagram,v=$('#map-window'),s=$('#map-surface');
 const cx=(v.scrollLeft+v.clientWidth/2-s.offsetLeft)/g.zoom,cy=(v.scrollTop+v.clientHeight/2-s.offsetTop)/g.zoom;
 g.auto=op==='fit'?'fit':'manual';
 g.zoom=op==='actual'?1:Math.max(.06,Math.min(2,g.zoom*(op==='in'?1.22:1/1.22)));
 scaleGraph();
 v.scrollLeft=cx*g.zoom+s.offsetLeft-v.clientWidth/2;
 v.scrollTop=cy*g.zoom+s.offsetTop-v.clientHeight/2;remember()
}
function resizeGraph(){
 if(!diagram||!$('#map-window'))return;
 if((mobile.matches&&window.innerWidth<580)!==diagram.small||(window.innerWidth>=776)!==diagram.wide||(diagram.folded||diagram.intro)&&diagram.viewport!==window.innerWidth)drawGraph();
 else scaleGraph()
}


function updateChoice(){
 const g=diagram,tag=g.chosen,d=items[tag],eligible=rawDeps(tag),h=g.held.has(tag);
 const related=new Set([tag]);
 for(const [u,v] of g.edges){
  const path=$('#e-'+u+'-'+v),on=(u===tag||v===tag);
  path.classList.toggle('lit',on);path.setAttribute('marker-end',on?'url(#arrow-lit)':'url(#arrow-tip)');
  if(on){related.add(u);related.add(v);path.parentElement.append(path)}
 }
 for(const k of g.nodes){
  const a=$('#vertex-'+k);a.classList.toggle('selected',k===tag);a.classList.toggle('near',k!==tag&&related.has(k));
  $('.inspect',a).setAttribute('aria-pressed',tag===k);
 }
 readInGraph(g,d,eligible,h);
 const counted=[...g.held].filter(k=>g.nodes.includes(k));
 if($('#assume-lengths')){
  const theory=knownLengthInputs(),n=theory.filter(k=>g.held.has(k)).length;
  $('#assume-lengths').checked=n>0&&n===theory.length;
  $('#assume-lengths').indeterminate=n>0&&n<theory.length;
 }
 $('#accepted').innerHTML=counted.length?`<h3>Taken as given</h3><div class="map-links">${counted.map(k=>`<button data-g="assume" data-tag="${k}" aria-label="Include proof of ${k}">${k} ×</button>`).join(' ')}</div>`:'';
}
content.addEventListener('click',event=>{
 const btn=event.target.closest('[data-g]');
 if(!btn||view!=='map')return;
 const g=diagram,a=btn.dataset.g,k=btn.dataset.tag;
 if(['out','in','actual','fit'].includes(a)){zoomGraph(a);return}
 const keys=event.detail===0;
 if(a==='back-map'){jump($('#map-window'));$('#map-window').focus({preventScroll:true});return}
 if(a==='inspect'){
  remember();g.chosen=k;
  if(g.zoom<.67){g.auto='manual';g.zoom=1;scaleGraph();locateVertex(k)}
  updateChoice();saveMapAddress(true);return
 }
 if(a==='follow'){
  remember();
  const prior=g.chosen;
  if(!g.nodes.includes(k)){g.open.add(prior);g.held.delete(prior);drawGraph(prior)}
  g.chosen=k;updateChoice();locateVertex(k);$('#vertex-'+k).scrollIntoView({block:'nearest',inline:'nearest'});saveMapAddress(true);
  if(keys)$('#vertex-'+k+' button').focus({preventScroll:true});
  return
 }
 if(a==='branch'){
  if(g.held.delete(k))g.open.add(k);
  else if(g.open.has(k))g.open.delete(k);
  else g.open.add(k);
 }else if(a==='stage'||a==='all'){
  const set=a==='all'?traceMap(g.root).nodes:g.nodes;
  for(const t of set)if(!g.held.has(t))g.open.add(t);
  g.auto=a==='all'?'overview':'start'
 }else if(a==='reset'){
  g.held.clear();g.open=defaultOpen(g.root);g.chosen=g.root;g.auto='start'
 }else if(a==='assume'){
  if(g.held.has(k)){g.held.delete(k);g.open.add(k)}
  else {g.held.add(k)}
 }
 if(g.zoom<.67&&a==='branch')g.auto='start';
 drawGraph((a==='branch'||a==='assume')?k:null);
 if(keys&&a==='branch')$('#vertex-'+k+' .expansion')?.focus({preventScroll:true});
 saveMapAddress()
});

