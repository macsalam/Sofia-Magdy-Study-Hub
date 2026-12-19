import re,json,glob,os
T='/home/claude/eng/txt/'
def load(f): return open(T+f).read().split('\n')
JUNK=re.compile(r'(©\s*Cambridge|^\s*\d{1,2}\s*$|Turn over|BLANK PAGE|0861/0\d/|0861/INSERT|Permission to reproduce|reasonable effort|To avoid the issue|Assessment International Education|Local Examinations Syndicate|at www\.cambridge|publisher will be pleased|^\s*PUBLISHED\s*$|Checkpoint Lower Secondary – Mark Scheme|Page \d+ of \d+)')
def insert(f):
    L=load(f);i=next((k for k,l in enumerate(L) if 'Text for Section A' in l),None)
    if i is None: i=next(k for k,l in enumerate(L) if re.match(r'^\s*2\s*$',l))
    rows=[]
    for l in L[i+1:]:
        if JUNK.search(l) or not l.strip(): continue
        m=re.match(r'^(.*\S)\s{3,}(\d{1,3})\s*$',l)
        if m and int(m.group(2))%5==0: rows.append([m.group(1).strip(),int(m.group(2))])
        else: rows.append([l.strip(),None])
    # anchor numbering
    rows=[r for r in rows if r[0]]
    if not any(r[1] for r in rows) or any('Content removed' in r[0] for r in rows) and len(rows)<8: return [],0
    anchors=[k for k,r in enumerate(rows) if r[1]]
    out=[];bad=0
    for k,(t,n) in enumerate(rows):
        prev=[j for j in anchors if j<=k]; nxt=[j for j in anchors if j>k]
        if prev: est=rows[prev[-1]][1]+(k-prev[-1])
        else: est=rows[nxt[0]][1]-(nxt[0]-k)
        out.append([est,t,n or 0])
    return out,bad
def qpaper(f):
    L=load(f)
    a=next(k for k,l in enumerate(L) if 'Section A: Reading' in l)
    b=next(k for k,l in enumerate(L) if 'Section B: Writing' in l)
    def clean(seg):
        return [l for l in seg if not JUNK.search(l) and 'Spend 35 minutes' not in l and 'Section A: Reading' not in l and 'Section B: Writing' not in l]
    intro=None;qs=[];cur=None
    for l in clean(L[a:b]):
        if 'Read the text in the insert' in l: intro=l.strip();continue
        m=re.match(r'^\s{0,6}(\d{1,2})\s{1,6}(\S.*)$',l)
        if m and int(m.group(1))==(len(qs)+1):
            cur={'n':int(m.group(1)),'lines':[m.group(2)]};qs.append(cur);continue
        if cur is not None: cur['lines'].append(l)
        elif intro and l.strip(): intro+=' '+l.strip()
    out=[]
    for q in qs:
        parts=[];p={'id':str(q['n']),'lines':[]};head=[]
        for l in q['lines']:
            m=re.match(r'^\s*\(([a-z])\)\s+(.*)$',l)
            if m:
                if p['lines'] and p['id']==str(q['n']): head=p['lines']
                elif p['lines']: parts.append(p)
                p={'id':f"{q['n']}({m.group(1)})",'lines':[m.group(2)]};continue
            p['lines'].append(l)
        parts.append(p)
        for p in parts:
            mk=0;txt=[]
            for l in p['lines']:
                mm=re.search(r'\[(\d+)\]\s*$',l)
                if mm: mk+=int(mm.group(1)); l=l[:mm.start()]
                txt.append(l.rstrip())
            # tidy: keep line structure, dedent
            t=[x.strip() for x in txt]
            while t and not t[-1]: t.pop()
            body='\n'.join(re.sub(r'\n{2,}','\n','\n'.join(t)).split('\n'))
            out.append({'id':p['id'],'head':'\n'.join(x.strip() for x in head if x.strip()) if p['id']!=str(q['n']) else '','q':body.strip(),'m':mk})
    # writing
    W=[l for l in clean(L[b:]) if l.strip()]
    wt='\n'.join(x.strip() for x in W)
    wt=re.split(r'Use the space in the box below to plan',wt)[0].strip()
    wt=re.sub(r'^\d{1,2}\s+','',wt)
    return intro,out,wt
def mscheme(f):
    L=load(f);s=next(k for k,l in enumerate(L) if re.match(r'^\s*Question\s+Answer\s+Marks',l))
    e=next((k for k,l in enumerate(L) if k>s and 'Section B' in l and 'Writing' in l),len(L))
    ans={};cur=None
    for l in L[s:e]:
        if JUNK.search(l) or re.match(r'^\s*Question\s+Answer\s+Marks',l) or 'Section A' in l: continue
        m=re.match(r'^\s{0,5}(\d{1,2}(?:\s?\([a-z]\))?(?:\([ivx]+\))?)\s{2,}(\S.*)$',l)
        if m:
            cur=m.group(1).replace(' ','');ans[cur]=[m.group(2)];continue
        if cur: ans[cur].append(l)
    out={}
    for k,v in ans.items():
        txt='\n'.join(v)
        txt=re.sub(r'\s{3,}(\d+)\s*$','',txt,flags=re.M)  # marks column
        lines=[re.sub(r'\s{3,}',' | ',x.strip()) for x in txt.split('\n') if x.strip()]
        raw=[x.rstrip() for x in txt.split('\n') if x.strip()]
        ind=min((len(x)-len(x.lstrip()) for x in raw[1:]),default=0)
        raw=[raw[0].strip()]+[x[ind:] for x in raw[1:]]
        out[k]='\n'.join(lines);out[k+'#raw']='\n'.join(raw)
    return out
papers=[];issues=[]
for qp in sorted(glob.glob(T+'*Question-Paper-*.txt')):
    f=os.path.basename(qp);m=re.match(r'0861-English-(\w+)-(\d{4})-Checkpoint-Question-Paper-(\d)\.txt',f);mon,yr,p=m.groups()
    ins,bad=insert(f.replace('Question-Paper','Insert'));intro,qs,wt=qpaper(f);ms=mscheme(f.replace('Question-Paper','Mark-Scheme'))
    for q in qs:
        a=ms.get(q['id']) or ms.get(q['id'].replace('(',' ('))
        if a is None: issues.append(f'{mon}{yr}P{p} no ms for {q["id"]}')
        q['a']=a or '';q['ar']=ms.get(q['id']+'#raw','')
    extra=[k for k in ms if not k.endswith('#raw') and k not in [q['id'] for q in qs]]
    if extra: issues.append(f'{mon}{yr}P{p} ms extra {extra}')
    tot=sum(q['m'] for q in qs)
    if tot!=25: issues.append(f'{mon}{yr}P{p} reading marks {tot}')
    if bad: issues.append(f'{mon}{yr}P{p} insert numbering mismatches {bad}')
    papers.append({'id':f'{yr}{mon[:3]}{p}','label':f'{mon} {yr}','yr':int(yr),'mon':mon,'p':int(p),'intro':intro,'title':ins[0][1] if ins else '','ins':ins,'qs':qs,'w':wt})
json.dump(papers,open('/home/claude/eng/papers.json','w'),ensure_ascii=False,indent=0)
print('\n'.join(issues));print(len(papers),'papers')
