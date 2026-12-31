/* ---------- listening and making sentences ----------
   PEDIA.sent holds phrases, sentences and dialogues for each stage of life. Two games share them and go up in steps:
   Listen: a word, a phrase, a sentence to rebuild, a dialogue with a question, a sentence to write down. What was said can be read once it was heard.
   Make sentences: put the words in order, fill in the missing one, write it whole. */
const SENT9=[],PHR9=[],DLG9=[];for(const st in PEDIA.sent){const S=PEDIA.sent[st],a=ORDER.indexOf(st);for(const [z,e] of S.p)PHR9.push({z,e,a});for(const [z,e,alt,gap,no] of S.s)SENT9.push({z,e,a,alt:alt.replace(/\//g,'|'),gap,no});for(const d of S.d)DLG9.push({...d,A:d.a,z:d.L.map(l=>l[1]).join(' '),e:d.en,a})}
/* Recordings are listed with their punctuation, which a line on the screen may have lost. */
const SENTS=[...[...PHR9,...SENT9].map(x=>[x.z]),...DLG9.flatMap(d=>d.L.map(([w,z])=>w=='A'?[z]:[w,z]))];
for(const z of [...RADIO9,...PEDIA.typed.map(t=>t[0]),...SENTS.filter(x=>!x[1]).map(x=>x[0])])LINES[bare(z)]=z.replace(/ /g,'');

/* Says a line and waits until it is over. Another line, or leaving, ends the wait. */
let said9=0;
async function sayLine(z,who=''){if(quit9)return false;const id=++said9;await speak(z.replace(/ /g,''),who=='A'?'':who);const on=aud&&!aud.paused&&!aud.ended,t0=Date.now(),most=(on?14:bare(z).length*.32+.6)/RATE()*1000*PACE;while(id==said9&&Date.now()-t0<most&&(!on||!aud.ended&&!aud.paused))await new Promise(r=>setTimeout(r,60));return id==said9}
const hush=()=>{said9++;aud?.pause();try{speechSynthesis.cancel()}catch(e){}};
/* What is played on the screen now: lines [z, who], and the text that shows once they were heard. */
let HEAR=null;
async function hearAll(){const h=HEAR;if(!h)return;document.querySelector('.ear9')?.classList.add('on');for(const [z,w] of h.L){if(!await sayLine(z,w)||HEAR!=h)return;if(h.L.length>1)await new Promise(r=>setTimeout(r,320*PACE))}
 if(HEAR==h){h.done=true;document.querySelector('.ear9')?.classList.remove('on');const b=document.querySelector('[data-seen]');if(b)b.disabled=false}}
/* What one says when something was not understood: it is said, then the line comes again, as it was or more slowly. It costs nothing. */
const HELP9=['请再说一遍','请说慢一点'],helpRow=(z='',who='')=>{const L=HELP9.filter(w=>DICT[w]&&taught(w));return L.length?`<div class="hlp9">${L.map(w=>`<button data-help="${w}" ${z?`data-z="${plain(z)}" data-who="${who}"`:''} lang="zh-CN">${w}</button>`).join('')}</div>`:''};
let slowSeen9=false;   // for the tests
async function helpSay(b){const w=b.dataset.help,z=b.dataset.z,h=HEAR;hush();b.classList.add('on');const slow=w==HELP9[1];usedP(w);save();const was=said9;await sayLine(w+'。');if(said9!=was+1||!b.isConnected)return;slow9=slow?.7:1;if(slow)slowSeen9=true;try{if(z)await sayLine(z,b.dataset.who);else if(h&&HEAR==h)await hearAll()}finally{slow9=1;b.classList.remove('on')}}
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-help]');if(b)helpSay(b)});
/* The two are met before the first time something has to be understood by ear. */
async function meetHelp(){if(G.stage=='baby'||window.noSuggest)return;for(const w of HELP9)if(!taught(w)){artH=0;$('scene').classList.add('noart');ANS=null;speak(w);await tell(phrCard(w),'Next');ANS=null;await tell(phrTalk(PHK[w],true),'Next');met(w);teach(w);G.sk[w].in=1}$('scene').classList.remove('noart');save()}
const earBox=(text=true)=>`<div class="ear9"><button data-hear aria-label="Listen">${I.spk}</button></div><div class="ctl9">${dial()}${text?`<button class="en" data-seen ${HEAR?.done?'':'disabled'}>Text</button>`:''}</div>${helpRow()}<div id="seen9" hidden></div>`;
const seenText=h=>h.L.map(([z,w])=>`<p class="${w&&w!='A'?'two9':''}">${qz(z)}</p>`).join('');
$('body').addEventListener('click',e=>{if(!HEAR)return;if(e.target.closest('[data-hear]'))hearAll();else if(e.target.closest('[data-seen]')){const o=$('seen9');if(!o.innerHTML)o.innerHTML=seenText(HEAR);o.hidden=!o.hidden;HEAR.seen=true;e.target.closest('[data-seen]').classList.toggle('on',!o.hidden)}});
async function heard(L,fn){const h=HEAR={L,done:false,seen:false};$('scene').classList.add('noart');hearAll();try{const r=await fn();return {r,seen:h.seen}}finally{HEAR=null;hush();$('scene').classList.remove('noart')}}

/* Words to put in order: tap to add, tap again to take back. */
let ORD=null;
function ordShow(){const q=ORD;$('ordA').innerHTML=q.on.map(i=>`<button data-od="${i}">${esc(q.T[i])}</button>`).join('')||'<span></span>';$('ordB').innerHTML=q.T.map((t,i)=>`<button data-od="${i}" ${q.on.includes(i)?'class="gone" disabled':''}>${esc(t)}</button>`).join('')}
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-od]');if(!b||!ORD)return;const i=+b.dataset.od,k=ORD.on.indexOf(i);k<0?ORD.on.push(i):ORD.on.splice(k,1);ordShow()});
async function askOrder(top,x,more=[]){const T=x.z.split(' ').filter(w=>/[\u4e00-\u9fff0-9]/.test(w));let M=shuffle([...T,...more]);while(T.length>1&&M.slice(0,T.length).join()==T.join())M=shuffle(M);const q=ORD={T:M,on:[],z:T};ANS=null;
 try{const p=ask(top+'<div class="ord9"><div id="ordA" lang="zh-CN"></div><div id="ordB" lang="zh-CN"></div></div>',[],{bar:'<button class="btn red wide" data-next>Check</button>',idk:1});ordShow();fit(false);if(await p===NOPE)q.on=[];const got=q.on.map(i=>q.T[i]);return {ok:typeRight({zh:x.z,alt:x.alt||'',got}),got:got.join('')}}finally{ORD=null}}

/* How well each line is known, and the step to go on with: the first one not yet done well twice. */
const s9=k=>G[k]=G[k]||{at:{},w:[]},pick9=(k,P,n,step)=>{const D=s9(k).at,a=Math.max(1,ORDER.indexOf(G.stage));return P.filter(x=>x.a<=a).map(x=>[(D[step+bare(x.z)]||0)*40+Math.min(8,strange(x.z).length)*6+(a-x.a)*2+Math.random()*5,x]).sort((p,q)=>p[0]-q[0]).slice(0,n).map(p=>p[1])};
const credit=(k,step,x,ok,plain1=true)=>{const D=s9(k).at,i=step+bare(x.z);D[i]=ok?plain1?Math.min(5,(D[i]||0)+1):D[i]||0:0;if(ok&&plain1)for(const w of new Set(x.z.split(' ')))if(DICT[w]&&G.sk[w])usedP(w);save()};
async function learnFirst(x,most=2){for(const w of [...new Set(strange(x.z))].slice(0,most)){ANS=null;await tell(card(w));teach(w)}}
async function stepsOf(k,title,L){const W=s9(k).w,go=Math.max(0,L.findIndex((_,i)=>(W[i]||0)<2)),at=L.every((_,i)=>W[i]>1)?L.length-1:go;ANS=at;artH=0;art('game',null,ARCADE[k].pic);return ask(`<div class="line sm">${qz(...title)}</div>`,L.map(([z,e],i)=>[`<span class="st9 ${i==at?'now':''}"><b lang="zh-CN">${esc(z.replace(/ /g,''))}</b><small>${esc(e)}</small>${W[i]>1?'<i>✓</i>':''}</span>`,i,'tile']),{cls:'opts steps9',menu:1})}
const step9=(k,step,n,of)=>{if(n>=of*.8)s9(k).w[step]=(s9(k).w[step]||0)+1;save()};
const full9=(x,r)=>typedCard(x.z,r||{ok:true})+`<p class="mean9">${esc(x.e)}</p>`;

/* Words that sound alike: the same syllables in other tones first, then a shared beginning or end. */
const cutSyl=s=>{const m=/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*)$/.exec(pyAbc(s));return [m[1]||'',m[2]]};
function soundAlike(w,n=3){const mine=DICT[w][0].split(/\s+/),me=mine.map(cutSyl),key=pyNum(DICT[w][0]),out=[],used1=new Set([key]);
 const L=Object.keys(G.sk).filter(x=>DICT[x]&&readable(x)&&x!=w&&x.length==w.length&&HAN.test(x)).map(x=>{const S=DICT[x][0].split(/\s+/);if(S.length!=mine.length)return [0,x];let s=0;S.forEach((y,i)=>{const [a,b]=cutSyl(y);s+=a==me[i][0]&&b==me[i][1]?4:b==me[i][1]?1.6:a==me[i][0]?1:0});return [s+Math.random()*.8,x]}).sort((a,b)=>b[0]-a[0]);
 for(const [,x] of L){const k=pyNum(DICT[x][0]);if(out.length<n&&!used1.has(k)){used1.add(k);out.push(x)}}
 for(const x of near(w,()=>true,1))if(out.length<n&&!used1.has(pyNum(DICT[x][0]))){used1.add(pyNum(DICT[x][0]));out.push(x)}return out}
/* The same phrase with one word changed for another of its kind that was met before: what to listen for is that one word. */
const kindOf=w=>[...Object.values(STAGES).flatMap(s=>Object.values(s.words||{})).filter(g=>g.includes(w)).flat(),...(setOf(w)?.items.map(e=>e[0])||[])];
function swapOne(z,n=3){const W=z.split(' '),out=[],seen9=new Set([bare(z)]),L=shuffle(W.map((w,i)=>[w,i]).filter(([w])=>DICT[w]&&HAN.test(w)&&!'的 了 吗 呢 吧 在 是 很 不'.includes(w)).flatMap(([w,i])=>shuffle([...new Set(kindOf(w))].filter(x=>x!=w&&DICT[x]&&readable(x)&&Math.abs(x.length-w.length)<2)).slice(0,4).map(x=>[i,x])));
 for(const [i,x] of L){const y=W.map((w,j)=>j==i?x:w).join(' ');if(out.length<n&&!W.includes(x)&&!seen9.has(bare(y))){seen9.add(bare(y));out.push({z:y})}}return out}
async function hearWord(w,top=''){return heard([[w]],async()=>{ANS=w;const p=ask(top+earBox(false),shuffle([w,...soundAlike(w)]).map(x=>[han(x),x,'tile']),{cls:'opts zhs mid'});return p})}

ARCADE.listen={zh:'听力',en:'Listen',pic:'🎧',async play(){await meetHelp();const step=await stepsOf('listen',['听 一 听','Listen'],[['词','Words'],['短语','Phrases'],['句子','Sentences'],['对话','Dialogues'],['听写','Dictation']]),name=qz(...[['听 词','words'],['听 短语','phrases'],['听 句子','sentences'],['听 对话','dialogues'],['听写','dictation']][step]);let n=0,of=0;
 if(!step){let L=shuffle(Object.keys(G.sk).filter(w=>DICT[w]&&/^[\u4e00-\u9fff]{1,4}$/.test(w)&&readable(w))).sort((a,b)=>(reads(b)>1)-(reads(a)>1)||isDue(item(b))-isDue(item(a))).slice(0,8);const own=L.length;for(const w of gameWords(20,w=>/^[\u4e00-\u9fff]{1,4}$/.test(w)))if(L.length<6&&!L.includes(w))L.push(w);for(const w of L.slice(own))if(!readable(w)){ANS=null;await tell(card(w));teach(w)}of=L.length;
  for(const [i,w] of L.entries()){const {r}=await hearWord(w,hudline(name,`${i+1}/${of}`)),ok=r==w;if(ok){n++;usedP(w)}else missP(w);save();if(!ok)speak(w);await mark(ok,w,ok?'':duo(w,r))}}
 else if(step==1){const L=pick9('listen',PHR9,6,1);of=L.length;for(const [i,x] of L.entries()){await learnFirst(x);const words=new Set(x.z.split(' ')),near1=[...swapOne(x.z),...shuffle(PHR9.filter(y=>y!=x&&y.a<=Math.max(2,x.a+1))).sort((p,q)=>Math.abs(bare(p.z).length-bare(x.z).length)-Math.abs(bare(q.z).length-bare(x.z).length)-(p.z.split(' ').some(w=>words.has(w))-q.z.split(' ').some(w=>words.has(w)))*2)].slice(0,3);
   const {r,seen}=await heard([[x.z]],()=>{ANS=x;return ask(hudline(name,`${i+1}/${of}`)+earBox(false),shuffle([x,...near1]).map(y=>[zt(bare(y.z)),y,'tile']),{cls:'opts zhs mid one9'})}),ok=r==x;if(ok)n++;credit('listen',1,x,ok,!seen);if(!ok)speak(x.z.replace(/ /g,''));await mark(ok,'',full9(x),1);if(ok)await tell(full9(x),'Next')}}
 else if(step==2){const L=pick9('listen',SENT9,5,2);of=L.length;for(const [i,x] of L.entries()){await learnFirst(x);const more=(i%2?x.no:[]).slice(0,2),{r,seen}=await heard([[x.z]],()=>askOrder(hudline(name,`${i+1}/${of}`)+earBox(),x,more));if(r.ok)n++;credit('listen',2,x,r.ok,!seen);sayEnd9(x.z,r.ok);await tell(full9(x,r),'Next')}}
 else if(step==4){const L=pick9('listen',SENT9,5,4);of=L.length;for(const [i,x] of L.entries()){await learnFirst(x);const {r,seen}=await heard([[x.z]],()=>askType(hudline(name,`${i+1}/${of}`)+earBox(),x.z,{alt:x.alt}));if(r.ok)n++;credit('listen',4,x,r.ok,!seen);sayEnd9(x.z,r.ok);await mark(r.ok,'',full9(x,r),1);if(r.ok)await tell(full9(x,r),'Next')}}
 else{const L=pick9('listen',DLG9,3,3);of=L.length;for(const [i,d] of L.entries()){await learnFirst(d,4);const lines=d.L.map(([w,z])=>[z,w]),{r,seen}=await heard(lines,()=>{ANS=0;return ask(hudline(name,`${i+1}/${of}`)+earBox()+lineEn(d.q[0],d.q[1],'ask9'),shuffle([0,1,2]).map(j=>[zt(plain(d.A[j])),j,'tile']),{cls:'opts zhs mid one9'})}),ok=r===0;if(ok)n++;credit('listen',3,d,ok,!seen);
   $('scene').classList.add('noart');try{await mark(ok,'',dlgCard(d),1);if(ok)await tell(dlgCard(d),'Next')}finally{$('scene').classList.remove('noart')}}}
 hush();step9('listen',step,n,of);return {n,of}}};
const dlgCard=d=>`<p class="q9">${qz(d.q[0])}</p><div class="line sm">${zt(plain(d.A[0]))}</div><div class="chat dlg9">${d.L.map(([w,z,e])=>`<div class="bub ${w=='A'?'':'me'}">${qz(z)}<button class="ic" data-line="${plain(z)}" data-who="${w}" aria-label="Listen">${I.spk}</button><button class="en" data-en="${esc(e)}">EN</button></div>`).join('')}</div>`;
for(const x of ['body','pop'])$(x).addEventListener('click',e=>{const b=e.target.closest('[data-line]');if(b)sayLine(b.dataset.line,b.dataset.who)});

ARCADE.make={zh:'造句',en:'Make sentences',pic:'🧱',async play(){const step=await stepsOf('make',['造 一个 句子','Make a sentence'],[['排 顺序','In order'],['填 空','Fill in'],['写 句子','Write']]),name=qz(...[['排 顺序','put in order'],['填 空','fill in'],['写 句子','write']][step]),L=pick9('make',SENT9,step>1?5:7,step),of=L.length;let n=0;
 for(const [i,x] of L.entries()){await learnFirst(x);const top=hudline(name,`${i+1}/${of}`),mean=`<div class="bub me say19">${esc(x.e)}</div>`;let r;artH=0;art('phone');
  if(!step){$('scene').classList.add('noart');try{r=await askOrder(top+mean,x)}finally{$('scene').classList.remove('noart')}}
  else if(step==1){const Z=x.z.split(' '),j=Z.indexOf(x.gap),a=Z.slice(0,j).join(' '),b=Z.slice(j+1).join(' ');ANS=x.gap;$('scene').classList.add('noart');try{const v=await ask(`<div class="hd9">${top}</div><div class="say"><p>${a&&qz(a)}<span class="blank"></span>${b&&qz(b)}</p>${enOf(x.z,x.e)}</div>`,shuffle([x.gap,...x.no]).map(w=>[han(w),w,'tile']),{cls:'opts zhs mid'});r={ok:v==x.gap,got:v==x.gap?'':plain(Z.map((w,k)=>k==j?v:w).join(' '))}}finally{$('scene').classList.remove('noart')}}
  else r=await askType(top+mean,x.z,{alt:x.alt});
  if(r.ok)n++;credit('make',step,x,r.ok);speak(x.z.replace(/ /g,''));await mark(r.ok,'',full9(x,r),1);if(r.ok)await tell(full9(x,r),'Next')}
 step9('make',step,n,of);return {n,of}}};

/* Some words of the recall are heard instead of read, more of them with every stage. "Not now" keeps the rest of the visit silent. */
let quiet9=false;
const toHear=(L,not)=>{const s=.15+.02*ORDER.indexOf(G.stage),W=!G.mute&&!quiet9?L.filter(k=>!G.ex[k]&&!not.has(k)&&/^[\u4e00-\u9fff]{1,4}$/.test(k)&&reads(k)>(calm()?0:1)):[];return new Set(shuffle(W).slice(0,Math.ceil(W.length*s)))};
async function tileHear(k,top,missed){if(quiet9)return tileAsk(k,false,top,missed);let O=[];const {r}=await heard([[k]],()=>{ANS=k;return ask(top+earBox(false),[...(O=shuffle(missed.has(k)&&again8(missed)[k]?.ear||(again8(missed)[k]={ear:[k,...soundAlike(k)]}).ear)).map(x=>[han(x),x,'tile']),['I can’t listen now','off','tile']],{cls:'opts zhs mid ear4'})});
 if(r=='off'){quiet9=true;return tileAsk(k,false,top,missed)}const right=r==k;if(!missed.has(k)||!right)graded(k,right);sayIt9(k,right);return {right,show:(right?`<div class="cue">${face(k,'ok')}<div class="py">${pyHTML(DICT[k][0])} ${spk9(k)}</div><p>${esc(DICT[k][1])}</p></div>`:duo(k,r))+others9(O.filter(w=>w!=k&&(right||w!=r)).map(w=>({w})))}}
for(const [s,x] of Object.entries({kid:{school:'listen',club:'make'},teen:{school:'make',home:'listen'},student:{lecture:'listen',library:'make'},travel:{way:'listen',rest:'make'},job:{metro:'listen',b1:'make'},career:{office:'make',metro:'listen'},married:{home:'listen',kin:'make'},parent:{home:'make',school:'listen'},retired:{home:'listen',uni:'make'},grandparent:{home:'listen',books:'make'}}))Object.assign(HOSTS[s],x);
