/* ---------- the way to something new ----------
   The first time someone is asked for an activity or a place, a dotted line leads there and an arrow stands over it, until it was done once. Later
   it comes back only after a wrong try. G.led: places found, by stage and name; the baby's games are counted in G.bg9. */
G.led=G.led||{};
const CITYWAY={home:()=>'b2',eat:()=>'noodle',buy:t=>t.need?.every(w=>G.bag[w])?t.b:'shop',meet:()=>'metro',face:()=>'metro',send:()=>null};
/* Where to go now: [key, x, y of the spot to stand on, x, y, height of the arrow]. */
function wayTo8(){const r=G.req;if(paused||!G.seenIntro)return null;
 if(MAP==HOME){if(r?.kind!='go'||!r.bad&&(G.bg9?.[r.k]||G.led['baby:'+r.k]))return null;const o=OBJ.find(o=>o.w==r.w);if(!o)return null;const n=o.near||[o.x,o.y+.6];return ['baby:'+r.k,n[0],n[1],o.x,o.y,(o.z||0)+o.r*.7+8]}
 const at=calm()?r?.at:(()=>{for(const t of G.tasks){const k=CITYWAY[t.k]?.(t);if(k&&!G.led[G.stage+':'+k])return k}})(),key=G.stage+':'+at,d=MAP.door[at],h=MAP.hit.find(h=>h[0]==at);if(!at||!d||!h||G.led[key])return null;return [key,d[0],d[1],(h[1]+h[3])/2,(h[2]+h[4])/2,h[5]+40]}
let way8=null,wayAt8=0,wayP8=null;
/* The line is worked out again while someone stands, now and then; on the way its first part is dropped as it is walked. */
function wayNow8(now){const t=wayTo8();if(!t){way8=null;return null}
 if(way8?.[0]!=t[0]||!moving&&now-wayAt8>1500&&wayP8&&Math.hypot(wayP8.x-G.x,wayP8.y-G.y)>.6){const px=path,ar=arrive;way8=[...t,route(t[1],t[2])];path=px;arrive=ar;wayAt8=now;wayP8={x:G.x,y:G.y}}
 return way8}
function wayDraw8(c,w){const L=[...w[6]];let b=0,m=1e9;L.forEach((p,i)=>{const d=Math.hypot(p[0]-G.x,p[1]-G.y);if(d<m-.01&&clear([G.x,G.y],p)){m=d;b=i}});const P=[[G.x,G.y],...L.slice(b)],D=.42;let left=.75;c.fillStyle='#fff';c.strokeStyle='#c8281f';c.lineWidth=2;
 for(let i=1;i<P.length;i++){const [a,q]=[P[i-1],P[i]],n=Math.hypot(q[0]-a[0],q[1]-a[1]);let s=left;for(;s<=n;s+=D){const p=iso(a[0]+(q[0]-a[0])*s/n,a[1]+(q[1]-a[1])*s/n);c.beginPath();c.ellipse(p[0],p[1],5,3,0,0,7);c.fill();c.stroke()}left=s-n}
 const q=iso(w[3],w[4],w[5]),y=q[1]+Math.sin(ph*5)*4;poly(c,[[q[0]-13,y-16],[q[0]+13,y-16],[q[0],y+4]],'#c8281f');
 /* beyond the screen: an arrow at its edge */
 const X=(q[0]-cam.x)*cam.z,Y=(q[1]-cam.y)*cam.z,hw=VW/2-26,top=-VH/2+170,bot=VH/2-40;if(Math.abs(X)<hw+10&&Y>top-20&&Y<bot+20)return;const ex=clamp(X,-hw,hw-(Y>-40?56:0)),ey=clamp(Y,top,bot),t=Math.atan2(Y-ey||0,X-ex||0),g=t;c.save();c.translate(cam.x+ex/cam.z,cam.y+ey/cam.z);c.rotate(g);c.scale(1/cam.z,1/cam.z);c.fillStyle='#fff';c.beginPath();c.arc(0,0,19,0,7);c.fill();poly(c,[[-7,-10],[12,0],[-7,10]],'#c8281f');c.restore()}
/* A place counts as found once it was entered while it was asked for. */
{const go=enter8=>async k=>{const w=way8?.[0];if(w&&w==G.stage+':'+k)G.led[w]=1;return enter8(k)};for(const k of ORDER){const S=STAGES[k];S.enter=go(S.enter)}}
/* A stage of life to go to, for whoever has seen them all. */
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-stage]');if(!b||!$('sheet').contains(b))return;const k=b.dataset.stage;closeAll();if(k!=G.stage&&!paused){G.free=1;grow(k)}});

/* ---------- settings ---------- */
const PAUSE8=[[0,'Short'],[1,'Long'],[2,'Until I tap']];
const settings8=()=>`<h2>Settings</h2><h3>Revision</h3>${revForm(1)}<h3>After a right answer</h3>${tabs9('pw',G.rset.pw||0,PAUSE8)}<h3>Colours</h3>${tabs9('cb',G.rset.cb||0,[[0,'Standard'],[1,'Colour-blind']])}<p class="tones8">${[['mā',1],['má',2],['mǎ',3],['mà',4]].map(([s,t])=>`<span class="t${t}">${s}</span>`).join(' ')}</p><h3>Crude words</h3>${tabs9('cr',G.rset.cr||0,[[0,'Off'],[1,'On']])}<p class="mute">Swear words and slang, only to understand them. They have a page in the encyclopedia.</p>`;
const colours8=()=>document.documentElement.classList.toggle('cb8',!!G.rset.cb);colours8();
$('sheet').addEventListener('click',e=>{const b=e.target.closest('.tabs[data-set] button');if(!b||b.closest('.form10'))return;const T=b.parentElement;G.rset[T.dataset.set]=+b.dataset.v;save();colours8();crudeSync();for(const x of T.children)x.setAttribute('aria-pressed',x==b)});
$('bbk').addEventListener('click',()=>{$('sheet').querySelector('.voice9').insertAdjacentHTML('beforebegin','<div class="row"><div>Settings</div><button class="go" id="jset" aria-label="Go">'+I.go+'</button></div>');$('jset').addEventListener('click',()=>sheet(settings8(),'tall set8'))});
