/* ---------- calm games for the first stage ----------
   No clock in any of them, and each asks for something else: popping bubbles, moving a lamp, remembering an order, sharing out food.
   They use the words of the baby stage, those already met before others. */
const B9W=STAGES.baby.words,calm9=(pool,n)=>{const r=w=>G.sk[w]?.ok?0:taught(w)?.5:1.6;return shuffle(pool).map(w=>[r(w)+Math.random(),w]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1])};
/* In the first stage these belong to the day, so their words count; from the list of games they are practice. */
const know9=async w=>{if(!DICT[w]||!unmet(w)||taught(w))return;ANS=null;if(!inBook)return intro(w);await tell(card(w));teach(w)},yes9=w=>inBook?usedP(w):used(w),off9b=w=>inBook?missP(w):miss(w);
/* Several taps on one picture under one line: the line is said once, and stays as it is while the taps go on. */
function linePic(who,z,e,w){const html=earTalk(who,z,e,w),me=byEar;return ()=>me&&byEar==me?html:who?talk(who,z,e):big(z,e)}

const mid8=b=>{const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
/* One short sentence that says which move is meant, where the picture alone does not show it. */
const how8=e=>`<p class="mute">${e}</p>`;

/* Bubbles in the bath: every bubble with the named thing in it is popped. */
const BUBW=[...B9W.animals,...B9W.food,...B9W.clothes,...B9W.vehicles].filter(w=>PIC[w]&&w!='水'&&w!='面包');
let bub9=null;
ARTS.bubbles9=(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#cfeaf2');g.addColorStop(1,'#8fcfe0');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.5)';for(let x=17;x<W;x+=44)for(let y=17;y<H;y+=44)c.fillRect(x-1,y-1,3,3);if(!bub9)return;bub9.W=W;bub9.H=H;const r0=Math.min(W/7,H/7.6,52);bub9.r0=r0;
 c.textAlign='center';c.textBaseline='middle';for(const b of bub9.L){if(b.pop>1)continue;const [x,y,r]=bubAt(b,W,H);if(b.pop){c.strokeStyle='#fff';c.lineWidth=3;for(let i=0;i<9;i++){const a=i*.7,q=r*(.7+b.pop*.8);c.beginPath();c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q);c.lineTo(x+Math.cos(a)*(q+9),y+Math.sin(a)*(q+9));c.stroke()}c.globalAlpha=1-b.pop}
  c.font=`${r*1.06}px sans-serif`;c.fillStyle='#000';c.fillText(PIC[b.w],x,y+2);if(!b.pop){const q=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.6,'rgba(255,255,255,.06)');q.addColorStop(1,'rgba(120,170,230,.4)');c.fillStyle=q;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=b.no>0?'#c8281f':'rgba(255,255,255,.95)';c.lineWidth=2.5;c.stroke();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.beginPath();c.arc(x,y,r*.76,3.5,4.4);c.stroke()}c.globalAlpha=1}
 c.fillStyle='#fff';for(let x=0;x<W+30;x+=30){c.beginPath();c.arc(x,H+4+Math.sin(x)*4,22,0,7);c.fill()}};
/* Each bubble keeps to its own place and only sways there, so none hides another and there is no hurry. */
const bubAt=(b,W,H)=>{const r=(bub9.r0||40)*b.s;return [W*(b.c+.5)/3+Math.sin(bub9.t*.6+b.a)*W*.035,(H-24)*(b.q+.5)/3+Math.sin(bub9.t*.45+b.a*2)*H*.018,r]};
ARCADE.bubbles={zh:'吹 泡泡',en:'Bubbles',pic:'🫧',async play(){const W=calm9(BUBW,12);let good=0,of=0;$('scene').classList.add('close-up');artH=0;const stop=live9(dt=>{if(!bub9)return;bub9.t+=dt;for(const b of bub9.L){if(b.pop)b.pop+=dt*3;if(b.no>0)b.no-=dt}if(curArt?.[0]=='bubbles9')paintArt()});
 try{for(let t=0;t<4;t++){const w=W[t],o=shuffle(W.filter(x=>x!=w)).slice(0,3),n=2+rnd(2),kind=t==3?any(['大','小']):'',cells=shuffle([0,1,3,4,5,6,7,8])/* the close button is in the ninth place */,L=(kind?[w,w,w,w,o[0],o[0],o[1],o[1]]:[...Array(n).fill(w),o[0],o[0],o[1],o[1],o[2]]).map((x,i)=>({w:x,c:cells[i]%3,q:cells[i]/3|0,a:Math.random()*6,s:kind?(i%2?.62:1.08):.82+Math.random()*.2,big:i%2?'小':'大'}));
   const right=b=>b.w==w&&(!kind||b.big==kind);bub9={L,t:0};art('bubbles9');for(const x of kind?['泡泡',w,kind]:['泡泡',w])await know9(x);
   const top=linePic('mama',kind?`宝宝 ， ${w} 在 ${kind} 泡泡 里 ！`:`宝宝 ， 拍 ${w} ！`,kind?`Baby, the ${meaning(w)} is in the ${kind=='大'?'big':'small'} bubbles!`:`Baby, tap the ${meaning(w)}!`,w);let bad=0;
   while(L.some(b=>right(b)&&!b.pop)){of++;ANS=L.findIndex(b=>right(b)&&!b.pop);const i=await askArt(top(),(x,y,W,H)=>{let b=null,d=1.15;L.forEach((q,j)=>{if(q.pop)return;const [a,e,r]=bubAt(q,W,H),k=Math.hypot(a-x,e-y)/Math.max(r,24);if(k<d){d=k;b=j}});return b});if(right(L[i])){L[i].pop=.01;good++;note(1+(good*2)%7)}else{L[i].no=.8;bad++;note(1,true);if(bad>2){off9b(w);await tell(card(w))}}}
   if(!bad)yes9(w);ANS=null;await wait(450);await writtenNow(w)}}finally{stop();bub9=null;byEar=null;$('scene').classList.remove('close-up');artH=0}return {n:good,of}}};

