/* ---------- the course: every day teaches to say something new ----------
   PEDIA.course, in its order for everybody: {k, can "I can …", zh, z the pattern, pat goes deeper later, t how it works, w words, s sentences [zh, en, other order],
   m the pattern within the first one, at/who/pic/d the closing scene}. A goal is the first half of the new words of a day: its words, the pattern, sentences built from
   its parts, a short scene that needs them. G.co: goals reached {k: day}, G.coi: the one begun {k, i}, G.sn: its sentences in the spaced revision, under § + sentence. */
const CO9=PEDIA.course,COK=Object.fromEntries(CO9.map(g=>[g.k,g])),SNK=Object.fromEntries(CO9.flatMap(g=>g.s.map(s=>['§'+s[0],{z:s[0],e:s[1],alt:s[2],g}])));
G.co=G.co||{};G.sn=G.sn||{};
/* The same said to the player. */
const you8=(t,big)=>{const s=t.replace(/\bI\b/g,'you').replace(/\bme\b/g,'you').replace(/\bmy\b/g,'your').replace(/\bmyself\b/g,'yourself');return big?s[0].toUpperCase()+s.slice(1):s};
const coNext=()=>COK[G.coi?.k]&&!G.co[G.coi.k]?COK[G.coi.k]:CO9.find(g=>!G.co[g.k]),coWords=g=>g?[...new Set([...g.w,...g.s.flatMap(s=>s[0].split(' ')),...g.d.flatMap(d=>d[0]=='>'?d[1].split(' '):[])])].filter(unmet8):[];
/* A pattern whose goal is still to come waits for it. */
const coWait=k=>CO9.some(g=>g.pat==k&&!G.co[g.k]);
const senDue=()=>Object.keys(G.sn).filter(k=>SNK[k]&&isDue(G.sn[k])).sort((a,b)=>G.sn[a].due-G.sn[b].due);
const say8c=(z,e,cls='')=>`<div class="say ${cls}"><p>${qz(z)}</p><div class="py">${pyWords(z.split(' '))}</div><span class="nb9"><button class="ic" data-line="${plain(z)}" data-who="A" aria-label="Listen">${I.spk}</button>${e===undefined?'':enBtn(e)}</span></div>`;
const tell8c=e=>`<div class="pat9q co9q"><div class="bub me say19">${esc(e)}</div></div>`;
/* Tiles that do not belong: other words of the day, or of the sentence's own kind. */
const extra8c=(z,g,n)=>shuffle([...new Set([...g.w,...g.s.flatMap(s=>s[0].split(' '))])].filter(w=>DICT[w]&&!z.split(' ').includes(w)&&readable(w))).slice(0,n);
const coCard=g=>`<div class="path9"><small>${esc('I can '+g.can)}</small><b lang="zh-CN">${zt(g.z)}</b></div><div class="say pat9s"><p>${g.s[0][0].split(' ').map(w=>g.m.join(' ').includes(w)&&HAN.test(w)?`<mark>${qz(w)}</mark>`:HAN.test(w)?qz(w):w).join('')}</p><div class="py">${pyWords(g.s[0][0].split(' '))}</div><span class="nb9"><button class="ic" data-line="${plain(g.s[0][0])}" data-who="A" aria-label="Listen">${I.spk}</button></span><i>${esc(g.s[0][1])}</i></div>${g.t.map(t=>`<p class="patx9">${mixed(t)}</p>`).join('')}`;
/* Words on their own first, four at a time, each group asked at once. */
async function learn8c(W,top){for(let i=0;i<W.length;i+=GRP9){const L=W.slice(i,i+GRP9),miss=new Set();for(const w of L){if(taught(w))continue;ANS=null;if(!G.mute)speak(w);await tell(top+card(w));if(quit9)return;if(stageWords().includes(w)){met(w);G.sk[w].in=1;G.fresh=(G.fresh||0)+1}else teach(w)}save();
  const Q=shuffle(L);while(Q.length){const w=Q.shift(),{right,show}=await tileAsk(w,false,top,miss);save();if(right){$('body').innerHTML=top+show;await dwell(w)}else{miss.add(w);Q.push(w);await tell(top+show)}if(quit9)return}}}
