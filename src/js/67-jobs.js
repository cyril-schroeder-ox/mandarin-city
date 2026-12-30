/* ---------- careers ----------
   As a teenager one spends a day with each of six professions (taster_…), at university one picks a direction, and in the career stage a job that is told in episodes, one a day at most.
   PEDIA.jobs holds them: lines that are said, papers, questions with one right answer, free choices that change things, and special parts (= name).
   G.car {k: job, n: episodes done, d: day of the last one, f: what was decided, ...the numbers of that job}; G.cars keeps the jobs left behind. */
Object.assign(LOOKS,{gao9:{hair:'#b9b5b0',top:'#f7fbfc',leg:'#4b5c68',skin:'#e8b88f'},lan9:{hair:'#2b1d18',top:'#bfe0e6',leg:'#bfe0e6',skin:'#f3cba8',bun:1,cap:'#f7fbfc'},snow9:{s:.86,hair:'#241b18',top:'#e7a6bd',leg:'#4b5c78',skin:'#f3cba8'},shan9:{hair:'#1d1a1c',top:'#f7fbfc',leg:'#33363f',skin:'#dba87c'}});
Object.assign(WHO,{gao9:'高 医生',lan9:'小兰',snow9:'小雪',shan9:'杨 小山'});
const JOBS9={doc:{pic:'🩺',z:'医生',e:'doctor',at:['hosp','clinic'],w:'#e6f0f1',f:'#8fb0b8',wants:'认真 听 ， 耐心 问',we:'listen carefully, ask patiently',num:['trust','信任','trust'],neu:()=>({trust:50,lan:0,snow:0,shan:0})},
 teach:{pic:'🍎',z:'老师',e:'teacher',at:['school'],w:'#e9efdc',f:'#a98a63',wants:'喜欢 孩子 ， 不怕 吵',we:'like children, not afraid of noise',num:['cls','班级','the class'],neu:()=>({cls:50})},
 cafe:{pic:'☕',z:'咖啡馆 老板',e:'café owner',at:[],w:'#f3dcb0',f:'#b98552',wants:'会 做 咖啡 ， 也 会 算账',we:'make coffee and do the accounts'},
 news:{pic:'📰',z:'记者',e:'journalist',at:[],w:'#dfe4ea',f:'#6d7687',wants:'爱 问 问题 ， 爱 写',we:'love asking questions and writing'},
 arch:{pic:'📐',z:'建筑师',e:'architect',at:['office'],w:'#e4e6dc',f:'#8a7350',wants:'会 画画 ， 数学 好',we:'draw well, good at maths'},
 office:{pic:'📎',z:'公司 职员',e:'office worker',at:['office'],w:'#dbe3ea',f:'#5b6f86',wants:'会 安排 ， 会 合作',we:'organise well, work with others'}};
