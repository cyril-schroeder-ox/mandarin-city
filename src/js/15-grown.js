/* ---------- later stages: shared parts ----------
   A stage lists its words in groups and its places; SENT holds a sentence for every word. A visit practises the weakest words
   of that place, then plays its game. A milestone at one place, open once enough words are read, leads to the next stage. */
const SENT={};
const say=(g,o)=>{for(const w in o)SENT[w]=[...o[w],g]};
/* A sentence with one word missing; the choices come from the same group. */
async function gapTest(w,pool){const [z,e]=SENT[w],o=shuffle([w,...shuffle(pool.filter(x=>x!=w&&!z.split(' ').includes(x))).slice(0,3)]);ANS=w;const Z=z.split(' '),i=Z.indexOf(w),a=Z.slice(0,i),b=Z.slice(i+1);
 const r=await ask(`<div class="say"><p>${a.length?zh(a.join(' ')):''}<span class="blank"></span>${b.length?zh(b.join(' ')):''}</p><button class="en" data-en="${esc(e)}">EN</button></div>`,tiles(o,han),{cls:'pics words'});if(r==w)used(z);return mark(r==w,w,talk('',z,e)+card(w))}
const wordGame=(w,pool)=>{const n=G.sk[w]?.ok||0;return SENT[w]&&(n>0||PIC[w]==null&&Math.random()<.5)?gapTest(w,pool):wordTest(w,pool)};
const groupOf=w=>Object.values(stage().words).find(g=>g.includes(w))||stageWords();

/* Day plan */
const needOf=p=>{const w=p.g.flatMap(g=>stage().words[g]);return w.length?w.filter(learned).length/w.length:1};
function grownReq(k){const S=stage(),H=S.home,p={eat:{at:'home',ask:H.eat},sleep:{at:'home',ask:H.sleep},homework:{at:'home',ask:H.work},mile:S.mile}[k]||{at:S.place[k].at||k,ask:S.place[k].ask};return {k,at:p.at,who:p.ask[0],zh:p.ask[1],en:p.ask[2]}}
/* Places with games not met yet come earlier. */
const unmet9=k=>{const L=(HOSTS[G.stage]?.[k]||'').split(' ').filter(g=>ARCADE[g]&&ready(g));return L.length?L.filter(g=>!found1(g)).length/L.length:0};
function grownNext(){const S=stage();if(prog().ready&&!G.album)return grownReq('mile');if(G.energy<14)return grownReq('sleep');if(G.food<30)return grownReq('eat');
 if(!G.todo){G.todo=Object.keys(S.place).map(k=>[needOf(S.place[k])+Math.random()*.3-unmet9(k),k]).sort((a,b)=>a[0]-b[0]).slice(0,4).map(x=>x[1]);if(dueNow().length>=4)G.todo.push('homework')}return grownReq(G.todo[0]||'sleep')}
function grownGo(k){if(prog().ready&&!G.album&&k==stage().mile.at&&(k!='home'||G.req?.k=='mile'))return milestone();if(k=='home')return grownHome();if(k=='table')return mahjong();return visit(k)}
let inPlay=false;   // the place's game is running, for the tests
const visit=k=>scene(k,async()=>{const S=stage(),p=S.place[k],pool=p.g.flatMap(g=>S.words[g]),show=()=>{$('scene').classList.remove('close-up');art(...p.art)};show();if(p.hi)await tell(talk(...p.hi));
 await drill(pickWords(pool,p.n||5),w=>wordGame(w,groupOf(w)));show();if(p.play){inPlay=true;try{await any([].concat(p.play))()}finally{inPlay=false}show()}if(p.bye)await tell(talk(...p.bye));need('mood',10);spend(15);done(k)});
