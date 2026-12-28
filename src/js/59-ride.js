/* ---------- a taxi ride ----------
   What comes after ordering the car: which passenger you are and the seat belt, seen from the back seat. Then the town from above, drawn by the
   map of Lebenslauf: from A to B in real time, the car's heading always up, and at every crossing the driver has to be told which way. He goes
   where he is told, and straight on when nothing is said; a wrong turn only makes the ride longer. In between he talks. At the end there is
   the fare, which is all there is to pay. The driver's lines are recorded in a man's voice.
   Crossings are whole numbers 0 to TOWN9, blocks lie between them, headings are 0 north, 1 east, 2 south, 3 west. */
const SPOT9=[['银行','the bank'],['医院','the hospital'],['学校','the school'],['药店','the pharmacy'],['超市','the supermarket'],['酒店','the hotel'],['书店','the bookshop'],['电影院','the cinema'],['咖啡馆','the café'],['图书馆','the library'],['面馆','the noodle place'],['邮局','the post office']];
const CHAT9=[ // the driver, the fitting answer, two that do not fit
 ['你 是 哪 国 人 ？','What country are you from?','我 是 英国 人 。','I am from Britain.','英国 是 我 人 。','他 是 英国 人 。'],
 ['你 的 中文 说 得 真 好 ！','Your Chinese is really good!','哪里 哪里 ， 还 差 得 远 。','Not at all, I still have a long way to go.','这里 这里 ， 还 差 得 远 。','哪里 哪里 ， 还 走 得 远 。'],
 ['你 来 中国 多久 了 ？','How long have you been in China?','快 一 年 了 。','Almost a year.','快 一 点 了 。','快 一百 岁 了 。'],
 ['你 做 什么 工作 ？','What do you do for a living?','我 是 老师 。','I am a teacher.','他 是 老师 。','我 是 英国 人 。'],
 ['今天 真 热 ， 要 不 要 开 空调 ？','Really hot today. Shall I put the air conditioning on?','好 ， 谢谢 。','Yes, thank you.','好 ， 再见 。','不 ， 好吃 。'],
 ['前面 堵车 了 ， 我们 换 一 条 路 ， 行 吗 ？','There is a jam ahead. Shall we take another road?','行 ， 听 您 的 。','Fine, whatever you say.','行 ， 喝 您 的 。','不 行 ， 听 您 的 。'],
 ['你 赶 时间 吗 ？','Are you in a hurry?','不 急 ， 慢慢 开 。','No rush, take your time.','很 急 ， 慢慢 开 。','不 急 ， 慢慢 吃 。'],
 ['你 喜欢 吃 中国 菜 吗 ？','Do you like Chinese food?','喜欢 ， 我 最 喜欢 饺子 。','Yes, I like dumplings best.','喜欢 ， 我 最 喜欢 爬山 。','不 喜欢 ， 我 最 喜欢 饺子 。'],
 ['你 结婚 了 吗 ？','Are you married?','还 没有 呢 。','Not yet.','还 没 走 呢 。','还 没 吃 呢 。'],
 ['你 会 用 筷子 吗 ？','Can you use chopsticks?','会 一点儿 。','A little.','慢 一点儿 。','贵 一点儿 。'],
 ['我 女儿 也 在 学 英语 ， 很 难 。','My daughter is learning English too. It is hard.','慢慢 来 ， 会 越 来 越 好 的 。','Step by step, it gets better and better.','慢慢 来 ， 会 越 来 越 难 的 。','快点儿 来 ， 会 越 来 越 贵 的 。'],
 ['你 去 过 长城 吗 ？','Have you been to the Great Wall?','没有 ， 下个月 想 去 。','No, I would like to go next month.','没有 ， 上个月 去 过 。','去 过 ， 下个月 想 吃 。'],
 ['开 窗户 可以 吗 ？','May I open the window?','可以 ， 没 问题 。','Yes, no problem.','可以 ， 没 窗户 。','不 行 ， 没 问题 。'],
 ['周末 你 一般 做 什么 ？','What do you usually do at weekends?','跟 朋友 去 爬山 。','I go hiking with friends.','跟 老板 去 睡觉 。','昨天 跟 朋友 去 爬山 了 。']];
