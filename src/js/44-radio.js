/* ---------- station announcements ----------
   Listen, then do what it says. {} is the part that changes: V its forms, A the answer with it, E the same in English. Every form is recorded
   (RADIO9 in words.mjs), and the answers are the forms, so that the ear has to tell them apart. */
const RADIO=[
 {k:'rail',z:'各 位 旅客 请 注意 ， 开往 {} 的 列车 开始 检票 了 。',en:'Attention passengers, ticket check for the train to {} has begun.',V:[['上海','Shanghai'],['西安',"Xi'an"],['广州','Guangzhou']],q:'去 哪里 的 旅客 可以 检票 了 ？',qe:'Passengers for which city may go through?',A:'{}'},
 {k:'rail',z:'开往 北京 的 列车 在 {} 站台 上车 。',en:'The train to Beijing leaves from platform {}.',V:[['二 号','2'],['六 号','6'],['九 号','9']],q:'你 去 北京 。 去 几 号 站台 ？',qe:'You are going to Beijing. Which platform?',A:'{} 站台'},
 {k:'rail',z:'对不起 ， 开往 成都 的 列车 晚点 {} 分钟 。',en:'We are sorry, the train to Chengdu is {} minutes late.',V:[['十','10'],['二 十','20'],['四 十','40']],q:'你 要 等 多久 ？',qe:'How long do you have to wait?',A:'{} 分钟'},
 {k:'rail',z:'请 注意 ， 开往 杭州 的 列车 改 到 {} 检票口 。',en:'Please note, the train to Hangzhou now leaves from gate {}.',V:[['一 号','1'],['四 号','4'],['七 号','7']],q:'你 去 杭州 。 去 哪个 检票口 ？',qe:'You are going to Hangzhou. Which gate?',A:'{} 检票口'},
 {k:'rail',z:'请 准备 好 您 的 {} 。',en:'Please have your {} ready.',V:[['身份证','ID card'],['行李','luggage'],['车票','ticket']],q:'你 要 准备 什么 ？',qe:'What do you get ready?',A:'{}'},
 {k:'rail',z:'因为 {} ， 列车 晚点 了 。',en:'The train is late because of {}.',V:[['下 大雪','heavy snow'],['刮 大风','strong wind'],['下 大雨','heavy rain']],q:'列车 为什么 晚点 ？',qe:'Why is the train late?',A:'{}'},
 {k:'metro',z:'下 一 站 是 {} ， 请 准备 下车 。',en:'The next stop is {}, please get ready to leave.',V:[['人民 广场',"People's Square"],['火车站','the train station'],['动物园','the zoo']],q:'下 一 站 是 哪里 ？',qe:'What is the next stop?',A:'{}'},
 {k:'metro',z:'下 一 站 可以 换乘 {} 线 。',en:'Change for line {} at the next stop.',V:[['二 号','2'],['五 号','5'],['八 号','8']],q:'可以 换 几 号 线 ？',qe:'Which line can you change to?',A:'{} 线'},
 {k:'metro',z:'请 从 {} 的 门 下车 。',en:'Please leave by the doors {}.',V:[['左边','on the left'],['右边','on the right'],['后面','at the back']],q:'从 哪里 下车 ？',qe:'Where do you get off?',A:'{}'},
 {k:'metro',z:'去 博物馆 的 乘客 ， 请 从 {} 口 出 站 。',en:'For the museum, please take exit {}.',V:[['一 号','1'],['三 号','3'],['四 号','4']],q:'你 去 博物馆 。 走 哪个 出口 ？',qe:'You are going to the museum. Which exit?',A:'{} 口'},
 {k:'metro',z:'今天 的 末班车 {} 开 。',en:'The last train today leaves at {}.',V:[['十 点','ten'],['十 点 半','half past ten'],['十一 点','eleven']],q:'最 后 一 班 车 几 点 开 ？',qe:'When does the last train leave?',A:'{}'},
 {k:'air',z:'飞往 昆明 的 航班 开始 登机 ， 请 到 {} 登机口 。',en:'The flight to Kunming is now boarding at gate {}.',V:[['三 号','3'],['十 三 号','13'],['三 十 号','30']],q:'你 飞 昆明 。 去 几 号 登机口 ？',qe:'You are flying to Kunming. Which gate?',A:'{} 登机口'},
 {k:'air',z:'飞往 {} 的 航班 取消 了 ， 对不起 。',en:'The flight to {} has been cancelled, we are sorry.',V:[['香港','Hong Kong'],['青岛','Qingdao'],['重庆','Chongqing']],q:'去 哪里 的 航班 取消 了 ？',qe:'Which flight is cancelled?',A:'{}'},
 {k:'air',z:'请 {} 马上 到 十 号 登机口 。',en:'{}, please go to gate 10 at once.',V:[['李 先生','Mr Li'],['王 女士','Ms Wang'],['张 先生','Mr Zhang']],q:'谁 要 去 十 号 登机口 ？',qe:'Who has to go to gate 10?',A:'{}'},
 {k:'air',z:'从 上海 来 的 旅客 ， 请 到 {} 转盘 取 行李 。',en:'Passengers from Shanghai, your luggage is on belt {}.',V:[['一 号','1'],['五 号','5'],['九 号','9']],q:'行李 在 哪里 ？',qe:'Where is the luggage?',A:'{} 转盘'},
 {k:'mall',z:'各 位 顾客 ， 商场 {} 关门 。',en:'Dear customers, we close at {}.',V:[['九 点','nine'],['九 点 半','half past nine'],['十 点','ten']],q:'商场 几 点 关门 ？',qe:'When does it close?',A:'{}'},
 {k:'mall',z:'谁 丢 了 {} ？ 请 到 服务台 。',en:'Has anyone lost {}? Please come to the service desk.',V:[['钱包','a wallet'],['手机','a phone'],['雨伞','an umbrella']],q:'他们 找到 了 什么 ？',qe:'What have they found?',A:'{}'},
 {k:'mall',z:'一 个 小孩 在 找 妈妈 ， 他 穿 {} 的 衣服 。',en:'A little boy is looking for his mother. He is wearing {}.',V:[['红色','red'],['黄色','yellow'],['蓝色','blue']],q:'小孩 穿 什么 颜色 ？',qe:'What colour is the child wearing?',A:'{}'},
 {k:'mall',z:'今天 {} 半 价 ， 欢迎 购买 。',en:'{} at half price today, come and buy.',V:[['水果','Fruit'],['牛奶','Milk'],['面包','Bread']],q:'今天 什么 便宜 ？',qe:'What is cheap today?',A:'{}'},
 {k:'mall',z:'电梯 坏 了 ， 请 走 {} 。',en:'The lift is broken, please use {}.',V:[['楼梯','the stairs'],['后门','the back door'],['扶梯','the escalator']],q:'你 走 哪里 ？',qe:'Which way do you go?',A:'{}'}];