const grownHome=async()=>{let then=null;await scene('home',async()=>{const S=stage(),H=S.home;art(...H.art);const a=await ask(talk(...H.hi),[[zh('吃饭','to eat'),'eat'],...(dueNow().length>=4?[[zh(...S.recall.zh),'work']]:[]),...(H.front?[[zh(...H.front),'front']]:[]),[zh('睡觉','to sleep'),'sleep']]);if(a=='front'){then=()=>visit('front');return}
 if(a=='sleep'){used('睡觉');art('night');await sleep();return}if(a=='work'){then=async()=>{await mahjong();done('homework')};return}
 const f=await ask(talk(H.eat[0],'你 想 吃 什么 ？','What would you like to eat?'),shuffle(H.meals).slice(0,3).map(m=>[zh(m[0],m[1]),m]));used(f[0]);await tell(`<div class="reveal"><span class="pic">${f[2]}</span><b>${zh(f[0],f[1])}</b></div>`);G.food=100;need('mood',6);done('eat')});if(then)await then()};
/* Ten words of the stage, marked out of 100. */
async function quiz(){const ws=shuffle(stageWords().filter(learned)).slice(0,10);let n=0;for(const w of ws){if(await wordGame(w,groupOf(w))){n++;used(w)}else miss(w);save()}return Math.round(n/ws.length*100)}
const milestone=()=>scene('mile',async()=>{const M=stage().mile;if(M.end)return M.end();art(...M.art);await tell(talk(...M.start),'Start');const s=await quiz(),ok=s>=80;art(...M.art);await tell(`<div class="paper exam"><h3>${zh(...M.title)}</h3><b>${s}</b><p>${zh(...(ok?M.pass:M.fail))}</p></div>`);spend(20);
 if(ok){if(M.after)await M.after();await grow(ORDER[ORDER.indexOf(G.stage)+1])}else{G.req=null;setTimeout(plan,500)}});

/* ---------- games used in several stages ---------- */
/* Messages on the phone: [their line, English, [fitting answer, English], wrong answers…]. */
const chat=(who,L)=>async()=>{const T=any(L);let log='';art('phone');for(const [z,e,...R] of T){log+=`<div class="bub">${zh(z,e)}<button class="en" data-en="${esc(e)}">EN</button></div>`;for(;;){ANS=R[0];const a=await ask(`<div class="chat"><h3>${zh(who)}</h3>${log}</div>`,shuffle(R).map(r=>[zh(r[0],r[1]),r]));if(a==R[0]){used(z);used(a[0]);log+=`<div class="bub me">${zh(...a)}</div>`;break}
  await tell(`<div class="chat"><div class="bub">${zh(z,e)}</div><div class="bub me no">${zh(...a)}</div></div><p class="hint">${enBtn(e)}</p><p class="hint">${esc(a[1])}</p>`)}}
 await tell(`<div class="chat"><h3>${zh(who)}</h3>${log}</div>`)};