/* One sentence from its English; what is wrong is shown beside what is right. */
async function build8c(x,top,more=[]){const r=await askOrder(top,{z:x.z,alt:(x.alt||'').replace(/\//g,'|')},more);if(r.ok)for(const w of new Set(x.z.split(' ')))if(DICT[w]&&G.sk[w])usedP(w);sayEnd9(x.z,r.ok);return r}
async function coDay(g,label='Go on'){const I9=G.coi=G.coi?.k==g.k?G.coi:{k:g.k,i:0};save();const step=n=>{I9.i=n;save()},hud9=(i,n)=>`<div class="score co8h"><span>${qz(g.zh)}</span><span>${i}/${n}</span></div>`,head=`<div class="score co8h"><span>${qz(g.zh)}</span><span></span></div>`;$('scene').classList.add('noart');
 try{if(!I9.i){const W=coWords(g);ANS=null;await ask(`<div class="reveal hello10 co9"><small>${qz('今天 学 说','Today')}</small><h2>${esc(you8(g.can,1))}</h2><b lang="zh-CN">${qz(g.zh)}</b></div>${W.length?chips(W):''}`,[],{bar:'<button class="btn red wide" data-next>Start</button>'});await learn8c(W,head);if(quit9)return false;step(1)}
  if(I9.i==1){ANS=null;if(!G.mute)speak(plain(g.s[0][0]));await tell(coCard(g),'Next');if(quit9)return false;const L=g.s.slice(1).map((s,i)=>[s,i]),n=L.length;let done9=0;const bad=new Set();
   while(L.length){const [s,i]=L.shift(),x={z:s[0],e:s[1],alt:s[2]},r=await build8c(x,hud9(done9+1,n)+tell8c(s[1]),extra8c(s[0],g,i<1?0:i<3?1:2));if(quit9)return false;
    if(r.ok){done9++;$('body').innerHTML=hud9(done9,n)+say8c(s[0]);await dwell(s[0])}else{if(!bad.has(i))L.splice(Math.min(1,L.length),0,[s,i]);else done9++;bad.add(i);await tell(say8c(s[0],s[1])+(r.got?`<p class="also9">✗ ${zt(r.got)}</p>`:'')+(bad.size<2?`<p class="patx9">${mixed(g.t[0])}</p>`:''),'Next')}if(quit9)return false}
   for(const [k,x] of Object.entries(SNK))if(x.g==g&&!G.sn[k]){G.sn[k]={lv:0,f:Date.now()};setLv(G.sn[k],1)}step(2)}
  /* The scene. A wrong answer is put right by the other one, then it goes on. */
  ANS=null;$('scene').classList.remove('noart');artH=0;art('wall',LOOKS[g.who]?g.who:null,g.pic);await tell(`<div class="line sm co9s">${esc(g.at)}</div>`,'Start');if(quit9)return false;let last='';$('scene').classList.add('noart');
  for(const [i,[k,z,e,alt]] of g.d.entries()){if(k=='<'){last=talk(g.who,z,e);if(!G.mute)sayLine(z,g.who);if(i==g.d.length-1){$('scene').classList.remove('noart');artH=0;art('wall',LOOKS[g.who]?g.who:null,g.pic);await tell(last,'Next')}}
   else{const x={z,e,alt},r=await build8c(x,last+tell8c(e),extra8c(z,g,2));if(quit9)return false;if(r.ok){$('body').innerHTML=last+say8c(z);await dwell(z)}else await tell(last+say8c(z,e)+(r.got?`<p class="also9">✗ ${zt(r.got)}</p>`:''),'Next')}if(quit9)return false}
  G.co[g.k]=dkey(0);delete G.coi;dayMark();need('mood',8);save();const n=CO9.filter(g=>G.co[g.k]).length;$('scene').classList.add('noart');ANS=null;
  await tell(`<div class="reveal hello10 co9"><small>${n} / ${CO9.length}</small><h2>You can now ${esc(you8(g.can))}</h2></div>${say8c(g.s[0][0],g.s[0][1])}`,label);return true}finally{$('scene').classList.remove('noart')}}

/* ---------- whole sentences in the revision ----------
   Those of the course have cards of their own. A word that sits is more and more often asked for within a sentence, made only of words already met. */
let POOL8=null;const pool8=()=>{if(!POOL8){POOL8={};for(const x of [...Object.values(SNK),...SENT9.map(s=>({z:s.z,e:s.e,alt:(s.alt||'').replace(/\|/g,'/')}))]){const W=x.z.split(' ').filter(w=>HAN.test(w));if(W.length>2&&W.length<9)for(const w of new Set(W))(POOL8[w]=POOL8[w]||[]).push(x)}}return POOL8};
const inSen=w=>shuffle((pool8()[w]||[]).filter(x=>!strange(x.z).length))[0],senShare=()=>G.rset.sn/100;G.rset.sn??=40;
const senFor=W=>{const p=senShare(),o={};if(p)for(const w of W)if((G.sk[w]?.lv||0)>1&&Math.random()<Math.min(1,p*(.5+.25*G.sk[w].lv))&&inSen(w))o[w]=1;return o};
async function senAsk(k,top,missed,flash){const M=again8(missed),x=SNK[k]||(M[k]=M[k]?.z?M[k]:inSen(k));if(!x)return tileAsk(k,false,top,missed);if(flash&&SNK[k])return senFlash(k,x,top,missed);
 const lv=item(k)?.lv||0,r=await build8c(x,top+tell8c(x.e),x.g?extra8c(x.z,x.g,Math.min(2,lv)):[]);if(!missed.has(k)||!r.ok)graded(k,r.ok);return {right:r.ok,show:say8c(x.z,r.ok?undefined:x.e)+(r.ok||!r.got?'':`<p class="also9">✗ ${zt(r.got)}</p>`)}}
/* Both sides alike, as with the words. */
async function senFlash(k,x,top,missed){const zh=Math.random()<.4,hid=(h,on)=>`<div${on?'':' class="later8"'}>${h}</div>`,side=b=>`${top}<div class="cue fc9 fl8 sf8"${b?'':' data-turn'}>${hid(`<p class="z8c" lang="zh-CN">${qz(x.z)}</p>`,b||zh)}${hid(`<div class="py">${pyWords(x.z.split(' '))}</div><button class="ic" data-line="${plain(x.z)}" data-who="A" aria-label="Listen">${I.spk}</button>`,b)}${hid(`<p class="e8c">${esc(x.e)}</p>`,b||!zh)}</div>`;
 $('scene').classList.add('noart');ANS=null;await ask(side(0),[],{bar:'<button class="btn red wide" data-next>Show answer</button>',menu:1});ANS=true;const p=ask(side(1),[[known9(),false,'tile'],[knew9(),true,'tile']],{cls:'say2',menu:1,cold:1});if(!G.mute)speak(plain(x.z));const right=await p;cand9=null;hush();if(!missed.has(k)||!right)graded(k,right);if(right)for(const w of new Set(x.z.split(' ')))if(DICT[w]&&G.sk[w])usedP(w);return {right}}

/* ---------- what I can say ----------
   In the journal: the goals reached, each to look up and to do again, and the next one, open at any time. */
const canList=(L,n=0)=>L.map(g=>`<button class="pgo9 can9" data-can="${g.k}"><b lang="zh-CN">${zt(plain(g.s[n][0]))}</b><small>${esc('I can '+g.can)}</small></button>`).join('');
$('bbk').addEventListener('click',()=>{const v=$('sheet').querySelector('.voice9');if(!v)return;const n=CO9.filter(g=>G.co[g.k]).length;v.insertAdjacentHTML('beforebegin',`<div class="row"><div>${qz('我 会 说','what I can say')}<span class="pr">${n} / ${CO9.length}</span></div><button class="go" id="jcan" aria-label="Go">${I.go}</button></div>`);$('jcan').addEventListener('click',openCan)});
function openCan(){sheet('','tall');const list=()=>{const n=coNext(),D=CO9.filter(g=>G.co[g.k]);page(`<h2>${qz('我 会 说')} <span class="mute">What I can say</span></h2>${n?`<div class="next9c"><small>Next</small><b>${esc(you8(n.can,1))}</b><button class="btn red wide" data-can1="${n.k}">Start</button></div>`:''}${canList([...D].reverse())}`)};canBack=list;list()}
let canBack=null;
/* A new life says its first sentence as soon as it has a few words. */
const coFirst=()=>!window.noSuggest&&G.stage=='baby'&&!G.coi&&!Object.keys(G.co).length&&!five().co&&!$('scene').classList.contains('on')&&!$('sheet').classList.contains('on')&&knownN()>3;
const playCan=k=>scene('today',()=>coDay(COK[k],'OK'));
$('sheet').addEventListener('click',e=>{const a=e.target.closest('[data-can1]'),b=e.target.closest('[data-can]');if(a){closeAll();playCan(a.dataset.can1)}else if(b){const g=COK[b.dataset.can];page(coCard(g)+g.s.slice(1).map(s=>say8c(s[0],s[1])).join('')+`<button class="btn red wide" data-can1="${g.k}">Practise again</button>`,canBack)}});
/* At the end of a stage: what one can say by now. */
const canSay=()=>{const L=CO9.filter(g=>G.co[g.k]);return L.length?`<h3>What you can say now</h3><ul class="cans9">${L.slice(-8).map(g=>`<li>${esc(you8(g.can,1))}</li>`).join('')}</ul>${L.length>8?`<p class="mute">and ${L.length-8} more</p>`:''}`:''};
