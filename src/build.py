"""Compile the tag sources to an offline site. Requires Python 3.10+ and Node."""
from pathlib import Path
import html, json, re, os, sys, subprocess
os.chdir(Path(__file__).resolve().parent)
from narrow import compact
from notation import entries as glossary
from routes import notes
esc=html.escape
groups,items,eqs={}, {}, {}
for line in Path('equations.tsv').read_text().splitlines():
    t,name=line.split('\t')
    assert t not in eqs and re.fullmatch('[0-9A-Z]{4}',t)
    eqs[t]=dict(tag=t,title=name)
for slug in Path('sections.txt').read_text().split():
    src=Path(f'sections/{slug}.tex').read_text()
    a=re.fullmatch(r'\\section\{([-a-z]+)\}\{([^}]*)\}\s*([\s\S]+)',src)
    assert a and slug==a[1] and slug not in groups,slug
    groups[slug]=dict(title=a[2],items=[])
    chunks=a[3].split(r'\endentry')
    assert not chunks.pop().strip(),'missing endentry'
    for chunk in chunks:
        match=re.fullmatch(r'\s*\\entry\{([A-Z0-9]{4})\}\{(\w+)\}\{([^}]+)\}\s+([\s\S]+?)\s*',chunk)
        assert match,chunk[:180]
        code,kind,title,rest=match.groups()
        assert code not in items and code not in eqs, code
        node=dict(tag=code,title=title,kind=kind,group=slug,uses=[],see=[],eqs=[],aliases='',proofs=[])
        groups[slug]['items'].append(code)
        items[code]=node
        while h:=re.match(r'\\(uses|related|keywords)\{([^\n]+)\}\n+',rest):
            field=dict(related='see',uses='uses',keywords='aliases')[h[1]]
            node[field]=h[2] if field=='aliases' else h[2].split()
            rest=rest[h.end():]
        for tag in re.findall(r'\\label\{([^}]+)\}',rest):
            assert 'owner' not in eqs[tag]
            eqs[tag]['owner']=code
            node['eqs'].append(tag)
        data=re.split(r'\\proof\{([a-z-]+)\}\{([^}]+)\}\n',rest)
        node['statement']=data[0].strip()
        assert node['statement'] and node['statement'].startswith(('Let ','For ','Suppose ','An ','If ','Fix ','Assume ','Choose ','In ','Write ','Over ','Given ','Consider ','Take ','The ','Put ','Define ','On ','Use ','Set ','With ','Every ','A ')), (code,node['statement'][:70])
        for n in range(1,len(data),3):
            key,label,proof=[e.strip() for e in data[n:n+3]]
            assert key not in [s['id'] for s in node['proofs']] and proof,code
            node['proofs'].append(dict(id=key,title=label,source=proof))
        if kind in ('Theorem','Corollary','Proposition','Lemma'):
            assert node['proofs'] or code in ('0KRG','0CMV','0DSN','0SVN'),code
for t,row in eqs.items(): assert 'owner' in row,t
# Existing bookmarks may use aliases from an earlier version.
redirects=re.search(r'const redirect=\{(.*?)\}',Path('reader.js').read_text())[1]
reserved=set(re.findall(r"'([0-9A-Z]{4})':",redirects))
assert not reserved.intersection(items.keys()|eqs.keys()), ('reserved shortcut',reserved.intersection(items.keys()|eqs.keys()))
validated=set()
def verify(t,path=()):
    assert t not in path,path
    if t in validated:return
    d=items[t]
    for f in ['uses','see']:
        assert len(d[f])==len(set(d[f])) and t not in d[f],(t,f)
        assert set(d[f])<=items.keys(),(t,set(d[f])-items.keys())
    d['see']=[k for k in d['see'] if k not in d['uses']]
    for k in d['uses']:verify(k,path+(t,))
    validated.add(t)
for t in items:verify(t)
ref_tags={t:t for t in [*items,*eqs]}
s=Path('bibliography.tex').read_text()

