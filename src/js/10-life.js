/* ---------- stages of life ----------
   Each stage has its own world, words and games. When 85% of its words have been read without help, a life event leads to the next one.
   calm: time only moves with what you do, and look-ups cost nothing. */
const stage=()=>STAGES[G.stage],calm=()=>!!stage().calm;
const ORDER=['baby','kid','teen','student','travel','job','career','married','parent','retired','grandparent'];
const PIC={妈妈:'👩',爸爸:'👨',爷爷:'👴',奶奶:'👵',宝宝:'👶',头:'👤',手:'✋',脚:'🦶',眼睛:'👁️',鼻子:'👃',嘴巴:'👄',耳朵:'👂',肚子:'🤰',水:'💧',牛奶:'🥛',米饭:'🍚',苹果:'🍎',香蕉:'🍌',鸡蛋:'🥚',面包:'🍞',
 床:'🛏️',桌子:'',椅子:'🪑',灯:'💡',门:'🚪',窗户:'🪟',电视:'📺',球:'⚽',书:'📖',花:'🌷',猫:'🐱',鞋:'👟',杯子:'☕',衣服:'👕',厨房:'🍳',厕所:'🚽',浴缸:'🛁',积木:'🧱',钱:'💰',笔:'🖊️',
 狗:'🐶',鸟:'🐦',鱼:'🐟',兔子:'🐰',马:'🐴',牛:'🐮',羊:'🐑',猪:'🐷',鸡:'🐔',熊猫:'🐼',老虎:'🐯',大象:'🐘',猴子:'🐵',铅笔:'✏️',本子:'📓',书包:'🎒',尺子:'📏',太阳:'☀️',月亮:'🌙',树:'🌳',车:'🚗',房子:'🏠',雨:'🌧️',山:'⛰️',
 糖:'🍬',饼干:'🍪',果汁:'🧃',冰淇淋:'🍦',学校:'🏫',小卖部:'🏪',动物园:'🦁'};
for(const w in PIC)if(!PIC[w])delete PIC[w];
Object.assign(LOOKS,{baby:{baby:1,s:.95,hair:'#3a2a22',top:'#f2b632',leg:'#f7f3e8',skin:'#f6cfab'},kid:{s:.82,hair:'#2b211d',top:'#f2b632',leg:'#34506b',skin:'#f0c39c',bag:'#c8281f'},
 mama:{hair:'#2c1f1c',top:'#d8574a',leg:'#4b4a66',skin:'#f1c7a2',bun:1},papa:{hair:'#1d1a1c',top:'#3f7fa8',leg:'#3a3f4a',skin:'#e8b88f'},ye:{hair:'#b9b5b0',top:'#6b7d5a',leg:'#4c4c48',skin:'#e5b48c'},nai:{hair:'#c9c5c0',top:'#8f5a9a',leg:'#4a4354',skin:'#ecbf9b',bun:1},
 teacher:{hair:'#241c1a',top:'#2f7d6d',leg:'#33363f',skin:'#efc29c',bun:1},friend:{s:.82,hair:'#1f1b1b',top:'#4f86c6',leg:'#5b4a3a',skin:'#eebf97',cap:'#d8574a'},kid2:{s:.8,hair:'#352621',top:'#e07aa0',leg:'#5b6f86',skin:'#f1c7a2',bun:1}});
Object.assign(WHO,{mama:'妈妈',papa:'爸爸',ye:'爷爷',nai:'奶奶',teacher:'老师',friend:'小明'});
const myLook=()=>LOOKS[stage().look];

