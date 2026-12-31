"""Builds data/radicals.json from data/radicals.txt: for each of the 214 radicals its forms, how many of the reader's 3,000 most frequent
characters stand under it, where it stands in them, and examples of each form.
Needs, given as arguments: a folder with Unihan_RadicalStrokeCounts.txt(.bz2) and Unihan_Readings.txt(.bz2) (Debian package unicode-data) and
dictionary.txt of skishore/makemeahanzi; the reader is checked out next to this repository.
   python3 src/radicals.py UNIHAN_FOLDER dictionary.txt"""
import sys,json,re,bz2,os,collections
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE);import radcut;uni,mm=sys.argv[1:3];J=lambda p:json.load(open(p,encoding='utf8'))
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
# Every form needs a character to be seen in: radical: {form: characters}
SHOW={64:{'龵':'看'},93:{'⺧':'告靠'},18:{'⺈':'角争色负'},78:{'歺':'餐'},58:{'彑':'缘','彐':'录'},123:{'⺶':'着差羞','⺷':'美羡'},49:{'已':'已'},43:{'兀':'元'},16:{'𠘨':'凤凰'},5:{'⺄':'飞气'},4:{'乀':'八人'},157:{'足':'促捉'},96:{'玉':'宝国'},122:{'⺳':'罕'}}
out=[];lost=[]
for l in open(os.path.join(HERE,'data/radicals.txt'),encoding='utf8'):
    if l[0]=='#' or not l.strip(): continue
    n,m,trad,fs,py,en,name,note,guess=l.rstrip('\n').split('|');n=int(n)
    forms=[(x.split(':')+[''])[:2] for x in fs.split()];cand=[f for f,_ in forms]+[m]+([trad] if trad else [])
    mine=[c for c in FREQ if re.match(rf"{n}'*\.",RS.get(c,'0.').split()[0])]
    by=collections.OrderedDict();pos=collections.Counter()
    for c in mine:
        if c=='才': continue   # filed under the hand, but no hand to be seen
        if c==m or m+c in ('冂最','黄谨','黄勤'): continue   # nothing of it to be seen in print
        if c not in D: continue
        r=D[c]['radical'];t=tree(D[c]['decomposition'])
        f=next((x for x in cand if x==r),None) or next((x for x in cand if holds(t,x)),None)
        if n==96 and f=='王' and place(c,f)!='l': f='王'
        f=f or next((b for x,b in LIKE.items() if b in cand and (x==r or holds(t,x))),None)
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
                if c!=x['m'] and x['m']+c not in ('冂最','黄谨','黄勤') and c not in own and c in D and holds(tree(D[c]['decomposition']),f,deep): x['by'].setdefault(f,[]).append([c,'',0]);own.add(c)
    for a,b in LIKE.items():
        if a in x['by']: x['by'][b]=x['by'].get(b,[])+x['by'].pop(a) if b!='羊' or b in x['by'] else x['by'].pop(a)
    if x['n']==157: x['by']['𧾷']=[c for c in x['by']['足'] if c[1]=='l'];x['by']['足']=[c for c in x['by']['足'] if c[1]!='l']
    # examples set by hand, by the shape that is printed; some stand under another radical and only show the form
    for f,cs in SHOW.get(x['n'],{}).items():
        for g in list(x['by']): x['by'][g]=[e for e in x['by'][g] if e[0] not in cs or g==f]
        old={e[0]:e for e in x['by'].get(f,[])};x['by'][f]=[old.get(c,[c,place(c,f) or dict(x['forms']).get(f,'')[:1],0]) for c in cs if c in D]+[e for e in x['by'].get(f,[]) if e[0] not in cs]
    # the dictionary writes 牛 where 牜 is printed: a form named for one place takes what stands there
    for f,p in x['forms']:
        if p and not x['by'].get(f) and x['by'].get(x['m']): x['by'][f]=[c for c in x['by'][x['m']] if c[1]==p[0]];x['by'][x['m']]=[c for c in x['by'][x['m']] if c[1]!=p[0]]
    x['by']={k:v for k,v in x['by'].items() if v}