bib0=re.findall(r'\\bibitem\[([^\]]*)\]\{([^}]+)\}\s*(.*?)(?=\\bibitem|\\end\{thebibliography\})',s,re.S)
refs={key:dict(code=code,key=key,body=txt.strip(),used=[]) for code,key,txt in bib0}
# Hexagon references are cited by the title printed on the paper.
for ref in refs.values():
    if 'https://hexagonmath.org/' in ref['body']:
        ref['title']=' '.join(re.search(r'\\emph\{([^{}]+)\}',ref['body'])[1].split())
symbols={}
ref_used=[]
bib_used=[]
maths=[]
def math(t,display=False):
    t=t.strip()
    key=(t,int(display))
    if key not in symbols:
        symbols[key]=len(maths)
        maths.append([*key,compact(t) if display else None])
    k=symbols[key]
    return f'<span class="{"blockmath" if display else "math"}" data-m="{k}"></span>'
def reference(label):
    tag=ref_tags[label]
    if tag not in ref_used:ref_used.append(tag)
    return f'<a class="xref" href="#{tag}" title="{esc((eqs if tag in eqs else items)[tag]["title"])}">{tag}</a>'
def formattext(text):
    return esc(text.replace('---','—').replace('--','–').replace(r"\'e",'é').replace(r"\'E",'É').replace("'",'’').replace(r'\S','§').replace('~','\u00a0'),quote=False)
def cite(loc,names):
    tags=[t.strip() for t in names.split(',')]
    answer=[]
    for key in tags:
        if key not in bib_used:bib_used.append(key)
        ref=refs[key]
        suffix=', '+formattext(loc) if loc else ''
        label=(f'<em>{formattext(ref["title"])}</em>{suffix}' if 'title' in ref
               else f'[{ref["code"]}{suffix}]')
        answer.append(f'<a class="cit" href="#references/{key}">{label}</a>')
    return ' '.join(answer)
def inline(t):
    t=' '.join(t.split())
    token=re.compile(r'\\\((.*?)\\\)|\$(.*?)\$|\\(?:eqref|ref)\*?\{(.*?)\}|\\cite(?:\[([^\]]+)\])?\{([^}]+)\}|\\(emph|textup|textbf)\{([^{}]+)\}|\\goto\{([^{}]+)\}\{([^{}]+)\}',re.S)
    answer=[]
    j=0
    for m in token.finditer(t):
        answer.append(formattext(t[j:m.start()]))
        if m[1] is not None or m[2] is not None:
            answer.append(math(m[1] if m[1] is not None else m[2]))
        elif m[3]:answer.append(reference(m[3]))
        elif m[5]:answer.append(cite(m[4],m[5]))
        elif m[6]:
            el=dict(emph='em',textup='span',textbf='strong')[m[6]]
            answer.append(f'<{el}>{inline(m[7])}</{el}>')
        else:answer.append(f'<a href="#{m[8]}">{formattext(m[9])}</a>')
        j=m.end()
    answer.append(formattext(t[j:]))
    output=''.join(answer)
    # Keep a short formula with its trailing punctuation. Long formulas
    # can break between KaTeX atoms on narrow screens.
    def join(match):
        if len(maths[int(match[1])][0])>32:
            return match[0]
        return '<span class="formula-stop">'+match[0]+'</span>'
    output=re.sub(r'<span class="math" data-m="([0-9]+)"></span>[,.:;!?]+',join,output)
    if re.search(r'\\[A-Za-z]|\\[()\[\]]|\$|[{}]',output):raise ValueError('Unprocessed inline TeX in '+output)
    return output

def clean(txt):return txt.strip()

