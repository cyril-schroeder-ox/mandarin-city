/* ---------- when things go wrong ----------
   PEDIA.trb: apologising, complaining, disagreeing and explaining a problem, in three turns, some on the phone, where the other one is heard first and read later.
   One of three replies works; the others are too rude, miss the point or change the meaning with a single word. The other person answers to each, and their mood shows. */
Object.assign(WHO,{serv9:'客服',neig9:'邻居',strg9:'陌生人'});Object.assign(LOOKS,{serv9:LOOKS.desk,neig9:LOOKS.li,strg9:LOOKS.x3});
const TRB9=PEDIA.trb,TWHO={friend:'friend',roommate:'room',teacher:'prof',clerk:'desk',police:'police',waiter:'wait',boss:'chief',courier:'serv9',love:'love',doctor:'doctor',neighbour:'neig9',stranger:'strg9'},TMAN=new Set(['friend','roommate','police','neighbour','stranger']),FACE9=['😡','😠','😐','🙂','😊'];
const tv=x=>TMAN.has(x.who)?'B':'A',tline=(x,z)=>`<button class="ic" data-line="${plain(z)}" data-who="${tv(x)}" aria-label="Listen">${I.spk}</button>`;
for(const x of TRB9){for(const t of x.S){for(const z of [t.z,...t.a.map(a=>a[2])])SAID9.push(tv(x)=='A'?[z]:['B',z]);for(const a of t.a)SAID9.push([a[0]])}for(const z of cut9(x.tell[2]))SAID9.push([z])}
/* What was just said, by them or by the player. */
const tsay=(x,z,e)=>`<div class="say tr9"><small>${qz(WHO[TWHO[x.who]])}</small><p>${qz(z)}</p><span class="nb9">${tline(x,z)}${enBtn(e)}</span></div>`,tme=(z,e,cls='')=>`<div class="bub me tm9 ${cls}">${qz(z)}<button class="ic" data-line="${plain(z)}" data-who="A" aria-label="Listen">${I.spk}</button>${enBtn(e)}</div>`;
async function trouble(x){await meetHelp();let mood=2,n=0;const S=$('scene'),head=()=>hudline(qz(x.zh),`<b class="mood8">${FACE9[mood]}</b>`),pic=()=>{artH=0;x.tel?art('phone'):art('room',TWHO[x.who],{w:'#e7dcc6',f:'#a98a63',e:[x.pic]})};
 try{pic();ANS=null;await tell(`<div class="reveal"><b>${qz(x.zh)}</b></div><div class="say"><p>${qz(x.sit[0])}</p>${enBtn(x.sit[1])}</div>`,'Next');
  for(const t of x.S){const rows=shuffle([0,1,2]).map(j=>[zt(plain(t.a[j][0])),j,'tile']),o={cls:'opts zhs mid one9'};let a;
   if(x.tel)a=(await heard([[t.z,tv(x)]],()=>{ANS=0;return ask(head()+earBox(),rows,o)})).r;else{pic();ANS=0;a=await ask(head()+tsay(x,t.z,t.e)+helpRow(t.z,tv(x)),rows,o)}
   const no=a===NOPE,[z,e,b,be,why]=t.a[no?0:a],ok=a===0;if(ok)n++;if(!no)mood=Math.max(0,Math.min(4,mood+(ok?1:-1)));if(ok)for(const w of new Set(z.split(' ')))if(DICT[w]&&G.sk[w])usedP(w);save();
   S.classList.add('noart');speak(plain(b),tv(x)=='A'?'':'B');ANS=null;await tell(`${head()}${tme(z,e)}${tsay(x,b,be)}${ok||no?'':`<p class="why9">${mixed(why)}</p><div class="line sm">✓ ${qz(t.a[0][0],t.a[0][1])}</div>`}`,'Next');S.classList.remove('noart')}
  const D=G.trb=G.trb||{};D[x.k]=(D[x.k]||0)+(n>1?1:.5);save();await meetIn9(x.tell[4]);await ownWords(x.tell,{top:hudline(qz(x.zh),'')})}
 finally{hush();S.classList.remove('noart')}return {n,of:3,text:FACE9[mood],html:''}}
ARCADE.sorry={zh:'出 了 问题',en:'When things go wrong',pic:'😬',ready:()=>ORDER.indexOf(G.stage)>1,play(){const D=G.trb||{},a=Math.max(2,ORDER.indexOf(G.stage));return trouble(TRB9.filter(x=>ORDER.indexOf(x.st)<=a).map(x=>[(D[x.k]||0)*100+a-ORDER.indexOf(x.st)+Math.random(),x]).sort((p,q)=>p[0]-q[0])[0][1])}};
for(const [s,p] of Object.entries({teen:'tea',student:'dorm',travel:'police',job:'noodle',career:'office',married:'home',parent:'clinic',retired:'home',grandparent:'home'}))HOSTS[s][p]='sorry';
