#!/usr/bin/env python3
"""Build data/pedia.json (the encyclopedia, common words and street texts) and data/dict2.json (their words) from data/pedia, data/common and data/texts.
Needs jieba and pypinyin, CC-CEDICT (path in CEDICT) and mandarin-reader next to this repository. Prints a report of everything worth a second look."""
import json,re,glob,os,sys,collections,unicodedata
S=os.path.dirname(os.path.abspath(__file__))+'/';RD=S+'../../mandarin-reader/src/';CED=os.environ.get('CEDICT','/tmp/ced/cedict.txt')
sys.path[:0]=['/tmp/ced/py'] if os.path.isdir('/tmp/ced/py') else []
import warnings;warnings.filterwarnings('ignore')
import jieba,jieba.posseg as pseg,pypinyin;jieba.setLogLevel(60)
HAN=re.compile(r'[\u4e00-\u9fff]');han=lambda s:''.join(HAN.findall(s))
# ---------- dictionaries: the game's own entries, the reader's list, CC-CEDICT ----------
VOW={'a':'āáǎà','e':'ēéěè','i':'īíǐì','o':'ōóǒò','u':'ūúǔù','ü':'ǖǘǚǜ'}
def mark(s):
    s=s.replace('u:','ü').replace('v','ü');m=re.match(r'([A-Za-zü]+)([1-5])$',s)
    if not m:return s
    b,t=m[1],int(m[2])
    if t==5 or not re.search('[aeiouüAEIOU]',b):return b
    l=b.lower();i=l.find('a') if 'a' in l else l.find('e') if 'e' in l else l.find('ou') if 'ou' in l else max(l.rfind(v) for v in 'iouü')
    return b[:i]+VOW[l[i]][t-1]+b[i+1:]
CC=collections.defaultdict(list)
for l in open(CED,encoding='utf-8'):
    m=re.match(r'(\S+) (\S+) \[([^\]]+)\] /(.+)/',l)
    if m and not l.startswith('#'):CC[m[2]].append((' '.join(map(mark,m[3].split())),m[4].split('/')))
W=json.load(open(RD+'data/words.json'));RW={w[0]:w for w in W}
GL=json.load(open(S+'data/gloss.json'));OLD=json.load(open(S+'data/dict.json'))['d'];FIX={}
for l in open(S+'data/fix.txt',encoding='utf-8'):
    if '|' in l:w,p,e=l.rstrip('\n').split('|');FIX[w]=[p,e]
def tidy(L):
    out=[]
    for x in L:
        x=re.sub(r'\([^()]*\)|\[[^\]]*\]','',x);x=re.sub(r'\bsth\b','something',x);x=re.sub(r'\bsb\b','somebody',x);x=re.sub(r',?\s*\betc\b\.?','',x);x=' '.join(x.split()).strip(' ,;')
        if x and not HAN.search(x) and not re.match(r'(variant|surname|CL:|see |also |abbr|old variant|used in|erhua)',x,re.I) and x not in out:out.append(x)
    return '; '.join(out[:3])
EXPL=set(FIX);LEX=[l.strip() for l in open(S+'data/cuts.txt',encoding='utf-8') if l.strip()];NEVER={l[1:] for l in LEX if l[0]=='!'}
def look(w,tok=0):
    if tok and w in NEVER:return None
    if w in FIX:return FIX[w]
    if w in OLD:return OLD[w]
    if w in GL:return GL[w]
    if w in RW:
        e=tidy(RW[w][1][0][1].split(';'))
        if e:return [RW[w][1][0][0],e]
    for p,d in sorted(CC.get(w,[]),key=lambda x:(x[0][0].isupper(),)):
        e=tidy([y for x in d for y in x.split(';')])
        if e:return [p,e]
# ---------- reading the sources ----------
def sets(p):
    out=[]
    for f in sorted(glob.glob(S+p)):
        for l in open(f,encoding='utf-8'):
            l=l.rstrip('\n')
            if l.startswith('# '):out.append((l[2:].split('|'),[]))
            elif '|' in l:out[-1][1].append(l.split('|'))
    return out
PED=sets('data/pedia/*.txt');COM=sets('data/common/[!p]*.txt');TXT=sets('data/texts/*.txt')
# Culture notes, everyday expressions beside their textbook form, chats as people type them.
def block(f):
    out=[]
    for l in open(S+f,encoding='utf-8'):
        l=l.rstrip('\n')
        if l.startswith('# '):out.append((l[2:].split('|'),[]))
        elif l.strip():out[-1][1].append(l)
    return out