def integration_square(tex):
    """Render the diagram in 0PSC with the alternating sum at each vertex."""
    nodes=re.findall(r'V\(([^()]+)\)',tex)
    if nodes!=[r'D^+\Lot_R E^+',r'D^+\Lot_R E',r'D\Lot_R E^+',r'D\Lot_R E']:
        raise ValueError('Check the positions of the four intersections in 0PSC')
    values=[r'[D^+\otimes_R E^+]',r'\operatorname{cl}(D^+\Lot_R E)',r'\operatorname{cl}(D\Lot_R E^+)',r'\chi_R(D,E)[k]']
    def corner(i):
        return ('<div class="square-corner"><span class="for-spaces">'+math('V('+nodes[i]+')')+
                '</span><span class="for-classes">'+math(values[i])+'</span></div>')
    def arrow(factor,tag):
        if tag not in ref_used:ref_used.append(tag)
        left='both absolute integral closures' if tag=='0TOP' else 'one absolute integral closure'
        title='Integrate in '+factor+' starting with '+left+'. '+items[tag]['title']+' ('+tag+')'
        symbol=r'\xrightarrow{\ \int_E\ }' if factor=='E' else r'\int_D\!\downarrow'
        return (f'<a class="square-edge along-{factor}" href="#{tag}" title="{esc(title)}" aria-label="{esc(title)}">'
                +math(symbol)+f'<span class="edge-tag">{tag}</span></a>')
    return ('''<figure class="intersection-square" data-face="spaces" aria-label="Integration in either order">
      <div class="faces" role="group" aria-label="Labels of the square">
       <button data-do="square" data-id="spaces" aria-pressed="true">Ordered spaces</button>
       <button data-do="square" data-id="classes" aria-pressed="false">Alternating sums</button>
      </div><div class="square-body">'''
       +corner(0)+arrow('E','0TOP')+corner(1)+arrow('D','0TOP')+'<span></span>'
       +arrow('D','0EDG')+corner(2)+arrow('E','0EDG')+corner(3)+'</div></figure>')

def body(txt):
    txt=clean(txt)
    if not txt:return ''
    blocks=re.compile(r'\\begin\{equation\}\\label\{([^}]+)\}(.*?)\\end\{equation\}|\\\[(.*?)\\\]|\\para\{([^{}]+)\}|\\begin\{enumerate\}(.*?)\\end\{enumerate\}|\n\s*\n',re.S)
    out=[]
    def para(t):
        if not t.strip():return ''
        return '<p>'+inline(t)+'</p>'
    pos=0
    for m in blocks.finditer(txt):
        out.append(para(txt[pos:m.start()]))
        if m[1]:
            eq=eqs[ref_tags[m[1]]]
            eq['formula']=math(m[2],True)
            eq['tex']=m[2].strip()
            tag=eq['tag']
            out.append('<div class="display numbered" id="eq-'+tag+'">'+eq['formula']+f'<a class="eqtag" href="#{tag}" title="Permalink to {esc(eq["title"])}">{tag}</a></div>')
        elif m[3]:
            if r'V(D^+\Lot_R E^+)' in m[3] and r'\begin{array}{ccc}' in m[3]:
                out.append(integration_square(m[3]))
            else:out.append('<div class="display">'+math(m[3],True)+'</div>')
        elif m[4]:out.append('<h3>'+inline(m[4])+'</h3>')
        elif m[5]:
            out.append('<ol class="claims">')
            for n,x in enumerate(m[5].split(r'\item')[1:]):
                out.append('<li data-clause="'+('i'*(n+1))+'">'+body(x)+'</li>')
            out.append('</ol>')
        pos=m.end()
    out.append(para(txt[pos:]))
    return ''.join(out)
def bib_markup(txt):
    txt=' '.join(txt.split())
    def external(url,title):
        assert re.match(r'https://',url)
        return f'<a class="external" target="_blank" rel="noopener noreferrer" href="{esc(url)}">{inline(title)}</a>'
    pat=re.compile(r'\\(arxiv|href|doi)\{([^{}]+)\}(?:\{((?:\\emph\{[^{}]*\}|[^{}])+)\})?')
    chunks=[];start=0
    for mat in pat.finditer(txt):
        head=txt[start:mat.start()]
        chunks.append((' ' if head.startswith(' ') else '')+inline(head)+(' ' if head.endswith(' ') else ''))
        x=mat[2]
        if mat[1]=='arxiv':chunks.append(external('https://arxiv.org/abs/'+x,'arXiv:'+x))
        else:chunks.append(external(('https://doi.org/' if mat[1]=='doi' else '')+x,mat[3]))
        start=mat.end()
    chunks.append(inline(txt[start:]))
    return ''.join(chunks)
