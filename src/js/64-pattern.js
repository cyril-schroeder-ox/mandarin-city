/* ---------- grammar and small words ----------
   PEDIA.pat: patterns {k, st from this stage on, t type, z what it looks like, n its name, explained in PEDIA.gram, s sentences [before, gap, after, English, [two wrong words], may be built]}.
   One is introduced at a time, on a card with two examples, every second day of the game at most. From then on it has a due date of its own, like a word (G.pt), and comes back
   as a single question after a visit or a game, never twice running, and with a few others at the end of the revision. First the gap; once that sits, the sentence is put together. */
const PAT9=PEDIA.pat,PATK=Object.fromEntries(PAT9.map(p=>[p.k,p])),PTYPE={g:['语法','Grammar'],l:['连词','Linking words'],p:['介词','Prepositions'],s:['副词','Small words'],m:['量词','Measure words']},PHK=Object.fromEntries(PEDIA.phr.map(p=>[p.w,p]));
const patZ=s=>[s[0],s[1],s[2]].filter(Boolean).join(' '),patOn=k=>G.pt?.[k],patStage=()=>ORDER.indexOf(G.stage);
for(const p of PAT9)for(const s of p.s)SAID9.push([patZ(s)]);for(const g of PEDIA.gram)for(const [,z,,no] of g.e)if(!no)SAID9.push([z]);
const patLine=(s,fill)=>`<div class="say pat9s"><p>${s[0]?qz(s[0]):''}${fill?`<mark>${qz(s[1])}</mark>`:'<span class="blank"></span>'}${s[2]?qz(s[2]):''}</p><span class="nb9">${fill?`<button class="ic" data-line="${plain(patZ(s))}" data-who="A" aria-label="Listen">${I.spk}</button>`:''}${enBtn(s[3])}</span></div>`;
const patT=z=>zt(plain(z).replace(/\+/g,' + ').replace(/\//g,' / '));
const patHead=p=>`<div class="path9"><small>${PTYPE[p.t][1]}</small><b lang="zh-CN">${patT(p.z)}</b><p>${esc(p.n)}</p></div>`;
const patExp=p=>gram8(GRAMP[p.k]),patCard=p=>patHead(p)+patExp(p);
/* The next one to meet: what belongs to an earlier stage first, a chosen focus before everything else. */
const patNext=()=>{const a=patStage();return PAT9.filter(p=>!patOn(p.k)&&ORDER.indexOf(p.st)<=a&&(!coWait(p.k)||focusOn(p))).map((p,i)=>[(focusOn(p)?0:100)+i,p]).sort((x,y)=>x[0]-y[0])[0]?.[1]};
const patHas=()=>Object.keys(G.pt||{}).filter(k=>PATK[k]);
/* Due, a focus already after half its time. */
const patDueL=()=>{const now=Date.now();return patHas().filter(k=>{const s=G.pt[k],left=(s.due||0)-now;return left<=0||focusOn(PATK[k])&&left<IVL[s.lv||0]/2}).sort((a,b)=>focusOn(PATK[b])-focusOn(PATK[a])||(G.pt[a].due||0)-(G.pt[b].due||0))};
/* A sentence of it: the one asked least, with as few strange words as possible. */
function patPick(k,build){const p=PATK[k],u=G.pt[k].u=G.pt[k].u||[],L=p.s.map((s,i)=>[(u[i]||0)*10+strange(patZ(s)).length*2+Math.random(),i]).filter(([,i])=>!build||p.s[i][5]).sort((a,b)=>a[0]-b[0]);const i=L[0][1];u[i]=(u[i]||0)+1;return p.s[i]}
async function patAsk(k,top=''){const p=PATK[k],m=G.pt[k],build=(m.lv||0)>1&&p.s.some(s=>s[5])&&Math.random()<.6,s=patPick(k,build),z=patZ(s);let ok,show=patLine(s,true);$('scene').classList.add('noart');
 try{if(build){const r=await askOrder(top+`<div class="pat9q"><div class="bub me say19">${esc(s[3])}</div></div>`,{z,e:s[3]});ok=r.ok;if(!ok&&r.got)show+=`<p class="also9">✗ ${zt(r.got)}</p>`}
  else{ANS=s[1];const a=await ask(top+patLine(s,false),shuffle([s[1],...s[4]]).map(w=>[han(w),w,'tile']),{cls:'opts zhs mid',cold:1,idk:1});ok=a==s[1];if(ok)await mark(true,z)}
  if(ok)m.r=(m.r||0)+1;setLv(m,ok?(m.lv||0)+1:0);tried(patKeys(p),ok);if(ok)for(const w of new Set(z.split(' ')))if(DICT[w]&&G.sk[w])usedP(w);save();sayEnd9(z,ok);if(!ok||build)await tell(show+(ok?'':patExp(p)),'Next')}finally{$('scene').classList.remove('noart')}return ok}
async function patMeet(p){G.pt=G.pt||{};const s=p.s[2];$('scene').classList.add('noart');try{ANS=null;await tell(patCard(p),'Next');for(const w of new Set(p.s.flatMap(x=>[x[1],...x[4]])))if(DICT[w])teach(w);G.pt[p.k]={lv:0,f:Date.now(),u:[]};setLv(G.pt[p.k],0);G.ptd=G.d;save();await patAsk(p.k)}finally{$('scene').classList.remove('noart')}}
/* After a place: something new when it is time, otherwise nothing. */
function patTime(){if(window.noSuggest||G.stage=='baby'||$('scene').classList.contains('on')||$('sheet').classList.contains('on')||G.d-G.since<1&&G.stage=='kid')return null;const p=G.ptd!=null&&G.d>=G.ptd&&G.d-G.ptd<2?null:patNext();return p?scene('today',()=>patMeet(p)):phrTime()}
/* One question at the end of something else, every second time. */
async function patOne(){if(window.noSuggest||G.stage=='baby')return;if(G.ptq){G.ptq=0;return}const k=patDueL()[0];if(!k)return;G.ptq=1;await patAsk(k)}
/* After a visit it stands on its own. */
const patAfter=()=>window.noSuggest||G.stage=='baby'||!patDueL().length||$('scene').classList.contains('on')||$('sheet').classList.contains('on')?null:G.ptq?void(G.ptq=0):scene('today',patOne);
/* A few at the end of the revision. */
async function patSome(top=''){if(window.noSuggest)return;const L=patDueL().slice(0,G.focus?.some(f=>/^(pat|type)/.test(f))?5:3);for(const k of L)await patAsk(k,top)}

/* ---------- focus ----------
   G.focus: up to three of set:x (a topic of the encyclopedia), type:x (verbs, descriptions, one kind of small word) and pat:x (a pattern). What is chosen comes earlier and
   about twice as often; the rest goes on. G.tr: the last twenty answers for each of them, for the suggestions. */
const ADJ9=new Set(PEDIA.opp.flat().filter(w=>typeof w=='string')),FTYPES={verb:['动词','Verbs'],adj:['形容词','Describing words'],num:['数字','Numbers'],phr:['日常 说法','Expressions'],...PTYPE};
const kindsOf=w=>{if(PHK[w])return ['phr'];const e=DICT[w]?.[1]||'',L=[];if(/^to /.test(e))L.push('verb');if(ADJ9.has(w))L.push('adj');if(/measure word|classifier/i.test(e))L.push('m');if(sum9(w)&&/^[\u96f6\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341\u767e\u5343\u4e07\u4e24]+$/.test(w))L.push('num');return L};
const keysOf=w=>{const s=setOf(w);return [...(s&&!isCommon(s)?['set:'+s.k]:[]),...kindsOf(w).map(k=>'type:'+k)]},patKeys=p=>['pat:'+p.k,'type:'+p.t];
function tried(keys,ok){G.tr=G.tr||{};for(const k of keys)G.tr[k]=((G.tr[k]||'')+(ok?1:0)).slice(-20)}
const focusOn=x=>!!G.focus?.length&&(typeof x=='string'?keysOf(x):patKeys(x)).some(k=>G.focus.includes(k));
const focusName=f=>{const [a,k]=f.split(':');if(a=='set'){const s=findSet(k);return s&&[s.zh,s.en,s.pic]}if(a=='type')return [...FTYPES[k],{verb:'🏃',adj:'🎨',num:'🔢',phr:'💬',g:'🧩',l:'🔗',p:'📍',s:'🌱',m:'📏'}[k]];const p=PATK[k];return p&&[p.z,p.n,'🧩']};
/* Words of a focus not met yet, for the new words of the day and of games. */
const focusNew=(ok=()=>true)=>{const F=G.focus||[],L=[];for(const f of F){const [a,k]=f.split(':');if(a=='set')L.push(...(findSet(k)?.items||[]).map(e=>e[0]));else if(f=='type:phr')L.push(...phrNew());else if(a=='type'&&'verb adj m'.includes(k))L.push(...PEDIA.sets.filter(s=>ORDER.indexOf(s.st)<=patStage()).flatMap(s=>s.items.map(e=>e[0])).filter(w=>kindsOf(w).includes(k)))}return shuffle([...new Set(L)].filter(w=>DICT[w]&&!readable(w)&&ok(w)))};
/* Eight answers at least, a quarter of them wrong. */
const weak9=()=>Object.entries(G.tr||{}).filter(([k,s])=>s.length>=8&&focusName(k)&&!G.focus?.includes(k)).map(([k,s])=>[[...s].filter(c=>c=='0').length/s.length,k]).filter(x=>x[0]>=.25).sort((a,b)=>b[0]-a[0]).slice(0,3);
let fTab='type';
function openFocus(){sheet('','tall');focusPage()}
function focusPage(){const F=G.focus=(G.focus||[]).filter(focusName),chip=(f,x='')=>{const [z,e,pic]=focusName(f);return `<button class="foc9" data-f="${f}" aria-pressed="${F.includes(f)}" ${F.length>2&&!F.includes(f)?'disabled':''}><span>${pic||'📚'}</span><b lang="zh-CN">${zt(plain(z))}</b><small>${esc(e)}${x}</small></button>`},W=weak9(),a=patStage(),y=$('sheet').scrollTop;
 const all={type:Object.keys(FTYPES).map(k=>'type:'+k),set:PEDIA.sets.filter(s=>!isCommon(s)).sort((p,q)=>(ORDER.indexOf(p.st)>a)-(ORDER.indexOf(q.st)>a)).map(s=>'set:'+s.k),pat:PAT9.filter(p=>ORDER.indexOf(p.st)<=a||patOn(p.k)).map(p=>'pat:'+p.k)};
 page(`<h2>${qz('重点')} <span class="mute">Focus</span></h2><p class="mute">Up to three. They come up more often.</p>${F.length?`<div class="focs9">${F.map(f=>chip(f)).join('')}</div>`:''}${W.length?`<h3>Often wrong</h3><div class="focs9">${W.map(([s,f])=>chip(f,` · ${Math.round(s*100)}% wrong`)).join('')}</div>`:''}
 <div class="tabs three" id="ft">${[['type','Kinds'],['set','Topics'],['pat','Patterns']].map(([k,n])=>`<button data-ft="${k}" aria-pressed="${fTab==k}">${n}</button>`).join('')}</div><div class="focs9">${all[fTab].filter(f=>!F.includes(f)).map(f=>chip(f)).join('')}</div>`);$('sheet').scrollTop=y}
$('sheet').addEventListener('click',e=>{const t=e.target.closest('[data-ft]'),b=e.target.closest('[data-f]');if(t){fTab=t.dataset.ft;focusPage()}else if(b){const f=b.dataset.f,F=G.focus||[];G.focus=F.includes(f)?F.filter(x=>x!=f):[...F,f].slice(0,3);save();focusPage()}});
/* In the journal: the way to the focus page, and the patterns met so far to look up. */
$('bbk').addEventListener('click',()=>{const v=$('sheet').querySelector('.voice9');if(!v||G.stage=='baby')return;v.insertAdjacentHTML('beforebegin',`${ORDER.indexOf(G.stage)>1?`<div class="row"><div>${qz('工作','work')}<span class="pr">${G.car?JOBS9[G.car.k].pic:G.major?JOBS9[G.major].pic:''}</span></div><button class="go" data-jb="open" aria-label="Go">${I.go}</button></div>`:''}<div class="row"><div>${qz('重点','focus')}<span class="pr">${(G.focus||[]).map(f=>focusName(f)?.[2]||'').join(' ')}</span></div><button class="go" id="jfoc" aria-label="Go">${I.go}</button></div>${patHas().length?`<div class="row"><div>${qz('语法','grammar')}<span class="pr">${patHas().length}</span></div><button class="go" id="jpat" aria-label="Go">${I.go}</button></div>`:''}`);
 $('jfoc').addEventListener('click',openFocus);$('jpat')?.addEventListener('click',openPats)});
function openPats(){sheet('','tall');const list=()=>{page(`<h2>${qz('语法')} <span class="mute">Grammar and small words</span></h2>${Object.keys(PTYPE).map(t=>{const L=PAT9.filter(p=>p.t==t&&patOn(p.k));return L.length?`<h3>${PTYPE[t][1]}</h3>${L.map(p=>`<button class="pgo9" data-pat="${p.k}"><b lang="zh-CN">${patT(p.z)}</b><small>${esc(p.n)}</small></button>`).join('')}`:''}).join('')}`)};patList=list;list()}
let patList=null;
$('sheet').addEventListener('click',e=>{const b=e.target.closest('[data-pat]');if(!b)return;const p=PATK[b.dataset.pat];page(patHead(p)+patExp(p)+p.s.filter((_,i)=>G.pt[p.k]?.u?.[i]).map(s=>patLine(s,true)).join(''),patList)});
$('sheet').addEventListener('click',e=>{const b=e.target.closest('[data-line]');if(b)sayLine(b.dataset.line,b.dataset.who);else if(e.target.closest('.back')&&!inBook)sheetUp&&sheetUp()});
