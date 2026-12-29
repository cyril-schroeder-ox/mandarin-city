#!/usr/bin/env python3
"""Record every word, expression and character of the game for the listen button, so that it works without a connection.

  python3 src/audio.py words.json /path/to/kokoro-multi-lang-v1_0        (add --check to list readings only)

words.json is {text: [pinyin, kind]}, see README. Voice and tools are the reader's (../mandarin-reader/src/build/audio/gen.py); its clips are reused.
Where the voice would read a character differently from the card (地 as dì in place of de), it is given a character with the right sound instead.
Output: audio/index.json {packs:[{f,n}], c:{fnv1a(text):[pack,offset,length]}} and audio/pNN-*.bin. Existing packs stay as they are."""
import collections,json,os,re,sys,unicodedata
from multiprocessing import Pool
S=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[S+'/../../mandarin-reader/src/build/audio']
import gen
import jieba,pypinyin;jieba.setLogLevel(60)
OUT=S+'/../audio';RA=S+'/../../mandarin-reader-audio/audio';HAN=re.compile('[\u4e00-\u9fff]')
def clips_of(d,pre=''):
    if not os.path.exists(d+'/index.json'):return {},[]
    i=json.load(open(d+'/index.json'));B=[open(f"{d}/{p['f']}",'rb').read() for p in i['packs']]
    return {k[len(pre):]:B[p][o:o+n] for k,(p,o,n) in i['c'].items() if k.startswith(pre)},i
W=json.load(open(sys.argv[1]));M=sys.argv[2];LEX={};LEXRAW={}
for l in open(M+'/lexicon-zh.txt',encoding='utf-8'):
    w,_,p=l.rstrip('\n').partition(' ');LEX.setdefault(w,p.replace(' ',''));LEXRAW.setdefault(w,p)
TONE={'\u0304':1,'\u0301':2,'\u030c':3,'\u0300':4}
def syl(p):
    d=unicodedata.normalize('NFD',p.lower());t=next((TONE[c] for c in d if c in TONE),5);return unicodedata.normalize('NFC',''.join(c for c in d if c not in TONE)),t
# One character for each sound: common, and with a single reading.
FREQ=collections.Counter(c for w in W if w[1:2]!=':' for c in w);SOUND={}
for c in sorted((c for c in LEX if len(c)==1 and HAN.match(c)),key=lambda c:-FREQ[c]):
    r=pypinyin.pinyin(c,style=pypinyin.Style.TONE,heteronym=True)[0]
    if len(r)==1:SOUND.setdefault(syl(r[0]),[]).append(c)
# The dictionary of the voice may itself be off for a rare character: take one that agrees with most others of that sound.
for k,L in SOUND.items():m=collections.Counter(LEX[c] for c in L).most_common(1)[0][0];SOUND[k]=next(c for c in L if LEX[c]==m)
SOUND.update({('de',5):'的',('le',5):'了',('zhe',5):'着',('ma',5):'吗',('ne',5):'呢',('ba',5):'吧',('zi',5):'子'})
ARROW=str.maketrans('','','→↗↓↘')
def wanted(t,py):
    """The syllable of every character: figures get theirs, and diǎnr is two characters, 点 and 儿."""
    P=[]
    for x in re.findall(r"[^\s'’·,，/]+",py):
        b=syl(x)
        P+=[(b[0][:-1],b[1]),('er',5)] if b[0][-1:]=='r' and b[0]!='er' else [b]
    H=[c for c in t if HAN.match(c) or c.isdigit()]
    if any(c.isdigit() for c in H) and len(P)==sum(not c.isdigit() for c in H):
        i=iter(P);P=[syl('líng yī èr sān sì wǔ liù qī bā jiǔ'.split()[int(c)]) if c.isdigit() else next(i) for c in H]
    return P
