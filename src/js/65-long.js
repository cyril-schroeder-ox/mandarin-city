/* ---------- longer texts, and saying things in one's own words ----------
   PEDIA.long: texts in paragraphs L [[who, zh, en]], about 70 characters from university on, 150 in the career and family stages, up to 280 in the last ones.
   A text is read, or heard, as a whole; then come questions on the whole of it, for some the order of events, and at the end something to tell oneself.
   PEDIA.own: stories in pictures and questions. What the player writes is not marked: an example stands beside it, with the words both have in common. */
const LONG9=PEDIA.long,OWN9=PEDIA.own,cut9=z=>(z.match(/[^。！？]+[。！？]?(?: ”)?/g)||[z]).map(s=>s.trim()).filter(s=>HAN.test(s));
const voices9=x=>{const W=[...new Set(x.L.flat().map(l=>l[0]).filter(Boolean))],V=W.length>2?['C','B','A']:['A','B'];return x.L.flat().map(([w,z])=>[z,w?V[W.indexOf(w)]:'A'])};
for(const x of LONG9){for(const [z,w] of voices9(x))SAID9.push(w=='A'?[z]:[w,z]);for(const z of cut9(x.tell[2]))SAID9.push([z])}
for(const x of OWN9)for(const z of cut9(x.tell[2]))SAID9.push([z]);
/* Several lines one after the other; tapping again stops. */
let run9=0;
async function sayAll(L,b){if(b?.classList.contains('on')){hush();run9++;b.classList.remove('on');return}const id=++run9;for(const o of document.querySelectorAll('[data-say9].on'))o.classList.remove('on');b?.classList.add('on');let on=true;for(const [z,w] of L){const P=/^\w:/.test(z)?[z]:await clips9(z,w,1)||[z];for(const x of P)if(on)on=await sayLine(x,w)&&id==run9&&!(b&&!b.isConnected);if(!on)break}if(id==run9)hush();b?.classList.remove('on')}
/* The lines stand on the button itself, so that one from an earlier page never reads out something else. */
const allBtn=L=>`<button class="ic" data-say9="${esc(JSON.stringify(L))}" aria-label="Listen">${I.spk}</button>`;
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-say9]');if(b)sayAll(JSON.parse(b.dataset.say9),b);else if(e.target.closest('[data-lt]')){const o=$('lt9');o.hidden=!o.hidden;e.target.closest('[data-lt]').classList.toggle('on',!o.hidden)}});

const longPage=x=>{const V=voices9(x);let i=0;return `<article class="lt9 ${x.t}">${x.L.map(p=>{const v=V.slice(i,i+=p.length);return `<section>${p[0][0]?p.map(([w,z,e])=>`<p><small>${qz(w)}</small> ${qz(z)}</p>`).join(''):`<p>${p.map(l=>qz(l[1])).join('')}</p>`}<span class="nb9">${allBtn(v)}${enBtn(p.map(l=>l[2]).join(' '))}</span></section>`}).join('')}</article>`};
const longHan=x=>x.L.flat().reduce((n,l)=>n+(l[1].match(/[\u4e00-\u9fff]/g)||[]).length,0);
/* The new words that matter most: those the questions and the example need first, then the others in the order of the text. */
function longWords(x,most=8){const core=new Set([...x.q.flatMap(q=>[q[0],...q[2].map(a=>a[0])]),...x.o.map(o=>o[0]),x.tell[0]].flatMap(z=>z.split(' '))),W=[...new Set(x.L.flat().flatMap(l=>l[1].split(' ')))].filter(w=>DICT[w]&&!readable(w)&&!sum9(w)&&!basic(w));return [...W.filter(w=>core.has(w)),...W.filter(w=>!core.has(w))].slice(0,most)}

/* Events in the order they happened: a wrong tap shows and waits for another try. */
async function askSeq(top,L){let left=shuffle(L.map((_,i)=>i)),on=[],slips=0;while(L.length>1&&left.every((v,i)=>v==i))left=shuffle(left);await meetIn9(L.map(o=>o[0]));
 while(left.length>1){ANS=on.length;const a=await ask(`${top}<h3 class="sq9">What happened ${on.length?'next':'first'}?</h3>${on.length?`<ol class="ol9">${on.map(i=>`<li>${qz(L[i][0])}</li>`).join('')}</ol>`:''}`,left.map(i=>[zt(plain(L[i][0])),i,'tile']),{cls:'opts zhs mid one9',cold:1});
  if(a==on.length){on.push(a);left=left.filter(i=>i!=a)}else{slips++;document.querySelector('#body .hit')?.classList.add('bad');await wait(700)}}
 ANS=null;await tell(`${top}<ol class="ol9 all9">${L.map(o=>`<li>${qz(o[0])} ${enBtn(o[1])}</li>`).join('')}</ol>`,'Next');return !slips}
