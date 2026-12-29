/* ---------- walking, camera, time ---------- */
const CITY_DOOR={b1:[4.5,5.8],noodle:[10.5,6.1],b2:[16.5,5.8],shop:[23.5,5.9],pharm:[30.1,5.8],b3:[35.5,5.8],metro:[10,11.6],park:[20.5,12.6],table:[24.2,13.5]};
const CITY_HIT=[['b1',2,.4,7,5,190],['noodle',7.5,0,13.5,5.9,92],['b2',14,.4,19,5,190],['shop',20,.6,27,5,70],['pharm',28,.6,32,5,62],['b3',33,.4,38,5,190],['metro',4,12.4,9.5,15,60],['table',22.1,13.7,24.1,15.3,34]];
const cityFree=(x,y)=>{if(x<.4||x>MW-.4||y<5.2||y>MH-.4)return false;if(y>7&&y<10.6)return (x>9.2&&x<12.2)||(x>25.8&&x<28.6);if(x>4&&x<9.6&&y>12.2&&y<15.4)return false;if(x>18.6&&x<22&&y>14)return false;if(x>21.9&&x<24.1&&y>13.6&&y<15.4)return false;if(x>29.3&&x<32.7&&y>12.1&&y<13.4)return false;return true};
/* Nobody walks through a bench, a tree trunk or the post of a sign or lamp. */
const POST={tree:.4,lamp:.3,post:.3};
const inWay=(p,x,y)=>p[4]?x>p[4][0]-.3&&x<p[4][2]+.3&&y>p[4][1]-.3&&y<p[4][3]+.3:!!POST[p[3]]&&Math.hypot(p[0]-x,p[1]-y)<POST[p[3]];
/* Passers-by keep to their line and step round what stands on it. */
function aside(n){const y=n.y0??=n.y,a=n.x-.2,b=n.x+.2;for(const p of MAP.props){const r=p[4]?[p[4][0]-.6,p[4][1]-.35,p[4][2]+.6,p[4][3]+.35]:POST[p[3]]?[p[0]-.8,p[1]-.4,p[0]+.8,p[1]+.4]:0;if(r&&b>r[0]&&a<r[2]&&y>r[1]&&y<r[3])return y-r[1]<r[3]-y?r[1]:r[3]}return y}
const free=(x,y)=>MAP.free(x,y)&&!MAP.props.some(p=>inWay(p,x,y));
let path=[],arrive=null,ph=0,mdir=1,mback=false,moving=false,cam={x:0,y:0,z:1.35,free:0},paused=0,VW=0,VH=0;
function route(tx,ty){const N=2,k=(a,b)=>a*1000+b,s=[Math.round(G.x*N),Math.round(G.y*N)];let g=null,bd=1e9;
 for(let a=0;a<=MW*N;a++)for(let b=0;b<=MH*N;b++)if(free(a/N,b/N)){const d=(a/N-tx)**2+(b/N-ty)**2;if(d<bd){bd=d;g=[a,b]}}
 if(!free(s[0]/N,s[1]/N)){let sd=1e9,ss=s;for(let a=s[0]-3;a<=s[0]+3;a++)for(let b=s[1]-3;b<=s[1]+3;b++)if(free(a/N,b/N)){const d=(a/N-G.x)**2+(b/N-G.y)**2;if(d<sd){sd=d;ss=[a,b]}}s[0]=ss[0];s[1]=ss[1]}
 const D=new Map([[k(...s),0]]),P=new Map(),Q=[[0,...s]];
 while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const [,a,b]=Q.splice(m,1)[0];if(a==g[0]&&b==g[1])break;const d=D.get(k(a,b));
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){if(!i&&!j)continue;const A=a+i,B=b+j;if(!free(A/N,B/N))continue;const e=d+Math.hypot(i,j);if(e<(D.get(k(A,B))??1e9)){D.set(k(A,B),e);P.set(k(A,B),[a,b]);Q.push([e+Math.hypot(A-g[0],B-g[1]),A,B])}}}
 const out=[];let q=g;while(q&&(q[0]!=s[0]||q[1]!=s[1])){out.unshift([q[0]/N,q[1]/N]);q=P.get(k(...q))}return straight(out)}
