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
/* The cards of a day: chosen once, at most as many as set, and never more while it goes on. What is most overdue for its interval comes first, the rest
   waits for the days after. With hardly anything due, those that would be due soonest fill it up to ten. */
const REVFEW=10;{const s=G.rset;s.en??=20;s.fp??=30;if(!s.v){s.v=2;if(!s.n)s.n=30}}
const urgent9=k=>{const s=item(k);return (Date.now()-(s.due||0))/IVL[s.lv||0]*(s.lk?1.3:1)*(G.focus?.length&&DICT[k]&&focusOn(k)?3:1)};
/* More for whoever wants more: what is due and was not asked yet today (G.rvk). */
/* The ten minutes after a miss or a first meeting are for the games; the revision counts these cards at once, or its number would rise by itself. */
const live8=k=>{const s=item(k);return !s.lv||isDue(s)},dueRev=()=>recallable().filter(live8);
const asked8=()=>new Set(G.rvk?.d==dkey(0)?G.rvk.k:[]),left8=()=>{const A=asked8();return [...dueRev(),...radDue().map(r=>r.k),...senDue()].filter(k=>!A.has(k))};
function dayCards(n,extra,noSen){const A=extra?asked8():new Set(),all=recallable().filter(k=>!A.has(k)),D=all.filter(live8).map(k=>[Math.min(1e6,urgent9(k))+Math.random()*.2,k]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);if(D.length<4&&!extra)D.push(...all.filter(k=>!D.includes(k)).sort((a,b)=>item(a).due-item(b).due).slice(0,REVFEW-D.length));
 const Q=radDue().filter(r=>!A.has(r.k)),Z=noSen?[]:senDue().filter(k=>!A.has(k)),m0=Math.min(n||1e9,D.length+Q.length+Z.length),/* whole sentences up to their share, more when the words run out */z=Z.slice(0,Math.max(m0-D.length-Q.length,Math.min(Z.length,Math.round(m0*senShare())))),m=m0-z.length,/* a fifth radicals, more only when the words run out */R=Q.slice(0,Math.max(m-D.length,Math.min(Math.max(2,Math.ceil(m/5)),m-1))).map(r=>r.k);const B=radMix(D.slice(0,m-R.length),R);return z.length?shuffle([...B,...z]):B}