const fill9=(s,v)=>s.replace('{}',v),radioText=(r,i)=>bare(fill9(r.z,r.V[i][0])),RADIO9=RADIO.flatMap(r=>r.V.map(v=>fill9(r.z,v[0])));
const RPLACE={rail:['火车站','train station','#c23127','🚄'],metro:['地铁站','metro station','#2467b0','🚇'],air:['机场','airport','#1c6f8a','✈️'],mall:['商场','shopping mall','#8f5a9a','🛍️']};
/* The hall: a loudspeaker, a board, people waiting, and what comes when you have understood. */
ARTS.radio=(c,W,H,{k='rail',t=0,on=0,go=0,line=''})=>{const [zh1,,col,pic]=RPLACE[k];let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#dfe9ee');g.addColorStop(1,'#b9cbd3');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;for(let i=0;i<9;i++){c.beginPath();c.moveTo(i*W/8,0);c.lineTo(i*W/8,H*.7);c.stroke()}
 c.fillStyle='#8797a0';c.fillRect(0,H*.7,W,H*.3);c.fillStyle='#a9b7be';c.fillRect(0,H*.7,W,H*.045);
 rr(c,W*.24,14,W*.46,H*.27,6,'#20262c');rr(c,W*.24,14,W*.46,H*.085,6,col);txt(c,bare(zh1),W*.47,14+H*.045,H*.062,'#fff');txt(c,line||'· · ·',W*.47,14+H*.18,Math.min(H*.095,W*.42/Math.max(3,line.length)),'#ffc94d');
 const sx=W*.115,sy=H*.17;rr(c,sx-20,sy-15,17,30,3,'#3a464e');c.fillStyle='#54636c';poly(c,[[sx-5,sy-9],[sx+17,sy-22],[sx+17,sy+22],[sx-5,sy+9]],'#54636c');if(on)for(let i=0;i<3;i++){c.strokeStyle=`rgba(200,40,31,${.85-((t*1.4+i/3)%1)*.85})`;c.lineWidth=3.5;c.beginPath();c.arc(sx+14,sy,8+((t*1.4+i/3)%1)*34,-.75,.75);c.stroke()}
 const e=go<.5?2*go*go:1-(2-2*go)**2/2;c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#000';if(k=='rail'||k=='metro'){const x=W*(1.75-e*1.25);rr(c,x-W*.52,H*.4,W*1.25,H*.3,14,'#f5f8f8');c.fillStyle=col;c.fillRect(x-W*.52,H*.61,W*1.25,7);for(let i=0;i<7;i++)rr(c,x-W*.47+i*W*.175,H*.45,W*.11,H*.1,4,'#7fb9c8')}else{c.font=`${H*.3}px sans-serif`;c.fillText(pic,W*(1.2-e*.42),H*.68)}
 const L=['x1','x2','cash'].map(n=>LOOKS[n]);for(const [i,l] of L.entries())bust(c,W*(.2+i*.33)+Math.sin(t*1.3+i*2)*2-e*W*.1*(i-1),H*.8,H/340,l);bust(c,W*(.36+e*.16),H*.84-Math.abs(Math.sin(e*12))*6,H/205,myLook())};
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-air]');if(b)speak(b.dataset.air)});
const airBtns=z=>`<div class="air9"><button class="btn" data-air="${z}">${I.spk}<span>Listen</span></button>${dial()}</div>${helpRow(z)}`;
ARCADE.radio={zh:'车站 广播',en:'Station announcements',pic:'📢',async play(){await meetHelp();const D=G.air=G.air||{},ks=shuffle(Object.keys(RPLACE)),L=ks.flatMap(k=>shuffle(RADIO.filter(r=>r.k==k)).sort((a,b)=>(D[bare(a.q)]||0)-(D[bare(b.q)]||0)).slice(0,2));let n=0;const S={k:'rail',t:0,on:0,go:0,line:''},stop=live9(dt=>{S.t+=dt;S.on=aud&&!aud.paused&&!aud.ended?1:0;if(S.run)S.go=Math.min(1,S.go+dt*.8);art('radio',null,S)});
 try{for(const [i,r] of L.entries()){const v=rnd(3),z=radioText(r,v);Object.assign(S,{k:r.k,go:0,run:0,line:''});artH=0;speak(z);ANS=v;const x=await ask(hudline(qz(...RPLACE[r.k]),`${i+1}/${L.length}`)+airBtns(z)+`<div class="line sm">${qz(r.q,r.qe)}</div>`,shuffle([0,1,2]).map(j=>[zt(bare(fill9(r.A,r.V[j][0]))),j,'tile']),{cls:'opts zhs mid one9 air3'}),ok=x==v;
   S.line=bare(r.V[v][0]);for(const w of new Set(fill9(r.z,r.V[v][0]).split(' ')))if(DICT[w]&&HAN.test(w)&&(G.sk[w]||w==r.V[v][0]))ok?usedP(w):w==r.V[v][0]&&missP(w);if(ok){n++;D[bare(r.q)]=(D[bare(r.q)]||0)+1;S.run=1}else speak(z);
   const txt9=`<div class="tl9">${lineEn(fill9(r.z,r.V[v][0]),fill9(r.en,r.V[v][1]))}</div>`,res=mark(ok,'',airBtns(z)+txt9,1);await res;if(ok)await tell(airBtns(z)+txt9,'Next')}}finally{stop();aud?.pause()}
 return {n,of:L.length}}};
