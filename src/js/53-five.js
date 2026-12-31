/* ---------- the five-minute day ----------
   The first opening of a day leads through a few reviews, some new words and one short game to an end that is meant: what was learned, and one
   line of a story that goes on tomorrow. Leaving in between keeps the place; the journal goes on from there. */
const fresh5=()=>({d:dkey(0),s:0}),five=()=>G.five?.d==dkey(0)?G.five:(G.five=fresh5()),fiveDone=()=>G.five?.d==dkey(0)&&G.five.s>3;
const fiveRow=s=>`<div class="five9">${['🔁','✨','🎮','📖'].map((e,i)=>`<span class="${i<s?'was':i==s?'now':''}">${i<s?'✓':e}</span>`).join('')}</div>`;
/* The new words of the day, eight unless changed on the start screen. In time every word of the encyclopedia comes up here, so none waits to be looked for:
   those of this stage first, then what earlier ones left, then later ones; general words (the most frequent first) take turns with those of a topic. */
const unmet8=w=>DICT[w]&&!readable(w),GRP9=4;
/* A sentence with the word in it, where the card has no picture and no sentence of its own. */
const example9=w=>{const e=ENTRY[w];return e&&!PHK[w]&&!picOf(w)&&e[3]?.split(' ').includes(w)?lineEn(e[3],e[4]):''};
function newWords(n=G.rset.nw){const a=ORDER.indexOf(G.stage),far=s=>{const d=a-ORDER.indexOf(s.st);return d<0?20-d:d},no=s=>+s.k.replace(/\D/g,'')||0,left=ok=>shuffle(PEDIA.sets.filter(ok)).sort((x,y)=>far(x)-far(y)||(isCommon(x)?no(x)-no(y):0)).flatMap(s=>s.items.map(e=>e[0]).filter(unmet8).slice(0,2)),
 C=left(s=>s.sh==COMMON),T=left(s=>!isCommon(s)||s.sh==REGS8),mix=[];for(let i=0;i<Math.max(C.length,T.length);i++)mix.push(...[C[i],T[i]].filter(Boolean));
 const /* a stage ends before its last words are known: they follow here */own=[...shuffle(stageWords()),...ORDER.slice(0,Math.max(0,a)).reverse().flatMap(k=>shuffle(Object.values(STAGES[k].words||{}).flat()))].filter(unmet8),first=[...focusNew().slice(0,Math.ceil(n/4)),...phrNew().filter(unmet8).slice(0,1),...own.slice(0,1)];return [...new Set([...first,...mix,...own,...left(s=>s.sh==SAYS9)])].slice(0,n)}