/* As many as a round over everything really holds. */
const revMax=()=>{const d=dueRev().length;return (d<4?Math.min(REVFEW,recallable().length):d)+radDue().length+senDue().length};
const weekRow=flame=>{const L=[6,5,4,3,2,1,0];return `<div class="week10 ${flame?'':'mid10'}">${flame?`<b>🔥 ${streak()}</b>`:''}${L.map(o=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-o);const k=dkey(o),st=G.days[k]?'on':G.frozen[k]?'ice':'';return `<span class="${st} ${o?'':'now'}" role="img" aria-label="${k}${st=='on'?', studied':st?', freeze used':''}"><i>${st=='ice'?'❄️':st?'✓':''}</i><small lang="zh-CN">${'日 一 二 三 四 五 六'.split(' ')[d.getDay()]}</small></span>`}).join('')}</div>`};
const skyHour=()=>clamp(Math.round((new Date().getHours()-5)/16*12),1,12);
const revDot=()=>$('bbk').classList.toggle('dot10',!fiveDone()&&recallable().length>3);
/* What can be set: style, cards or minutes, and below that the finer things. 0 stands for all. The start of the day shows the first few, the settings page all. */
const REVN={n:[5,5],min:[1,5],blk:[2,1],nw:[0,1],nr:[0,1],en:[0,10],sn:[0,10],fp:[10,10]},NWMAX=30,revTop=k=>({nw:NWMAX,nr:NRMAX,en:100,sn:100,fp:90}[k]||1e4);G.rset.nw??=8;G.rset.nr??=2;
/* max: what there is today. No more than that can be chosen, and "All" shows the number. */
const stepper=(k,v,all,unit,max)=>`<div class="step10" data-k="${k}"><button data-by="-1" aria-label="Less">−</button><input type="number" inputmode="numeric" min="${REVN[k][0]}" value="${max?Math.min(v||max,max):v||(REVN[k][0]?'':0)}" aria-label="${{n:'Cards',min:'Minutes',blk:'Cards in a block',nw:'New words a day',nr:'New radicals a day',en:'Questions about the meaning, percent',sn:'Whole sentences, percent',fp:'Flashcards, percent'}[k]}"><button data-by="1" aria-label="More" ${max&&(!v||v>=max)?'disabled':''}>+</button>${unit?`<span class="mute">${unit}</span>`:''}${all?`<button class="all10" data-all aria-pressed="${!v}">${all}</button>`:''}</div>`;
const tabs9=(k,v,L)=>`<div class="tabs ${L.length>2?"three":""}" data-set="${k}">${L.map(([x,n])=>`<button data-v="${x}" aria-pressed="${v==x}">${n}</button>`).join('')}</div>`;
let more10=false;
const revForm=full=>{const s=G.rset,st=s.fl||0;return `<div class="form10" ${full?'data-full':''}>${tabs9('fl',st,[[0,'Quiz'],[1,'Flashcards'],[2,'Both']])}${tabs9('by',s.by,[['n','Cards'],['min','Minutes']])}${s.by=='n'?full?stepper('n',s.n,'All',''):stepper('n',s.n,'All '+revMax(),'',revMax()):stepper('min',s.min,0,'min')}
 ${full||more10?`<div class="sets10">${st==2?`<label>Flashcards</label>${stepper('fp',s.fp,0,'%')}`:''}${st!=1?`<label>Meaning instead of pinyin</label>${stepper('en',s.en,0,'%')}`:''}<label>Whole sentences</label>${stepper('sn',s.sn,0,'%')}<label>In blocks of</label>${stepper('blk',s.blk,'All','')}<label>New words a day</label>${stepper('nw',s.nw,0,'')}<label>New radicals a day</label>${stepper('nr',s.nr,0,'')}</div>`:''}
 ${full?'':`<button class="btn ghost more10" data-more>${more10?'Fewer settings':'More settings'}</button>`}</div>`};
const reForm=F=>F.outerHTML=revForm(F.dataset.full!=null);
document.addEventListener('click',e=>{const b=e.target.closest?.('.form10 button');if(!b)return;const s=G.rset,F=b.closest('.form10'),k=b.closest('.step10')?.dataset.k,set=b.closest('[data-set]')?.dataset.set;if(b.dataset.more!=null)more10=!more10;else if(set)s[set]=set=='fl'?+b.dataset.v:b.dataset.v;else if(b.dataset.all!=null)s[k]=0;else{const [lo,by]=REVN[k],d=+b.dataset.by*by,top=k=='n'&&F.dataset.full==null?revMax():0,v=top?Math.min(s[k]||top,top):s[k]||0;s[k]=(k=='blk'||k=='n')&&!v?d>0?5:0:clamp(d>0&&v<by?by:v+d,Math.min(lo,top||lo),top||revTop(k))}
 save();reForm(F)});
document.addEventListener('change',e=>{const b=e.target.closest?.('.form10 input');if(!b)return;const k=b.closest('.step10').dataset.k,top=k=='n'&&b.closest('.form10').dataset.full==null?revMax():1e9,v=Math.min(top,Math.max(0,Math.round(+b.value||0)));G.rset[k]=v?clamp(v,REVN[k][0]&&k!='n'?REVN[k][0]:1,revTop(k)):k=='min'?10:k=='fp'?30:0;save();reForm(b.closest('.form10'))});
/* force: from the journal, without the greeting. */
const hail9=h=>h<5||h>17?'晚上好':h<11?'早上好':'下午好';
const greeted9=async a=>{try{return await a}finally{G.hi=dkey(0);save()}};
/* G.run: what is on the screen now. It is gone once it is finished or left with the cross. When the phone throws the page away in between, it is still there
   at the next opening, and the day goes on at the same card. */
