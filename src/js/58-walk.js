/* ---------- walking with keys or a joystick ----------
   Arrows and WASD on a computer, a joystick on a touch screen (right, left or off, G.stick). Up is up on the screen; two arrows at once follow the streets.
   Walking on against a building beside its door goes in. With keys, the thing or door in reach gets a mark, and Enter or the space bar uses it. Tapping stays as it was. */
const KEYS9={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},down9=new Set();
let pull9=null,wait9=false,push9=0,keyed9=false;   // the joystick's pull, whether it must be let go first, how long someone has pushed against a wall
const idle9=()=>!paused&&!$('pop').classList.contains('on')&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
/* The direction on the ground, of length one or less. */
function dir9(){if(paused||$('pop').classList.contains('on')){down9.clear();if(pull9){pull9=null;wait9=true;knob9()}return null}
 if(down9.size){let a=0,b=0;for(const k of down9){a+=KEYS9[k][0];b+=KEYS9[k][1]}const x=a+b,y=b-a,d=Math.hypot(x,y);return d?[x/d,y/d,1]:null}
 if(!pull9)return null;const [x,y]=unIso(...pull9),d=Math.hypot(x,y);return d?[x/d,y/d,Math.min(1,.4+.6*Math.hypot(...pull9))]:null}
/* What is in reach: [distance, x, y, height of the mark, what it does]. */
function reach9(){const L=findList().map(f=>[Math.hypot(f[0]-G.x,f[1]-G.y)-.3,f[0],f[1],48,()=>foundIt(f)]);
 if(MAP==HOME)for(const o of things()){const n=o.near||[o.x,o.y+.6];L.push([Math.min(Math.hypot(o.x-G.x,o.y-G.y),Math.hypot(n[0]-G.x,n[1]-G.y)),o.x,o.y,(o.z||0)+o.r*.7+12,()=>touch(o)])}else for(const k in MAP.door){const d=MAP.door[k];L.push([Math.hypot(d[0]-G.x,d[1]-G.y),d[0],d[1],70,()=>enter(k)])}
 return L.filter(l=>l[0]<1.3).sort((a,b)=>a[0]-b[0])[0]}
/* The door beside which someone pushes against its building. */
function pushed9(x,y){for(const h of MAP.hit){const d=MAP.door[h[0]];if(d&&Math.hypot(d[0]-G.x,d[1]-G.y)<1.9&&x>h[1]-.2&&x<h[3]+.2&&y>h[2]-.2&&y<h[4]+1)return h[0]}}
function walk9(dt){const d=dir9();if(!d){push9=0;return false}path=[];arrive=null;cam.free=0;const s=(G.energy<15?2.3:3.9)*dt*d[2],fx=G.x,fy=G.y,go=(x,y)=>{if(!free(x,y))return false;G.x=x;G.y=y;return true};
 if(!free(fx,fy)){/* in a doorway: out to the nearest free spot first */let b=null,m=9;for(let i=-8;i<9;i++)for(let j=-8;j<9;j++){const e=Math.hypot(i,j)/4;if(e<m&&free(fx+i/4,fy+j/4)){m=e;b=[fx+i/4,fy+j/4]}}if(b){const k=Math.min(1,s/(m||1));G.x+=(b[0]-fx)*k;G.y+=(b[1]-fy)*k}}
 else if(!go(fx+d[0]*s,fy+d[1]*s)){const X=Math.abs(d[0])>.3&&go(fx+d[0]*s,fy),Y=!X&&Math.abs(d[1])>.3&&go(fx,fy+d[1]*s),k=pushed9(fx+(X?0:d[0]),fy+(Y?0:d[1]));
  if(k&&(push9+=dt)>.18){push9=0;wait9=!!pull9;pull9=null;knob9();down9.clear();enter(k);return true}}
 else push9=0;
 if(G.x!=fx||G.y!=fy){moving=true;turn(G.x-fx,G.y-fy,dt)}return true}
