/* ---------- the radicals 部首 ----------
   All 214 of them, each with every form it takes: 水 is 氵 on the left and 氺 at the bottom. A few new ones come with the new words of a day, the most
   useful first, and return in the revision. Wherever one is shown or asked for, the label 部首 stands above it.
   data/radicals.json comes from radicals.py: n number, m main form, py reading, en meaning, nm [form, name, reading], nt note, c how many common
   characters stand under it, f [form, main/variant/traditional, place, examples], g characters whose meaning it gives away, written like examples, b what it is put together
   with, a the characters under it, i characters it can be seen in. An example is a character, the place of the radical in it (a capital when the radical
   carries the meaning). After the examples of a form: how far it lies from the middle, a character to take its picture from, and the box of the rest of
   that character. z: the outline of the radical in each example (radcut.py), o: by form, the same for all other characters with a card. G.rd: due dates by key. */
const RDATA=__RADS__,RDI={},RDF={},NRMAX=10;for(const r of RDATA){r.k='部'+r.n;RDI[r.k]=r;for(const f of r.f)(RDF[f[0]]=RDF[f[0]]||[]).push(r);r.Z={};for(const s of r.z.split(' '))if(s){const c=[...s][0];r.Z[c]=s.slice(c.length)}r.O={};for(const f in r.o)for(const s of r.o[f].split(' ')){const c=[...s][0];r.O[c]=f;r.Z[c]=r.Z[c]||s.slice(c.length)}const cut=(t,f)=>t.split(' ').filter(Boolean).map(s=>{const [c,p]=[...s];return {c,p:p.toLowerCase(),m:p!='-'&&p!=p.toLowerCase(),z:r.Z[c],f}});r.x=r.f.flatMap(f=>cut(f[3],f[0]));r.gx=cut(r.g,'')}
RDF['\u2ebc']=[RDI.部130];G.rd=G.rd||{};
const RDK=k=>{const r=RDI[k]||RDF[k]?.[0];return r?{k,py:r.py,en:r.en,kind:RDI[k]?'Radical':'part'}:null},radOf=c=>RDATA.find(r=>r.a.includes(c));
/* The radical a character stands under, when q is the part of it. */
const radOwn=(c,q)=>{const r=radOf(c);return r&&r.m!=c&&r.f.some(f=>f[0]==q)?r:null};
const radTag=()=>`<div class="rtag9"><span class="zh zc" lang="zh-CN" data-chr="部首" role="button">部首</span> Radical</div>`;
/* Where it hardly looks like itself. */
const HERE8={'\u51ac':'the two strokes at the bottom','\u624d':'hard to see today','\u6700':'hard to see today','\u7535':'the box with a longer middle stroke','\u7531':'the box with a longer middle stroke','\u7532':'the box with a longer middle stroke','\u7533':'the box with a longer middle stroke','\u738b':'without its dot','\u4e9a':'the line at the top and the one at the bottom','\u4e66':'the stroke with a bend','\u4e60':'the stroke with a bend','\u5de8':'the lines at the top, left and bottom','\u5e76':'the two lines and the stroke through them','\u5ddd':'with straight strokes','\u5df2':'almost the same shape','\u5df4':'almost the same shape','\u6bcd':'almost the same shape','\u91c7':'almost the same shape','\u897f':'almost the same shape','\u7529':'with a longer middle stroke'};
const radRow=(r,q=r.m,c='')=>`<div class="cr" data-chr="${r.k}" role="button" tabindex="0"><b lang="zh-CN">${q}</b><span><small class="rt9"><span lang="zh-CN">部首</span> Radical</small> <i>${esc(r.en)}${HERE8[c]?`; here ${HERE8[c]}`:''}</i></span>${I.go}</div>`;
/* On the card of a character: the radical it is, and the one it stands under when none of its parts named it. */
const radRows=(c,made)=>{const me=RDATA.find(r=>r.f.some(f=>f[0]==c&&f[1]!='t')&&r.m==c),r=radOf(c);return (me?radRow(me,c):'')+(r&&r!=me&&!made.includes(`data-chr="${r.k}"`)?radRow(r,(r.x.find(x=>x.c==c)||{f:r.O[c]||r.m}).f,c):'')};
/* The large character of a card: plain, with a button that colours its radical. */
const own8=c=>{const r=radOf(c);return r&&r.m!=c&&r.Z[c]||''};
const ownBtn=c=>own8(c)?`<button class="ic r8" data-act="rad" aria-pressed="false" aria-label="Show the radical" lang="zh-CN">部首</button>`:'';
function ownTurn(b){const on=b.getAttribute('aria-pressed')!='true',g=b.closest('.ph').querySelector('b');b.setAttribute('aria-pressed',on);g.classList.toggle('cut8',on);g.style.cssText=on?cut8(own8(g.textContent),1):''}
/* A form, in the place where it stands. */
const CORN8=[...Array(94)].map((_,i)=>String.fromCharCode(33+i)).filter(c=>!'\\<"\'`$&~|'.includes(c)).join('');
/* Strokes hang a little below the box; the picture is that much taller. */
/* A brighter red on the dark background. */
const dark8=()=>(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':''))=='dark',cut8=(z,bg)=>`--z:url(data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CORN8.length-1} ${(CORN8.length-1)*1.06}" preserveAspectRatio="none"><path fill="${G.rset.cb?'#d98200':bg&&dark8()?'#ff5b4d':'#c8281f'}" fill-rule="evenodd" d="${z.split('~').map(t=>'M'+t.replace(/../g,q=>CORN8.indexOf(q[0])+' '+(CORN8.indexOf(q[1])*(CORN8.indexOf(q[1])==CORN8.length-1?1.06:1))+' ')+'Z').join('')}"/></svg>`).replace(/[()']/g,q=>'%'+q.charCodeAt(0).toString(16))})`;
/* The form as it is printed in a character with it; a dashed box is where the rest of that character stands. */
const formBox=(f,big,at=f[1]!='m')=>{const z=at&&f[6]&&RDF[f[0]].map(r=>r.Z[f[6]]).find(Boolean),b=f[7];return `<span class="rf9 ${big?'big':''} ${f[1]=='t'?'old':''}" role="img" aria-label="${f[0]}">${z?`<b class="part8" lang="zh-CN" style="${cut8(z)}">${f[6]}<i style="left:${b[0]}%;top:${b[1]}%;width:${b[2]-b[0]}%;height:${b[3]-b[1]}%"></i></b>`:`<b lang="zh-CN" style="transform:translate(${-f[4]}%,${-f[5]}%)">${f[0]}</b>`}</span>`};
const PLACE9={left:'on the left',right:'on the right',top:'on top',bottom:'at the bottom',around:'around the rest',middle:'in the middle'};
const formRow=r=>{const L=r.f.flatMap(f=>f[1]=='t'?[[f,0,'traditional']]:f[1]=='m'?[...(f[6]&&!DICT[r.m]&&r.f.length<2?[]:[[f,0,r.f.length>1&&!DICT[r.m]&&!f[3]?'old full form':'on its own']]),...(f[6]?[[f,1,PLACE9[f[2]]||'']]:[])]:[[f,1,PLACE9[f[2]]||(DICT[f[0]]?'on its own':'')]]);return `<div class="rfs9 ${L.length>3?'many8':''}">${L.map(([f,at,t])=>`<div>${formBox(f,0,at)}${t?`<small>${t}</small>`:''}</div>`).join('')}</div>`};
/* A character with its radical in red. */
const lit9=(c,x,cls='')=>`<b class="zh zc lit8 ${x?.z?'cut8':''} ${cls}" lang="zh-CN" data-chr="${c}" role="button"${x?.z?` style="${cut8(x.z,1)}"`:''}>${c}</b>`;
const inC=(r,c)=>r.i.includes(c),metC=c=>knowsC(c),
 /* where the first meaning of the word is not the one that fits beside a radical */SHORT9R={钟:'clock',拍:'to pat',照:'to shine',只:'only',着:'to touch',把:'to hold','\u677e':'pine tree',点:'dot',烟:'smoke',码:'yard',条:'strip',根:'root'},short9=c=>{const e=entry(c);if(SHORT9R[c])return SHORT9R[c];return e?lead(e.en.replace(/, /g,'; '),1):''};
/* Characters to show for it: met ones first, those it gives a meaning to, all of its forms in turn. */
function radEx(r,n){const by=r.f.filter(f=>f[1]!='t').map(f=>r.x.filter(x=>x.f==f[0]&&entry(x.c)).map((x,i)=>[(metC(x.c)?0:9)+(x.m?0:20)+(x.p=='-'?40:0)+i*.5,x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])),out=[];for(let i=0;out.length<n&&by.some(L=>L[i]);i++)for(const L of by)if(L[i]&&out.length<n)out.push(L[i]);return out}
const sylR=r=>/r$/.test(r.py)?r.m:'P:'+r.py,saySyl=r=>{if(!G.mute&&!quiet9)sayAll([[sylR(r),'']])},radSpk=r=>`<button class="ic" data-hw="${sylR(r)}" aria-label="Listen">${I.spk}</button>`;
const radName=r=>r.nm.length?`<div class="rnm9">${r.nm.map(([f,z,py])=>`<div><b lang="zh-CN">${f}</b> <span class="zh" lang="zh-CN">${z}</span> <span class="py">${pyHTML(py)}</span> <button class="ic" data-hw="${z}" aria-label="Listen">${I.spk}</button></div>`).join('')}</div>`:'';
function radCard(r,n=6,tag=radTag(),forms=formRow(r)){const E=radEx(r,n),w=DICT[r.m]&&r.f[0][1]=='m'&&!r.nt.includes('As a word')?DICT[r.m]:null;
 return `${tag}${forms}<div class="reveal rad9"><p class="rm9">${esc(r.en)}</p><div class="py">${pyHTML(r.py)} ${radSpk(r)}</div>${w?`<p class="mute">Also a word: <span class="zh zc" lang="zh-CN" data-chr="${r.m}" role="button">${r.m}</span></p>`:''}</div>${radName(r)}${r.nt?`<p class="ab9">${mixed(r.nt)}</p>`:''}${E.length?`<div class="kin">${E.map(x=>`<div>${lit9(x.c,x)}<small>${pyHTML(entry(x.c).py.split('/')[0])}</small><i>${esc(short9(x.c))}</i></div>`).join('')}</div>`:wordsOf(r.m).length?`<div class="cs">${wordsOf(r.m).slice(0,3).map(w=>rowOf(w,DICT[w][0],lead(DICT[w][1],1))).join('')}</div>`:''}`}
/* Where a word has its sentence: the other forms and characters with it. */
const radBack=(r,f)=>`<div class="say exf9 rb8">${restOf(r,f)}<div class="kin">${radEx(r,r.f.filter(x=>x!=f&&x[1]!='t').length>1?2:3).map(x=>`<div>${lit9(x.c,x)}<small>${pyHTML(entry(x.c).py.split('/')[0])}</small></div>`).join('')}</div></div>`;
const radPop=(k,up)=>{const r=RDI[k];return `<div class="ctop">${up?`<button class="cback" data-act="back" lang="zh-CN">‹ ${esc(cardName(up))}</button>`:''}${radTag()}<span></span></div>${radCard(r,9,'')}<div class="cfoot"></div><button class="cx" data-act="shut" aria-label="Close">${I.x}</button>`};

/* ---------- asking ---------- */
/* Radicals too close in meaning, or too alike in shape, to stand beside each other as answers. */
const AKINR=['85 15 173 47','64 29 87 41 66 55 26','30 149 73 135 211 92 150 76 99','157 156 162 60 54 77 144 34 35 105 22 23','130 44 158 188 109 128 185 181 176 209 132 61','86 72 155','75 140 118 115 119 202 199 200 179 97 45 90 91 65 100','9 10 38 39 88 33 131 125 80 171','18 69 62 110 56 57 111 79','40 53 27 63 169 116 14','32 46 112 102 170 163 31 166 150 33','94 93 123 187 141 142 152 153 198 208 205 213 212 195 196 172 114 58','120 145 50 177 178 103 124 82 190 107 59 52','184 119 164 197 151 108 193','154 96 167 112','108 121 98 206 134 164 193 68 192 21','72 74 36 73 161 173','194 113','78 104 43','182 84 183 124','187 159','66 64 191','1 2 3 4 6 5','42 52 74','95 203 36','138 77 85','81 89 28','12 7 24'].map(s=>s.split(' ').map(Number));
const farR=(a,b)=>a!=b&&!AKINR.some(g=>g.includes(a.n)&&g.includes(b.n))&&apart(a.en,b.en)&&!a.f.some(f=>b.f.some(h=>h[0]==f[0]));
/* Wrong answers: radicals already met, then the most common ones. */
const wrongR=(r,ok=()=>true,n=3)=>{const L=[],P=[...shuffle(RDATA.filter(x=>G.rd[x.k])),...shuffle(RDATA.slice(0,14)),...shuffle(RDATA.slice(14,60))];for(const x of P)if(L.length<n&&!L.includes(x)&&farR(r,x)&&L.every(y=>farR(x,y))&&ok(x))L.push(x);return L};
/* Forms met in print; the traditional ones only once the modern ones sit. */
const formsOf=(r,lv=9)=>r.f.filter((f,i)=>i==0||f[1]=='v'&&f[3]||lv>2);
const seenIn=r=>r.x.filter(x=>x.p!='-'&&inC(r,x.c)&&entry(x.c)&&x.c!=r.m),guessOf=r=>r.gx.map(x=>x.c).filter(c=>entry(c));
function radKinds(r,lv){const L=['mean'];if(formsOf(r,lv).length>1)L.push('form','form');if(seenIn(r).length)L.push('find');if(lv&&guessOf(r).length)L.push('guess','guess');return L}
function radGraded(r,right){const s=G.rd[r.k]=G.rd[r.k]||{lv:0,due:0,f:Date.now()};if(right){dayMark();s.r=(s.r||0)+1;if(isDue(s)||!s.lv)setLv(s,(s.lv||0)+1)}else setLv(s,0)}
let radSays='';
/* The tile of a radical is the tile of a word, with the label on its edge; whatever stands on it is dark on light. */
const rTile=(h,cls='')=>`<span class="mj rt8 ${cls}" style="--n:1" lang="zh-CN"><span class="rtag9">部首 Radical</span>${h}</span>`,onTile=(c,x)=>`<b class="lit8 ${x?.z?'cut8':''}" lang="zh-CN"${x?` data-chr="${c}" role="button"`:''}${x?.z?` style="${cut8(x.z)}"`:''}>${c}</b>`;
const restOf=(r,f)=>{const F=r.f.filter(x=>x!=f&&x[1]!='t');return F.length?formRow({...r,f:F}):''};
const RQ={mean:['这个 部首 是 什么 意思 ？','What does this radical mean?'],find:['这个 字 的 部首 是 哪个 ？','Which one is the radical of this character?'],form:['这 是 哪个 部首 ？','Which radical is this a form of?'],guess:['这个 字 和 什么 有 关系 ？','What does this character have to do with?']};
/* One question. Gives what the revision needs: right, and what to show afterwards. */
async function radAsk(r,top,missed,flash,kind){const M=again8(missed),was=missed.has(r.k)&&M[r.k],lv=was?was.lv:G.rd[r.k]?.lv||0,F=formsOf(r,lv);let k=was?was.k:kind||any(radKinds(r,lv)),f=any(F),c='',x=null;radSays='';$('scene').classList.add('noart');
 const done=(right)=>{if(!missed.has(r.k)||!right)radGraded(r,right);return right};
 if(flash){ANS=null;const late=(h,on)=>`<div${on?'':' class="later8"'}>${h}</div>`,side=b=>`${top}<div class="cue fc9 fl8"${b?'':' data-turn'}>${rTile(formBox(f,1),b?'ok':'')}${late(`<div class="py">${pyHTML(r.py)} ${radSpk(r)}</div>`,b)}<div class="two8p">${late(`<p>${esc(r.en)}</p>`,b)}</div>${late(radBack(r,f),b)}</div>`;await ask(side(0),[],{bar:'<button class="btn red wide" data-next>Show answer</button>',menu:1});ANS=true;const p=ask(side(1),[[known9(),false,'tile'],[knew9(),true,'tile']],{cls:'say2',menu:1,cold:1});saySyl(r);return {right:done(await p)}}
 const Y=new Map();let q,O,cls='opts glyph9 glyph';const by=(L,h)=>shuffle(L).map(y=>[h(y),y,'tile']),glyph=y=>`<span class="zh" lang="zh-CN">${y}</span>`;
 if(k=='form'){f=any(F.slice(1));q=formBox(f,1);O=by([r,...wrongR(r)],y=>glyph(y.m));cls='pics low glyph zhs four9'}
 else if(k=='find'){const L=seenIn(r),M=L.filter(e=>metC(e.c));x=any(M.length?M:L.slice(0,6));c=x.c;q=onTile(c);const W=wrongR(r,y=>!inC(y,c));O=by([r,...W],y=>{const g=y==r?x.f:any(y.f.filter((h,i)=>h[1]!='t'&&(h[3]||!i)))[0];Y.set(y,g);return glyph(g)});cls='pics low glyph zhs four9'}
 else if(k=='guess'){const L=guessOf(r),N=L.filter(e=>!metC(e));c=any(N.length?N:L);x=r.x.find(e=>e.c==c)||r.gx.find(e=>e.c==c);q=onTile(c);O=by([r,...wrongR(r,y=>!inC(y,c))],y=>esc(y.en))}
 else{q=formBox(f,1);O=by([r,...wrongR(r)],y=>esc(y.en))}
 /* missed before: the same question, its answers in another order */if(was)({q,O,cls,f,c,x}=was),O=shuffle(O),was.Y.forEach((v,y)=>Y.set(y,v));else M[r.k]={lv,k,q,O,cls,f,c,x,Y};
 ANS=r;const a=await ask(`${top}<div class="cue">${rTile(q)}</div><div class="line sm rl9">${qz(...RQ[k])}</div>`,O,{cls,cold:1,idk:1}),right=done(a==r);
 if(c){radSays=c;const e=entry(c),fx=x?.f||(r.f.find(h=>h[1]=='v'&&h[3])||r.f[0])[0];return {right,show:`<div class="cue">${rTile(onTile(c,x||{}),'ok')}<div class="py">${pyHTML(e.py.split('/')[0])} ${spk9(c)}</div><p>${esc(short9(c))}</p></div><div class="cs">${radRow(r,fx)}${right||a===NOPE?'':radRow(a,Y.get(a))}</div>`}}
 saySyl(r);return {right,show:`<div class="cue">${rTile(formBox(f,1),'ok')}<div class="py">${pyHTML(r.py)} ${radSpk(r)}</div><p>${esc(r.en)}</p></div>${restOf(r,f)}${right||a===NOPE?'':`<div class="cs">${radRow(a)}</div>`}`}}

/* ---------- in the day ---------- */
/* New ones of a day: the first time enough to choose between. */
const newRads=()=>{const n=G.rset.nr;return n?RDATA.filter(r=>!G.rd[r.k]).slice(0,Object.keys(G.rd).length?n:Math.max(4,n)).map(r=>r.k):[]};
async function radDay(F){const L=(F.r||[]).map(k=>RDI[k]).filter(Boolean),top=i=>`<div class="score rs8"><span></span><span>${i}/${L.length}</span></div>`;if(!L.length||F.rd)return;$('scene').classList.add('noart');try{
 for(const [i,r] of L.entries())if(!G.rd[r.k]){ANS=null;saySyl(r);await tell(top(i+1)+radCard(r,3));G.rd[r.k]={lv:0,due:Date.now(),f:Date.now()};save()}
 const miss=new Set(),W=[...shuffle(L).map((r,i)=>[r,formsOf(r).length>1?'form':'mean']),...shuffle(L).map(r=>[r,seenIn(r).length?'find':'mean'])];while(W.length){const [r,k]=W.shift(),{right,show}=await radAsk(r,fiveRow(1),miss,0,k);save();
  if(right){$('body').innerHTML=fiveRow(1)+show;await dwell(radSays)}else{miss.add(r.k);W.splice(Math.min(2,W.length),0,[r,k]);await tell(fiveRow(1)+show)}}F.rd=1}finally{$('scene').classList.remove('noart')}}
/* In the revision: those that are due, one to four words. */
const radDue=()=>RDATA.filter(r=>G.rd[r.k]&&(!G.rd[r.k].lv||isDue(G.rd[r.k]))).sort((a,b)=>G.rd[a.k].due-G.rd[b.k].due);
const radMix=(W,D=radDue().slice(0,Math.max(2,Math.ceil(W.length/4))).map(r=>r.k))=>{const out=[...W];D.forEach((k,i)=>out.splice(Math.min(out.length,3+i*5),0,k));return out};

/* ---------- in the encyclopedia ---------- */
const radShelf=()=>`<h3>${qz('部首')} <span>Radicals</span></h3><div class="sets">${nCard('data-rads','🧩','部首','What characters are built on',RDATA.filter(r=>G.rd[r.k]?.lv).length,RDATA.length)}</div>`;
const radPage=()=>page(`<h2>🧩 ${qz('部首')}</h2><p class="mute">Radicals, the most useful first</p><div class="prog"><b>${RDATA.filter(r=>G.rd[r.k]?.lv).length}</b> of ${RDATA.length}</div><div class="ents rads9">${RDATA.map(r=>`<button class="ent ${G.rd[r.k]?.lv?'got':''}" data-chr="${r.k}"><b lang="zh-CN">${r.f.filter((f,i)=>!i||f[1]=='v'&&f[3]).map(f=>f[0]).slice(0,3).map(f=>`<span>${f}</span>`).join('')}</b><small>${esc(r.en.split(/[;,]/)[0])}</small></button>`).join('')}</div>`,bookHome);

/* ---------- character builder ----------
   Put a character together from its radical and the other part, then tell from the radical what a character is about. */
ARCADE.build={zh:'拼字',en:'Build a character',pic:'🧩',async play(){let n=0;const N=10,can=r=>r.b&&(seenIn(r).length||guessOf(r).length),met=RDATA.filter(r=>G.rd[r.k]&&can(r)),R0=[...shuffle(met).sort((a,b)=>G.rd[a.k].due-G.rd[b.k].due),...RDATA.filter(r=>!G.rd[r.k]&&can(r))].slice(0,5);
 try{for(const [i,r] of shuffle(R0).entries()){const P=r.b.split(' ').map(s=>[...s]).filter(([c])=>entry(c)),M=P.filter(([c])=>metC(c)),[c,o,f]=any(M.length?M:P),w=wordsOf(c)[0]||c,W=wrongR(r,y=>y.b&&!inC(y,c)),miss=new Set();
  const others=W.flatMap(y=>y.b.split(' ').map(s=>[...s]).filter(q=>entry(q[1])&&q[1]!=o&&!r.f.some(h=>h[0]==q[1]))),parts=shuffle([f,o,...W.slice(0,2).map(y=>(y.f.find(h=>h[1]=='v'&&h[3])||y.f[0])[0]),...shuffle(others).slice(0,2).map(q=>q[1])].filter((x,j,A)=>A.indexOf(x)==j)),got=[];$('scene').classList.remove('noart');
  /* 杏 and 呆 are made of the same parts; the reading and the meaning say which one is wanted. */
  let ok=true;while(got.length<2&&ok){art('game',null,'🧩');ANS=[f,o].find(x=>!got.includes(x));const x=await ask(hudline(qz('拼字'),`${i*2+1}/${N}`)+`<div class="reveal"><div class="py">${pyHTML(entry(c).py.split('/')[0])}</div>${enBtn(short9(c))}</div><div class="line">${[0,1].map(j=>`<span class="slot">${got[j]?zt(got[j]):''}</span>`).join(' + ')}</div>${w!=c?`<div class="line sm">${zt(w.replace(c,'▢'))}</div>`:''}`,parts.map(x=>[`<span class="${got.includes(x)?'was':''}">${zt(x)}</span>`,x,'tile']),{cls:'by3 mid zhs glyph'});if(got.includes(x))continue;ok=x==f||x==o;if(ok)got.push(x)}
  const e=entry(c),how=`<div class="reveal"><b class="big1">${zc(c)}</b><div class="py">${pyHTML(e.py.split('/')[0])} ${spk9(c)}</div><p>${esc(short9(c))}</p></div><div class="cs">${radRow(r,f)}${rowOf(o,'',short9(o))}</div>`;if(ok){n++;if(w!=c)usedP(w);await tell(how)}else await mark(false,'',how);
  const hud9=hudline('',`${i*2+2}/${N}`),{right,show}=await radAsk(r,hud9,miss,0,guessOf(r).length?'guess':'find');save();if(right){n++;$('body').innerHTML=hud9+show;await dwell(radSays)}else await tell(hud9+show)}}finally{$('scene').classList.remove('noart')}
 return {n,of:N}}};