/* ---------- progress through a stage ---------- */
const stageWords=k=>Object.values(STAGES[k||G.stage].words||{}).flat();
/* Read without help on two days, or once when every character is a basic one. */
const learned=w=>{const s=G.sk[w];return !!s&&(s.ok>=(basic(w)?1:2)||s.lv>=2)};
const GROW=.85;   // share of the words that ends a stage
const prog=()=>{const w=stageWords(),n=w.filter(learned).length,ready=n>=w.length*GROW,way=w.filter(x=>!learned(x)&&(G.sk[x]?.ok||G.sk[x]?.lv)).length;return {n,all:w.length,part:ready?1:clamp((n+way/2)/(w.length*GROW),0,.97),ready}}/* a word on the way moves the bar by half */;
/* Whoever has lived the whole life (or a new one after it) may go to any stage of it. Nothing learned is lost. */
const freeLife=()=>!!(G.album||G.lives||G.free);
const lifeLine=()=>(setTimeout(()=>document.querySelector('.life .on')?.scrollIntoView({inline:'center',block:'nearest'}),0),`<div class="life">${ORDER.map((k,i)=>`<div ${freeLife()&&k!=G.stage?`data-stage="${k}" role="button" tabindex="0"`:''} class="${k==G.stage?'on':freeLife()||i<ORDER.indexOf(G.stage)?'was':''}"><b>${STAGES[k].pic}</b>${zh(...STAGES[k].name)}</div>`).join('')}</div>`);
function spend(e){G.energy=clamp(G.energy-e,0,100);G.food=clamp(G.food-e*.9,0,100);G.t=480+(100-G.energy)*6.6}
function lifeHud(){const p=prog(),r=G.req,k=[G.stage,p.n,p.part,G.food|0,G.energy|0,G.mood|0,r&&r.zh,r&&r.open].join();if(k==hudKey)return;hudKey=k;const say=r&&WHO[r.who];
 $('clock').innerHTML=`<b class="face">${stage().pic}</b><div class="grow">${zh(...stage().name)}<i role="img" aria-label="${p.n} of ${p.all} words"><u style="width:${p.part*100}%"></u></i></div>`;$('money').innerHTML='';
 $('needs').innerHTML=[['food',G.food,'Food'],['bolt',G.energy,'Energy'],['heart',G.mood,'Mood']].map(([i,v,n])=>`<div class="need ${v<25?'low':''}" role="img" aria-label="${n} ${v|0} of 100">${I[i]}<i><u style="width:${v}%"></u></i></div>`).join('');
 $('bph').hidden=$('bbag').hidden=true;$('task').hidden=!r;$('task').classList.remove('min');if(r)$('task').innerHTML=`<div>${say?`<small>${zh(say)}</small>`:''}${r.ear&&!r.open?`<span class="hear9"><button class="h9 en" data-h9 aria-label="Listen">${I.spk}</button><button class="en" data-t9>Text</button></span>`:zh(r.zh,r.en)}</div>`;addEN($('task'))}

/* ---------- learning rounds ---------- */
let ANS=null,PACE=1;   // the right answer and the speed of pauses, for the tests
const wait=ms=>new Promise(r=>{const a=setInterval(()=>quit9&&end(),60),b=setTimeout(()=>end(),ms*PACE),end=()=>{clearInterval(a);clearTimeout(b);r()}});
const meaning=w=>DICT[w][1].split('; ')[0];
const unmet=w=>!basic(w)&&!G.sk[w]?.in&&!G.sk[w]?.ok;
function miss(w){if(!DICT[w])return;graded(w in G.sk?w:(met(w),w),false);G.sk[w].lk=G.d}
/* n words to practise: met but not yet learned first, then a few new ones, then those already read today. */
function pickWords(pool,n){const cap=stage().fresh-(G.fresh||0);let news=0;const r=w=>{const s=G.sk[w];return s?.od==G.d?3:learned(w)?2:unmet(w)?1:.3};
 const L=pool.map(w=>[r(w)+Math.random()*.9,w]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),out=L.filter(w=>!unmet(w)||news++<cap).slice(0,n);for(const w of L)if(out.length<Math.min(n,3)&&!out.includes(w))out.push(w);return out}
const picture=(w,c='pic')=>PIC[w]||PICP[w]?`<span class="${c}">${PIC[w]||PICP[w]}</span>`:'';
const usedRows=w=>{const u=usesOf(w).filter(entry).slice(0,2);return u.length?`<div class="cs">${u.map(x=>rowOf(x,entry(x).py,lead(entry(x).en,1))).join('')}</div>`:''};
const card=w=>PHK[w]?phrCard(w):`<div class="reveal">${picture(w)}<b>${zh(w)}</b><div class="py">${pyHTML(DICT[w][0])} <button class="ic" data-act="say" data-w="${esc(w)}" aria-label="Listen">${I.spk}</button></div><p>${esc(DICT[w][1])}</p></div>${usedRows(w)}`;
async function intro(w){met(w);G.sk[w].in=1;G.fresh=(G.fresh||0)+1;if(calm()&&!G.mute)speak(w);await tell(card(w))}
/* A word that was not known comes again until it is, three times at most. */
async function drill(ws,test){const q=[...ws],bad=new Set(),off={};while(q.length){const w=q.shift(),again=()=>q.splice(Math.min(2,q.length),0,w);if(unmet(w)){await intro(w);again();continue}
  byEar=null;const ok=await test(w),ear=byEar?.w==w;byEar=null;if(ok){if(ear){heardRight(w);if(!bad.has(w))need('mood',2);await writtenNow(w)}else if(!bad.has(w)){used(w);need('mood',2)}}else{bad.add(w);miss(w);off[w]=(off[w]||0)+1;if(off[w]<4)again()}save();hud()}return ws.length-bad.size}