const EPS9=PEDIA.jobs,EPK=Object.fromEntries(EPS9.map(e=>[e.k,e])),epsOf=k=>EPS9.filter(e=>e.k.replace(/\d+$/,'')==k),jobOf=k=>k.replace(/^[a-z]+_/,'').replace(/\d+$/,'');
const MAN9=new Set('nan9 sun9 he9 jin9 bba9 yye9 ke9 lv9 bai9 zhang9 zhao9 wu9 ming9 zhou9 cha9 qian9 gao9 shan9 le9 lebig9 xiaolong9 fix pal son papa cook friend mate prof'.split(' ')),v9=w=>MAN9.has(w)?'B':'A';
for(const F of EPS9)for(const l of F.L){const p=(z,w)=>{for(const s of cut9(z))SAID9.push(v9(w)=='A'?[s]:['B',s])};if(l.k=='say'||l.k=='>')p(l.z,l.who||'');if(l.k=='!')for(const o of l.O)if(o.re)p(o.re,l.who)}
const lines9=(z,w='')=>cut9(z).map(s=>[s,v9(w)]);
/* "trust+5 like_doc+2 alone" */
function epFx(S,fx){for(const x of fx.split(' ').filter(Boolean)){const t=x.split(':');if(t[1]){S[t[0]]=t[1];continue}const m=/^(\w+)([+-]\d+)$/.exec(x);if(m)S[m[1]]=/^(trust|cls|ruf|tm)$/.test(m[1])?clamp((S[m[1]]||0)+ +m[2],0,100):(S[m[1]]||0)+ +m[2];else S.f[x]=1}}
const epIf=(S,c)=>{const q=/^(!?)(\w+)=(\w+)$/.exec(c);if(q)return (S[q[2]]==q[3])!=!!q[1];const m=/^(\w+)([<>])(\d+)$/.exec(c);return m?(m[2]=='>'?(S[m[1]]||0)>+m[3]:(S[m[1]]||0)<+m[3]):c[0]=='!'?!S.f[c.slice(1)]:!!S.f[c]};
const PART9={};   // the special parts, each (state, words after its name) => share of right answers or nothing
const jsay=(who,z,e)=>who=='*'?`<div class="say told9"><p>${qz(z)}</p><span class="nb9">${allBtn(lines9(z))}${enBtn(e)}</span></div>`:`<div class="say tr9"><small>${qz(WHO[who]||'')}</small><p>${qz(z)}</p><span class="nb9">${allBtn(lines9(z,who))}${enBtn(e)}</span></div>`;
const jdoc=L=>`<article class="lt9 job9d"><section>${L.map(l=>`<p>${qz(l.z)}</p>`).join('')}<span class="nb9">${allBtn(L.flatMap(l=>lines9(l.z)))}${enBtn(L.map(l=>l.e).join(' '))}</span></section></article>`;
/* Plays an episode with the state S and gives back the share of right answers. */
async function playEp(F,S){const J=JOBS9[jobOf(F.k)],B=$('scene');let good=0,of=0,doc=null,said=[],who='',pic=[F.pic];const show=w=>{B.classList.remove('noart');artH=0;J.art&&pic[0]=='☕'&&S.karte?J.art(S,w&&w!='*'?w:null):art('room',w&&w!='*'?w:null,{w:J.w,f:J.f,e:pic})},next=h=>{ANS=null;return tell(h,'Next')};
 const flush=async()=>{while(said.length){const L=[said.shift()];while(said.length&&[...L,said[0]].reduce((n,l)=>n+bare(l.z).length,0)<34)L.push(said.shift());await next(L.map(l=>jsay(l.who,l.z,l.e)).join(''))}};
 const paper=async()=>{B.classList.add('noart');await next(hudline(qz(F.zh),F.pic)+jdoc(doc));B.classList.remove('noart')};
 try{for(let i=0;i<F.L.length;i++){const l=F.L[i];if(l.k=='('){await flush();if(!epIf(S,l.c)){let n=1;while(n){const k=F.L[++i].k;n+=k=='('?1:k==')'?-1:0}}continue}if(l.k==')')continue;
  if(l.k=='say'){doc=null;if(l.who!='*'&&l.who!=who){await flush();who=l.who;show(who)}said.push(l);continue}
  await flush();if(l.k=='bild'){doc=null;pic=l.e;who=l.who;show(who);continue}
  if(l.k=='>'){doc=[l];while(F.L[i+1]?.k=='>')doc.push(F.L[++i]);await paper();show(who);continue}
  if(l.k=='?'){of++;ANS=0;const top=`<div class="say ask9"><p>${qz(l.z)}</p>${enBtn(l.e)}</div>`,more=doc?`<div class="lb9"><button class="en" data-lt>Text</button></div><div id="lt9" hidden>${jdoc(doc)}</div>`:'';if(doc)B.classList.add('noart');const head=doc?hudline(qz(F.zh),F.pic):'',a=await ask(head+top+more,shuffle([0,1,2]).map(j=>[zt(plain(l.A[j][0])),j,'tile']),{cls:'opts zhs mid one9'}),ok=a===0;if(ok){good++;for(const w of new Set(l.A[0][0].split(' ')))if(DICT[w]&&G.sk[w])usedP(w)}await mark(ok,'',`${head}${top}<div class="line sm">${qz(l.A[0][0])}</div><p class="hint">${enBtn(l.A[0][1])}</p>`);B.classList.remove('noart');save();continue}
  if(l.k=='!'){ANS=l.O[0];const o=await ask(`<div class="say ask9"><p>${qz(l.z)}</p>${enBtn(l.e)}</div>`,l.O.map(o=>[zt(plain(o.z)),o,'tile']),{cls:'opts zhs mid one9',idk:0});epFx(S,o.fx);await wait(250);if(o.re)await next(jsay(who,o.re,o.ren));continue}
  if(l.k=='='){const [n,...a]=l.w.split(' '),r=await PART9[n](S,...a);if(typeof r=='number'){good+=r*3;of+=3}show(who)}
 }await flush()}finally{hush();B.classList.remove('noart')}return of?good/of:1}