STROKE=[1,2,3,4,5,6,8]   # hardly any meaning: only after the useful ones
order=sorted(out,key=lambda x:(-(x['count']/6 if x['n'] in STROKE else x['count']),x['n']))
TR='糹訁釒飠襾靑⺻尣'
CUT=radcut.Cut(os.path.dirname(mm),D,tree)
ALSO={'月':['⺼'],'羊':['⺶','⺷'],'讠':['訁'],'雨':['⻗'],'辶':['⻌'],'覀':['西'],'牜':['牛'],'𧾷':['足'],'王':['王','玉'],'⺮':['竹'],'艹':['艸'],'⺗':['小','心'],'⺧':['牛'],'龵':['手']}
CACHE='/tmp/radcut.json';CUTS={tuple(k.split()):v for k,v in (json.load(open(CACHE)) if os.path.exists(CACHE) else {}).items()}
def region(c,f,late=0):
    "The part f of c: its region, both boxes, how much ink the parts share."
    if c+' '+f in radcut.LATE and not late: return None
    if (c,f) not in CUTS: CUTS[c,f]=next((q[:4] for q in (CUT.cut(c,g) for g in [f]+ALSO.get(f,[])) if q),None)
    return CUTS[c,f]
def side(a):
    "Left, right, top or bottom, when the part keeps to that side and fills it; a corner is none of them."
    x0,y0,x1,y1=a;return (['left'] if x1<62 and y1-y0>62 else [])+(['right'] if x0>38 and y1-y0>62 else [])+(['top'] if y1<62 and x1-x0>62 else [])+(['bottom'] if y0>38 and x1-x0>62 else [])
