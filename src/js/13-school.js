/* ---------- school lessons ---------- */
ARTS.class=(c,W,H,s)=>{c.fillStyle='#f3e3bf';c.fillRect(0,0,W,H);rr(c,W*.06,16,W*.88,H*.56,4,'#8a5d31');rr(c,W*.06+6,22,W*.88-12,H*.56-12,2,'#2f5d4c');if(s)txt(c,s,W*.24,H*.31,Math.min(34,W*.09),'rgba(255,255,255,.92)');for(let i=0;i<3;i++){const x=W*(i+.5)/3;rr(c,x-46,H-28,92,10,2,'#d9a066');c.fillStyle='#8a5d31';c.fillRect(x-40,H-18,6,18);c.fillRect(x+34,H-18,6,18)}};
const school=()=>scene('school',async()=>{art('class','teacher','');const due=G.req?.at=='school'?G.req.k:null;if(due=='exam'||prog().ready)return exam();
 const k=await ask(`<div class="plate">${zh('课表','timetable')}</div>${due?`<p class="mute">${zh(G.req.zh,G.req.en)}</p>`:''}`,Object.keys(LESSON).map(k=>[zh(LESSON[k][0],LESSON[k][1]),k]));art('class','teacher',LESSON[k][0]);
 if(due&&k!=due)miss(LESSON[due][0]);else if(due)used(LESSON[k][0]);
 await ({geo:geography,sci:science,music:piano,maths,art:paint,lang:writing,pe})[k]();G['n_'+k]=(G['n_'+k]||0)+1;need('mood',5);spend(15);await tell(talk('teacher','下课 了 ， 去 玩 吧 ！','Class is over, go and play!'));if(due==k)used('学校');done(k)});

/* Maths: count, read numbers, add. */
const COUNT=['狗','猫','鸟','兔子','羊','鸡','鸭子','猴子','老虎','熊猫'],group=(n,w)=>`<span class="many n${n>6?3:n>3?2:1}">${`<i>${PIC[w]}</i>`.repeat(n)}</span>`;
const maths=()=>Math.random()<.45&&STAGES.kid.words.time.some(w=>!learned(w))?drill(pickWords(STAGES.kid.words.time,5),timeTest):drill(pickWords(STAGES.kid.words.num,7),async w=>{const n=w=='两'?2:numOf(w),t=w=='两'?0:rnd(3);
 if(t==0||(w!='二'&&t==1&&n<10)){const m=n==2?2:n,a=any(COUNT),b=any(COUNT.filter(x=>x!=a)),alt=shuffle([1,2,3,4,5,6,7,8,9,10].filter(x=>x!=m&&Math.abs(x-m)<4))[0],f=(n,w)=>`${cnt(n)} 只 ${w}`,o=[[m,a],[alt,a],[m,b],[alt,b]],key=x=>x.join();if(w=='二')return numeral('二',2);
  ANS=o[0];if(Math.random()<.5){const r=await ask(big(f(m,a),`${m} × ${meaning(a)}`),tiles(shuffle(o),x=>group(...x)),{cls:'pics'});if(r==o[0])used(f(m,a));return mark(r==o[0],w,`<div class="line">${group(m,a)}</div>${big(f(m,a))}`)}
  const r=await ask(`<div class="line">${group(m,a)}</div>`,tiles(shuffle(o),x=>han(f(...x))),{cls:'pics words'});if(r==o[0])used(f(m,a));return mark(r==o[0],w,`<div class="line">${group(m,a)}</div>${big(f(m,a))}`)}
 if(t==1||n<2)return numeral(w,n);ANS=w;const x=1+rnd(n-1),y=n-x,z=`${numZh(x)} 加 ${numZh(y)} 是 几 ？`,o=shuffle([w,...three(w,STAGES.kid.words.num.filter(k=>k!='两'))]),a=await ask(big(z,`What is ${x} plus ${y}?`),tiles(o,han),{cls:'pics words'});if(a==w)used(z);return mark(a==w,w,big(`${numZh(x)} 加 ${numZh(y)} 是 ${w} 。`,`${x} + ${y} = ${n}`)+card(w))});