const freshJob=k=>({k,n:0,d:0,f:{},...(JOBS9[k].neu?.()||{})}),jstars=s=>s>=.9?3:s>=.6?2:1,jnum=S=>{const m=JOBS9[S.k].num;return m?`<div class="pbs9 one">${petBar(m[1],m[2],S[m[0]])}</div>`:''};
const jhead=(F,sub='')=>`<div class="reveal"><span class="pic">${F.pic}</span>${sub?`<small>${sub}</small>`:''}<b>${qz(F.zh)}</b>${enBtn(F.en)}</div>`;

/* ---------- when something about work is due ---------- */
const CARST=['career','married','parent'],canBe=()=>Object.keys(JOBS9).filter(k=>!JOBS9[k].hide&&epsOf(k).length);
const tasted=()=>Object.keys(G.tst||{}).length,tasteNext=()=>Object.keys(JOBS9).find(k=>!G.tst?.[k]&&EPK['taster_'+k]);
function jobDue9(){const st=G.stage,d=G.d-G.since;if(window.noSuggest||d<1)return null;
 if(st=='teen'){const k=tasteNext();return k&&(!G.tsd||G.d-G.tsd>1)?{ev:'taste',who:'teacher',zh:'今天 你 可以 看看 一个 新 的 工作 。 回家 准备 一下 吧 。',en:'Today you can have a look at a new profession. Go home and get ready.'}:null}
 if(st=='student'||st=='travel')return G.major||st=='travel'?null:{ev:'major',who:'papa',zh:'大学 的 专业 你 想 好 了 吗 ？ 回来 我们 谈谈 。',en:'Have you decided what to study? Come back and let us talk.'};
 const hs=houseDue();if(hs)return hs;
 if(CARST.includes(st)){if(!G.car)return {ev:'choose',who:st=='career'?'mama':'love',zh:'你 想 做 什么 工作 ？ 回家 我们 谈谈 。',en:'What work do you want to do? Come home and let us talk.'};const L=epsOf(G.car.k);return G.car.n<L.length&&G.d>G.car.d?{ev:'work',at:JOBS9[G.car.k].at.find(p=>STAGES[st].place[p]),who:G.car.k=='doc'?'lan9':'coll',zh:'今天 有 工作 等 你 。',en:'There is work waiting for you today.'}:null}
 if(st=='retired'&&G.car&&!G.car.f.mem&&EPK['mem_'+G.car.k])return {ev:'mem',who:'pal',zh:'有 老朋友 来 看 你 ， 快 回家 ！',en:'Old friends have come to see you, hurry home!'};return null}
