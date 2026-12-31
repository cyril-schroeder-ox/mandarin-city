/* ---------- culture notes, everyday Chinese, messages ----------
   PEDIA.notes: customs in four short sentences each, to read in Chinese or in English with the Chinese words in it, and one thing to
   judge at the end. A note opens as a card (key '#' + its key), so it reads the same in the book, in a scene and from a word card.
   PEDIA.talk: what people say, [everyday, textbook, English, register, remark, example, its English].
   PEDIA.chats: messages with the fitting reply first. */
const CNOTE=Object.fromEntries(PEDIA.notes.map(n=>['#'+n.k,n])),NOTEK=Object.keys(CNOTE),noteDone=k=>!!G.nt?.[k];
const NOTEOF={};for(const k of NOTEK)for(const w of CNOTE[k].w)(NOTEOF[w]=NOTEOF[w]||[]).push(k);
const NSETS=[...new Set(PEDIA.notes.map(n=>n.sh))].map(sh=>({k:'n:'+sh,zh:sh,L:NOTEK.filter(k=>CNOTE[k].sh==sh)}));
const NSET_EN={餐桌:'At the table','客人 和 礼物':'Guests and gifts',说话:'Talking','数字 和 颜色':'Numbers and colours',节日:'Festivals','每天 的 生活':'Daily life',旅行:'Travelling','人生 大事':'Big days in life',身体:'Body and health',语言:'Language','家 和 朋友':'Home and friends'};
/* English with Chinese words in it: the Chinese stays tappable. */
/* What a function word does: when to use it, then the same thing said without it and with it. The English stands beside it, as the difference is what is shown.
   PEDIA.gram {w words, k pattern, t paragraphs, e [label, Chinese, English, 1 when nobody says it]}, from notes/grammar.txt. */
const GRAMW=Object.fromEntries(PEDIA.gram.flatMap(g=>g.w.map(w=>[w,g]))),GRAMP=Object.fromEntries(PEDIA.gram.filter(g=>g.k).map(g=>[g.k,g]));
const gram8=g=>{const P=g.t.map(t=>`<p class="patx9">${mixed(t)}</p>`);return P[0]+`<div class="gx8">${g.e.map(([n,z,e,no])=>`<div class="${no?'no':''}"><small>${no?'✗ ':''}${mixed(n)}</small><p>${z.split(' ').map(w=>!no&&HAN.test(w)&&g.w.some(x=>w.includes(x))?`<mark>${qz(w)}</mark>`:HAN.test(w)?qz(w):w).join('')}</p><i>${no?'':`<button class="ic" data-line="${plain(z)}" data-who="A" aria-label="Listen">${I.spk}</button>`}${esc(e)}</i></div>`).join('')}</div>`+P.slice(1).join('')};
const mixed=e=>esc(e).replace(/[\u3400-\u9fff]+/g,r=>(h=>r.length>1&&r.length<8?`<span class="nb8">${h}</span>`:h)((entry(r)?[r]:segs(r)).map(w=>entry(w)?`<span class="zh zc" lang="zh-CN" data-chr="${w}" role="button">${w}</span>`:w).join('')));
const noteText=n=>`<div class="tabs ntab"><button data-nl="" aria-pressed="${!G.nen}" lang="zh-CN">中文</button><button data-nl="1" aria-pressed="${!!G.nen}">English</button></div><div class="ntx">${n.p.map(([z,e])=>G.nen?`<p>${mixed(e)}</p>`:`<p>${qz(z)}</p>`).join('')}</div>`;
const noteHead=n=>`<div class="nh"><span>${n.pic}</span><div><b>${qz(n.zh)}</b><small>${esc(n.en)}</small></div></div>`;
const noteQ=(n,said)=>`<div class="nq"><div class="say"><p>${qz(n.q[0])}</p><button class="en" data-en="${esc(n.q[1])}">EN</button></div><div class="two2">${[[true,'对'],[false,'不对']].map(([v,t])=>`<button class="tile ${said!=null&&v==n.q[2]?'good':said===v?'bad':''}" data-nq="${v?1:0}" lang="zh-CN">${t}</button>`).join('')}</div></div>`;
function noteCard(k,up){const n=CNOTE[k];return `<div class="ctop">${up?`<button class="cback" data-act="back" lang="zh-CN">‹ ${esc(cardName(up))}</button>`:''}<span class="tag">${esc(NSET_EN[n.sh])}</span></div>${noteHead(n)}<div class="nbody">${noteText(n)}</div>${noteQ(n)}
 <h4>Words</h4><div class="cs">${n.w.filter(w=>entry(w)).map(w=>rowOf(w,entry(w).py,lead(entry(w).en))).join('')}</div><div class="cfoot"></div><button class="cx" data-act="shut" aria-label="Close">${I.x}</button>`}
