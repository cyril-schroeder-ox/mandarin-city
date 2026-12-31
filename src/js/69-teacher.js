/* ---------- the teacher's day ----------
   homework: find the wrong word in a pupil's sentence, or leave it if it is right, then see it put right and why.
   lesson: pupils ask what a word means, and it is explained in Chinese; the class wants to be told things clearly. */
Object.assign(LOOKS,{xz9:{hair:'#5b5552',top:'#5f7f6a',leg:'#3c4650',skin:'#f0c39c',bun:1},le9:{s:.86,hair:'#1d1a1c',top:'#e8883a',leg:'#3f5d7d',skin:'#f0c39c'},jing9:{s:.86,hair:'#241b18',top:'#f2c94c',leg:'#5a6b86',skin:'#f3cba8',bun:1},xiaolong9:{s:.86,hair:'#2a211d',top:'#4a86c5',leg:'#4a4238',skin:'#dba87c'},lebig9:{hair:'#1d1a1c',top:'#e8883a',leg:'#3f5d7d',skin:'#f0c39c'}});
Object.assign(WHO,{xz9:'校长',le9:'王乐',jing9:'陈静',xiaolong9:'马小龙',lebig9:'王乐'});
/* [sentence, the wrong word's place (-1: nothing is wrong), what belongs there, why] */
const HOMEW9=[
 ['我 家 有 三 个 狗 。',4,'只','Animals like dogs and cats are counted with 只.',"My family has three dogs."],
 ['妈妈 买 了 两 个 书 。',4,'本','Books are counted with 本.',"Mum bought two books."],
 ['桌子 上 有 一 条 纸 。',4,'张','Flat things are counted with 张.',"There is a sheet of paper on the table."],
 ['我 有 二 个 妹妹 。',2,'两','Before a measure word, two is 两.',"I have two little sisters."],
 ['他 跑 的 很 快 。',2,'得','How something is done follows 得.',"He runs very fast."],
 ['这 是 我 得 书包 。',3,'的','What belongs to somebody takes 的.',"This is my school bag."],
 ['妹妹 高兴 的 唱歌 。',2,'地','Before what one does it is 地.',"My little sister sings happily."],
 ['我 昨天 不 去 学校 。',2,'没','For what did not happen, use 没.',"I did not go to school yesterday."],
 ['弟弟 不 有 自行车 。',1,'没','有 is always negated with 没.',"My little brother does not have a bicycle."],
 ['我 是 很 高兴 。',1,'','An adjective needs no 是, 很 is enough.',"I am very happy."],
 ['我 比 哥哥 很 高 。',3,'','With 比 there is no 很.',"I am taller than my big brother."],
 ['我 见面 我 的 朋友 。',1,'见','见面 cannot take an object, 见 can.',"I met my friend."],
 ['我 被 杯子 打破 了 。',1,'把','I did it to the cup, so it is 把.',"I broke the cup."],
 ['鱼 把 猫 吃 了 。',1,'被','The fish was eaten, so it is 被.',"The fish was eaten by the cat."],
 ['我 一点儿 累 。',1,'有点儿','Before an adjective it is 有点儿.',"I am a little tired."],
 ['你 想 喝 茶 或者 咖啡 ？',4,'还是','In a question, or is 还是.',"Would you like tea or coffee?"],
 ['我 在 学 游泳 ， 我 能 游泳 了 。',6,'会','For something one has learnt, use 会.',"I am learning to swim, I can swim now."],
 ['虽然 下雨 ， 所以 我们 去 公园 。',3,'但是','虽然 goes with 但是.',"Although it is raining, we are going to the park."],
 ['因为 我 病 了 ， 但是 没 来 。',5,'所以','因为 goes with 所以.',"I did not come because I was ill."],
 ['爷爷 每天 早上 去 公园 。',-1,'','',"Grandpa goes to the park every morning."],['我 把 作业 写 完 了 。',-1,'','',"I have finished my homework."],['姐姐 比 我 大 两 岁 。',-1,'','',"My big sister is two years older than me."],['这 只 猫 又 小 又 可爱 。',-1,'','',"This cat is small and cute."],['我们 一边 走 一边 唱歌 。',-1,'','',"We sing while we walk."],['他 说 得 很 清楚 。',-1,'','',"He speaks very clearly."]];
