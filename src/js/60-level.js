/* ---------- starting further on ----------
   A few words of each stage of life, by meaning, by sound and by picture of the word. One mistake is allowed; who makes none skips a stage of questions.
   The words of the stages left out count as met, but come up in the daily revision over the next weeks, so that gaps show. */
async function levelAsk(top,right,wrong,html,cls){ANS=right;const a=await ask(top,shuffle([right,...wrong]).map(x=>[html(x),x,'tile']),{cls,menu:1,bar:'<button class="btn wide" data-next>I don’t know</button>'});if(a===undefined)return false;return mark(a==right,right,card(right))}
/* 0: not known, 1: known, 2: known without a mistake. The words that were wrong go into bad. */
async function levelStage(k,n,bad,top){const P=stageWords(k).filter(w=>!basic(w)),L=shuffle(P).sort((a,b)=>learned(a)-learned(b)).slice(0,n);let wrong=0;
 const others9=(w,key)=>three(w,shuffle(P.filter(x=>x!=w)).sort((a,b)=>Math.abs(a.length-w.length)-Math.abs(b.length-w.length)).slice(0,9),key);
 for(const [i,w] of L.entries()){const big9=`<div class="cue">${face(w)}</div>`,ok=i%2?await levelAsk(top()+`<div class="cue sm9"><p>${esc(meaning(w))}</p></div>`,w,others9(w,x=>x),x=>han(x),'pics words'):await levelAsk(top()+big9,w,others9(w,meaning),x=>esc(meaning(x)),'opts');
  if(!ok){bad.add(w);if(++wrong>1)return 0}}
 return wrong?1:2}
/* Every word of the stages before k that was not learned yet, twenty a day. */
function levelSkip(k,bad){const now=Date.now(),old=ORDER.slice(0,ORDER.indexOf(k)).flatMap(s=>stageWords(s));
 shuffle([...new Set(old)].filter(w=>!learned(w)&&!bad.has(w))).forEach((w,i)=>{G.sk[w]={lk:0,f:now,...G.sk[w],n:G.sk[w]?.n||1,in:1,rc:1,ok:2,lv:2,due:now+DAY*(1+i/20)}});
 for(const w of bad)if(old.includes(w))G.sk[w]={f:now,...G.sk[w],n:G.sk[w]?.n||1,in:1,rc:1,ok:0,lv:0,lk:G.sk[w]?.lk||0,due:now}}
const levelCheck=()=>scene('level',async()=>{const from=ORDER.indexOf(G.stage),end=ORDER.length-1,bad=new Set(),known={};let i=from;art('out','me');
 const top=()=>`<div class="lvbar" role="progressbar" aria-label="${esc(STAGES[ORDER[i]].name[1])}"><u style="width:${Math.max(4,i/end*100)}%"></u></div>`,test=async j=>known[j]=await levelStage(ORDER[j],5,bad,top);
 while(i<end){if(!stageWords(ORDER[i]).length){i++;continue}const r=await test(i);if(!r){if(i>from&&!(i-1 in known)&&stageWords(ORDER[i-1]).length&&!await test(i-1))i--;break}i=Math.min(end,i+r)}
 if(i==from)return tell(`<div class="reveal"><span class="pic">${stage().pic}</span><p>This stage is the right one for you.</p></div>`);
 const L=[...new Set([i,i-1,from])].filter(x=>x>=from).map(x=>ORDER[x]);ANS=L[0];const k=await ask('<h2>Where would you like to go on?</h2>',L.map(k=>[`${STAGES[k].pic} ${zt(STAGES[k].name[0].replace(/ /g,''))} <small class="mute">${esc(STAGES[k].name[1])}</small>`,k]),{leave:false,menu:1});
 if(k!=G.stage){levelSkip(k,bad);await grow(k)}}).then(()=>setTimeout(plan,300));
$('bbk').addEventListener('click',()=>{if(ORDER.indexOf(G.stage)>=ORDER.length-1)return;$('sheet').querySelector('.life').insertAdjacentHTML('afterend','<button class="btn wide" id="jlevel">Level check: skip ahead</button>');$('jlevel').addEventListener('click',()=>{closeAll();levelCheck()})});