const cardName=k=>(RDI[k]?RDI[k].m:CNOTE[k]?CNOTE[k].zh:k).replace(/ /g,'');
/* An answer counts as reading the note and its key words. */
function judge(k,v){const n=CNOTE[k],ok=v==n.q[2];if(ok){G.nt=G.nt||{};G.nt[k]=1;const b=inBook;inBook=true;for(const w of n.w)if(DICT[w])usedP(w);inBook=b;need('mood',2)}save();return ok}
document.addEventListener('click',e=>{const l=e.target.closest('[data-nl]'),q=e.target.closest('#pop [data-nq]');
 if(l){e.stopPropagation();G.nen=l.dataset.nl?1:0;save();const k=l.closest('[data-note]')?.dataset.note||onCard;l.closest('.nbody').innerHTML=noteText(CNOTE[k])}
 else if(q&&CNOTE[onCard]){e.stopPropagation();const n=CNOTE[onCard],v=q.dataset.nq=='1';judge(onCard,v);q.closest('.nq').outerHTML=noteQ(n,v)}},true);
/* One note in a scene: read, then judge. */
const noteScene=k=>scene('note',async()=>{inBook=true;try{const n=CNOTE[k];art('pedia',null,n.pic);await tell(`${noteHead(n)}<div class="nbody" data-note="${k}">${noteText(n)}</div>`);ANS=n.q[2];
 const v=await ask(lineEn(n.q[0],n.q[1]),[['<span lang="zh-CN">对</span>',true,'tile'],['<span lang="zh-CN">不对</span>',false,'tile']],{cls:'pics words low'});judge(k,v);await mark(v==n.q[2],'',`<div class="nbody" data-note="${k}">${noteText(n)}</div>`)}finally{inBook=false}});
/* Once a day at most, after a visit: a note of this stage of life or an earlier one, fitting the place when there is one. */
const NPLACE={餐桌:/canteen|noodle|food|tea|rest|cafe|market/,旅行:/rail|way|signs|muse|metro|police|tour|photo/,身体:/clinic|hosp|pharm|gym|care/,'每天 的 生活':/park|post|shop|mall|b1|bank|news|home/,语言:/lecture|library|books|uni/,'人生 大事':/date|kin|zodiac/};
function noteTime(place){if(G.stage=='baby'||G.nday==G.d||window.noSuggest||$('scene').classList.contains('on')||$('sheet').classList.contains('on'))return;const a=ORDER.indexOf(G.stage),fit=k=>NPLACE[CNOTE[k].sh]?.test(place)?0:1,L=shuffle(NOTEK.filter(k=>!noteDone(k)&&!G.nseen?.[k]&&ORDER.indexOf(CNOTE[k].st)<=a)).sort((x,y)=>fit(x)-fit(y)||(CNOTE[y].st==G.stage)-(CNOTE[x].st==G.stage));
 if(!L.length)return;G.nday=G.d;G.nseen=G.nseen||{};G.nseen[L[0]]=1;save();return noteScene(L[0])}

/* ---------- everyday next to textbook ---------- */
const SPOKEN=PEDIA.talk.flatMap(t=>t.items.map(i=>({w:i[0].replace(/ /g,''),book:i[1],en:i[2],reg:i[3],tip:i[4],z:i[5],e:i[6],set:t.k})));
const REG={o:'everyday',n:'casual, more in the north',w:'internet slang',s:'written style'},TALKOF={},BOOKOF={};
for(const t of SPOKEN){TALKOF[t.w]=t;const b=t.book.replace(/ /g,'');if(!t.book.includes(' '))(BOOKOF[b]=BOOKOF[b]||[]).push(t)}
const regTag=t=>`<em class="reg ${t.reg}">${REG[t.reg]}</em>`,plainName=t=>t.reg=='s'?'Plain Chinese':'Textbook';
/* On the card of a word: its textbook form, or what people say instead of it, and the notes about it. */
const talkPart=k=>{const t=TALKOF[k],b=(BOOKOF[k]||[]).filter(x=>x.w!=k),n=NOTEOF[k]||[];return (t?`<h4>${plainName(t)}</h4><div class="tk1">${qz(t.book)}</div><p class="tip">${mixed(t.tip)} ${regTag(t)}</p>`:'')
 +(b.length?`<h4>People also say</h4><div class="cs">${b.map(x=>rowOf(x.w,DICT[x.w]?.[0]||'',x.en)).join('')}</div>`:'')
 +(n.length?`<h4>Culture</h4><div class="cs">${n.map(k=>`<div class="cr" data-chr="${k}" role="button" tabindex="0"><b>${CNOTE[k].pic}</b><span><span lang="zh-CN">${bare(CNOTE[k].zh)}</span> <i>${esc(CNOTE[k].en)}</i></span>${I.go}</div>`).join('')}</div>`:'')};
