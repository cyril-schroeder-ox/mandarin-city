/* ---------- the start of a real day ----------
   The first time the game is opened on a day: a greeting with the streak, then the daily revision.
   A day counts for the streak once a word was read right, anywhere in the game. Every seventh day earns a freeze (two at most), which saves a missed day. */
const FREEZES=2;
const keyOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,dkey=off=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-off);return keyOf(d)};
/* Lives begun before days were counted: the days on which words were first met. */
if(!G.days){G.days={};for(const s of [...Object.values(G.sk),...Object.values(G.ex)])if(s.f&&s.f<Date.now())G.days[keyOf(new Date(s.f))]=1}
G.frozen=G.frozen||{};
const dayOK=off=>!!G.days[dkey(off)]||!!G.frozen[dkey(off)];
function streak(){let n=0,off=dayOK(0)?0:1;while(dayOK(off)){n++;off++}return n}
let inRev=false;
function dayMark(){const k=dkey(0),first=!G.days[k];G.days[k]=(G.days[k]||0)+1;if(!first)return;const n=streak();let more='';if(n%7==0&&(G.frz||0)<FREEZES){G.frz=(G.frz||0)+1;more=' · ❄️ +1'}if(n>1&&!inRev)toast(`🔥 ${n}-day streak${more}`)}
/* Days missed since the last one are covered when there are enough freezes for all of them. */
function thaw(){let off=1;const gap=[];while(off<=FREEZES+1&&!dayOK(off))gap.push(off++);if(!gap.length||!dayOK(off)||gap.length>(G.frz||0))return 0;for(const o of gap)G.frozen[dkey(o)]=1;G.frz-=gap.length;return gap.length}
const revDone=()=>G.rev==dkey(0);
/* How many words there are to revise: what is due, or everything met when hardly anything is. */
const revMax=()=>{const d=dueNow().length;return d>=4?d:recallable().length};
const weekRow=flame=>{const L=[6,5,4,3,2,1,0];return `<div class="week10 ${flame?'':'mid10'}">${flame?`<b>🔥 ${streak()}</b>`:''}${L.map(o=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-o);const k=dkey(o),st=G.days[k]?'on':G.frozen[k]?'ice':'';return `<span class="${st} ${o?'':'now'}" role="img" aria-label="${k}${st=='on'?', studied':st?', freeze used':''}"><i>${st=='ice'?'❄️':st?'✓':''}</i><small lang="zh-CN">${'日 一 二 三 四 五 六'.split(' ')[d.getDay()]}</small></span>`}).join('')}</div>`};
const skyHour=()=>clamp(Math.round((new Date().getHours()-5)/16*12),1,12);
const revDot=()=>$('bbk').classList.toggle('dot10',!fiveDone()&&recallable().length>3);
/* Words or minutes, and how many words make a block. 0 stands for all. */
const REVN={n:[1,5],min:[1,5],blk:[2,1],nw:[0,1],nr:[0,1]},NWMAX=30;G.rset.nw??=8;G.rset.nr??=2;
const stepper=(k,v,all,unit)=>`<div class="step10" data-k="${k}"><button data-by="-1" aria-label="Less">−</button><input type="number" inputmode="numeric" min="${REVN[k][0]}" value="${v||(REVN[k][0]?'':k[0]=='n'?0:'')}" placeholder="${k=='n'?revMax():''}" aria-label="${{n:'Words',min:'Minutes',blk:'Words in a block',nw:'New words a day',nr:'New radicals a day'}[k]}"><button data-by="1" aria-label="More">+</button>${unit?`<span class="mute">${unit}</span>`:''}${all?`<button class="all10" data-all aria-pressed="${!v}">All</button>`:''}</div>`;
const revForm=()=>{const s=G.rset,m=revMax();return `<div class="form10"><div class="tabs"><button data-fl="0" aria-pressed="${!s.fl}">Quiz</button><button data-fl="1" aria-pressed="${!!s.fl}">Flashcards</button></div><div class="tabs" id="rby"><button data-r="n" aria-pressed="${s.by=='n'}">Words</button><button data-r="min" aria-pressed="${s.by=='min'}">Minutes</button></div>${s.by=='n'?stepper('n',s.n&&Math.min(s.n,m),1,'of '+m):stepper('min',s.min,0,'min')}<div class="sets10"><label>In blocks of</label>${stepper('blk',s.blk,1,'')}<label>New words a day</label>${stepper('nw',s.nw,0,'')}<label>New radicals a day</label>${stepper('nr',s.nr,0,'')}</div></div>`};
$('body').addEventListener('click',e=>{const b=e.target.closest('.form10 button');if(!b)return;const s=G.rset,k=b.closest('.step10')?.dataset.k;if(b.dataset.fl)s.fl=+b.dataset.fl;else if(b.dataset.r)s.by=b.dataset.r;else if(b.dataset.all!=null)s[k]=0;else{const [lo,by]=REVN[k],m=revMax(),d=+b.dataset.by*by,v=k=='n'?s.n?Math.min(s.n,m):m:s[k];s[k]=k=='blk'&&!v?d>0?5:0:Math.min(k=='nw'?NWMAX:k=='nr'?NRMAX:1e4,Math.max(lo,d>0&&v<by?by:v+d));if(k=='n'&&s.n>=m)s.n=0}
 save();document.querySelector('.form10').outerHTML=revForm()});
