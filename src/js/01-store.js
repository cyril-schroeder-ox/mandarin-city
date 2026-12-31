/* ---------- game state ---------- */
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HAN=/\p{Script=Han}/u;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rnd=n=>Math.random()*n|0,any=a=>a[rnd(a.length)];
const GKEY='life1';
try{localStorage.removeItem('city1')}catch(e){}   // the game before this one
/* ex: expressions met, by their text. Words and expressions carry lv and due for spaced recall.
   Words met only in the encyclopedia carry p: recall asks for them after the others, and they do not count towards what the street opens.
   d: day (1 = Monday), t: minutes since midnight. sk[w]: words met. n times seen, ok read unaided, lk day of the last look-up. */
const fresh=()=>({v:1,stage:'baby',age:[],since:1,d:1,t:9*60,money:200,food:38,energy:90,mood:60,x:4.5,y:8.7,bag:{},home:false,room:[],tasks:[],msgs:[],sk:{},ex:{},step:0,job:false,sent:0,
  wx:'晴',wx2:'阴',wish:null,ill:null,med:null,friends:{},newd:[],seenIntro:false,lastReq:0,lastMeet:0,
  days:null,frozen:{},frz:0,rev:null,rset:{by:'n',n:20,min:10,blk:0}});   // real days: words read right on each, days saved by a freeze, freezes in hand, the last day of revision, its size
let G=fresh();
/* A second copy, renewed when the page opens on another day; it takes over when the first cannot be read or is gone. */
const ALT=GKEY+'-alt',read1=k=>{try{const j=JSON.parse(localStorage.getItem(k));return j&&j.v?j:null}catch(e){return null}};
{const a=read1(GKEY),b=read1(ALT),D=new Date().toDateString();if(a||b)G=Object.assign(fresh(),a||b);if(a&&(!b||b.d!=a.d||b.stage!=a.stage||b.alt!=D))try{localStorage.setItem(ALT,JSON.stringify({...a,alt:D}))}catch(e){}delete G.alt}
let afterSave=()=>{},hold9=false;   // hold9: progress of another device was stored and the page is about to open again
/* What this window last read or stored. When something else is found there, another window of this browser has played on: meet9 puts both together. */
let wrote9=null,behind9=false,meet9=s=>s;   // behind9: what is stored is ahead of what this window shows
try{wrote9=localStorage.getItem(GKEY)}catch(e){}
const wrote0=wrote9;
function save(){if(hold9)return;try{const there=localStorage.getItem(GKEY);let s=JSON.stringify(G);if(there!=null&&(behind9||there!==wrote9))s=meet9(there);try{localStorage.setItem(GKEY,s)}catch(e){/* no room: the copy from before the first sync goes first */localStorage.removeItem('life1before');try{localStorage.setItem(GKEY,s)}catch(e){localStorage.removeItem(ALT);localStorage.setItem(GKEY,s)}}wrote9=s;safe8(s)}catch(e){}afterSave()}
/* The browser writes localStorage to the disk only now and then, and loses the last minute when the phone closes it. So every save also goes to a
   database that is written at once; at the start the newer of the two counts. Nothing goes in before that is settled. */
const ATKEY='life1at',at8=+(()=>{try{return localStorage.getItem(ATKEY)}catch(e){}})()||0;let db8=null,open8=false,next8=null,busy8=false;
function safe8(s){const t=Date.now();try{localStorage.setItem(ATKEY,t)}catch(e){}next8={s,t};put8()}
function put8(){if(!db8||!open8||busy8||!next8||hold9)return;busy8=true;const r=next8;next8=null;const end=()=>{busy8=false;put8()};try{const x=db8.transaction('save','readwrite');x.objectStore('save').put(r,'now');x.oncomplete=end;x.onerror=x.onabort=()=>{busy8=false}}catch(e){busy8=false}}
try{const q=indexedDB.open('life1',1);q.onupgradeneeded=()=>q.result.createObjectStore('save');q.onsuccess=()=>{db8=q.result;db8.onversionchange=()=>db8.close();const g=db8.transaction('save').objectStore('save').get('now');g.onerror=()=>{open8=true};
 g.onsuccess=()=>{const r=g.result;let ok=false;if(r?.s&&r.t>at8&&!hold9&&r.s!==wrote0)try{ok=!!JSON.parse(r.s)?.v}catch(e){}
  if(ok)try{localStorage.setItem(GKEY,r.s);localStorage.setItem(ATKEY,r.t);if(localStorage.getItem(GKEY)===r.s){hold9=true;return location.reload()}}catch(e){}open8=true;put8()}};q.onerror=()=>{}}catch(e){}

/* ---------- word knowledge ----------
   A word counts as known when it was read unaided on three days, recalled at three spaced intervals, or when all its characters are basic ones. */
const BASE=new Set(BASE_KNOWN);
const basic=w=>[...w].every(c=>BASE.has(c))&&!G.sk[w]?.lk;
const isNew=w=>HAN.test(w)&&(G.sk[w]?.ok||0)<3&&(G.sk[w]?.lv||0)<3&&!basic(w);

/* ---------- spaced recall ----------
   Intervals are real time. A miss or a look-up brings an item back in ten minutes. */
