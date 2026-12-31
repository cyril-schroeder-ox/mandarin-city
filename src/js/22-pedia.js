/* ---------- the encyclopedia 百科 ----------
   Sets of words by context, each tied to the stage of life where it first matters, common words with a sentence, and texts
   as they stand in the street. Nothing here is needed to grow up: rounds take no time in the game and words met only here
   are marked p. Data: src/pedia.py. An entry is [word, picture, English, clue or sentence, its English, city]. */
const PICP={},ENTRY={};for(const s of PEDIA.sets)for(const e of s.items){if(e[1])PICP[e[0]]??=e[1];ENTRY[e[0]]??=e}
const COMMON='常用 词',SAYS9='日常 说法',REGS8='南方 北方',isCommon=s=>s.sh==COMMON||s.sh==SAYS9||s.sh==REGS8,SHELVES=[...new Set(PEDIA.sets.map(s=>s.sh))];
const SHELF_EN={吃喝:'Food and drink',家:'Home',自然:'Nature',城市:'City',人:'People',中国:'China',世界:'World',[COMMON]:'Common words',[SAYS9]:'Everyday expressions'};
const got=w=>(G.sk[w]?.ok||0)>0,gotN=s=>s.text?s.items.filter(i=>G.tx?.[i[0]]).length:s.items.filter(e=>got(e[0])).length;
const TEXTS=PEDIA.texts.map(t=>({...t,text:1}));
const PEDN=Object.keys(ENTRY).length+TEXTS.reduce((n,t)=>n+t.items.length,0),pedGot=()=>Object.keys(ENTRY).filter(got).length+TEXTS.reduce((n,t)=>n+gotN(t),0);
const citySet=c=>({k:'@'+c,zh:c,en:ENTRY[c][2],pic:ENTRY[c][1],items:[ENTRY[c],...PEDIA.sets.flatMap(s=>s.items).filter(e=>e[5]==c&&e[0]!=c)]});
/* Chinese shown without counting it as met. */
const qz=(s,en)=>{const q=quiet;quiet=true;try{return zh(s,en)}finally{quiet=q}};
/* Credit for a word of the encyclopedia: marked p unless a stage of life has already shown it. */
function usedP(w){if(!DICT[w])return;if(helped.delete(w)&&!taught(w)){teach(w);return}const p=!G.sk[w]||G.sk[w].p,s=G.sk[w]=G.sk[w]||{n:1,ok:0,lk:0,f:Date.now()},up=s.ok>0&&s.lv&&isDue(s)&&s.lv+1;if(p)s.p=1;used(w,true);if(up)setLv(s,up)}
function missP(w){if(!DICT[w])return;const p=!G.sk[w]||G.sk[w].p;G.sk[w]=G.sk[w]||{n:1,ok:0,lk:0,f:Date.now()};graded(w,false);if(p)G.sk[w].p=1}
/* A word shown together with its meaning: it can be asked from now on, but was not read without help. */
function teach(w){const s=G.sk[w]=G.sk[w]||{n:1,ok:0,lk:0,f:Date.now(),p:1};s.in=1;if(!s.lv)setLv(s,0)}
/* An answer that was never explained carries its meaning in small print. */
const helped=new Set(),gloss=w=>{if(!DICT[w]||readable(w))return '';helped.add(w);return `<small class="gl11">${esc(DICT[w][1].replace(/\s*\([^()]*\)/g,'').split(/; ?/)[0])}</small>`};
/* The English of a line stands open when too much of it is unknown, otherwise behind its button. */
const enOf=(z,e)=>e?enBtn(e):'';
const clue=e=>`<div class="say"><p>${qz(e[3])}</p>${enOf(e[3],e[4])}</div>`;
const pcard=e=>`<div class="reveal">${e[1]?`<span class="pic">${e[1]}</span>`:''}<b>${qz(e[0])}</b><div class="py">${pyHTML(DICT[e[0]][0])} <button class="ic" data-act="say" data-w="${esc(e[0])}" aria-label="Listen">${I.spk}</button></div><p>${esc(e[2])}</p></div>${clue(e)}`;