/* Shadows on the wall: a thing is found by its outline; the lamp, dragged over the wall, shows the colours under its light. */
const ROUND9=['苹果','球','太阳','月亮','鸡蛋'],SHAW=[...B9W.animals,...B9W.food,...B9W.clothes,...B9W.vehicles,'椅子','书','花','杯子','鞋','树','灯'].filter(w=>PIC[w]&&w!='水');
let sha9=null;const shaCv=document.createElement('canvas');
/* An emoji as a flat dark shape. */
const shape9=(c,e,x,y,s,k)=>{const d=Math.ceil(s*1.5);shaCv.width=shaCv.height=d*2;const q=shaCv.getContext('2d');q.scale(2,2);q.font=`${s}px sans-serif`;q.textAlign='center';q.textBaseline='middle';q.fillText(e,d/2,d/2);q.globalCompositeOperation='source-in';q.fillStyle=k;q.fillRect(0,0,d,d);c.drawImage(shaCv,x-d/2,y-d/2,d,d)};
const shaAt=(i,W,H)=>{const j=i>1?i+1:i;/* the close button is in the corner */return [W*(j%3+.5)/3,H*((j/3|0)+.5)/3]};
ARTS.shadow9=(c,W,H)=>{c.fillStyle='#4a3f63';c.fillRect(0,0,W,H);if(!sha9)return;const {L,open}=sha9,s=Math.min(W/4.4,H/4.1,84);sha9.W=W;sha9.H=H;sha9.lx??=W*.8;sha9.ly??=H*.2;/* the empty corner */const lx=sha9.lx,ly=sha9.ly,R=s*.95,g=c.createRadialGradient(W/2,H/2,20,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'#e8c98a');g.addColorStop(1,'#a87c56');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.textAlign='center';c.textBaseline='middle';L.forEach((w,i)=>{const [x,y]=shaAt(i,W,H);if(open.has(i)){c.fillStyle='rgba(255,253,240,.75)';c.beginPath();c.arc(x,y,s*.72,0,7);c.fill();c.font=`${s}px sans-serif`;c.fillStyle='#000';c.fillText(PIC[w],x,y)}else shape9(c,PIC[w],x,y,s,'#3a2f4a')});
 c.save();c.beginPath();c.arc(lx,ly,R*.62,0,7);c.clip();c.fillStyle='#fff3c4';c.fillRect(0,0,W,H);L.forEach((w,i)=>{const [x,y]=shaAt(i,W,H);c.font=`${s}px sans-serif`;c.fillStyle='#000';c.fillText(PIC[w],x,y)});c.restore();c.strokeStyle='#fff8dd';c.lineWidth=3;c.beginPath();c.arc(lx,ly,R*.62,0,7);c.stroke();if(sha9.bad!=null){const [x,y]=shaAt(sha9.bad,W,H);c.strokeStyle='#c8281f';c.lineWidth=4;c.beginPath();c.arc(x,y,s*.72,0,7);c.stroke()}};
let shaDrag=null;ac.addEventListener('pointerdown',e=>{if(!sha9||curArt?.[0]!='shadow9')return;const r=ac.getBoundingClientRect();shaDrag=[e.clientX,e.clientY,false];sha9.lx=e.clientX-r.left;sha9.ly=e.clientY-r.top;try{ac.setPointerCapture(e.pointerId)}catch(_){}});
ac.addEventListener('pointermove',e=>{if(!sha9||curArt?.[0]!='shadow9'||!shaDrag&&e.pointerType!='mouse')return;const r=ac.getBoundingClientRect();if(shaDrag&&Math.hypot(e.clientX-shaDrag[0],e.clientY-shaDrag[1])>10)shaDrag[2]=true;sha9.lx=e.clientX-r.left;sha9.ly=e.clientY-r.top;paintArt()});
/* Letting go after a drag is not an answer. */
ac.addEventListener('click',e=>{const d=shaDrag;shaDrag=null;if(sha9&&d?.[2])e.stopImmediatePropagation()},true);
ARCADE.shadows={zh:'影子',en:'Shadows on the wall',pic:'🔦',async play(){let n=0;const of=5,P=calm9(SHAW,16),pick=P.filter((w,i)=>!ROUND9.includes(w)||P.findIndex(x=>ROUND9.includes(x))==i).slice(0,8),ask9=pick.slice(0,of);sha9={L:shuffle(pick),open:new Set()};$('scene').classList.add('close-up');artH=0;ac.style.touchAction='none';
 try{art('shadow9');await know9('影子');for(const w of ask9){await know9(w);art('shadow9');const at=sha9.L.indexOf(w);ANS=at;sha9.bad=null;const top=linePic(any(['papa','ye']),`${w} 的 影子 在 哪里 ？`,`Where is the shadow of the ${meaning(w)}?`,w),i=await askArt(top()+how8('Drag the lamp to see the colours. Tap your answer.'),(x,y,W,H)=>{const j=nearest(sha9.L.map((_,i)=>[i,...shaAt(i,W,H)]),x,y,Math.min(W,H)/5.5);return j!=null&&sha9.open.has(j)?null:j});
   sha9.open.add(at);if(i==at){n++;yes9(w);art('shadow9');await writtenNow(w)}else{sha9.bad=i;off9b(w);art('shadow9');await tell(card(w))}}}finally{sha9=null;shaDrag=null;byEar=null;ac.style.touchAction='';$('scene').classList.remove('close-up');artH=0}return {n,of}}};