/* Marks the chosen answer; a wrong one shows what the word was. */
/* What a right answer leaves to take in: the pinyin below the sentence and the sentence said aloud. It lasts as long as those two need, and hardly at all
   where there is neither. A tap anywhere (not on a word, EN or a speaker), Space, Enter or the right arrow goes on at once. */
const chars9=t=>(String(t||'').match(/\p{Script=Han}/gu)||[]).length,YES9=/^不?(对|是|可以)的?$/;
const bareOf=(el,fill='')=>{const c=el.cloneNode(true);for(const b of c.querySelectorAll('.blank'))b.textContent=fill;for(const x of c.querySelectorAll('button,small,time,h3,h5,rt,.ens,.hlp9,.py'))x.remove();return c.textContent.replace(/\s+/g,'')};
const pyLine=t=>pyWords(seg9(t));
/* The sentence to take in: the one completed, the one chosen, or the one asked about. */
function told9(w,look){const B=$('body'),b=B.querySelector('.hit'),A=b&&!b.querySelector('.py,[class^="t"]')?bareOf(b):'',L=[...B.querySelectorAll('.cue,.line,.say,.q9,.board1,.slip,.bub')].filter(x=>!x.closest('.tile')&&(chars9(bareOf(x))||x.querySelector('.blank'))).pop();
 if(L?.querySelector('.blank')&&chars9(A)){const t=bareOf(L,A);if(!look)for(const g of L.querySelectorAll('.blank')){g.innerHTML=whole8(esc(A));g.classList.add('full9')}return [t,L]}
 if(chars9(A)&&!YES9.test(A.replace(/[^\u4e00-\u9fff]/g,'')))return [A,b,L];if(L)return [bareOf(L),L];return [String(w||'').replace(/\s/g,''),null]}
/* Its recordings, in one piece or sentence by sentence; none when a part has none. */
async function clips9(t,who='',words=0){const w=LINES[t.replace(/[^\u4e00-\u9fff]/g,'')];for(const L of [[w||t],cut9(t),[t.replace(/[^\u4e00-\u9fff]/g,'')]]){if(!L.length)continue;const ok=await Promise.all(L.map(x=>clip(x,who).then(b=>b||who&&clip(x))));if(ok.every(Boolean))return L}
 /* Put together while playing and never recorded as a whole: by its parts, then the voice of the device, then word by word, which is slow and only for the speaker buttons. */
 const has=async L=>L.length&&(await Promise.all(L.map(x=>clip(x)))).every(Boolean)?L:null,part=t.replace(/[“”《》【】]/g,'').replace(/ *(等于)/,'，$1').split(/[，、；：。！？,.!?:\s]+(?=.*[\u4e00-\u9fff0-9])|[。！？]$/).map(x=>x?.replace(/ /g,'')).filter(Boolean);
 if(!/[\u4e00-\u9fff]/.test(t))return null;const all=[];for(const x of part)all.push(await has([x])||words&&await has(words9(x)));
 if(part.length>1&&all.every((L,i)=>L?.length==1&&L[0]==part[i]))return part;if(window.speechSynthesis?.getVoices().some(v=>/^zh[-_]CN/i.test(v.lang)))return [t];return all.every(Boolean)?all.flat():null}
