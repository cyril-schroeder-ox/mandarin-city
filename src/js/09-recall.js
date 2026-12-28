/* ---------- journal ---------- */
let jTab='w',jQ='';
const pips=k=>{const l=item(k).lv||0;return `<span class="pips" role="img" aria-label="Memory ${l} of ${IVL.length-1}">${IVL.slice(1).map((_,i)=>`<b class="${i<l?'on':''}"></b>`).join('')}</span>`};
function journalList(){quiet=true;const q=jQ.trim().toLowerCase(),flat=s=>s.normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').toLowerCase(),hit=(...a)=>!q||a.some(x=>x.toLowerCase().includes(q)||flat(x).includes(flat(q))),late=(a,b)=>(b[1].f||0)-(a[1].f||0);
 const h=jTab=='w'?Object.entries(G.sk).filter(([w])=>DICT[w]&&hit(w,...DICT[w])).sort(late).map(([w])=>`<div class="jw"><span>${zh(w)}</span><div><span class="py">${pyHTML(DICT[w][0])}</span><i>${esc(DICT[w][1])}</i></div>${pips(w)}</div>`)
  :Object.entries(G.ex).filter(([s,x])=>hit(s.replace(/ /g,''),x.en)).sort(late).map(([s,x])=>`<div class="jx"><div data-chr="${esc(s)}" role="button">${zh(s)}<i>${esc(x.en)}</i></div>${short(s)?pips(s):''}</div>`);quiet=false;
 $('jl').innerHTML=h.join('')||'<p class="mute">Nothing here</p>';for(const b of $('jt').children)b.setAttribute('aria-pressed',b.dataset.j==jTab)}
$('bbk').addEventListener('click',()=>{const nx=calm()?null:OPEN.find(o=>skillN()<o.n),pv=OPEN.filter(o=>skillN()>=o.n).at(-1)?.n||0,nW=Object.keys(G.sk).filter(w=>DICT[w]).length,due=dueNow().length;jQ='';
 sheet(`<h2>Journal</h2><button id="jlook" aria-label="Change your look"><canvas></canvas></button>${weekRow(true)}${lifeLine()}<div class="prog"><b>${calm()?prog().n:skillN()}</b> ${calm()?`of ${prog().all} words read without help`:'read without help'}${nx?`<i><u style="width:${(skillN()-pv)/(nx.n-pv)*100}%"></u></i><span class="mute">Something new opens at ${nx.n}</span>`:''}</div>
 ${recallable().length<4?'':`<div class="row"><div>${qz(fiveDone()?'每天 复习':'今天 的 五 分钟',fiveDone()?'daily revision':"today's five minutes")}<span class="pr">${fiveDone()?'✓':''}</span></div><button class="go" id="jrev" aria-label="Go">${I.go}</button></div>`}
 <div class="row"><div>${zh(...stage().recall.zh)}<span class="pr">${due?due+' to recall':''}</span></div><button class="go" id="jgo" aria-label="Go">${I.go}</button></div>
 <div class="row"><div>${qz('写 信','write a letter')}<span class="pr">${newNotes()||''}</span></div><button class="go" id="jnote" aria-label="Go">${I.go}</button></div>
 <div class="row voice9">${muteBtn()}${dial()}</div>
 <div class="tabs" id="jt"><button data-j="w">Words ${nW}</button><button data-j="x">Expressions ${Object.keys(G.ex).length}</button></div><input id="jq" type="search" placeholder="Search" aria-label="Search the journal" autocomplete="off"><div id="jl"></div>
 <p class="foot"><button class="btn ghost" id="over">Start over</button> <span>Version @@VER</span></p>`,'tall');journalList();{const [c,W,H]=lookCtx($('jlook').firstChild);bust(c,W/2,H*.66,H/88,myLook())}
 $('jt').addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(b){jTab=b.dataset.j;journalList()}});$('jq').addEventListener('input',e=>{jQ=e.target.value;journalList()});$('jrev')?.addEventListener('click',()=>{closeAll();dayStart(true)});$('jnote').addEventListener('click',()=>openNotes());$('jgo').addEventListener('click',()=>{closeAll();walkTo(stage().recall.at)});
 $('over').addEventListener('click',e=>{if(e.target.dataset.sure){G=fresh();save();location.reload()}else{e.target.dataset.sure=1;e.target.textContent='Erase this life?'}})});

/* ---------- spaced recall: mahjong in the city, homework at school age, building blocks for the baby ----------
   Each tile is a word or short expression from the journal. A right answer puts it in the hand; a missed one goes back into the wall until it is right.
   Four answers of one kind: pinyin for about four tiles in five, English for the rest. */