const talkRow=t=>`<div class="tk ${got(t.w)?'done':''}" data-chr="${esc(t.w)}" role="button" tabindex="0"><div><b lang="zh-CN">${esc(t.w)}</b><small lang="zh-CN">${bare(t.book)}</small></div><p>${esc(t.en)}</p></div>`;
const talkCard=t=>`<div class="reveal"><b>${qz(t.w)}</b><div class="py">${pyHTML(DICT[t.w][0])}</div><p>${esc(t.en)}</p></div><div class="tk1 mid">= ${qz(t.book)}</div><p class="tip mid">${mixed(t.tip)} ${regTag(t)}</p>${lineEn(t.z,t.e)}`;
/* Of one meaning, so never offered against each other. */
const ALIKE=['请勿 勿 严禁 谢绝','行 没问题 嗯嗯 好嘞 好滴 收到 都行 肯定的 随便 可不是嘛','不用了 算了 没门儿 再说吧 看情况','拜拜 先走了 回头见 慢走 88','哈喽 早 吃了吗 最近咋样 在吗','太棒了 牛 厉害 绝了 给力 666','谢啦 麻烦你了 辛苦了 太客气了','烦死了 郁闷 崩溃 无语 我的天 我去 糟了 吓我一跳'].map(x=>x.split(' ')),alike=(a,b)=>a.includes(b)||b.includes(a)||ALIKE.some(L=>L.includes(a)&&L.includes(b));
let talkSet=null;
const talkDue=L=>shuffle(L).map(t=>{const s=G.sk[t.w];return [!s||!s.ok?1:isDue(s)?0:2,t]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
/* Everyday words to their textbook form and back, or into a gap in what somebody says. */
ARCADE.slang={zh:'说 人 话',en:'Say it like people do',pic:'🗣️',async play(){const a=ORDER.indexOf(G.stage),N=8,pool=talkSet?SPOKEN.filter(t=>t.set==talkSet):SPOKEN.filter(t=>t.reg!='w'||a>1),L=talkDue(pool).slice(0,N);let n=0;
 for(const [i,t] of L.entries()){const kind=i%3,same=shuffle(SPOKEN.filter(x=>x.book!=t.book&&x.en!=t.en&&!alike(x.w,t.w))).sort((x,y)=>(y.set==t.set)-(x.set==t.set)).slice(0,14),Z=t.z.split(' '),at=Z.indexOf(t.w);art('game',null,'🗣️');let o,top,q;
  if(kind==0||kind==2&&at<0){const b=[...new Map(shuffle(same).map(x=>[x.book,x])).values()].slice(0,3);o=shuffle([t,...b]).map(x=>[zt(x.book.replace(/ /g,'')),x,'tile']);q=['哪个 意思 一样 ？','Which one means the same?'];top=`<div class="line">${qz(t.w)}</div>`}
  else{o=shuffle([t,...shuffle(same).slice(0,3)]).map(x=>[zt(x.w),x,'tile']);if(kind==1){q=t.reg=='s'?['牌子 上 怎么 写 ？','How is it written on a sign?']:['大家 平时 怎么 说 ？','What do people usually say?'];top=`<div class="line sm">${qz(t.book)}</div>`}
   else{q=['少 了 什么 ？','What is missing?'];const x=Z.slice(0,at).join(' '),y=Z.slice(at+1).join(' ');top=`<div class="say"><p>${x&&qz(x)}<span class="blank"></span>${y&&qz(y)}</p><button class="en" data-en="${esc(t.e)}">EN</button></div>`}}
  ANS=t;const x=await ask(hudline(qz(...q),`${i+1}/${L.length}`)+top,o,{cls:'opts zhs mid'}),ok=x==t;if(ok){n++;usedP(t.w)}else missP(t.w);await mark(ok,'',talkCard(t))}
 return {n,of:L.length,html:`<div class="tks">${L.map(talkRow).join('')}</div>`}}};
/* Messages: read what comes in and choose the reply that fits. */
ARCADE.chat={zh:'发 微信',en:'Text messages',pic:'💬',async play(){const a=ORDER.indexOf(G.stage),D=G.chn=G.chn||{},ix=PEDIA.chats.map((c,i)=>i),pool=ix.filter(i=>ORDER.indexOf(PEDIA.chats[i].st)<=Math.max(2,a)),i=shuffle(pool).sort((x,y)=>(D[x]||0)-(D[y]||0))[0],c=PEDIA.chats[i],head=`<h3>${qz(c.who)}</h3>`;const every=a<2?Infinity:a<4?3:a<7?2:1;let log='',n=0;const bub=(z,e,cl='')=>`<div class="bub ${cl}">${qz(z)}<button class="en" data-en="${esc(e)}">EN</button></div>`;
 for(const [j,[z,e,...R]] of c.L.entries()){art('phone');let x=null;/* some replies are typed, more of them with every stage */ if(j%every==every-1&&bare(R[0][0]).length<11&&R[0][0].split(' ').every(w=>!HAN.test(w)||G.sk[w])){const r=await askType(`<div class="chat">${head}${bub(z,e)}</div><div class="bub me say19">${esc(R[0][1])}</div>`,R[0][0],{other:true});if(r){if(r.ok)n++;log+=bub(z,e)+bub(...R[0],'me');await mark(r.ok,'',typedCard(R[0][0],r,R[0][1]),1);if(r.ok)await tell(typedCard(R[0][0],r,R[0][1]),'Next');continue}}
  ANS=R[0];x=await ask(`<div class="chat">${head}${log}${bub(z,e)}</div>`,shuffle(R).map(r=>[zt(r[0].replace(/ /g,'')),r,'tile']),{cls:'opts zhs'});const ok=x==R[0];if(ok){n++;for(const w of R[0][0].split(' '))if(TALKOF[w]&&DICT[w])usedP(w)}log+=bub(z,e)+bub(...R[0],'me');await mark(ok,'',`<div class="chat">${head}${ok?'':bub(z,e)+(x===NOPE?'':bub(...x,'me no'))}${log.slice(log.lastIndexOf(bub(...R[0],'me')))}</div>`)}
 D[i]=(D[i]||0)+1;save();return {n,of:c.L.length,html:`<div class="chat">${log}</div>`}}};
for(const [st,x] of Object.entries({teen:{court:'slang',park:'chat'},student:{wash:'chat'},travel:{air:'slang'},career:{old:'slang'},married:{feast:'slang',park:'chat'},parent:{sea:'chat',play:'slang'},retired:{club:'slang',garden:'chat'},grandparent:{feast:'slang',play:'chat'}}))Object.assign(HOSTS[st],x);

/* ---------- on the shelves of the book ---------- */
const nCard=(k,pic,zh1,en,n,of)=>`<button class="set ${n==of?'full':''}" ${k}><span>${pic}</span><b lang="zh-CN">${bare(zh1)}</b><small>${esc(en)}</small><i><u style="width:${n/of*100}%"></u></i></button>`;
const noteShelves=()=>`${taleShelf()}${radShelf()}${crudeShelf()}<h3>${qz('平时 怎么 说')} <span>Everyday Chinese</span></h3><div class="sets">${PEDIA.talk.map(t=>nCard(`data-talk="${t.k}"`,t.pic,t.zh,t.en,SPOKEN.filter(x=>x.set==t.k&&got(x.w)).length,t.items.length)).join('')}</div>
 ${regShelf()}<h3>${qz('礼貌 和 习惯')} <span>Manners and customs</span></h3><div class="sets">${nCard('data-man','🙇','你 怎么 做 ？','What would you do?',MANNER.filter(m=>G.man?.[m.k]).length,MANNER.length)}${NSETS.map(s=>nCard(`data-ns="${s.zh}"`,CNOTE[s.L[0]].pic,s.zh,NSET_EN[s.zh],s.L.filter(noteDone).length,s.L.length)).join('')}</div>`;
function talkPage(k){const t=PEDIA.talk.find(t=>t.k==k);page(`<h2>${t.pic} ${qz(t.zh)}</h2><p class="mute">${esc(t.en)}</p><button class="btn red wide" data-tplay="${k}">Play</button><div class="tks">${SPOKEN.filter(x=>x.set==k).map(talkRow).join('')}</div>`,bookHome)}
function notePage(sh){const s=NSETS.find(s=>s.zh==sh);page(`<h2>${CNOTE[s.L[0]].pic} ${qz(sh)}</h2><p class="mute">${esc(NSET_EN[sh])}</p><div class="tks">${s.L.map(k=>`<div class="nr ${noteDone(k)?'done':''}" data-chr="${k}" role="button" tabindex="0"><span>${CNOTE[k].pic}</span><div><b lang="zh-CN">${bare(CNOTE[k].zh)}</b><small>${esc(CNOTE[k].en)}</small></div></div>`).join('')}</div>`,bookHome)}
$('sheet').addEventListener('click',e=>{if(!inBook)return;const t=q=>e.target.closest(q);let b;if(b=t('[data-tale]'))talePage(+b.dataset.tale);else if(t('[data-man]')){closeAll();playGame('manners')}else if(b=t('[data-talk]'))talkPage(b.dataset.talk);else if(t('[data-rads]'))radPage();else if(b=t('[data-ns]'))notePage(b.dataset.ns);else if(b=t('[data-tplay]')){talkSet=b.dataset.tplay;closeAll();playGame('slang').finally(()=>{talkSet=null})}});