/* ---------- a round ---------- */
const others=(e,pool,key=x=>x[0])=>{const P=pool.filter(x=>x!=e&&!twins8(x[0],e[0])&&!e[3].split(' ').includes(x[0])),k=P.filter(x=>readable(x[0])),o=three(e,k.length>5?k:P,key);return shuffle([e,...o])};
async function askWords(top,e,pool,key){ANS=e;const a=await ask(top,others(e,pool,key).map(x=>[han(x[0])+gloss(x[0]),x,'tile']),{cls:'pics words low'});return mark(a==e,e[0],pcard(e))}
const askClue=(e,pool)=>askWords(clue(e),e,pool),askPic=(e,pool)=>askWords(`<div class="line"><span class="pic">${e[1]}</span></div>`,e,pool.filter(x=>x[1]),x=>x[1]);
const askGap=(e,pool)=>{const Z=e[3].split(' '),i=Z.indexOf(e[0]),a=Z.slice(0,i).join(' '),b=Z.slice(i+1).join(' ');return i<0?askSound(e):askWords(`<div class="say"><p>${a&&qz(a)}<span class="blank"></span>${b&&qz(b)}</p>${enOf(e[3],e[4])}</div>`,e,pool)};
async function askSound(e){ANS='ok';const w=e[0],a=await ask(`<div class="line">${qz(w)}</div>`,(Math.random()<ENGLISH?englishAnswers(w):pinyinAnswers(w)).map(o=>[o.h,o,'tile']),{cls:'opts py4'});return mark(!!a.ok,w,pcard(e))}
const askMeaning=(e,pool)=>!e[1]?askGap(e,pool):Math.random()<.45&&pool.filter(x=>x[1]).length>3?askPic(e,pool):askClue(e,pool);
/* Due and missed words first, then new ones in the order of the set. */
function pickP(items,n){const r=(e,i)=>{const s=G.sk[e[0]];return !s||!s.ok&&!s.lk?1+i*1e-3:s.ok&&!isDue(s)?3+Math.random():Math.random()};return items.map((e,i)=>[r(e,i),e]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1])}
const poolOf=(e,s)=>s.items.length>5?s.items:(PEDIA.sets.find(t=>t.items.includes(e))||s).items;
const pedRound=s=>scene('pedia',async()=>{inBook=true;let more=true;try{while(more){const L=pickP(s.items,6),q=[],bad=new Set();art('pedia',null,s.pic);
  for(const e of L)q.push(got(e[0])||G.sk[e[0]]?[e,1]:[e,0]);let left=L.length;const at=()=>art('pedia',null,s.pic+'|'+(L.length-left)+'/'+L.length);
  while(q.length){const [e,t]=q.shift(),pool=poolOf(e,s),again=v=>q.splice(Math.min(2,q.length),0,[e,v]);at();if(!t){await tell(pcard(e));teach(e[0]);again(1);continue}
   if(t==1&&!await askMeaning(e,pool)||t==2&&!await askSound(e)){bad.add(e);missP(e[0]);again(t);continue}if(t==1){q.splice(Math.min(3,q.length),0,[e,2]);continue}
   left--;if(!bad.has(e)){usedP(e[0]);need('mood',1)}save()}
  at();more=await ask(`<div class="got">${L.map(e=>`<div>${e[1]?`<span class="pic sm">${e[1]}</span>`:''}${qz(e[0])}</div>`).join('')}</div><div class="prog"><b>${gotN(s)}</b> of ${s.items.length}<i><u style="width:${gotN(s)/s.items.length*100}%"></u></i></div>`,[[qz('再 来 一 次 。'),true],[qz('好 了 。'),false]],{leave:false})}}finally{inBook=false}});
const textRound=s=>scene('pedia',async()=>{inBook=true;G.tx=G.tx||{};let more=true;try{while(more){const L=s.items.map((i,n)=>[(G.tx[i[0]]||0)+n*1e-3+Math.random()*.2,i]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1]);
  for(const [z,e,right,...wrong] of L){art('pedia',null,s.pic);ANS=right;const a=await ask(`<div class="board1">${qz(z)}</div>`,tiles(shuffle([right,...wrong]),esc),{cls:'opts'}),ok=a==right;if(ok){G.tx[z]=(G.tx[z]||0)+1;const n=quiet;metEx(z,e);quiet=n}await mark(ok,'',`<div class="board1">${qz(z)}</div><p class="hint">${enBtn(e)}</p>`);save()}
  more=await ask(`<div class="prog"><b>${gotN(s)}</b> of ${s.items.length}<i><u style="width:${gotN(s)/s.items.length*100}%"></u></i></div>`,[[qz('再 来 一 次 。'),true],[qz('好 了 。'),false]],{leave:false})}}finally{inBook=false}});