/* Bedtime: in every round one more animal goes to sleep; then they are put to bed in the same order. What was said may be heard as often as one likes. */
let bed9=null;
ARTS.beds9=(c,W,H)=>{c.fillStyle='#26304f';c.fillRect(0,0,W,H);c.fillStyle='#ffe9a0';c.beginPath();c.arc(W*.88,34,17,0,7);c.fill();c.fillStyle='#26304f';c.beginPath();c.arc(W*.88-8,29,15,0,7);c.fill();c.fillStyle='#fff';for(let i=0;i<22;i++)c.fillRect((i*83+17)%W,(i*47+9)%(H*.55),2,2);if(!bed9)return;const {L,done,now}=bed9,n=L.length,w=Math.min(74,(W-16)/n),x0=(W-w*n)/2,y=H-16;
 for(let i=0;i<n;i++){const x=x0+i*w+4,a=i<done.length?done[i]:now==i?L[i]:null;rr(c,x,y-34,w-8,34,7,'#8a5d31');rr(c,x+3,y-42,w-14,16,6,'#fff');rr(c,x+2,y-26,w-12,24,6,['#5f97b6','#c9704a','#6fa25a','#b8478a','#c99a2e'][i%5]);if(a){c.font=`${w*.52}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(PIC[a],x+(w-8)/2,y-44);if(i<done.length)txt(c,'z',x+w*.72,y-66+Math.sin(ph*2+i)*2,15,'#fff')}}};
ARCADE.bedtime={zh:'睡觉 了',en:'Bedtime',pic:'🌙',async play(){let n=0,of=0;const A=calm9(B9W.animals.filter(w=>PIC[w]),5),say9=w=>`${w} 睡觉 了 。`,en=w=>`The ${meaning(w)} has gone to sleep.`,order=shuffle(A);art('beds9');
 for(const w of ['睡觉',...order])await know9(w);
 try{for(let v=2;v<=4;v++){const L=order.slice(0,v);bed9={L,done:[],now:-1};let bad=0,first=true;
  const sing9=async()=>{bed9.done=[];for(let i=0;i<v;i++){bed9.now=i;$('body').innerHTML=`<div class="line">${zh(say9(L[i]),en(L[i]))}</div>`;paintArt();const t=performance.now();if(!G.mute&&PACE>.2)await sayLine(say9(L[i]));const left=(G.mute?1300:750)*PACE-(performance.now()-t)+250*PACE;await wait(Math.max(60,left/PACE));if(quit9)break}bed9.now=-1;paintArt()};
  while(bed9.done.length<v){if(first){first=false;await sing9()}const k=bed9.done.length;ANS=L[k];const a=await ask(big('谁 睡觉 了 ？','Who went to sleep?').replace('line','line sm')+`<p class="mute">In the same order: ${k+1} of ${v}</p>`,[...A.map(w=>[picture(w,'pt'),w,'tile']),[I.spk,'again','tile']],{cls:'pics by3 beds9'});if(a=='again'){await sing9();continue}of++;
   if(a==L[k]){n++;note(1+(k*2)%7);bed9.done.push(a);yes9(a);paintArt()}else{bad++;note(1,true);off9b(L[k]);await tell(`<div class="line">${zh(say9(L[k]),en(L[k]))}</div>${picture(L[k])}`)}}
  ANS=null;await wait(500)}
  await tell(big('大家 都 睡觉 了 。 晚安 ！','Everyone is in bed. Good night!'))}finally{bed9=null}return {n,of}}};

/* Feeding the toy animals: who wants what is said in one sentence, then the food is shared out. */
const FOOD9=B9W.food.filter(w=>PIC[w]),eat9=w=>w=='水'||w=='牛奶'?'喝':'吃';
ARCADE.feed={zh:'喂 小 动物',en:'Feeding the toys',pic:'🥣',async play(){let n=0;const of=9,A=calm9(B9W.animals.filter(w=>PIC[w]&&w!='鱼'),6),F=calm9(FOOD9,5);art('wall',null,'🧸');for(const w of ['想','也'])await know9(w);
 for(let t=0;t<3;t++){const Z=shuffle(A.slice(0,3+t)).slice(0,3),K=shuffle(F.slice(0,4)),want=t==1?[K[0],K[0],K[1]]:[K[0],K[1],K[2]],the=w=>'the '+meaning(w),does=w=>`${eat9(w)=='喝'?'drink':'eat'} ${meaning(w)}`;
  const z=(t==1?`${Z[0]} 想 ${eat9(K[0])} ${K[0]} ， ${Z[1]} 也 想 ${eat9(K[0])} ${K[0]} ， ${Z[2]} 想 ${eat9(K[1])} ${K[1]}`:Z.map((w,i)=>`${w} 想 ${eat9(want[i])} ${want[i]}`).join(' ， '))+' 。',e0=t==1?`${the(Z[0])} wants to ${does(K[0])}, ${the(Z[1])} wants to ${does(K[0])} too, ${the(Z[2])} wants to ${does(K[1])}.`:Z.map((w,i)=>`${the(w)} wants to ${does(want[i])}`).join(', ')+'.',e=e0[0].toUpperCase()+e0.slice(1);
  for(const w of [...Z,...new Set(want)])await know9(w);art('wall',null,'🧸');const show=shuffle(Z),got={},goal=w=>want[Z.indexOf(w)];let on=null,who=null;
  for(;;){const left=show.find(w=>got[w]!=goal(w));ANS=left?on==goal(left)?'a'+left:'f'+goal(left):'ok';const full=show.every(w=>got[w]),p9=ask(`<div class="lines">${zh(z,e)}</div>${t?'':'<p class="mute">Tap a food, then the animal that wants it.</p>'}`,[...show.map(w=>[`<span class="pt ${who==w?'on9':''}">${PIC[w]}</span><span class="bowl9">${got[w]?PIC[got[w]]:'🥣'}</span>`,'a'+w,'tile']),...K.map(w=>[`<span class="pt ${on==w?'on9':''}">${PIC[w]}</span>`,'f'+w,'tile'])],{cls:'pics feed9',cold:1,bar:full?`<button class="btn red wide" data-next>OK</button>`:''});if(!full)handIn(()=>{const T=[...document.querySelectorAll('.feed9 .tile')].map(mid8),f=shuffle(T.slice(3)),q=shuffle(T.slice(0,3));return [f[0],q[0],f[1],q[1]]});const a=await p9;
   if(a==null)break;const x=a.slice(1);if(a[0]=='f'){if(who){got[who]=x;who=null}else on=x}else if(on)got[x]=on;else who=who==x?null:x}
  const ok=show.filter(w=>got[w]==goal(w)).length;n+=ok;if(ok==3){used(z);for(const w of [...Z,...new Set(want)])yes9(w);toast(zh('谢谢 ！'))}else{for(const w of show)if(got[w]!=goal(w))off9b(goal(w));await tell(`<div class="lines">${zh(z,e)}</div><div class="line">${show.map(w=>`${PIC[w]}${PIC[goal(w)]}`).join('　')}</div>`)}}
 return {n,of}}};

/* Peekaboo, what is missing and tidying up come from Lebenslauf. Five hiding places: x, y of the front edge, width, height. First everyone peeks out,
   then they hide completely and have to be remembered. */
const HIDE9=[[.18,.60,.26,.24],[.5,.54,.26,.22],[.82,.60,.26,.24],[.32,.97,.28,.24],[.70,.97,.28,.24]],KIN8={妈妈:'mama',爸爸:'papa',爷爷:'ye',奶奶:'nai'},emo8=(c,w,x,y,s)=>{c.font=`${s}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(PIC[w],x,y)};
ARTS.peek9=(c,W,H,{L=[],up=()=>1}={})=>{c.fillStyle='#dfe9d8';c.fillRect(0,0,W,H);c.fillStyle='rgba(120,150,110,.14)';for(let x=0;x<W;x+=44)c.fillRect(x,0,20,H*.6);c.fillStyle='#c99a63';c.fillRect(0,H*.5,W,H*.5);c.fillStyle='rgba(255,255,255,.14)';for(let y=H*.5;y<H;y+=22)c.fillRect(0,y,W,2);
 const K=['#c8433a','#c98f55','#4f86c6','#8fb8a0','#e0a93a'];HIDE9.forEach(([x,y,w,h],i)=>{const X=x*W,Y=y*H,B=w*W,T1=h*H,s=Math.min(B*.8,T1*1.15),out=up(i),k=L[i];
  if(k&&out>0){c.save();c.beginPath();c.rect(X-B*.7,0,B*1.4,Y-T1*.35);c.clip();const top=Y-T1-s*.95*out+s*.5;if(KIN8[k])bust(c,X,top+s*.12,s/105,LOOKS[KIN8[k]]);else emo8(c,k,X,top,s*.8);c.restore()}
  c.fillStyle='rgba(0,0,0,.14)';c.beginPath();c.ellipse(X,Y,B*.56,7,0,0,7);c.fill();const y0=Y-T1;
  if(i==0||i==2){rr(c,X-B*.5,y0,B,T1,14,K[i]);rr(c,X-B*.56,y0+T1*.35,B*.2,T1*.65,9,K[i]);rr(c,X+B*.36,y0+T1*.35,B*.2,T1*.65,9,K[i]);c.fillStyle='rgba(0,0,0,.13)';c.fillRect(X-B*.36,y0+T1*.55,B*.72,3)}
  else if(i==1){rr(c,X-B*.5,y0,B,T1,3,K[i]);c.strokeStyle='#8a5d31';c.lineWidth=2;for(let j=1;j<4;j++){c.beginPath();c.moveTo(X-B*.5,y0+T1*j/4);c.lineTo(X+B*.5,y0+T1*j/4);c.stroke()}}
  else if(i==3){c.fillStyle=K[i];c.beginPath();c.moveTo(X-B*.55,Y);c.quadraticCurveTo(X-B*.5,y0-4,X-B*.2,y0+4);c.quadraticCurveTo(X,y0-8,X+B*.25,y0+3);c.quadraticCurveTo(X+B*.5,y0,X+B*.55,Y);c.fill();c.fillStyle='rgba(255,255,255,.55)';for(let j=0;j<6;j++){c.beginPath();c.arc(X-B*.36+j*B*.145,Y-T1*(j%2?.3:.62),4,0,7);c.fill()}}
  else{rr(c,X-B*.5,y0,B,T1,12,K[i]);c.strokeStyle='rgba(120,70,20,.45)';c.lineWidth=2;for(let j=1;j<7;j++){c.beginPath();c.moveTo(X-B*.5+j*B/7,y0+4);c.lineTo(X-B*.5+j*B/7,Y-4);c.stroke()}c.strokeRect(X-B*.5+3,y0+T1*.45,B-6,2)}})};
const hideAt9=(x,y,W,H)=>nearest(HIDE9.map(([a,b,,h],i)=>[i,a*W,(b-h*.75)*H]),x,y,Math.min(W,H)*.34);
ARCADE.peek={zh:'躲猫猫',en:'Peekaboo',pic:'🙈',async play(){let n=0;const five=calm9([...Object.keys(KIN8),...B9W.animals.filter(w=>PIC[w])],5);art('wall','nai');for(const w of five)await know9(w);$('scene').classList.add('close-up');artH=0;
 try{for(const how of [.4,0]){const L=shuffle(five),open=new Set,show=()=>art('peek9',null,{L,up:i=>open.has(i)?1:how});
  if(!how){art('peek9',null,{L});ANS=null;await tell(talk('nai','看 好 了 ， 他们 要 躲 起来 了 ！','Watch closely, they are going to hide!'),'Next');for(let i=0;i<=6;i++){art('peek9',null,{L,up:()=>1-i/6});await wait(45)}}
  for(const w of shuffle(five).slice(0,how?3:4)){show();const at=L.indexOf(w),top=linePic('nai',`${w} 在 哪里 ？`,`Where is ${theEn(w)}?`,w);let first=true;for(;;){ANS=at;const a=await askArt(top(),hideAt9);open.add(a);show();if(a==at)break;if(first)off9b(w);first=false;await wait(800);open.delete(a);show()}
   if(first){n++;yes9(w)}ANS=null;await writtenNow(w)}}}finally{byEar=null;$('scene').classList.remove('close-up');artH=0}return {n,of:7}}};

/* A tray of things, a cloth over it, and one of them is gone. */
const TRAY9=[...B9W.food,...B9W.clothes,...B9W.animals,'杯子','书','球','鞋'].filter(w=>PIC[w]&&w!='水');
ARTS.tray9=(c,W,H,o={})=>{const L=o.L||[];c.fillStyle='#f3e3cf';c.fillRect(0,0,W,H);const w=Math.min(W-84,460),h=H*.86,x=(W-68-w)/2+4,y=H*.06,mid=x+w/2;rr(c,x+3,y+6,w,h,22,'rgba(0,0,0,.18)');rr(c,x,y,w,h,22,'#a5733f');rr(c,x+9,y+9,w-18,h-18,16,'#d9a066');
 const n=L.length,cols=n>3?3:n,rows=Math.ceil(n/3),s=Math.min(w/cols*.55,h/rows*.6);L.forEach((k,i)=>{const r=i/cols|0,m=Math.min(cols,n-r*cols),X=mid+(i%cols-(m-1)/2)*(w/cols*.92),Y=y+h*(r+.5)/rows;if(k==o.gone){c.setLineDash([5,5]);c.strokeStyle='rgba(90,50,20,.55)';c.lineWidth=2;c.beginPath();c.arc(X,Y,s*.5,0,7);c.stroke();c.setLineDash([])}else emo8(c,k,X,Y,s)});
 if(o.cloth){const d=o.cloth;c.save();c.beginPath();c.rect(0,0,W,y+h*d+14);c.clip();rr(c,x-8,y-10,w+16,h+18,16,'#4f86c6');c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<8;i++)for(let j=0;j<6;j++){c.beginPath();c.arc(x+14+i*w/7.6,y+8+j*h/5.4,5,0,7);c.fill()}c.restore()}};
ARCADE.gone={zh:'什么 不见 了 ？',en:'What is missing?',pic:'🧺',async play(){let n=0;const P=calm9(TRAY9,9),of=5;for(const [i,w] of P.slice(0,of).entries()){const more=shuffle(P.filter(x=>x!=w)),L=shuffle([w,...more.slice(0,2+i)]);art('tray9',null,{L});await know9(w);ANS=null;await tell(talk('ye','好好 看 ！','Look closely!'),'Next');
  for(let d=0;d<=5;d++){art('tray9',null,{L,cloth:d/5});await wait(45)}await wait(350);const M=shuffle(L);for(let d=5;d>=0;d--){art('tray9',null,{L:M,cloth:d/5,gone:w});await wait(45)}
  const inn=L.filter(x=>x!=w),off=more.filter(x=>!L.includes(x)),O=[...inn.slice(0,2),...off.slice(0,1)];for(const x of inn.slice(2))if(O.length<3)O.push(x);ANS=w;const a=await ask(talk('ye','什么 不见 了 ？','What is missing?'),tiles(shuffle([w,...O]),han),{cls:'pics words low',idk:0});if(a==w){n++;yes9(w)}else off9b(w);await mark(a==w,w)}return {n,of}}};

/* A thing is named, and it goes to the kitchen, into the wardrobe or into the toy box. */
const TIDY9={k:['厨房','the kitchen'],w:['衣柜','the wardrobe'],b:['箱子','the box']},tidyOf=w=>B9W.food.includes(w)||w=='杯子'?'k':B9W.clothes.includes(w)||w=='鞋'?'w':'b';
ARTS.tidy9=(c,W,H,S={})=>{c.fillStyle='#e8e2f0';c.fillRect(0,0,W,H);c.fillStyle='#b98552';c.fillRect(0,H-22,W,22);const f=H-22,u=Math.min(W*.3,150),put=(k,x,y,s)=>(S[k]||[]).slice(-6).forEach((w,i)=>emo8(c,w,x+(i%2?1:-1)*s*.62,y-s*.35-(i/2|0)*s*1.25,s));
 let x=W*.18;rr(c,x-u*.5,f-H*.36,u,H*.36,4,'#e9e4d8');rr(c,x-u*.53,f-H*.39,u*1.06,H*.05,4,'#a5733f');rr(c,x-u*.42,f-H*.27,u*.84,H*.23,4,'#c5ccd0');rr(c,x-u*.33,f-H*.22,u*.66,H*.15,4,'#30383c');for(const d of [-1,1]){c.fillStyle='#e2574c';c.beginPath();c.ellipse(x+d*u*.22,f-H*.395,u*.13,4,0,0,7);c.fill()}put('k',x,f-H*.43,u*.3);
 x=W*.52;rr(c,x-u*.46,f-H*.78,u*.92,H*.78,6,'#8a5d31');rr(c,x-u*.39,f-H*.74,u*.78,H*.7,3,'#5b3b1e');c.fillStyle='#d9d3c4';c.fillRect(x-u*.39,f-H*.67,u*.78,3);put('w',x,f-H*.1,u*.29);
 x=W*.83;put('b',x,f-H*.2,u*.32);rr(c,x-u*.48,f-H*.24,u*.96,H*.24,5,'#7dbb42');c.fillStyle='rgba(0,0,0,.14)';c.fillRect(x-u*.48,f-H*.13,u*.96,3);
 for(const [k,X,Y] of [['k',W*.18,f-H*.05],['w',W*.52,f-H*.71],['b',W*.83,f-H*.16]]){const z=clamp(u*.18,15,22),w=z*2+14;rr(c,X-w/2,Y-z*.75,w,z*1.5,4,'#fffdf6');txt(c,TIDY9[k][0],X,Y,z,'#1d1d1b')}};
ARCADE.tidy={zh:'收拾 东西',en:'Tidying up',pic:'🧹',async play(){let n=0;const G3=[[...B9W.food.filter(w=>w!='水'),'杯子'],[...B9W.clothes,'鞋'],[...B9W.animals,...B9W.vehicles,'球','积木']],P=shuffle(G3.flatMap(g=>calm9(g,3))).slice(0,8),S={};art('wall','mama','🧸');for(const w of ['厨房','衣柜','箱子','放'])await know9(w);$('scene').classList.add('close-up');artH=0;
 try{for(const w of P){art('tidy9',null,S);await know9(w);const r=tidyOf(w),top=linePic('mama',`${w} 放 在 哪里 ？`,`Where does the ${meaning(w)} go?`,w);ANS=r;const a=await askArt(top(),(x,y,W)=>x<W*.35?'k':x<W*.68?'w':'b');(S[r]??=[]).push(w);art('tidy9',null,S);
  if(a==r){n++;yes9(w);yes9(TIDY9[r][0]);ANS=null;await writtenNow(w)}else{off9b(w);await tell(card(w)+`<div class="line sm">${zh(`${w} 放 在 ${TIDY9[r][0]} 里 。`,`The ${meaning(w)} goes into ${TIDY9[r][1]}.`)}</div>`)}}}finally{byEar=null;$('scene').classList.remove('close-up');artH=0}return {n,of:P.length}}};

/* Traditional nursery rhymes: heard as a whole, then told again with the pictures in the right order. */
const RHYME9=[['小 老鼠 上 灯台','🐭',['老鼠','灯','油'],['小 老鼠 ， 上 灯台 。','A little mouse climbs up the lampstand.','🐭'],['偷 油 吃 ， 下 不 来 。','It steals some oil to eat and cannot get down.','🏮'],['喵 喵 喵 ， 猫 来 了 ！','Meow, meow, meow, here comes the cat!','🐱'],['叽里咕噜 滚 下来 。','Down it tumbles, head over heels.','💫']],
 ['小 白兔','🐰',['兔子','耳朵','萝卜'],['小 白兔 ， 白 又 白 。','Little white rabbit, white as can be.','🐰'],['两 只 耳朵 竖 起来 。','Two ears standing up.','👂'],['爱 吃 萝卜 爱 吃 菜 。','It loves radishes and it loves greens.','🥕'],['蹦蹦跳跳 真 可爱 。','Hopping and skipping, so sweet.','💗']],
 ['摇 到 外婆 桥','🛶',['外婆','桥','糖'],['摇 啊 摇 ， 摇 到 外婆 桥 。','Row, row, row to Grandma’s bridge.','🛶'],['外婆 叫 我 好 宝宝 。','Grandma calls me a good baby.','👵'],['糖 一 包 ， 果 一 包 。','A bag of sweets, a bag of fruit.','🍬'],['还 有 饼 儿 还 有 糕 。','And there are biscuits and there is cake.','🥮']],
 ['一 只 青蛙','🐸',['青蛙','嘴','眼睛','腿'],['一 只 青蛙 一 张 嘴 。','One frog has one mouth.','🐸'],['两 只 眼睛 四 条 腿 。','Two eyes and four legs.','👀'],['扑通 一 声 跳 下 水 。','Splash, into the water it jumps.','💦']]];
ARCADE.rhyme={zh:'儿歌',en:'Nursery rhymes',pic:'🎶',async play(){const D=G.rhy9=G.rhy9||{},R=shuffle(RHYME9).sort((a,b)=>(D[a[0]]||0)-(D[b[0]]||0))[0],L=R.slice(3),row=([z,e],on)=>`<div class="line sm${on?' now9':''}">${zh(z,e)}</div>`,top=`<h2>${zh(R[0])}</h2>`;let n=0;art('wall','nai',R[1]);for(const w of R[2])await know9(w);
 let gone=false;(async()=>{await wait(300);for(const [z] of L)if(gone||G.mute||!await sayLine(z))return})();ANS=null;await tell(top+`<div class="rhy9">${L.map(l=>row(l)).join('')}</div>`,'Next');gone=true;hush();
 const tilesL=shuffle(L);for(let i=0;i<L.length;i++){let ok=true;for(;;){ANS=L[i];const a=await ask(top+`<div class="rhy9">${i?L.slice(0,i).map(l=>row(l)).join('')+'<p class="mute">Which line comes next?</p>':big('怎么 开始 ？','How does it begin?').replace('line','line sm')}</div>`,tilesL.map(l=>[`<span class="pt" style="${L.indexOf(l)<i?'opacity:.25':''}">${l[2]}</span>`,l,'tile']),{cls:'pics rhy4',cold:1});if(a==L[i])break;if(L.indexOf(a)<i)continue;ok=false;note(1,true);await tell(row(L[i])+enBtn(L[i][1])+`<div class="line">${L[i][2]}</div>`)}
  if(ok)n++;$('body').innerHTML=top+`<div class="rhy9">${L.slice(0,i+1).map((l,j)=>row(l,j==i)).join('')}</div>`;if(!G.mute&&PACE>.2)await sayLine(L[i][0]);else await wait(700)}
 D[R[0]]=(D[R[0]]||0)+1;for(const w of R[2])yes9(w);return {n,of:L.length}}};

/* Stacking cubes: which colour goes where is said, and tapped. With one tower a tap on a cube is enough; with two, the tower is tapped as well, in either
   order. A colour that lies on top of a tower is never among the loose cubes too, so there is only one way to read the sentence. A cube lies nearly
   straight, after a mistake far less so; once the weight above any cube is past its edge, the tower comes down. */
const CUBE9={红色:['#e2574c','#f08a80','#b53c33'],蓝色:['#4f86c6','#86b0e0','#375f94'],黄色:['#f2b632','#ffd676','#bd8717'],绿色:['#6fae3a','#a0d472','#4c7d25']},MAX9=6;
let cub9=null;
const cubS=(W,H)=>Math.min(W/6.6,(H-30)/(MAX9+2.6),58),cubGeo=(W,H)=>{const s=cubS(W,H),n=cub9.T.length;return {s,floor:H-s*1.5-20,x:i=>n<2?W*.44:W*(i?.66:.25)}},trayX=(i,W)=>W*(i+.5)/cub9.tray.length;
/* The centre of each cube of a tower, measured in cubes from its foot. */
const leans=t=>{let x=0;return t.c.map((c,i)=>x+=i?c.dx:0)};
/* How far the weight above some cube is out of its middle; past half a cube it falls. Answers the worst place. */
function sway9(t){const X=leans(t);let worst=[0,0];for(let j=0;j<X.length-1;j++){const up=X.slice(j+1),d=up.reduce((a,b)=>a+b,0)/up.length-X[j];if(Math.abs(d)>Math.abs(worst[1]))worst=[j,d]}return worst}
function cube9(c,x,y,s,w,r=0,bad){const [k,l,d]=CUBE9[w],e=s*.2;c.save();c.translate(x,y-s/2);c.rotate(r);poly(c,[[-s/2,-s/2],[-s/2+e,-s/2-e],[s/2+e,-s/2-e],[s/2,-s/2]],l);poly(c,[[s/2,-s/2],[s/2+e,-s/2-e],[s/2+e,s/2-e],[s/2,s/2]],d);c.fillStyle=k;c.fillRect(-s/2,-s/2,s,s);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=Math.max(1.5,s*.05);c.strokeRect(-s*.32,-s*.32,s*.64,s*.64);if(bad){c.strokeStyle='#c8281f';c.lineWidth=4;c.strokeRect(-s/2,-s/2,s,s)}c.restore()}
ARTS.stack9=(c,W,H)=>{c.fillStyle='#f6ead2';c.fillRect(0,0,W,H);c.fillStyle='rgba(200,150,90,.12)';for(let x=0;x<W;x+=40)c.fillRect(x,0,18,H);if(!cub9)return;cub9.W=W;cub9.H=H;const {s,floor,x}=cubGeo(W,H);c.fillStyle='#c99a63';c.fillRect(0,floor-s*.45,W,H);c.fillStyle='rgba(255,255,255,.14)';for(let y=floor-s*.45;y<H;y+=20)c.fillRect(0,y,W,2);c.fillStyle='#8fb8a0';c.beginPath();c.ellipse(W/2,H-s*.55,W*.49,s*.72,0,0,7);c.fill();
 cub9.T.forEach((t,i)=>{const X=leans(t),[at,d]=sway9(t),sh=(t.shake||0)*Math.sin(cub9.t*30)*.05,sw=Math.sin(cub9.t*2.4)*Math.max(0,Math.abs(d)-.2)*.16+sh;c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.ellipse(x(i)+s*.1,floor,s*.72,s*.16,0,0,7);c.fill();t.c.forEach((b,j)=>cube9(c,x(i)+(X[j]+sw*Math.max(0,j-at))*s,floor-j*s-(b.drop||0)*s,s,b.w))});
 for(const f of cub9.fall)cube9(c,f.x,f.y,s,f.w,f.r);
 cub9.tray.forEach((w,i)=>{if(!w)return;const up=cub9.hold===i;cube9(c,trayX(i,W),H-(up?20:10),s,w,0,cub9.bad===i);if(up){c.strokeStyle='#fff';c.lineWidth=3.5;c.strokeRect(trayX(i,W)-s*.6,H-22-s*1.06,s*1.2,s*1.14)}});
 /* two towers: a place on top of each while a cube is up, a frame round the one tapped first */
 if(cub9.T.length>1)cub9.T.forEach((t,i)=>{const X=x(i)+leans(t).at(-1)*s,Y=floor-t.c.length*s;if(cub9.hold!=null){c.setLineDash([6,5]);c.strokeStyle='#8a5d31';c.lineWidth=2.5;c.strokeRect(X-s*.46,Y-s*1.2,s*.92,s*.92);c.setLineDash([])}else if(cub9.aim===i){c.strokeStyle='#fff';c.lineWidth=3.5;c.strokeRect(X-s*.56,Y-s*.06,s*1.12,s*1.12)}})};
/* What is tapped: a loose cube 'c2', or with two towers one of them, 't1'. */
const cubHit=(x,y,W,H)=>{const {s,floor,x:tx}=cubGeo(W,H);if(y>floor+s*.2){const i=nearest(cub9.tray.map((w,i)=>w?[i,trayX(i,W),H-10-s/2]:null).filter(Boolean),x,y,s*1.3);return i==null?null:'c'+i}
 if(cub9.T.length<2)return null;const i=Math.abs(x-tx(0))<Math.abs(x-tx(1))?0:1;return Math.abs(x-tx(i))<s*1.7&&y>floor-(cub9.T[i].c.length+1.6)*s?'t'+i:null};
/* Down it comes: everything above the weak place falls to that side. */
async function tumble9(i,all){const t=cub9.T[i],{s,floor,x}=cubGeo(cub9.W,cub9.H),X=leans(t),[at,d]=all?[0,all]:sway9(t);cub9.fall=t.c.slice(at+1).map((b,k)=>({w:b.w,x:x(i)+X[at+1+k]*s,y:floor-(at+1+k)*s,r:0,vx:(d>0?1:-1)*(30+k*26),vy:-20-k*8,vr:(d>0?1:-1)*(1.5+k*.7),floor:floor+s*.4+rnd(9)}));t.c=t.c.slice(0,at+1);note(1,true);for(let k=0;k<3;k++)setTimeout(()=>note(1+k,true),160*k+200);await wait(1200);cub9.fall=[]}
ARCADE.stack={zh:'搭 积木',en:'Stacking cubes',pic:'🧱',async play(){let n=0,of=0;const K=shuffle(Object.keys(CUBE9)),lay=(t,w,dx=0)=>cub9.T[t].c.push({w,dx,drop:.35});
 cub9={T:[{c:[]}],tray:[],fall:[],t:0};$('scene').classList.add('close-up','live9');artH=0;
 const stop=live9(dt=>{if(!cub9)return;cub9.t+=dt;for(const t of cub9.T){t.shake=Math.max(0,(t.shake||0)-dt*1.4);for(const b of t.c)if(b.drop)b.drop=Math.max(0,b.drop-dt*2.4)}for(const f of cub9.fall){f.vy+=620*dt;f.x+=f.vx*dt;f.y=Math.min(f.floor,f.y+f.vy*dt);if(f.y<f.floor)f.r+=f.vr*dt;else{f.vx*=.9;f.vy=0}}if(curArt?.[0]=='stack9')paintArt()});
 /* One cube, until it lies where it belongs. */
 const topOf=i=>cub9.T[i].c.at(-1).w,loose=(w,n)=>{const no=cub9.T.map((_,i)=>topOf(i));cub9.tray=shuffle([w,...shuffle(K.filter(k=>k!=w&&!no.includes(k))).slice(0,n-1)])};
 const put=async(w,t,z,e)=>{await know9(w);await know9('上面');const two=cub9.T.length>1,line=linePic('mama',z,e,w),top=()=>line()+how8(two?'Tap the cube, then the tower it goes on.':'Tap the cube that goes on the tower.');let bad=0;of++;for(;;){cub9.hold=null;cub9.aim=two?null:0;
   while(cub9.hold==null||cub9.aim==null){ANS=cub9.hold==null?'c'+cub9.tray.indexOf(w):'t'+t;art('stack9');const a=await askArt(top(),cubHit);cub9.bad=null;if(a[0]=='c')cub9.hold=+a[1];else cub9.aim=+a[1]}
   const c=cub9.hold,to=cub9.aim;cub9.hold=cub9.aim=null;
   if(to!=t||cub9.tray[c]!=w){cub9.T[to].shake=1;if(cub9.tray[c]!=w)cub9.bad=c;note(1,true);if(++bad==1)off9b(w);/* a second mistake brings the tower down */if(bad==2&&cub9.T[to].c.length>2){ANS=null;await tumble9(to,rnd(2)?1:-1);cub9.bad=null;await tell(card(w)+`<div class="line sm">${zh(z,e)}</div>`);return false}await wait(350);if(bad>1){cub9.bad=null;await tell(card(w)+`<div class="line sm">${zh(z,e)}</div>`)}continue}
   cub9.tray[c]=null;const T=cub9.T[t],i=T.c.length;lay(t,w,bad?any([-.34,.34]):Math.random()*.24-.12);note(1+i%7);ANS=null;if(!bad){n++;yes9(w)}await wait(420);if(Math.abs(sway9(T)[1])>.5){$('body').innerHTML=talk('mama','哎呀 ， 倒 了 ！','Oh dear, it fell over!');sayAs('mama','哎呀 ， 倒 了 ！');await tumble9(t);return false}return true}};
 const on=(w,b)=>[`${w} 的 放 在 ${b} 的 上面 。`,`Put the ${meaning(w)} one on top of the ${meaning(b)} one.`];
 try{const [A,B,C,D]=K;art('stack9');for(const w of ['积木',A,B,'放','上面'])await know9(w);
  /* one tower */lay(0,A);loose(B,2);await put(B,0,...on(B,A));loose(A,2);await put(A,0,...on(A,B));
  /* two towers, so that the second colour counts too */await know9(C);await know9(D);cub9.T=[{c:[]},{c:[]}];lay(0,A);lay(1,B);
  for(let i=0;i<4;i++){const t=rnd(2),w=any(K.filter(k=>k!=topOf(0)&&k!=topOf(1)));loose(w,2);await put(w,t,...on(w,topOf(t)))}
  /* as high as it will go */await know9('高');cub9.T=[{c:[]}];lay(0,any(K));cub9.tray=[];ANS=null;await tell(talk('mama','我们 搭 高 高 的 ！','Let’s build it really high!'),'Next');for(let i=0;i<5;i++){const u=topOf(0),w=any(K.filter(k=>k!=u));loose(w,3);await put(w,0,...on(w,u))}cub9.tray=[];art('stack9');
  /* and down again: the best part */const h=cub9.T[0].c.length;if(h>2){ANS=1;const z=h>4?'好 高 啊 ！ 来 ， 推 一下 ！':'来 ， 推 一下 ！';sayAs('mama',z);const a=await askArt(talk('mama',z,h>4?'So high! Come on, give it a push!':'Come on, give it a push!')+how8('Tap the tower to push it over.'),(x,y,W,H)=>{const {s,floor,x:tx}=cubGeo(W,H);return y<floor+s*.4&&Math.abs(x-tx(0))<s*1.2?x<tx(0)?1:-1:null},{end:'Done'});if(a)await tumble9(0,a)}
 }finally{stop();cub9=null;byEar=null;$('scene').classList.remove('close-up','live9');artH=0}return {n,of}}};

/* The baby's day: two of the older scenes, the meal and two of these, those played least before others. Each hangs on a thing in the home. */
const CALM9={bubbles:['浴缸','来 玩 泡泡 ！',"Come and play with the bubbles!",'泡泡'],shadows:['灯','你 看 ， 墙 上 有 影子 ！','Look, there are shadows on the wall!','影子'],bedtime:['床','小 动物 要 睡觉 了 ！','Bedtime for the little animals!','小 动物 睡觉'],rhyme:['电视','我们 来 念 儿歌 吧 ！',"Let's say a nursery rhyme!",'儿歌'],feed:['厨房','小 动物 都 饿 了 ！','The little animals are all hungry!','喂 小 动物'],
 peek:['椅子','躲猫猫 ！ 我们 来 玩 吧 ！',"Peekaboo! Let's play!",'躲猫猫'],gone:['杯子','来 爷爷 这里 ！ 什么 不见 了 ？','Come to Grandpa! What is missing?','什么 不见 了'],tidy:['鞋','我们 来 收拾 东西 吧 ！',"Let's tidy up!",'收拾 东西'],stack:['积木','我们 来 搭 积木 吧 ！',"Let's stack the cubes!",'搭 积木'],tiger:['衣服','我们 跟 布老虎 玩 吧 ！',"Let's play with the cloth tiger!",'布老虎']};
for(const k in CALM9){DUTY[k]=CALM9[k];const o=OBJ.find(o=>o.w==CALM9[k][0]);if(!o.go||k=='stack')o.go=k}
/* The tiger's first night comes soon after the sewing; it is sewn once most of its parts have names. */
const tigOk=()=>G.tig?.a||TIGP.filter(p=>taught(p[0])).length>3,played9=k=>k=='tiger'&&G.tig?.a&&!G.tig.n?-1:(G.bg9?.[k]||0)+Math.random()*.9;
function babyTodo(){const by=L=>L.map(k=>[played9(k),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),met9=Object.keys(G.sk).filter(taught).length,T=[...by(['toys','sky','dress','bath','book']).slice(0,met9<8?4:2),...(met9<8?[]:by(Object.keys(CALM9).filter(k=>k!='tiger'||tigOk())).slice(0,2))];return shuffle([...T,'meal'])}
const calmPlay=k=>scene(k,async()=>{await ARCADE[k].play();(G.fun=G.fun||{})[k]=1;need('mood',6);spend(8);done(k)});
/* What is put together here, for the recordings. */
{const say=(...L)=>{for(const z of L)SAID9.push([z])},both=z=>SAID9.push([z],['B',z]),pets=B9W.animals.filter(w=>PIC[w]);for(const k in CALM9)both(CALM9[k][1]);
 for(const w of BUBW)say(`宝宝 ， 拍 ${w} ！`,`宝宝 ， ${w} 在 大 泡泡 里 ！`,`宝宝 ， ${w} 在 小 泡泡 里 ！`);for(const w of SHAW)SAID9.push(['B',`${w} 的 影子 在 哪里 ？`]);
 for(const w of pets){say(`${w} 睡觉 了 。`,`${w} 在 哪里 ？`);if(w!='鱼')for(const f of FOOD9)say(`${w} 想 ${eat9(f)} ${f}`,`${w} 也 想 ${eat9(f)} ${f}`)}
 for(const w of [...B9W.food.filter(w=>w!='水'),'杯子',...B9W.clothes,'鞋',...B9W.animals,...B9W.vehicles,'球','积木'])say(`${w} 放 在 哪里 ？`,`${w} 放 在 ${TIDY9[tidyOf(w)][0]} 里 。`);
 for(const a in CUBE9){for(const b in CUBE9)if(a!=b)say(`${a} 的 放 在 ${b} 的 上面 。`)}
 for(const z of ['好好 看 ！','什么 不见 了 ？'])SAID9.push(['B',z])}