def searchable(txt):
    t=clean(txt)
    t=re.sub(r'\\(?:eqref|ref)\*?\{([^}]+)\}',lambda m:ref_tags[m[1]],t)
    t=re.sub(r'\\cite(?:\[[^\]]*\])?\{([^}]+)\}',lambda m:' '.join(refs[x].get('title',refs[x]['code']) for x in m[1].split(',')),t)
    return re.sub(r'\s+',' ',t).strip()

for k,b in refs.items():
    b['text']=formattext(re.sub(r'\\[a-zA-Z]+|[{}]',' ',b['body']))
    b['body']=bib_markup(b['body'])

for tag,d in items.items():
    ref_used=[];bib_used=[]
    source=[searchable(d['statement'])]
    d['body']=body(d.pop('statement'))
    for proof in d['proofs']:
        txt=proof.pop('source')
        source.append(searchable(txt))
        proof['html']=body(txt)
    d['refs']=ref_used
    d['cites']=bib_used
    d['text']=' '.join(source)
    assert not re.search(r'(?i)(the length of the intersection|the normalization is fixed by|the rest of this section|the preceding lemma|in this paper|theorem [ABC]\b|section [0-9]|as above)',d['text']),tag
    for k in bib_used:refs[k]['used'].append(tag)
for tag,d in items.items():
    d['used']=[name for name,node in items.items() if tag in node['uses']]
    d['back']=[other for other,node in items.items() if other!=tag and any(x==tag or (x in eqs and eqs[x]['owner']==tag) for x in node['refs'])]
for code,d in eqs.items():
    assert d['formula'] and d['tex'],code
    d['used']=[other for other,n in items.items() if code in n['refs']]
# A glossary link belongs to the symbol table alone.
ref_used=[];bib_used=[]
for term in glossary:
    assert term['tag'] in items and all(w in groups or w in items for w in term['where']),term
    term['symbol']=math(term['tex'])
    term['gloss']=inline(term['text'])
for t,edges in notes.items():
    assert set(edges)==set(items[t]['uses']), (t,set(edges)-set(items[t]['uses']))
assert set(notes)=={t for t,d in items.items() if d['uses']}
for t,d in items.items():
    for k in d['refs']:
        u=eqs[k]['owner'] if k in eqs else k
        assert u in items,(t,k)
    for kind,k in re.findall(r'(Lemma|Remark|Theorem|Corollary|Proposition|Construction|Definition|Example|Notation)s?[~\s]+([0CL][0-9A-Z]{3})\b',d['text']):
        assert items[k]['kind']==kind,(t,kind,k)
used=sum(len(d['uses']) for d in items.values())
data=dict(groups=groups,items=items,eqs=eqs,refs=refs,math=maths,symbols=glossary,notes=notes)
print(len(groups),'sections,',len(items),'entries,',len(eqs),'equations,',sum(len(d['proofs']) for d in items.values()),'proofs,',len(refs),'sources,',len(maths),'formulas,',used,'dependencies',flush=True)
payload=json.dumps(data,ensure_ascii=False,separators=(',',':'))
if '--json' in sys.argv:Path('data.json').write_text(payload)
if not '--check' in sys.argv:
    table=['tag\tkind\ttitle\tparent']
    for k,v in items.items():
        table.append('\t'.join([k,v['kind'],v['title'],'']))
        for lab in v['eqs']:
            table.append('\t'.join([lab,'Equation',eqs[lab]['title'],k]))
    Path('tags.tsv').write_text('\n'.join(table)+'\n')
subprocess.run(['node','bundle.mjs',*sys.argv[1:]],input=payload,text=True,check=True)