const playP=s=>s.text?textRound(s):pedRound(s);
/* What is due from the encyclopedia, filled up with new words of this stage of life. */
const ageSets=(k=G.stage)=>[...PEDIA.sets.filter(s=>s.st==k)];
function review(){const due=Object.values(ENTRY).filter(e=>G.sk[e[0]]&&isDue(G.sk[e[0]])),now=ageSets(),src=(now.length?now:PEDIA.sets).filter(s=>gotN(s)<s.items.length);const fresh=shuffle(src).slice(0,2).flatMap(s=>s.items.filter(e=>!G.sk[e[0]]).slice(0,6));return {k:'review',zh:'复习',en:'Review',pic:'📚',items:due.length>30?shuffle(due).slice(0,40):[...due,...fresh]}}

/* ---------- the book ---------- */
let pTab='topic';
const page=(h,up)=>{$('sheet').innerHTML=`${up?`<button class="ic back" aria-label="Back">${svg('<path d="M15 5l-7 7 7 7" class="s"/>')}</button>`:''}<button class="ic close" data-close aria-label="Close">${I.x}</button>${h}`;sheetUp=up||null;$('sheet').scrollTop=0;closeWord()};
const setCard=s=>{const n=gotN(s);return `<button class="set ${n==s.items.length?'full':''}" data-set="${s.k}"><span>${s.pic}</span><b lang="zh-CN">${isCommon(s)?s.items.slice(0,3).map(e=>e[0]).join(' '):bare(s.zh)}</b><small>${esc(isCommon(s)?s.en.replace(/ \d+$/,''):s.en)}</small><i><u style="width:${n/s.items.length*100}%"></u></i></button>`};
const findSet=k=>k[0]=='@'?citySet(k.slice(1)):[...PEDIA.sets,...TEXTS].find(s=>s.k==k);
function bookHome(){const n=pedGot();page(`<h2>${qz('百科')} <span class="mute">Encyclopedia</span></h2><div class="prog"><b>${n}</b> of ${PEDN}<i><u style="width:${n/PEDN*100}%"></u></i></div>
 <div class="row"><div>${qz('复习')}<span class="pr">Review and new</span></div><button class="go" data-review aria-label="Go">${I.go}</button></div>
 <div class="tabs three" id="pt"><button data-p="topic">Topics</button><button data-p="age">Ages</button><button data-p="map">Map</button></div><input id="pq" type="search" placeholder="Search" aria-label="Search the encyclopedia" autocomplete="off"><div id="pl"></div>`);
 $('pt').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){pTab=b.dataset.p;$('pq').value='';bookList()}});$('pq').addEventListener('input',bookList);bookList()}
const shelf=(h,en,L)=>`<h3>${qz(h)} <span>${en}</span></h3><div class="sets">${L.map(setCard).join('')}</div>`;
function bookList(){const q=$('pq').value.trim().toLowerCase(),flat=s=>s.normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').toLowerCase();for(const b of $('pt').children)b.setAttribute('aria-pressed',b.dataset.p==pTab);
 if(q){const L=Object.values(ENTRY).filter(e=>e[0].includes(q)||flat(DICT[e[0]][0]).startsWith(flat(q))||(' '+e[2].toLowerCase()).includes(' '+q)).slice(0,60);$('pl').innerHTML=L.length?`<div class="ents">${L.map(entCard).join('')}</div>`:'<p class="mute">Nothing here</p>';return}
 if(pTab=='map'){$('pl').innerHTML=mapSVG();const b=$('pl').firstChild;b.scrollLeft=b.scrollWidth*.42;b.scrollTop=b.scrollHeight*.2;return}
 $('pl').innerHTML=pTab=='topic'?noteShelves()+SHELVES.filter(h=>h!=COMMON&&h!=REGS8).map(h=>shelf(h,SHELF_EN[h],PEDIA.sets.filter(s=>s.sh==h))).join('')+shelf('路上 的 字','Signs and texts',TEXTS)+shelf(COMMON,SHELF_EN[COMMON],PEDIA.sets.filter(s=>s.sh==COMMON))
  :[...ORDER].sort((a,b)=>(b==G.stage)-(a==G.stage)).map(k=>[k,ageSets(k)]).filter(x=>x[1].length).map(([k,L])=>shelf(STAGES[k].name[0],STAGES[k].name[1],L)).join('')}
