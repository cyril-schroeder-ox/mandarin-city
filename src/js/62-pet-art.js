/* ---------- the pet: drawing and following (shared with Lebenslauf, no text in here) ----------
   drawPet(ctx, x, y, scale, {k:'dog'|'cat', coat, age}, {pose, ph, dir, back, sad, foam})
   x, y: where it stands. scale 1 is street size, next to a person 50 high. age: 0 newborn, 1 grown up, 2 old (grey muzzle).
   pose: stand walk sit lie sleep jump beg paw roll. ph: seconds that go on. foam: list of the parts with soap on them. */
const COATS={
 yellow:{a:'#dba85c',b:'#f6e3bd',ear:'flop',tail:'curl'},white:{a:'#fbf7ee',b:'#fff',ear:'flop',tail:'fluff',fur:1,s:.82},panda:{a:'#30313a',b:'#f7f4ee',ear:'flop',tail:'fluff',s:1.35,fur:1},
 brown:{a:'#8a5534',b:'#d9b48c',ear:'up',tail:'long',s:.92},grey:{a:'#9a9da3',b:'#e2e3e4',ear:'flop',tail:'fluff',fur:1,s:.95},
 orange:{a:'#e8944a',b:'#fdf0dc',st:'#c8702c',tail:'long',s:1.08},black:{a:'#2c2a30',b:'#3a3840',eye:'#e6c84a',tail:'long'},calico:{a:'#fbf6ec',b:'#fff',sp:['#e8944a','#3a322e'],tail:'long'},
 tabby:{a:'#a39a8c',b:'#e9e3d8',st:'#6c6458',tail:'long'},snow:{a:'#fdfbf6',b:'#fff',eye:'#6fb1d8',tail:'fluff',fur:1,s:1.12}};
