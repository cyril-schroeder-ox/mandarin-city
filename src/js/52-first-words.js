/* ---------- the first words, by ear ----------
   A baby hears a word long before it can read it. While a thing is shown, its name is said; the next time the name is only heard, and the right
   thing is tapped; then the word is seen written, and from the next time on it is read. A tap on Text shows what was said at any time, and
   then the answer counts as read. The same goes for the drills of the first two stages. */
const VOICE9={papa:'B',ye:'B',friend:'C'},SAID9=[];
{const W=STAGES.baby.words,both=z=>SAID9.push([z],['B',z]);for(const w of [...W.home,...W.people.slice(0,4)]){both(`这 是 ${w} 。`);for(const f of FIND)both(f[0].replace('@',w))}for(const k in DUTY)both(DUTY[k][1]);
 for(const w of W.food)SAID9.push([foodSay(w)]);for(const w of W.body)SAID9.push([`洗 ${w} ！`]);for(const w of W.clothes)SAID9.push([wearSay(w)]);for(const w of W.sky)both(`宝宝 ， 看 ${w} ！`)}
let byEar=null,label9=null;   // what is asked by ear now, and a word to write over its thing
const hearNow=w=>!G.mute&&!quiet9&&Math.random()<(G.sk[w]?.hr?.25:1);
const heardRight=w=>{const s=G.sk[w];if(s)s.hr=(s.hr||0)+1};
const sayAs=(who,z)=>sayLine(z,VOICE9[who]||'');
function earTalk(who,z,e,w){const top=()=>who?talk(who,z,e):big(z,e);byEar=null;if(!hearNow(w))return top();const me=byEar={w,z,who,top};setTimeout(()=>{if(byEar==me)sayAs(who,z)},200*PACE);
 return `<div class="hear9">${who?`<small>${zh(WHO[who])}</small>`:''}<button class="h9" data-h9 aria-label="Listen">${I.spk}</button><button class="en" data-t9>Text</button></div>`}
/* After a right answer by ear: the word as it is written. */
async function writtenNow(w){$('leave').hidden=true;$('body').innerHTML=`<div class="cue">${face(w,'ok')}<div class="py">${pyHTML(DICT[w][0])}</div></div>`;await dwell(4+w.length)}
const sayReq=()=>{const r=G.req;if(r&&G.stage=='baby'&&!G.mute&&!$('scene').classList.contains('on'))sayAs(r.who,r.zh)};
document.addEventListener('click',e=>{const h=e.target.closest?.('[data-h9]'),t=e.target.closest?.('[data-t9]');if(!h&&!t)return;if((h||t).closest('#task')){const r=G.req;if(!r)return;if(h)sayAs(r.who,r.zh);else{r.open=true;hudKey='';hud()}return}
 const b=byEar;if(!b)return;if(h)sayAs(b.who,b.z);else{byEar=null;t.closest('.hear9').outerHTML=b.top();addEN($('body'));fit(!askRes?.rows?.length)}});
/* The journal's switch for people who cannot listen now: nothing is said by itself or asked by ear. */
const muteBtn=()=>`<button class="ic mute9" data-mute aria-label="Sound" aria-pressed="${!G.mute}">${G.mute?'🔇':'🔊'}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-mute]');if(!b)return;G.mute=!G.mute;save();if(G.mute)hush();b.outerHTML=muteBtn()});
document.addEventListener('change',e=>{if(e.target.closest?.('.voice9'))speak('你好')});