function mark9(c){if(!keyed9||paused||moving)return;const r=reach9();if(!r)return;const p=iso(r[1],r[2],r[3]),y=p[1]+Math.sin(ph*5)*3;rr(c,p[0]-15,y-30,30,28,8,'#fffdf8');poly(c,[[p[0]-6,y-3],[p[0]+6,y-3],[p[0],y+6]],'#fffdf8');c.strokeStyle='#c8281f';c.lineWidth=2.6;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(p[0]+7,y-22);c.lineTo(p[0]+7,y-14);c.lineTo(p[0]-7,y-14);c.moveTo(p[0]-3,y-18.5);c.lineTo(p[0]-7.5,y-14);c.lineTo(p[0]-3,y-9.5);c.stroke()}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||!idle9())return;if(KEYS9[e.code]){e.preventDefault();keyed9=true;if(!e.repeat)down9.add(e.code)}
 else if((e.code=='Enter'||e.code=='Space')&&keyed9&&!e.repeat){const r=reach9();if(r){e.preventDefault();document.activeElement?.blur();path=[];arrive=null;r[4]()}}});
/* Escape closes the word card, then the panel, as their crosses do. It never leaves a place or a game: that would lose a round by accident. */
addEventListener('keydown',e=>{if(e.key!='Escape'||e.isComposing)return;if(e.repeat){if(someOpen())e.preventDefault();return}if($('pop').classList.contains('on')){e.preventDefault();closeWord()}
 else if($('sheet').classList.contains('on')&&$('sheet').querySelector('.close')?.offsetParent){e.preventDefault();if(sheetUp)sheetUp();else closeAll()}else if(someOpen())e.preventDefault()/* the browser would take it for the back button */},true);
addEventListener('keyup',e=>down9.delete(e.code));addEventListener('blur',()=>{down9.clear();pull9=null;knob9()});
/* the joystick */
const TOUCH9=matchMedia('(pointer:coarse)');
function knob9(){$('stick').firstChild.style.transform=pull9?`translate(${pull9[0]*17}px,${pull9[1]*17}px)`:''}
function stick9(){const s=TOUCH9.matches?G.stick||'r':'';$('stick').hidden=!s||s=='0';for(const k of 'lr')document.body.classList.toggle('stick'+k,s==k)}
/* The knob stays under the finger up to its edge, and there the walk is at full speed. Only the latest place of the finger counts, and the newest finger. */
{const S=$('stick');let id=null,mx=0,my=0;const at=e=>{const x=(e.clientX-mx)/17,y=(e.clientY-my)/17,d=Math.hypot(x,y),k=d>1?1/d:1;if(!wait9){pull9=d<.2?null:[x*k,y*k];knob9()}};
 S.addEventListener('pointerdown',e=>{id=e.pointerId;const b=S.getBoundingClientRect();mx=b.left+b.width/2;my=b.top+b.height/2;wait9=false;keyed9=false;at(e);try{S.setPointerCapture(id)}catch(x){}/* the phone may have dropped the touch already */});S.addEventListener('pointermove',e=>{if(e.pointerId==id)at(e)});
 const up=e=>{if(e.pointerId==id){id=null;pull9=null;wait9=false;knob9()}};S.addEventListener('pointerup',up);S.addEventListener('pointercancel',up);S.addEventListener('lostpointercapture',up);S.addEventListener('contextmenu',e=>e.preventDefault())}
TOUCH9.addEventListener('change',stick9);stick9();
$('bbk').addEventListener('click',()=>{if(!TOUCH9.matches)return;$('sheet').querySelector('.voice9').insertAdjacentHTML('afterend',`<div class="row stk9"><span aria-hidden="true">🕹️</span><div class="tabs" id="jstk" role="group" aria-label="Joystick">${[['l','Left'],['0','Off'],['r','Right']].map(([k,n])=>`<button data-sk="${k}" aria-pressed="${(G.stick||'r')==k}">${n}</button>`).join('')}</div></div>`);
 $('jstk').addEventListener('click',e=>{const k=e.target.dataset.sk;if(!k)return;G.stick=k;save();stick9();for(const b of $('jstk').children)b.setAttribute('aria-pressed',b.dataset.sk==k)})});
