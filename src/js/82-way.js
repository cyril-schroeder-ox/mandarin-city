/* ---------- the way there ----------
   Whoever does not get on for two minutes sees a dotted line to where the request leads, with an arrow over it. Only time in the street or at home
   counts, not an open page or another app, and it starts again once the request changes or a part of it is done. */
const WAY9={after:12e4,t:0,id:'',at:0};
const CITYWAY={home:()=>'b2',eat:()=>'noodle',buy:t=>t.need?.every(w=>G.bag[w])?t.b:'shop',meet:()=>'metro',face:()=>'metro',send:()=>null};
/* Where to go now: [key, x, y of the spot to stand on, x, y, height of the arrow]. */
function wayTo8(){const r=G.req;if(paused||!G.seenIntro)return null;
 if(MAP==HOME){if(r?.kind!='go')return null;const o=OBJ.find(o=>o.w==r.w);if(!o)return null;const n=o.near||[o.x,o.y+.6];return ['baby:'+r.k,n[0],n[1],o.x,o.y,(o.z||0)+o.r*.7+8]}
 const at=calm()?r?.at:(()=>{for(const t of G.tasks){const k=CITYWAY[t.k]?.(t);if(k)return k}})(),key=G.stage+':'+at,d=MAP.door[at],h=MAP.hit.find(h=>h[0]==at);if(!at||!d||!h)return null;return [key,d[0],d[1],(h[1]+h[3])/2,(h[2]+h[4])/2,h[5]+40]}
let way8=null,laid8=null;
/* The dots are laid once and stay where they are; those passed are gone. They are laid again when the goal changes or someone has left the way. */
const GAP8=.42;
function lay8(t,now){const px=path,ar=arrive,R=route(t[1],t[2]);path=px;arrive=ar;let b=0,m=1e9;R.forEach((p,i)=>{const d=Math.hypot(p[0]-G.x,p[1]-G.y);if(d<m-.01&&clear([G.x,G.y],p)){m=d;b=i}});
 const P=[[G.x,G.y],...R.slice(b)],dots=[];let left=.75;for(let i=1;i<P.length;i++){const [a,q]=[P[i-1],P[i]],n=Math.hypot(q[0]-a[0],q[1]-a[1]);let s=left;for(;s<=n;s+=GAP8)dots.push([a[0]+(q[0]-a[0])*s/n,a[1]+(q[1]-a[1])*s/n]);left=s-n}
 return {id:WAY9.id,at:now,w:[...t,dots],n:0}}
function wayNow8(now){const dt=clamp(now-WAY9.at,0,250);WAY9.at=now;if(paused||G.rset.ln){way8=null;return null}const t=wayTo8(),id=t?[t[0],G.tasks?.length,Object.keys(G.bag||{}).length,G.bg9?.[G.req?.k],G.req?.zh].join():'';
 if(id!=WAY9.id){WAY9.id=id;WAY9.t=0}else WAY9.t+=dt;if(!t||WAY9.t<WAY9.after){way8=laid8=null;return null}
 if(laid8?.id!=id)laid8=lay8(t,now);const L=laid8.w[6];let far=Math.hypot(t[1]-G.x,t[2]-G.y);for(let i=laid8.n;i<L.length;i++){const d=Math.hypot(L[i][0]-G.x,L[i][1]-G.y);if(d<far)far=d;if(d<.55)laid8.n=i+1}
 if(far>2.5&&now-laid8.at>1500)laid8=lay8(t,now);return way8=laid8.w}
function wayDraw8(c,w){c.fillStyle='#fff';c.strokeStyle='#c8281f';c.lineWidth=2;for(const d of w[6].slice(laid8.n)){const p=iso(d[0],d[1]);c.beginPath();c.ellipse(p[0],p[1],5,3,0,0,7);c.fill();c.stroke()}
 const q=iso(w[3],w[4],w[5]),y=q[1]+Math.sin(ph*5)*4;poly(c,[[q[0]-13,y-16],[q[0]+13,y-16],[q[0],y+4]],'#c8281f');
 /* beyond the screen: an arrow at its edge */
 const X=(q[0]-cam.x)*cam.z,Y=(q[1]-cam.y)*cam.z,hw=VW/2-26,top=-VH/2+170,bot=VH/2-40;if(Math.abs(X)<hw+10&&Y>top-20&&Y<bot+20)return;const ex=clamp(X,-hw,hw-(Y>-40?56:0)),ey=clamp(Y,top,bot),t=Math.atan2(Y-ey||0,X-ex||0),g=t;c.save();c.translate(cam.x+ex/cam.z,cam.y+ey/cam.z);c.rotate(g);c.scale(1/cam.z,1/cam.z);c.fillStyle='#fff';c.beginPath();c.arc(0,0,19,0,7);c.fill();poly(c,[[-7,-10],[12,0],[-7,10]],'#c8281f');c.restore()}
/* A stage of life to go to, for whoever has seen them all. */
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-stage]');if(!b||!$('sheet').contains(b))return;const k=b.dataset.stage;closeAll();if(k!=G.stage&&!paused){G.free=1;grow(k)}});

/* ---------- settings ---------- */
const PAUSE8=[[0,'Short'],[1,'Long'],[2,'Until I tap']];
const settings8=()=>`<h2>Settings</h2><h3>Revision</h3>${revForm(1)}<h3>Pause after a right answer</h3>${tabs9('pw',G.rset.pw||0,PAUSE8)}<h3>Say the right answer</h3>${tabs9('sa',G.rset.sa||0,[[0,'If not heard yet'],[1,'Always'],[2,'Never']])}<h3>Line to the next step</h3>${tabs9('ln',G.rset.ln||0,[[0,'On'],[1,'Off']])}<p class="mute">Shows the way after two minutes without progress.</p><h3>Colours</h3>${tabs9('cb',G.rset.cb||0,[[0,'Standard'],[1,'Colour-blind']])}<p class="tones8">${[['mā',1],['má',2],['mǎ',3],['mà',4]].map(([s,t])=>`<span class="t${t}">${s}</span>`).join(' ')}</p><h3>Crude words</h3>${tabs9('cr',G.rset.cr||0,[[0,'Off'],[1,'On']])}<p class="mute">Swear words and slang, only to understand them. They have a page in the encyclopedia.</p>`;
const colours8=()=>document.documentElement.classList.toggle('cb8',!!G.rset.cb);colours8();
$('sheet').addEventListener('click',e=>{const b=e.target.closest('.tabs[data-set] button');if(!b||b.closest('.form10'))return;const T=b.parentElement;G.rset[T.dataset.set]=+b.dataset.v;save();colours8();crudeSync();for(const x of T.children)x.setAttribute('aria-pressed',x==b)});
$('bbk').addEventListener('click',()=>{$('sheet').querySelector('.voice9').insertAdjacentHTML('beforebegin','<div class="row"><div>Settings</div><button class="go" id="jset" aria-label="Go">'+I.go+'</button></div>');$('jset').addEventListener('click',()=>sheet(settings8(),'tall set8'))});