const running=async f=>{G.run=dkey(0);save();try{return await f()}finally{delete G.run;save()}};
const revOpen=()=>G.rv?.d==dkey(0)&&G.rv.left.length+G.rv.next.length>0;
function goOn8(){if(!G.run)return;if(G.run!=dkey(0)||!G.seenIntro){delete G.run;return}if(paused||fiveDone()&&!revOpen())return;late9=false;dayStart(true)}
function dayStart(force){revDot();const on=revOpen();if(force&&!on&&!fiveDone()&&(revDone()||G.five?.d==dkey(0)&&G.five.s))return running(fiveDay);if(!force&&(G.hi==dkey(0)||!G.seenIntro||paused||recallable().length<4))return;const iced=force?0:thaw();save();
 let next=0;return scene('today',async()=>{const n=streak(),day=on?G.rv.day:!fiveDone();if(on){art('dayat',stage().look,'|'+skyHour());next=await running(()=>revise(day));if(next!==1)return}
  let top=force?`<div class="reveal hello10"><b>${qz('每天 复习','daily revision')}</b></div>`:`<div class="reveal hello10"><b>${qz(hail9(new Date().getHours()))}</b><h2>Welcome back!</h2><p class="fire10">${n>1?`🔥 ${n}-day streak${iced?' ❄️':''}`:n?'🔥 Your streak has started':'Good to see you'}</p></div>${fiveDone()?weekRow():''}`;
  const day2=!fiveDone();do{art('dayat',stage().look,'|'+skyHour());ANS='go';delete G.rv;await greeted9(ask(top+(day2?fiveRow(0):'')+revForm(),[[qz(day2?'开始':'开始 复习',day2?'start':'start the revision'),'go']]));top=`<div class="reveal hello10"><b>${qz('每天 复习','daily revision')}</b></div>`}while((next=await running(()=>revise(day2)))===1)}).then(()=>{revDot();if(next=='five')return running(fiveDay);if(next)return playGame(next)})}
/* Flashcards: the word or its meaning, then the whole card, and the player says whether it was known. Nothing is shown afterwards, so show stays empty. */
const known9=()=>`<span class="kn9 no" role="img" aria-label="Didn’t know">${I.x}</span>`,knew9=()=>`<span class="kn9" role="img" aria-label="Knew it">${svg('<path d="M5 13l5 5L19 7" class="s"/>')}</span>`;
/* Both sides have one layout: what only the back shows already has its room on the front, so that nothing moves when the card is turned. */
async function tileFlash(k,top,missed){const all=G.ex[k]?.en||DICT[k][1],zh=Math.random()<.5||vague9(k),en=G.ex[k]?.en||sense(k)+area8(k),c=G.ex[k]?null:ctx9(k),hid=(h,on)=>`<div${on?'':' class="later8"'}>${h}</div>`,
 side=b=>`${top}<div class="cue fc9 fl8"${b?'':' data-turn'}>${b?face(k,'ok'):zh?face(k):face(k,'blank8')}${hid(`<div class="py">${pyWords(parts(k))} ${spk9(k)}</div>`,b)}<div class="two8p">${zh?'':hid(`<p>${esc(en)}</p>`,!b)}${hid(`<p>${esc(all)}</p>`,b)}</div>${c?hid(`<div class="say exf9"><p>${qz(c[0])}</p>${enBtn(c[1])}</div>`,b):''}</div>`;
 $('scene').classList.add('noart');ANS=null;await ask(side(0),[],{bar:'<button class="btn red wide" data-next>Show answer</button>',menu:1});
 ANS=true;const p=ask(side(1),[[known9(),false,'tile'],[knew9(),true,'tile']],{cls:'say2',menu:1,cold:1});sayIt9(k);const right=await p;cand9=null;hush();if(!missed.has(k)||!right)graded(k,right);return {right}}