NOTE=block('data/notes/culture.txt');TALK=block('data/notes/talk.txt');CHAT=block('data/notes/chats.txt')
for _,L in TALK:
    for l in L:
        w,_,e,*_r=l.split('|')
        if len(w)>1 and HAN.search(w) and w not in FIX and w not in OLD:
            b=look(w);GL[w]=[b[0] if b else ' '.join(x[0] for x in pypinyin.pinyin(w)),e.replace('?!','?')];EXPL.add(w)
names={i[0] for _,L in PED+COM for i in L}
for w in RW:
    if len(w)>1 and RW[w][2]:jieba.add_word(w,max(jieba.get_FREQ(w) or 0,200))
for w in names|set(OLD)|set(GL)|set(FIX):
    if len(w)>1 and w not in NEVER:jieba.add_word(w,3000)
for w in NEVER:jieba.del_word(w)
unk=collections.Counter()
def split(t):
    if look(t,1) or not HAN.search(t):return [t]
    out=[];i=0
    while i<len(t):
        for n in range(min(5,len(t)-i),0,-1):
            if look(t[i:i+n],1) or n==1:out.append(t[i:i+n]);i+=n;break
    for x in out:
        if HAN.search(x) and not look(x):unk[x]+=1
    return out
CUT={l.replace(' ',''):l for l in LEX if l[0]!='!'}
used=set();force=[]
def seg(s,w=None):
    for a,b in CUT.items():
        if a in s:s=s.replace(a,' '+b+' ')
    T=[]
    for p in s.split():
        if p in CUT.values() or look(p,1):T.append(p);continue
        T+=[y for x in jieba.lcut(p,HMM=False) for y in split(x)]
    if w and w in s.replace(' ','') and w not in T:
        j=''.join(T);i=j.find(w);force.append((w,s));T=[y for x in jieba.lcut(j[:i],HMM=False) for y in split(x)]+[w]+[y for x in jieba.lcut(j[i+len(w):],HMM=False) for y in split(x)]
    for t in T:
        if HAN.search(t):used.add(t)
    return ' '.join(T)
# ---------- the encyclopedia ----------
STAGE={};STAGES9='teen student travel job career married parent retired grandparent'.split()
for l in open(S+'data/shelves.txt',encoding='utf-8'):
    if ':' in l:
        k,v=l.strip().split(':');STAGE.update({x:k for x in v.split()})
SETS=[]
for h,L in PED:
    k,zh,en,pic,sh=h;items=[]
    for w,p,e,c,ce in L:
        pl=''
        if '@' in ce:ce,pl=ce.split('@')
        used.add(w);w in OLD or FIX.setdefault(w,None);items.append([w,p,e,seg(c),ce]+([pl] if pl else []))
        if w in FIX and not FIX[w]:
            del FIX[w];b=look(w);py=b[0] if b else ' '.join(x[0] for x in pypinyin.pinyin(w));FIX[w]=[py,e];
            if not b:unk['?'+w+' '+py]+=1
    SETS.append(dict(k=k,zh=seg(zh),en=en,pic=pic,sh=sh,st=STAGE[k],items=items))
# ---------- everyday expressions and sayings: each stands in its sentence as one word ----------
PHR=[]
for l in open(S+'data/notes/phrases.txt',encoding='utf-8'):
    l=l.rstrip('\n')
    if l[:2]=='# ' and '|' not in l and l[2:] in ['kid']+STAGES9:
        SETS.append(dict(k='ph_'+l[2:],zh=seg('日常说法'),en='Expressions',pic='💬',sh='日常 说法',st=l[2:],items=[]));continue
    if not l or l[0]=='#':continue
    w,py,m,tip,a,ae,b,be,x,y=l.split('|');i=b.index(w);z=' '.join(t for t in (seg(b[:i]) if b[:i] else '',w,seg(b[i+len(w):]) if b[i+len(w):] else '') if t)
    used.add(w);SETS[-1]['items'].append([w,'',m,z,be]);PHR.append(dict(w=w,st=SETS[-1]['st'],tip=tip,a=seg(a),ae=ae,z=z,e=be,no=[x,y]))
