/* ---------- Chinese text and look-ups ---------- */
/* Text with spaces between words → tappable words. en is the English; expressions with one go into the journal. */
/* Words stay whole at the end of a line, also in a text without spaces. words8() makes the letters smaller where a tile is too narrow. */
/* A number keeps the character after it, 5 月. Streets that are no entries but are read as one. */
const ONE8=/(\u548c\u5e73\u8def|\u4e2d\u5c71\u8def)/;
function whole8(t){if(/[<&]/.test(t))return t;if(/\d[\u4e00-\u9fff]/.test(t)&&t.length>4)return t.split(/(\d+[\u4e00-\u9fff])/).map(x=>/^\d+[\u4e00-\u9fff]$/.test(x)?`<span class="nb8">${x}</span>`:whole8(x)).join('');const H=t.match(/\p{Script=Han}+/gu)||[],all=H.join('');if(all.length<2)return t;const W=all.length<5?H:SPLIT.has(all)?SPLIT.get(all).split(' '):H.flatMap(k=>DICT[k]&&k.length<5?[k]:k.split(ONE8).filter(Boolean).flatMap(x=>ONE8.test(x)?[x]:segs(x)));let out='',at=0;for(const w of W){if(w.length<2||w.length>4||!HAN.test(w))continue;const i=t.indexOf(w,at);if(i<0)continue;out+=t.slice(at,i)+`<span class="nb8">${w}</span>`;at=i+w.length}return out+t.slice(at)}
/* The questions that stand over many games. Whoever says one without its English gets it from here, so that each has its EN button. */
const EN8=Object.fromEntries([['找 一样 的','Find the same one.'],['写 的 是 什么','What does it say?'],['找 拼音','Find the pinyin.'],['找 反义词','Find the opposite.'],['去 哪 一 家','Which one do you go to?'],['你 想 去 哪儿','Where would you like to go?'],['过 哪个 节','Which festival shall we celebrate?'],['听 哪个 故事','Which story would you like to hear?'],['扔 到 哪里','Which bin does it go into?'],['哪 个 标题 对','Which headline is right?'],['你 去 哪 一 站','Which station are you going to?'],['去 哪里','Where do you go?'],['宝藏 在 哪里','Where is the treasure?'],['今天 吃 得 很 好','We ate well today.']].map(([z,e])=>[z.replace(/ /g,''),e]));
function zh(s,en){en??=EN8[s.replace(/[ 。！？]/g,'')];metEx(s,en);return `<span class="zh" lang="zh-CN"${en?` data-tr="${esc(en)}"`:''}>`+glue8(s.split(' ').map((w,i,S)=>{if(!DICT[w]){if(HAN.test(w))console.warn('no entry: '+w);return (/^[a-z]/i.test(w)&&/[a-z]$/i.test(S[i-1]||'')?' ':'')+esc(w)}met(w);return `<span class="z ${isNew(w)?'new':''}" data-w="${esc(w)}"${w.length>4?' style="white-space:normal"':''}>${w.length>4?whole8(w):esc(w)}</span>`}),s.split(' '))+'</span>'}
/* A number of several words, 十 五, is one at the end of a line too. */
const NUM8=/^[\u4e00\u4e8c\u4e24\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341\u767e\u5343\u4e07\u96f6]$/,glue8=(H,W)=>{let o='';for(let i=0;i<H.length;){let n=i;while(n<H.length&&NUM8.test(W[n]))n++;if(n-i>1&&n-i<6){o+=`<span class="nb8">${H.slice(i,n).join('')}</span>`;i=n}else o+=H[i++]}return o};
const tone=s=>{const n=s.normalize('NFD');return /\u0304/.test(n)?1:/\u0301/.test(n)?2:/\u030c/.test(n)?3:/\u0300/.test(n)?4:5};
/* The syllables of a word stay together at the end of a line (GB/T 16159 would want a hyphen between them); of a row of words, each word. */
const pyLong=p=>p.split(/\s+/).map(s=>`<span class="t${tone(s)}">${esc(s)}</span>`).join(' ');
const pyHTML=p=>{const n=p.split(/\s+/).length;return n>1&&n<5?`<span class="pw8">${pyLong(p)}</span>`:pyLong(p)};
const pyWords=(ws,p=pyRow(ws))=>{const S=p.split(/\s+/),L=ws.map(w=>DICT[w]?.[0]||CHARS[w]?.[0]||'').filter(Boolean).map(y=>y.split(/\s+/).length);if(L.length<2||L.reduce((a,b)=>a+b,0)!=S.length)return pyHTML(p);return L.map(n=>pyHTML(S.splice(0,n).join(' '))).join(' ')};
const LOOK=5;
/* Characters with two readings, by what stands around them (data/readings.txt); everywhere else the reading of the word card holds. */
const READ9=__READ9__.map(([p,r])=>[new RegExp(r,'g'),p]);
/* t: the text, py: its syllables, one for each character. */
function pyFix(t,py){const at=[],cs=t.split('');let n=0;for(const c of cs)at.push(/[\u4e00-\u9fff]/.test(c)?n++:-1);if(n<2)return py;const S=py.split(/([\s\u00a0'’·,，/]+)/);if((S.length+1)/2!=n||S.some(x=>!x))return py;let hit=0;
 for(const [r,p] of READ9)for(const m of t.matchAll(r)){const i=at[m.index];if(i>=0&&S[2*i].toLowerCase()!=p){S[2*i]=p;hit=1}}
 for(let x=0;x<cs.length;x++)if(at[x]>=0&&(cs[x]=='\u4e00'||cs[x]=='\u4e0d')){const i=2*at[x],y=yiBu(cs[x],S[i].toLowerCase(),cs[x-2]==cs[x]?'':cs[x-1],at[x+1]>=0?cs.slice(x+1,x+4).join(''):'',S[i+2]);if(y!=S[i].toLowerCase()){S[i]=/^\p{Lu}/u.test(S[i])?y[0].toUpperCase()+y.slice(1):y;hit=1}}return hit?S.join(''):py}
/* 一 and 不 are written with the tone they have beside the next syllable: yí gè, yì tiān, bú huì. As a figure or at the end, 一 stays yī. */
function yiBu(c,y,prev='',next,ny){if(!next)return y;const twice=prev&&prev==next[0];if(c=='\u4e0d')return y=='bu'?y:twice?'bu':tone(ny||'')==4?'b\u00fa':'b\u00f9';
 if(!/^y[\u012b\u00ed\u00ec]$/.test(y)||/[\u3007\u96f6\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341\u7b2c\u521d\u4e24]/.test(prev)||/^(?:[\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u3007\u96f6]|\u6708(?!\u4eba)|\u53f7|\u697c|\u5e74\u7ea7|\u7b49\u5ea7|\u7b49\u5956)/.test(next))return y=='yi'?y:'y\u012b';return twice?'yi':tone(ny||'')>3?'y\u00ed':'y\u00ec'}
/* What is said for two third tones in a row: the first becomes a second tone. The card and the pinyin keep the written tone, as in every dictionary.
   Of three in one word the first two change, unless the last two belong together (小老虎). Gives null when nothing changes. */
const UP8={'\u01ce':'\u00e1','\u011b':'\u00e9','\u01d0':'\u00ed','\u01d2':'\u00f3','\u01d4':'\u00fa','\u01da':'\u01d8'},up8=s=>s.replace(/[\u01ce\u011b\u01d0\u01d2\u01d4\u01da]/,c=>UP8[c]);
function say3(k,py){const S=py.normalize('NFC').split(' '),T=S.map(tone),c=[...k];let hit=0;if(S.length!=c.length)return null;for(let i=S.length-2;i>=0;i--)if(T[i]==3&&T[i+1]==3){S[i]=up8(S[i]);T[i]=2;hit=1}else if(T[i]==3&&T[i+1]==2&&tone(py.split(' ')[i+1])==3&&DICT[c[i]+c[i+1]]&&!DICT[c.slice(i+1,i+3).join('')]){S[i]=up8(S[i]);T[i]=2}return hit?S.join(' '):null}
/* On the card of a word: the tone a character has by itself, and why it is another one here. */
function said8(k,py){const S=py.split(' '),c=[...k],out=[],three=say3(k,py);if(three)out.push(`Spoken <span class="py">${pyHTML(three)}</span><br>Two third tones in a row: the first is said as a second tone.`);if(S.length==c.length)for(const [i,x] of c.entries()){const own=x=='\u4e00'?'y\u012b':x=='\u4e0d'?'b\u00f9':'',y=S[i].toLowerCase();if(own&&y!=own&&tone(y)<5){out.push(`<span lang="zh-CN">${x}</span> is <span class="py">${pyHTML(own)}</span> by itself and <span class="py">${pyHTML(y)}</span> before ${tone(y)==2?'a fourth tone':'the other tones'}.`);break}}
 return out.length?`<div class="said8">${out.join('<br>')}</div>`:''}
for(const w in DICT)if(w.length>1&&/[\u4e00\u4e0d]/.test(w))DICT[w][0]=pyFix(w,DICT[w][0]);
/* The reading of words in a row, such as a sentence. */
const pyRow=ws=>pyFix(ws.filter(w=>!HAN.test(w)||DICT[w]||CHARS[w]).join(''),ws.map(w=>DICT[w]?.[0]||CHARS[w]?.[0]||'').filter(Boolean).join(' '));

/* ---------- word cards ----------
   Tap any Chinese for its card: meaning first, then other senses, what it is made of, a sentence and common expressions.
   Everything on a card opens its own card (expression, word, character, part), with a way back. data/cards.json comes from cards.mjs. */
const XC=__CARDS__;let trail=[],onCard=null;
const entry=k=>{if(CNOTE[k])return {k,py:'',en:CNOTE[k].en,kind:'note'};if(RDI[k])return RDK(k);if(DICT[k])return {k,py:DICT[k][0],en:DICT[k][1],kind:'word'};const x=G.ex[k];if(x)return {k,py:pyRow(k.split(' ')),en:x.en,kind:'Expression',ws:k.split(' ').filter(w=>HAN.test(w))};if(XC.p[k])return {k,py:pyFix(k,XC.p[k][0].replace(/\u00a0/g,' ')),en:XC.p[k][1],kind:'Expression'};
 const c=CHARS[k]||XC.c[k];if(c&&c[0])return {k,py:c[0],en:c[1],kind:'char'};return XC.m[k]?{k,py:'',en:XC.m[k],kind:'part'}:RDK(k)};
const lead=(t,n=2)=>t.replace(/\s*\([^()]*\)/g,'').split(/; ?/).filter(Boolean).slice(0,n).join('; ')||t;
/* The character as it is read inside this word: 好 in 爱好 is hào. */
const toneless=s=>s.normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').toLowerCase();
function charIn(c,w,py){const e=entry(c),i=[...w].indexOf(c),y=py.split(/\s+/)[i]||'';if(!e)return null;if(/[\u4e00\u4e0d]/.test(c))return e;/* its own tone; the change belongs to the word */if(y&&toneless(y)!='r'&&y.toLowerCase()!=e.py){const o=(XC.f[c]||[]).find(f=>f[0]&&f[0].toLowerCase()==y.toLowerCase());if(o)return {py:o[0],en:o[1].map(x=>x[0]).join('; ')};if(toneless(y)==toneless(e.py))return {py:y.toLowerCase(),en:e.en}}return e};
function segs(k){const cs=[...k],out=[];for(let i=0;i<cs.length;){let L=Math.min(4,cs.length-i);for(;L>1;L--){const x=cs.slice(i,i+L).join('');if(x!=k&&(DICT[x]||XC.p[x]))break}out.push(cs.slice(i,i+L).join(''));i+=L}return out}
const rowOf=(k,py,en)=>`<div class="cr${[...k.replace(/ /g,'')].length>3?' wd8':''}" data-chr="${esc(k)}" role="button" tabindex="0"><b lang="zh-CN">${esc(k.replace(/ /g,''))}</b><span>${py?`<span class="py">${pyHTML(py)}</span> `:''}<i>${esc(en)}</i></span>${I.go}</div>`;
/* Characters with a certain part, those met in words first. */
const kinOf=q=>{const has=Object.keys(XC.b).filter(c=>c!=q&&XC.b[c].split(' ').some(x=>x.split('=')[0]==q)),n=c=>Object.keys(G.sk).some(w=>w.includes(c))?0:DICT[c]||CHARS[c]?1:2;return has.map((c,i)=>[n(c)*1e4+i,c]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(x=>x[1])};
/* A sentence with the word in it: from the player's own journal, else from the game, else from the encyclopedia. */
let SIX=null;function sentOf(w){const own=Object.entries(G.ex).filter(([s])=>s!=w&&s.split(' ').includes(w)&&s.length>w.length+4).sort((a,b)=>Math.abs(a[0].length-22)-Math.abs(b[0].length-22))[0];if(own)return [own[0],own[1].en];if(SENT[w])return SENT[w];
 if(!SIX){SIX=new Map();const add=(z,e)=>{if(z&&e)for(const x of z.split(' '))if(HAN.test(x)){const o=SIX.get(x);if(!o||Math.abs(z.length-22)<Math.abs(o[0].length-22))SIX.set(x,[z,e])}};for(const v of Object.values(SENT))add(v[0],v[1]);for(const s of PEDIA.sets)for(const i of s.items)add(i[3],i[4])}
 const e=ENTRY[w];return e&&e[3]&&e[3].split(' ').includes(w)?[e[3],e[4]]:SIX.get(w)}
const usesOf=(k,skip=[])=>(XC.u[k]||'').split(' ').filter(x=>x&&!skip.includes(x));
const memory=k=>{const s=G.sk[k];return !s?'New':(s.lv||0)>=4?'Known':s.ok||s.lv?'Learning':'New'};
function cardHTML(k,up){if(CNOTE[k])return noteCard(k,up);if(RDI[k])return radPop(k,up);const e=entry(k),plainK=k.replace(/ /g,''),n=[...plainK].length,f=XC.f[k]||[],lv=XC.lv[k],pic=picOf(k),same=f.find(x=>!x[0]),other=f.filter(x=>x[0]);let made='';
 if(n>1){const L=e.ws||segs(plainK),L2=L.length>1&&L.some(x=>[...x].length>1)?L:[...plainK];made=[...new Set(L2)].filter(x=>x!=up&&HAN.test(x)).flatMap(x=>{const v=[...x].length>1?entry(x):charIn(x,plainK,e.py);return v?[rowOf(x,v.py,lead(v.en))]:[]}).join('')}
 else if(XC.b[k])made=XC.b[k].split(' ').map(q=>q.split('=')).filter(([q])=>q!=up).map(([q,py])=>radOwn(plainK,q)?radRow(radOwn(plainK,q),q):rowOf(q,'',[XC.m[q]||entry(q)?.en&&lead(entry(q).en)||'',py?`lends its sound, ${py}`:''].filter(Boolean).join(' · '))).join('');
 if(n==1)made+=radRows(plainK,made);
 const kin=e.kind=='part'||n==1&&RDF[k]?kinOf(k):[],u=usesOf(k,[up]).filter(entry),s=e.kind=='Expression'||e.kind=='part'?null:sentOf(k),about=ENTRY[k]?.[3]&&s?.[0]!=ENTRY[k][3]?ENTRY[k]:null,tell9=PEDIA.about[plainK];
 return `<div class="ctop">${up?`<button class="cback" data-act="back" lang="zh-CN">‹ ${esc(cardName(up))}</button>`:''}<span class="tag">${lv?`HSK ${lv>=7?'7–9':lv} · `:''}${e.kind=='word'?memory(k):e.kind=='char'?'Character':e.kind=='part'?'Character part':e.kind}</span></div>
 <div class="ph ${n>4?'long':''}"><b ${n==1&&own8(plainK)?'class="lit8" ':''}lang="zh-CN">${esc(plainK)}</b>${pic?`<span class="cpic">${pic}</span>`:''}${e.py?`<button class="ic" data-act="say" data-w="${esc(plainK)}" aria-label="Listen">${I.spk}</button>`:''}${n==1?ownBtn(plainK):''}</div>
 <div class="mean">${e.py?`<div class="py">${pyHTML(e.py)}</div>`:''}${n>1&&n<5?said8(plainK,e.py):''}<div class="m1">${esc(e.en)}</div>${same?`<div class="m2">${same[1].map(x=>esc(x[0])+(x[1]?` <small>${esc(x[1])}</small>`:'')).join('; ')}</div>`:''}${other.map(([py,L])=>`<div class="m2"><span class="py">${pyHTML(py)}</span> ${L.map(x=>esc(x[0])+(x[1]?` <small>${esc(x[1])}</small>`:'')).join('; ')}</div>`).join('')}</div>
 ${tell9?`<p class="ab9">${mixed(tell9)}</p>`:''}${GRAMW[k]?gram8(GRAMW[k]):''}
 ${made?`<div class="cs">${made}</div>`:''}
 ${talkPart(plainK)}${regPart(plainK)}
 ${kin.length?`<h4>Characters with it</h4><div class="cs">${kin.map(c=>rowOf(c,entry(c).py.split('/')[0],lead(entry(c).en.replace(/, /g,'; ')))).join('')}</div>`:''}
 ${s&&!GRAMW[k]?`<h4>In a sentence</h4><div class="say"><p>${qz(s[0])}</p><button class="en" data-en="${esc(s[1])}">EN</button></div>`:''}
 ${about?`<h4>About it</h4>${clue(about)}`:''}
 ${u.length?`<h4>Used in</h4><div class="cs">${u.map(x=>rowOf(x,entry(x).py,lead(entry(x).en))).join('')}</div>`:''}
 <div class="cfoot">${e.kind=='word'?`<button class="btn ghost" data-act="again">Practise</button><button class="btn ghost" data-act="known">I know this</button>`:''}</div><button class="cx" data-act="shut" aria-label="Close">${I.x}</button>`}
let shown=0;   // when the card came up: the second click of a double click must not close it again
function drawCard(k,cost){if(!onCard)shown=performance.now();onCard=k;$('pop').innerHTML=cardHTML(k,trail.at(-1))+(cost?`<div class="cost">+${cost} min</div>`:'');$('pop').classList.add('on');$('pop').scrollTop=0}
/* Only the word tapped in a text counts as looked up; going deeper on the card is free. */
function openWord(w){if(!entry(w))return;trail=[];let cost=0;if(DICT[w]){const k=G.sk[w]=G.sk[w]||{n:1,ok:0,lk:0,f:Date.now(),...(inBook?{p:1}:{})};const again=k.lk&&k.lk!=G.d||k.lt;
 if(again&&k.lk!=G.d&&!calm()&&!inBook){cost=LOOK;pass(LOOK)}k.lk=G.d;k.lt=1;setLv(k,0);
 if(!inBook&&isNew(w)&&!G.newd.includes(w))G.newd.push(w);save()}drawCard(w,cost);hist()}
function peek(k){if(!entry(k))return;if(entry(k).kind=='part'&&RDF[k])k=RDF[k][0].k;if($('pop').classList.contains('on')&&onCard)trail.push(onCard);else trail=[];drawCard(k);hist()}
const closeWord=()=>{$('pop').classList.remove('on');onCard=null;trail=[]};
/* One level up; false when the card is closed by it. */
const cardUp=()=>{if(!trail.length){closeWord();return}drawCard(trail.pop())};
document.addEventListener('click',e=>{const pop=e.target.closest('#pop'),c=e.target.closest('[data-chr]'),z=e.target.closest('[data-w].z');
 /* Anywhere beside the card closes it and presses nothing underneath: #shade lies over the rest of the screen. */
 if(e.target.id=='shade'){e.stopPropagation();if(performance.now()-shown>350)closeWord();return}
 if(c){e.stopPropagation();e.preventDefault();if(pop)peek(c.dataset.chr);else{closeWord();peek(c.dataset.chr)}return}
 if(z){e.stopPropagation();e.preventDefault();if(pop)peek(z.dataset.w);else openWord(z.dataset.w);return}
 const a=e.target.closest('[data-act]')?.dataset.act;if(a=='rad'){ownTurn(e.target.closest('[data-act]'));return}if(a=='say'){speak(e.target.closest('[data-act]').dataset.w);return}
 if(pop&&a){if(a=='back')cardUp();else if(a=='shut')closeWord();else if(DICT[onCard]){const s=G.sk[onCard]=G.sk[onCard]||{n:1,ok:0,lk:0,f:Date.now(),p:1};if(a=='known')setLv(s,5);else{setLv(s,0);s.due=Date.now()}save();const t=trail;drawCard(onCard);trail=t;const b=$('pop').querySelector(`[data-act="${a}"]`);b.classList.add('on')}return}
 if(!pop)closeWord()},true);
/* Sideways goes one card back; pulling down from the top closes it, the card following the finger. */
{const P=$('pop');let t0=null,down=0;const rest=()=>{P.style.transform='';down=0;t0=null};
 P.addEventListener('touchstart',e=>{t0=e.touches.length==1?[e.touches[0].clientX,e.touches[0].clientY,P.scrollTop<=0]:null;down=0;P.style.transform=''},{passive:true});
 P.addEventListener('touchmove',e=>{if(!t0||!t0[2])return;const t=e.touches[0],dx=t.clientX-t0[0],dy=t.clientY-t0[1];if(!down){if(Math.hypot(dx,dy)<8)return;if(dy<Math.abs(dx)){t0[2]=false;return}}if(e.cancelable)e.preventDefault();down=Math.max(1,dy);P.style.transform=`translateY(${down}px)`},{passive:false});
 P.addEventListener('touchend',e=>{if(!t0)return;const t=e.changedTouches[0],dx=t.clientX-t0[0],dy=t.clientY-t0[1],d=down;rest();if(d>90)closeWord();else if(!d&&Math.abs(dx)>70&&Math.abs(dy)<Math.abs(dx)/2)cardUp()},{passive:true});
 P.addEventListener('touchcancel',rest)}

/* ---------- speech ----------
   The game's own recordings (src/audio.py), kept on the device after the first opening so that they play without a connection.
   Until they are there: the reader's recordings if this device has them, else the device voice. */
const AUDIO=[['life-audio',new URL('audio/',location.href).pathname,''],['mgr-audio','/mandarin-reader/audio/','zh']];let aud=null;const AUX={},PK={};
const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,'0')};
/* Lines by their bare characters, see 51-listen.js. A letter before a line names who says it: B a man, C a boy. */
const LINES={};
async function clip(t,who=''){const l=!who&&!DICT[t]&&LINES[t.replace(/[^\u4e00-\u9fff]/g,'')];return await clip1(who?who+':'+t:l&&key9(l)==key9(t)?l:t)||(who||t[1]==':'?null:clip1('L:'+key9(t)))}
async function clip1(t){for(const [cache,dir,pre] of AUDIO)try{if(!window.caches||!await caches.has(cache))continue;const c=await caches.open(cache);if(!AUX[dir]){const r=await c.match(dir+'index.json');if(!r)continue;AUX[dir]=await r.json()}
 const e=AUX[dir].c[pre+fnv(t)];if(!e)continue;const f=dir+AUX[dir].packs[e[0]].f;if(!PK[f]){const r=await c.match(f);if(!r)continue;PK[f]=await r.blob()}return PK[f].slice(e[1],e[1]+e[2],'audio/webm')}catch(e){}return null}
/* The list is stored last: once it is there, every recording in it is. */
let tries9=0;/* a download that broke off goes on where it was, a little later each time */const retry9=()=>{if(++tries9<6)setTimeout(getAudio,tries9*30000)};
async function getAudio(){if(window.noAudio||!navigator.serviceWorker||!window.caches||!navigator.onLine||navigator.connection?.saveData)return;try{const [cache,dir]=AUDIO[0],r=await fetch(dir+'index.json',{cache:'no-cache'});if(!r.ok)return;const x=await r.clone().json(),c=await caches.open(cache);
 for(const p of x.packs)if(!await c.match(dir+p.f)){/* not while someone walks: storing them drops frames */while(moving||performance.now()-walked9<1500)await new Promise(r=>setTimeout(r,400));const q=await fetch(dir+p.f);if(!q.ok)return retry9();await c.put(dir+p.f,q)}await c.put(dir+'index.json',r);AUX[dir]=x;for(const k of await c.keys())if(!k.url.endsWith('index.json')&&!x.packs.some(p=>k.url.endsWith(p.f)))await c.delete(k);navigator.storage?.persist?.()}catch(e){retry9()}}
setTimeout(getAudio,4000);addEventListener('online',()=>setTimeout(getAudio,2000));
/* The player's own speed, for everything that is said. The pitch, and with it the tones, stays the same. */
let slow9=1;   // below 1 while a line is said again more slowly
const RATE=()=>(G.rate||.8)*slow9;
const dial=()=>`<label class="dial9">🐢<input type="range" min=".5" max="1.3" step=".05" value="${G.rate||.8}" aria-label="Speed"><b>${G.rate||.8}×</b></label>`;
document.addEventListener('input',e=>{if(!e.target.closest?.('.dial9'))return;G.rate=Math.round(e.target.value*20)/20;for(const d of document.querySelectorAll('.dial9')){d.lastChild.textContent=G.rate+'×';if(d.children[0]!=e.target)d.children[0].value=G.rate}if(aud)aud.playbackRate=G.rate;save()});
/* What was said lately. A right answer is not said again when it was heard in the same question or in the last half minute; Settings can make that always or never. */
const SAID8=new Map(),aKey8=t=>t.replace(/[^\u4e00-\u9fff0-9]/g,'');let asked9=[-1e9,-1e9];
const still8=L=>{const s=G.rset.sa||0;if(s)return s==2;const from=Math.min(asked9[0],performance.now()-3e4);return L.every(t=>{const k=aKey8(t);if(!k)return false;for(const [h,at] of SAID8)if(at>=from&&(h==k||k.length>1&&h.includes(k)))return true;return false})};
let spoke9=-1e9;   // when something was last said aloud
async function speak(t,who=''){spoke9=performance.now();if(SAID8.size>300)SAID8.clear();SAID8.set(aKey8(t),spoke9);const b=await clip(t,who)||who&&await clip(t);if(b){aud=aud||new Audio();aud.preservesPitch=true;aud.defaultPlaybackRate=RATE();if(aud.src)URL.revokeObjectURL(aud.src);aud.src=URL.createObjectURL(b);aud.playbackRate=RATE();await aud.play().catch(()=>{});return}
 if(t[1]==':')return; try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';u.rate=RATE();const v=speechSynthesis.getVoices().find(v=>/^zh[-_]CN/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}

const svg=(p,v=24)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${p}</svg>`;
const I={spk:svg('<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/>'),x:svg('<path d="M6 6l12 12M18 6L6 18" class="s"/>'),go:svg('<path d="M9 5l7 7-7 7" class="s"/>'),
 phone:svg('<path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 4v11h10V6H7z"/>'),bag:svg('<path d="M8 8V6a4 4 0 0 1 8 0v2h4l-1 14H5L4 8h4zm2 0h4V6a2 2 0 0 0-4 0v2z"/>'),book:svg('<path d="M5 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zm1 13a1.5 1.5 0 0 0 0 3h11v-3H6zM8 7v2h7V7H8z"/>'),
 food:svg('<path d="M3 11h18a9 9 0 0 1-6 8.5V21H9v-1.5A9 9 0 0 1 3 11zm5-8l1 6H7.5L6.5 3H8zm4 0l.5 6H11l-.3-6H12z"/>'),bolt:svg('<path d="M13 2L5 14h5l-1 8 9-13h-6l1-7z"/>'),heart:svg('<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1.5A5 5 0 0 1 22 8c0 4-3 7-10 13z"/>'),
 sun:svg('<circle cx="12" cy="12" r="5"/><path class="s" d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2"/>'),cloud:svg('<path d="M7 19a5 5 0 0 1-.5-10A6 6 0 0 1 18 9.5 4.8 4.8 0 0 1 17.5 19H7z"/>'),rain:svg('<path d="M7 15a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 6.5 4.3 4.3 0 0 1 17.5 15H7z"/><path class="s" d="M8 18l-1 3M13 18l-1 3M18 18l-1 3"/>'),wind:svg('<path class="s" d="M2 9h12a3 3 0 1 0-3-3M2 13h17a3 3 0 1 1-3 3M2 17h8a2 2 0 1 1-2 2"/>')};