const righted=h=>h[1]<0?h[0]:h[0].split(' ').map((w,i)=>i==h[1]?h[2]:w).filter(Boolean).join(' ');
/* A word, the explanation, two that belong to other words. */
const EXPL9=[['安静','没有 声音','without any sound'],['邻居','住 在 你 家 旁边 的 人','a person who lives next door'],['聪明','学 得 快 ， 想 得 快','quick to learn and to think'],['迟到','来 得 太 晚 了','to come too late'],['后悔','做 了 以后 ， 觉得 不 应该 做','to feel afterwards one should not have done it'],['骄傲','觉得 自己 比 别人 好','to think oneself better than others'],['热闹','人 很 多 ， 声音 很 大','many people and a lot of noise'],['礼物','送 给 别人 的 东西','something given to somebody'],['勇敢','害怕 ， 可是 还是 去 做','to be afraid and still do it'],['秘密','不能 告诉 别人 的 事','something one may not tell others'],['耐心','可以 等 很 久 ， 不 生气','to be able to wait for long without getting angry'],['习惯','每天 都 这样 做 的 事','something one does every day'],['旅行','离开 家 ， 去 别的 地方 玩','to leave home and see other places'],['危险','可能 会 受伤','one might get hurt'],['故乡','你 出生 、 长大 的 地方','the place where you were born and grew up'],['节约','不 乱 花 钱 ， 不 浪费 东西','not to waste money or things']];
/* What happens in class: [what is seen, English, right words, English, two wrong ones] */
const KLAS9=[['大家 都 在 说话 。','Everybody is talking.','请 安静 ， 听 我 说 。','Quiet please, listen to me.',['请 说话 ， 我 安静 。','请 安静 ， 别 听 我 说 。']],['孩子们 要 看 第十二 页 。','The children should look at page twelve.','请 把 书 打开 ， 看 第十二 页 。','Please open your books at page twelve.',['请 把 书 关上 ， 看 第十二 页 。','请 把 书 打开 ， 看 第二十 页 。']],['一个 孩子 不 懂 。','One child does not understand.','没关系 ， 我 再 说 一 遍 。','Never mind, I will say it again.',['没关系 ， 你 再 说 一 遍 。','没关系 ， 我 不 说 了 。']],['有人 答 对 了 ！','Somebody got it right!','答 对 了 ， 真 棒 ！','That is right, well done!',['答 错 了 ， 真 棒 ！','答 对 了 ， 真 糟糕 ！']],['两 个 孩子 在 抢 一 支 笔 。','Two children are fighting over a pen.','一个 一个 来 ， 别 抢 。','One after the other, no grabbing.',['一起 来 ， 快 抢 。','一个 一个 来 ， 快 抢 。']],['下课 了 ， 黑板 还 没 擦 。','The lesson is over and the board has not been wiped.','谁 来 帮 我 把 黑板 擦 干净 ？','Who will help me wipe the board clean?',['谁 来 帮 我 把 黑板 搬 回家 ？','谁 来 帮 我 把 桌子 擦 干净 ？']],['有人 从 外面 跑 进来 。','Somebody runs in from outside.','别 跑 ， 慢慢 走 进来 。','Do not run, walk in slowly.',['别 走 ， 快快 跑 进来 。','别 跑 ， 慢慢 走 出去 。']],['明天 有 考试 。','There is a test tomorrow.','今天 早点儿 睡 ， 别 紧张 。','Go to bed early today, and do not be nervous.',['今天 晚点儿 睡 ， 别 紧张 。','今天 早点儿 睡 ， 别 起床 。']]];
const PUP9=[['le9','B'],['jing9','A'],['xiaolong9','B']],wasQ9=w=>`老师 ， “ ${w} ” 是 什么 意思 ？`,TY9='哦 ， 我 懂 了 ！';
for(const [w,x] of EXPL9){SAID9.push([wasQ9(w)],['B',wasQ9(w)],[x])}for(const k of KLAS9)SAID9.push([k[0]],[k[2]]);for(const h of HOMEW9)SAID9.push([righted(h)]);SAID9.push([TY9],['B',TY9]);
/* Takes what came up least, so nothing repeats before the rest was seen. */
const least9=(S,name,L,n)=>{const D=S[name]=S[name]||{},r=L.map((x,i)=>[(D[i]||0)*10+Math.random()*5,i]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);for(const i of r)D[i]=(D[i]||0)+1;return r.map(i=>L[i])};
const clsUp=(S,ok)=>{S.cls=clamp((S.cls??50)+(ok?2:-1),0,100)};
PART9.homework=async(S,n='4')=>{const B=$('scene');let good=0,i=0;B.classList.add('noart');try{for(const h of least9(S,'hw',HOMEW9,+n)){const W=h[0].split(' '),[who]=any(PUP9),head=hudline(qz('作业','homework'),`${++i}/${n}`)+`<h3 class="sq9">Tap the wrong word</h3>`;ANS=h[1];const line=m=>`<div class="doc9 hw9"><small>${qz(WHO[who])}</small><p>${m}</p></div>`,right=righted(h);
 const a=await ask(head+`<div class="doc9 hw9"><small>${qz(WHO[who])}</small></div>`,[...W.map((w,j)=>[`<span lang="zh-CN">${w}</span>`,j,/[\u4e00-\u9fff]/.test(w)?'hww':'hww pn']),[qz('没有 错','nothing is wrong'),-1,'tile hwk']],{cls:'hwr',menu:1}),ok=a===h[1];if(ok){good++;usedP(right)}clsUp(S,ok);
 const fix=`${hudline(qz('作业','homework'),`${i}/${n}`)}${line(W.map((w,j)=>j==h[1]?`<s>${w}</s>${h[2]?`<ins>${h[2]}</ins>`:''}`:whole8(w)).join(''))}<div class="line sm">${qz(right,h[4])}</div>${h[3]?`<p class="why9">${h[3]}</p>`:''}`;if(ok&&h[1]>=0){await mark(true,'','',1);await tell(fix,'Next')}else await mark(ok,right.replace(/ /g,''),fix)}}finally{B.classList.remove('noart')}save();return good/ +n};