$('body').addEventListener('click',e=>{if(e.target.closest('[data-turn]'))answer('next')});
addEventListener('keydown',e=>{const r=document.querySelector('#body .rows.say2');if(!r||$('pop').classList.contains('on')||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();e.stopImmediatePropagation();/* a key held down since the front must not grade */if(!e.repeat)r.children[e.key=='ArrowRight'?1:0].click()},true);
/* How a card is asked is settled once a day, so that one that was missed comes back with the same question until it is right. */
function howAsk(b){const s=G.rset,st=s.fl||0,how={},Q=b.filter(k=>{const f=st==1||st==2&&Math.random()*100<s.fp;if(f)how[k]='flash';return !f}),W0=Q.filter(k=>!RDI[k]),S8=senFor(W0),W=W0.filter(k=>!SNK[k]&&!S8[k]||void(how[k]='sen')),write=toType(W),ear=toHear(W,write);for(const k of W)how[k]=write.has(k)?'type':ear.has(k)?'ear':Math.random()*100<s.en?'en':'py';return how}
/* list: the extra round with only the cards that were wrong. It counts neither for nor against the day, and the cards stay as due as they were. */
async function revise(day,list,extra){const s=G.rset;if(list||!revOpen()){const all=list||dayCards(s.by=='min'?0:s.n,extra),blk=list?all.length:s.blk||all.length,B=[];for(let i=0;i<all.length;i+=blk)B.push(all.slice(i,i+blk));G.rv={d:dkey(0),day:day?1:0,x:list?1:0,by:list?'n':s.by,min:s.min,ms:0,all:all.length,done:0,first:0,missed:[],all8:list?[...list]:0,bi:0,bn:B.length,b:[],left:[],miss:[],how:{},next:B};save()}
 const R=G.rv,missed=new Set(R.missed);let miss=new Set(R.miss),t0=Date.now();inRev=true;
 const spent=()=>R.ms+Date.now()-t0,over=()=>R.by=='min'&&spent()>=R.min*MIN,keep=()=>{const n=Date.now();R.ms+=Math.min(n-t0,2*MIN);t0=n;R.miss=[...miss];R.missed=[...missed];save()};
 /* In the extra round every card counts as missed before, so that a right answer does not push it further away. */
 const wrong8=new Set(R.x?R.all8||[]:[]),seen=()=>R.x?wrong8:miss;
 const min8=R.by=='min';
 const top=()=>`<div class="prog rev10"><i role="img" aria-label="${min8?R.done+' done':`${R.done} of ${R.all} done`}"><u style="width:${min8?clamp(spent()/(R.min*600),0,100):R.done/R.all*100}%"></u></i><span aria-hidden="true">${R.done}${min8?'':` / ${R.all}`}</span></div>`;
 /* The whole round goes without the picture and in one layout. Some questions put the picture back when they end, so it is taken away again at once. */
 const flat=()=>$('scene').classList.add('noart','rev8'),stay=()=>{const b=$('body').querySelector('.rev10'),c=b?.nextElementSibling;$('body').style.setProperty('--cy',c&&!c.matches('.fc9')?clamp(c.offsetTop-b.offsetTop-b.offsetHeight-14,0,innerHeight*.22)+'px':'0px')};flat();
 try{while(!over()){if(!R.left.length){if(!R.next.length)break;R.b=R.next.shift();R.left=shuffle(R.b);R.bi++;R.how=howAsk(R.b);miss=new Set();keep()}
   while(R.left.length&&!over()){const k=R.left[0],h=R.how[k];if(!(RDI[k]||item(k))){R.left.shift();continue}
    const {right,show}=RDI[k]?await radAsk(RDI[k],top(),seen(),h=='flash'):SNK[k]||h=='sen'?await senAsk(k,top(),seen(),h=='flash'):h=='flash'?await tileFlash(k,top(),seen()):h=='type'?await tileType(k,top(),seen()):h=='ear'?await tileHear(k,top(),seen()):await tileAsk(k,h=='en',top(),seen());stay();flat();R.left.shift();
    if(!R.x&&(right||!missed.has(k))){if(G.rvk?.d!=dkey(0))G.rvk={d:dkey(0),k:[]};if(!G.rvk.k.includes(k))G.rvk.k.push(k)}if(right){R.done++;if(!missed.has(k))R.first++;keep();if(!show)continue;$('body').innerHTML=top()+show;await dwell(RDI[k]?radSays:SNK[k]||h=='sen'?'':k)}else{miss.add(k);missed.add(k);R.left.splice(Math.min(show?2:4,R.left.length),0,k);keep();if(show){const B=$('body'),z=B.style.zoom,p=tell(top()+show);/* small once, small still */if(z&&(+B.style.zoom||1)>+z)B.style.zoom=z;await p}}}
   if(over())break;if(R.next.length){ANS=undefined;await ask(`${top()}<div class="reveal hello10"><b>${R.bi} / ${R.bn}</b><p>${R.b.length-miss.size} of ${R.b.length} right the first time</p></div>${missList(miss)}`,[],{bar:'<button class="btn red wide" data-next>Next block</button>'})}}}finally{inRev=false;$('scene').classList.remove('noart','rev8')}
 const {first,done}=R;delete G.rv;
 if(!R.x){if(s.by!='min'&&s.fl!=1)await patSome(top());need('mood',12);G.rev=dkey(0)}const due=left8().length,min=R.by=='min',more=due>=4?min?`${R.min} more minutes`:`Another ${Math.min(s.n||due,due)} cards`:'';
 /* The day has its revision now, whatever is done on top of it. */
 if(day){const F=five();if(!F.s)Object.assign(F,{s:1,first:0,of:0});if(!R.x){F.first=(F.first||0)+first;F.of=(F.of||0)+done}}save();ANS=undefined;
 if(day&&!missed.size&&!more)return 'five';
 const a=await ask(`<div class="reveal hello10">${day?'':`<b>${qz('复习 完 了 ！','Revision done!')}</b><p class="fire10">🔥 ${streak()}-day streak</p>`}${day?`<b>${first} / ${done}</b><p>right the first time</p>`:`<p>${first} of ${done} right the first time</p>`}${more?`<p class="mute">${due} more cards are due</p>`:''}</div>${missed.size?`<button class="btn wide" data-i="0">Repeat the ${missed.size==1?'missed card':missed.size+' missed cards'}</button>`:''}${more?`<button class="btn wide" data-i="1">${more}</button>`:''}${missed.size?missList(missed):day?'':weekRow()}`,[['','again8'],['','more8'],...(!day&&!missed.size&&typeShare()?['listen','make'].map(k=>[gameRow(k),k]):[])],{leave:false,menu:1,cls:'hid8',
  bar:`<button class="btn red wide" data-next>${day?'Go on':'OK'}</button>`});
 if(a=='again8')return revise(day,[...missed]);if(a=='more8')return revise(day,null,1);return day?'five':a}
/* What was missed, a line each. The pinyin of a sentence opens its card, where it can be heard. */
const missList=S=>S.size?`<h3>To remember</h3>${[...S].map(k=>RDI[k]?radRow(RDI[k]):SNK[k]?`<div class="exr8">${qz(SNK[k].z)}<span class="py" data-chr="${esc(SNK[k].z)}" role="button">${pyWords(SNK[k].z.split(' '))}</span><i>${esc(SNK[k].e)}</i></div>`:G.ex[k]?`<div class="exr8">${qz(k)}<span class="py" data-chr="${esc(k)}" role="button">${pyWords(parts(k))}</span><i>${esc(G.ex[k].en)}</i></div>`:wordList([k])).join('')}`:'';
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
