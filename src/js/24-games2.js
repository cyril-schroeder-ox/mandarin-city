/* ---------- games with words and characters ----------
   data/games.json: which part stands for what, pairs of look-alikes, answers of the riddles. */
const GDATA=__GAMES__;
/* A character's meaning in short. */
const cgl=(c,n=2)=>DICT[c]&&!/^\(/.test(DICT[c][1])?DICT[c][1].split(/; ?/).slice(0,n).join('; '):CHARS[c][1].split(/[;,] ?/).slice(0,n).join(', ');
const zc=w=>`<span class="zh zc" lang="zh-CN" data-chr="${esc(w)}" role="button">${w}</span>`,zt=(w,n='')=>`<span class="zh ${n}" lang="zh-CN">${w}</span>`,charCard=(c,extra='')=>`<div class="reveal"><b class="big1">${zc(c)}</b><div class="py">${pyHTML(CHARS[c][0])}</div><p>${esc(cgl(c))}</p>${extra}</div>`;
const hudline=(a,b)=>`<div class="score"><span>${a}</span><span>${b}</span></div>`;
/* Words with a character in them, well known and short ones first. */
const ALLW=Object.keys(DICT),wordsOf=(c,max=3)=>ALLW.filter(w=>w.length>1&&w.length<=max&&w.includes(c)).sort((a,b)=>(G.sk[b]?.ok?1:0)-(G.sk[a]?.ok?1:0)||a.length-b.length);
const wline=w=>`<p class="hint">${zc(w)} ${pyHTML(DICT[w][0])} ${esc(DICT[w][1].split(';')[0])}</p>`;

/* ---------- odd one out ---------- */
ARCADE.odd={zh:'找 不同',en:'Odd one out',pic:'🔍',async play(){const a=ORDER.indexOf(G.stage),A=PEDIA.sets.filter(s=>!isCommon(s)&&s.items.length>9&&ORDER.indexOf(s.st)<=Math.max(1,a)),know=e=>{const s=G.sk[e[0]];return s?isDue(s)?0:1:2},N=8;let n=0;
 for(const [i,s] of shuffle(A).slice(0,N).entries()){const t=any(A.filter(x=>i<4?x.sh!=s.sh:x!=s)),inS=new Set(s.items.map(e=>e[0])),pickOf=(L,k)=>shuffle(L).sort((x,y)=>know(x)-know(y)).slice(0,k+3),three=shuffle(pickOf(s.items.filter(e=>e[0].length<5),3)).slice(0,3).map(e=>e[0]),odd=any(pickOf(t.items.filter(e=>!inS.has(e[0])&&e[0].length<5),1))[0];
  art('game',null,'🔍');ANS=odd;const x=await ask(hudline(qz('哪个 不一样 ？','Which one is different?'),`${i+1}/${N}`),shuffle([...three,odd]).map(w=>[zt(w)+gloss(w),w,'tile']),{cls:'opts zhs mid'}),ok=x==odd;if(ok){n++;usedP(odd);three.forEach(usedP)}else missP(odd);
  await mark(ok,'',`<div class="reveal"><p>${esc(s.en)}</p></div>${wordList(three)}<div class="reveal"><p>${esc(t.en)}</p></div>${wordList([odd])}`.replace(/class="z new"/g,'class="z"'))}
 return {n,of:N}}};

/* ---------- look-alikes ----------
   Find the one that differs in the grid, then choose the right one of the two for a word. */
const SIMS=GDATA.sim.split(' ').map(p=>[...p]);
const gapOf=(a,b)=>any(ALLW.filter(w=>w.length>1&&w.length<4&&w.includes(a)&&!w.includes(b)&&!DICT[w.replace(a,b)]).sort((x,y)=>x.length-y.length||(G.sk[y]?1:0)-(G.sk[x]?1:0)).slice(0,6));
ARCADE.spot={zh:'火眼金睛',en:'Look-alikes',pic:'👀',async play(){const P=shuffle(SIMS).sort((x,y)=>(G.sim?.[x.join('')]||0)-(G.sim?.[y.join('')]||0)).slice(0,6);let n=0,of=0;G.sim=G.sim||{};
 for(const [i,p0] of P.entries()){const [a,b]=shuffle(p0),N=i<2?12:i<4?16:20,at=rnd(N);let good=1;art('game',null,'👀');ANS=at;of++;let x=await ask(hudline(qz('哪个 不一样 ？','Which one is different?'),`${i+1}/${P.length}`),Array.from({length:N},(_,j)=>[zt(j==at?a:b),j,'tile']),{cls:'by4 grid'});if(x==at)n++;else good=0;
  await mark(x==at,'',charPair(a,b));
  const w=gapOf(a,b)&&Math.random()<.5||!gapOf(b,a)?[a,b]:[b,a],q=gapOf(...w);if(!q)continue;of++;ANS=w[0];x=await ask(`<div class="line">${zt(q.replaceAll(w[0],'▢'))}</div><div class="reveal"><div class="py">${pyHTML(DICT[q][0])}</div><p>${esc(DICT[q][1].split(';')[0])}</p></div>`,shuffle(w).map(c=>[zt(c),c,'tile']),{cls:'pics low zhs glyph'});if(x==w[0]){n++;usedP(q)}else{good=0;missP(q)}await mark(x==w[0],'',charPair(...w)+wline(q));if(good)G.sim[p0.join('')]=(G.sim[p0.join('')]||0)+1}
 return {n,of}}};
const charPair=(a,b)=>`<div class="two2">${[a,b].map(c=>`<div class="reveal"><b class="big1">${zc(c)}</b><div class="py">${pyHTML(CHARS[c][0])}</div><p>${esc(cgl(c))}</p></div>`).join('')}</div>`;

/* ---------- word chain ----------
   The next word begins with the last character of the one before. */
const HEADS={};for(const w of ALLW)if(w.length>1&&w.length<5)(HEADS[w[0]]=HEADS[w[0]]||[]).push(w);
ARCADE.chain={zh:'接龙',en:'Word chain',pic:'🐉',async play(){const N=8,start=shuffle(ALLW.filter(w=>w.length==2&&(HEADS[w[1]]||[]).length>2)),nextOf=(w,used)=>shuffle((HEADS[w.at(-1)]||[]).filter(x=>!used.has(x))).sort((x,y)=>score(y)-score(x)),score=x=>((HEADS[x.at(-1)]||[]).length>2?4:HEADS[x.at(-1)]?2:0)+(G.sk[x]?(isDue(G.sk[x])?2:1):0);
 let w=start.find(x=>G.sk[x])||start[0],n=0;const used=new Set([w]),L=[w];for(let i=0;i<N;i++){let c=nextOf(w,used);if(!c.length){w=start.find(x=>!used.has(x));used.add(w);L.push(w);c=nextOf(w,used)}const r=c[0],k=w.at(-1),same=c.filter(x=>x!=r).slice(0,i<3?0:1),inside=shuffle(ALLW.filter(x=>x.length>1&&x.length<5&&x[0]!=k&&x.includes(k))).slice(0,2),rest=shuffle(ALLW.filter(x=>x.length==2&&!x.includes(k))),o=[...new Set([r,...same,...inside,...rest])].slice(0,4);
  art('game',null,'🐉');ANS=r;const x=await ask(hudline(qz('接龙'),`${i+1}/${N}`)+`<div class="line">${L.slice(-2,-1).map(y=>`<span class="was">${zt(y)}</span> `).join('')}${zt(w.slice(0,-1))}<u class="hot">${zt(k)}</u></div><div class="reveal"><p>${esc(DICT[r][1].split(';')[0])}</p></div>`,shuffle(o).map(y=>[zt(y)+gloss(y),y,'tile']),{cls:'opts zhs mid'}),ok=x==r;if(ok){n++;usedP(r)}else missP(r);await mark(ok,'',card(r));used.add(r);L.push(r);w=r}
 return {n,of:N,html:wordList(L).replace(/class="z new"/g,'class="z"')}}};

/* ---------- character builder ----------
   Put a character together from its two parts, then guess from a part what characters are about. */
const RADS=Object.entries(GDATA.rad).map(([r,[en,l]])=>({r,en,l:l.split(' ').map(x=>[x[0],x[1]])}));
ARCADE.build={zh:'拼字',en:'Build a character',pic:'🧩',async play(){let n=0;const N=10,R0=shuffle(RADS).sort((x,y)=>(G.rad?.[x.r]||0)-(G.rad?.[y.r]||0)).slice(0,5);G.rad=G.rad||{};
 for(const [i,q] of R0.entries()){const [c,o]=any(q.l),w=wordsOf(c)[0]||c;let good=1;
  const others=shuffle(RADS.filter(x=>x!=q&&!x.l.some(y=>y[1]==o))),parts=shuffle([q.r,o,...others.slice(0,2).map(x=>x.r),...others.slice(2,4).map(x=>any(x.l)[1])].filter((x,j,A)=>A.indexOf(x)==j)),got=[];
  art('game',null,'🧩');let ok=true;while(got.length<2&&ok){ANS=[q.r,o].find(x=>!got.includes(x));const x=await ask(hudline(qz('拼字'),`${i*2+1}/${N}`)+`<div class="reveal"><div class="py">${pyHTML(CHARS[c][0])}</div><p>${esc(cgl(c))}</p></div><div class="line">${[0,1].map(j=>`<span class="slot">${got[j]?zt(got[j]):''}</span>`).join(' + ')}</div>${w!=c?`<div class="line sm">${zt(w.replace(c,'▢'))} <span class="mute">${esc(DICT[w][1].split(';')[0])}</span></div>`:''}`,parts.map(x=>[`<span class="${got.includes(x)?'was':''}">${zt(x)}</span>`,x,'tile']),{cls:'by3 mid zhs glyph'});if(got.includes(x))continue;ok=x==q.r||x==o;if(ok)got.push(x)}
  const how=`<p class="hint">${zc(q.r)} ${esc(q.en)} + ${zc(o)}</p>${w!=c?wline(w):''}`;if(ok){n++;if(w!=c)usedP(w);await tell(charCard(c,how))}else{good=0;await mark(false,'',charCard(c,how))}
  /* Which of four characters has to do with …? */
  const [a]=any(q.l.filter(x=>x[0]!=c)),has=new Set(q.l.map(x=>x[0])),wr=shuffle(RADS.filter(x=>x.en!=q.en&&!['feelings','feelings and thought'].includes(q.en)||x.en!=q.en&&!/feel/.test(x.en))).slice(0,3).map(x=>any(x.l.filter(y=>!has.has(y[0])))[0]);art('game',null,'🧩');ANS=a;
  const x=await ask(hudline(`${zt(q.r,'part')} ?`,`${i*2+2}/${N}`)+`<div class="line sm">${esc(`Which one has to do with ${q.en}?`)}</div>`,shuffle([a,...wr]).map(y=>[zt(y),y,'tile']),{cls:'pics low zhs glyph'}),fam=`<div class="reveal"><b class="big1">${zc(q.r)}</b><p>${esc(q.en)}</p></div><div class="kin">${shuffle(q.l).slice(0,6).map(([y])=>`<div>${zc(y)}<small>${pyHTML(CHARS[y][0])}</small><i>${esc(cgl(y,1))}</i></div>`).join('')}</div>`;
  if(x==a)n++;else good=0;await mark(x==a,'',fam);if(good)G.rad[q.r]=(G.rad[q.r]||0)+1}
 return {n,of:N}}};

/* ---------- lantern riddles ----------
   Half are about a character, half about a thing from the encyclopedia. Each one solved lights a lantern. */
const RID=[['一 加 一 ， 不 是 二 。','One plus one, but not two.'],['太阳 和 月亮 在 一起 。','The sun and the moon together.'],['两 个 月亮 在 一起 。','Two moons together.'],['一 个 人 靠 着 一 棵 树 。','A person leans on a tree.'],['女人 和 孩子 在 一起 。','A woman and a child together.'],['门 里面 有 一 张 嘴 。','A mouth inside a door.'],['山 上面 还 有 山 。','On top of the mountain, another mountain.'],['大 口 里面 有 小 口 。','A small mouth inside a big one.'],['两 个 人 坐 在 土 上面 。','Two people sit on the earth.'],['人 在 草 和 木头 的 中间 。','A person between grass and wood.'],['一百 少 了 一 。','A hundred, less one.'],['牛 在 一 根 木头 上面 走 。','An ox walks on a log.'],['三 个 人 在 太阳 上面 。','Three people above the sun.'],['十 张 嘴 ， 很 老 很 老 。','Ten mouths, very, very old.'],['两 棵 树 在 一起 。','Two trees together.'],['手 放 在 眼睛 上面 。','A hand held over the eye.'],['屋顶 下面 有 一 个 女人 。','A woman under a roof.'],['鱼 和 羊 在 一起 ， 真 好吃 。','Fish and lamb together, how tasty.'],['舌头 旁边 有 水 。','Water beside the tongue.'],['不 正 。','Not straight.'],['上面 小 ， 下面 大 。','Small on top, big below.'],['上 和 下 在 一起 。','Up and down together.'],['在 田 里 用力 。','Strength in the field.']];
ARTS.lamps=(c,W,H,x)=>{const [lit,n]=x.split('/').map(Number);c.fillStyle='#141d36';c.fillRect(0,0,W,H);c.fillStyle='#f4e9b8';c.beginPath();c.arc(W*.84,H*.24,24,0,7);c.fill();c.fillStyle='#22304f';for(let i=0;i<6;i++){c.beginPath();c.arc(W*i/5,H+20,W*.18,Math.PI,0);c.fill()}c.strokeStyle='#5a4a3a';c.lineWidth=2;c.beginPath();c.moveTo(0,H*.18);c.quadraticCurveTo(W/2,H*.42,W,H*.18);c.stroke();
 for(let i=0;i<n;i++){const t=(i+.5)/n,X=W*t,Y=H*.18+H*.24*2*t*(1-t)+(i%2)*26+14;c.save();c.translate(X,Y);c.scale(1.500,1.500);if(i<lit)glow(c,0,12,46,'255,150,60',.8);else c.globalAlpha=.28;lantern(c,0,0);c.restore()}};
/* Riddles wait until there are enough whose words and answer have been met. */
const knowsC=c=>BASE.has(c)||Object.keys(G.sk).some(w=>w.includes(c)&&taught(w)),ridC=()=>RID.map((r,i)=>i).filter(i=>within(RID[i][0])&&knowsC([...GDATA.rid[i]][0])),
 ridE=()=>PEDIA.sets.filter(s=>!isCommon(s)).flatMap(s=>s.items.filter(e=>e[3]&&taught(e[0])&&within(e[3])&&!e[3].split(' ').includes(e[0])).map(e=>[s,e]));
ARCADE.riddle={zh:'猜灯谜',en:'Lantern riddles',pic:'🏮',ready:()=>ridC().length>3&&ridE().length>3,async play(){const N=8;G.rid=G.rid||{};const C=shuffle(ridC()).sort((x,y)=>(G.rid[x]||0)-(G.rid[y]||0)).slice(0,4),E=shuffle(ridE()).slice(0,4);let n=0;
 for(let i=0;i<N;i++){art('lamps',null,n+'/'+N);const top=hudline(qz('猜灯谜'),`${i+1}/${N}`);if(i%2==0){const k=C[i/2],[z,e]=RID[k],o=[...GDATA.rid[k]];ANS=o[0];const x=await ask(top+lineEn(z,e),shuffle(o).map(c=>[zt(c),c,'tile']),{cls:'pics low zhs glyph'}),ok=x==o[0];if(ok){n++;G.rid[k]=(G.rid[k]||0)+1}art('lamps',null,n+'/'+N);const p=charCard(o[0],`<p class="hint">${qz(z)}</p><p class="hint">${esc(e)}</p>`);if(ok)await tell(p);else await mark(false,'',p)}
  else{const [s,e]=E[i>>1],o=shuffle(s.items.filter(x=>x!=e&&x[1]!=e[1])).sort((x,y)=>taught(y[0])-taught(x[0])).slice(0,3);ANS=e[0];const x=await ask(top+clue(e),shuffle([e,...o]).map(y=>[zt(y[0])+gloss(y[0]),y[0],'tile']),{cls:'opts zhs mid'}),ok=x==e[0];if(ok){n++;usedP(e[0])}else missP(e[0]);art('lamps',null,n+'/'+N);if(ok)await tell(pcard(e));else await mark(false,'',pcard(e))}}
 return {n,of:N}}};