/* Short games only. Listening and sentences take turns with the ones that are due. */
const SHORT9='pairs odd spot domino tones search chain dish radio slang type build'.split(' ');
function fiveGame(){const n=Object.keys(G.days).length;if(G.stage=='baby')return n%2?'listen':'pairs';if(n%3<2)return n%3?'make':'listen';const L=SHORT9.filter(k=>ready(k)&&(found1(k)||TRYALL)&&(!calm()||'pairs odd spot build'.includes(k)));return shuffle(L).sort((a,b)=>(G.best?.[a]?.due||0)-(G.best?.[b]?.due||0))[0]||'listen'}
async function fiveDay(){const F=five();if(!F.s)F.s=1;
 if(F.s==1){await scene('today',async()=>{art('dayat',null,'✨|'+skyHour());/* In groups of four, each asked right after. The list is kept, so that leaving in between loses nothing. */if(!F.w){const g=F.co=coNext()?.k,W=coWords(COK[g]);F.w=newWords(Math.max(0,G.rset.nw-W.length)).filter(w=>!W.includes(w))}F.r=F.r||newRads();save();if(F.co&&!G.co[F.co]&&!await coDay(COK[F.co]))return;artH=0;art('dayat',null,'✨|'+skyHour());const N=F.w.length,top=w=>`${fiveRow(1)}<div class="score"><span></span><span>${F.w.indexOf(w)+1}/${N}</span></div>`;
   for(F.g=F.g||0;F.g<N;F.g+=GRP9){const W=F.w.slice(F.g,F.g+GRP9),miss=new Set();save();for(const w of W){if(taught(w))continue;ANS=null;if(!G.mute)speak(w);await tell(top(w)+card(w)+example9(w));if(stageWords().includes(w)){met(w);G.sk[w].in=1;G.fresh=(G.fresh||0)+1}else teach(w)}
    const L=shuffle(W);while(L.length){const w=L.shift(),{right,show}=await tileAsk(w,false,fiveRow(1),miss);save();if(right){$('body').innerHTML=fiveRow(1)+show;await dwell(w)}else{miss.add(w);L.push(w);await tell(fiveRow(1)+show)}}}await radDay(F);F.s=2;save()});if(F.s<2)return}
 if(F.s==2){const k=F.k=F.k||fiveGame(),n=G.best?.[k]?.n||0;await playGame(k);if((G.best?.[k]?.n||0)==n)return;F.s=3;save()}
 if(F.s==3)return scene('today',async()=>{art('dayat',stage().look,'|'+skyHour());const W=newSince();recapped(W);F.s=4;save();ANS=null;
   await tell(`<div class="reveal hello10"><b>${qz('今天 完成 了 ！','Done for today!')}</b><p class="fire10">🔥 ${streak()}-day streak</p>${F.of?`<p>${F.first} of ${F.of} right the first time</p>`:''}<p>You’ve seen <b class="n9">${knownN()}</b> words${W.length?`, ${W.length} of them new`:''}</p></div>${F.co&&G.co[F.co]?`<p class="can8c">✓ You can now ${esc(you8(COK[F.co].can))}</p>`:''}${weekRow()}${chips(W.slice(-9))}`,'Next');await tale()}).then(revDot)}

/* ---------- recap ----------
   After a dozen new words (rc marks those already shown), between two scenes: the words, how many are known in all, and a very quick recall of some. */
const RECAP=12,recapped=W=>{for(const w of W)G.sk[w].rc=1},knownN=()=>Object.keys(G.sk).filter(w=>DICT[w]&&taught(w)).length;
const newSince=()=>Object.keys(G.sk).filter(w=>DICT[w]&&!basic(w)&&taught(w)&&!G.sk[w].rc).sort((a,b)=>(G.sk[a].f||0)-(G.sk[b].f||0));
if(!G.rc){recapped(newSince());G.rc=1}
const recapDue=()=>!window.noSuggest&&!$('scene').classList.contains('on')&&!$('sheet').classList.contains('on')&&newSince().length>=RECAP;
const chips=W=>W.length?`<div class="chips9">${W.map(w=>`<div>${qz(w)}<span class="py">${pyHTML(DICT[w][0])}</span></div>`).join('')}</div>`:'';
const recap=()=>scene('today',async()=>{const W=newSince().slice(0,20);recapped(W);save();$('scene').classList.add('noart');ANS=0;
 const later=await ask(`<div class="reveal hello10 rec9"><b>${W.length} new words</b><p>You’ve seen <b class="n9">${knownN()}</b> words</p></div>${chips(W)}`,[['Not now',1,'tile']],{bar:'<button class="btn red wide" data-next>Quick recall</button>',cls:'alt9',menu:1});if(later)return;
 const L=shuffle(W).slice(0,6),miss=new Set();let n=0;for(const [i,w] of L.entries()){const top=`<div class="score"><span></span><span>${i+1}/${L.length}</span></div>`,{right,show}=await tileAsk(w,false,top,miss);save();if(right){n++;$('body').innerHTML=top+show;await dwell(w)}else await tell(top+show)}
 toast(`${n} of ${L.length} right`)});