/* Skip waypoints that can be passed in a straight line, so people do not zigzag from tile to tile. */
function clear(a,b){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*5);for(let i=0;i<=n;i++)if(!free(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true}
function straight(p){const out=[];let at=[G.x,G.y],i=0;while(i<p.length){let j=p.length-1;while(j>i&&!clear(at,p[j]))j--;out.push(at=p[j]);i=j+1}return out}
/* Walk as near as possible to a spot, then do something there. */
function walkNear(x,y,fn){cam.free=0;path=route(x,y);arrive=fn;if(!path.length){arrive=null;fn()}}
function walkTo(k){const d=MAP.door[k];cam.free=0;path=route(...d);path.push(d);arrive=()=>enter(k);if(Math.hypot(G.x-d[0],G.y-d[1])<.4){path=[];arrive=null;enter(k)}}
const toW=(sx,sy)=>{const x=(sx-VW/2)/cam.z+cam.x,y=(sy-VH/2)/cam.z+cam.y;return [x,y]};
const unIso=(x,y)=>[(x/32+y/16)/2,(y/16-x/32)/2];
const inP=(p,q)=>{let r=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>p[1])!=(q[j][1]>p[1])&&p[0]<(q[j][0]-q[i][0])*(p[1]-q[i][1])/(q[j][1]-q[i][1])+q[i][0])r=!r;return r};
function tapWorld(sx,sy){const p=toW(sx,sy);if(petTap(p)||tapFind(p))return;if(MAP.tap)return MAP.tap(p);
 for(const s of MAP.signs){const q=iso(s[0]+(s[0]==12.6?.2:0),s[1]-.1);if(Math.abs(p[0]-q[0])<s[2].length*9&&p[1]<q[1]-34&&p[1]>q[1]-74){sign(s);return}}
 for(let i=MAP.hit.length-1;i>=0;i--){const [k,a,b,c,d,h]=MAP.hit[i];if(inP(p,[iso(a,d),iso(c,d),iso(c,b),iso(c,b,h),iso(a,b,h),iso(a,d,h)])){walkTo(k);return}}
 const [x,y]=unIso(...p);if(x<-1||y<-1||x>MW+1||y>MH+1)return;if(MAP==CITY&&y>12.1&&y<13.4&&x>19.5&&x<26.5){walkTo('park');return}cam.free=0;arrive=null;path=route(x,y)}
function sign(s){sheet(`<div class="plate">${zh(s[2],s[3])}</div>`);used(s[2])}

/* Drag to look around, pinch or wheel to zoom, tap to walk. */
{const P=new Map();let mv=0,pd=0;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==1)mv=0;pd=0});
 cv.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);mv+=Math.abs(dx)+Math.abs(dy);
  if(P.size==1&&mv>10){cam.free=1;cam.x-=dx/cam.z;cam.y-=dy/cam.z;const q=unIso(cam.x,cam.y);const r=iso(clamp(q[0],0,MW),clamp(q[1],0,MH));cam.x=r[0];cam.y=r[1]}
  else if(P.size==2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)cam.z=clamp(cam.z*d/pd,.6,2.4);pd=d;mv=99}});
 const up=e=>{if(P.delete(e.pointerId)&&!P.size&&mv<=10&&e.type=='pointerup')tapWorld(e.clientX,e.clientY)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();cam.z=clamp(cam.z*(e.deltaY<0?1.1:.9),.6,2.4)},{passive:false})}