const entCard=e=>`<button class="ent ${got(e[0])?'got':''}" data-e="${esc(e[0])}">${e[1]?`<span>${e[1]}</span>`:''}<b lang="zh-CN">${esc(e[0])}</b></button>`;
function setPage(s){if(s.sh==REGS8)return regPage();const n=gotN(s);page(`<h2>${s.pic} ${qz(s.zh)}</h2><p class="mute">${esc(s.en)}</p><div class="prog"><b>${n}</b> of ${s.items.length}<i><u style="width:${n/s.items.length*100}%"></u></i></div><button class="btn red wide" data-play="${s.k}">Play</button>${s.k[0]=='@'&&TOUR[s.k.slice(1)]?`<button class="btn wide trip11" data-trip="${s.k.slice(1)}">${ride(TOUR[s.k.slice(1)])} ${zt(plain('去 旅行'))}${visits(s.k.slice(1))?' ✓':''}</button>`:''}
 ${s.text?`<div class="signs">${s.items.map(i=>`<div class="${G.tx?.[i[0]]?'got':''}"><p>${qz(i[0])}</p><button class="en" data-en="${esc(i[1])}">EN</button></div>`).join('')}</div>`:`<div class="ents">${s.items.map(entCard).join('')}</div>`}`,bookHome)}
function openBook(){sheet('','tall');inBook=true;bookHome()}
$('sheet').addEventListener('click',e=>{if(!inBook)return;const t=q=>e.target.closest(q);if(t('.back')){sheetUp&&sheetUp();return}if(t('[data-review]')){const s=review();closeAll();pedRound(s);return}
 let b=t('[data-play]');if(b){const s=findSet(b.dataset.play);closeAll();playP(s);return}if(b=t('[data-set]')){setPage(findSet(b.dataset.set));return}
 if(b=t('[data-e]')){const up=sheetUp,e1=ENTRY[b.dataset.e],h=[...$('sheet').childNodes],y=$('sheet').scrollTop;page(pcard(e1),()=>{$('sheet').replaceChildren(...h);sheetUp=up;$('sheet').scrollTop=y})}});
$('bpd').innerHTML=svg('<path d="M12 6.500C10 4.800 7 4 3 4v14c4 0 7 .8 9 2.500 2-1.700 5-2.500 9-2.500V4c-4 0-7 .8-9 2.500zm0 0V20" class="s"/>');$('bpd').addEventListener('click',openBook);
ARTS.pedia=(c,W,H,x='')=>{const [e,n]=x.split('|'),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#24505a');g.addColorStop(1,'#3b7a78');c.fillStyle=g;c.fillRect(0,0,W,H);const y=H-26,w=Math.min(150,W*.36);for(const s of [-1,1]){c.fillStyle='#8c2f23';c.beginPath();c.moveTo(W/2,y+16);c.lineTo(W/2+s*(w+8),y+4);c.lineTo(W/2+s*(w+8),y-52);c.lineTo(W/2,y-40);c.fill();c.fillStyle=s<0?'#fff8e6':'#f7edd3';c.beginPath();c.moveTo(W/2,y+8);c.quadraticCurveTo(W/2+s*w*.5,y-14,W/2+s*w,y-2);c.lineTo(W/2+s*w,y-60);c.quadraticCurveTo(W/2+s*w*.5,y-72,W/2,y-48);c.fill();
  c.strokeStyle='rgba(90,60,40,.28)';c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(W/2+s*18,y-36+i*11);c.quadraticCurveTo(W/2+s*w*.5,y-56+i*11,W/2+s*(w-14),y-46+i*11);c.stroke()}}
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.font=`${Math.min(86,H*.36)}px sans-serif`;c.fillText(e,W/2,(H-90)/2+12);if(n)txt(c,n,30,26,15,'rgba(255,255,255,.85)','center')};