/* ---------- the story ----------
   PEDIA.story: every day ends on one line of it, every seventh day in a row opens the chapter those lines led to. What was opened stays.
   After the last chapter it starts again and is listened to, with the text on request. G.tale: c chapters opened, i lines shown since. */
const TALE9=PEDIA.story,WEAR9=TALE9.filter(c=>c.wear).map(c=>[c.wear,DICT[c.wear][1].split('; ')[0]]),extras9=()=>[...EXTRAS,...WEAR9.filter(x=>G.wear?.includes(x[0]))];
const taleLines=(L,cls='')=>`<div class="tale9 ${cls}">${L.map(([z,e])=>`<p>${qz(z)}<span class="nb9"><button class="ic" data-line="${plain(z)}" data-who="A" aria-label="Listen">${I.spk}</button>${enBtn(e)}</span></p>`).join('')}</div>`;
const taleHead=(C,n)=>`<div class="score"><span>${qz('九 号 的 灯','The light at number nine')}</span><span>${n}</span></div>${C?`<h2 class="th19">${qz(C.zh,C.en)}</h2>`:''}`;
async function taleShow(L,head,ear,label='Next',cls=''){ANS=null;if(ear)await heard(L.map(x=>[x[0]]),()=>ask(head+earBox(),[],{bar:`<button class="btn red wide" data-next>${label}</button>`}));else await ask(head+taleLines(L,cls),[],{bar:`<button class="btn red wide" data-next>${label}</button>`}).catch(e=>{if(e!==LEFT)throw e;quit9=true})}
async function tale(){const T=G.tale=G.tale||{c:0,i:0},today=dkey(0);if(T.d==today)return;T.d=today;const no=T.c%TALE9.length,C=TALE9[no],ear=T.c>=TALE9.length&&!G.mute&&!quiet9,n=streak(),days=n%7||7;artH=0;
 const dots=`<div class="dots9" role="img" aria-label="${days} of 7 days to the next chapter">${Array.from({length:7},(_,i)=>`<i class="${i<days?'on':''}">${i==6?'📖':''}</i>`).join('')}</div>`;
 if(n%7){const i=Math.min(T.i,5);T.i=Math.min(6,T.i+1);save();art('nine8',null,{n:no,pic:'🌙'});await taleShow(C.d.slice(Math.max(0,i-1),i+1),taleHead(null,'')+dots,ear,'Until tomorrow','last9');return}
 T.c++;T.i=0;save();$('scene').classList.add('noart');try{await taleShow(C.d,taleHead(C,`${no+1}/${TALE9.length}`)+dots,ear,'Next','all9')}finally{$('scene').classList.remove('noart')}
 for(const k of [0,3]){artH=0;art('nine8',null,{n:no,pic:C.pic});await taleShow(C.L.slice(k,k+3),taleHead(C,''),ear)}
 ANS=0;const a=await ask(taleHead(C,'')+lineEn(...C.q),shuffle([0,1,2]).map(i=>[zt(plain(C.a[i])),i,'tile']),{cls:'opts zhs mid one9',leave:false});await mark(a===0,'',lineEn(...C.q)+`<div class="line sm">${zt(plain(C.a[0]))}</div>`);
 if(C.wear&&!G.wear?.includes(C.wear)){(G.wear=G.wear||[]).push(C.wear);save();artH=0;art('gift',null,C.wear);ANS=1;const on=await ask(`<div class="reveal"><b>${qz(C.wear)}</b><div class="py">${pyHTML(DICT[C.wear][0])}</div><p>${esc(DICT[C.wear][1].split('; ')[0])}</p></div>`,[['Put it on',1,'tile'],['Keep it for later',0,'tile']],{leave:false,cls:'opts'});if(on){G.look=G.look||{...LOOK0,x:[]};G.look.x.push(C.wear);wearLook();save()}}}
