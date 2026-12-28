/* ---------- the same life on several devices ----------
   How this game's progress is merged, and its sheet; the helper is 56-sync.js, the same file in every game.
   A life is one thing: its day, street, errands and money come whole from the copy that got further. What was learned is merged word by word. */
const LIFE9='stage age since d t money food energy mood x y bag home room tasks msgs step job sent wx wx2 wish ill med friends newd lastReq lastMeet req todo fest fday fd fresh opened ate wait turn album farewell fate offer join lastW lastGame nday block cal9 lok base lives seenIntro look'.split(' ');
const split9=g=>{const o={life:{}};for(const k in g)(LIFE9.includes(k)?o.life:o)[k]=g[k];return o},whole9=({life,...o})=>({...fresh(),...o,...life});
const later9=(f)=>(l,r)=>{const a=f(l),b=f(r);for(const i in a)if(a[i]!=b[i])return a[i]>b[i]?l:r;return l};
/* A word or expression: what the later answer said about it, and the sum of all right answers. */
const card9=(l,r,b)=>{const at=s=>(s.due||0)-(IVL[s.lv||0]||0),[a,z]=at(l)<at(r)?[l,r]:[r,l],o={...a,...z,r:b?Math.max(0,(l.r||0)+(r.r||0)-(b.r||0)):Math.max(l.r||0,r.r||0)};
 if(z.lv)o.ok=Math.max(l.ok||0,r.ok||0);if(l.f&&r.f)o.f=Math.min(l.f,r.f);if(!l.p||!r.p)delete o.p;return o};
const SYNC=makeSync({name:'life1',file:'mandarin-city.json',title:'Rénshēng progress',get:()=>split9(G),
 set:x=>{hold9=true;G=whole9(x);try{localStorage.setItem(GKEY,JSON.stringify(G))}catch(e){}if(!$('load'))document.body.insertAdjacentHTML('beforeend','<div id="load"></div>');setTimeout(()=>location.reload(),6000)},
 busy:()=>paused>0||$('scene').classList.contains('on')||$('sheet').classList.contains('on')||moving,
 rules:{life:later9(l=>[l.lives||1,ORDER.indexOf(l.stage),l.d||0,l.t||0]),'sk.*':card9,'ex.*':card9,'days.*':'sum',five:later9(x=>[x.d,x.s]),tale:later9(x=>[x.c||0,x.i||0]),rset:'newer',
  mail:(l,r)=>{const M=new Map();for(const m of [...l,...r]){const k=JSON.stringify(m.n);M.set(k,{...M.get(k),...m,...(M.get(k)?.done||m.done?{done:m.done||M.get(k).done}:{})})}return [...M.values()].slice(-50)}},
 /* A day practised on the other device needs no freeze. */
 fix:x=>{for(const d of Object.keys(x.frozen||{}))if(x.days?.[d]){delete x.frozen[d];x.frz=Math.min(FREEZES,(x.frz||0)+1)}},
 show:changed=>{if(changed&&hold9)return location.reload();const e=$('syncline');if(e)e.textContent=syncText()}});
/* The clock of the day runs all the time, so progress is sent every few minutes and whenever the app is left. */
let sent9=Date.now();
afterSave=()=>{if(Date.now()-sent9>18e4){sent9=Date.now();SYNC.touch()}};
setInterval(()=>{if(SYNC.last=='later'&&document.visibilityState=='visible'&&!paused&&!moving){SYNC.last='';SYNC.run()}},4000);
const syncText=()=>{const t=SYNC.time(),d=new Date(t),b=SYNC.bad();if(b=='key')return 'GitHub no longer accepts this key. Paste a new one.';if(b)return 'This key may not store progress. Make one with the box gist ticked.';if(SYNC.last=='full')return 'This device is out of storage, so nothing was merged.';if(!t)return navigator.onLine===false?'Starts when you are online.':'Connecting…';
 return `Synced ${d.toDateString()==new Date().toDateString()?'at '+d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):d.toLocaleDateString([],{day:'numeric',month:'long'})}`};
function openSync(){const need=!SYNC.key()||SYNC.bad(),again=p=>Promise.resolve(p).then(()=>$('sync9')&&openSync());
 sheet(`<div id="sync9"><h2>Same progress on your devices</h2>${need?`<p>${SYNC.key()?`<span id="syncline">${syncText()}</span>`:'Make a GitHub key with the box gist ticked and paste it here, once on each device.'} <a href="https://github.com/settings/tokens/new?scopes=gist&description=Language%20games" target="_blank" rel="noopener">Get a key</a></p><div class="paste9"><input id="skey" type="password" autocomplete="off" placeholder="GitHub key" aria-label="GitHub key"><button class="btn red" id="sgo">Connect</button></div>`
  :`<div class="tabs" id="sy"><button data-k="1" aria-pressed="${!SYNC.off()}">On</button><button data-k="" aria-pressed="${SYNC.off()}">Off</button></div>${SYNC.off()?'':`<p class="mute" id="syncline">${syncText()}</p>`}`}${SYNC.before()?'<button class="btn ghost" id="sback">Undo the first sync</button>':''}</div>`);
 $('sgo')?.addEventListener('click',()=>{const k=$('skey').value.trim();if(!k)return $('skey').focus();$('sgo').textContent='Connecting…';again(SYNC.use(k))});
 $('sy')?.addEventListener('click',e=>{const k=e.target.dataset.k;if(k!=null)again(SYNC.turn(!!k))});
 $('sback')?.addEventListener('click',()=>{const x=SYNC.before();SYNC.turn(false);SYNC.forget();G=whole9(x);save();location.reload()})}
$('bbk').addEventListener('click',()=>{if(!SYNC.can)return;$('over').insertAdjacentHTML('afterend','<button class="btn ghost" id="jsync">Sync</button>');$('jsync').addEventListener('click',openSync)});