const jobReq9=e=>({k:'work9',ev:e.ev,at:e.at||HOMEP(),who:e.who,zh:e.zh,en:e.en});
for(const s of ['teen','student',...CARST,'retired']){const old=STAGES[s].next,go=STAGES[s].enter;STAGES[s].next=()=>{const first=!G.todo,r=old();if(first||/^(exam|mile|eat|pet)$/.test(r.k)||r.k=='sleep'&&G.energy<14)return r;const e=jobDue9()||eatDue();return e?jobReq9(e):r};
 STAGES[s].enter=k=>G.req?.k=='work9'&&G.req.at==k?jobGo(G.req.ev):go(k)}
async function jobGo(ev){const r=await({taste:tasteDay,major:chooseMajor,choose:chooseJob,work:workDay,mem:oldDays,house:houseDay,eat:eatDay}[ev])();if(r){need('mood',10);spend(ev=='work'||ev=='taste'?15:6);done('work9')}else done('work9');return r}
/* A day with a profession. In the story it is remembered what one thought of it. */
async function epScene(F,S,sub){let s=null;await scene('job',async()=>{const J=JOBS9[jobOf(F.k)];artH=0;art('room',null,{w:J.w,f:J.f,e:[F.pic]});ANS=null;await tell(jhead(F,sub),'Start');s=await playEp(F,S);artH=0;art('room',null,{w:J.w,f:J.f,e:[F.pic]});const E=G.eps=G.eps||{},b=E[F.k]=E[F.k]||{n:0,s:0};b.n++;b.s=Math.max(b.s,jstars(s));save();await tell(`<div class="reveal"><b>${starRow(jstars(s))}</b><p>${qz(F.zh)}</p></div>${S.k?jnum(S):''}`)});return s}
async function tasteDay(k=tasteNext(),again){if(!k)return true;const S={f:{}},s=await epScene(EPK['taster_'+k],S);if(!again){G.tsd=G.d;if(s!=null){G.tst={...G.tst,[k]:G.d};G.like={...G.like,[k]:S['like_'+k]||0}}save()}return s!=null}
const jobTile=(k,on)=>`<span class="jt9"><i>${JOBS9[k].pic}</i><b lang="zh-CN">${plain(JOBS9[k].z)}</b>${on?'<em>✓</em>':''}${G.like?.[k]>0?`<s>${'♥'.repeat(G.like[k])}</s>`:''}</span>`;
const byLike=L=>L.map((k,i)=>[(G.major==k?-9:0)-(G.like?.[k]||0)+i/10,k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
/* Looks at one before deciding: what it takes. */
async function pickJob(L,q,on,yes){for(;;){ANS=L[0];artH=0;art('room',null,{e:['🎓','💼']});$('scene').classList.add('noart');const k=await ask(`${hudline(qz('工作'),'')}<h3 class="sq9 big9">${qz(...q)}</h3>`,L.map(k=>[jobTile(k,k==on),k,'tile']),{cls:'pics jobs9',menu:1}),J=JOBS9[k];$('scene').classList.remove('noart');artH=0;art('room',null,{w:J.w,f:J.f,e:[J.pic]});ANS=true;if(await ask(`<div class="reveal"><b>${qz(J.z)}</b></div><div class="say"><p>${qz(J.wants)}</p>${enBtn(J.we)}</div>`,[[qz(...yes),true],[qz('再 看看 别的','look at the others'),false]],{menu:1}))return k}}
const chooseMajor=async()=>{let k=null;await scene('job',async()=>{try{k=await pickJob(byLike(Object.keys(JOBS9).filter(k=>!JOBS9[k].hide)),['你 想 学 什么 ？','What would you like to study?'],G.major,['就 学 这个','I will study this']);G.major=k;save();artH=0;art('room',null,{w:JOBS9[k].w,f:JOBS9[k].f,e:[JOBS9[k].pic,'🎓']});ANS=null;await tell(`<div class="reveal"><b>${qz('决定 了 ！','decided')}</b></div><div class="say"><p>${qz('以后 想 换 也 可以 。')}</p>${enBtn('You can still change later.')}</div>`)}finally{$('scene').classList.remove('noart')}});return !!k};
const chooseJob=async()=>{let k=null;await scene('job',async()=>{try{k=await pickJob(byLike(canBe()),['你 想 做 什么 工作 ？','What work would you like to do?'],G.car?.k,['就 做 这个','I will do this']);if(G.car?.k!=k){G.cars={...G.cars,...(G.car?{[G.car.k]:G.car}:{})};G.car=G.cars[k]||freshJob(k);if(G.major==k&&!G.car.n&&G.car.trust)G.car.trust+=10}save();artH=0;art('room',null,{w:JOBS9[k].w,f:JOBS9[k].f,e:[JOBS9[k].pic]});ANS=null;await tell(`<div class="reveal"><span class="pic">${JOBS9[k].pic}</span><b>${qz('明天 开始 工作 ！','work starts tomorrow')}</b></div>`)}finally{$('scene').classList.remove('noart')}});if(k&&G.car)G.car.d=G.d;return !!k};
/* The next episode. The scene works on a copy, so leaving half way costs nothing. */
async function workDay(){const L=epsOf(G.car.k),F=L[G.car.n];if(!F)return true;const S=structuredClone(G.car),s=await epScene(F,S,`${G.car.n+1} / ${L.length}`);if(s==null){return false}Object.assign(G.car,S,{n:S.n+1,d:G.d});save();return true}
const oldDays=async()=>{const S=structuredClone(G.car),s=await epScene(EPK['mem_'+G.car.k],S);if(s!=null){G.car.f.mem=1;save()}return s!=null};

/* ---------- in the journal ---------- */
const DAY9={};   // an ordinary day of a job, once its story is told
function openJob(){const C=G.car,L=C?epsOf(C.k):[],E=G.eps||{},done1=EPS9.filter(F=>E[F.k]?.n),row=F=>`<button class="set" data-ep="${F.k}"><span>${F.pic}</span><b lang="zh-CN">${plain(F.zh)}</b><small>${esc(F.en)}</small>${starRow(E[F.k].s)}</button>`,cs=CARST.includes(G.stage),st=G.stage=='student';
 sheet(`<h2>${qz('工作','work')}</h2>${C?`<div class="jobc9"><span>${JOBS9[C.k].pic}</span><div><b>${qz(JOBS9[C.k].z,JOBS9[C.k].e)}</b>${L.length?`<small>${C.n} / ${L.length}</small>`:''}</div></div>${jnum(C)}`:G.major?`<div class="jobc9"><span>${JOBS9[G.major].pic}</span><div><small>${qz('专业','field of study')}</small><b>${qz(JOBS9[G.major].z,JOBS9[G.major].e)}</b></div></div>`:''}
 ${cs&&C&&C.n>=L.length&&DAY9[C.k]?`<button class="btn red wide" data-jb="day">${qz('去 上班')}</button>`:''}${cs?`<button class="btn wide" data-jb="job">${qz(C?'换 工作':'找 工作')}</button>`:st?`<button class="btn wide" data-jb="major">${qz(G.major?'换 专业':'选 专业')}</button>`:''}${done1.length?`<div class="sets">${done1.map(row).join('')}</div>`:''}`,'tall')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-jb],[data-ep]');if(!b)return;const k=b.dataset.jb;if(k=='open')return openJob();closeAll();if(k=='job')chooseJob();else if(k=='major')chooseMajor();else if(k=='day'){const S=structuredClone(G.car);scene('job',async()=>{await DAY9[S.k](S);Object.assign(G.car,S);need('mood',6);save()})}
 else{const F=EPK[b.dataset.ep],j=jobOf(F.k);epScene(F,F.k.startsWith('taster_')?{f:{}}:{...structuredClone(G.car?.k==j?G.car:G.cars?.[j]||freshJob(j))})}});