const taleShelf=()=>{const n=Math.min(G.tale?.c||0,TALE9.length);return n?`<h3>${qz('故事')} <span>The light at number nine</span></h3><div class="sets">${TALE9.slice(0,n).map((c,i)=>nCard(`data-tale="${i}"`,c.pic,c.zh,c.en,1,1)).join('')}</div>`:''};
function talePage(i){const C=TALE9[i];page(`<h2>${C.pic} ${qz(C.zh)}</h2><p class="mute">${esc(C.en)}</p>${taleLines([...C.d,...C.L])}`,bookHome)}
/* The old house at night, its one light on the third floor. */
ARTS.nine8=(c,W,H,{n=0,pic})=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#171c3a');g.addColorStop(1,'#4a3d66');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';for(let i=0;i<30;i++)c.fillRect((i*83+n*31)%W,(i*47+9)%(H*.6),2,2);c.fillStyle='#ffe9a0';c.beginPath();c.arc(W*.86,H*.24,H*.09,0,7);c.fill();
 const h=H*.8,x=W*.12,w=Math.min(W*.36,h*.85),y=H-h;c.fillStyle='#2a2438';c.fillRect(x,y,w,h);poly(c,[[x-w*.12,y+4],[x+w*.12,y-H*.1],[x+w*.88,y-H*.1],[x+w*1.12,y+4]],'#1c1828');for(let r=0;r<3;r++)for(let q=0;q<3;q++){const on=r==0&&q==1,X=x+w*(.12+q*.29),Y=y+h*(.1+r*.29);if(on)glow(c,X+w*.09,Y+h*.09,H*.3,'255,214,120',.6);rr(c,X,Y,w*.18,h*.17,2,on?'#ffd977':'#3f3856');c.fillStyle='#2a2438';c.fillRect(X+w*.08,Y,w*.02,h*.17)}rr(c,x+w*.41,H-h*.2,w*.18,h*.2,2,'#7a3a22');
 c.fillStyle='#120f1c';c.fillRect(0,H-5,W,5);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.font=`${Math.min(96,H*.42)}px sans-serif`;c.fillText(pic,W*.72,H*.62)};
ARTS.gift=(c,W,H,it)=>{const g=c.createRadialGradient(W/2,H*.5,10,W/2,H*.5,W*.6);g.addColorStop(0,'#fff3c4');g.addColorStop(1,'#e8893c');c.fillStyle=g;c.fillRect(0,0,W,H);const s=H/108,L=myLook();c.save();c.translate(W/2,H-46*s);c.scale(s*.9,s*.9);bust(c,0,0,1,{...L,ex:[...(L.ex||[]),it]});c.restore()};