ARTS.phone=(c,W,H)=>{c.fillStyle='#5aa469';c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<14;i++){c.beginPath();c.arc((i*67)%W,(i*41)%H,8+i%4*7,0,7);c.fill()}rr(c,W/2-46,18,92,H+30,14,'#20262b');rr(c,W/2-39,28,78,H,6,'#f4f1ea');for(let i=0;i<4;i++)rr(c,i%2?W/2-8:W/2-32,42+i*26,40,18,8,i%2?'#95d97a':'#fff')};
/* A notice, letter or story with questions: [text, English, [question, English, right, wrong…]…]. */
const readText=(L,cls='slip')=>async()=>{const [z,e,...Q]=any(L),top=`<div class="${cls}"><p>${zh(z,e)}</p><button class="en" data-en="${esc(e)}">EN</button></div>`;for(const [q,qe,...A] of shuffle(Q).slice(0,2)){ANS=A[0];const a=await ask(top+big(q,qe).replace('line','line sm'),tiles(shuffle(A),han),{cls:'opts zhs'});if(a==A[0]){used(z);used(q)}await mark(a==A[0],'',top+`<div class="line sm">${zh(q,qe)}</div><div class="line sm">${zh(A[0])}</div>`)}};
/* What to say: [situation in Chinese, English, right, wrong…]. */
const reply=(L,n=3)=>async()=>{for(const [who,z,e,...A] of shuffle(L).slice(0,n)){ANS=A[0];const a=await ask(talk(who,z,e),shuffle(A).map(r=>[zh(r[0],r[1]),r]));if(a==A[0]){used(z);used(a[0])}else await tell(talk(who,z,e)+`<div class="line sm">${zh(...A[0])}</div><p class="hint">${esc(A[0][1])}</p>`)}};
/* Rules: may you or may you not? [text, English, picture, allowed]. */
const signs=(L,n=4)=>async()=>{for(const [z,e,right,...wrong] of shuffle(L).slice(0,n)){ANS=right;const a=await ask(`<div class="board1">${zh(z,e)}</div>`,tiles(shuffle([right,...wrong]),x=>x),{cls:'opts'});if(a==right)used(z);await mark(a==right,'',`<div class="board1">${zh(z,e)}</div><p class="hint">${enBtn(e)}</p>`)}};
/* Karaoke: sing the line by tapping its pinyin in order. */
const sing=S=>async()=>{const [name,en,...L]=any(S);for(const [l,le] of L){const W=l.split(' '),R9=pyRow(W).split(' '),py=W.map((w,i)=>[pyHTML(R9.splice(0,DICT[w][0].split(' ').length).join(' ')),i]),mix=shuffle(py);let i=0,bad=0;while(i<W.length){ANS=mix.find(m=>m[0]==py[i][0]&&m[1]>=i);const a=await ask(`<div class="score1">${zh(name,en)}</div><div class="line notes">${W.map((w,j)=>`<span class="${j<i?'was':''}">${zh(w)}</span>`).join('')}</div>`,mix.map(m=>[m[0],m,'tile']),{cls:'by3 py4'});if(a[0]==py[i][0]){note(1+(i*2+W.length)%7);i++}else{bad++;note(1,true);miss(W[i]);await mark(false,W[i])}}if(!bad)used(l);await tell(`<div class="line">${zh(l,le)}</div><p class="hint">${esc(le)}</p>`)}};
/* Order food: read what the friend wants, choose the dish that fits. Dishes: name, English, picture, price, meat, spicy. */
const FARE=[['牛肉 面','beef noodles','🍜',18,1,0],['麻辣 豆腐','spicy tofu','🌶️',12,0,1],['西红柿 炒 鸡蛋','tomato and scrambled eggs','🍅',14,0,0],['鸡肉 饭','chicken with rice','🍛',20,1,0],['辣 子 鸡','spicy chicken','🍗',28,1,1],['白菜 豆腐 汤','cabbage and tofu soup','🥬',8,0,0],['饺子','dumplings','🥟',16,1,0],['蔬菜 包子','vegetable buns','🥯',4,0,0],['羊肉 汤','lamb soup','🍲',32,1,0],['酸 辣 土豆','hot and sour potatoes','🥔',10,0,1]];
async function orderFood(){for(let i=0;i<3;i++){const kind=any([0,1,2,3]),T=[d=>!d[4],d=>!d[5],d=>d[3]<=10,d=>!d[4]&&!d[5]][kind],q=[['我 不 吃 肉 。',"I don't eat meat."],['我 不 能 吃 辣 的 。',"I can't eat spicy food."],['我 只有 十 块 钱 。','I only have ten yuan.'],['我 不 吃 肉 ， 也 不 吃 辣 的 。',"I don't eat meat, or spicy food."]][kind],r=any(FARE.filter(T)),o=shuffle([r,...shuffle(FARE.filter(d=>!T(d))).slice(0,3)]);ANS=r;
 const a=await ask(talk('friend',q[0]+' 吃 什么 好 ？',q[1]+' What should I have?'),o.map(d=>[`${zh(d[0],d[1])}<span class="pr">${d[3]} 元</span>`,d,'menu']),{cls:'paper'});if(a==r){used(q[0]);used(r[0])}else await tell(talk('friend',q[0],q[1])+`<div class="reveal"><span class="pic">${r[2]}</span><b>${zh(r[0],r[1])}</b></div>`)}}

