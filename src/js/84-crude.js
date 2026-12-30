/* ---------- crude words ----------
   An optional chapter for understanding what people really say. PEDIA.crude: like the expressions, with v (strength 1 to 3), mi and me (what to say
   instead). Switched off, its words are in no list at all, not even in the dictionary; switched on (G.rset.cr), they join the expressions,
   a new one every other day at most, from the teenager on. */
const CRUDE=PEDIA.crude,STRONG=['','Harmless','Rude','Very rude'],CRCH=CRUDE.reduce((o,p)=>{for(const c in p.c)if(!CHARS[c]&&!DICT[c]&&!XC.c[c])o[c]=p.c[c];return o},{});
for(const p of CRUDE){SAID9.push([p.a],[p.mi]);for(const s of cut9(p.z))SAID9.push(['B',s])}
const crudeOn=()=>!!G.rset.cr;
function crudeSync(on=crudeOn()){for(const p of CRUDE)if(on){if(PHK[p.w]!=p){p.old=DICT[p.w];DICT[p.w]=[p.py,p.m];PHK[p.w]=p;p.st='teen'}}else if(PHK[p.w]==p){if(p.old)DICT[p.w]=p.old;else delete DICT[p.w];delete PHK[p.w]}for(const c in CRCH)if(on)CHARS[c]=CRCH[c];else delete CHARS[c]}
crudeSync();
/* The next one, when it is time for it. */
const crudeNew=()=>crudeOn()&&ORDER.indexOf(G.stage)>=ORDER.indexOf('teen')&&!(G.d-(G.crd??-9)<2)?CRUDE.filter(p=>!G.sk[p.w]?.in).slice(0,1).map(p=>p.w):[];
const dots9=v=>`<span class="hot9" role="img" aria-label="${STRONG[v]}">${'●'.repeat(v)}<s>${'●'.repeat(3-v)}</s></span>`;
const crudeInfo=p=>`<p class="st9">${dots9(p.v)} ${STRONG[p.v]}</p><div class="mild9"><small>Say this instead</small><p>${qz(p.mi)}<span class="nb9">${allBtn([p.mi])}${enBtn(p.me)}</span></p></div>`;
/* The boss is listening: the harmless way to say it. */
async function crudeAsk(k,top,missed){const p=PHK[k],other=shuffle(CRUDE.filter(x=>x!=p&&x.v>1&&taught(x.w))).slice(0,1).map(x=>x.w);$('scene').classList.add('noart');try{ANS='mild';
 const a=await ask(top+`<div class="say tr9"><p>${qz(p.a)}</p><span class="nb9">${allBtn(lines9(p.a))}${enBtn(p.ae)}</span></div><p class="boss9">${qz('老板 在 听 。 你 怎么 说 ？','Your boss is listening. What do you say?')}</p>`,shuffle([[zt(plain(p.mi)),'mild','tile'],...[k,...other].map(w=>[zt(w),w,'tile'])]),{cls:'opts zhs mid one9',cold:1,idk:1}),right=a=='mild';if(!missed.has(k)||!right)graded(k,right);speak(bare(p.mi));
 return {right,show:phrCard(k)}}finally{$('scene').classList.remove('noart')}}
/* The page in the encyclopedia, from harmless to very rude. */
const crudeShelf=()=>crudeOn()?`<h3>${qz('粗话')} <span>Crude words</span></h3><div class="sets">${nCard('data-crude','🤬','粗话','What people really say',CRUDE.filter(p=>G.sk[p.w]?.in).length,CRUDE.length)}</div>`:'';
const crudePage=()=>page(`<h2>${qz('粗话')}</h2><p class="mute">Crude words, to understand what people say</p><button class="btn red wide" data-crplay>Play</button><div class="crl9">${CRUDE.map((p,i)=>`<button class="cr9 ${G.sk[p.w]?.in?'got':''}" data-cr="${i}"><b lang="zh-CN">${p.w}</b><i>${esc(p.m)}</i>${dots9(p.v)}</button>`).join('')}</div>`,bookHome);
$('sheet').addEventListener('click',e=>{const t=q=>e.target.closest(q),b=t('[data-cr]');if(t('[data-crude]')){crudePage();return}if(t('[data-crplay]')){closeAll();crudePlay();return}
 if(b){const p=CRUDE[b.dataset.cr],up=sheetUp,h=[...$('sheet').childNodes],y=$('sheet').scrollTop;page(phrCard(p.w)+phrTalk(p,true),()=>{$('sheet').replaceChildren(...h);sheetUp=up;$('sheet').scrollTop=y})}});
/* Three new ones, or six that were met before. */
const crudePlay=()=>scene('pedia',async()=>{const N=CRUDE.filter(p=>!G.sk[p.w]?.in).slice(0,3).map(p=>p.w);if(N.length){await phrMeet(N);return}
 const L=CRUDE.map(p=>p.w).sort((a,b)=>G.sk[a].due-G.sk[b].due).slice(0,6),miss=new Set();while(L.length){const w=L.shift(),{right,show}=await tileAsk(w,false,'',miss);save();if(right)await dwell(w);else{miss.add(w);L.push(w);await tell(show,'Next')}}});