# ---------- one thing, two words: the pairs of the regions; the words no other set has make a set of their own ----------
REG=[];_had={i[0] for x in SETS for i in x['items']};_ri=[]
for l in open(S+'data/notes/regions.txt',encoding='utf-8'):
    if '|' not in l or l[0]=='#':continue
    pic,en,a,ra,b,rb,za,ea,zb,eb,tip=l.rstrip('\n').split('|');z=[]
    for w,x,e in ((a,za,ea),(b,zb,eb)):
        assert w in x or w in('冲凉',),l
        if w not in OLD and w not in FIX:
            k=look(w);FIX[w]=[k[0] if k else ' '.join(y[0] for y in pypinyin.pinyin(w)),en]
        used.add(w);jieba.add_word(w,3000);i=x.index(w);y=' '.join(t for t in (seg(x[:i]) if i else '',w,seg(x[i+len(w):]) if x[i+len(w):] else '') if t);z.append(y)
        if w not in _had:_ri.append([w,'',en,y,e])
    REG.append(dict(pic=pic,en=en,w=[a,b],r=[ra,rb],z=z,e=[ea,eb],tip=tip))
SETS.append(dict(k='reg',zh=seg('南方北方'),en='Same thing, different word',pic='🧭',sh='南方 北方',st='travel',items=_ri))
# ---------- crude words: their entries stay out of the dictionary, the game adds them when the chapter is switched on ----------
CX={'屎':['shǐ','shit'],'尿':['niào','urine'],'屁':['pì','fart'],'屌':['diǎo','crude word for the male part'],'逼':['bī','to force; crude word'],'槽':['cáo','trough'],'撒':['sā','to let go'],'滚':['gǔn','to roll'],'傻':['shǎ','stupid']};CRUDE=[];_c={c[0]:c for c in json.load(open(RD+'data/chars.json'))}
for l in open(S+'data/notes/crude.txt',encoding='utf-8'):
    if '|' not in l or l[0]=='#':continue
    w,py,m,tip,v,mi,me,a,ae,b,be,x,y=l.rstrip('\n').split('|');i=b.index(w);n=i+len(w)
    CRUDE.append(dict(w=w,py=py,m=m,tip=tip,v=int(v),mi=seg(mi),me=me,a=seg(a),ae=ae,z=' '.join(t for t in (seg(b[:i]) if i else '',w,seg(b[n:]) if b[n:] else '') if t),e=be,no=[x,y],c={k:[_c[k][1].split('/')[0],_c[k][2]] if k in _c else CX[k] for k in w}))
# ---------- common words: own sentences, then sentences of the reader's texts ----------
stage=set(json.load(open(S+'data/stagewords.json')))
pool=[]
for t in json.load(open(RD+'texts.json')):pool+=[(z.replace('\u200b',''),e) for z,e in t['s']]
for z,e in re.findall(r"\['([^']*[\u4e00-\u9fff][^']*)','((?:[^'\\]|\\.)*)'",open(glob.glob(RD+'app/js/31*.js')[0]).read()):pool.append((z,e.replace("\\'","'")))
sv=[w for l in open(RD+'data/survival.txt') if l[0]!='#' and ':' in l for w in l.split(':',1)[1].split()]
rank={w:i for i,w in enumerate(RW)};want=[w for w in dict.fromkeys([w[0] for w in W if w[2] in (1,2,3,4)]+sv) if w not in names and w not in stage]
by=collections.defaultdict(list)
for z,e in pool:
    n=len(han(z))
    if 4<=n<=18 and not re.search('[“”]',z):
        for w in set(jieba.lcut(z,HMM=False)):by[w].append((abs(n-9)+(3 if z[-1] not in '。！？' else 0),z,e))
SKIP=set(open(S+'data/skip.txt',encoding='utf-8').read().split());POS={'v':'v','a':'a','d':'d','c':'d','p':'d','r':'d','q':'q','m':'q','t':'n','n':'n'}
com=collections.defaultdict(list)
for h,L in COM:com[h[0]]+=[list(i) for i in L]
seen=collections.Counter();lack=[]
for w in want:
    if w in SKIP:continue
    c=sorted(x for x in by.get(w,[]) if seen[x[1]]<2)
    if not c or not look(w):lack.append(w);continue
    seen[c[0][1]]+=1;f=next(iter(pseg.cut(w))).flag[0];g=look(w)[1];k='v' if g.startswith('to ') and f not in 'dcp' else 'a' if f=='a' else POS.get(f,'n')
    com[k].append([w,c[0][1],c[0][2]])