const CITY_NPC=[['x1',3,6.4,.5],['x2',20,6.6,-.35],['x3',12,11.3,.6],['x1',30,11.4,-.5],['x2',36,6.2,.4],['x3',25,6.3,-.55]].map(a=>({L:LOOKS[a[0]],x:a[1],y:a[2],v:a[3],ph:rnd(9)}));
const CITY_CARS=[{x:-6,y:8,v:-3.2,car:1,k:'#2f9e8f',taxi:1},{x:8,y:9.7,v:2.6,k:'#fff'},{x:30,y:9.6,v:3.5,car:1,k:'#d8d9d6'},{x:22,y:7.9,v:-2.3,k:'#fff'}];
const CITY={w:40,h:16,ground:cityBake,props:CITY_PROPS,door:CITY_DOOR,hit:CITY_HIT,free:cityFree,signs:SIGNS,npc:CITY_NPC,cars:CITY_CARS};
function shade(){const h=G.t/60;const S=[[5,.55,'18,24,70'],[6.5,.22,'255,150,90'],[8,0,'255,200,140'],[16.5,0,'255,170,90'],[18.3,.24,'240,110,60'],[19.6,.46,'50,40,110'],[21,.56,'16,20,66'],[29,.56,'16,20,66']];let i=0;while(i<S.length-2&&h>S[i+1][0])i++;const a=S[i],b=S[i+1],f=clamp((h-a[0])/(b[0]-a[0]),0,1);const ca=a[2].split(',').map(Number),cb=b[2].split(',').map(Number);return [a[1]+(b[1]-a[1])*f,ca.map((v,j)=>v+(cb[j]-v)*f|0).join(',')]}
/* Up or down, the view stops at the edge of the place, so the screen is not half empty. The cards at the top cover the first 150 pixels. */
function inView(y){const h=VH/2/cam.z,a=-110+h-150/cam.z,b=(MW+MH)*16+50-h;return a<b?clamp(y,a,b):(a+b)/2}
let last=0,acc=0,tdir=1,tback=false,held=0;
/* The way someone faces changes only once a new direction has lasted a moment, so short bends round furniture do not make the head flicker. */
function turn(dx,dy,dt){const d=Math.hypot(dx,dy);if(!d)return;const sx=(dx-dy)/d,sy=(dx+dy)/d,w=Math.abs(sx)>.2?sx>0?1:-1:mdir,b=sy<-.35||sy<.1&&mback;if(w==mdir&&b==mback){held=0;tdir=w;tback=b;return}if(w!=tdir||b!=tback){tdir=w;tback=b;held=0}held+=dt;if(held>=(path.length>1?.16:.05)){mdir=w;mback=b;held=0}}
/* How far in front someone at x, y stands. Beside a wide thing its middle is no guide: b holds the ground it covers. */
function depth(x,y,list){let k=x+y;for(const [z,,b] of list)if(b&&x>b[0]-1.3&&x<b[2]+1.3&&y>b[1]-1.3&&y<b[3]+1.3){if(x>=b[0]&&y>=b[1])k=Math.max(k,z+.01);else if(x<=b[2]&&y<=b[3])k=Math.min(k,z-.01)}return k}
let walked9=-1e9;   // when someone last walked
function step(dt){ph+=dt;if(moving)walked9=performance.now();moving=false;
 if(!walk9(dt)&&!paused){if(path.length){let s=(G.energy<15?2.3:3.9)*dt;const fx=G.x,fy=G.y;while(s>0&&path.length){const [tx,ty]=path[0],dx=tx-G.x,dy=ty-G.y,d=Math.hypot(dx,dy);if(d<=s){G.x=tx;G.y=ty;path.shift();s-=d}else{G.x+=dx/d*s;G.y+=dy/d*s;s=0}}moving=true;turn(G.x-fx,G.y-fy,dt);if(!path.length&&arrive){const a=arrive;arrive=null;moving=false;a()}}}
 if(!paused){petStep(dt);if(!calm()&&document.hasFocus())acc+=dt;while(acc>=1.2){acc-=1.2;pass(1,true)}}
 for(const n of MAP.npc){n.x+=n.v*dt;n.ph+=dt*.6;n.y+=clamp(aside(n)-n.y,-dt*Math.abs(n.v),dt*Math.abs(n.v));if(n.x>(n.b||MW-1)&&n.v>0||n.x<(n.a||1)&&n.v<0)n.v*=-1}for(const v of MAP.cars){v.x+=v.v*dt;if(v.x>MW+7)v.x=-7;if(v.x<-7)v.x=MW+7}
 const L=!path.length&&!moving&&MAP.look&&MAP.look(),q=L?iso((G.x+L[0]*2)/3,(G.y+L[1]*2)/3,30):iso(G.x,G.y,30);if(!cam.free){const e=Math.pow(.002,dt);cam.x=follow(cam.x,q[0],cam.qx,e,dt);cam.y=follow(cam.y,q[1]=inView(q[1]),cam.qy,e,dt);cam.qx=q[0];cam.qy=q[1]}else cam.qx=NaN}