const numOf=w=>['零','一','二','三','四','五','六','七','八','九','十'].indexOf(w);
async function numeral(w,n){ANS=w;const o=shuffle([w,...three(w,STAGES.kid.words.num.filter(k=>k!='两'))]),a=await ask(`<div class="line"><b class="num">${n}</b></div>`,tiles(o,han),{cls:'pics words'});return mark(a==w,w)}

/* Art: colour the picture as described. */
const INK={红色:'#e2453a',黄色:'#f4c430',蓝色:'#3f7fd0',绿色:'#4fa557',黑色:'#33363b',白色:'#ffffff'};
const SHAPE={鱼:'<path d="M8 32q16-22 38-4l12-10v28L46 36Q24 54 8 32z"/><circle cx="20" cy="29" r="2.500" class="d"/>',花:'<path d="M32 40v20" class="l"/><path d="M32 8a9 9 0 0 1 9 9 9 9 0 1 1 0 14 9 9 0 1 1-18 0 9 9 0 1 1 0-14 9 9 0 0 1 9-9z"/><circle cx="32" cy="24" r="5" class="d"/>',房子:'<path d="M6 32L32 8l26 24h-6v24H12V32z"/><path d="M27 56V40h10v16" class="l"/>',车:'<path d="M4 44V32l8-2 8-12h22l10 12 8 2v12z"/><circle cx="18" cy="46" r="6" class="d"/><circle cx="46" cy="46" r="6" class="d"/>',树:'<path d="M32 6a16 16 0 0 1 14 22 12 12 0 0 1-8 16H26a12 12 0 0 1-8-16A16 16 0 0 1 32 6z"/><path d="M32 40v20" class="l"/>',球:'<circle cx="32" cy="32" r="24"/><path d="M14 16q12 16 0 32M50 16q-12 16 0 32" class="l"/>',太阳:'<circle cx="32" cy="32" r="15"/><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M52 12l-6 6M18 46l-6 6" class="l"/>',书包:'<path d="M14 22q0-12 18-12t18 12v32H14z"/><path d="M20 38h24v10H20zM24 12q0-8 8-8t8 8" class="l"/>'};
const paint=()=>drill(pickWords(STAGES.kid.words.colour,4),async w=>{const S=shuffle(Object.keys(SHAPE)).slice(0,3),K=shuffle([w,...shuffle(Object.keys(INK).filter(k=>k!=w)).slice(0,2)]),got={};let ink=null;ANS={paint:S.map((s,i)=>[s,K[i]])};for(const s of S)met(s);
 const z=S.map((s,i)=>`${s} 是 ${K[i]} 的 。`),e=S.map((s,i)=>`The ${meaning(s)} is ${meaning(K[i])}.`),top=()=>`<div class="lines">${z.map((l,i)=>`<p>${zh(l,e[i])}</p>`).join('')}</div>`;
 for(;;){const all=S.every(s=>got[s]);const a=await ask(top(),[...S.map(s=>[`<svg viewBox="0 0 64 64" class="shape" style="--ink:${got[s]?INK[got[s]]:'none'}">${SHAPE[s]}</svg>`,'s'+s,'tile']),...Object.keys(INK).map(k=>[`<span class="ink ${ink==k?'on':''}" style="background:${INK[k]}"></span>`,'k'+k,'tile']),...(all?[[zh('画 完 了 ！','Finished!'),'ok']]:[])],{cls:'studio'});
  if(a=='ok')break;const v=a.slice(1);if(a[0]=='k')ink=v;else if(ink)got[v]=ink}
 const bad=S.findIndex((s,i)=>got[s]!=K[i]);if(bad<0){z.forEach(used);toast(zh('太 好 了 ！'));return true}if(K[bad]!=w)miss(K[bad]);await tell(`<div class="line"><svg viewBox="0 0 64 64" class="shape" style="--ink:${INK[K[bad]]}">${SHAPE[S[bad]]}</svg></div>${big(z[bad],e[bad])}${card(K[bad])}`);return false});