NAME=dict(v=('动词','Verbs','🏃','teen student job career'),a=('形容词','Adjectives','✨','teen student'),d=('小词','Little words','🔗','student travel'),q=('量词 和 数字','Measure words and numbers','🔢','kid'),n=('名词','Nouns','📦','teen student travel job career married'))
for k,L in com.items():
    L.sort(key=lambda i:rank.get(i[0],9e4));n=max(1,round(len(L)/26))
    for j in range(n):
        part=L[len(L)*j//n:len(L)*(j+1)//n];z,e,p,st=NAME[k];st=st.split();st=st[j*len(st)//n]
        for i in part:used.add(i[0])
        SETS.append(dict(k=k+str(j+1),zh=seg(z)+(f' {j+1}' if n>1 else ''),en=e+(f' {j+1}' if n>1 else ''),pic=p,sh='常用 词',st=st,items=[[w,'',look(w)[1] if look(w) else '?',seg(c,w),ce] for w,c,ce in part]))
TEXTS=[dict(k='t_'+h[0],zh=seg(h[1]),en=h[2],pic=h[3],items=[[seg(i[0])]+i[1:] for i in L]) for h,L in TXT]
for w in [w for h,_ in NOTE for w in h[6].split(',')]:
    if len(w)>1 and not look(w):unk['note '+w]+=1
used|={'666','88','520'}
NOTES=[dict(k=h[0],sh=seg(h[1]),zh=seg(h[2]),en=h[3],pic=h[4],st=h[5],w=h[6].split(','),p=[[seg(l.split('|')[0]),l.split('|')[1]] for l in L if l[0]!='?'],q=[(lambda a:[seg(a[0]),a[1],a[2]=='y'])(l[2:].split('|')) for l in L if l[0]=='?'][0]) for h,L in NOTE]
TALKS=[dict(k=h[0],zh=seg(h[1]),en=h[2],pic=h[3],items=[(lambda a:[seg(a[0]),seg(a[1]),a[2],a[3],a[4],seg(a[5]),a[6]])(l.split('|')) for l in L]) for h,L in TALK]
CHATS=[]
for h,L in CHAT:
    c=dict(zh=seg(h[0]),en=h[1],who=seg(h[2]),st=h[3],L=[])
    for l in L:
        z,e=l[2:].split('|')
        if l[0]=='>':c['L'].append([seg(z),e])
        else:c['L'][-1].append([seg(z),e])
    CHATS.append(c)
TRAD=str.maketrans('麵樓藥國銀報處','面楼药国银报处')
SIGNS=[[seg(h[0]),h[1],[[seg(z.translate(TRAD)),e]+([z] if z.translate(TRAD)!=z else []) for z,e in (l.split('|') for l in L)]] for h,L in block('data/notes/signs.txt')]
CASES=[]
zp=lambda l:(lambda a:[seg(a[0]),a[1]])(l.split('|'))
for h,L in block('data/notes/cases.txt'):
    c=dict(k=h[0],zh=seg(h[1]),en=h[2],pic=h[3],st=h[4],intro=[],docs=[],who=None,end=[]);q=None
    for l in L:
        t,r=l[:2],l[2:]
        if t==': ':c['intro'].append(zp(r))
        elif t=='@ ':a=r.split('|');c['docs'].append(dict(t=a[0],zh=seg(a[1]),en=a[2],L=[]))
        elif t in('? ','! '):q=[zp(r)];c['docs'][-1].update(q=q) if t=='? ' else c.update(who=q)
        elif t in('+ ','- '):q.append(zp(r))
        elif t=='= ':c['end'].append(zp(r))
        else:c['docs'][-1]['L'].append(zp(l))
    assert all(len(d['q'])==4 for d in c['docs']) and len(c['who'])==5,h
    CASES.append(c)
DAY=[]
for h,L in block('data/notes/day.txt'):
    q=[zp(l[2:]) for l in L if l[:2] in('? ','+ ','- ')];assert len(q)==4,h
    DAY.append(dict(n=int(h[0]),at=h[1],zh=seg(h[2]),pic=h[3],t=h[4],L=[zp(l) for l in L if l[:2] not in('? ','+ ','- ')],q=q))
TRIPS=[]
zp3=lambda l:(lambda a:[seg(a[0]),a[1]]+a[2:3])(l.split('|'))
for h,L in block('data/notes/trips.txt'):
    t=dict(k=h[0],en=h[1],pic=h[2],col=h[3],by=h[4],S=[],w=[],loc=[])
    for l in L:
        a,r=l[:2],l[2:]
        if a=='= ':p=r.split('|');assert len(p)==6,l;t['loc'].append([p[0],p[1],seg(p[2]),p[3],p[4],p[5]]);p[4]=='xc' and (used.add(p[0]),p[0] in OLD or FIX.setdefault(p[0],[p[1],p[3]]));continue
        if a=='@ ':p=r.split('|');t['S'].append(dict(pic=p[0],t=p[1],zh=seg(p[2]),en=p[3],say=[],L=[],q=[]))
        elif a==': ':t['S'][-1]['say'].append(zp(r))
        elif a in('? ','+ ','- '):t['S'][-1]['q'].append(zp(r))
        elif a=='% ':t['w']=r.split()
        else:t['S'][-1]['L'].append(zp3(l))
    assert all(len(x['q'])==4 and x['say'] and x['L'] for x in t['S']),h
    for w in t['w']:
        if not look(w):unk['trip '+w]+=1
        used.add(w)
    TRIPS.append(t)
# Messages to write: Chinese, English, other right answers.
TYPED=[[seg(r[0]),r[1],*(['|'.join(r[2:])] if r[2:] else [])] for r in (l.strip().split('|') for l in open(S+'data/notes/typing.txt',encoding='utf-8') if l.strip() and l[0]!='#')]
# What to hear and to put into sentences: {stage: {p: phrases, s: sentences [zh, en, other orders, gap word, wrong words], d: dialogues {zh, en, pic, L, q, a}}}.
SENT={}
for l in open(S+'data/notes/sentences.txt',encoding='utf-8'):
    l=l.strip()
    if not l or l[:2]=='# ' or l=='#':continue
    if l[0]=='[':st=SENT[l[1:-1]]=dict(p=[],s=[],d=[]);continue
    k,r=l[0],l[2:].split('|')
    if k=='=':st['p'].append([seg(r[0]),r[1]])
    elif k=='-':
        r+=['']*(4-len(r));z=seg(r[0]);g,_,w=r[3].partition(': ');w=w.split()
        if z.split().count(g)!=1:print('GAP',g,'|',z)
        for x in w:used.add(x)
        st['s'].append([z,r[1],r[2],g,w])
    elif k=='@':st['d'].append(dict(zh=seg(r[0]),en=r[1],pic=r[2],L=[]))
    elif k in 'ABC':st['d'][-1]['L'].append([k,seg(r[0]),r[1]])
    elif k=='?':st['d'][-1].update(q=[seg(r[0]),r[1]],a=[seg(x) for x in r[2:]])
assert all(len(d['a'])==3 for v in SENT.values() for d in v['d'])
# The bonus story: a line for each day of a week in a row, then a chapter with a question, now and then something to wear.
STORY=[]
for l in open(S+'data/notes/story.txt',encoding='utf-8'):
    l=l.strip()
    if not l or l[:2]=='# ':continue
    if l[0]=='#':n,z,e,p,*w=l[1:].split('|');STORY.append(dict(zh=seg(z),en=e,pic=p,d=[],L=[]));w and STORY[-1].update(wear=w[0]);used.update(w);continue
    k,r=l[0],l[2:].split('|')
    if k=='?':STORY[-1].update(q=[seg(r[0]),r[1]],a=[seg(x) for x in r[2:]])
    else:STORY[-1]['d' if k=='d' else 'L'].append([seg(r[0]),r[1]])
assert all(len(c['d'])==6 and len(c['a'])==3 for c in STORY)
# Grammar and small words: a pattern (its explanation is in grammar.txt) and its sentences [before, gap, after, English, wrong words, may be built].
PAT=[]
for b in open(S+'data/notes/patterns.txt',encoding='utf-8').read().split('\n# ')[1:]:
    L=b.strip().split('\n');h=L[0].split('|')
    if len(h)<5 or h[0]=='# key':continue
    p=dict(k=h[0],st=h[1],t=h[2],z=h[3],n=h[4],s=[])
    for l in L[1:]:
        z,e,w=l.lstrip('+').split('|');a,g=z.split('[');g,c=g.split(']');w=w.split();assert len(w)==2 and g not in w,l
        for x in [g,*w]:used.add(x)
        p['s'].append([seg(a) if a else '',g,seg(c) if c else '',e,w,*([1] if l[0]=='+' else [])])
    assert len(p['s'])>7 and p['t'] in 'glpsm',h
    PAT.append(p)
assert len({p['k'] for p in PAT})==len(PAT)
# The course: what each day teaches to say (goal, words, sentences to build, a closing scene). m: the model [before, pattern, after … , English].
COURSE=[]
# Words of a pattern stand on their own here, so that a sentence is built from its real parts.
CSPLIT={x.replace(' ',''):x for x in '一 碗|会 说|不 想|不 喜欢|喝 茶|不 在|不 要|头 疼|不 舒服|吃 药|吃 了 吗|我 去|一 次|几 个|不 可以|太 贵 了|便宜 一点|有 吗'.split('|')}
def cseg(s):
    z=' '+' '.join(CSPLIT.get(w,w) for w in seg(s).split())+' '
    for a,b in [('有 意思','有意思'),('有 空','有空'),('住 在','住在'),('一 起来','一起 来'),('住 在','住在')]:z=z.replace(f' {a} ',f' {b} ')
    for w in z.split():
        if HAN.search(w):used.add(w)
    return z.strip()
for b in open(S+'data/notes/course.txt',encoding='utf-8').read().split('\n# ')[1:]:
    L=b.strip().split('\n');h=L[0].split('|')
    if h[0]=='key':continue
    g=dict(k=h[0],can=h[1],zh=h[2],z=h[3],pat='' if h[4]=='-' else h[4],t=[],w=[],s=[],d=[])
    for l in L[1:]:
        k,r=l[0],l[2:].split('|')
        if k==':':g['t'].append(l[2:])
        elif k=='w':g['w']=l[3:].split()
        elif k=='=':
            z=cseg(r[0].replace('[','').replace(']',''));g['m']=re.findall(r'\[(.+?)\]',r[0]);g['s'].append([z,r[1],''])
        elif k=='-':g['s'].append([cseg(r[0]),r[1],cseg(r[2]) if len(r)>2 else ''])
        elif k=='@':g['at'],g['who'],g['pic']=r
        elif k in '<>':g['d'].append([k,cseg(r[0]),r[1],*([cseg(r[2])] if len(r)>2 else [])])
    for w in g['w']:used.add(w)
    assert g['w'] and len(g['t'])==2 and len(g['s'])==6 and len(g['d'])==5 and g['m'],h
    COURSE.append(g)
assert not {g['pat'] for g in COURSE if g['pat']}-{p['k'] for p in PAT}
# What a function word does: w words with this on their card, k the pattern it belongs to, t paragraphs, e examples [label, Chinese, English, 1 when nobody says it].
GRAM=[]
for b in open(S+'data/notes/grammar.txt',encoding='utf-8').read().split('\n# ')[1:]:
    L=b.strip().split('\n');h=L[0].split('|')
    assert len(h)==3,h
    g=dict(w=h[0].split(),k='' if h[1]=='-' else h[1],t=[],e=[])
    for l in L[1:]:
        if l[0]=='>':n,z,e=l[1:].strip().split('|');g['e'].append([n.replace('✗ ',''),seg(z),e,*([1] if n[0]=='✗' else [])])
        elif l:g['t'].append(l)
    for w in g['w']:
        used.add(w)
        if h[2]!='-' and w in GL:assert GL[w][1]==h[2],f'gloss.json: {w} should say {h[2]}'
    assert g['t'] and len([x for x in g['e'] if len(x)<4])>1,h
    GRAM.append(g)
assert not {p['k'] for p in PAT}^{g['k'] for g in GRAM if g['k']},'every pattern needs its explanation in grammar.txt'
W9=[w for g in GRAM for w in g['w']]
assert len(W9)==len(set(W9)),[w for w in W9 if W9.count(w)>1]
# Longer texts: L paragraphs of [who, zh, en], q questions, o the order of events, t what to tell in one's own words.
def tellof(r):
    p=r.split('|');assert len(p)==5,r
    w=p[4].split();[used.add(x) for x in w];return [seg(p[0]),p[1],seg(p[2]),p[3],w]
LONG=[]
for b in open(S+'data/notes/long.txt',encoding='utf-8').read().split('\n# ')[1:]:
    X=b.strip().split('\n');h=X[0].split('|')
    if len(h)!=6 or h[0][0]=='#':continue
    t=dict(k=h[0],st=h[1],t=h[2],pic=h[3],zh=seg(h[4]),en=h[5],L=[[]],q=[],o=[])
    for l in X[1:]:
        if not l:continue
        if l=='--':t['L'].append([]);continue
        a,r=l[:2],l[2:]
        if a=='? ':p=r.split('|');assert len(p)==8,l;t['q'].append([seg(p[0]),p[1],[[seg(p[i]),p[i+1]] for i in(2,4,6)]])
        elif a=='> ':p=r.split('|');t['o'].append([seg(p[0]),p[1]])
        elif a=='= ':t['tell']=tellof(r)
        else:
            z,e=l.split('|');who=''
            if t['t']=='dialogue':who,z=z.split('：',1);who=seg(who);e=e.split(': ',1)[1]
            t['L'][-1].append([who,seg(z),e])
    assert t['q'] and t['tell'] and len(t['o']) in(0,3,4),h
    LONG.append(t)
OWN=[]
for b in open(S+'data/notes/own.txt',encoding='utf-8').read().split('\n# ')[1:]:
    X=b.strip().split('\n');h=X[0].split('|')
    if len(h)!=4 or h[0][0]=='#':continue
    OWN.append(dict(st=h[0],zh=seg(h[1]),en=h[2],pic=h[3].split(),tell=tellof(X[1][2:])))
# When things go wrong: S turns {z, e, a: [reply, English, answer, English, why not]}, the first reply is the one that works.
TRB=[]
for b in open(S+'data/notes/trouble.txt',encoding='utf-8').read().split('\n# ')[1:]:
    X=b.strip().split('\n');h=X[0].split('|')
    if len(h)!=7 or h[0][0]=='#':continue
    t=dict(k=h[0],st=h[1],pic=h[2],who=h[3],zh=seg(h[4]),en=h[5],tel=int(h[6]=='phone'),S=[])
    for l in X[1:]:
        a,p=l[:2],l[2:].split('|')
        if a=='* ':t['sit']=[seg(p[0]),p[1]]
        elif a=='@ ':t['S'].append(dict(z=seg(p[0]),e=p[1],a=[]))
        elif a in('+ ','- '):
            assert len(p)==(4 if a=='+ ' else 5),l
            t['S'][-1]['a'].append([seg(p[0]),p[1],seg(p[2]),p[3],*p[4:]])
        elif a=='= ':t['tell']=tellof(l[2:])
        else:assert 0,l
    assert len(t['S'])==3 and all(len(x['a'])==3 for x in t['S']),h
    TRB.append(t)
# Careers: an episode is a list of steps, see the top of jobs.txt.
JOBS=[]
for f in ('jobs','cafe','office','arch','news','house'):
    if not os.path.exists(S+'data/notes/'+f+'.txt'):continue
    ch=None
    for l in open(S+'data/notes/'+f+'.txt',encoding='utf-8'):
        l=l.rstrip('\n')
        if not l.strip() or re.match(r'#( |$)',l) and (l.count('|')!=3 or l.split('|')[0][2:].strip().count(' ')):continue
        if l[:2]=='# ':
            h=l[2:].split('|');F=dict(k=h[0],pic=h[1],zh=seg(h[2]),en=h[3],L=[]);JOBS.append(F);continue
        if l[:5]=='bild ':
            e,_,w=l[5:].partition('|');F['L'].append(dict(k='bild',e=e.split(),who=w.strip()));continue
        if l[0]=='(':F['L'].append(dict(k='(',c=l[1:].strip()));continue
        if l==')':F['L'].append(dict(k=')'));continue
        if l[:2]=='= ':F['L'].append(dict(k='=',w=l[2:].strip()));continue
        p=[x.strip() for x in l.split('|')]
        if l[:2]=='> ':assert len(p)==2,l;F['L'].append(dict(k='>',z=seg(p[0][2:]),e=p[1]));continue
        if l[:2]=='? ':assert len(p)==8,l;F['L'].append(dict(k='?',z=seg(p[0][2:]),e=p[1],A=[[seg(p[i]),p[i+1]] for i in(2,4,6)]));continue
        if l[:2]=='! ':assert len(p)==2,l;ch=dict(k='!',z=seg(p[0][2:]),e=p[1],O=[]);F['L'].append(ch);continue
        if l[:2]=='- ':assert len(p) in(4,5),l;ch['O'].append(dict(z=seg(p[0][2:]),e=p[1],fx=p[2],**(dict(re=seg(p[3]),ren=p[4]) if p[3] else {})));ch['who']=who;continue
        if l[:2]=='* ':assert len(p)==2,l;F['L'].append(dict(k='say',who='*',z=seg(p[0][2:]),e=p[1]));continue
        m=re.match(r'([a-z]+9?): (.*)$',p[0]);assert m and len(p)==2,l
        who=m[1];F['L'].append(dict(k='say',who=who,z=seg(m[2]),e=p[1]))
HAND=''.join(sorted({ch for d in [*[d for c in CASES for d in c['docs']],*DAY,*[x for t in TRIPS for x in t['S']]] if d['t'] in('note','letter') for z in [*[x[0] for x in d['L']],d['zh']] for ch in z if ord(ch)>0x2000}))
OPP=[l.split() for l in open(S+'data/common/pairs.txt',encoding='utf-8') if l.strip()]
for a,b in OPP:used|={a,b}
D={w:look(w) for w in sorted(used)}
for w in [w for w in D if not D[w]]:unk['!'+w]+=1
json.dump(dict(sets=SETS,texts=TEXTS,opp=OPP,notes=NOTES,talk=TALKS,chats=CHATS,signs=SIGNS,cases=CASES,day=DAY,trips=TRIPS,typed=TYPED,sent=SENT,story=STORY,pat=PAT,gram=GRAM,course=COURSE,long=LONG,own=OWN,trb=TRB,jobs=JOBS,phr=PHR,reg=REG,crude=CRUDE,hand=HAND),open(S+'data/pedia.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump({w:v for w,v in D.items() if v and (OLD.get(w)!=v or w not in GL and w not in RW)},open(S+'data/dict2.json','w'),ensure_ascii=False,indent=0)
CH={c[0]:c for c in json.load(open(RD+'data/chars.json'))};old=json.load(open(S+'data/dict.json'))['c']
json.dump({c:[CH[c][1].split('/')[0],CH[c][2]] for c in sorted({c for w in D if len(w)>1 for c in w}) if c in CH and c not in old},open(S+'data/chars2.json','w'),ensure_ascii=False,indent=0)
# ---------- report ----------
plain=lambda p:''.join(c for c in unicodedata.normalize('NFD',p.lower()) if c!=' ')
print('notes',len(NOTES),'expressions',sum(len(t['items']) for t in TALKS),'chats',len(CHATS),'sets',len(SETS),'entries',sum(len(s['items']) for s in SETS),'texts',sum(len(t['items']) for t in TEXTS),'words',len(D),'no sentence',len(lack))
if '-v' in sys.argv:
    print('LACK',' '.join(lack));print('UNKNOWN',dict(unk));print('FORCED',force)
    print('NEW GLOSSES',' | '.join(f'{w} {v[0]}: {v[1]}' for w,v in D.items() if v and w not in OLD and w not in names and w not in FIX))
    new=[(i[0],look(i[0])[1]) for s in SETS if s['sh']=='常用 词' for i in s['items'] if look(i[0])];print('COMMON',' | '.join(f'{a}: {b}' for a,b in new))
    # reading in context against the entry
    odd=collections.defaultdict(set)
    for z in [i[3] for s in SETS for i in s['items']]+[i[0] for t in TEXTS for i in t['items']]:
        T=z.split();flat=''.join(T);py=[x[0] for x in pypinyin.pinyin(flat,errors=lambda x:list(x))];k=0
        for t in T:
            got=' '.join(py[k:k+len(t)]);k+=len(t)
            if HAN.search(t) and look(t) and plain(got)!=plain(look(t)[0]):odd[(t,look(t)[0],got)].add(flat)
    print('READINGS');[print(' ',*k,'|',next(iter(v)),len(v)) for k,v in sorted(odd.items())]
    dif=[(w,D[w][0],[p for p,_ in CC[w]]) for w in D if D[w] and w in CC and plain(D[w][0]) not in [plain(p) for p,_ in CC[w]]];print('CEDICT DIFFERS',dif)