const LEFT9=[['手机','📱'],['书包','🎒'],['雨伞','☂️'],['帽子','🧢'],['眼镜','👓']],FARE9=[18,23,27,32,36,45,54,61].map(n=>[n,nz(n)]);
const CAB9={tail:['你好 ！ 手机 尾号 多少 ？','Hello! What are the last digits of your phone number?'],belt:['请 系好 安全带 。','Please fasten your seat belt.'],way:['我 不 认识 路 ， 前面 怎么 走 ？','I do not know the way. Which way up ahead?'],far:['这样 走 有点 远 。','It is a bit further this way.'],no:['这里 不能 掉头 。','I cannot turn round here.'],near:['到 了 ， 停 在 哪儿 ？','We are there. Where shall I stop?'],
 pay:s=>[`一共 ${s} 块 。`,''],left:w=>[`别 忘 了 您 的 ${w} ！`,`Do not forget your ${meaning(w)}!`],ok:{l:['好 ， 左转 。','Right, turning left.'],s:['好 ， 直走 。','Right, straight on.'],r:['好 ， 右转 。','Right, turning right.']}};
for(const z of [...['tail','belt','way','far','no','near'].map(k=>CAB9[k][0]),...FARE9.map(f=>CAB9.pay(f[1])[0]),...LEFT9.map(l=>CAB9.left(l[0])[0]),...'lsr'.split('').map(k=>CAB9.ok[k][0]),...CHAT9.map(c=>c[0])])SAID9.push(['B',z]);
/* From the back seat. z runs ahead of the car, x to the side of the middle of the road. S.d: how far the car has gone, S.side: how far the view has swung. */
ARTS.cab9=(c,W,H,S)=>{const hz=H*.36,F=H*.95,top=H*.05,bot=H*.74,eve=S.eve,P=(x,y,z)=>[W/2+x/z*F+S.side*W,hz+(1.5-y)/z*F];c.fillStyle='#22262c';c.fillRect(0,0,W,H);c.save();c.beginPath();c.roundRect(W*.02,top,W*.96,bot-top,18);c.clip();
 let g=c.createLinearGradient(0,top,0,hz);if(eve){g.addColorStop(0,'#35406f');g.addColorStop(1,'#f0a070')}else{g.addColorStop(0,'#8ec7e6');g.addColorStop(1,'#e4f1f3')}c.fillStyle=g;c.fillRect(0,0,W,hz+2);c.fillStyle=eve?'#8d8794':'#c9c4b8';c.fillRect(0,hz,W,H);
 const quad=(x0,x1,z0,z1,k)=>{z0=Math.max(1,z0);if(z1<=z0)return;const a=P(x0,0,z0),b=P(x1,0,z0),e=P(x1,0,z1),f=P(x0,0,z1);poly(c,[a,b,e,f],k)},road=eve?'#4e5160':'#6b7078';quad(-5,5,1,400,road);
 const J=S.J;if(J)quad(-60,60,J.z-S.d-5,J.z-S.d+5,road);for(let i=0;i<30;i++){const z=i*6-S.d%6;if(z>1&&!(J&&Math.abs(z+1.5-J.z+S.d)<7))quad(-.12,.12,z,z+3,'#f4f1e6')}
 if(J)for(let i=-4;i<5;i++)quad(i*1.05-.3,i*1.05+.3,J.z-S.d-8.5,J.z-S.d-6,'#f4f1e6');
 /* Houses from far to near, a gap at the crossing. */
 const B=[];for(const s of [-1,1])for(let i=0;i<16;i++){const z0=i*11+(S.off||0),z1=z0+11;let a=z0,b=z1;if(J){if(a>J.z-7&&b<J.z+7)continue;if(a<J.z-7&&b>J.z-7)b=J.z-7;if(a<J.z+7&&b>J.z+7)a=J.z+7}if(b-S.d<1.2)continue;B.push([a-S.d,b-S.d,s,i])}B.sort((a,b)=>b[0]-a[0]);const COL=eve?['#8a6f78','#7a7590','#93806f','#6f7a86']:['#e3c9a6','#d9a58c','#b9c7bd','#cfd3d8','#e6d9b8'];
 for(const [z0,z1,s,i] of B){const h=5+(i*7+(s>0?3:0)+S.seed)%6,x=s*8,k=COL[(i*3+(s>0?1:0)+S.seed)%COL.length],n=Math.max(1.2,z0);poly(c,[P(x,0,n),P(x,h,n),P(x,h,z1),P(x,0,z1)],k);poly(c,[P(x,0,n),P(x,h,n),P(x,h,z1),P(x,0,z1)],'rgba(0,0,0,.09)');if(z0>1.2)poly(c,[P(x,0,z0),P(x,h,z0),P(x+s*14,h,z0),P(x+s*14,0,z0)],k);
  for(let y=3;y<h-1;y+=1.9)for(let w=0;w<3;w++){const a=n+(z1-n)*(w+.2)/3,b=n+(z1-n)*(w+.72)/3;poly(c,[P(x,y,a),P(x,y+1.1,a),P(x,y+1.1,b),P(x,y,b)],eve&&(i+w+(y|0))%3?'#ffd98a':'rgba(60,85,110,.5)')}}
 for(const s of [...S.signs].sort((a,b)=>b.z-a.z)){const z=s.z-S.d;if(z<2.2||z>70)continue;const a=P(s.s>0?5.6:-5.6-4.8*(s.m||1),3.3+2*(s.m||1),z),b=P(s.s>0?5.6+4.8*(s.m||1):-5.6,3.3,z),w=b[0]-a[0],h=b[1]-a[1],t=s.w;c.fillStyle='#5c6066';c.fillRect(s.s>0?a[0]:b[0]-w*.03,a[1],w*.03,P(0,0,z)[1]-a[1]);rr(c,a[0],a[1],w,h,Math.max(1,h*.14),s.k);txt(c,t,(a[0]+b[0])/2,(a[1]+b[1])/2+h*.04,Math.min(h*.72,w*.92/t.length),'#fff')}
 if(J&&S.light){const z=J.z-S.d+5,a=P(2,4.7,z),b=P(4.6,3.8,z),r=(b[1]-a[1])*.36,y=(a[1]+b[1])/2;if(z>2){rr(c,a[0],a[1],b[0]-a[0],b[1]-a[1],3,'#1a1d20');['#ff4b3e','#ffc93d','#48d06a'].forEach((k,i)=>{c.fillStyle=(S.light=='g'?2:0)==i?k:'rgba(255,255,255,.14)';c.beginPath();c.arc(a[0]+(b[0]-a[0])*(.2+i*.3),y,r,0,7);c.fill()})}}
 c.restore();
 /* The front of the car: mirror, dashboard, wheel, the driver, the phone with what stands to the side. */
 rr(c,W*.42,top-2,W*.2,H*.085,8,'#15181c');rr(c,W*.43,top+3,W*.18,H*.06,6,'#8fa3ad');c.fillStyle='#2f353d';c.beginPath();c.moveTo(0,bot-H*.03);c.quadraticCurveTo(W/2,bot-H*.085,W,bot-H*.03);c.lineTo(W,H);c.lineTo(0,H);c.fill();
 c.strokeStyle='#121518';c.lineWidth=H*.03;c.beginPath();c.ellipse(W*.25,bot+H*.06,W*.13,H*.15,0,Math.PI,0);c.stroke();rr(c,W*.6,bot-H*.035,W*.16,H*.13,6,'#101317');rr(c,W*.61,bot-H*.02,W*.14,H*.1,4,'#dff0dc');c.font=`${H*.075}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText('🧭',W*.68,bot+H*.03);
 c.fillStyle='#b08a3a';c.fillRect(W*.505,top+H*.08,2,H*.09);rr(c,W*.505-H*.032,top+H*.16,H*.066,H*.066,4,'#c8281f');txt(c,'福',W*.507,top+H*.196,H*.046,'#ffd76a');
 const x=W*.25,y=H*.72+Math.sin(S.t*3)*H*(S.v?.004:.001);c.fillStyle='#39598a';c.beginPath();c.ellipse(x,H*1.04,W*.17,H*.24,0,Math.PI,0);c.fill();rr(c,x-H*.035,y+H*.02,H*.07,H*.1,6,'#e0ac84');c.fillStyle='#e8b88f';c.beginPath();c.arc(x+(S.look||0)*H*.02,y-H*.045,H*.09,0,7);c.fill();c.fillStyle='#26211f';c.beginPath();c.arc(x-(S.look||0)*H*.012,y-H*.062,H*.093,0,7);c.fill();rr(c,x-H*.13,H*.87,H*.26,H*.2,14,'#1b1f24');rr(c,W*.62,H*.87,H*.32,H*.2,14,'#1b1f24')};
/* The town from above. S: the crossing ahead x, y, heading d, how much of the street is left (rest), the angle a, where the car is px, py, blocks B. */
const TOWN9=5,GX9=[0,1,0,-1],GY9=[-1,0,1,0],inTown=(x,y)=>x>=0&&y>=0&&x<=TOWN9&&y<=TOWN9;
/* Crossings still to pass from (x,y) with heading d until the car stands at the goal; it cannot turn round. */
function stopsTo(x,y,d,g){const seen=new Set([[x,y,d].join()]);let Q=[[x,y,d]];for(let n=0;Q.length;n++){const N=[];for(const [a,b,h] of Q){if(a==g.x&&b==g.y)return n;for(const t of [0,1,3]){const e=(h+t)%4,p=[a+GX9[e],b+GY9[e],e];if(inTown(p[0],p[1])&&!seen.has(p.join())){seen.add(p.join());N.push(p)}}}Q=N}return 99}
/* The two blocks beyond the crossing, to the left and to the right of the road. */
const beyond9=S=>[3,1].map(t=>{const e=(S.d+t)%4;return S.B[`${S.x+(GX9[S.d]+GX9[e]-1)/2},${S.y+(GY9[S.d]+GY9[e]-1)/2}`]});
ARTS.map9=(c,W,H,S)=>{const s=clamp(Math.min(W,H)*.46,84,190),cx=W/2,cy=H*(H<170?.85:.8),cs=Math.cos(-S.a),sn=Math.sin(-S.a),at=(x,y)=>{const u=(x-S.px)*s,v=(y-S.py)*s;return [cx+u*cs-v*sn,cy+u*sn+v*cs]};
 c.fillStyle='#8fbf78';c.fillRect(0,0,W,H);c.save();c.translate(cx,cy);c.rotate(-S.a);c.translate(-S.px*s,-S.py*s);const T=TOWN9*s,w=s*.24;
 c.fillStyle='#d9d2c1';for(let i=0;i<=TOWN9;i++){c.fillRect(i*s-w*.68,-w*.68,w*1.36,T+w*1.36);c.fillRect(-w*.68,i*s-w*.68,T+w*1.36,w*1.36)}c.fillStyle='#5a5d63';for(let i=0;i<=TOWN9;i++){c.fillRect(i*s-w/2,-w/2,w,T+w);c.fillRect(-w/2,i*s-w/2,T+w,w)}
 c.strokeStyle='#f3f1ea';c.lineWidth=2;c.setLineDash([9,9]);for(let i=0;i<=TOWN9;i++)for(let j=0;j<TOWN9;j++){const a=j*s+w*.8,b=(j+1)*s-w*.8;c.beginPath();c.moveTo(i*s,a);c.lineTo(i*s,b);c.moveTo(a,i*s);c.lineTo(b,i*s);c.stroke()}c.setLineDash([]);
 for(const k in S.B){const [x,y]=k.split(',').map(Number),b=S.B[k];rr(c,x*s+w*.85,y*s+w*.85,s-w*1.7,s-w*1.7,12,b.k==S.goal.k?'#ffe07a':b.k?'#f3ead8':'#9fcb88')}c.restore();
 const plate=(t,x,y,h,k)=>{const f=h*.74,l=t.length*f+h*.5;rr(c,x-l/2,y-h/2,l,h,h*.24,k);txt(c,t,x,y+h*.04,f,'#fff');return l};
 for(const k in S.B){const [x,y]=k.split(',').map(Number),[u,v]=at(x+.5,y+.5),b=S.B[k];if(u<-80||v<-60||u>W+80||v>H+60)continue;c.font=`${s*.3}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';if(b.k)plate(b.k,u,v,Math.min(s*.27,s*.62/b.k.length/.74),b.k==S.goal.k?'#d0342c':b.c);else c.fillText(b.pic,u,v)}
 /* where to: a red pin, at the edge of the picture while the place is out of sight */
 const [gx,gy]=at(S.goal.bx+.5,S.goal.by+.5),L=S.goal.k.length*18+20,x=clamp(gx,L/2+16,W-L/2-16),y=clamp(gy,78,H-26),far=Math.hypot(gx-x,gy-y)>s*.3,a=Math.atan2(gy-y,gx-x),R=Math.min(L/2/Math.max(.01,Math.abs(Math.cos(a))),17/Math.max(.01,Math.abs(Math.sin(a)))),X=x+Math.cos(a)*R,Y=y+Math.sin(a)*R;
 if(far){poly(c,[[X+Math.cos(a)*13,Y+Math.sin(a)*13],[X+Math.cos(a+1.8)*9,Y+Math.sin(a+1.8)*9],[X+Math.cos(a-1.8)*9,Y+Math.sin(a-1.8)*9]],'#fff');rr(c,x-L/2-3,y-19,L+6,38,12,'#fff');rr(c,x-L/2,y-16,L,32,10,'#d0342c');txt(c,S.goal.k,x,y+1,18,'#fff')}
 /* the car */
 const z=w*.62;c.save();c.translate(cx,cy);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.roundRect(-z/2+2,-z*.95+3,z,z*1.9,z*.28);c.fill();rr(c,-z/2,-z*.95,z,z*1.9,z*.28,'#2f9e8f');rr(c,-z*.38,-z*.5,z*.76,z*.36,z*.1,'#26343b');rr(c,-z*.36,z*.42,z*.72,z*.25,z*.08,'#26343b');rr(c,-z*.3,-z*.05,z*.6,z*.24,3,'#ffd23f');c.restore()};
