/* ---------- where games turn up ----------
   A game is met at a place it belongs to, after the visit. From then on it stays in the games list, comes up again at such places when
   it is due, and is one of the ways to do the day's recall. TRYALL lists the ones not met yet as well, for testing. */
const TRYALL=true;
const HOSTS={baby:{book:'pairs'},kid:{school:'sums',zoo:'pairs',club:'build',play:'odd'},teen:{school:'sums',tea:'spot',film:'riddle',ktv:'chain',home:'pairs'},
 student:{canteen:'cook',library:'build',lecture:'chain',post:'parcel',cafe:'spot',clinic:'clinic'},travel:{rail:'lost',way:'lost',police:'found',rest:'hotpot',signs:'haggle',muse:'riddle'},
 job:{noodle:'rush',shop:'haggle',metro:'lost',pharm:'clinic',park:'riddle',b1:'parcel'},career:{bank:'sums',hosp:'clinic',date:'spot',office:'chain',agent:'odd',gym:'pairs'},
 married:{food:'haggle',shop:'odd',kin:'hotpot',fix:'found',home:'cook'},parent:{school:'sums',mall:'found',clinic:'clinic',gas:'lost',care:'cook',home:'pairs'},
 retired:{market:'haggle',uni:'build',news:'odd',tour:'lost',clinic:'clinic',home:'rush'},grandparent:{kinder:'pairs',zodiac:'riddle',books:'chain',tea:'hotpot',photo:'spot',home:'cook'}};
/* A place can host several games: a later entry joins the earlier ones. Those not met yet come first, then those due again. */
for(const s in HOSTS)HOSTS[s]=new Proxy(HOSTS[s],{set(o,p,k){o[p]=o[p]?`${o[p]} ${k}`:k;return true}});
const hosted=place=>{const L=shuffle((HOSTS[G.stage]?.[place]||'').split(' ').filter(k=>ARCADE[k]&&ready(k)));return L.find(k=>!found1(k))||L.find(k=>gameDue(k)&&G.fday?.[k]!=G.d)||L[0]};
const found1=k=>!!G.fun?.[k],gameDue=k=>(G.best?.[k]?.due||0)<=Date.now(),gameRow=k=>`${ARCADE[k].pic} ${qz(ARCADE[k].zh,ARCADE[k].en)}`;
const ready=k=>!ARCADE[k].ready||ARCADE[k].ready();
function suggest(place){const k=hosted(place);if(!k||window.noSuggest||$('scene').classList.contains('on')||$('sheet').classList.contains('on')||G.fday?.[k]==G.d||found1(k)&&!gameDue(k))return recapDue()?recap():noteTime(place);G.fday=G.fday||{};G.fday[k]=G.d;G.fun=G.fun||{};G.fun[k]=1;save();dockGames();let go=false;
 return scene('game',async()=>{art('game',null,ARCADE[k].pic);ANS=false;go=await ask(`<div class="reveal"><b>${qz(ARCADE[k].zh)}</b><p>${esc(ARCADE[k].en)}</p></div>`,[[qz('玩 一 次 。','Play it once.'),true],[qz('下次 吧 。','Another time.'),false]],{menu:1})}).then(()=>{if(go)return playGame(k)})}
/* The day's recall: the usual tiles, or a game met before that is due. */
const mahjong=async()=>{const L=dueNow().length<4?[]:Object.keys(ARCADE).filter(k=>found1(k)&&ready(k)&&gameDue(k)).sort((a,b)=>(G.best?.[a]?.due||0)-(G.best?.[b]?.due||0)).slice(0,3);if(!L.length)return wallGame();let pick=null;
 await scene('table',async()=>{const T=stage().recall;art(T.art);ANS='wall';pick=await ask(`<div class="reveal"><b>${qz('复习')}</b></div>`,[[qz(T.zh[0],T.zh[1]),'wall'],...L.map(k=>[gameRow(k),k])],{menu:1})});if(pick=='wall')return wallGame();if(pick)return playGame(pick)};
const dockGames=()=>{$('bgm').hidden=!TRYALL&&!Object.keys(G.fun||{}).length};dockGames();
function openGames(){const all=Object.entries(ARCADE).filter(([k])=>ready(k)),cardOf=([k,g])=>`<button class="set" data-game="${k}"><span>${g.pic}</span><b lang="zh-CN">${bare(g.zh)}</b><small>${esc(g.en)}</small>${starRow(G.best?.[k]?.s||0)}</button>`,met1=all.filter(([k])=>found1(k)),rest=TRYALL?all.filter(([k])=>!found1(k)):[];
 sheet(`<h2>${qz('游戏')} <span class="mute">Games</span></h2>${met1.length?`<div class="sets games">${met1.map(cardOf).join('')}</div>`:''}${rest.length?`${met1.length?'<h3 class="mute">Not met yet</h3>':''}<div class="sets games">${rest.map(cardOf).join('')}</div>`:''}`,'tall');inBook=true}