PART9.lesson=async(S,n='3')=>{const J=JOBS9.teach;let good=0,i=0;const kids=shuffle(PUP9),K=least9(S,'kl',KLAS9,Math.floor(+n/2)).map(k=>['k',k]),X=least9(S,'ex',EXPL9,+n-K.length).map(x=>['x',x]);for(const [t,x] of shuffle([...K,...X])){const head=hudline(qz('上课','in class'),`${++i}/${n}`),[who,v]=kids[i%kids.length];artH=0;art('room',t=='x'?who:null,{w:J.w,f:J.f,e:['🍎','✏️']});let top,O;
 if(t=='x'){speak(wasQ9(x[0]).replace(/ /g,''),v=='A'?'':'B');top=`${head}<div class="say tr9"><small>${qz(WHO[who])}</small><p>${qz(wasQ9(x[0]))}</p><span class="nb9">${allBtn([[wasQ9(x[0]),v]])}</span></div>`;O=[[x[1],x[2]],...shuffle(EXPL9.filter(y=>y!=x)).slice(0,2).map(y=>[y[1],y[2]])]}
 else{top=`${head}<div class="say told9"><p>${qz(x[0])}</p>${enBtn(x[1])}</div>`;O=[[x[2],x[3]],...x[4].map(z=>[z,''])]}
 ANS=0;const a=await ask(top,shuffle([0,1,2]).map(j=>[zt(plain(O[j][0])),j,'tile']),{cls:'opts zhs mid one9'}),ok=a===0;if(ok){good++;if(t=='x')usedP(x[0]);else usedP(x[2])}else if(t=='x')missP(x[0]);clsUp(S,ok);await mark(ok,O[0][0].replace(/ /g,''),`${top}<div class="line sm">${qz(O[0][0])}</div><p class="hint">${enBtn(O[0][1])}</p>`)}save();return good/ +n};
DAY9.teach=async S=>{await PART9.homework(S,'3');await PART9.lesson(S,'3')};
ARCADE.teacher={zh:'当 老师',en:'Being a teacher',pic:'🍎',ready:()=>ORDER.indexOf(G.stage)>2,async play(){const S=G.car?.k=='teach'?G.car:G.tea9=G.tea9||{k:'teach',cls:50};const a=await PART9.homework(S,'4'),b=await PART9.lesson(S,'3');return {n:Math.round(a*4+b*3),of:7}}};
for(const [s,p] of Object.entries({student:'class',career:'school',married:'school',parent:'school',grandparent:'school'}))if(STAGES[s].place[p])HOSTS[s][p]='teacher';