def frame(T,pl):
    "The example whose picture shows the form best, and the box beside it: clear of the radical, as large as the rest of the character allows."
    T=[e for e in T if e[0][0] not in '会合今互左'];a=lambda e:e[1][1]
    if not pl:   # no usual place: take it from the picture, as long as it is clearly at one side
        P=collections.Counter(q for e in T for q in side(a(e)))
        pl=P.most_common(1)[0][0] if P else ''
        T=[e for e in T if side(a(e))==[pl]]
    if not T: return None
    def bx(e):
        a,b=e[1][1],list(e[1][2])
        if pl=='left': b[0]=max(b[0],a[2]+3)
        if pl=='right': b[2]=min(b[2],a[0]-3)
        if pl=='top': b[1]=max(b[1],a[3]+3)
        if pl=='bottom': b[3]=min(b[3],a[1]-3)
        return b
    B=[(e,bx(e)) for e in T];mid=lambda i:sorted(b[i] for _,b in B)[len(B)//2];lost=lambda e,b:sum(abs(x-y) for x,y in zip(b,e[1][2]))
    e,b=min(B,key=lambda q:sum(abs(q[1][i]-mid(i)) for i in range(4))+30*(q[0][1][3]>=.05)+2*lost(*q)+(60 if (q[1][2]-q[1][0])*(q[1][3]-q[1][1])<900 else 0))
    A=a(e);over=max(0,min(A[2],b[2])-max(A[0],b[0]))*max(0,min(A[3],b[3])-max(A[1],b[1]))/((A[2]-A[0])*(A[3]-A[1]))
    return (e[0],(e[1][0],b),pl) if b[2]-b[0]>8 and b[3]-b[1]>8 and not (pl=='middle' and over>.3) else None
def off(f):
    "How far the printed form lies from the middle of its box, in percent."
    x0,y0,x1,y1=ImageDraw.Draw(Image.new('L',(200,200))).textbbox((0,-22),f,font=FONT);return [round((x0+x1)/2-50),round((y0+y1)/2-50)]
from PIL import Image,ImageDraw,ImageFont
FONT=ImageFont.truetype('/tmp/city-noto.ttf',100);FONT.set_variation_by_axes([500])
NOTE={'子':'zǐ','系':'xì','没':'méi','几':'jī','提':'tí','折':'zhé','将':'jiāng','行':'xíng'}
npy=lambda t:' '.join(NOTE.get(c) or GL.get(c,(MA.get(c,'?').split()[0],))[0].split('/')[0] for c in t)
res=[];game=[];used=set()
for i,x in enumerate(order):
    tot=sum(x['pos'].values());places=[PN[p] for p,k in x['pos'].most_common(2) if p and k>=max(2,.15*tot)] or [PN[p] for p,k in x['pos'].most_common(1) if p]
    fl=dict(x['forms']);F=[];E=[];Z={}
    for f in dict.fromkeys([x['m']]+[f for f,_ in x['forms']]+list(x['by'])+([x['trad']] if x['trad'] else [])):
        L=x['by'].get(f,[]);c=collections.Counter(p for _,p,_ in L if p);kind='main' if f==x['m'] else 'traditional' if f==x['trad'] or f in TR else 'variant'
        pl=PN[fl.get(f,'') or (c.most_common(1)[0][0] if c else '')]
        F.append(dict(form=f,kind=kind,place=pl,examples=[dict(c=c,py=GL[c][0],en=GL[c][1],place=PN[p],meaning=bool(s)) for c,p,s in L[:16]]))
        # clean borders first; a character whose parts grow into each other only when there is little else
        L=[(e,region(e[0],f)) for e in L[:40]];L=[e for e in L if e[1] and e[1][3]<.05]+[e for e in L if e[1] and e[1][3]>=.05][:max(0,4-sum(1 for e in L if e[1] and e[1][3]<.05))]+[e for e in L if not e[1]][:0 if any(e[1] for e in L) else 9]
        # the picture of the form: a usual character with it, of which only this part is shown
        T=[e for e in L if e[1] and (PN[e[0][1]]==pl or not pl)]
        if not L and kind=='variant' and pl:
            for c in FREQ:
                if len(T)<6 and c in D and holds(tree(D[c]['decomposition']),f,0) and PN[place(c,f)]==pl and region(c,f): T.append(([c,'',0],region(c,f)))
        T=frame(T,pl)
        if T: pl=pl or T[2]
        L=[e[0] for e in L];L=sorted(L,key=lambda e:-e[2])[:12];used|={e[0] for e in L}
        for e in L: Z[e[0]]=(region(e[0],f) or [''])[0]
        if T: Z[T[0][0]]=T[1][0]
        if f in '⺼⻌⻗': continue   # only another print of 月, 辶 and 雨
        E.append([f,kind[0],pl,' '.join(f"{c}{(p.upper() if s else p) or '-'}" for c,p,s in L),*off(f)]+([T[0][0],T[1][1]] if T else []))
    names=[a.strip().split(' ') for a in x['name'].split(';') if a.strip()];names=[[a[0],a[1]] if len(a)>1 else ['',a[0]] for a in names]
    res.append(dict(n=x['n'],main=x['m'],traditional=x['trad'],pinyin=x['py'],meaning=x['en'],names=[dict(form=a or x['m'],name=b,pinyin=npy(b)) for a,b in names],note=x['note'],places=places,count=x['count'],rank=i+1,forms=F,guess=x['guess'],characters=x['all']))
    miss=[c for c in x['guess'] if c not in GL]
    if miss: print('guess: not among the common characters',x['m'],miss)
    x['guess']=''.join(c for c in x['guess'] if c in GL);used|=set(x['guess'])
    gx=[]
    for c in x['guess']:
        f0=next((f for f in [f for f,_ in x['forms']]+[x['m']]+[k for k,v in LIKE.items() if v in [f for f,_ in x['forms']]+[x['m']]] if c in D and holds(tree(D[c]['decomposition']),f)),'');p=place(c,f0) if f0 else '';gx.append(f"{c}{p.upper() or 'O'}");Z.setdefault(c,(f0 and region(c,f0) or [''])[0])
    game.append(dict(n=x['n'],m=x['m'],py=x['py'],en=x['en'],nm=[[a or x['m'],b,npy(b)] for a,b in names],nt=x['note'],pl=places,c=x['count'],f=E,g=' '.join(gx),z=' '.join(c+q for c,q in Z.items() if q),a=x['all']))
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
# every other character with a card: its own radical, for the card of the character. data/radown.json: radical number, form, characters with their outline
CH={c for n in ('dict.json','cards.json') for c in J(os.path.join(HERE,'data',n))['c']}|set(J(os.path.join(HERE,'data/chars2.json')));own={};none=[]
ORD=lambda f,x:[f]+[g for g,_ in x['forms'] if g!=f]+[x['m']]
for x,g in zip(order,game):
    has={q[0] for q in g['z'].split()};fo={e[0]:f for f,L in x['by'].items() for e in L}
    for c in x['all']:
        if c not in CH or c in ('最',x['m']) or c in has: continue   # 最: nothing of 冂 to be seen
        f=next((f for (d,f) in radcut.PARTS if d==c and f in [x['m']]+[k for k,_ in x['forms']]),None) or fo.get(c)
        r=region(c,f,1) if f else None
        if not r: none.append(c+x['m']);continue
        own.setdefault(str(x['n']),{}).setdefault(f,[]).append(c+r[0])
json.dump({n:{f:' '.join(L) for f,L in F.items()} for n,F in own.items()},open(os.path.join(HERE,'data/radown.json'),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('own radical',sum(len(L) for F in own.values() for L in F.values()),'not found',len(none),' '.join(none))
print('lost',[(m,c) for _,m,c,_,_ in lost])
print('forms without an example',' '.join(x['m']+f[0] for x in game for f in x['f'] if f[1]!='t' and not f[3]))
print(len(game),'radicals,',len(used),'characters; without examples:',''.join(x['m'] for x in game if not any(f[3] for f in x['f'])))
print([(g['m'],g['nm']) for g in game if g['nm']])
print(''.join(g['m'] for g in game))
json.dump({' '.join(k):v for k,v in CUTS.items()},open(CACHE,'w'),ensure_ascii=False)
