/* ---------- journal ---------- */
let jTab='w',jQ='';
const pips=k=>{const l=item(k).lv||0;return `<span class="pips" role="img" aria-label="Memory ${l} of ${IVL.length-1}">${IVL.slice(1).map((_,i)=>`<b class="${i<l?'on':''}"></b>`).join('')}</span>`};
function journalList(){quiet=true;const q=jQ.trim().toLowerCase(),flat=s=>s.normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').toLowerCase(),hit=(...a)=>!q||a.some(x=>x.toLowerCase().includes(q)||flat(x).includes(flat(q))),late=(a,b)=>(b[1].f||0)-(a[1].f||0);
 const h=jTab=='w'?Object.entries(G.sk).filter(([w])=>DICT[w]&&hit(w,...DICT[w])).sort(late).map(([w])=>`<div class="jw"><span>${zh(w)}</span><div><span class="py">${pyHTML(DICT[w][0])}</span><i>${esc(DICT[w][1])}</i></div>${pips(w)}</div>`)
  :Object.entries(G.ex).filter(([s,x])=>hit(s.replace(/ /g,''),x.en)).sort(late).map(([s,x])=>`<div class="jx"><div>${zh(s)}<i>${esc(x.en)}</i></div>${pips(s)}</div>`);quiet=false;
 $('jl').innerHTML=h.join('')||'<p class="mute">Nothing here</p>';for(const b of $('jt').children)b.setAttribute('aria-pressed',b.dataset.j==jTab)}
$('bbk').addEventListener('click',()=>{const nx=OPEN.find(o=>skillN()<o.n),pv=OPEN.filter(o=>skillN()>=o.n).at(-1)?.n||0,nW=Object.keys(G.sk).filter(w=>DICT[w]).length,due=dueNow().length;jQ='';
 sheet(`<h2>Journal</h2><div class="prog"><b>${skillN()}</b> read without help${nx?`<i><u style="width:${(skillN()-pv)/(nx.n-pv)*100}%"></u></i><span class="mute">Something new opens at ${nx.n}</span>`:''}</div>
 <div class="row"><div>${zh('打 麻将','to play mahjong')}<span class="pr">${due?due+' to recall':''}</span></div><button class="go" id="jgo" aria-label="Go to the mahjong table">${I.go}</button></div>
 <div class="tabs" id="jt"><button data-j="w">Words ${nW}</button><button data-j="x">Expressions ${Object.keys(G.ex).length}</button></div><input id="jq" type="search" placeholder="Search" aria-label="Search the journal" autocomplete="off"><div id="jl"></div>
 <p class="foot"><button class="btn ghost" id="over">Start over</button> <span>Version @@VER</span></p>`,'tall');journalList();
 $('jt').addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(b){jTab=b.dataset.j;journalList()}});$('jq').addEventListener('input',e=>{jQ=e.target.value;journalList()});$('jgo').addEventListener('click',()=>{closeAll();walkTo('table')});
 $('over').addEventListener('click',e=>{if(e.target.dataset.sure){G=fresh();save();location.reload()}else{e.target.dataset.sure=1;e.target.textContent='Erase this game?'}})});

/* ---------- mahjong table: spaced recall ----------
   Each tile is a word or expression from the journal. A right answer puts it in the hand; a missed one goes back into the wall until it is right. */
const HAND=8;
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const sense=w=>DICT[w][1].split('; ').slice(0,2).join('; ');
const plain=s=>s.replace(/ /g,'');
function deal(){const rank=k=>{const s=item(k);return (isDue(s)?0:1e15+(s.due||0))+(s.lk?0:1e3)+Math.random()*500},all=recallable().sort((a,b)=>rank(a)-rank(b));   // due first, looked-up ones ahead
 const ex=all.filter(k=>G.ex[k]).slice(0,2),ws=all.filter(k=>!G.ex[k]).slice(0,HAND-Math.min(2,ex.length));return shuffle([...ws,...ex])}
/* Wrong options: same kind, look alike where possible, never close in meaning. */
function others(k,n){if(G.ex[k])return shuffle([...new Set([...Object.keys(G.ex),...STORY.map(s=>s.zh)])].filter(x=>x!=k&&(G.ex[x]?.en||STORY.find(s=>s.zh==x)?.en)!=G.ex[k].en)).slice(0,n);
 const key=w=>new Set(DICT[w][1].toLowerCase().match(/[a-z]{3,}|\d/g)||[]),me=key(k),like=w=>([...w].some(c=>k.includes(c))?2:0)+(w.length==k.length?1:0)+Math.random();
 return Object.keys(DICT).filter(w=>w!=k&&![...key(w)].some(x=>me.has(x)&&!['the','and','for','something'].includes(x))).map(w=>[like(w),w]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])}