const meetIn9=async Z=>{const W=[...new Set(Z.flatMap(z=>z.split(' ')))].filter(w=>DICT[w]&&!readable(w)&&!sum9(w));if(W.length)await firstMet(W)};

/* Free writing: the built-in pinyin input, or Chinese from the keyboard of the phone. Punctuation is written as such. */
const PUN9={',':'，','.':'。','?':'？','!':'！',';':'；',':':'：'};
function ownInput(e){if(e.target.id!='ime'||!IME?.free||e.isComposing)return;const v=e.target.value,m=/^(.*?)([,.?!;:，。？！；：、])\s*$/.exec(v);let took=false;
 if(HAN.test(v)){IME.got.push(...seg9(v.replace(/[,.?!;:]/g,c=>PUN9[c])));took=true}else if(m){IME.val=m[1];for(let k=0;IME.val&&k<9;k++){const c=typeCands(IME.val,IME)[0];if(!c)break;IME.got.push(c[0]);IME.val=pyKey(IME.val).slice(c[1])}IME.got.push(PUN9[m[2]]||m[2]);took=true}
 if(took){e.stopImmediatePropagation();e.target.value=IME.val='';imeShow();$('imeC').scrollTop=9999}}
$('body').addEventListener('input',ownInput,true);$('body').addEventListener('compositionend',e=>setTimeout(()=>ownInput({target:e.target,stopImmediatePropagation(){}}),0));
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-put]');if(b&&IME?.free){IME.got.push(b.dataset.put);imeShow();$('ime').focus({preventScroll:true})}});
$('body').addEventListener('pointerdown',e=>{if(e.target.closest('[data-put]'))e.preventDefault()});
const pans=P=>!P?.length?'':P.length<2?`<div class="pan9 one"><i>${P[0]}</i></div>`:`<div class="pan9">${P.map((p,i)=>`<i><b>${i+1}</b>${p}</i>`).join('')}</div>`;
const mine9=(t,cls='')=>`<div class="bub me own9 ${cls}">${mailText(t)}</div>`;
async function ownWords(t,{top='',pic=null}={}){const [q,qe,z,en,help]=t,key=bare(q),old=(G.own||[]).find(o=>o.k==key&&o.p==(pic?.join(' ')||'')),S=$('scene');S.classList.add('noart');let text='';
 try{IME={zh:'',alt:'',got:[],val:'',L:[],free:true};ANS=null;const p=ask(`${top}${pans(pic)}<div class="say own9q"><p>${qz(q)}</p>${enBtn(qe)}</div><div class="put9">${help.map(w=>`<button data-put="${w}" lang="zh-CN">${esc(w)}</button>`).join('')}</div><div class="ime9 free9"><div id="imeC" lang="zh-CN"></div><div class="imeI"><input id="ime" type="text" placeholder="Pinyin or Chinese" aria-label="Pinyin or Chinese" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></div><div id="imeL" lang="zh-CN"></div></div>`,[],{bar:'<button class="btn red wide" data-next>Compare</button>'});imeShow();const q9=IME;
  await p;if(q9.val&&q9.L[0])q9.got.push(q9.L[0][0]);text=q9.got.join('');IME=null;document.activeElement?.blur?.();
  const both=new Set(seg9(text).filter(w=>HAN.test(w)&&!basic(w)&&!'的 了 是 我 你 他 她 有 在 不 很 也 都'.split(' ').includes(w))),L=cut9(z).map(s=>[s,'A']);
  if(text){G.own=[{k:key,p:pic?.join(' ')||'',t:text,d:Date.now()},...(G.own||[]).filter(o=>o!==old)].slice(0,60);for(const w of both)if(G.sk[w])usedP(w);save()}
  await tell(`${top}<h3 class="sq9">An example</h3><div class="say ex9"><p>${z.split(' ').map(w=>both.has(w)?`<mark>${qz(w)}</mark>`:qz(w)).join('')}</p><span class="nb9">${allBtn(L)}${enBtn(en)}</span></div>${text?`<h3 class="sq9">Yours</h3>${mine9(text)}`:''}${old?`<h3 class="sq9">Last time</h3>${mine9(old.t,'old9')}`:''}`,'Next')}
 finally{IME=null;hush();S.classList.remove('noart')}return text}