Object.assign(HOSTS.travel,{air:'radio'});Object.assign(HOSTS.career,{metro:'radio'});Object.assign(HOSTS.parent,{mall:'radio'});

/* ---------- word search ----------
   Words hide in a grid, to the right, downwards and later aslant. The clue is the reading, now and then the meaning. Draw over a word or tap its characters. */
function hide9(W,n,slant){const pool=[...new Set([...Object.keys(G.sk).filter(w=>DICT[w]&&HAN.test(w)&&w.length<5).join(''),...W.join('')])].filter(c=>HAN.test(c)),dirs=[[1,0],[0,1],...(slant?[[1,1]]:[])];
 for(let go=0;go<60;go++){const T=Array(n*n).fill(''),at={};let ok=true;for(const w of [...W].sort((a,b)=>b.length-a.length)){let put=false;for(let k=0;k<80&&!put;k++){const [dx,dy]=any(dirs),l=w.length,x=rnd(n-dx*(l-1)),y=rnd(n-dy*(l-1)),I9=[...w].map((_,i)=>x+dx*i+(y+dy*i)*n);if(I9.every((p,i)=>!T[p]||T[p]==w[i])&&I9.some(p=>!T[p])){I9.forEach((p,i)=>T[p]=w[i]);at[w]=I9;put=true}}if(!put){ok=false;break}}
  if(!ok)continue;for(let i=0;i<T.length;i++)if(!T[i])T[i]=any(pool);
  /* Each word is there once only. */
  let twice=false;for(const w of W){let m=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(const [dx,dy] of [[1,0],[0,1],[1,1]])if(x+dx*(w.length-1)<n&&y+dy*(w.length-1)<n&&[...w].every((c,i)=>T[x+dx*i+(y+dy*i)*n]==c))m++;if(m>1)twice=true}if(!twice)return {T,at}}
 return null}