/* ---------- streets from a list of buildings ----------
   B: key, x, width, height, wall colours [top, front, side], sign, sign colour, picture in the window. L: open ground with a sign and things on it. */
const dark=(k,f)=>'#'+[1,3,5].map(i=>Math.min(255,parseInt(k.slice(i,i+2),16)*f|0).toString(16).padStart(2,'0')).join('');
function house(c,b){const {x,w,h,k,sign,sc='#c8281f',e,roof:rf}=b;box(c,x,.7,x+w,4.6,0,h,dark(k,.9),k,dark(k,.78));const P=w*40;
 south(c,x,4.6,h,c=>{for(let r=0;r*32<h-58;r++)for(let i=0;i*44+34<P;i++){rr(c,9+i*44,34+r*32,28,20,1,'#fff');c.fillStyle='#8fc4d0';c.fillRect(12+i*44,37+r*32,10,14);c.fillRect(24+i*44,37+r*32,10,14)}rr(c,P/2-19,h-36,38,36,0,dark(sc,.7));c.fillStyle='#d3eaee';c.fillRect(P/2-16,h-33,15,33);c.fillRect(P/2+1,h-33,15,33);
  if(e){for(const q of [P*.17,P*.83]){rr(c,q-19,h-30,38,24,2,'#fff8e2');c.font='17px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(e,q,h-17)}}
  const n=sign.length*19+22;const y=b.awn?-16:rf?18:6;rr(c,P/2-n/2,y,n,25,4,sc);txt(c,sign,P/2,y+13.5,18,'#fff')});
 if(rf)roof(c,x,.7,x+w,4.6,h,32,rf,dark(k,.78),dark(rf,.8));else box(c,x+.3,1,x+w-.3,4.3,h,h+4,dark(k,.84),k,dark(k,.7));if(b.awn)for(let i=0;i<w*2;i++)poly(c,[iso(x+i/2,4.6,46),iso(x+i/2+.5,4.6,46),iso(x+i/2+.5,5.2,36),iso(x+i/2,5.2,36)],i%2?'#fff':sc)}
function street(o){const {w:MW1,B,L=[],T=[],grass='#8fbf70',pave='#e2d3b6',road}=o,H=16,box0=[];
 const ground=c=>{poly(c,[iso(0,H),iso(MW1,H),iso(MW1,H,-26),iso(0,H,-26)],'#8a6f55');poly(c,[iso(MW1,H),iso(MW1,0),iso(MW1,0,-26),iso(MW1,H,-26)],'#6f5744');tile(c,0,0,MW1,H,grass);tile(c,0,4.6,MW1,8.6,pave);c.strokeStyle='rgba(110,90,65,.16)';c.lineWidth=1;for(let x=0;x<=MW1;x++){c.beginPath();c.moveTo(...iso(x,4.6));c.lineTo(...iso(x,8.6));c.stroke()}for(let y=5;y<8.6;y+=.5){c.beginPath();c.moveTo(...iso(0,y));c.lineTo(...iso(MW1,y));c.stroke()}
  if(!road)for(let i=0;i<MW1*6;i++){const x=sr()*MW1,y=8.8+sr()*7,p=iso(x,y);c.fillStyle=['rgba(40,90,30,.25)','rgba(255,255,255,.3)','#f5e6a0','#f0b8c4'][i%4];c.fillRect(p[0],p[1],3,2)}else{tile(c,0,8.6,MW1,8.75,'#efe7d8');tile(c,0,8.75,MW1,11.6,'#5d6468');tile(c,0,11.6,MW1,11.75,'#efe7d8');tile(c,0,11.75,MW1,H,pave);for(let x=.5;x<MW1;x+=2)tile(c,x,10.1,x+1,10.22,'#f2d15c');for(let x=6;x<MW1;x+=14)for(let i=0;i<5;i++)tile(c,x+i*.5,8.9,x+i*.5+.28,11.45,'#f1efe8')}
  for(const l of L){tile(c,l.x,l.y,l.x+l.w,l.y+l.h,l.c);if(l.paint)l.paint(c,l)}for(const b of B)house(c,b)};
 const things1=L.flatMap(l=>(l.it||[]).map(([e,a,b,s])=>[l.x+a,l.y+b,c=>emo(c,e,l.x+a,l.y+b,s||30)]));
 const M={w:MW1,h:H,zoom:.92,ground,props:[...T.map(([x,y,s,k])=>k=='lamp'?lamp(x,y):k=='bench'?bench(x,y):tree(x,y,s,k)),...L.map(l=>plate(l.x+.5,l.y-.1,l.sign,l.sc||'#2f7d43')),...things1],door:{},hit:[],signs:[],cars:road?[{x:3,y:9.4,v:-3,car:1,k:'#2f9e8f',taxi:1},{x:18,y:10.8,v:2.6,k:'#fff'},{x:30,y:10.8,v:3.4,car:1,k:'#d8574a'}]:[],npc:(o.npc||['x1','x2','x3']).map((k,i)=>({L:LOOKS[k],x:4+i*MW1/3.2,y:6.1+i*.8,v:[.5,-.6,.4][i%3],ph:i})),
  free:(x,y)=>x>.4&&x<MW1-.4&&y>5.2&&y<H-.4&&!(road&&y>8.7&&y<11.7&&!((x-6)%14>-.3&&(x-6)%14<2.6&&x>5.6))&&!things1.some(t=>Math.hypot(t[0]-x,t[1]-y)<.5),
  over(c){if(!G.req||moving||paused||G.d-G.since>0)return;const h=M.hit.find(h=>h[0]==G.req.at);if(!h)return;const q=iso((h[1]+h[3])/2,(h[2]+h[4])/2,h[5]+46),y=q[1]+Math.sin(ph*5)*4;poly(c,[[q[0]-12,y-14],[q[0]+12,y-14],[q[0],y+4]],'#c8281f')}};
 for(const b of B){M.door[b.key]=[b.x+b.w/2,5.7];M.hit.push([b.key,b.x,.7,b.x+b.w,4.6,b.h+(b.roof?34:6)])}for(const l of L){M.door[l.key]=[l.x+l.w/2,road?12:l.y-.4];M.hit.push([l.key,l.x,l.y,l.x+l.w,l.y+l.h,10])}return M}
const court=(c,l)=>{c.strokeStyle='#fff';c.lineWidth=2;const q=[[l.x+.4,l.y+.4],[l.x+l.w-.4,l.y+.4],[l.x+l.w-.4,l.y+l.h-.4],[l.x+.4,l.y+l.h-.4]];c.beginPath();q.forEach((p,i)=>i?c.lineTo(...iso(...p)):c.moveTo(...iso(...p)));c.closePath();c.moveTo(...iso(l.x+l.w/2,l.y+.4));c.lineTo(...iso(l.x+l.w/2,l.y+l.h-.4));c.stroke();const m=iso(l.x+l.w/2,l.y+l.h/2);c.beginPath();c.ellipse(m[0],m[1],32,16,0,0,7);c.stroke()};
const water=(c,l)=>{const m=iso(l.x+l.w/2,l.y+l.h/2);for(const [k,s] of [['#5e9db0',1],['#86c2cf',.62]]){c.fillStyle=k;c.beginPath();c.ellipse(m[0]-(1-s)*14,m[1]-(1-s)*8,l.w*17*s,l.w*7*s,0,0,7);c.fill()}};
/* A room: wall and floor colours, pictures on the wall. */
ARTS.room=(c,W,H,{w='#f0dfc0',f='#b98552',e=[]}={})=>{c.fillStyle=w;c.fillRect(0,0,W,H);c.fillStyle='rgba(0,0,0,.04)';for(let i=0;i*32<W;i+=2)c.fillRect(i*32,0,32,H);c.fillStyle=f;c.fillRect(0,H-26,W,26);c.font='46px sans-serif';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#000';const X=[.13,.87,.30,.70];e.forEach((s,i)=>c.fillText(s,W*X[i%4],i<2?H-20:H*.42))};
