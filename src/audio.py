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
def spoken(t,py):
    """The text to give to the voice, and which characters were replaced."""
    P=[syl(x) for x in re.findall(r"[^\s'’·,，/]+",py)]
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
SAY={t:say(t,v) for t,v in W.items()};mute=[t for t,s in SAY.items() if not s[0]]
if mute:print('no character for',' '.join(mute))
SAY={t:s for t,s in SAY.items() if s[0]};odd={t:s for t,s in SAY.items() if s[1]}
print(len(W),'texts,',len(odd),'with a reading put right')
if '--check' in sys.argv:
    for t,(s,c) in odd.items():print(t,W[t][0],s)
    sys.exit()
old,idx=clips_of(OUT);rd,_=clips_of(RA,'zh');re_,_=clips_of(RA,'en');clips=dict(old);todo=[]
# OLD=/path/to/the/previous/words.json: what is read differently since then is recorded again.
OLD=os.environ.get('OLD');again=set()
if OLD:
    O=json.load(open(OLD));again={gen.fnv(t) for t in SAY if t in O and t[:2]!='P:' and say(t,O[t])[0]!=SAY[t][0]};print(len(again),'read differently now')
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
    if EXTRA:
        import tempfile;D=tempfile.mkdtemp()
        for f in os.listdir(M):
            if f!='lexicon-zh.txt':os.symlink(os.path.abspath(M+'/'+f),D+'/'+f)
        open(D+'/lexicon-zh.txt','w',encoding='utf-8').write(open(M+'/lexicon-zh.txt',encoding='utf-8').read().rstrip('\n')+'\n'+''.join(f'{c} {" ".join(p.split())}\n' for c,p in EXTRA.items()));M=D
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