/* Chinese: words with pictures, then trace characters stroke by stroke. */
const MEAN={口:'👄',手:'✋',人:'🧍',女:'👩',天:'🌤️',山:'⛰️',水:'💧',火:'🔥',木:'🪵',日:'☀️',月:'🌙',门:'🚪',马:'🐴',车:'🚗',鸟:'🐦',鱼:'🐟',牛:'🐮',羊:'🐑',雨:'🌧️'};
async function writing(){await drill(pickWords(STAGES.kid.words.school,5),w=>wordTest(w,STAGES.kid.words.school));G.wrote=G.wrote||{};
 const cs=Object.keys(STROKES).map(c=>[(G.wrote[c]||0)+Math.random()*.5+STROKES[c][0].length*.04,c]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]);for(const c of cs){met(c);await trace(c);G.wrote[c]=(G.wrote[c]||0)+1;used(c)}
 const pool=cs.filter(c=>MEAN[c]);if(pool.length>1){const c=any(pool),o=shuffle([c,...shuffle(Object.keys(MEAN).filter(x=>x!=c)).slice(0,3)]),a=(ANS=c,await ask(big(c),tiles(o,x=>`<span class="pt">${MEAN[x]}</span>`),{cls:'pics'}));await mark(a==c,c)}}
let traceNow=null;   // strokes still to draw, for the tests
async function trace(c){const [P,M]=STROKES[c],N=P.length;let n=0,fails=0;const p=ask(`<div class="traceh"><b>${zh(c)}</b><span class="py">${pyHTML(DICT[c][0])}</span><span>${esc(meaning(c))}</span></div><svg id="tr" viewBox="0 0 1024 1024" aria-label="Trace the character"><path class="g" d="M512 0V1024M0 512H1024M0 0L1024 1024M1024 0L0 1024"/><g transform="translate(0 900) scale(1 -1)">${P.map((d,i)=>`<path d="${d}" data-s="${i}"/>`).join('')}<path id="tdir"/></g><polyline id="tink"/></svg>`,[]),v=$('tr'),leave=askRes.leave;
 return new Promise((res,rej)=>{askRes={pick(){},next(){},leave:()=>{traceNow=null;rej(LEFT)}};let pts=null;const pt=e=>{const r=v.getBoundingClientRect();return [(e.clientX-r.left)/r.width*1024,900-(e.clientY-r.top)/r.height*1024]};
  const show=()=>{v.querySelectorAll('[data-s]').forEach(x=>{const i=+x.dataset.s;x.setAttribute('class',i<n?'on':i==n&&fails>1?'help':'')});const m=M[n];if(m)$('tdir').setAttribute('d',fails>0||G.wrote[c]==null?`M${m[0]}m-26 0a26 26 0 1 0 52 0 26 26 0 1 0-52 0`:'M0 0')};
  const step=q=>{const m=M[n],len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),a=q[0],b=q.at(-1),off=q.reduce((s,p)=>s+Math.min(...m.slice(1).map((e,i)=>toSeg(p,m[i],e))),0)/q.length,L=len(m[0],m.at(-1)),ok=len(a,m[0])<230&&len(b,m.at(-1))<230&&off<120&&(len(a,m[0])<len(b,m[0]));
   if(ok){n++;fails=0}else fails++;show();if(n==N){traceNow=null;askRes=null;setTimeout(res,500*PACE)}};
  traceNow=()=>step(M[n]);show();
  v.addEventListener('pointerdown',e=>{v.setPointerCapture(e.pointerId);pts=[pt(e)]});v.addEventListener('pointermove',e=>{if(!pts)return;pts.push(pt(e));$('tink').setAttribute('points',pts.map(([x,y])=>x+','+(900-y)).join(' '))});
  const up=()=>{if(pts&&pts.length>1&&n<N)step(pts);pts=null;$('tink')?.setAttribute('points','')};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up)})}
const toSeg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};

