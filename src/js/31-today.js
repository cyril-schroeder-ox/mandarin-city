/* ---------- the start of a real day ----------
   The first time the game is opened on a day: a greeting with the streak, then the daily revision.
   A day counts for the streak once a word was read right, anywhere in the game. Every seventh day earns a freeze (two at most), which saves a missed day. */
const REVISE=15,FREEZES=2;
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
const revLeft=()=>recallable().length<4?0:Math.max(0,REVISE-(G.rev?.k==dkey(0)?G.rev.n:0));
const weekRow=flame=>{const L=[6,5,4,3,2,1,0];return `<div class="week10 ${flame?'':'mid10'}">${flame?`<b>🔥 ${streak()}</b>`:''}${L.map(o=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-o);const k=dkey(o),st=G.days[k]?'on':G.frozen[k]?'ice':'';return `<span class="${st} ${o?'':'now'}" role="img" aria-label="${k}${st=='on'?', studied':st?', freeze used':''}"><i>${st=='ice'?'❄️':st?'✓':''}</i><small lang="zh-CN">${'日 一 二 三 四 五 六'.split(' ')[d.getDay()]}</small></span>`}).join('')}</div>`};
const skyHour=()=>clamp(Math.round((new Date().getHours()-5)/16*12),1,12);
const revDot=()=>$('bbk').classList.toggle('dot10',revLeft()>0);
/* force: from the journal, straight to the words. */
function dayStart(force){revDot();if(!force&&(G.hi==dkey(0)||!G.seenIntro||paused||recallable().length<4))return;const iced=force?0:thaw();G.hi=dkey(0);save();
 return scene('today',async()=>{const h=new Date().getHours(),n=streak(),left=revLeft();
  if(!force){art('dayat',stage().look,'|'+skyHour());ANS='go';
   const go=await ask(`<div class="reveal hello10"><b>${qz(h<11?'早上好':h<18?'下午好':'晚上好')}</b><h2>Welcome back!</h2><p class="fire10">${iced?`❄️ A freeze saved your streak: ${n} days.`:n>1?`🔥 ${n}-day streak`:n?'🔥 Your streak has started':'Good to see you'}</p></div>${weekRow()}`,left?[[`${qz('开始 复习','start the revision')}<span class="pr">${left}</span>`,'go']]:[],{bar:left?'':'<button class="btn red wide" data-next>OK</button>'});if(!go)return}
  let size=left||REVISE;while(size)size=await reviseRound(Math.max(4,size))}).then(revDot)}
async function reviseRound(size){const wall=deal(size,4),total=wall.length,missed=new Set(),inEn=new Set(shuffle(wall).slice(0,Math.round(total*ENGLISH))),k0=dkey(0);let done=0;art('dayat',stage().look,'|'+skyHour());inRev=true;
 const top=()=>`<div class="prog rev10"><i role="img" aria-label="${done} of ${total}"><u style="width:${done/total*100}%"></u></i></div>`;
 try{while(wall.length){const k=wall.shift(),{right,show,hint}=await tileAsk(k,inEn.has(k),top(),missed);
  if(right){done++;G.rev={k:k0,n:(G.rev?.k==k0?G.rev.n:0)+1};save();$('leave').hidden=true;$('body').innerHTML=top()+show;await wait(900)}
  else{missed.add(k);wall.splice(Math.min(2,wall.length),0,k);save();await tell(top()+show+hint)}}}finally{inRev=false}
 need('mood',12);G.rev={k:k0,n:Math.max(REVISE,G.rev.n)};save();const n=streak(),more=Math.min(REVISE,dueNow().length);ANS=0;
 return ask(`<div class="reveal hello10"><b>${qz('复习 完 了 ！','Revision done!')}</b><p class="fire10">🔥 ${n}-day streak</p><p>${total-missed.size} of ${total} right the first time</p></div>${weekRow()}${missed.size?`<h3>To remember</h3>${[...missed].map(k=>G.ex[k]?lineEn(k,G.ex[k].en):wordList([k])).join('')}`:''}`,more>=4?[[`${qz('再 来 一 次 。','One more time.')}<span class="pr">${more}</span>`,more]]:[],{bar:'<button class="btn red wide" data-next>OK</button>',leave:false})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')dayStart()});