const face=(k,c='')=>`<span class="mj ${G.ex[k]?'long':''} ${c}" lang="zh-CN">${esc(plain(k))}</span>`;
const mahjong=()=>scene('table',async()=>{art('table');const wall=deal();if(wall.length<4)return tell(talk('wang','你好 ！ 你 先 去 街 上 看看 吧 。','Hello! Go and look around the street first.'));
 const size=wall.length,hand=[],missed=new Set();let run=0,best=0,won=0;
 const top=()=>`<div class="hand">${Array.from({length:size},(_,i)=>hand[i]?face(hand[i],'sm'):'<span class="mj sm back"></span>').join('')}</div><div class="score"><span>${run>1?`${run} in a row`:''}</span><span>+${won} 元</span></div>`;
 while(wall.length){const k=wall.shift(),x=G.ex[k],lv=item(k).lv||0,rev=!x&&lv>=2&&Math.random()<.6,en=j=>x?(G.ex[j]?.en||STORY.find(s=>s.zh==j).en):sense(j);
  const o=shuffle([k,...others(k,x?2:3)]),a=await ask(top()+(rev?`<p class="cue">${esc(sense(k))}</p>`:`<div class="cue">${face(k)}</div>`),o.map(j=>[rev?face(j):esc(en(j)),j,'tile']),{cls:rev?'pick':'opts'}),right=a==k;
  if(!missed.has(k)||!right)graded(k,right);pass(1);save();
  const show=`<div class="cue">${face(k,right?'ok':'no')}${x?'':`<div class="py">${pyHTML(DICT[k][0])}</div>`}<p>${esc(x?x.en:DICT[k][1])}</p></div>`;
  if(right){run++;best=Math.max(best,run);if(!missed.has(k))won+=run>=5?3:2;hand.push(k);$('leave').hidden=true;$('body').innerHTML=top()+show;await new Promise(r=>setTimeout(r,x?1300:900))}
  else{run=0;missed.add(k);wall.splice(Math.min(2,wall.length),0,k);await tell(top()+show+(rev?`<p class="hint">${face(a,'sm')} ${esc(sense(a))}</p>`:''))}}
 if(!missed.size)won+=10;G.money+=won;need('mood',12);checkOpen();
 const again=dueNow().length;await ask(`<div class="hand">${hand.map(k=>face(k,'sm')).join('')}</div><div class="reveal"><b>${zh('胡 了 ！')}</b><p>+${won} ${zh('元')} · best run ${best}</p></div>`,[...(again>=4?[[zh('再 来 一 次 。','One more time.'),1]]:[]),[zh('再见 ！'),0]],{leave:false}).then(v=>{if(v)setTimeout(()=>enter('table'),0)})});
ARTS.table=(c,W,H)=>{ARTS.out(c,W,H);bust(c,W*.24,H-92,1.05,LOOKS.x2);bust(c,W*.5,H-100,1.05,LOOKS.wang);bust(c,W*.76,H-92,1.05,LOOKS.landlord);c.fillStyle='#7a4a2a';c.beginPath();c.moveTo(W*.04,H);c.lineTo(W*.12,H-62);c.lineTo(W*.88,H-62);c.lineTo(W*.96,H);c.fill();c.fillStyle='#2f7d55';c.beginPath();c.moveTo(W*.08,H);c.lineTo(W*.15,H-56);c.lineTo(W*.85,H-56);c.lineTo(W*.92,H);c.fill();
 for(const f of [.24,.5,.76])for(let i=0;i<5;i++){const x=W*f-32+i*13;rr(c,x,H-66,11,17,2,'#1f8f4e');rr(c,x,H-66,11,5,2,'#f8f3e2')}for(let i=0;i<7;i++){rr(c,W/2-70+i*20+(i*7%5),H-34+(i*5%9),15,12,2,'#fffaf0');c.fillStyle='#1a7a42';c.fillRect(W/2-70+i*20+(i*7%5),H-23+(i*5%9),15,3)}};
