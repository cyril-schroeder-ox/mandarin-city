/* ---------- dominoes ----------
   Each stone has a reading or a meaning on its left half and a word on its right. The stone whose left half belongs to the word at the open end is next.
   The four stones in the hand stay there until they fit. Eight stones with pinyin, then a short train of two with English. */
const domHalf=(w,en)=>en?`<span class="${sense1(w).length>14?'sml':''}">${esc(sense1(w))}</span>`:`<span class="py ${DICT[w][0].length>9?'sml':''}">${pyHTML(DICT[w][0])}</span>`;
const sense1=w=>DICT[w][1].replace(/\s*\([^()]*\)/g,'').split(/; ?/)[0].trim()||DICT[w][1];
const stone=(a,b,en,c='')=>`<div class="dom ${c}">${a?domHalf(a,en):'<span></span>'}<b lang="zh-CN" class="${b.length>2?'w3':''}">${esc(b)}</b></div>`;
/* The table: the train so far, turning at the edge like a snake. */
ARTS.domino=(c,W,H,{train=[],en}={})=>{c.fillStyle='#2f7d55';c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<9;i++)c.fillRect(i*W/8,0,W/16,H);const n=3,gap=6,w=Math.min((W-24-gap*(n-1))/n,150),h=Math.min(44,(H-Math.max(64,pad8+6))/3-10),x0=(W-(w*n+gap*(n-1)))/2,y0=Math.max(58,pad8+8,(H-(h+10)*3)/2);
 train.forEach(([a,b],i)=>{const r=i/n|0,q=i%n,back=r%2,x=x0+(back?n-1-q:q)*(w+gap),y=y0+r*(h+10);rr(c,x,y+4,w,h,8,'#c9b88f');rr(c,x,y,w,h,8,i==train.length-1?'#fff':'#fffaf0');c.fillStyle='#c9b88f';c.fillRect(x+w/2-1,y+5,2,h-10);
  const put=(s,cx,sz,col,fam)=>{let z=sz;c.font=`700 ${z}px ${fam||FN}`;while(z>8&&c.measureText(s).width>w/2-8){z--;c.font=`700 ${z}px ${fam||FN}`}txt(c,s,cx,y+h/2+1,z,col,'center',fam||FN)},L=x+w*.25,R=x+w*.75;if(a)put(en?sense1(a):DICT[a][0],back?R:L,14,'#6d645c','system-ui,sans-serif');put(b,back?L:R,20,i==train.length-1?'#c8281f':'#241d1a')})};
ARCADE.domino={zh:'多米诺',en:'Dominoes',pic:'🎲',async play(){const LEN=[8,2],same=(a,b)=>DICT[a][0].toLowerCase()==DICT[b][0].toLowerCase()||!apart(sense1(a),sense1(b)),fits=w=>w.length<4&&HAN.test(w)&&DICT[w][0]&&DICT[w][0].length<15&&sense1(w).length<27;
 /* Known words, those due first; a beginner's list is filled up with new ones, which are shown before the game. */
 const W=[],add=L=>{for(const w of L)if(W.length<16&&fits(w)&&!W.some(x=>x==w||same(x,w)))W.push(w)};add(gameWords(40,w=>fits(w)&&readable(w)).filter(readable));add(shuffle(Object.keys(G.sk).filter(w=>DICT[w]&&readable(w))));const known=W.length;if(known<11)add(gameWords(40,fits));for(const w of W.slice(known)){ANS=null;await tell(card(w));teach(w)}
 let n=0,of=0,at=0;const seen=[];for(const [t,len] of LEN.entries()){const en=t==1,P=en?[...shuffle(W.slice(0,8)),...W.slice(8)]:W,chain=en?shuffle(P).slice(0,len+1):P.slice(0,len+1),rest=shuffle(W.filter(w=>!chain.includes(w))),deck=chain.slice(1).map((b,i)=>[chain[i],b]),train=[[null,chain[0]]];
  /* Stones that never fit keep the hand at four to the end. */
  const spare=rest.slice(0,3).map((w,i)=>[w,rest[(i+1)%rest.length]]).filter(s=>s[1]&&s[0]!=s[1]),hand=[];const draw=()=>{while(hand.length<4&&(deck.length||spare.length))hand.push(deck.length?deck.shift():spare.shift())};draw();
  while(train.length<=len){at++;of++;const w=train.at(-1)[1],right=hand.find(s=>s[0]==w);art('domino',null,{train:train.slice(),en});ANS=right;
   const s=await ask(hudline(qz('多米诺'),`${at}/${LEN[0]+LEN[1]}`)+stone(train.at(-1)[0],w,en,'end')+(at>1?'':how8('Tap the stone that begins with this word.')),shuffle(hand).map(x=>[stone(x[0],x[1],en),x,'tile']),{cls:'doms'}),ok=s==right;seen.push(w);if(ok){n++;usedP(w)}else missP(w);await mark(ok,'',duo(w,s[0]));
   hand.splice(hand.indexOf(right),1);train.push(right);draw()}
  art('domino',null,{train,en});await dwell('')}
 return {n,of,html:wordList(seen).replace(/class="z new"/g,'class="z"')}}};
for(const [st,x] of Object.entries({teen:{home:'domino'},retired:{home:'domino'}}))Object.assign(HOSTS[st],x);