const MIN=6e4,DAY=1440*MIN,IVL=[10*MIN,DAY,3*DAY,7*DAY,16*DAY,35*DAY,90*DAY];
const item=k=>k[0]=='§'?G.sn?.[k]:G.ex[k]||G.sk[k];
const setLv=(s,l)=>{s.lv=clamp(l,0,IVL.length-1);s.due=Date.now()+IVL[s.lv]};
/* Intervals of a day and more end with the morning of their last day, not at the minute, so the cards of a day are there from its start
   and their number does not grow while nobody plays. */
const isDue=s=>(s.due||0)<=(s.lv?new Date(Date.now()).setHours(23,59,59,999):Date.now());
/* Expressions short enough to recall: one clause of up to six characters, no numbers. Longer sentences only stay in the journal. */
const short=s=>/^[\p{Script=Han} ]+[。！？]?$/u.test(s)&&s.replace(/[^\p{Script=Han}]/gu,'').length<=6;
/* Met: shown with its meaning, looked up, asked and answered right, or read on three days. Having stood in a sentence that was got through (ok) is not
   enough: words came up in the recall that nobody had ever explained. */
const taught=w=>{const s=G.sk[w];return !!s&&!!(s.in||s.lk||s.r||s.ok>2||s.lv>2)},SURE=new Set('我们 你们 他们 她们 不是 没有 什么 中国 今天 可以 知道 一个 一下 一点 上面 下面 里面 大家 国家 这个 那个 这样 那样 这里 那里 不会 不能 多少 出来 出去 上去 下来 回来 回去 起来 看见 回家 在家 大人 天天'.split(' ')),readable=w=>basic(w)&&(w.length<2||SURE.has(w))||taught(w);
/* Enough of a sentence is known to work it out: at most one word in four is not. */
const strange=z=>z.split(' ').filter(w=>DICT[w]&&!readable(w)),within=z=>{const n=z.split(' ').filter(w=>DICT[w]).length;return strange(z).length<=n/4};
const recallable=()=>[...Object.keys(G.sk).filter(w=>DICT[w]&&(!basic(w)||w.length>1&&G.sk[w].in)&&taught(w)),...Object.keys(G.ex).filter(s=>short(s)&&!strange(s).length)];
const dueNow=()=>recallable().filter(k=>isDue(item(k)));
/* How often a word was read right: in the game (once a day) and in the recall. */
const reads=k=>{const s=item(k);return s?(s.ok||0)+(s.r||0):0};
function graded(k,right){const s=item(k);if(DICT[k])tried(keysOf(k),right);if(right){dayMark();s.r=(s.r||0)+1;if(isDue(s))setLv(s,(s.lv||0)+1)}else{setLv(s,0);if(s.ok>1)s.ok=1}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!='visible')save()});

/* ---------- reading skill ---------- */
let quiet=false,inBook=false;   // the journal and the recall table show words without counting them as met again
function metEx(s,en){if(quiet||!en||s.split(' ').filter(w=>DICT[w]).length<2)return;const x=G.ex[s];if(x){x.d=G.d;return}
 G.ex[s]={en,d:G.d,f:Date.now(),lv:0,due:Date.now()+IVL[0]};const k=Object.keys(G.ex);if(k.length>400)delete G.ex[k.sort((a,b)=>G.ex[a].f-G.ex[b].f)[0]]}
function met(w){if(quiet||inBook)return;const s=G.sk[w]=G.sk[w]||{n:0,ok:0,lk:0,f:Date.now(),lv:0,due:Date.now()+IVL[0]};delete s.p;if(!s.n++&&isNew(w))G.newd.push(w)}
/* Credit for acting on a text correctly, for every word in it that was not looked up today. */
function used(zh,keep){for(const w of new Set(zh.split(' '))){if(!DICT[w])continue;const s=G.sk[w]=G.sk[w]||{n:1,ok:0,lk:0,f:Date.now(),...(inBook?{p:1}:{})};if(!keep&&!inBook)delete s.p;if(s.lk!=G.d&&s.od!=G.d){dayMark();s.ok++;s.od=G.d;if(!s.lv)setLv(s,1);else if(isDue(s))setLv(s,s.lv)}}right9();checkOpen()}
/* Words read without help since the street opened; base: those of the opening day. */
const skillN=()=>Math.max(0,Object.values(G.sk).filter(s=>s.ok>0&&!s.p&&(s.od==null||s.od>=G.since)).length-(G.base||0));
const tier=()=>OPEN.filter(o=>skillN()>=o.n).length;
const isOpen=k=>{const o=OPEN.find(o=>o.k==k);return !o||skillN()>=o.n};
function checkOpen(){if(calm())return;for(const o of OPEN)if(skillN()>=o.n&&!(G.opened||[]).includes(o.k)){(G.opened=G.opened||[]).push(o.k);toast(o.msg)}}
/* Mostly words already met; unseen ones only while the day has few new words. */
function choose(pool,n,key=x=>x){const w=x=>{const ws=key(x).split(' ').filter(isNew);return ws.some(y=>!G.sk[y])?G.newd.length<12?1.2:.15:ws.length?2.4:1};
 return pool.map(x=>[x,Math.pow(Math.random(),1/w(x))]).sort((p,q)=>q[1]-p[1]).slice(0,n).map(x=>x[0])}