def spoken(t,py):
    """The text to give to the voice, and which characters were replaced."""
    P=wanted(t,py)
    if re.search(r'\d',t):t=''.join('零一二三四五六七八九'[int(c)] if c.isdigit() else c for c in t)
    H=[c for c in t if HAN.match(c)]
    if len(H)!=len(P):return t,[]
    said=[]
    for w in jieba.cut(t):
        if not HAN.search(w):continue
        L=LEX.get(w);said+=[(w,L,c) for c in w if HAN.match(c)]
    out=[];ch=[];n=0
    for c in t:
        if not HAN.match(c):out.append(c);continue
        want=P[n];w,L,_=said[n];n+=1;r=SOUND.get(want);bad=False
        if r and want[1]!=5 and c not in '一不':
            full=LEX[r];bare=full.translate(ARROW)
            if L is None or len(w)==1:have=LEX.get(c,'');bad=have.translate(ARROW)!=bare or have!=full
            else:bad=bare not in L.translate(ARROW)
        elif r and len(t)==1 and want[1]==5:bad=LEX.get(c,'')!=LEX[r]
        elif r and want[1]==5:bad=(LEX.get(r,'').translate(ARROW) not in (L or LEX.get(c,'')).translate(ARROW))
        out.append(r if bad else c)
        if bad:ch.append(c+'→'+r)
    return ''.join(out),ch
# A line of a dialogue may name its speaker, B: a man, C: a boy; everything else is said by the woman of the word list.
WHO={'B':50,'C':51}
# E: the English of the hands-free review, said by the reader's English voice.
def split(t):return (t[0],t[2:]) if t[:2] in('B:','C:','E:') else ('',t)
# A syllable no character has for itself alone (it has several readings, or the tone is neutral): the sounds of the same syllable in another tone
# with the tone sign changed, given to the voice through a character it does not know (EXTRA, added to a copy of its word list).
SIGN={1:'→',2:'↗',3:'↓',4:'↘',5:''};EXTRA={}
def lone(p):
    b,t=syl(p)
    if (b,t) in SOUND:return SOUND[b,t]
    for o in (4,1,2,3):
        if (b,o) in SOUND:
            c=chr(0x3400+len(EXTRA));EXTRA[c]=re.sub('[→↗↓↘]',SIGN[t],LEXRAW[SOUND[b,o]]);return c
    for c in sorted(FREQ,key=lambda c:-FREQ[c]):   # 给: its commonest reading
        if c in LEX and HAN.match(c) and pypinyin.pinyin(c,style=pypinyin.Style.TONE)[0][0]==p:return c
    return {'shéi':'谁'}.get(p,'')
# L: a line under its bare characters, its text comes third. P: a single syllable, said through a character that has just this reading.
def say(t,v):
    if t[:2]=='E:':return t[2:],[]
    if t[:2]=='L:':return spoken(v[2],v[0])
    if t[:2]=='P:':return lone(v[0]),['']
    return spoken(split(t)[1],v[0])
"""How the voice really reads: it cuts at punctuation and takes the longest word of its list each time, so that a character by itself always sounds the same
(长 zhǎng, 得 de) and words are found across borders (经理发了 as 理发). A clause that would be read otherwise than on the card goes into its list as a whole,
sound by sound (FIX), in our copy of the list."""
FIX={};LONG=max(map(len,LEXRAW));PH={('gei',3):LEXRAW['给'],('neng',2):LEXRAW['能'],('shei',2):LEXRAW['谁'],('dei',3):'t e i ↓'}
def sound(b,t):
    if (b,t) in PH:return PH[b,t]
    if b=='er' and t==5:return LEXRAW['儿']
    if (b,t) in SOUND and (t==5 or LEXRAW[SOUND[b,t]].count(SIGN[t])==1):return LEXRAW[SOUND[b,t]] if t!=5 else re.sub(' *[→↗↓↘]','',LEXRAW[SOUND[b,t]])
    for o in (4,1,2,3):
        if (b,o) in SOUND:return ' '.join(re.sub('[→↗↓↘]',SIGN[t],LEXRAW[SOUND[b,o]]).split())
def cut(x,L):
    i=0;o=[]
    while i<len(x):
        n=next((n for n in range(min(max(LONG,40),len(x)-i),1,-1) if x[i:i+n] in L),1);o.append(x[i:i+n]);i+=n
    return o