/* PE: 老师说, the Chinese Simon says. Joints are relative to the hips: head, hands, feet. */
const POSE={站起来:[[0,-58],[-20,-8],[20,-8],[-9,46],[9,46]],坐下:[[0,-58],[-16,-6],[18,-6],[24,4,26,34],[34,4,38,34]],举手:[[0,-58],[-20,-8],[16,-88],[-9,46],[9,46]],跑:[[10,-56],[-24,-14,-30,-34],[28,-20,36,-38],[-14,18,-38,22],[22,14,20,46]],跳:[[0,-66],[-32,-72],[32,-72],[-20,14,-22,34],[20,14,22,34]],跳舞:[[-6,-58],[-34,-44,-20,-78],[30,-20,14,-2],[-10,46],[20,14,4,26]],唱歌:[[0,-58],[-28,-30],[16,-36,10,-48],[-9,46],[9,46]]};
const pose=k=>{const p=POSE[k],hip=[0,0],sh=[p[0][0]*.7,-38],l=(a,q)=>`<path d="M${a} L${q.length>2?`${q[0]} ${q[1]} L${q[2]} ${q[3]}`:q.join(' ')}"/>`;return `<svg viewBox="-56 -104 112 156" class="pose">${k=='坐下'?'<path class="seat" d="M-26 8H30M-22 8V46M26 8V46M-26 8V-34"/>':''}${k=='跳'?'<path class="seat" d="M-26 50H26"/>':''}${k=='唱歌'?'<path class="seat" d="M30-70v-18l12-4v18M12-52l-4 10"/>':''}<g>${l(sh.join(' '),hip)}${l(sh.join(' '),p[1])}${l(sh.join(' '),p[2])}${l('0 0',p[3])}${l('0 0',p[4])}</g><circle cx="${p[0][0]}" cy="${p[0][1]}" r="15"/></svg>`};
async function pe(){if(!G.peSeen){G.peSeen=1;await tell(talk('teacher','我 说 “ 老师 说 ” ， 你们 才 动 ！','Only move when I say "teacher says"!'))}
 await drill(pickWords(STAGES.kid.words.move,6),async w=>{const say=Math.random()<.72;ANS=say?w:'no';const z=say?`老师 说 ： ${w} ！`:`${w} ！`,o=shuffle([w,...three(w,STAGES.kid.words.move)]),a=await ask(talk('teacher',z,say?`Teacher says: ${meaning(w)}!`:`${meaning(w)}!`),[...tiles(o,pose),[han('不 动'),'no','tile']],{cls:'pics poses'}),right=say?a==w:a=='no';
  if(right&&say)used(z);if(!say){await mark(right,w,talk('teacher','我 没有 说 “ 老师 说 ” ！','I did not say "teacher says"!'));if(right)return pe1(w);return false}return mark(right,w,`<div class="line">${pose(w)}</div>${card(w)}`)})}
/* After a trap the word itself is still asked, so that it is really read. */
async function pe1(w){ANS=w;const o=shuffle([w,...three(w,STAGES.kid.words.move)]),a=await ask(talk('teacher',`老师 说 ： ${w} ！`,`Teacher says: ${meaning(w)}!`),tiles(o,pose),{cls:'pics poses'});return mark(a==w,w,`<div class="line">${pose(w)}</div>${card(w)}`)}

/* The final exam: ten words from the whole stage, marked out of 100. */
async function exam(){art('class','teacher','考试');await tell(talk('teacher','考试 开始 了 ， 加油 ！','The exam begins, good luck!'),'Start');const W=STAGES.kid.words,ws=shuffle(stageWords().filter(learned)).slice(0,10);let n=0;
 for(const w of ws){const g=Object.values(W).find(g=>g.includes(w)),b=(ANS=w,POSE[w])?await ask(big(w),tiles(shuffle([w,...three(w,W.move)]),pose),{cls:'pics poses'}).then(a=>mark(a==w,w)):await wordTest(w,g);if(b){n++;used(w)}else miss(w);save()}
 const s=Math.round(n/ws.length*100);await tell(`<div class="paper exam"><h3>${zh('考试','exam')}</h3><b>${s}</b><p>${zh(s>=80?'太 好 了 ！ 你 毕业 了 ！':'没关系 ， 明天 再 来 ！',s>=80?'Great! You have graduated!':'Never mind, come again tomorrow!')}</p></div>`);
 spend(20);if(s>=80)await grow('teen');else{G.req=null;setTimeout(plan,500)}}