/* What comes with a chapter, on the portrait and on the small figure. */
const bell9=(c,x,y,r)=>{c.fillStyle='#f2c230';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#8a6410';c.fillRect(x-r*.6,y+r*.1,r*1.2,r*.22);c.beginPath();c.arc(x,y+r*.5,r*.22,0,7);c.fill()};
const flower9=(c,x,y,r,k,m)=>{c.fillStyle=k;for(let i=0;i<8;i++){c.beginPath();c.ellipse(x+Math.cos(i*.785)*r*.75,y+Math.sin(i*.785)*r*.75,r*.42,r*.26,i*.785,0,7);c.fill()}c.fillStyle=m;c.beginPath();c.arc(x,y,r*.42,0,7);c.fill()};
const lamp9=(c,x,y,r)=>{c.strokeStyle='#7a5230';c.lineWidth=r*.16;c.beginPath();c.moveTo(x-r*.9,y-r*1.7);c.lineTo(x,y-r*1.9);c.lineTo(x,y-r);c.stroke();glow(c,x,y,r*2.2,'255,170,90',.5);c.fillStyle='#d8352a';c.beginPath();c.ellipse(x,y,r*1.05,r*.9,0,0,7);c.fill();c.fillStyle='#f2c230';c.fillRect(x-r*.5,y-r,r,r*.2);c.fillRect(x-r*.5,y+r*.8,r,r*.2)};
const brolly9=(c,x,y,r)=>{c.strokeStyle='#5a4030';c.lineWidth=r*.07;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+r*1.5);c.stroke();c.fillStyle='#22262e';c.beginPath();c.arc(x,y,r,Math.PI,0);for(let i=3;i>=0;i--)c.quadraticCurveTo(x-r+(i+.5)*r/2+0,y-r*.16,x-r+i*r/2,y);c.fill()};
function won9Face(c,X,L){const has=w=>X.includes(w);if(has('铃铛')){rr(c,-20,9,40,6,3,'#c8281f');bell9(c,0,19,7)}if(has('领带'))poly(c,[[-5,14],[5,14],[3,21],[8,44],[0,52],[-8,44],[-3,21]],'#2f5aa8');
 if(has('草帽')){c.fillStyle='#e3bf6a';c.beginPath();c.ellipse(0,-34,44,10,0,0,7);c.fill();c.beginPath();c.moveTo(-25,-35);c.quadraticCurveTo(-24,-64,0,-64);c.quadraticCurveTo(24,-64,25,-35);c.fill();c.fillStyle='#c8433a';c.fillRect(-25,-42,50,6)}
 if(has('耳机')){c.strokeStyle='#333a44';c.lineWidth=5;c.beginPath();c.arc(0,-16,32,Math.PI*1.03,-.1);c.stroke();rr(c,-38,-24,11,22,5,'#c8281f');rr(c,27,-24,11,22,5,'#c8281f')}
 if(has('花环'))for(let i=0;i<7;i++){const a=Math.PI*(1.12+i*.127);flower9(c,Math.cos(a)*29,-14+Math.sin(a)*30,7.5,['#e07aa0','#fff','#f2b632'][i%3],i%3==1?'#f2b632':'#fff3c0')}
 if(has('小胡子')){c.fillStyle=L.hair;c.beginPath();c.moveTo(0,-4);c.quadraticCurveTo(-6,-9,-14,-3);c.quadraticCurveTo(-7,1,0,-1);c.quadraticCurveTo(7,1,14,-3);c.quadraticCurveTo(6,-9,0,-4);c.fill()}
 if(has('太阳花'))flower9(c,21,-34,12,'#f2b632','#6b4423');if(has('雨伞'))brolly9(c,38,-40,30);if(has('灯笼'))lamp9(c,42,14,12)}
function won9Small(c,X,back,L){const has=w=>X.includes(w);if(has('铃铛')&&!back){rr(c,-6,-31,13,2.4,1,'#c8281f');bell9(c,3,-27,2.6)}if(has('领带')&&!back)poly(c,[[1,-31],[5,-31],[4,-28],[6,-19],[3,-16],[0,-19],[2,-28]],'#2f5aa8');
 if(has('草帽')){c.fillStyle='#e3bf6a';c.beginPath();c.ellipse(0,-46,18,4,0,0,7);c.fill();c.beginPath();c.arc(0,-46,10,Math.PI,0);c.fill();c.fillStyle='#c8433a';c.fillRect(-10,-49,20,2.4)}
 if(has('耳机')){c.strokeStyle='#333a44';c.lineWidth=2.2;c.beginPath();c.arc(0,-40,12.5,Math.PI,0);c.stroke();rr(c,-4,-42,6,9,2.5,'#c8281f')}
 if(has('花环'))for(let i=0;i<6;i++)flower9(c,-10+i*4,-47-Math.sin(i/5*Math.PI)*4,3,['#e07aa0','#fff','#f2b632'][i%3],'#fff3c0');
 if(has('小胡子')&&!back){c.fillStyle=L.hair;rr(c,3,-34.5,8,2.2,1,L.hair)}if(has('太阳花'))flower9(c,-7,-49,4.6,'#f2b632','#6b4423');if(has('雨伞'))brolly9(c,13,-52,14);if(has('灯笼'))lamp9(c,16,-16,5)}