/* The words of a piece, numbers up to 9999 read as numbers, longer ones digit by digit. */
const count9=n=>n<100?numZh(n):n<1000?`${numZh(n/100|0)} 百${n%100?(n%100<10?' 零 ':' ')+(n%100>9&&n%100<20?'一 ':'')+numZh(n%100):''}`:`${numZh(n/1000|0)} 千${n%1000?(n%1000<100?' 零 ':' ')+count9(n%1000):''}`;
const words9=x=>x.split(/(\d+)/).filter(Boolean).flatMap(p=>/^\d+$/.test(p)?p.length>4||p[0]=='0'?[...p].map(d=>numZh(+d)):count9(+p).split(' '):seg9(p.replace(/[^\u4e00-\u9fff]/g,' ').trim()).filter(Boolean));
const talking9=()=>!!aud&&!aud.paused&&!aud.ended;
function dwell(w,most=2400){cand9=null;const [t,el,L]=told9(w),n=chars9(t),B=$('body');let shown=0;
 const under=(el,t)=>{const k=chars9(t);if(!el||!k||k>30)return;const p=document.createElement('div'),q=!el.matches('.tile')&&el.querySelector(':scope>p');p.className='py after9';p.innerHTML=pyLine(t);(q||el).insertAdjacentElement(q?'afterend':'beforeend',p);if(!q)words8(el.parentElement);shown+=k;p.scrollIntoView({block:'nearest'})};
 if([...B.querySelectorAll('.py')].some(x=>x.offsetParent)){if(el?.querySelector('.py'))shown=n}else{if(L)under(L,bareOf(L));under(el,t)}
 return new Promise(r=>{const said=performance.now()-spoke9<400||talking9(),t0=performance.now();const slow=G.rset.pw||0;let left=(shown||n&&!el?Math.min(most+700,850+n*110):600)*(slow==1?2:1)*PACE,quick=PACE<.2/* the tests */;if(slow==2&&!quick){left=Infinity;B.insertAdjacentHTML('beforeend',`<div class="tap8">${I.go}</div>`)}let busy=!G.mute&&n>0&&!quick,gone=false;
  const end=()=>{if(gone)return;gone=true;clearInterval(a);removeEventListener('click',go,true);removeEventListener('keydown',go,true);r()};
  const go=e=>{if(e.timeStamp<=t0)return;/* the tap that gave the answer */const key=e.type=='keydown';if(key&&!NEXT9.includes(e.key)||$('pop').classList.contains('on'))return;if(!key&&e.target.closest?.('.ic,[data-hp],[data-hw],[data-say9],[data-line]')){left=Math.max(left,900*PACE);return}if(!key&&e.target.closest?.('.z,.en,[data-chr],[data-en],#leave'))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;hush();end()};
  let at=t0;const a=setInterval(()=>{const now=performance.now(),d=now-at;at=now;if(quit9)return end();if($('pop').classList.contains('on'))return;left-=d;if(left<=0&&(quick||!busy&&!talking9()||now-t0>12000*PACE))end()},quick?5:40);addEventListener('click',go,true);addEventListener('keydown',go,true);
  if(busy)(async()=>{if(said)await new Promise(r=>setTimeout(r,400*PACE));else{const L=await clips9(t)||DICT[w]&&await clips9(bare(w));if(L&&!still8([t])&&!still8(L))for(const x of L){if(gone||!await sayLine(x))break}}busy=false})().catch(()=>{busy=false})})}
/* Games that run on without a pause: the right answer is heard while they do. used() tells that it was right, mark() and dwell() say it themselves. */
let cand9=null;const NEXT9=[' ','Enter','ArrowRight'];
const sayOn9=(t,w,right=0)=>{if(t&&!(right&&still8([t]))&&PACE>.2&&!G.mute&&!HEAR&&performance.now()-spoke9>400)clips9(t).then(async L=>{L=L||DICT[w]&&await clips9(bare(w));if(right&&L&&still8(L))return;for(const x of L||[])if(!await sayLine(x))break}).catch(()=>{})},
 /* After an answer: always when it was wrong. */
 sayEnd9=(z,ok)=>{if(!ok||!still8([z]))speak(plain(z))};