$('body').addEventListener('change',e=>{const b=e.target.closest('.form10 input');if(!b)return;const k=b.closest('.step10').dataset.k,v=Math.max(0,Math.round(+b.value||0));G.rset[k]=v?Math.max(REVN[k][0],v):k=='min'?10:0;if(k=='n'&&v>=revMax())G.rset.n=0;if(k=='nw')G.rset.nw=Math.min(NWMAX,v);if(k=='nr')G.rset.nr=Math.min(NRMAX,v);save();document.querySelector('.form10').outerHTML=revForm()});
/* force: from the journal, without the greeting. */
const hail9=h=>h<5||h>17?'晚上好':h<11?'早上好':'下午好';
const greeted9=async a=>{try{return await a}finally{G.hi=dkey(0);save()}};
function dayStart(force){revDot();if(force&&!fiveDone()&&(revDone()||G.five?.d==dkey(0)&&G.five.s))return fiveDay();if(!force&&(G.hi==dkey(0)||!G.seenIntro||paused||recallable().length<4))return;const iced=force?0:thaw();save();
 let next=0;return scene('today',async()=>{const h=new Date().getHours(),n=streak();let top=force?`<div class="reveal hello10"><b>${qz('每天 复习','daily revision')}</b></div>`:`<div class="reveal hello10"><b>${qz(hail9(h))}</b><h2>Welcome back!</h2><p class="fire10">${n>1?`🔥 ${n}-day streak${iced?' ❄️':''}`:n?'🔥 Your streak has started':'Good to see you'}</p></div>${fiveDone()?weekRow():''}`;
  const day=!fiveDone();do{art('dayat',stage().look,'|'+skyHour());ANS='go';await greeted9(ask(top+(day?fiveRow(0):'')+revForm(),[[qz(day?'开始':'开始 复习',day?'start':'start the revision'),'go']]));top=`<div class="reveal hello10"><b>${qz('每天 复习','daily revision')}</b></div>`}while((next=await revise(day))===1)}).then(()=>{revDot();if(next=='five')return fiveDay();if(next)return playGame(next)})}
/* Flashcards: the word or its meaning, then the whole card, and the player says whether it was known. Nothing is shown afterwards, so show stays empty. */
const known9=()=>`<span class="kn9 no">✕</span> Didn’t know`,knew9=()=>`<span class="kn9">✓</span> Knew it`;
async function tileFlash(k,top,missed){const en=G.ex[k]?.en||sense(k),front=Math.random()<.5&&!vague9(k)?`<p>${esc(en)}</p>`:face(k),c=G.ex[k]?null:ctx9(k);
 $('scene').classList.add('noart');ANS=null;await ask(`${top}<div class="cue fc9" data-turn>${front}</div>`,[],{bar:'<button class="btn red wide" data-next>Show answer</button>',menu:1});
 ANS=true;const p=ask(`${top}<div class="cue fc9">${face(k,'ok')}<div class="py">${pyHTML(pyOf(parts(k)))} ${spk9(k)}</div><p>${esc(G.ex[k]?.en||DICT[k][1])}</p>${c?`<div class="say exf9"><p>${qz(c[0])}</p>${enBtn(c[1])}</div>`:''}</div>`,[[known9(),false,'tile'],[knew9(),true,'tile']],{cls:'say2',menu:1,cold:1});sayIt9(k);const right=await p;cand9=null;hush();if(!missed.has(k)||!right)graded(k,right);return {right}}