const HAND=8,ENGLISH=.2;
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const sense=w=>DICT[w][1].split('; ').slice(0,2).join('; ');
const bare=s=>s.replace(/[^\p{Script=Han}]/gu,'');
const parts=k=>G.ex[k]?k.split(' ').filter(w=>DICT[w]):[k];
const pyOf=ws=>ws.map(w=>DICT[w][0]).join(' ');
function ranked(){const rank=k=>{const s=item(k);return (isDue(s)?0:1e15+(s.due||0))+(s.lk?0:1e3)+(s.p?2e3:0)+Math.random()*500},all=recallable().sort((a,b)=>rank(a)-rank(b));return all}   // due first, looked-up ones ahead
function deal(){const all=ranked(),ex=all.filter(k=>G.ex[k]).slice(0,3),ws=all.filter(k=>!G.ex[k]).slice(0,HAND-ex.length);return shuffle([...ws,...ex])}
/* Words of the same length as w, those sharing a character first; from the early stages while in them. */
const syl=x=>DICT[x][0].split(' ').length;
/* Words like it for wrong answers: as many characters and as many syllables; 馅儿 is one syllable, so it also gets words of one character. */
const near=(w,ok)=>{const n=syl(w),like=x=>x!=w&&(x.length==w.length||x.length==n)&&syl(x)==n,own=calm()?[...new Set(ORDER.slice(0,ORDER.indexOf(G.stage)+1).flatMap(stageWords))].filter(like):[];return (own.length>8?own:Object.keys(DICT)).filter(x=>like(x)&&DICT[x][0].toLowerCase()!=DICT[w][0].toLowerCase()&&ok(x)).map(x=>[([...x].some(c=>w.includes(c))?.6:0)+Math.random(),x]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])};
const keys=en=>new Set((en.toLowerCase().match(/[a-z]{3,}|\d/g)||[]).filter(x=>!['the','and','for','something'].includes(x)));
const apart=(a,b)=>{const k=keys(a);return ![...keys(b)].some(x=>k.has(x))};
/* Answers: {h: html, ok, w: the word it belongs to}. */
function pinyinAnswers(k){const ws=parts(k),seen=new Set([pyOf(ws).toLowerCase()]),out=[{h:pyHTML(pyOf(ws)),ok:true}],add=(v,w)=>{const p=pyOf(v);if(out.length<4&&!seen.has(p.toLowerCase())){seen.add(p.toLowerCase());out.push({h:pyHTML(p),w})}};
 if(ws.length<2){for(const w of near(k,()=>true))add([w],w);return shuffle(out)}
 /* Two of the words are each swapped for another, in every combination, so that no answer stands out. */
 const [i,j]=shuffle(ws.map((_,n)=>n)),free=x=>!ws.includes(x),a=near(ws[i],free)[0],b=near(ws[j],free)[0],put=(x,y)=>ws.map((w,n)=>n==i&&x||n==j&&y||w);add(put(a,0));add(put(0,b));add(put(a,b));return shuffle(out)}
function englishAnswers(k){const x=G.ex[k],me=x?x.en:sense(k),out=[{h:esc(me),ok:true}],got=[me],L=e=>Math.abs(e.length-me.length)+Math.random()*8;
 const pool=x?[...Object.entries(G.ex).filter(([s])=>short(s)).map(([,v])=>v.en),...DISH.filter(d=>d[0].includes(' ')).map(d=>d[8]),...Object.values(EXIT).flat().filter(e=>e[0].includes(' ')).map(e=>e[1])].map(e=>[L(e),e]).sort((p,q)=>p[0]-q[0]).map(e=>[e[1]]):near(k,()=>true).map(w=>[sense(w),w]);
 for(const [e,w] of pool)if(out.length<4&&got.every(g=>apart(g,e))){got.push(e);out.push({h:esc(e),w})}return shuffle(out)}
const face=(k,c='')=>`<span class="mj ${bare(k).length>3?'long':''} ${c}" lang="zh-CN" ${/ok|no/.test(c)?`data-chr="${esc(k)}"`:''}>${esc(bare(k))}</span>`;
/* One tile to read: asks, grades it unless it was missed before, and gives what to show. */
async function tileAsk(k,en,top,missed){const a=(ANS='ok',await ask(top+`<div class="cue">${face(k)}</div>`,(en?englishAnswers(k):pinyinAnswers(k)).map(o=>[o.h,o,'tile']),{cls:en?'opts':'opts py4'})),right=!!a.ok;if(!missed.has(k)||!right)graded(k,right);
 return {right,show:right||!a.w?`<div class="cue">${face(k,'ok')}<div class="py">${pyHTML(pyOf(parts(k)))}</div><p>${esc(G.ex[k]?.en||DICT[k][1])}</p></div>`:duo(k,a.w)}}