function drawPet(c,x,y,scale,P,o={}){
 const K=typeof P.coat=='string'?COATS[P.coat]:P.coat,cat=P.k=='cat',age=P.age??1,young=clamp(1-age,0,1),old=age>1.5,pose=o.pose||'stand',ph=o.ph||0,s=scale*(K.s||1)*(1-.42*young),big=1+.32*young;
 const line=(...q)=>{c.beginPath();c.moveTo(q[0],q[1]);if(q.length>4)c.quadraticCurveTo(q[2],q[3],q[4],q[5]);else c.lineTo(q[2],q[3]);c.stroke()},ell=(x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill()},shade=dim9(K.a,.86),walk=pose=='walk',sw=walk?Math.sin(ph*11):0;
 c.save();c.translate(x,y);const up=pose=='jump'?Math.abs(Math.sin(ph*5))*13:0;c.fillStyle='rgba(20,25,35,.22)';ell(0,0,(pose=='sleep'?15:17-up*.4)*s,4.5*s);c.translate(0,-up*s);c.scale((o.dir<0?-1:1)*s,s);c.lineCap=c.lineJoin='round';
 /* the head, at its neck */
 const head=(hx,hy,{shut,low,tilt=0}={})=>{c.save();c.translate(hx,hy);c.rotate(tilt+(low?.28:0));c.scale(big,big);
  if(cat){c.fillStyle=K.a;for(const d of [-1,1]){c.beginPath();c.moveTo(d*6.6,-4);c.lineTo(d*5.6,-12.5);c.lineTo(d*1,-7);c.fill()}c.fillStyle='#efa9a0';for(const d of [-1,1]){c.beginPath();c.moveTo(d*5.6,-6);c.lineTo(d*5.2,-10);c.lineTo(d*2.7,-7);c.fill()}
   c.fillStyle=K.a;ell(0,-1,8.4,7.3);if(K.sp){c.fillStyle=K.sp[0];c.beginPath();c.arc(-3.5,-4,4.2,2.6,6.4);c.fill();c.fillStyle=K.sp[1];c.beginPath();c.arc(4.4,-4,3.4,3,6.8);c.fill()}if(K.st){c.strokeStyle=K.st;c.lineWidth=1.2;for(const d of [-2.4,0,2.4])line(d,-8,d*.8,-5)}
   c.fillStyle=old?'#dcd9d4':K.b;ell(0,2.6,4.2,2.9)}
  else{if(K.ear=='up'){c.fillStyle=shade;for(const d of [-1,1]){c.beginPath();c.moveTo(d*7-.5,-3);c.lineTo(d*6,-13);c.lineTo(d*1,-7);c.fill()}}
   c.fillStyle=K.a;ell(0,-1,8.6,8);if(K.fur)for(let i=0;i<7;i++){const a=i*.9;ell(Math.cos(a)*7,-1+Math.sin(a)*6.4,2.8,2.8)}
   c.fillStyle=old?'#dedbd6':K.b;ell(1.4,2.8,5.4,4);if(K==COATS.panda){c.fillStyle=K.b;ell(1,-4,1.7,5)}
   if(K.ear!='up'){c.fillStyle=K==COATS.white?'#ecdcc0':shade;ell(-7.6,.4,3,6.4,.22);ell(7.8,.4,3,6.4,-.22)}}
  const ey=-1.6,ex=3.4;if(shut||pose=='sleep'){c.strokeStyle='#2a1d18';c.lineWidth=1.2;for(const d of [-1,1]){c.beginPath();c.arc(d*ex+.6,ey-.4,1.7,.3,2.8);c.stroke()}}else{if(K.eye){c.fillStyle=K.eye;ell(-ex+.6,ey,2.1,2.3);ell(ex+.6,ey,2.1,2.3)}c.fillStyle=K.eye?'#17130f':K.a=='#30313a'?'#0e0e12':'#2a1d18';if(K.a=='#30313a'){c.fillStyle='#fff';ell(-ex+.6,ey,2.2,2.3);ell(ex+.6,ey,2.2,2.3);c.fillStyle='#17130f'}ell(-ex+.6,ey,K.eye?.9:1.6,1.9);ell(ex+.6,ey,K.eye?.9:1.6,1.9);if(!K.eye){c.fillStyle='#fff';ell(-ex+1.1,ey-.7,.55,.55);ell(ex+1.1,ey-.7,.55,.55)}}
  if(o.sad){c.strokeStyle='#2a1d18';c.lineWidth=.9;line(-5,-5.2,-2,-6.2);line(6.2,-5.2,3.2,-6.2)}
  c.fillStyle=cat?'#d9857c':'#221a18';ell(cat?.4:1.6,cat?1:.9,cat?1.2:2,cat?.9:1.5);c.strokeStyle=K.a=='#2c2a30'?'#777':'#5c3a30';c.lineWidth=.9;c.beginPath();if(o.sad)c.arc(1,5.4,1.8,3.5,5.9);else{c.arc(-.6,2.6,1.7,.2,2.6);c.moveTo(3.4,3.2);c.arc(1.9,2.6,1.7,.5,2.9)}c.stroke();
  if(!cat&&!o.sad&&(walk||pose=='jump'||pose=='beg')){c.fillStyle='#e8747c';rr(c,.6,4.3,2.7,4,1.3,'#e8747c')}
  if(cat){c.strokeStyle=K.a=='#2c2a30'?'rgba(255,255,255,.5)':'rgba(70,60,55,.45)';c.lineWidth=.5;for(const d of [-1,1])for(const e of [0,1.6])line(d*3.6,2.4+e*.6,d*10,1.4+e*1.6)}
  if(o.foam?.includes('head'))foam9(c,0,-6,7);if(o.foam?.includes('ears')){foam9(c,-7,-4,3);foam9(c,7,-4,3)}c.restore()};
 const tail=(tx,ty,lift=1)=>{const w=o.sad||pose=='sleep'?0:Math.sin(ph*(cat?2.2:walk||pose=='jump'||o.glad?13:5))*(cat?2.5:3.4);c.strokeStyle=K.a;if(o.sad)lift=-.5;
  if(K.tail=='curl'){c.lineWidth=3.6;c.beginPath();c.moveTo(tx,ty);if(lift>0)c.bezierCurveTo(tx-7,ty-5,tx-6+w,ty-15,tx+1+w,ty-11);else c.quadraticCurveTo(tx-6,ty+2,tx-5,ty+9);c.stroke()}
  else if(K.tail=='fluff'){c.fillStyle=K.a;for(let i=0;i<5;i++)ell(tx-i*2.1,ty-i*2.4*lift+w*i*.16,3+(i==2||i==3?1:0),3.1+(i==2?1:0));if(K==COATS.panda){c.fillStyle=K.b;ell(tx-9,ty-10*lift+w*.7,2.6,2.6)}}
  else{c.lineWidth=cat?3.2:3;c.beginPath();c.moveTo(tx,ty);c.bezierCurveTo(tx-8,ty-2*lift,tx-9+w*.4,ty-10*lift,tx-(cat?6:10)+w,ty-(cat?17:13)*lift);c.stroke()}
  if(o.foam?.includes('tail'))foam9(c,tx-5,ty-7*lift,4)};
 const legs=(L,h=10)=>{for(const [x,d,k] of L){c.strokeStyle=k;c.lineWidth=4;line(x,-h,x+d,-1.8);c.strokeStyle=K.b;c.lineWidth=3.6;line(x+d,-2,x+d+1,-2)}},coat=(x,y,a,b)=>{if(K.sp){c.fillStyle=K.sp[0];ell(x-a*.45,y-b*.3,a*.34,b*.55);c.fillStyle=K.sp[1];ell(x+a*.3,y-b*.45,a*.26,b*.4)}if(K.st){c.strokeStyle=K.st;c.lineWidth=1.5;for(const d of [-.55,-.2,.15])line(x+a*d,y-b*.92,x+a*d+1,y-b*.1)}if(K==COATS.panda){c.fillStyle=K.b;ell(x+a*.5,y+b*.1,a*.32,b*.85)}};
 if(o.back){/* seen from behind */c.strokeStyle=shade;legs([[-5,sw*2,shade],[5,-sw*2,shade]]);c.fillStyle=K.a;ell(0,-24*(.9+.1*big),7.6*big,7*big);if(cat||K.ear=='up'){for(const d of [-1,1]){c.beginPath();c.moveTo(d*7*big,-25);c.lineTo(d*5.6*big,-24-11*big);c.lineTo(d,-24-6*big);c.fill()}}else{c.fillStyle=shade;ell(-7.6*big,-23,3,6);ell(7.6*big,-23,3,6);c.fillStyle=K.a}ell(0,-14,9.4,9);coat(0,-14,9,8);tail(1,-15);c.restore();return}
 if(pose=='sleep'){const b=Math.sin(ph*2)*.5;c.fillStyle=K.a;ell(-1,-8,14,8+b);coat(-1,-8,13,8);c.fillStyle=shade;c.strokeStyle=K.a;c.lineWidth=4;c.beginPath();c.moveTo(-13,-6);c.quadraticCurveTo(-6,2,8,-2);c.stroke();head(9,-8,{shut:1,low:1});c.fillStyle='#6b7f92';c.font='700 8px sans-serif';const z=ph%2/2;if(o.dir<0)c.scale(-1,1);c.globalAlpha=1-z;c.fillText('z',(o.dir<0?-16:14)+z*4,-18-z*9);c.restore();return}
 if(pose=='roll'){c.strokeStyle=shade;c.lineWidth=4;for(const [x,d] of [[-9,-3],[-4,2],[4,-2],[8,3]])line(x,-12,x+d+Math.sin(ph*6+x)*1.5,-21);tail(-13,-6,.4);c.fillStyle=K.a;ell(-1,-7,14,7.5);c.fillStyle=K.b;ell(0,-10,10,4.6);head(13,-7,{tilt:2.4});c.restore();return}
 if(pose=='lie'){tail(-13,-6,.5);c.strokeStyle=shade;c.lineWidth=4;line(-10,-2,-3,-2);c.fillStyle=K.a;ell(-2,-7.5,14,7);coat(-2,-7.5,13,7);c.strokeStyle=K.a;line(7,-3.4,17,-2);c.strokeStyle=K.b;c.lineWidth=3.6;line(16,-2,18,-2);if(o.foam?.includes('back'))foam9(c,-3,-13,7);head(12,-15-(big-1)*6,{low:o.sad});c.restore();return}
 if(pose=='sit'||pose=='beg'||pose=='paw'){const g=pose=='beg';tail(-9,-4,.55);c.fillStyle=K.a;ell(-5,-8,9,8);c.beginPath();c.moveTo(-12,-8);c.quadraticCurveTo(-9,-24,3,-25);c.lineTo(8,-20);c.quadraticCurveTo(9,-8,5,-3);c.fill();coat(-3,-13,9,9);c.fillStyle=K.b;ell(5,-15,3.4,6,.1);c.strokeStyle=shade;c.lineWidth=4.2;line(-6,-2,1,-2);
  c.strokeStyle=K.a;c.lineWidth=4;if(g){const w=Math.sin(ph*7)*1.4;line(5,-17,11,-15+w);line(5,-14,12,-12-w)}else{line(4,-12,4.5,-2);if(pose=='paw')line(7,-14,15,-14+Math.sin(ph*4));else line(8,-13,8.5,-2)}if(o.foam?.includes('back'))foam9(c,-9,-16,6);if(o.foam?.includes('belly'))foam9(c,5,-13,5);if(o.foam?.includes('paws')){foam9(c,5,-2,3);foam9(c,9,-2,3)}
  head(5,-29-(big-1)*6,{low:o.sad});c.restore();return}
 /* stand, walk, jump */
 const j=pose=='jump'?3:0;tail(-12,-17);legs([[-6,-sw*4+j,shade],[8,sw*4-j,shade]]);c.fillStyle=K.a;if(K.fur)for(let i=0;i<6;i++)ell(-10+i*3.8,-10,3.6,3.4);rr(c,-14,-21,26,13,6.5,K.a);coat(-1,-14.500,12,6);c.fillStyle=K.b;ell(1,-9.4,8,2.2);legs([[-10,sw*4-j,K.a],[5,-sw*4+j,K.a]]);
 if(o.foam?.includes('back'))foam9(c,-3,-21,8);if(o.foam?.includes('belly'))foam9(c,0,-8,6);if(o.foam?.includes('paws'))for(const x of [-10,-6,5,8])foam9(c,x,-2,3);
 c.strokeStyle=K.a;c.lineWidth=9;if(!o.sad)line(8,-16,12,-22);head(13,(o.sad?-18:-26)-(big-1)*5+(walk?Math.abs(sw)*-1:0),{low:o.sad});c.restore()}