const lng=()=>G.lng=G.lng||{},longOK=()=>{const a=ORDER.indexOf(G.stage);return LONG9.filter(x=>ORDER.indexOf(x.st)<=a)};
/* Not read yet first, the nearest stage first, and among those the one with the fewest strange words. */
const longNext=()=>{const D=lng(),a=ORDER.indexOf(G.stage);return longOK().map(x=>[(D[x.k]?.c||0)*1e3+(a-ORDER.indexOf(x.st))*60+strange(x.L.flat().map(l=>l[1]).join(' ')).length,x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1])};
async function longRead(x,ear){const name=qz(x.zh),S=$('scene'),bar9=hudline(name,`${x.pic}`);let n=0,of=0;S.classList.add('noart');
 try{const W=longWords(x);if(W.length)await firstMet(W);ANS=null;
  if(ear)await heard(voices9(x),()=>tell(bar9+earBox(),'Next'));else await tell(bar9+longPage(x),'Next');
  S.classList.add('noart');hush();const more=`<div class="lb9">${ear?allBtn(voices9(x)):''}<button class="en" data-lt>Text</button></div><div id="lt9" hidden>${longPage(x)}</div>`;
  for(const [i,[q,qe,A]] of x.q.entries()){of++;ANS=0;const top=`${bar9}<div class="say ask9"><p>${qz(q)}</p>${enBtn(qe)}</div>`,a=await ask(top+more,shuffle([0,1,2]).map(j=>[zt(plain(A[j][0])),j,'tile']),{cls:'opts zhs mid one9'});if(a===0)n++;hush();await mark(a===0,'',`${top}<div class="line sm">${qz(A[0][0])}</div>${more}`)}
  if(x.o.length){of++;if(await askSeq(bar9,x.o))n++}
  if(n>=of*.6)for(const w of new Set(x.L.flat().flatMap(l=>l[1].split(' '))))if(DICT[w]&&G.sk[w]&&taught(w))usedP(w);
  const d=lng()[x.k]=lng()[x.k]||{c:0};d.c++;d.n=n;d.of=of;if(ear)d.e=1;save();await ownWords(x.tell,{top:bar9})}
 finally{hush();S.classList.remove('noart')}return {n,of,text:`${n} of ${of} · ${longHan(x)} characters`}}
ARCADE.read={zh:'读 文章',en:'Longer texts',pic:'📰',ready:()=>ORDER.indexOf(G.stage)>2,async play(){const D=lng(),L=longNext().length?longNext():LONG9.slice(0,4);let x=L[0];const did=()=>D[x.k]?.c&&!D[x.k].e;
 for(;;){artH=0;art('game',null,x.pic);ANS=did()?'ear':'read';const v=await ask(`<div class="reveal"><b>${qz(x.zh)}</b>${enBtn(x.en)}<p>${longHan(x)} characters</p></div>`,[[qz('读','read'),'read'],[qz('听','listen'),'ear'],...(L.length>1?[[qz('别的 文章','other texts'),'more']]:[])],{menu:1});if(v!='more')return longRead(x,v=='ear');
  ANS=L[0];x=await ask('',L.map(y=>[`<span class="pt mid">${y.pic}</span>${zt(plain(y.zh))}${D[y.k]?'<i class="tick8">✓</i>':''}`,y,'tile']),{cls:'pics apps9',menu:1})}}};
ARCADE.own={zh:'用 自己 的 话 说',en:'In your own words',pic:'💬',ready:()=>ORDER.indexOf(G.stage)>0,async play(){const D=G.owd=G.owd||{},a=Math.max(1,ORDER.indexOf(G.stage)),x=OWN9.filter(y=>ORDER.indexOf(y.st)<=a).map((y,i)=>[(D[bare(y.zh)]||0)*100+(a-ORDER.indexOf(y.st))*3+Math.random(),y]).sort((p,q)=>p[0]-q[0])[0][1],k=bare(x.zh);
 await meetIn9(x.tell[4]);const t=await ownWords(x.tell,{top:hudline(qz(x.zh),''),pic:x.pic}),n=(t.match(/[\u4e00-\u9fff]/g)||[]).length;D[k]=(D[k]||0)+1;save();return {n:n?3:2,of:3,text:n?`${n} characters written`:'Compared'}}};
for(const [s,x] of Object.entries({kid:{home:'own'},teen:{school:'own',home:'own'},student:{library:'read',dorm:'own read',lecture:'read'},travel:{rail:'read',cafe:'own',home:'own read'},job:{home:'read',b1:'read',noodle:'own'},career:{office:'read own',home:'read',date:'own'},married:{home:'read',kin:'own',food:'own'},parent:{school:'read',home:'read own'},retired:{news:'read',garden:'own',uni:'read'},grandparent:{books:'read',kinder:'own',photo:'own read'}}))for(const p in x)for(const k of x[p].split(' '))HOSTS[s][p]=k;