def same(w,ph,P):
    """Do these sounds say these syllables? A tone may be missing on either side; 一, 不 and 儿 change theirs."""
    want=[sound(*p) for p in P]
    if None in want or ph is None:return True
    if ph.translate(ARROW).replace(' ','')!=''.join(x.translate(ARROW).replace(' ','') for x in want):return w in('儿','哦','嗯','哟','唔')or len(w)>1 and w[-1]=='儿'
    q=[x for x in ph.split() if x in '→↗↓↘'];need=[(c,SIGN[t]) for c,(b,t) in zip(w,P) if t!=5]
    if len(q)!=len(need):return len(q)!=len(w) or all(c=='儿' or t==5 or a==SIGN[t] for a,c,(b,t) in zip(q,w,P))
    return all(a==b for a,(c,b) in zip(q,need))
def flow(t,P):
    """The tones as they are said: of two third tones in a row the first becomes a second one, inside a word first, then from word to word as long as
    the next syllable is still a third (wó hén hǎo stays wǒ hén hǎo). 一 and 不 come from the game with the tone they have there."""
    H=[c for c in t if HAN.match(c) or c.isdigit()]
    if len(H)!=len(P):return P
    T=[p[1] for p in P];i=0
    for x in re.findall('[\u4e00-\u9fff0-9]+',t):
        W0=[];j=i
        for w in jieba.cut(x):W0.append((j,j+len(w)));j+=len(w)
        for a,b in W0:
            full=T[a:b]
            for k in range(b-2,a-1,-1):
                if T[k]==3 and (T[k+1]==3 or full[k+1-a]==3 and b-a==3 and k==a and t and ''.join(H[a:a+2]) in LEX and ''.join(H[a+1:b]) not in LEX):T[k]=2
        for (a,b),(c,_) in reversed(list(zip(W0,W0[1:]))):
            if T[b-1]==3 and T[c]==3:T[b-1]=2
        i=j
    return [(b,t) for (b,_),t in zip(P,T)]
def voice(s,P):
    """Clauses of s that need FIX: {clause: sounds}."""
    out={};i=0;L=ChainFix
    if sum(bool(PLAIN.match(c)) for c in s)!=len(P):return out
    for x in re.findall(PLAIN.pattern+'+',s):
        p=P[i:i+len(x)];i+=len(x);j=0;ph=[];bad=False
        for w in cut(x,L):
            q=p[j:j+len(w)];g=L.get(w)
            if same(w,g,q):ph.append(g or ' '.join(filter(None,(sound(*y) for y in q))))
            else:
                bad=True
                for k,(c,(b,t)) in enumerate(zip(w,q)):
                    ph.append(sound(b,t))
            j+=len(w)
        if bad:out[x]=' '.join(ph)
    return out
PLAIN=re.compile('[\u3400-\u9fff]');ChainFix=collections.ChainMap(FIX,LEXRAW)
SAY={t:say(t,v) for t,v in W.items()};mute=[t for t,s in SAY.items() if not s[0]]
if mute:print('no character for',' '.join(mute))
SAY={t:s for t,s in SAY.items() if s[0]};odd={t:s for t,s in SAY.items() if s[1]}
print(len(W),'texts,',len(odd),'with a reading put right')
NEED={}
for turn in range(4):
    new={}
    for t,(s,c) in SAY.items():
        if t[:2] in('E:','P:'):continue
        for x,ph in voice(s,flow(*(lambda x:(x,wanted(x,W[t][0])))(split(t)[1] if t[:2]!='L:' else W[t][2]))).items():new[x]=ph;NEED.setdefault(t,set()).add(x)
    if not new:break
    FIX.update(new)
print(len(FIX),'clauses the voice would misread, in',len(NEED),'texts')
# DUMP=/path keeps what the voice is told for every text; AGAIN=/path records the texts listed there again.
if os.environ.get('DUMP'):json.dump({t:sorted((x,FIX[x]) for x in L) for t,L in NEED.items()},open(os.environ['DUMP'],'w'),ensure_ascii=False)
if '--voice' in sys.argv:
    for x,ph in FIX.items():print(x,ph)
if '--check' in sys.argv:
    for t,(s,c) in odd.items():print(t,W[t][0],s)
    sys.exit()