/* The view follows someone who walks at an even speed by the same distance however long the frames are; otherwise the street would tremble when they differ. */
const follow=(c,q,was,e,dt)=>{const d=q-was,v=dt>0&&Math.abs(d)<60?d/dt/6.2146:0;return q-v+(c-(v?was:q)+v)*e};
/* After zooming, once the hand rests, the ground is painted again for the new size. */
let zoomed=0,zAt=0;
let sky0='',dusk0='';
function draw(){const dpr=DPR()*fine9,W=Math.round(VW*dpr),H=Math.round(VH*dpr);for(const c of [cv,fx])if(c.width!=W||c.height!=H){c.width=W;c.height=H}
 const s=dpr*cam.z,now=performance.now();if(s!=zoomed){zoomed=s;zAt=now;STILL.clear()}else if(BS&&zAt&&now-zAt>250&&!moving){zAt=0;if(Math.abs(fitBS()-BS)>1e-6)bake()}
 const h=G.t/60,sky=h<6||h>19.5?'#1d2b4a':h<7.5?'#e2a48c':h>17.8?'#d98a6b':G.wx=='晴'?'#8cc8cf':'#9fb3b6';if(sky!=sky0)document.body.style.background=sky0=sky;
 /* Whole pixels, for the ground and everything on it alike. */
 const ox=Math.round((VW/2-(cam.x+OX)*cam.z)*dpr),oy=Math.round((VH/2-(cam.y+OY)*cam.z)*dpr),world=c=>{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.setTransform(s,0,0,s,ox+OX*s,oy+OY*s)};
 bg.style.transform=`translate(${ox/dpr}px,${oy/dpr}px) scale(${cam.z})`;
 world(cx);stillN=zAt&&now-zAt<250?1:0;const seen=(x,y)=>{const q=iso(x,y);return Math.abs(q[0]-cam.x)<VW/2/cam.z+420&&q[1]>cam.y-VH/2/cam.z-200&&q[1]<cam.y+VH/2/cam.z+420};
 const Z=[...MAP.props.filter(p=>seen(p[0],p[1])).map(p=>[p[0]+p[1],p[2],p[4],p]),...(MAP.things?MAP.things():[])],at=(x,y)=>depth(x,y,wide),wide=Z.filter(z=>z[2]);const rain=G.wx=='下雨';for(const n of MAP.npc)if(h>6&&h<23)Z.push([at(n.x,n.y),c=>person(c,n.x,n.y,n.L,{walk:1,ph:n.ph,dir:n.v>0?1:-1,umb:rain})]);for(const v of MAP.cars)if(v.x>-.5&&v.x<MW+.5)Z.push([v.x+v.y,c=>scooter(c,v)]);
 Z.push([at(G.x,G.y),c=>person(c,G.x,G.y,myLook(),{walk:moving,ph,dir:mdir,back:mback&&moving,umb:rain&&G.bag['伞']})]);if(MAP.sprites)Z.push(...MAP.sprites(at));Z.push(...petSprite(at),...findSprites());Z.sort((a,b)=>a[0]-b[0]);for(const z of Z)z[3]?still(cx,z[1],z[3][0],z[3][1],s,ox,oy):z[1](cx);
 const [a,k]=shade(),dusk=a>.01?`rgb(${k.split(',').map(v=>255-(255-v)*a|0)})`:'',lit=dusk&&MAP==CITY&&(h<6.5||h>18),wish=G.wish&&!paused&&!moving;if(dusk!=dusk0){$('dusk').hidden=!dusk;$('dusk').style.background=dusk0=dusk}
 /* The lights, and rain and marks, on pictures of their own that are only there when needed. */
 lampsOn(lit?clamp(h<6.5?6.5-h:(h-18)/1.5,0,1):0,ox,oy,dpr);const way=wayNow8(now),front=!!(way||rain||wish||keyed9&&!moving||MAP.over&&(G.stage=='baby'||!moving));if(fx.hidden==front)fx.hidden=!front;if(!front)return;world(fc);
 if(MAP.over)MAP.over(fc);if(way)wayDraw8(fc,way);mark9(fc);
 if(wish){const p=iso(G.x,G.y,72);rr(fc,p[0]-14,p[1]-14,28,18,9,'#fff');fc.fillStyle='#2a211c';for(const d of [-6,0,6]){fc.beginPath();fc.arc(p[0]+d,p[1]-5,1.9,0,7);fc.fill()}}
 if(rain){fc.setTransform(dpr,0,0,dpr,0,0);fc.strokeStyle='rgba(220,235,245,.4)';fc.lineWidth=1.2;fc.beginPath();for(let i=0;i<90;i++){const x=(i*97+ph*60)%VW,y=(i*53+ph*900*(1+i%3*.2))%VH;fc.moveTo(x,y);fc.lineTo(x-3,y+13)}fc.stroke()}}
