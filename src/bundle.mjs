import fs from 'node:fs';
import katex from 'katex';
import path from 'node:path';
const input = fs.readFileSync(0,'utf8'), data=JSON.parse(input);
const macros=Object.fromEntries(Object.entries({
 m:'\\mathfrak m',n:'\\mathfrak n',Z:'\\mathbf Z',Q:'\\mathbf Q',R:'\\mathbf R',LL:'\\mathbf L',
 Lot:'\\otimes^{\\mathbf L}',HH:'\\mathrm H',cc:'\\mathcal C',PC:'\\mathcal P_C',
 pp:'\\mathrm{perf}',pfd:'\\mathrm{perfd}',xto:'\\xrightarrow{#1}',norm:'\\lVert #1\\rVert',
 pair:'\\langle #1,#2\\rangle_C',mc:'\\mathfrak m_{#1}',colim:'\\operatorname*{colim}',
 ...Object.fromEntries('Frac Tor Spec Gal Perf edim im id coker Tr'.split(' ').map(x=>[x,'\\operatorname{'+x+'}']))
}).map(([k,v])=>['\\'+k,v]));
let errors=[];
for(const [i,[wide,displayMode,narrow]] of data.math.entries())for(const tex of [wide,narrow].filter(Boolean)){
 try{katex.renderToString(tex,{displayMode:!!displayMode,throwOnError:true,strict:false,macros:{...macros}})} catch(e){errors.push([i,e.message,tex])}
}
if(errors.length){console.error(errors.slice(0,10),errors.length+' error(s).'); process.exit(1)}
console.log('KaTeX check passed.');
if(process.argv.includes('--check'))process.exit(0);
const read=name=>fs.readFileSync(name,'utf8');
const woff=name=>'data:font/woff2;base64,'+fs.readFileSync(name).toString('base64');
const katexDir='node_modules/katex/dist/';
let kcss=read(katexDir+'katex.min.css').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^}]+/g,(_,src)=>'src:url('+woff(katexDir+src)+') format("woff2")');
let fonts='';
for(const [family,id,axes,styles] of [['Reference Sans','open-sans','wght',['normal','italic']]]){
 for (const style of styles) for(const set of ['latin','latin-ext']){
 const url=woff('node_modules/@fontsource-variable/'+id+'/files/'+id+'-'+set+'-'+axes+'-'+style+'.woff2');
 fonts+='@font-face{font-family:'+family+';font-style:'+style+';font-weight:300 800;font-display:swap;src:url('+url+') format("woff2");unicode-range:'+(set==='latin'?'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD':'U+0100-024F,U+0300-036F,U+1E00-1EFF')+'}';
 }}
const copyright=['katex','@fontsource-variable/open-sans','@dagrejs/dagre','@dagrejs/graphlib'].map(x=>x+'\n'+read('node_modules/'+x+'/LICENSE')).join('\n\n');
const safeJSON=s=>s.replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
const assets={KCSS:kcss,FONTS:fonts,CSS:read('reader.css'),KATEX:read(katexDir+'katex.min.js').replace(/<\/script/gi,'<\\/script'),MACROS:safeJSON(JSON.stringify(macros)),GRAPH:read('node_modules/@dagrejs/dagre/dist/dagre.min.js').replace(/<\/script/gi,'<\\/script'),JS:read('reader.js').replace('/* MAP */',()=>read('graph.js')),DATA:safeJSON(input),LICENSES:copyright.replace(/--/g,'- -')};
const out=read('template.html').replace(/@@([A-Z]+)@@/g,(_,k)=>assets[k]);
const dest=process.env.SERRE_OUTPUT||'../docs/index.html';
fs.mkdirSync(path.dirname(dest),{recursive:true});
fs.writeFileSync(dest,out);
console.log('Built',dest,Buffer.byteLength(out),'bytes');