old,idx=clips_of(OUT);rd,_=clips_of(RA,'zh');re_,_=clips_of(RA,'en');clips=dict(old);todo=[]
# OLD=/path/to/the/previous/words.json: what is read differently since then is recorded again.
OLD=os.environ.get('OLD');again=set()
if os.environ.get('VOICE'):
    again={gen.fnv(t) for t in NEED}
    for k in again:clips.pop(k,None);(idx or {'c':{}})['c'].pop(k,None)
if os.environ.get('AGAIN'):
    again|={gen.fnv(t) for t in json.load(open(os.environ['AGAIN']))}
    for k in again:clips.pop(k,None);(idx or {'c':{}})['c'].pop(k,None)
if OLD:
    O=json.load(open(OLD));again|={gen.fnv(t) for t in SAY if t in O and t[:2]!='P:' and say(t,O[t])[0]!=SAY[t][0]};print(len(again),'read differently now')
    for k in again:clips.pop(k,None);(idx or {'c':{}})['c'].pop(k,None)
for t,(s,c) in SAY.items():
    k=gen.fnv(t)
    if k in clips:continue
    if split(t)[0]=='E' and gen.fnv(s) in re_:clips[k]=re_[gen.fnv(s)]
    elif not split(t)[0] and not c and s==t and k in rd:clips[k]=rd[k]
    else:todo.append((k,s,split(t)[0]))
# Finished clips can be kept in a folder (REC=/path), so that a run cut short goes on where it was.
REC=os.environ.get('REC');mine=lambda k:f'{REC}/{k}'
if REC:
    for x in todo:
        if os.path.exists(mine(x[0])) and not(x[0] in again and os.path.getmtime(mine(x[0]))<os.path.getmtime(OLD)):clips[x[0]]=open(mine(x[0]),'rb').read()
    todo=[x for x in todo if x[0] not in clips]
print(len(todo),'to record',flush=True)
WOMAN=gen.ZH_SID
def one(x):
    if x[2]=='E':return x[0],gen.synth(('en',x[1]))[2]
    gen.ZH_SID=WHO.get(x[2],WOMAN);return x[0],gen.synth(('zh',x[1]))[2]
if todo:
    if EXTRA or FIX:
        import tempfile;D=tempfile.mkdtemp()
        for f in os.listdir(M):
            if f!='lexicon-zh.txt':os.symlink(os.path.abspath(M+'/'+f),D+'/'+f)
        own={**{c:' '.join(p.split()) for c,p in EXTRA.items()},**FIX}
        open(D+'/lexicon-zh.txt','w',encoding='utf-8').write(''.join(l for l in open(M+'/lexicon-zh.txt',encoding='utf-8') if l.split(' ')[0] not in own and l.strip())+'\n'.join(['']+[f'{c} {p}' for c,p in own.items()])+'\n');M=D
    lex=gen.lexicon(M,[x[1] for x in todo])
    with Pool(os.cpu_count(),initializer=gen.init,initargs=(M,lex)) as pool:
        for i,(k,b) in enumerate(pool.imap_unordered(one,todo,chunksize=4)):
            if b:
                clips[k]=b
                if REC:open(mine(k),'wb').write(b)
            else:print('nothing recorded for',{x[0]:x[1] for x in todo}[k])
            if i%500==0:print(i,flush=True)
os.makedirs(OUT,exist_ok=True);packs=idx['packs'] if idx else [];c=idx['c'] if idx else {};cur=bytearray()
def flush():
    global cur
    if cur:
        f='p%02d-%s.bin'%(len(packs),gen.fnv(bytes(cur).hex()[:4096]+str(len(cur))));open(f'{OUT}/{f}','wb').write(cur);packs.append({'f':f,'n':len(cur)});cur=bytearray()
for k in sorted(clips):
    if k in c:continue
    if len(cur)+len(clips[k])>4<<20:flush()
    c[k]=[len(packs),len(cur),len(clips[k])];cur+=clips[k]
flush();json.dump({'packs':packs,'c':c},open(OUT+'/index.json','w'),separators=(',',':'))
print(len(c),'clips,',len(packs),'packs,',round(sum(p['n'] for p in packs)/1e6,1),'MB')
