"""Builds data/radicals.json from data/radicals.txt: for each of the 214 radicals its forms, how many of the reader's 3,000 most frequent
characters stand under it, where it stands in them, and examples of each form.
Needs, given as arguments: a folder with Unihan_RadicalStrokeCounts.txt(.bz2) and Unihan_Readings.txt(.bz2) (Debian package unicode-data) and
dictionary.txt of skishore/makemeahanzi; the reader is checked out next to this repository.
   python3 src/radicals.py UNIHAN_FOLDER dictionary.txt"""
import sys,json,re,bz2,os,collections
HERE=os.path.dirname(os.path.abspath(__file__));uni,mm=sys.argv[1:3];J=lambda p:json.load(open(p,encoding='utf8'))
def un(name,key):
    p=os.path.join(uni,name);t=(bz2.open(p+'.bz2','rt',encoding='utf8') if os.path.exists(p+'.bz2') else open(p,encoding='utf8')).read()
    return {chr(int(l.split('\t')[0][2:],16)):l.split('\t')[2] for l in t.split('\n') if f'\t{key}\t' in l}
RS=un('Unihan_RadicalStrokeCounts.txt','kRSUnicode') if True else {}
if not RS: RS=un('Unihan_IRGSources.txt','kRSUnicode')
MA=un('Unihan_Readings.txt','kMandarin')
D={d['character']:d for d in map(json.loads,open(mm,encoding='utf8'))}
FREQ=[x[0] for x in J(os.path.join(HERE,'../../mandarin-reader/src/data/chars.json'))]
IDC='⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻'
def tree(s):
    def go(i):
        c=s[i]
        if c in IDC:
            n=3 if c in '⿲⿳' else 2;i+=1;L=[]
            for _ in range(n): t,i=go(i);L.append(t)
            return (c,L),i
        return c,i+1
    try: return go(0)[0]
    except IndexError: return s[0]
def holds(t,f,deep=4):
    if isinstance(t,tuple): return any(holds(x,f,deep) for x in t[1])
    if t==f: return True
    return deep>0 and t in D and D[t]['decomposition'][0] in IDC and holds(tree(D[t]['decomposition']),f,deep-1)
PL={'⿰':'lr','⿱':'tb','⿲':'lmr','⿳':'tmb'}
def place(c,f,deep=3):
    t=tree(D[c]['decomposition'])
    if not isinstance(t,tuple): return ''
    for i,x in enumerate(t[1]):
        if holds(x,f):
            if t[0] in PL: return PL[t[0]][i]
            return 'o' if i==0 and t[0]!='⿻' else 'm'
    return ''
LIKE={'⺼':'月','⺶':'羊','⺷':'羊','訁':'讠','⻗':'雨','⻌':'辶','西':'覀'}
out=[];lost=[]
for l in open(os.path.join(HERE,'data/radicals.txt'),encoding='utf8'):
    if l[0]=='#' or not l.strip(): continue
    n,m,trad,fs,py,en,name,note,guess=l.rstrip('\n').split('|');n=int(n)
    forms=[(x.split(':')+[''])[:2] for x in fs.split()];cand=[f for f,_ in forms]+[m]+([trad] if trad else [])
    mine=[c for c in FREQ if re.match(rf"{n}'*\.",RS.get(c,'0.').split()[0])]
    by=collections.OrderedDict();pos=collections.Counter()
    for c in mine:
        if c=='才': continue   # filed under the hand, but no hand to be seen
        if c==m: continue
        if c not in D: continue
        r=D[c]['radical'];t=tree(D[c]['decomposition'])
        f=next((x for x in cand if x==r),None) or next((x for x in cand if holds(t,x)),None)
        if n==96 and f=='王' and place(c,f)!='l': f='王'
        if not f: lost.append((n,m,c,r,D[c]['decomposition']));continue
        p=place(c,f);pos[p]+=1;e=D[c].get('etymology',{})
        by.setdefault(f,[]).append([c,p,1 if e.get('semantic') in cand or e.get('semantic')==LIKE.get(f) else 0])
    out.append(dict(n=n,m=m,trad=trad,forms=forms,py=py,en=en,name=name,note=note,count=len(mine),pos=pos,by=by,all=''.join(mine),guess=guess))
GL={x[0]:(x[1],re.split(r'[;,]',x[2])[0].strip()) for x in J(os.path.join(HERE,'../../mandarin-reader/src/data/chars.json'))}
PN={'l':'left','r':'right','t':'top','b':'bottom','o':'around','m':'middle','':''}
for x in out:
    # characters that hold the part without standing under it: for the rare ones, so that there is something to see
    own=set(c for L in x['by'].values() for c,_,_ in L)
    if len(own)<4:
        fs=[x['m']]+[f for f,_ in x['forms']]+([x['trad']] if x['trad'] else [])
        for f in fs:
            for deep in (0,1):
              for c in FREQ:
                if len(own)>11: break
                if c!=x['m'] and c not in own and c in D and holds(tree(D[c]['decomposition']),f,deep): x['by'].setdefault(f,[]).append([c,'',0]);own.add(c)
    for a,b in LIKE.items():
        if a in x['by']: x['by'][b]=x['by'].get(b,[])+x['by'].pop(a) if b!='羊' or b in x['by'] else x['by'].pop(a)
    if x['n']==157: x['by']['𧾷']=[c for c in x['by']['足'] if c[1]=='l'];x['by']['足']=[c for c in x['by']['足'] if c[1]!='l']
    x['by']={k:v for k,v in x['by'].items() if v}