let drag9=null;{const cell=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.srch9 .c9');return b?+b.dataset.i:-1},show=()=>{for(const b of document.querySelectorAll('.srch9 .c9'))b.classList.toggle('on',!!drag9&&drag9.P.includes(+b.dataset.i))};
 $('body').addEventListener('pointerdown',e=>{const i=cell(e);if(i<0||!askRes)return;const n=Math.round(Math.sqrt(document.querySelectorAll('.srch9 .c9').length));drag9={a:i,n,P:[i]}});
 $('body').addEventListener('pointermove',e=>{if(!drag9)return;const i=cell(e);if(i<0)return;const {a,n}=drag9,dx=i%n-a%n,dy=(i/n|0)-(a/n|0),l=Math.max(Math.abs(dx),Math.abs(dy));if(l&&dx&&dy&&Math.abs(dx)!=Math.abs(dy))return;drag9.P=Array.from({length:l+1},(_,k)=>a+(l?dx/l:0)*k+(l?dy/l:0)*k*n);show()});
 for(const k of ['pointerup','pointercancel'])$('body').addEventListener(k,()=>{const d=drag9;drag9=null;if(d&&d.P.length>1&&k=='pointerup'&&askRes){drag9={done:d.P};answer('pick',d.a)}})}
ARCADE.search={zh:'找 词',en:'Word search',pic:'🔍',async play(){const lv=G.best?.search?.n||0,n=lv>1?7:6,same=(a,b)=>DICT[a][0].toLowerCase()==DICT[b][0].toLowerCase()||a.includes(b)||b.includes(a)||sense1(a)==sense1(b),fits=w=>w.length>1&&w.length<4&&/^[\u4e00-\u9fff]+$/.test(w)&&DICT[w]?.[0]&&sense1(w).length<24,W=[],add=L=>{for(const w of L)if(W.length<6&&fits(w)&&!W.some(x=>same(x,w)))W.push(w)};
 add(gameWords(40,w=>fits(w)&&readable(w)).filter(readable));add(shuffle(Object.keys(G.sk).filter(w=>DICT[w]&&readable(w))));const known=W.length;add(gameWords(40,fits));if(known<6)for(const w of W.slice(known)){ANS=null;await tell(card(w));teach(w)}
 let H9=null;while(!(H9=hide9(W,n,lv>1)))W.pop();const en=new Set(shuffle(W).slice(0,Math.round(W.length*.2))),hue=['#ffd3cf','#cfe3ff','#cdeecb','#ffe6ad','#e6d5f7','#c9efec'],found=[],hint=new Set();let path=[],bad=null;$('scene').classList.add('noart');
 try{while(found.length<W.length){const left=W.filter(w=>!found.includes(w)),aim=H9.at[left[0]];ANS=aim[path.length&&path.every((p,i)=>p==aim[i])?path.length:0];drag9=null;
   const col=i=>{const w=found.find(w=>H9.at[w].includes(i));return w?`style="background:${hue[W.indexOf(w)]}"`:''};
   const p=ask('<p class="mute how9">Find each word in the grid and draw a line over it. Tap its clue to see where it starts.</p>',[...H9.T.map((c,i)=>[c,i,'tile']),...W.map((w,j)=>[found.includes(w)?`<b lang="zh-CN">${esc(w)}</b>`:en.has(w)?esc(sense1(w)):`<span class="py">${pyHTML(DICT[w][0])}</span>`,'h'+j,'tile'])],{cls:'srch9 n'+n,cold:1});
   const B=[...document.querySelectorAll('#body .tile')];for(const [i,b] of B.entries()){if(i<n*n){b.classList.add('c9');b.lang='zh-CN';const w=found.find(w=>H9.at[w].includes(i));if(w)b.style.background=hue[W.indexOf(w)];b.classList.toggle('on',path.includes(i));if(bad?.includes(i))b.classList.add('no');if([...hint].some(w=>!found.includes(w)&&H9.at[w][0]==i))b.classList.add('hint9')}else{b.classList.add('k9');const w=W[i-n*n];if(found.includes(w)){b.style.background=hue[W.indexOf(w)];b.classList.add('full')}}}
   handIn(()=>{const l=rnd(n-2),k=rnd(n);return [0,1,2].map(i=>mid8(B[k*n+l+i]))},1);bad=null;let x=await p;if(drag9?.done){path=drag9.done;drag9=null}else if(typeof x=='string'){const w=W[+x.slice(1)];if(!found.includes(w))hint.add(w);path=[];continue}
   else{const l=path.length,step=l>1?path[1]-path[0]:0,d=l?x-path[l-1]:0,near=l&&[1,n,n+1].includes(Math.abs(d))&&Math.abs(x%n-path[l-1]%n)<2;path=near&&(!step||d==step)&&!path.includes(x)?[...path,x]:[x]}
   const s=path.map(i=>H9.T[i]).join(''),r=[...s].reverse().join(''),w=left.find(w=>w==s||w==r);if(w){found.push(w);path=[];hint.has(w)?missP(w):usedP(w);speak(w)}else if(path.length>=Math.max(...left.map(w=>w.length))){bad=path;path=[]}}
  await wait(700)}finally{$('scene').classList.remove('noart');drag9=null}
 return {n:W.filter(w=>!hint.has(w)).length,of:W.length,html:wordList(W).replace(/class="z new"/g,'class="z"')}}};
Object.assign(HOSTS.teen,{film:'search'});Object.assign(HOSTS.job,{park:'search'});Object.assign(HOSTS.retired,{news:'search'});
Object.assign(HOSTS.teen,{ktv:'tones'});Object.assign(HOSTS.student,{lecture:'tones',post:'redgreen'});Object.assign(HOSTS.travel,{signs:'redgreen'});Object.assign(HOSTS.married,{home:'tones'});
