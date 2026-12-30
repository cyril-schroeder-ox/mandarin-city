/* ---------- games with words and characters ----------
   data/games.json: which part stands for what, pairs of look-alikes, answers of the riddles. */
const GDATA=__GAMES__;
/* A character's meaning in short. */
const cgl=(c,n=2)=>DICT[c]&&!/^\(/.test(DICT[c][1])?DICT[c][1].split(/; ?/).slice(0,n).join('; '):CHARS[c][1].split(/[;,] ?/).slice(0,n).join(', ');
const zc=w=>`<span class="zh zc" lang="zh-CN" data-chr="${esc(w)}" role="button">${w}</span>`,zt=(w,n='')=>`<span class="zh ${n}" lang="zh-CN">${whole8(String(w))}</span>`,charCard=(c,extra='')=>`<div class="reveal"><b class="big1">${zc(c)}</b><div class="py">${pyHTML(CHARS[c][0])}</div><p>${esc(cgl(c))}</p>${extra}</div>`;
const hudline=(a,b)=>`<div class="score"><span>${a}</span><span>${b}</span></div>`;
/* Words with a character in them, well known and short ones first. */
const ALLW=Object.keys(DICT),wordsOf=(c,max=3)=>ALLW.filter(w=>w.length>1&&w.length<=max&&w.includes(c)).sort((a,b)=>(G.sk[b]?.ok?1:0)-(G.sk[a]?.ok?1:0)||a.length-b.length);
const wline=w=>`<p class="hint">${zc(w)} ${pyHTML(DICT[w][0])} ${esc(DICT[w][1].split(';')[0])}</p>`;

/* ---------- odd one out ----------
   AKIN: subjects too close to each other for one of them to stand out. */
const AKIN=['tea drink breakfast','dish snack staple breakfast food8 meat','sea meat','living bed study kitchen bath electric clean tools','clothes carry','pets wild birds','sea wild','city sight region places land world','transport places','culture invention people story festival fun','fun sport','body health feel','materials colours','spice veg'].map(g=>g.split(' '));
ARCADE.odd={zh:'找 不同',en:'Odd one out',pic:'🔍',async play(){const a=ORDER.indexOf(G.stage),A=PEDIA.sets.filter(s=>!isCommon(s)&&s.items.length>9&&ORDER.indexOf(s.st)<=Math.max(1,a)),know=e=>{const s=G.sk[e[0]];return s?isDue(s)?0:1:2},N=8;let n=0;
 for(const [i,s] of shuffle(A).slice(0,N).entries()){const t=any(A.filter(x=>(i<4?x.sh!=s.sh:x!=s)&&!AKIN.some(g=>g.includes(x.k)&&g.includes(s.k)))),inS=new Set(s.items.map(e=>e[0])),pickOf=(L,k)=>shuffle(L).sort((x,y)=>know(x)-know(y)).slice(0,k+3),three=shuffle(pickOf(s.items.filter(e=>e[0].length<5),3)).slice(0,3).map(e=>e[0]),odd=any(pickOf(t.items.filter(e=>!inS.has(e[0])&&e[0].length<5),1))[0];
  art('game',null,'🔍');ANS=odd;const x=await ask(hudline(qz('哪个 不一样 ？','Which one is different?'),`${i+1}/${N}`),shuffle([...three,odd]).map(w=>[zt(w)+gloss(w),w,'tile']),{cls:'opts zhs mid'}),ok=x==odd;if(ok){n++;usedP(odd);three.forEach(usedP)}else missP(odd);
  await mark(ok,'',`<div class="reveal"><p>${esc(s.en)}</p></div>${wordList(three)}<div class="reveal"><p>${esc(t.en)}</p></div>${wordList([odd])}`.replace(/class="z new"/g,'class="z"'))}
 return {n,of:N}}};

/* ---------- look-alikes: pairs and words that tell them apart ---------- */
const SIMS=GDATA.sim.split(' ').map(p=>[...p]);
const gapOf=(a,b)=>any(ALLW.filter(w=>w.length>1&&w.length<4&&w.includes(a)&&!w.includes(b)&&!DICT[w.replace(a,b)]).sort((x,y)=>x.length-y.length||(G.sk[y]?1:0)-(G.sk[x]?1:0)).slice(0,6));
const charPair=(a,b)=>`<div class="two2">${[a,b].map(c=>`<div class="reveal"><b class="big1">${zc(c)}</b><div class="py">${pyHTML(CHARS[c][0])}</div><p>${esc(cgl(c))}</p></div>`).join('')}</div>`;

/* ---------- lantern riddles ----------
   Half are about a character, half about a thing from the encyclopedia. Each one solved lights a lantern. */
const RID=[['一 加 一 ， 不 是 二 。','One plus one, but not two.'],['太阳 和 月亮 在 一起 。','The sun and the moon together.'],['两 个 月亮 在 一起 。','Two moons together.'],['一 个 人 靠 着 一 棵 树 。','A person leans on a tree.'],['女人 和 孩子 在 一起 。','A woman and a child together.'],['门 里面 有 一 张 嘴 。','A mouth inside a door.'],['山 上面 还 有 山 。','On top of the mountain, another mountain.'],['大 口 里面 有 小 口 。','A small mouth inside a big one.'],['两 个 人 坐 在 土 上面 。','Two people sit on the earth.'],['人 在 草 和 木头 的 中间 。','A person between grass and wood.'],['一百 少 了 一 。','A hundred, less one.'],['牛 在 一 根 木头 上面 走 。','An ox walks on a log.'],['三 个 人 在 太阳 上面 。','Three people above the sun.'],['十 张 嘴 ， 很 老 很 老 。','Ten mouths, very, very old.'],['两 棵 树 在 一起 。','Two trees together.'],['手 放 在 眼睛 上面 。','A hand held over the eye.'],['屋顶 下面 有 一 个 女人 。','A woman under a roof.'],['鱼 和 羊 在 一起 ， 真 好吃 。','Fish and lamb together, how tasty.'],['舌头 旁边 有 水 。','Water beside the tongue.'],['不 正 。','Not straight.'],['上面 小 ， 下面 大 。','Small on top, big below.'],['上 和 下 在 一起 。','Up and down together.'],['在 田 里 用力 。','Strength in the field.']];
ARTS.lamps=(c,W,H,x)=>{const [lit,n]=x.split('/').map(Number);c.fillStyle='#141d36';c.fillRect(0,0,W,H);c.fillStyle='#f4e9b8';c.beginPath();c.arc(W*.84,H*.24,24,0,7);c.fill();c.fillStyle='#22304f';for(let i=0;i<6;i++){c.beginPath();c.arc(W*i/5,H+20,W*.18,Math.PI,0);c.fill()}c.strokeStyle='#5a4a3a';c.lineWidth=2;c.beginPath();c.moveTo(0,H*.18);c.quadraticCurveTo(W/2,H*.42,W,H*.18);c.stroke();
 for(let i=0;i<n;i++){const t=(i+.5)/n,X=W*t,Y=H*.18+H*.24*2*t*(1-t)+(i%2)*26+14;c.save();c.translate(X,Y);c.scale(1.500,1.500);if(i<lit)glow(c,0,12,46,'255,150,60',.8);else c.globalAlpha=.28;lantern(c,0,0);c.restore()}};
/* Riddles wait until there are enough whose words and answer have been met. */
const knowsC=c=>BASE.has(c)||Object.keys(G.sk).some(w=>w.includes(c)&&taught(w)),ridC=()=>RID.map((r,i)=>i).filter(i=>within(RID[i][0])&&knowsC([...GDATA.rid[i]][0])),
 ridE=()=>PEDIA.sets.filter(s=>!isCommon(s)).flatMap(s=>s.items.filter(e=>e[3]&&taught(e[0])&&within(e[3])&&!e[3].split(' ').includes(e[0])).map(e=>[s,e]));
ARCADE.riddle={zh:'猜灯谜',en:'Lantern riddles',pic:'🏮',ready:()=>ridC().length>3&&ridE().length>3,async play(){const N=8;G.rid=G.rid||{};const C=shuffle(ridC()).sort((x,y)=>(G.rid[x]||0)-(G.rid[y]||0)).slice(0,4),E=shuffle(ridE()).slice(0,4);let n=0;
 for(let i=0;i<N;i++){art('lamps',null,n+'/'+N);const top=hudline(qz('猜灯谜'),`${i+1}/${N}`);if(i%2==0){const k=C[i/2],[z,e]=RID[k],o=[...GDATA.rid[k]];ANS=o[0];const x=await ask(top+lineEn(z,e),shuffle(o).map(c=>[zt(c),c,'tile']),{cls:'pics low zhs glyph'}),ok=x==o[0];if(ok){n++;G.rid[k]=(G.rid[k]||0)+1}art('lamps',null,n+'/'+N);const p=charCard(o[0],`<p class="hint">${qz(z)}</p><p class="hint">${enBtn(e)}</p>`);if(ok)await tell(p);else await mark(false,'',p)}
  else{const [s,e]=E[i>>1],o=shuffle(s.items.filter(x=>x!=e&&x[1]!=e[1])).sort((x,y)=>taught(y[0])-taught(x[0])).slice(0,3);ANS=e[0];const x=await ask(top+clue(e),shuffle([e,...o]).map(y=>[zt(y[0])+gloss(y[0]),y[0],'tile']),{cls:'opts zhs mid'}),ok=x==e[0];if(ok){n++;usedP(e[0])}else missP(e[0]);art('lamps',null,n+'/'+N);if(ok)await tell(pcard(e));else await mark(false,'',pcard(e))}}
 return {n,of:N}}};