const chosen9=()=>{const t=byEar||HEAR?'':told9('',1)[0];cand9=t?{t,at:performance.now()}:null},right9=()=>{const c=cand9;if(!c||c.on||performance.now()-c.at>900)return;c.on=1;setTimeout(()=>{if(cand9==c)sayOn9(c.t,'',1)},120)};
addEventListener('keydown',e=>{if(!NEXT9.includes(e.key)||e.ctrlKey||e.metaKey||e.altKey||askRes?.rows?.length!==0||$('pop').classList.contains('on')||/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(e.target.tagName||'')&&e.target.id!='body')return;const b=[...$('body').querySelectorAll('[data-next]')];if(b.length!=1||!b[0].offsetParent)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)b[0].click()});
/* Marks the chosen answer; a wrong one shows what the word was. more: a card with the same line comes next, which is where it is said. */
async function mark(ok,w,extra='',more=0){cand9=null;document.querySelector('#body .hit')?.classList.add(ok?'good':'bad');if(ok&&(byEar||more)){if(more&&!byEar)sayOn9(told9(w)[0],w,1);await wait(300)}else if(ok)await dwell(w);else await wait(260);if(!ok)await tell(extra||card(w));return ok}
/* Three wrong answers beside w, words already met before others. */
const three=(w,pool,key=x=>x)=>{const seen=new Set([key(w)]),old=x=>typeof x!='string'||!DICT[x]||readable(x)?0:1;return shuffle(pool).sort((a,b)=>old(a)-old(b)).filter(x=>{const k=key(x),q=typeof x=='string'&&(PIC[x]||PICP[x]);if(!k||seen.has(k)||q&&(seen.has(q)||q==(PIC[w]||PICP[w])))return false;seen.add(k);if(q)seen.add(q);return true}).slice(0,3)};
const big=(s,en)=>`<div class="line">${zh(s,en)}</div>`,tiles=(ws,html)=>ws.map(w=>[html(w),w,'tile']),han=w=>`<span lang="zh-CN" class="zh">${whole8(esc(w.replace(/ /g,'')))}</span>`;
async function wordToPic(w,pool,line){ANS=w;const o=shuffle([w,...three(w,pool.filter(x=>PIC[x]),x=>PIC[x])]),a=await ask(typeof line=='string'?line:earTalk(...(line||['',w,'']),w),tiles(o,x=>picture(x,'pt')),{cls:'pics'});return mark(a==w,w)}
async function picToWord(w,pool){ANS=w;const o=shuffle([w,...three(w,pool.filter(x=>PIC[x]),x=>PIC[x])]),a=await ask(`<div class="line">${picture(w)}</div>`,tiles(o,han),{cls:'pics words'});return mark(a==w,w)}
async function wordToPinyin(w){ANS='ok';const a=await ask(big(w),pinyinAnswers(w).map(o=>[o.h,o,'tile']),{cls:'opts py4'});return mark(!!a.ok,w)}
const wordTest=(w,pool)=>!PIC[w]?wordToPinyin(w):G.sk[w]?.ok>0&&Math.random()<.6?picToWord(w,pool):wordToPic(w,pool);

/* A picture to tap: hit(x,y,W,H) gives the name of what is there, or nothing. */
let artHit=null;
/* o.end: a last touch after all the work is done. It has a button to go on without it, and the cross ends the game as finished. */
function askArt(top,hit,o={}){document.querySelector('.taps9')?.remove();ask(top,[],o.end?{bar:`<button class="btn red wide" data-next>${o.end}</button>`}:{});return new Promise((res,rej)=>{const end=f=>v=>{artHit=null;f(v)};askRes={pick(){},next(){if(o.end)end(res)(null)},leave:()=>{if(o.end){quit9=true;end(res)(null)}else end(rej)(LEFT)}};artHit={hit,res:k=>{askRes=null;closeWord();end(res)(k)}};handIn(tapPts)})}
/* Whoever does nothing for a while, counted from the last tap or the end of the voice, sees a hand make the kind of move that is meant. It visits several places,
   so that it does not say which one is right; where only one is left, it points to that. pts gives the places on the screen; line: it draws, instead of tapping. */
/* seconds, seconds more for each character on the page, at most */
const HAND9={wait:8,each:.5,most:30};let handT=0,handAt=0;addEventListener('pointerdown',()=>{handAt=performance.now();document.querySelector('.hand9')?.remove()},true);
function handIn(pts,line){clearInterval(handT);document.querySelector('.hand9')?.remove();const me=askRes,n=($('body').textContent.match(HANS)||[]).join('').length,ms=window.hand9s??Math.min(HAND9.most,HAND9.wait+n*HAND9.each)*1000;handAt=performance.now();
 handT=setInterval(()=>{if(askRes!==me){clearInterval(handT);document.querySelector('.hand9')?.remove();return}if($('pop').classList.contains('on')||document.hidden||talking9()){handAt=Math.max(handAt,performance.now());return}if(performance.now()-handAt<ms)return;const P=pts();if(!P.length)return;handAt=performance.now()+P.length*(line?500:1100);showHand(P,line)},250)}