/* Slow frames are walked in several short steps, so that people keep their speed on a slow phone; after a real stop the rest is let go.
   When walking stays below about 45 frames a second, the street is drawn with fewer pixels, a step at a time; the next time the page opens it tries one step more again. Where fewer pixels do not help (a phone that saves power), the last step is taken back and that is that. */
const FINE9='life1fine';let fine9=1,slowT=0,slowN=0,slow0=0;try{fine9=clamp((+localStorage.getItem(FINE9)||1)/.8,.5,1)}catch(e){}
function pace9(raw){if(!moving||raw>.25){slowT=slowN=0;return}slowT+=raw;if(++slowN<45)return;const f=slowT/slowN;slowT=slowN=0;let q=fine9;if(slow0>0&&f>slow0*.93){q/=.8;slow0=-1}else if(slow0>=0&&f>.0222&&DPR()*q*.8>1.4){slow0=f;q*=.8}else if(slow0>0)slow0=0;if(q!=fine9){fine9=q;try{localStorage.setItem(FINE9,q)}catch(e){}}}
/* Behind an open page the street is painted now and then only, and not at all under a scene that covers it: that saves the battery. Someone who stands
   needs no more than 60 pictures a second, whatever the screen can do. */
let rest0=0;
function loop(t){const scene=$('scene').classList;if(paused||scene.contains('full')){if(!scene.contains('full')&&t-rest0>400){rest0=t;step(0);draw()}last=t;return void setTimeout(()=>loop(performance.now()),50)}
 if(!moving&&t-last<10)return void requestAnimationFrame(loop);const raw=(t-last)/1000||0;last=t;if(!scene.contains('full')){let d=clamp(raw,0,.15);do{const k=d>.05?d/Math.ceil(d/.05):d;step(k);d-=k}while(d>1e-4&&!paused&&!scene.contains('full'));pace9(raw);draw()}requestAnimationFrame(loop)}
function size(){VW=innerWidth;VH=innerHeight}
addEventListener('resize',size);
/* A phone may drop the memory of canvases while another app is in front: paint the ground and the scene picture anew on the way back. */
const repaint=()=>{if(document.visibilityState=='visible'&&MAP){bake();paintArt()}};
document.addEventListener('visibilitychange',repaint);addEventListener('pageshow',e=>{if(e.persisted)repaint()});for(const c of [cv,bg])c.addEventListener('contextrestored',repaint);$('art').addEventListener('contextrestored',repaint);