STROKE=[1,2,3,4,5,6,8]   # hardly any meaning: only after the useful ones
order=sorted(out,key=lambda x:(-(x['count']/6 if x['n'] in STROKE else x['count']),x['n']))
TR='糹訁釒飠襾靑'
def split(c,p):
    """Where the part ends, in percent of the character box: the emptiest column (row) of the printed character near the usual place."""
    if p not in 'lrtb' or not p: return 0
    im=Image.new('L',(100,100),0);ImageDraw.Draw(im).text((0,-22),c,font=FONT,fill=255);px=im.load()
    ink=[sum(px[(i,j) if p in 'lr' else (j,i)] for j in range(100)) for i in range(100)]
    lo,hi=(26,56) if p=='l' else (44,74) if p=='r' else (24,60) if p=='t' else (44,76);mid=(lo+hi)/2
    return min(range(lo,hi),key=lambda i:ink[i]+abs(i-mid)*12)
def off(f):
    "How far the printed form lies from the middle of its box, in percent."
    x0,y0,x1,y1=ImageDraw.Draw(Image.new('L',(200,200))).textbbox((0,-22),f,font=FONT);return [round((x0+x1)/2-50),round((y0+y1)/2-50)]
from PIL import Image,ImageDraw,ImageFont
FONT=ImageFont.truetype('/tmp/city-noto.ttf',100)
NOTE={'子':'zǐ','系':'xì','没':'méi','几':'jī','提':'tí','折':'zhé','将':'jiāng','行':'xíng'}
npy=lambda t:' '.join(NOTE.get(c) or GL.get(c,(MA.get(c,'?').split()[0],))[0].split('/')[0] for c in t)
res=[];game=[];used=set()
for i,x in enumerate(order):
    tot=sum(x['pos'].values());places=[PN[p] for p,k in x['pos'].most_common(2) if p and k>=max(2,.15*tot)] or [PN[p] for p,k in x['pos'].most_common(1) if p]
    fl=dict(x['forms']);F=[];E=[]
    for f in dict.fromkeys([x['m']]+[f for f,_ in x['forms']]+list(x['by'])+([x['trad']] if x['trad'] else [])):
        L=x['by'].get(f,[]);c=collections.Counter(p for _,p,_ in L if p);kind='main' if f==x['m'] else 'traditional' if f==x['trad'] or f in TR else 'variant'
        pl=PN[fl.get(f,'') or (c.most_common(1)[0][0] if c else '')]
        F.append(dict(form=f,kind=kind,place=pl,examples=[dict(c=c,py=GL[c][0],en=GL[c][1],place=PN[p],meaning=bool(s)) for c,p,s in L[:16]]))
        L=sorted(L,key=lambda e:-e[2])[:14];used|={e[0] for e in L}
        if f in '⺼⻌⻗': continue   # only another print of 月, 辶 and 雨
        E.append([f,kind[0],pl,' '.join(f"{c}{(p.upper() if s else p) or '-'}{split(c,p) or ''}" for c,p,s in L),*off(f)])
    names=[a.strip().split(' ') for a in x['name'].split(';') if a.strip()];names=[[a[0],a[1]] if len(a)>1 else ['',a[0]] for a in names]
    res.append(dict(n=x['n'],main=x['m'],traditional=x['trad'],pinyin=x['py'],meaning=x['en'],names=[dict(form=a or x['m'],name=b,pinyin=npy(b)) for a,b in names],note=x['note'],places=places,count=x['count'],rank=i+1,forms=F,guess=x['guess'],characters=x['all']))
    miss=[c for c in x['guess'] if c not in GL]
    if miss: print('guess: not among the common characters',x['m'],miss)
    x['guess']=''.join(c for c in x['guess'] if c in GL);used|=set(x['guess'])
    gx=[]
    for c in x['guess']:
        f0=next((f for f in [f for f,_ in x['forms']]+[x['m']]+[k for k,v in LIKE.items() if v in [f for f,_ in x['forms']]+[x['m']]] if c in D and holds(tree(D[c]['decomposition']),f)),'');p=place(c,f0) if f0 else '';gx.append(f"{c}{p.upper() or 'O'}{split(c,p) or ''}")
    game.append(dict(n=x['n'],m=x['m'],py=x['py'],en=x['en'],nm=[[a or x['m'],b,npy(b)] for a,b in names],nt=x['note'],pl=places,c=x['count'],f=E,g=' '.join(gx),a=x['all']))
for x,g in zip(order,game):
    fs=[f[0] for f in g['f']]+[k for k,v in LIKE.items() if v in [f[0] for f in g['f']]]
    pr=[]   # characters made of the radical and one other printed part, for putting together
    for c in x['all']:
        t=tree(D[c]['decomposition']) if c in D else c
        if len(pr)<10 and isinstance(t,tuple) and len(t[1])==2 and all(isinstance(q,str) for q in t[1]):
            q=[LIKE.get(q,q) if q!='足' or i else '𧾷' for i,q in enumerate(t[1])];F0=[f[0] for f in g['f'] if f[1]!='t']
            for a,b in (q,q[::-1]):
                if a in F0 and b!=a and b in GL and (n0:=D[c]['radical']): pr.append(c+b+a);break
    g['b']=' '.join(pr);used|={q[0] for q in pr}|{q[1] for q in pr}
    g['i']=''.join(sorted(c for c in used if c in D and any(holds(tree(D[c]['decomposition']),f) for f in fs)))
open(os.path.join(HERE,'data/radicals.json'),'w',encoding='utf8').write('[\n'+',\n'.join(json.dumps(g,ensure_ascii=False,separators=(',',':')) for g in game)+'\n]\n')
if len(sys.argv)>3: json.dump(res,open(sys.argv[3],'w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(game),'radicals,',len(used),'characters; without examples:',''.join(x['m'] for x in game if not any(f[3] for f in x['f'])))
print([(g['m'],g['nm']) for g in game if g['nm']])
print(''.join(g['m'] for g in game))
