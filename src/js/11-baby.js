/* ---------- baby: the family home ---------- */
/* w word, x y where it stands, z height of its middle, r tap radius in pixels, go what happens there, draw */
const legs=(c,x0,y0,x1,y1,h,k)=>{for(const [a,b] of [[x0,y1],[x1,y0],[x1,y1]])box(c,a-.05,b-.05,a+.05,b+.05,0,h,k,k,k)};
const OBJ=[
 {w:'厨房',x:1.6,y:.7,z:38,r:46,near:[1.8,1.7],draw(c){box(c,.2,.2,3.4,1.1,0,30,'#e9e4d8','#c98f55','#a5733f');for(let i=1;i<4;i++)south(c,.2+i*.8,1.1,28,c=>{c.fillStyle='rgba(80,45,20,.35)';c.fillRect(0,0,1.500,26)});box(c,.5,.35,1.4,.95,30,32,'#30383c','#222','#222');for(const x of [.75,1.15]){const p=iso(x,.65,32);c.fillStyle='#e2574c';c.beginPath();c.ellipse(p[0],p[1],6,3,0,0,7);c.fill()}box(c,.6,.45,.95,.8,33,42,'#c5ccd0','#9aa5ab','#7f8a90');box(c,2.2,.35,3,.95,30,31,'#b9c4c8','#9aa','#9aa');box(c,3.7,.2,4.7,1.1,0,66,'#eef3f3','#dbe4e4','#c2cdcd');south(c,3.7,1.1,66,c=>{c.fillStyle='#9fb0b0';c.fillRect(2,24,36,1.500);c.fillRect(32,8,2,10);c.fillRect(32,30,2,14)})}},
 {w:'窗户',x:5.7,y:0,z:62,r:32,near:[5.7,1.2],draw(c){south(c,5,0,82,c=>{rr(c,0,0,60,44,0,'#fff');c.fillStyle='#9ed3df';c.fillRect(4,4,24,36);c.fillRect(32,4,24,36);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(7,4,6,36);c.fillRect(35,4,6,36)})}},
 {w:'桌子',x:3.4,y:3.4,z:18,r:38,go:'meal',near:[3.4,4.6],draw(c){legs(c,2.5,2.8,4.3,4,17,'#8a5d31');box(c,2.4,2.7,4.4,4.1,17,21,'#d9a066','#b98552','#996a3d');const p=iso(3.1,3.3,21);c.fillStyle='#fff';c.beginPath();c.ellipse(p[0],p[1],11,5.5,0,0,7);c.fill();c.fillStyle='#f2b632';c.beginPath();c.ellipse(p[0],p[1]-1,6,3,0,0,7);c.fill()}},
 {w:'杯子',x:4.05,y:3,z:27,r:15,near:[4.8,2.6],draw(c){const p=iso(4.05,3,21);rr(c,p[0]-5,p[1]-11,10,11,2,'#4f86c6');c.strokeStyle='#4f86c6';c.lineWidth=2;c.beginPath();c.arc(p[0]+6,p[1]-6,3,-1.5,1.5);c.stroke();c.fillStyle='#e8f3fa';c.beginPath();c.ellipse(p[0],p[1]-11,5,2.200,0,0,7);c.fill()},dz:.9},
 {w:'椅子',x:5.3,y:3.6,z:20,r:24,near:[5.8,4.4],draw(c){legs(c,5,3.3,5.6,3.9,13,'#744d28');box(c,4.95,3.25,5.65,3.95,13,16,'#e2574c','#c8433a','#a8362e');box(c,5.55,3.25,5.65,3.95,16,38,'#e2574c','#c8433a','#a8362e')}},
 {w:'浴缸',x:9.4,y:1.2,z:14,r:40,go:'bath',near:[9.4,2.5],draw(c){box(c,8.2,.5,10.8,1.8,0,18,'#fff','#eef4f6','#d5e0e4');tile(c,8.4,.7,10.6,1.6,'#8fd0de',17);for(const [a,b] of [[8.8,1],[9.2,1.3],[9.5,.9],[10.1,1.2]]){const p=iso(a,b,19);c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(p[0],p[1],5,0,7);c.fill()}const d=iso(9.9,1.4,20);c.fillStyle='#f2c230';c.beginPath();c.arc(d[0],d[1],5,0,7);c.arc(d[0]+4,d[1]-6,3.500,0,7);c.fill()}},
 {w:'厕所',x:12.6,y:.9,z:18,r:28,near:[12.4,2],draw(c){box(c,12.2,.2,13,.6,0,34,'#fff','#eef4f6','#d5e0e4');box(c,12.25,.6,12.95,1.5,0,14,'#fff','#e6eef0','#ccd8dc');const p=iso(12.6,1.05,15);c.fillStyle='#b9d3da';c.beginPath();c.ellipse(p[0],p[1],10,5,0,0,7);c.fill()}},
 {w:'电视',x:.6,y:7.6,z:28,r:32,near:[2,7.6],draw(c){box(c,.2,6.7,.9,8.5,0,12,'#a5733f','#8a5d31','#744d28');box(c,.45,6.8,.55,8.4,14,44,'#333','#222','#20282d');east(c,.56,8.35,42,c=>{c.fillStyle='#5fa7c9';c.fillRect(2,2,58,25);c.fillStyle='#f2d15c';c.beginPath();c.arc(46,9,4,0,7);c.fill();c.fillStyle='#6fa25a';c.fillRect(2,19,58,8)})}},
 {w:'灯',x:.8,y:6.3,z:56,r:22,near:[1.7,6.4],draw(c){const p=iso(.8,6.3);c.fillStyle='#444';c.fillRect(p[0]-1.5,p[1]-52,3,52);c.fillRect(p[0]-8,p[1]-2,16,3);poly(c,[[p[0]-9,p[1]-70],[p[0]+9,p[1]-70],[p[0]+15,p[1]-50],[p[0]-15,p[1]-50]],'#ffe3a0');glow(c,p[0],p[1]-54,40,'255,220,140',.35)}},
 {w:'门',x:0,y:10.2,z:36,r:32,near:[1.1,10.2],draw(c){east(c,0,10.9,76,c=>{rr(c,0,0,56,76,0,'#7a3a22');rr(c,4,4,48,72,0,'#a8522f');c.strokeStyle='#7a3a22';c.lineWidth=2;c.strokeRect(11,12,34,24);c.strokeRect(11,44,34,24);c.fillStyle='#f0c660';c.beginPath();c.arc(46,42,3,0,7);c.fill()})}},
 {w:'鞋',x:.8,y:11.4,z:5,r:22,near:[1.7,11.2],draw(c){for(const [a,k] of [[11.15,'#4f86c6'],[11.55,'#4f86c6']]){const p=iso(.8,a);rr(c,p[0]-8,p[1]-8,8,7,2,k);rr(c,p[0]-8,p[1]-4,16,5,2.500,k);c.fillStyle='#fff';c.fillRect(p[0]-8,p[1],16,2)}}},
 {w:'球',x:4.1,y:7.4,z:9,r:22,draw(c){const p=iso(4.1,7.4,9);c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(p[0]+3,p[1]+9,11,5,0,0,7);c.fill();c.fillStyle='#e2574c';c.beginPath();c.arc(p[0],p[1],10,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(p[0]-7,p[1],10,-.9,.9);c.stroke()}},
 {w:'书',x:2.2,y:9.2,z:3,r:22,go:'book',draw(c){tile(c,1.8,8.9,2.2,9.6,'#fffdf4',3);tile(c,2.22,8.9,2.62,9.6,'#f3ecd8',3);tile(c,1.86,9,2.12,9.25,'#e2574c',4);tile(c,2.3,9.1,2.5,9.45,'#4f86c6',4)}},
 {w:'积木',x:5.4,y:9.8,z:12,r:28,go:'blocks',draw(c){box(c,4.9,9.5,5.3,9.9,0,12,'#f2b632','#d99c20','#b98212');box(c,5.35,9.6,5.75,10,0,12,'#4f86c6','#3f6ea6','#345d8d');box(c,5.1,9.55,5.5,9.95,12,24,'#e2574c','#c8433a','#a8362e');box(c,5.9,10.2,6.2,10.5,0,9,'#7dbb42','#68a033','#558728')}},
 {w:'花',x:6.3,y:6.4,z:28,r:22,near:[5.6,7.2],draw(c){const p=iso(6.3,6.4);rr(c,p[0]-9,p[1]-16,18,17,3,'#c9704a');for(const [a,b,k] of [[-10,-34,'#e2574c'],[0,-44,'#f07a9a'],[10,-35,'#f2b632']]){c.strokeStyle='#4b8a43';c.lineWidth=2;c.beginPath();c.moveTo(p[0],p[1]-14);c.lineTo(p[0]+a,p[1]+b);c.stroke();c.fillStyle=k;c.beginPath();c.arc(p[0]+a,p[1]+b,6.500,0,7);c.fill();c.fillStyle='#fff3c0';c.beginPath();c.arc(p[0]+a,p[1]+b,2.200,0,7);c.fill()}}},
 {w:'床',x:11.6,y:7.2,z:18,r:48,go:'sleep',near:[11.6,9],draw(c){box(c,10.4,6.1,12.9,8.4,0,12,'#8a5d31','#8a5d31','#744d28');box(c,10.4,6.1,12.9,8.4,12,18,'#fff','#e9e4d8','#d9d3c4');box(c,10.4,6.9,12.9,8.4,18,20,'#7fb3cf','#5f97b6','#4f86a5');box(c,10.7,6.2,12.6,6.8,18,23,'#fff','#eee','#ddd');box(c,10.4,6,12.9,6.1,0,38,'#a5733f','#8a5d31','#744d28')}},
 {w:'衣服',x:12.7,y:10.6,z:28,r:32,near:[11.6,10.7],draw(c){box(c,12.4,9.8,13.2,11.4,0,3,'#8a5d31','#8a5d31','#744d28');const a=iso(12.8,9.8,54),b=iso(12.8,11.4,54);c.strokeStyle='#744d28';c.lineWidth=3;c.beginPath();c.moveTo(...iso(12.8,9.8));c.lineTo(...a);c.lineTo(...b);c.lineTo(...iso(12.8,11.4));c.stroke();['#e2574c','#f2b632','#4f86c6'].forEach((k,i)=>{const p=iso(12.8,10.15+i*.45,52);c.fillStyle=k;c.beginPath();c.moveTo(p[0]-9,p[1]+2);c.lineTo(p[0]+9,p[1]+2);c.lineTo(p[0]+11,p[1]+10);c.lineTo(p[0]+6,p[1]+11);c.lineTo(p[0]+7,p[1]+30);c.lineTo(p[0]-7,p[1]+30);c.lineTo(p[0]-6,p[1]+11);c.lineTo(p[0]-11,p[1]+10);c.fill()})}},
 {w:'猫',x:8.6,y:10.8,z:12,r:22,draw(c){const p=iso(8.6,10.8),t=Math.sin(ph*2)*3;c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(p[0],p[1],13,5,0,0,7);c.fill();c.strokeStyle='#e0953a';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(p[0]-9,p[1]-5);c.quadraticCurveTo(p[0]-20,p[1]-8,p[0]-17+t,p[1]-20);c.stroke();c.fillStyle='#f0a848';c.beginPath();c.ellipse(p[0]-1,p[1]-8,11,8,0,0,7);c.arc(p[0]+7,p[1]-17,8,0,7);c.fill();c.beginPath();c.moveTo(p[0],p[1]-21);c.lineTo(p[0]+1,p[1]-29);c.lineTo(p[0]+6,p[1]-24);c.moveTo(p[0]+8,p[1]-24);c.lineTo(p[0]+14,p[1]-29);c.lineTo(p[0]+14,p[1]-20);c.fill();c.fillStyle='#2a1d18';c.fillRect(p[0]+4,p[1]-19,2,3);c.fillRect(p[0]+10,p[1]-19,2,3)}}];
/* The family moves about the home from day to day. */
const SPOT=[[2.2,2],[5.9,8.6],[8.9,8.2],[9.4,3.5]],FOLK=[['妈妈','mama'],['爸爸','papa'],['爷爷','ye'],['奶奶','nai']];
const folk=()=>FOLK.map(([w,L],i)=>{const [x,y]=SPOT[(i+G.d)%4];return {w,L,x,y,z:30,r:26,near:[x+.7,y+.5]}});
const things=()=>[...OBJ,...folk()];
const SOLID=[[0,0,4.9,1.4],[2.2,2.5,4.6,4.3],[4.8,3.1,5.8,4.1],[8,.3,11,2],[12,0,13.2,1.7],[0,6.5,1.1,8.7],[0,11,1.2,12],[10.2,5.9,13.1,8.6],[12.2,9.6,13.4,11.6],[4.7,9.3,6.3,10.6],[6.9,5.9,7.4,8.3],[6.9,10.4,7.4,12],[6.9,0,7.4,2.6],[6.9,4.6,7.4,6],[0,5.4,2.6,6],[4.8,5.4,9.2,6],[11,5.4,14,6],[5.9,6,6.7,6.8]];
function homeGround(c){const wood=(x0,y0,x1,y1,k,l)=>{tile(c,x0,y0,x1,y1,k);c.strokeStyle=l;c.lineWidth=1;for(let y=y0+.5;y<y1;y+=.5){c.beginPath();c.moveTo(...iso(x0,y));c.lineTo(...iso(x1,y));c.stroke()}};
 poly(c,[iso(0,12),iso(14,12),iso(14,12,-14),iso(0,12,-14)],'#a08058');poly(c,[iso(14,12),iso(14,0),iso(14,0,-14),iso(14,12,-14)],'#84683f');
 tile(c,0,0,7,5.7,'#e9dcc2');for(let x=0;x<7;x++)for(let y=0;y<6;y++)if((x+y)%2)tile(c,x,y,x+1,Math.min(5.7,y+1),'#dccba8');tile(c,7,0,14,5.7,'#d6e8ec');for(let x=7;x<14;x++)for(let y=0;y<6;y++)if((x+y)%2)tile(c,x,y,x+1,Math.min(5.7,y+1),'#c2dbe1');
 wood(0,5.7,7,12,'#d8a870','rgba(110,70,35,.2)');wood(7,5.7,14,12,'#cf9f8a','rgba(110,60,45,.18)');
 tile(c,1.6,7,6,10.9,'#c8433a',.5);tile(c,1.8,7.2,5.8,10.7,'#e07a5f',.6);tile(c,2.1,7.5,5.5,10.4,'#efc99b',.7);tile(c,8,8.8,10.6,11.2,'#8fb8a0',.5);tile(c,8.2,9,10.4,11,'#b5d3bd',.6);
 poly(c,[iso(0,0),iso(7,0),iso(7,0,92),iso(0,0,92)],'#f4e6c4');poly(c,[iso(7,0),iso(14,0),iso(14,0,92),iso(7,0,92)],'#cfe3e6');poly(c,[iso(0,0),iso(0,12),iso(0,12,92),iso(0,0,92)],'#e3cfa4');
 poly(c,[iso(0,0,92),iso(14,0,92),iso(14,-.25,92),iso(-.25,-.25,92),iso(-.25,12,92),iso(0,12,92)],'#fffaf0');c.fillStyle='#b98552';poly(c,[iso(0,0,5),iso(14,0,5),iso(14,0),iso(0,0)],'#c99a63');poly(c,[iso(0,0,5),iso(0,12,5),iso(0,12),iso(0,0)],'#b98552');
 for(const o of OBJ)if(o.w=='窗户'||o.w=='门')o.draw(c);
 east(c,0,4.6,76,c=>{rr(c,0,0,46,34,0,'#8a5d31');c.fillStyle='#fff8e6';c.fillRect(3,3,40,28);c.fillStyle='#e2574c';c.beginPath();c.arc(23,13,6,0,7);c.fill();c.fillStyle='#6fa25a';c.fillRect(3,22,40,9)})}
/* Low inner walls, drawn in short pieces so people pass in front of and behind them. */
const WALL=[];for(const [x0,y0,x1,y1] of [[7,0,7.2,2.5],[7,4.7,7.2,5.8],[7,6,7.2,8.2],[7,10.5,7.2,12],[0,5.6,2.5,5.8],[4.9,5.6,9.1,5.8],[11.1,5.6,14,5.8]]){const h=x1-x0>y1-y0,n=Math.ceil((h?x1-x0:y1-y0)/.6);for(let i=0;i<n;i++){const a=h?[x0+(x1-x0)*i/n,y0,x0+(x1-x0)*(i+1)/n,y1]:[x0,y0+(y1-y0)*i/n,x1,y0+(y1-y0)*(i+1)/n];WALL.push([(a[0]+a[2])/2,(a[1]+a[3])/2,c=>box(c,...a,0,20,'#fffaf0','#e8d9b8','#d3c19a')])}}
let yay=0;   // seconds left of a small cheer over the head
const HOME={w:14,h:12,zoom:.82,look:()=>{const r=G.req,o=r&&(r.kind=='show'||r.bad>1)&&things().find(o=>o.w==r.w);return o&&[o.x,o.y]},ground:homeGround,props:WALL,door:{积木:[5.4,10.900]},hit:[],signs:[],npc:[],cars:[],free:(x,y)=>x>.4&&y>.7&&x<13.6&&y<11.7&&!SOLID.some(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d),
 sprites:()=>[...OBJ.filter(o=>o.w!='窗户'&&o.w!='门').map(o=>[o.x+o.y+(o.dz||0),o.draw]),...folk().map((f,i)=>[f.x+f.y,c=>person(c,f.x,f.y,LOOKS[f.L],{dir:(i+G.d)%2?1:-1})])],
 tap(p){let b=null,d=1;for(const o of things()){const q=iso(o.x,o.y,o.z),e=Math.hypot(p[0]-q[0],p[1]-q[1])/o.r;if(e<d){d=e;b=o}}
  if(b){const [x,y]=b.near||[b.x,b.y+.6];walkNear(x,y,()=>touch(b));return}const [x,y]=unIso(...p);cam.free=0;arrive=null;path=route(clamp(x,0,14),clamp(y,0,12))},
 over(c){const r=G.req,o=r&&(r.kind=='show'||r.bad>1)&&things().find(o=>o.w==r.w);if(o){const q=iso(o.x,o.y,o.z),y=q[1]-o.r*.7-14+Math.sin(ph*5)*4,W=r.w.length*18+20;rr(c,q[0]-W/2,y-26,W,28,8,'#fffdf8');poly(c,[[q[0]-7,y+1],[q[0]+7,y+1],[q[0],y+10]],'#fffdf8');txt(c,r.w,q[0],y-11,18,'#c8281f')}
  if(yay>0){yay-=.016;const q=iso(G.x,G.y,58);c.globalAlpha=clamp(yay,0,1);c.font='24px sans-serif';c.textAlign='center';c.fillText('❤️',q[0]+8,q[1]-(1.2-yay)*22);c.globalAlpha=1}}};

/* What someone in the family says next. */
const EN1={妈妈:'Mum',爸爸:'Dad',爷爷:'Grandpa',奶奶:'Grandma'},theEn=w=>EN1[w]||'the '+meaning(w);
const FIND=[['@ 在 哪里 ？','Where is @?'],['宝宝 ， 去 找 @ 。','Baby, go and find @.'],['你 看 ， @ 在 那边 ！','Look, @ is over there!']];
const DUTY={meal:['桌子','来 吃饭 ！','Come and eat!'],bath:['浴缸','洗澡 了 ！','Bath time!'],book:['书','我们 看 书 吧 ！',"Let's read a book!"],blocks:['积木','我们 玩 积木 吧 ！',"Let's play with the blocks!"],sleep:['床','宝宝 困 了 ， 去 睡觉 吧 。','Baby is sleepy, off to bed.'],party:['桌子','宝宝 一 岁 了 ！ 生日 快乐 ！ 来 桌子 这边 。','Baby is one year old! Happy birthday! Come over to the table.']};
const duty=k=>({kind:'go',k,w:DUTY[k][0],who:any(['mama','papa','nai','ye']),zh:DUTY[k][1],en:DUTY[k][2]});
function babyNext(){if(prog().ready)return duty('party');if(G.energy<14)return duty('sleep');if(G.food<38)return duty('meal');
 if(!G.todo){G.todo=['book','bath','meal'];if(dueNow().length>=4)G.todo.splice(1,0,'blocks')}
 G.turn=(G.turn||0)+1;if(G.turn%4==0&&G.todo.length)return duty(G.todo[0]);
 const pool=[...STAGES.baby.words.home,...STAGES.baby.words.people.slice(0,4)].filter(w=>w!=G.lastW),w=pickWords(pool,1)[0];if(G.sk[w]?.od==G.d&&G.todo.length)return duty(G.todo[0]);if(G.sk[w]?.od==G.d)return duty('sleep');G.lastW=w;
 const who=any(FOLK.filter(f=>f[0]!=w))[1];if(unmet(w))return {kind:'show',k:'word',w,who,zh:`这 是 ${w} 。`,en:`This is ${theEn(w)}.`};
 const f=any(FIND);return {kind:'find',k:'word',w,who,zh:f[0].replace('@',w),en:f[1].replace('@',theEn(w))}}
function touch(o){const r=G.req;if(r&&r.w==o.w){
  if(r.kind=='show'){met(o.w);G.sk[o.w].in=1;G.fresh=(G.fresh||0)+1;G.req=null;spend(2);sheet(card(o.w)).then(()=>setTimeout(plan,300));return}
  if(r.kind=='find'){if(r.bad){miss(o.w);G.req=null}else{used(r.zh);G.req=null;yay=1.2;need('mood',3)}spend(4);hud();save();setTimeout(plan,900*PACE);return}
  return babyGo(r.k)}
 if(r&&r.kind=='find')r.bad=(r.bad||0)+1;
 sheet(card(o.w)+(o.go?`<button class="btn red wide" id="ogo">${han({meal:'吃饭',bath:'洗澡',book:'看 书',blocks:'玩 积木',sleep:'睡觉'}[o.go])}</button>`:''));if(o.go)$('ogo').onclick=()=>{closeSheet();babyGo(o.go)}}
function babyGo(k){return ({meal,bath,book:storybook,blocks:async()=>{const n=G.d;await mahjong();done('blocks')},积木:()=>babyGo('blocks'),table:()=>babyGo('blocks'),sleep:()=>scene('bed',async()=>{art('night');await sleep()}),party:birthday})[k]()}

/* Meal: someone names a food, or shows one. */
const meal=()=>scene('meal',async()=>{const who=any(['mama','nai']),P=STAGES.baby.words.food;art('wall',who,'🥣');
 await drill(pickWords(P,5),w=>{const d=w=='水'||w=='牛奶';return G.sk[w]?.ok>0&&Math.random()<.5?picToWord(w,P):wordToPic(w,P,talk(who,`宝宝 ， ${d?'喝':'吃'} ${w} ！`,`Baby, ${d?'drink':'eat'} the ${meaning(w)}!`))});
 G.food=100;need('mood',5);spend(8);G.food=100;done('meal')});

/* Bath: touch the part of the body that is named. */
const BODY=[['头',0,-122],['眼睛',-24,-78],['眼睛',24,-78],['鼻子',0,-58],['嘴巴',0,-34],['耳朵',-66,-70],['耳朵',66,-70],['肚子',0,38],['手',-88,8],['手',88,8],['脚',-34,128],['脚',34,128]];
const bodyAt=(W,H)=>[W/2,H*.52,Math.min(W/250,H/310)];
ARTS.bath=(c,W,H,wet)=>{c.fillStyle='#d6ecf1';c.fillRect(0,0,W,H);c.strokeStyle='#bfdde4';c.lineWidth=1.5;for(let x=0;x<W;x+=34){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=34){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
 const [x,y,s]=bodyAt(W,H);c.save();c.translate(x,y);c.scale(s,s);const S='#f6cfab',D='#e5b48c',e=(a,b,p,q,k,r=0)=>{c.fillStyle=k;c.beginPath();c.ellipse(a,b,p,q,r,0,7);c.fill()};
 e(-34,100,17,30,S);e(34,100,17,30,S);e(-37,130,22,13,S);e(37,130,22,13,S);for(const d of [-1,1])for(let i=0;i<3;i++)e(d*(28+i*9),137,4,4,D);e(-66,14,30,14,S,.45);e(66,14,30,14,S,-.45);e(-90,6,15,15,S);e(90,6,15,15,S);
 e(0,42,50,52,S);c.fillStyle='#fff';c.beginPath();c.moveTo(-48,62);c.quadraticCurveTo(0,82,48,62);c.quadraticCurveTo(44,100,0,102);c.quadraticCurveTo(-44,100,-48,62);c.fill();e(0,46,3,3.500,D);
 e(-66,-70,13,17,S);e(66,-70,13,17,S);e(-66,-70,6,9,D);e(66,-70,6,9,D);e(0,-72,66,62,S);c.strokeStyle='#3a2a22';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-6,-130);c.quadraticCurveTo(2,-154,18,-140);c.moveTo(4,-130);c.quadraticCurveTo(16,-146,28,-130);c.stroke();
 for(const d of [-24,24]){e(d,-78,8,10,'#2a1d18');e(d+3,-82,3,3,'#fff')}e(0,-57,7,5,D);e(-44,-52,10,7,'rgba(230,100,80,.35)');e(44,-52,10,7,'rgba(230,100,80,.35)');c.strokeStyle='#b0503c';c.lineWidth=4;c.beginPath();c.arc(0,-46,17,.4,Math.PI-.4);c.stroke();
 for(const p of BODY)if(p[0]==wet)for(let i=0;i<7;i++){c.strokeStyle='#7fc4d6';c.lineWidth=1.5;c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(p[1]+Math.cos(i*2.4)*i*3.4,p[2]+Math.sin(i*2.4)*i*3.4,7+i%3*2,0,7);c.fill();c.stroke()}c.restore()};
const bath=()=>scene('bath',async()=>{$('scene').classList.add('close-up');art('bath');
 await drill(pickWords(STAGES.baby.words.body,6),async w=>{ANS=w;art('bath');const a=await askArt(talk('mama',`洗 ${w} ！`,`Wash your ${meaning(w)}!`),(x,y,W,H)=>{const [cx,cy,s]=bodyAt(W,H);return nearest(BODY,(x-cx)/s,(y-cy)/s,46)});if(a==w){art('bath',null,w);used('洗');await wait(650);return true}await tell(card(w));return false});
 need('mood',6);spend(9);done('bath')});

/* Picture book: read the line, find its picture. */
const WHOP=[['宝宝','👶','the baby'],['妈妈','👩','Mum'],['爸爸','👨','Dad'],['爷爷','👴','Grandpa'],['奶奶','👵','Grandma'],['猫','🐱','the cat']];
const DOES={吃饭:['在 吃饭','🍚','is eating'],喝:['在 喝 水','🥤','is drinking water'],睡觉:['在 睡觉','💤','is sleeping'],走:['在 走路','🚶','is walking'],坐:['坐 在 椅子 上','🪑','is sitting on the chair'],洗:['在 洗澡','🛁','is having a bath'],哭:['哭 了','😭','is crying'],笑:['笑 了','😄','is laughing'],饿:['饿 了','🍽️','is hungry'],困:['困 了','🥱','is sleepy'],冷:['很 冷','🥶','is cold'],热:['很 热','🥵','is hot'],疼:['头 疼','🤕','has a headache'],高兴:['很 高兴','🥳','is happy']};
const SIZED=['球','苹果','花','鞋','鱼','书'];
async function readLine(w){let line,en,right,o;if(w=='大'||w=='小'){const [n,m]=shuffle(SIZED),f=(s,t)=>`<span class="pt ${s=='大'?'lg':'tiny'}">${PIC[t]}</span>`;line=`${w} ${n}`;en=`a ${w=='大'?'big':'small'} ${meaning(n)}`;right=f(w,n);o=[right,f(w=='大'?'小':'大',n),f('大',m),f('小',m)]}
 else{const p=w=='宝宝'?WHOP[0]:any(WHOP),k=DOES[w]?w:any(Object.keys(DOES)),q=any(WHOP.filter(x=>x!=p)),j=any(Object.keys(DOES).filter(x=>x!=k)),f=(p,k)=>`<span class="pt two">${p[1]}<i>${DOES[k][1]}</i></span>`;line=`${p[0]} ${DOES[k][0]} 。`;en=`${p[2][0].toUpperCase()+p[2].slice(1)} ${DOES[k][2]}.`;right=f(p,k);o=[right,f(p,j),f(q,k),f(q,j)]}
 ANS=right;const a=await ask(big(line,en),tiles(shuffle(o),x=>x),{cls:'pics'});if(a==right)used(line);return mark(a==right,w,`<div class="line">${right}</div>${talk('',line,en)}${w!=line?card(w):''}`)}
const storybook=()=>scene('book',async()=>{art('wall',any(['papa','ye']),'📖');await drill(pickWords([...STAGES.baby.words.acts,'宝宝'],6),readLine);need('mood',5);spend(9);done('book')});

/* First birthday: the 抓周 custom. The baby is shown things by name, then reaches for one of its own choice. */
const FATE={书:'You will love to learn.',球:'You will always be on the move.',钱:'You will do well in business.',笔:'You will write your own story.',积木:'You will build great things.',苹果:'You will never go hungry.'};
ARTS.party=(c,W,H)=>{ARTS.wall(c,W,H);['#e2574c','#f2b632','#4f86c6','#7dbb42','#b8478a'].forEach((k,i)=>{const x=W*(i+.5)/5,y=26+i%2*12;c.strokeStyle='#8a7a60';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+50);c.stroke();c.fillStyle=k;c.beginPath();c.ellipse(x,y,14,17,0,0,7);c.fill()});bust(c,W*.2,H-56,1,LOOKS.papa);bust(c,W*.8,H-56,1,LOOKS.mama);c.save();c.translate(W/2,H-12);c.scale(2.300,2.300);person(c,0,0,LOOKS.baby,{dir:1});c.restore()};
const birthday=()=>scene('party',async()=>{art('party');await tell(talk('nai','宝宝 一 岁 了 ！ 生日 快乐 ！','Baby is one year old! Happy birthday!'),'OK');
 const ws=shuffle([...STAGES.baby.words.home,...STAGES.baby.words.food].filter(w=>PIC[w]&&learned(w))).slice(0,8);let n=0;for(const w of ws){const ok=await wordToPic(w,[...STAGES.baby.words.home,...STAGES.baby.words.food],talk(any(['mama','papa','ye','nai']),`宝宝 ， 拿 ${w} ！`,`Baby, take the ${meaning(w)}!`));if(ok){n++;used(w)}else miss(w)}
 if(n<Math.min(6,ws.length)){await tell(talk('mama','没关系 ， 我们 再 来 一 次 。',"Never mind, let's try again."));spend(20);G.req=null;setTimeout(plan,500);return}
 const f=await ask(talk('ye','宝宝 ， 你 想 要 什么 ？','Baby, what would you like?'),tiles(Object.keys(FATE),w=>picture(w,'pt')+han(w)),{cls:'pics',leave:false});G.fate=f;await tell(`<div class="reveal">${picture(f)}<b>${zh(f)}</b><p>${FATE[f]}</p></div>`);await grow('kid')});
ARTS.night=(c,W,H)=>{c.fillStyle='#26304f';c.fillRect(0,0,W,H);c.fillStyle='#ffe9a0';c.beginPath();c.arc(W*.78,54,26,0,7);c.fill();c.fillStyle='#26304f';c.beginPath();c.arc(W*.78-11,47,22,0,7);c.fill();c.fillStyle='#fff';for(let i=0;i<26;i++)c.fillRect((i*83+17)%W,(i*47+9)%(H*.7),2,2);rr(c,W*.12,H-64,W*.76,64,12,'#5f97b6');rr(c,W*.16,H-86,96,40,14,'#fff');c.save();c.translate(W*.16+46,H-70);c.scale(1.200,1.200);const L=myLook();c.fillStyle=L.skin;c.beginPath();c.arc(0,0,19,0,7);c.fill();c.fillStyle=L.hair;c.beginPath();c.arc(0,-3,20,Math.PI,0);c.fill();c.strokeStyle='#2a1d18';c.lineWidth=2;c.beginPath();c.arc(-7,3,4,.2,2.900);c.arc(7,3,4,.2,2.900);c.stroke();c.restore()};