function tapPts(){const r=ac.getBoundingClientRect(),L=artHit?tapSpots():[];return (L.length>4?shuffle(L).slice(0,4):L).map(([x,y])=>[x+r.left,y+r.top]).sort((a,b)=>b[1]-a[1])}
function showHand(P,line){document.querySelector('.hand9')?.remove();const h=document.createElement('div');h.className='hand9';h.textContent='👆';$('scene').append(h);const K=[],at=([x,y],s)=>`translate(${x-22}px,${y-4}px) scale(${s})`,n=P.length;P.forEach((p,i)=>{if(line)K.push({transform:at(p,.9),opacity:1,offset:.08+i/n*.84});else for(const [d,s] of [[.45,1.1],[.6,.82],[.75,1.1]])K.push({transform:at(p,s),opacity:1,offset:(i+d)/n})});
 h.animate([{transform:at(P[0],1.1),opacity:0,offset:0},...K,{transform:at(P[n-1],1.1),opacity:0,offset:1}],{duration:n*(line?500:1100),easing:'ease-in-out'}).onfinish=()=>h.remove()}
/* A task that was left with the cross is not asked for again on the same day; what it is about can still be opened. */
function putOff9(k){if(!G.todo?.includes(k)||G.req?.k!=k)return;G.todo=G.todo.filter(x=>x!=k);G.req=null;hud();setTimeout(plan,500*PACE)}
/* Pictures are tapped, not dragged: whoever drags has chosen where the finger went down. A tap beside everything shows what can be tapped. */
let artGo=null;const artXY=(x,y)=>{const r=ac.getBoundingClientRect();return [x-r.left,y-r.top,r.width,r.height]},artPick=(x,y)=>{const k=artHit.hit(...artXY(x,y));if(k!=null)artHit.res(k)/* 0 is a place too */;else showTaps()};
ac.addEventListener('pointerdown',e=>{artGo=artHit?{x:e.clientX,y:e.clientY,h:artHit,far:false}:null;if(artHit)try{ac.setPointerCapture(e.pointerId)}catch(_){}});
ac.addEventListener('pointermove',e=>{if(artGo&&Math.hypot(e.clientX-artGo.x,e.clientY-artGo.y)>24)artGo.far=true});
/* a touch the phone takes back, for a swipe from the edge, is no answer */ac.addEventListener('pointercancel',()=>{artGo=null});ac.addEventListener('pointerup',()=>{const g=artGo;if(g?.far&&g.h==artHit&&curArt?.[0]!='shadow9'){artGo={gone:true};artPick(g.x,g.y)}});
ac.addEventListener('click',e=>{const g=artGo;artGo=null;if(artHit&&!g?.gone)artPick(e.clientX,e.clientY)});
/* Every place that answers a tap, found by trying: a ring in the middle of each. */
function tapSpots(){const [,,W,H]=artXY(0,0),st=10,nx=Math.ceil(W/st),ny=Math.ceil(H/st),K=Array.from({length:nx*ny},(_,i)=>{const k=artHit.hit((i%nx+.5)*st,((i/nx|0)+.5)*st,W,H);return k==null?null:k}),done=new Set(),out=[];
 for(let i=0;i<K.length;i++){if(K[i]==null||done.has(i))continue;const L=[i];done.add(i);for(let j=0;j<L.length;j++){const c=L[j],x=c%nx;for(const d of [c-nx,c+nx,x?c-1:-1,x<nx-1?c+1:-1])if(d>=0&&d<K.length&&K[d]===K[i]&&!done.has(d)){done.add(d);L.push(d)}}
  if(L.length<4)continue;const mx=L.reduce((s,c)=>s+c%nx,0)/L.length,my=L.reduce((s,c)=>s+(c/nx|0),0)/L.length,b=L.reduce((a,c)=>Math.hypot(c%nx-mx,(c/nx|0)-my)<Math.hypot(a%nx-mx,(a/nx|0)-my)?c:a);out.push([(b%nx+.5)*st,((b/nx|0)+.5)*st])}return out}
function showTaps(){document.querySelector('.taps9')?.remove();const L=tapSpots();if(!L.length)return;const r=ac.getBoundingClientRect(),d=document.createElement('div');d.className='taps9';d.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;d.innerHTML=L.map(([x,y])=>`<i style="left:${x}px;top:${y}px"></i>`).join('')+`<b>${L.length>1?'Tap one of the rings':'Tap the ring'}</b>`;$('scene').append(d);setTimeout(()=>d.remove(),1800)}
const nearest=(pts,x,y,r)=>{let b=null,d=r;for(const p of pts){const e=Math.hypot(p[1]-x,p[2]-y);if(e<d){d=e;b=p[0]}}return b};