/* What to say. @ is a place beyond the crossing. Longer forms come with practice. */
const TURN9={l:[['左转','Left'],['前面 左转','Left up ahead'],['往 左 拐','Turn left'],['到 @ 左转','Left at @']],s:[['直走','Straight on'],['前面 直走','Straight on up ahead'],['一直 往前 走','Keep going straight'],['到 @ 直走','Straight on at @']],r:[['右转','Right'],['前面 右转','Right up ahead'],['往 右 拐','Turn right'],['到 @ 右转','Right at @']],u:[['掉头','Turn round'],['前面 掉头','Turn round up ahead'],['在 这儿 掉头','Turn round here'],['到 @ 掉头','Turn round at @']]};
const cabSay=([z,e])=>`<div class="say cab9"><p>${qz(z)}</p><span class="nb9"><button class="ic" data-line="${plain(z)}" data-who="B" aria-label="Listen">${I.spk}</button>${enBtn(e)}</span></div>${helpRow(z,'B')}`;
ARCADE.ride={zh:'坐 出租车',en:'A taxi ride',pic:'🚖',async play(){await meetHelp();const D=G.rid9=G.rid9||{c:{},lv:0},lv=D.lv||0,FAST=Math.min(12,1/PACE),talkS=l=>{if(!G.mute)speak(l[0].replace(/ /g,''),'B')};let n=0,of=0,a;
 $('scene').classList.remove('close-up');artH=0;art('game',null,'🚖');for(const w of ['左转','右转','直走','掉头'])if(!taught(w)){ANS=null;await tell(card(w));teach(w)}
 const L=shuffle(SPOT9).sort((a,b)=>(taught(b[0])?1:0)-(taught(a[0])?1:0)),COL9=['#5a6470','#1d5fa8','#2f7d43','#8a4b9c','#a8541a','#0f766e'],goalP=L[rnd(6)],others=shuffle(L.filter(p=>p!=goalP));
 const C={d:0,v:0,side:0,t:0,J:null,signs:[],seed:rnd(20),light:'',eve:G.t>17*60||G.t<6*60},S={B:{},rest:.82,d:0,a:0};let view='cab9',f9=null,until=null;const till=f=>new Promise(r=>{f9=f;until=r});
 const stop=live9(d0=>{const dt=d0*FAST;C.t+=dt;if(view=='cab9')C.d+=C.v*dt;const f=f9;if(f&&f(dt)&&f9==f){f9=null;const r=until;until=null;r()}art(view,null,view=='cab9'?C:S)});
 const cab=v=>{view='cab9';C.v=v;C.d=0;C.seed=rnd(20);C.J=null;$('scene').classList.remove('close-up','live9');artH=0},map=()=>{view='map9';$('scene').classList.add('close-up');$('scene').classList.toggle('live9',lv<1);artH=0;art('map9',null,S)};
 /* the car stands this far before the crossing ahead */
 const place=v=>{S.rest=v;S.px=S.x-GX9[S.d]*v;S.py=S.y-GY9[S.d]*v},go=(to,v)=>till(dt=>{place(Math.max(to,S.rest-dt*v));return S.rest<=to});
 const rideOn=async d=>{const a0=S.a,t=((d-S.d+5)%4-1)*Math.PI/2;let f=0;await go(0,.9);await till(dt=>{f+=dt*2;S.a=a0+t*Math.min(1,f);return f>=1});S.a=a0+t;S.d=d;S.x+=GX9[d];S.y+=GY9[d];place(1);await go(.82,.9)};
 const chat=async()=>{const q=[...CHAT9].map(c=>[(D.c[c[0]]||0)*3+Math.min(5,strange(c[0]+' '+c[2]).length)+Math.random(),c]).sort((a,b)=>a[0]-b[0])[0][1];cab(9);await learnFirst({z:q[0]},2);of++;talkS(q);ANS=q[2];const a=await ask(cabSay(q),shuffle([q[2],q[4],q[5]]).map(x=>[zt(plain(x)),x,'tile']),{cls:'opts zhs mid two12'}),ok=a==q[2];D.c[q[0]]=(D.c[q[0]]||0)+(ok?1:.3);if(ok){n++;for(const w of new Set(q[2].split(' ')))if(DICT[w]&&G.sk[w])usedP(w)}await mark(ok,'',cabSay(q)+lineEn(q[2],q[3]))};
 try{/* Getting in. */
  cab(0);const tail=Array.from({length:4},()=>rnd(10)),off=k=>tail.map((x,i)=>i==k?(x+1+rnd(8))%10:x),sayNo=t=>t.map(x=>x?cn(x):'零').join('');of++;ANS=tail;talkS(CAB9.tail);a=await ask(cabSay(CAB9.tail)+`<div class="tail9">📱 138 •••• <b>${tail.join('')}</b></div>`,shuffle([tail,off(1),off(3)]).map(t=>[zt(sayNo(t)),t,'tile']),{cls:'opts zhs mid two12'});if(a==tail)n++;await mark(a==tail,'',cabSay(CAB9.tail)+`<div class="tail9"><b>${tail.join('')}</b> ${zt(sayNo(tail))}</div>`);
  of++;ANS='b';talkS(CAB9.belt);a=await ask(cabSay(CAB9.belt),shuffle([['','b'],['🪟','w'],['💴','m']]).map(x=>[`<span class="pt mid">${x[0]||'<svg viewBox="0 0 64 64" style="width:60px;height:60px;display:block;margin:auto"><circle cx="32" cy="14" r="9" fill="#e8b88f"/><path d="M14 60V36q0-10 18-10t18 10v24z" fill="#4c78b5"/><path d="M20 28l28 30M14 52h36" stroke="#222" stroke-width="5" fill="none"/><rect x="38" y="47" width="10" height="9" rx="2" fill="#c8281f"/></svg>'}</span>`,x[1],'tile']),{cls:'by3'});if(a=='b'){n++;if(G.sk['安全带'])usedP('安全带')}await mark(a=='b','安全带');
  /* The goal is a block; the car stops at a corner of it, four or five crossings away. */
  const cells=shuffle(Array.from({length:TOWN9*TOWN9},(_,i)=>[i%TOWN9,i/TOWN9|0]));S.x=1+rnd(TOWN9-1);S.y=TOWN9-1;place(.82);const near0=`${S.x-(Math.random()<.5?1:0)},${S.y}`;
  for(const [bx,by] of cells){const g=[0,1,2,3].map(i=>({x:bx+i%2,y:by+(i>>1)})).map(g=>({...g,n:stopsTo(S.x,S.y,0,g)})).sort((a,b)=>a.n-b.n)[0];if(g.n==4||g.n==5&&!S.goal){S.goal={...g,k:goalP[0],bx,by};if(g.n==4)break}}
  const from=others[0];let i=1;for(const [bx,by] of cells){const k=`${bx},${by}`,b=bx==S.goal.bx&&by==S.goal.by?goalP:k==near0?from:i<others.length&&Math.random()<.7?others[i++]:null;S.B[k]=b?{k:b[0],e:b[1],c:any(COL9)}:{pic:any(['🌳','🏠','🏢','🌲'])}}
  map();ANS=null;talkS(CAB9.way);await tell(`${lineEn(`从 ${from[0]} 到 ${goalP[0]}`,`From ${from[1]} to ${goalP[1]}`)}${cabSay(CAB9.way)}`,'Start');
  let step1=0;while(!(S.x==S.goal.x&&S.y==S.goal.y)&&step1<16){if(step1==1||step1==3)await chat();map();
   const left=stopsTo(S.x,S.y,S.d,S.goal),dirs=[['l',3],['s',0],['r',1]].map(([w,t])=>[w,(S.d+t)%4]).filter(([,d])=>inTown(S.x+GX9[d],S.y+GY9[d])),best=dirs.filter(([,d])=>stopsTo(S.x+GX9[d],S.y+GY9[d],d,S.goal)<left).map(x=>x[0]),mk=beyond9(S).find(b=>b?.k),form=lv<1?0:rnd(mk?Math.min(4,2+lv):3);
   const say=w=>TURN9[w][form].map((t,j)=>t.replace('@',j?mk?.e:mk?.k)),opts=dirs.map(x=>x[0]);if(opts.length<3)opts.push('u');else if(step1%3==2)opts[opts.findIndex(w=>!best.includes(w))]='u';
   ANS=best[0];let quiet1=false;const sec=(lv<1?14:lv<3?11:8)*ease9('ride'),q=ask('',opts.map(w=>[zt(plain(say(w)[0])),w,'tile']),{cls:form?'opts zhs mid two12':'three11',cold:1}),car=go(.12,.7/sec).then(()=>{if(opts.includes('s')&&askRes){quiet1=true;answer('pick',opts.indexOf('s'))}});
   a=await q;f9=null;until=null;const ok=best.includes(a);step1++;if(!quiet1||!ok){of++;if(ok)n++}document.querySelector('#body .hit')?.classList.add(ok?'good':'bad');await wait(ok?420:260);
   if(ok&&!quiet1)for(const w of say(a)[0].split(' '))if(DICT[w])usedP(w);if(!ok){const l=a=='u'?CAB9.no:CAB9.far;talkS(l);ANS=null;await tell(cabSay(l)+lineEn(...say(best[0])))}
   if(a!='u'){ANS=null;$('body').innerHTML=lineEn(...say(a));if(ok)talkS(CAB9.ok[a]);await rideOn(dirs.find(x=>x[0]==a)[1])}}
  /* Stopping and paying. */
  await go(.32,.6);of++;talkS(CAB9.near);const h=`停 在 ${goalP[0]} 门口`;ANS=h;a=await ask(cabSay(CAB9.near),shuffle([h,`停 在 ${from[0]} 门口`,'请 往前 开']).map(x=>[zt(plain(x)),x,'tile']),{cls:'opts zhs mid two12'});if(a==h){n++;usedP(goalP[0])}await mark(a==h,'',cabSay(CAB9.near)+lineEn(h,`Stop outside ${goalP[1]}`));
  cab(0);const [f,fz]=any(FARE9),pay=[CAB9.pay(fz)[0],`${f} yuan in all.`],flip=+[...String(f)].reverse().join('');of++;ANS=f;talkS(pay);a=await ask(cabSay(pay),shuffle([f,flip==f||flip<10?f+10:flip,f+20]).map(x=>[`<b class="yen9">¥${x}</b>`,x,'tile']),{cls:'three11'});if(a==f)n++;await mark(a==f,'',cabSay(pay)+`<div class="line sm"><b>¥${f}</b></div>`);
  if(!D.tip){D.tip=1;ANS=null;await tell(lineEn('在 中国 ， 坐 出租车 不 用 给 小费 。','In China you do not tip taxi drivers.'))}
  const it=any(LEFT9),lf=CAB9.left(it[0]);of++;ANS=it;talkS(lf);a=await ask(cabSay(lf),shuffle([it,...shuffle(LEFT9.filter(x=>x!=it)).slice(0,2)]).map(x=>[`<span class="pt mid">${x[1]}</span>`,x,'tile']),{cls:'by3'});if(a==it){n++;usedP(it[0])}await mark(a==it,it[0]);
  if(n>=of-1)D.lv=lv+1;return {n,of}}
 finally{stop();until=null;hush();$('scene').classList.remove('close-up','live9');artH=0}}};
for(const [s,p] of [['travel','rail'],['job','metro'],['career','date'],['married','kin'],['parent','mall'],['retired','tour']])Object.assign(HOSTS[s],{[p]:'ride'});