const dim9=(k,f)=>'#'+[1,3,5].map(i=>Math.min(255,parseInt(k.slice(i,i+2),16)*f|0).toString(16).padStart(2,'0')).join('');
function foam9(c,x,y,r){c.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<6;i++){c.beginPath();c.arc(x+Math.cos(i*1.05)*r*.6,y+Math.sin(i*1.05)*r*.4,r*.45,0,7);c.fill()}c.strokeStyle='rgba(120,170,200,.6)';c.lineWidth=.6;c.beginPath();c.arc(x,y,r*.5,3.6,5);c.stroke()}
/* Following: q is {x,y,dir,back,idle,pose}, changed in place. It keeps about a step and a half behind, runs when far, and sits, then lies down when nothing happens. */
function followPet(q,px,py,dt,free=()=>true){const dx=px-q.x,dy=py-q.y,d=Math.hypot(dx,dy);if(d>9){q.x=px-.9;q.y=py+.4;q.idle=0;return q}
 if(d>1.35||q.go&&d>1){q.go=1;q.idle=0;const v=Math.min(d>3?5.6:4,d*2.6)*dt,nx=q.x+dx/d*v,ny=q.y+dy/d*v;if(free(nx,ny)||d>3){q.x=nx;q.y=ny}else if(free(nx,q.y))q.x=nx;else if(free(q.x,ny))q.y=ny;const sx=dx-dy,sy=dx+dy;if(Math.abs(sx)>.25)q.dir=sx>0?1:-1;q.back=sy<-.6&&Math.abs(sx)<Math.abs(sy)*.8;q.pose='walk'}
 else{q.go=0;q.back=false;q.idle=(q.idle||0)+dt;q.pose=q.idle<.5?'stand':q.idle<14?'sit':q.idle<40?'lie':'sleep'}return q}
/* Needs, 0 to 100. A day costs something, but never below the floor: a neglected pet is grumpy, not ill or dead. */
const PETDAY={food:20,joy:14,clean:9},PETFLOOR=12;
function petDay(p,days=1){for(const k in PETDAY)p[k]=Math.max(PETFLOOR,(p[k]??80)-PETDAY[k]*Math.min(days,3));return p}
const petLow=p=>Object.keys(PETDAY).sort((a,b)=>(p[a]??80)-(p[b]??80))[0];