/* ---------- days in the calm stages ---------- */
function plan(){if(!calm()||G.req||!G.seenIntro)return;if(recapDue()){if(paused)return void setTimeout(plan,1500);recap().then(plan);return}if(coFirst()){if(paused)return void setTimeout(plan,1500);playCan(coNext().k).then(plan);return}G.req=stage().next();hud();save();sayReq()}
function done(k){if(G.stage=='baby'){const b=G.bg9=G.bg9||{};b[k]=(b[k]||0)+1}if(G.todo)G.todo=G.todo.filter(x=>x!=k);if(G.req&&(G.req.k==k||!k)){if(!G.req.bad)used(G.req.zh);G.req=null}hud();setTimeout(plan,500*PACE)}
async function sleep(){const ws=[...new Set(G.newd)].filter(w=>DICT[w]&&!G.sk[w]?.rc&&(G.sk[w].in||stageWords().includes(w))),p=prog();G.t=21.5*60;await tell(`<h2>${zh('晚安','good night')}</h2><div class="prog"><b>${p.n}</b> of ${p.all} words read without help<i><u style="width:${p.part*100}%"></u></i></div>${ws.length?`<h3>New today</h3>${wordList(ws)}`:''}`,'Sleep');
 G.newd=[];G.fresh=0;G.d++;G.energy=100;G.food=clamp(G.food,45,100);G.t=480;G.todo=null;G.req=null;save();setTimeout(()=>festTime().then(twTime).then(plan),500)}

/* ---------- growing up ---------- */
async function grow(k){const S=STAGES[k];G.age.push({k:G.stage,d:G.d-G.since+1});G.since=G.d;Object.assign(G,{stage:k,tasks:[],wish:null,ill:null,wx:'晴',req:null,todo:null,fresh:0,newd:[],energy:100,food:70,mood:80,x:S.at[0],y:S.at[1]});if(S.start)S.start();enterStage();save();
 $('scene').classList.remove('close-up');art('grow');await tell(`<div class="reveal"><b>${zh('长大 了 ！','You have grown up!')}</b></div>${lifeLine()}${canSay()}<div class="line sm">${zh(...S.hello)}</div>`,'Go');setTimeout(()=>twTime().then(()=>{plan();if(!calm())tick()}),400)}