$('body').addEventListener('click',e=>{if(e.target.closest('[data-turn]'))answer('next')});
addEventListener('keydown',e=>{const r=document.querySelector('#body .rows.say2');if(!r||$('pop').classList.contains('on')||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();e.stopImmediatePropagation();/* a key held down since the front must not grade */if(!e.repeat)r.children[e.key=='ArrowRight'?1:0].click()},true);
async function revise(day){const s=G.rset,m=revMax(),W0=ranked().slice(0,s.by=='min'?m:Math.min(s.n||m,m)),all=radMix(W0),end=s.by=='min'?Date.now()+s.min*MIN:0,blk=s.blk||all.length,blocks=[];for(let i=0;i<all.length;i+=blk)blocks.push(all.slice(i,i+blk));
 const missed=new Set(),over=()=>end&&Date.now()>=end;let done=0,first=0;inRev=true;
 const top=()=>`<div class="prog rev10"><i role="img" aria-label="${done} words done"><u style="width:${end?clamp(100-(end-Date.now())/(s.min*600),0,100):done/all.length*100}%"></u></i></div>`;
 try{for(const [i,b] of blocks.entries()){const wall=shuffle(b),miss=new Set(),bw=b.filter(k=>!RDI[k]),write=toType(bw),ear=toHear(bw,write);
   while(wall.length&&!over()){const k=wall.shift(),{right,show}=RDI[k]?await radAsk(RDI[k],top(),miss,s.fl):s.fl?await tileFlash(k,top(),miss):write.has(k)?await tileType(k,top(),miss):ear.has(k)?await tileHear(k,top(),miss):await tileAsk(k,Math.random()<ENGLISH,top(),miss);save();
    if(right){done++;if(!miss.has(k))first++;if(!show)continue;$('leave').hidden=true;$('body').innerHTML=top()+show;await dwell(RDI[k]?radSays:k)}else{miss.add(k);missed.add(k);wall.splice(Math.min(show?2:4,wall.length),0,k);if(show)await tell(top()+show)}}
   if(over())break;if(i<blocks.length-1){ANS=undefined;await ask(`${top()}<div class="reveal hello10"><b>${i+1} / ${blocks.length}</b><p>${b.length-miss.size} of ${b.length} right the first time</p></div>${missList(miss)}`,[],{bar:'<button class="btn red wide" data-next>Next block</button>'})}}}finally{inRev=false;$('scene').classList.remove('noart')}
 if(!over()&&!s.fl)await patSome(top());need('mood',12);G.rev=dkey(0);save();if(day){Object.assign(five(),{s:1,first,of:done});return 'five'}const more=dueNow().length;ANS=0;
 return ask(`<div class="reveal hello10"><b>${qz('复习 完 了 ！','Revision done!')}</b><p class="fire10">🔥 ${streak()}-day streak</p><p>${first} of ${done} right the first time</p></div>${weekRow()}${missList(missed)}`,[...(more>=4?[[`${qz('再 来 一 次 。','One more time.')}<span class="pr">${more} left</span>`,1]]:[]),...(typeShare()?['listen','make'].map(k=>[gameRow(k),k]):[])],{menu:1,bar:'<button class="btn red wide" data-next>OK</button>',leave:false})}
const missList=S=>S.size?`<h3>To remember</h3>${[...S].map(k=>RDI[k]?radRow(RDI[k]):G.ex[k]?lineEn(k,G.ex[k].en):wordList([k])).join('')}`:'';
/* Coming back. The time of the last touch is kept on this device; after an hour without one there is a short greeting, on a new day the full start.
   Every sign of the player counts, as a window left open over night fires neither focus nor visibilitychange. A game or a panel that is open is
   never interrupted: the short greeting is then left out, the start of the day follows as soon as the street is free. */
const AWAY9='city-seen',HOUR9=36e5;let seen9=0,kept9=0,late9=false;try{seen9=+localStorage.getItem(AWAY9)||0}catch(e){}
const free9=()=>!paused&&!$('load')&&!$('scene').classList.contains('on')&&!$('sheet').classList.contains('on');
function here9(boot){const now=Date.now(),gap=now-seen9;if(boot!==true&&gap<1000)return;seen9=now;if(now-kept9>15000||gap>HOUR9)keep9();if(document.visibilityState!='visible'||!G.seenIntro)return;
 if(G.hi!=dkey(0)){if(boot===true||gap>5*MIN)late9=true}else if(gap>HOUR9&&!window.noSuggest&&free9())return hello9();if(late9&&free9()){late9=false;return dayStart()}}
const keep9=()=>{kept9=seen9;try{localStorage.setItem(AWAY9,seen9)}catch(e){}};
for(const e of ['focus','pointerdown','pointermove','keydown'])addEventListener(e,here9,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')here9();else{seen9=Math.max(seen9,Date.now());keep9()}});
setInterval(()=>{if(late9&&document.visibilityState=='visible'&&free9()){late9=false;dayStart()}},1500);
const hello9=()=>{let go=false;return scene('today',async()=>{art('dayat',stage().look,'|'+skyHour());const n=streak(),day=!fiveDone()&&recallable().length>3,F=five().s;ANS=null;go=await ask(`<div class="reveal hello10"><b>${qz(hail9(new Date().getHours()))}</b><h2>Welcome back!</h2>${n?`<p class="fire10">🔥 ${n}-day streak</p>`:''}</div>${weekRow()}${day?fiveRow(F):''}`,[],{bar:`<button class="btn red wide" data-next>${day?F?'Carry on':'Start':'OK'}</button>`,leave:day});go=day}).then(()=>{if(go)return dayStart(true)})};