async function tileType(k,top,missed){const r=await askType(top+`<div class="cue"><p>${esc(sense(k))}</p></div>`,k,{other:true});if(!r)return tileAsk(k,false,top,missed);if(!missed.has(k)||!r.ok)graded(k,r.ok);return {right:r.ok,show:`<div class="cue">${face(k,'ok')}<div class="py">${pyHTML(DICT[k][0])}</div><p>${esc(DICT[k][1])}</p>${r.ok||!r.got?'':`<p lang="zh-CN">✗ ${esc(r.got)}</p>`}</div>`}}
/* After a mistake: the right word and the one chosen, side by side and alike in size. */
const duo=(k,w)=>{const long=Math.max(bare(k).length,bare(w).length);return `<div class="duo ${long>3?'l4':long>2?'l3':''}">${[[k,'ok'],[w,'no']].map(([x,c])=>`<div>${face(x,c).replace(' long','')}<div class="py">${pyHTML(pyOf(parts(x)))}</div><p>${esc(G.ex[x]?.en||sense(x))}</p></div>`).join('')}</div>`};
const wallGame=()=>scene('table',async()=>{const T=stage().recall,pay=!calm(),wall=deal();G.block=0;art(T.art);$('body').dataset.set=T.art;if(wall.length<4)return tell(talk(...T.few));
 const size=wall.length,hand=[],missed=new Set(),inEn=new Set(shuffle(wall).slice(0,Math.floor(size*ENGLISH+Math.random())));let run=0,best=0,won=0;const write=toType(wall),ear=toHear(wall,write);
 const top=()=>`<div class="hand">${Array.from({length:size},(_,i)=>hand[i]?face(hand[i],'sm'):'<span class="mj sm back"></span>').join('')}</div><div class="score"><span>${run>1?`${run} in a row`:''}</span><span>${pay?`+${won} 元`:''}</span></div>`;
 while(wall.length){const k=wall.shift(),en=inEn.has(k)&&!(calm()&&G.ex[k]),{right,show}=write.has(k)?await tileType(k,top(),missed):ear.has(k)?await tileHear(k,top(),missed):await tileAsk(k,en,top(),missed);pass(1);save();
  if(right){run++;best=Math.max(best,run);if(!missed.has(k))won+=run>=5?3:2;hand.push(k);G.block=hand.length;paintArt();$('leave').hidden=true;$('body').innerHTML=top()+show;await wait(1100)}
  else{run=0;missed.add(k);wall.splice(Math.min(2,wall.length),0,k);await tell(top()+show)}}
 if(!missed.size)won+=10;if(pay)G.money+=won;else spend(10);need('mood',12);checkOpen();
 const again=dueNow().length;await ask(`<div class="hand">${hand.map(k=>face(k,'sm')).join('')}</div><div class="reveal"><b>${zh(T.done)}</b><p>${pay?`+${won} ${zh('元')} · `:''}best run ${best}</p></div>`,[...(again>=4?[[zh('再 来 一 次 。','One more time.'),1]]:[]),[zh('再见 ！'),0]],{leave:false}).then(v=>{if(v)setTimeout(wallGame,0)})});
ARTS.table=(c,W,H)=>{ARTS.out(c,W,H);bust(c,W*.24,H-92,1.05,LOOKS.x2);bust(c,W*.5,H-100,1.05,LOOKS.wang);bust(c,W*.76,H-92,1.05,LOOKS.landlord);c.fillStyle='#7a4a2a';c.beginPath();c.moveTo(W*.04,H);c.lineTo(W*.12,H-62);c.lineTo(W*.88,H-62);c.lineTo(W*.96,H);c.fill();c.fillStyle='#2f7d55';c.beginPath();c.moveTo(W*.08,H);c.lineTo(W*.15,H-56);c.lineTo(W*.85,H-56);c.lineTo(W*.92,H);c.fill();
 for(const f of [.24,.5,.76])for(let i=0;i<5;i++){const x=W*f-32+i*13;rr(c,x,H-66,11,17,2,'#1f8f4e');rr(c,x,H-66,11,5,2,'#f8f3e2')}for(let i=0;i<7;i++){rr(c,W/2-70+i*20+(i*7%5),H-34+(i*5%9),15,12,2,'#fffaf0');c.fillStyle='#1a7a42';c.fillRect(W/2-70+i*20+(i*7%5),H-23+(i*5%9),15,3)}};