function enterStage(){useMap(stage().map());bake();path=[];arrive=null;const q=iso(G.x,G.y,30);cam.x=q[0];cam.y=q[1];cam.free=0;cam.z=clamp(Math.min(VW,560)/340,1.1,1.7)*(MAP.zoom||1);hudKey='';$('bph').hidden=$('bbag').hidden=calm();$('money').innerHTML='';$('task').hidden=true;hud()}
ARTS.grow=(c,W,H)=>{ARTS.out(c,W,H);c.fillStyle='#d9cdb8';c.fillRect(0,H-34,W,34);const n=ORDER.indexOf(G.stage);[n-1,n,n+1].forEach((q,i)=>{const S=STAGES[ORDER[q]];if(!S)return;c.save();c.globalAlpha=[.75,1,.22][i];c.translate(W*(i+.8)/3.400,H-16);const s=i==1?2.200:1.700;c.scale(s,s);person(c,0,0,LOOKS[S.look],{dir:1});c.restore()})};
ARTS.wall=(c,W,H,x)=>{c.fillStyle='#f0dfc0';c.fillRect(0,0,W,H);c.fillStyle='rgba(200,150,90,.18)';for(let i=0;i*28<W;i+=2)c.fillRect(i*28,0,28,H);c.fillStyle='#b98552';c.fillRect(0,H-22,W,22);rr(c,18,20,74,60,4,'#fff');c.fillStyle='#9ed3df';c.fillRect(24,26,29,48);c.fillRect(57,26,29,48);if(x){c.font='54px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(x,W-62,H-54)}};
ARTS.blocks=(c,W,H)=>{ARTS.wall(c,W,H);const K=['#e2574c','#f2b632','#4f86c6','#7dbb42','#b8478a','#f08a3c','#2f9e8f','#c98f55'];c.save();c.translate(W*.24,H-10);c.scale(2,2);person(c,0,0,LOOKS.baby,{dir:1});c.restore();const s=Math.min(24,(H-40)/8);for(let i=0;i<(G.block||0);i++){rr(c,W*.6+((i*7)%5-2)*2,H-12-(i+1)*s,s*2.300,s-1,3,K[i]);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(W*.6+((i*7)%5-2)*2+4,H-9-(i+1)*s,s*1.900,3)}};
ARTS.desk=(c,W,H)=>{ARTS.wall(c,W,H,'📚');c.save();c.translate(W*.5,H-52);c.scale(1.150,1.150);bust(c,0,0,1,myLook());c.restore();c.fillStyle='#c98f55';c.fillRect(0,H-26,W,26);rr(c,W*.5-46,H-36,92,18,2,'#fffdf4');c.fillStyle='#c9d6e0';for(let i=0;i<3;i++)c.fillRect(W*.5-40,H-32+i*4,80,1)};

const STAGES={
 baby:{name:['宝宝','baby'],pic:'👶',look:'baby',calm:1,fresh:12,at:[4.5,8.7],map:()=>HOME,next:()=>babyNext(),enter:k=>babyGo(k),hello:['宝宝 ， 你好 ！','Hello, baby!'],recall:{zh:['玩 积木','to play with blocks'],at:'积木',art:'blocks',done:'太 好 了 ！',few:['mama','我们 先 玩 别的 吧 。',"Let's play something else first."]},
  words:{people:['妈妈','爸爸','爷爷','奶奶','宝宝'],body:['头','手','脚','眼睛','鼻子','嘴巴','耳朵','肚子'],food:['水','牛奶','米饭','苹果','香蕉','鸡蛋','面包'],home:['桌子','椅子','灯','门','窗户','电视','球','书','花','猫','鞋','杯子','衣服','床','厨房','厕所','积木','玩具'],animals:['狗','猫','鸟','鱼','鸡','鸭子','牛','羊','猪','兔子'],vehicles:['汽车','火车','飞机','船'],sky:['太阳','月亮','星星','云','雨','雪','树','山'],clothes:['帽子','裤子','袜子','裙子','手套','外套'],acts:['吃饭','喝','睡觉','走','坐','洗','哭','笑','饿','困','冷','热','疼','高兴','大','小']}},
 kid:{name:['小学生','schoolchild'],pic:'🎒',look:'kid',calm:1,fresh:18,at:[4,6.4],map:()=>LANE,next:()=>kidNext(),enter:k=>kidGo(k),hello:['你 七 岁 了 ！ 今天 去 学校 上课 。','You are seven! Today you go to school.'],recall:{zh:['写 作业','to do homework'],at:'home',art:'desk',done:'写 完 了 ！',few:['mama','今天 没有 作业 。 去 玩 吧 ！','No homework today. Go and play!']},
  words:{num:['一','二','两','三','四','五','六','七','八','九','十'],colour:['红色','黄色','蓝色','绿色','黑色','白色'],animals:['马','熊猫','老虎','大象','猴子','狮子','长颈鹿','企鹅','蛇','熊'],where:['上面','下面','前面','后面','里面','旁边','左边','右边'],move:['站起来','坐下','举手','跑','跳','跳舞','唱歌'],school:['铅笔','本子','书包','尺子','剪刀','眼镜','钥匙','手机','电脑','箱子','房子'],snack:['糖','饼干','果汁','冰淇淋'],place:['学校','操场','小卖部','动物园','少年宫'],hobby:['踢足球','打篮球','打乒乓球','游泳','弹钢琴','下棋','骑自行车','放风筝','做手工','看书'],transport:['公交车','地铁','自行车','出租车','摩托车','高铁'],city:['医院','银行','图书馆','公园','超市','火车站','机场','电影院'],map:['东边','西边','南边','北边','中间','北京','上海','广州','成都','西安'],countries:['中国','美国','墨西哥','英国','法国','德国','日本','西班牙'],seasons:['春天','夏天','秋天','冬天','地球'],time:['早上','中午','下午','晚上','半'],family:['哥哥','姐姐','弟弟','妹妹','叔叔','阿姨']}},
 job:{name:['年轻人','young adult'],pic:'🏙️',look:'me',at:[10.4,11.4],map:()=>CITY,enter:k=>cityEnter(k),hello:['你 长大 了 。 这 是 你 的 新 家 。','You are grown up now. This is your new home.'],recall:{zh:['打 麻将','to play mahjong'],at:'table',art:'table',done:'胡 了 ！',few:['wang','你好 ！ 你 先 去 街 上 看看 吧 。','Hello! Go and look around the street first.']},
  start(){Object.assign(G,{t:9*60,money:200,food:38,energy:90,mood:60,base:0});G.base=skillN()}}};
