/* ---------- same thing, different word ----------
   PEDIA.reg: pairs like 西红柿 and 番茄, {pic, en, w [two words], r [region of each], z, e [a sentence for each], tip}. Both words are entries of the
   dictionary; those that no other set has form the set "reg" of the travel stage, so they come among the new words of the day and into the revision like
   any other. There a pair is also asked as a pair, once both words were met. */
const AREA={all:['大家 都 说','everywhere','said everywhere',''],n:['北方','the north','in the north','n ne'],s:['南方','the south','in the south','s sw gd'],ne:['东北','the Northeast','in the Northeast','n ne'],sw:['西南','the Southwest','in the Southwest','s sw'],gd:['广东','Guangdong','in Guangdong','s gd'],tw:['台湾','Taiwan','in Taiwan','tw']};
const REGOF={};for(const p of PEDIA.reg)p.w.forEach((w,i)=>REGOF[w]={p,i,r:p.r[i],twin:p.w[1-i]});
/* Two words for one thing are never offered against each other. */
const twins8=(a,b)=>REGOF[a]?.twin==b;
/* Where the English alone could mean either word, it says which one is wanted. */
const area8=w=>{const x=REGOF[w];return x&&x.r!='all'?`, as they say ${AREA[x.r][2]}`:''};
const areaTag=r=>`<em class="area8 ${r}">${bare(AREA[r][0])}<small>${AREA[r][1]}</small></em>`;
const regSide=(p,i)=>`<div class="rg8">${areaTag(p.r[i])}<b>${qz(p.w[i])}</b><span class="py">${pyHTML(DICT[p.w[i]][0])}</span><button class="ic" data-act="say" data-w="${p.w[i]}" aria-label="Listen">${I.spk}</button></div>`;
const regCard=(p,more=true)=>`<div class="reg8"><p class="rt8">${p.pic} ${esc(p.en)}</p><div class="two8r">${regSide(p,0)}${regSide(p,1)}</div>${more?`${p.z.map((z,i)=>lineEn(z,p.e[i])).join('')}<p class="tip">${mixed(p.tip)}</p>`:''}</div>`;
const regPart=k=>{const x=REGOF[k];return x&&TALKOF[k]?.book!=x.twin&&!(BOOKOF[k]||[]).some(t=>t.w==x.twin)?`<h4>Same thing, different word</h4><div class="cs">${rowOf(x.twin,DICT[x.twin][0],AREA[x.p.r[1-x.i]][2])}</div>`:''};
/* Wrong answers are of the same kind: something to eat, another thing, or neither. */
const kind8=p=>/🍅|🥔|🍠|🥬|🥟|🌽|🍡|🍜|🍍|🍱|🌿|🥦|🥒|🌙/u.test(p.pic)?1:/❓|📍|🤷|💬|🧺|🗨|💡|👍|🚿|🖨|✊/u.test(p.pic)?2:3;
/* The word of the other region, or who says it. */
async function regAsk(k,top,missed,kind){const {p,twin,r}=REGOF[k];kind??=r!='all'&&Math.random()<.4?'who':'twin';ANS=kind=='who'?r:twin;let O;
 if(kind=='who')O=[r,...shuffle(Object.keys(AREA).filter(a=>a!='all'&&a!=r&&!AREA[r][3].split(' ').includes(a)&&!AREA[a][3].split(' ').includes(r))).slice(0,3)];
 else{O=[twin];const L=[...PEDIA.reg.filter(x=>x!=p)].flatMap(x=>x.w);for(const w of shuffle(L).sort((a,b)=>(kind8(REGOF[b].p)==kind8(p))-(kind8(REGOF[a].p)==kind8(p))||taught(b)-taught(a)||Math.abs(a.length-twin.length)-Math.abs(b.length-twin.length)))if(O.length<4&&!O.some(o=>twins8(o,w)))O.push(w)}
 const a=await ask(top+`<div class="cue">${face(k)}</div><p class="rq8">${qz(...(kind=='who'?['哪里 的 人 这么 说 ？','Where do people say this?']:['别的 地方 怎么 说 ？','What do people say elsewhere?']))}</p>`,shuffle(O).map(x=>[kind=='who'?zt(plain(AREA[x][0])):zt(x),x,'tile']),{cls:'opts zhs mid',cold:1,idk:1}),right=a==ANS;if(!missed.has(k)||!right)graded(k,right);
 return {right,kind,show:regCard(p,!right)}}
const regMet=p=>p.w.every(w=>taught(w));
/* Up to three new pairs, then those met before. */
ARCADE.regions={zh:'南方 北方',en:'Same thing, different word',pic:'🧭',async play(){const fresh=shuffle(PEDIA.reg.filter(p=>!regMet(p))).slice(0,3),old=PEDIA.reg.filter(regMet).sort((a,b)=>Math.min(...a.w.map(w=>G.sk[w].due||0))-Math.min(...b.w.map(w=>G.sk[w].due||0))).slice(0,8-fresh.length*2),miss=new Set();let n=0,i=0;
 for(const p of fresh){artH=0;art('pedia',null,p.pic);ANS=null;await tell(regCard(p));for(const w of p.w)if(!taught(w))teach(w)}
 const Q=shuffle([...fresh.flatMap(p=>[[p.w[0],'twin'],[p.w[1],p.r[1]=='all'?'twin':'who']]),...old.map(p=>[p.w[rnd(2)]])]),of=Q.length;for(const [k,kind] of Q){art('pedia',null,'🧭|'+(++i)+'/'+of);const {right,show}=await regAsk(k,'',miss,kind);if(right)n++;await mark(right,'',show)}
 return {n,of,html:`<div class="rgs8">${[...fresh,...old].map(regRow).join('')}</div>`}}};
const regRow=p=>`<button class="rgr8 ${p.w.every(got)?'got':''}" data-reg="${PEDIA.reg.indexOf(p)}"><i>${p.pic}</i>${p.w.map((w,i)=>`<span><b lang="zh-CN">${w}</b><small>${AREA[p.r[i]][1]}</small></span>`).join('')}</button>`;
const regShelf=()=>`<h3>${qz('南方 北方')} <span>North and south</span></h3><div class="sets">${nCard('data-regs','🧭','不 一样 的 词','Same thing, different word',PEDIA.reg.filter(p=>p.w.every(got)).length,PEDIA.reg.length)}</div>`;
const regPage=()=>page(`<h2>🧭 ${qz('不 一样 的 词')}</h2><p class="mute">Same thing, different word</p><button class="btn red wide" data-rplay="regions">Play</button><div class="rgs8">${PEDIA.reg.map(regRow).join('')}</div>`,bookHome);
$('sheet').addEventListener('click',e=>{if(!inBook)return;const t=q=>e.target.closest(q);let b;if(t('[data-regs]'))regPage();else if(b=t('[data-rplay]')){closeAll();playGame(b.dataset.rplay)}else if((b=t('[data-reg]'))){const p=PEDIA.reg[b.dataset.reg],up=sheetUp,h=[...$('sheet').childNodes],y=$('sheet').scrollTop;page(regCard(p),()=>{$('sheet').replaceChildren(...h);sheetUp=up;$('sheet').scrollTop=y})}});
Object.assign(HOSTS.travel,{signs:'regions'});Object.assign(HOSTS.job,{shop:'regions'});Object.assign(HOSTS.married,{food:'regions'});Object.assign(HOSTS.retired,{market:'regions'});