/* ---------- the map: coast, rivers and the cities of the encyclopedia ---------- */
const LABEL={呼和浩特:'u',北京:'u',天津:'r',苏州:'u',南京:'l',杭州:'rd',黄山:'d',广州:'l',澳门:'ld',香港:'rd',深圳:'ru',大理:'l',丽江:'l',西安:'d',洛阳:'u',张家界:'l',长沙:'r',武汉:'u',重庆:'d',成都:'l',昆明:'d',桂林:'l'};
const mapSVG=()=>`<div class="cmap"><svg viewBox="196 96 420 432" role="group" aria-label="Map"><rect x="196" y="96" width="420" height="432" class="sea"/><path d="${CMAP.land}" class="land"/>${CMAP.water.map(d=>`<path d="${d}" class="river"/>`).join('')}${Object.entries(CMAP.at).map(([c,[x,y]])=>{const s=citySet(c),n=gotN(s),p=LABEL[c]||'r',dx=p[0]=='l'?-6:p[0]=='r'?6:0,dy=p.includes('u')?dx?-3:-7:p.includes('d')?dx?7:13:3.500;return `<g data-set="@${c}" class="${n==s.items.length?'full':n?'some':''}" role="button" aria-label="${c}"><circle cx="${x}" cy="${y}" r="9" class="hit"/><circle cx="${x}" cy="${y}" r="3.400"/><text x="${x+dx}" y="${y+dy}" text-anchor="${dx<0?'end':dx?'start':'middle'}">${c}</text></g>`}).join('')}</svg></div>`;

/* ---------- finds: three pictures a day lie about the street ---------- */
function findList(){if(!G.seenIntro||!MAP||G.stage=='baby'&&G.d<2)return [];if(G.fd&&G.fd.d==G.d&&G.fd.s==G.stage)return G.fd.L;
 const a=ORDER.indexOf(G.stage),rank=s=>a-ORDER.indexOf(s.st),L=shuffle(PEDIA.sets.filter(s=>!isCommon(s)&&rank(s)>=0)).sort((x,y)=>rank(x)-rank(y)).flatMap(s=>s.items.filter(e=>e[1]&&!got(e[0])).sort((x,y)=>taught(x[0])-taught(y[0])).slice(0,2)).slice(0,14),out=[];
 for(let i=0;i<400&&out.length<3&&L.length;i++){const x=1+rnd(MAP.w*2-3)/2,y=1+rnd(MAP.h*2-3)/2;if(free(x,y)&&Math.hypot(x-G.x,y-G.y)>3&&out.every(o=>Math.hypot(o[0]-x,o[1]-y)>4)&&Object.values(MAP.door).every(d=>Math.hypot(d[0]-x,d[1]-y)>1.200))out.push([x,y,L.splice(rnd(L.length),1)[0][0]])}
 G.fd={d:G.d,s:G.stage,L:out};return out}
const findSprites=()=>findList().map(([x,y,w],i)=>[x+y,c=>{const p=iso(x,y),z=24+Math.sin(ph*2.500+i)*3;c.fillStyle='rgba(20,30,20,.25)';c.beginPath();c.ellipse(p[0],p[1],11,5,0,0,7);c.fill();c.fillStyle='#fff8dc';c.strokeStyle='#f2b632';c.lineWidth=3;c.beginPath();c.arc(p[0],p[1]-z,16,0,7);c.fill();c.stroke();c.font='19px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(PICP[w],p[0],p[1]-z+1)}]);
function tapFind(p){const f=findList().find(([x,y])=>{const q=iso(x,y,24);return Math.hypot(p[0]-q[0],p[1]-q[1])<24});if(!f)return false;walkNear(f[0],f[1],()=>foundIt(f));return true}
const foundIt=f=>scene('pedia',async()=>{const e=ENTRY[f[2]],s=PEDIA.sets.find(s=>s.items.includes(e));inBook=true;try{if(!taught(e[0])){art('pedia',null,e[1]);await tell(pcard(e));teach(e[0]);need('mood',4);G.fd.L=G.fd.L.filter(x=>x!=f);return}art('pedia',null,within(e[3])?'❔':e[1]);const ok=await askClue(e,s.items);art('pedia',null,e[1]);if(ok){usedP(e[0]);need('mood',6);await tell(pcard(e))}else missP(e[0]);G.fd.L=G.fd.L.filter(x=>x!=f)}finally{inBook=false}});
