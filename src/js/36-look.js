/* ---------- the player's own look ----------
   Chosen before birth and at any time from the journal. G.look is carried through every stage: hair goes grey with age,
   uniforms and the wedding suit stay as they are, and the family takes after the player. */
const HAIRS=[['短发','short hair'],['平头','crew cut'],['长发','long hair'],['马尾','ponytail'],['丸子头','bun'],['辫子','braids'],['卷发','curly hair'],['光头','bald']];
const HAIRC=[['黑色','black','#2b211d'],['棕色','brown','#5a3a24'],['浅 棕色','light brown','#94683f'],['金色','golden','#d9ae55'],['橙色','orange','#b9562a'],['白色','white','#e6e1da'],['蓝色','blue','#3f6fb0'],['粉色','pink','#d982a4']];
const SKINS=['#f9dcc4','#f0c39c','#e0a878','#c58a5c','#9a6440','#6b432b'];
const WEARC=[['黄色','yellow','#f2b632'],['红色','red','#d8453a'],['蓝色','blue','#4f86c6'],['绿色','green','#5b9a5b'],['紫色','purple','#8f5a9a'],['黑色','black','#33363f']];
const EXTRAS=[['裙子','skirt'],['眼镜','glasses'],['太阳镜','sunglasses'],['帽子','hat'],['围巾','scarf'],['蝴蝶结','bow']];
const LOOKTABS=[['发型','hairstyle'],['头发','hair'],['皮肤','skin'],['衣服','clothes'],['打扮','to dress up']];
const LOOK0={h:0,c:0,s:1,w:0,x:[]};
const blend=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const LOOKB=Object.fromEntries(Object.entries(LOOKS).map(([k,l])=>[k,{...l}])),MINE=['baby','kid','teen','stud','trav','me','pro','wed','parent','oldme','gran'],KIN9=['mama','papa','ye','nai','sonny','tot'];
const OWNTOP={baby:0,kid:0,stud:.12,trav:0,me:0,parent:.2,oldme:.4,gran:.3},GREY={oldme:.62,gran:.85};
function wearLook(){const l=G.look||LOOK0,own=!!G.look,sk=SKINS[l.s],hc=HAIRC[l.c][2];for(const k of MINE){const b=LOOKB[k],L=LOOKS[k];Object.assign(L,b,{hs:0,ex:null});if(!own)continue;
  Object.assign(L,{skin:sk,hair:GREY[k]?blend(hc,'#d9d5cf',GREY[k]):hc,hs:l.h,ex:l.x,bun:l.h==4});if(k in OWNTOP)L.top=blend(WEARC[l.w][2],'#4c4c48',OWNTOP[k])}
 for(const k of KIN9)LOOKS[k].skin=own&&l.s!=1?blend(LOOKB[k].skin,sk,.85):LOOKB[k].skin}
/* What a hairstyle or something worn adds to the small figure (seen from the side) and to the portrait. */
function hairBehind(c,L,back){if(L.hs==2&&!back){c.fillStyle=L.hair;rr(c,-12,-46,13,26,6,L.hair)}if(L.hs==3&&!back){c.fillStyle=L.hair;c.beginPath();c.ellipse(-14,-36,4.500,11,.35,0,7);c.fill()}if(L.hs==5&&!back)braid(c,-9,-34,3.300,4,L.hair)}
function hairOver(c,L,back){c.fillStyle=L.hair;const o=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
 if(back){if(L.hs==2)rr(c,-11,-44,22,25,7,L.hair);if(L.hs==3){c.beginPath();c.ellipse(0,-33,4.500,12,0,0,7);c.fill()}if(L.hs==5){braid(c,-8,-34,3.300,4,L.hair);braid(c,8,-34,3.300,4,L.hair)}}
 if(L.hs==5&&!back)braid(c,-6,-32,3.300,4,L.hair);if(L.hs==6)for(const [x,y] of back?[[-10,-36],[-10,-44],[-5,-50],[2,-52],[8,-48],[11,-41],[9,-34],[0,-32]]:[[-10,-35],[-11,-42],[-7,-48],[-1,-51],[6,-49],[10,-45]])o(x,y,4.600)}
function braid(c,x,y,r,n,k){for(let i=0;i<n;i++){c.fillStyle=k;c.beginPath();c.ellipse(x,y+i*r*1.500,r*(1-i*.08),r,0,0,7);c.fill()}c.fillStyle='#c8281f';c.fillRect(x-r*.7,y+n*r*1.500-r*.6,r*1.400,r*.7)}
function wornSmall(c,L,back){const X=L.ex;if(!X)return;won9Small(c,X,back,L);if(X.includes('围巾')){rr(c,-8,-32,16,5,2.500,'#c8281f');rr(c,back?-6:2,-30,4.500,13,2,'#a81e17')}
 if(X.includes('帽子')&&!L.cap){c.fillStyle='#3f7fa8';c.beginPath();c.arc(0,-44,12,Math.PI,0);c.fill();rr(c,-13,-46,26,4,2,'#2f6488')}
 if(X.includes('蝴蝶结'))bow9(c,-6,-51,.36);if(back)return;
 if(X.includes('眼镜')){c.strokeStyle='#33272a';c.lineWidth=1.200;c.beginPath();c.arc(2.600,-38,3.300,0,7);c.moveTo(11.300,-38);c.arc(8,-38,3.300,0,7);c.moveTo(-.7,-38.500);c.lineTo(-8,-39);c.stroke()}
 if(X.includes('太阳镜')){c.fillStyle='#22262e';rr(c,-1,-41.500,6.500,6,2,'#22262e');rr(c,6,-41.500,5.500,6,2,'#22262e');c.fillRect(-8,-40.500,18,1.300)}}
function bow9(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#e0507a';for(const d of [-1,1]){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(d*10,-16,d*21,-11);c.quadraticCurveTo(d*24,0,d*21,11);c.quadraticCurveTo(d*10,16,0,0);c.fill()}c.fillStyle='#b83560';c.beginPath();c.arc(0,0,5.500,0,7);c.fill();c.restore()}
function faceBehind(c,L){c.fillStyle=L.hair;if(L.hs==2)rr(c,-33,-44,66,72,26,L.hair);if(L.hs==3){c.beginPath();c.ellipse(27,-14,11,32,-.35,0,7);c.fill()}if(L.hs==5){braid(c,-29,4,7.500,4,L.hair);braid(c,29,4,7.500,4,L.hair)}if(L.hs==6)for(const [x,y] of [[-28,-4],[28,-4],[-31,-18],[31,-18]]){c.beginPath();c.arc(x,y,11,0,7);c.fill()}}
function faceOver(c,L){c.fillStyle=L.hair;if(L.hs==6)for(const [x,y] of [[-27,-30],[-18,-42],[-5,-48],[9,-47],[21,-39],[28,-28]]){c.beginPath();c.arc(x,y,10.500,0,7);c.fill()}}
function wornFace(c,L){const X=L.ex;if(!X)return;won9Face(c,X,L);if(X.includes('围巾')){rr(c,-26,9,52,14,7,'#c8281f');rr(c,6,16,14,38,4,'#a81e17')}
 if(X.includes('帽子')&&!L.cap){c.fillStyle='#3f7fa8';c.beginPath();c.moveTo(-29,-30);c.quadraticCurveTo(-28,-62,0,-61);c.quadraticCurveTo(28,-62,29,-30);c.fill();rr(c,-32,-37,64,10,5,'#2f6488');c.fillStyle='#fff';c.beginPath();c.arc(0,-62,7,0,7);c.fill()}
 if(X.includes('蝴蝶结'))bow9(c,-17,-46,.8);
 if(X.includes('眼镜')){c.strokeStyle='#33272a';c.lineWidth=2.200;for(const d of [-1,1]){c.beginPath();c.arc(d*9.500,-13,7.500,0,7);c.moveTo(d*17,-14);c.lineTo(d*25,-16);c.stroke()}c.beginPath();c.moveTo(-2,-14);c.lineTo(2,-14);c.stroke()}
 if(X.includes('太阳镜')){rr(c,-19,-20,17,13,5,'#22262e');rr(c,2,-20,17,13,5,'#22262e');c.fillStyle='#22262e';c.fillRect(-25,-18.500,50,3)}}
/* The portrait on top: the same person at five ages. */
function lookPaint(){const cv=$('lk0');if(!cv)return;const [c,W,H]=lookCtx(cv);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#cfe6ea');g.addColorStop(1,'#f3e6c8');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#d9cdb8';c.fillRect(0,H-24,W,24);
 const now=stage().look,L=['baby','kid','me','parent','gran'];if(!L.includes(now))L[{teen:1,stud:2,trav:2,pro:2,wed:3,oldme:4}[now]]=now;L.forEach((k,i)=>{c.save();c.translate(W*[.115,.33,.51,.69,.87][i],H-12);const s=Math.min(W/5/29,(H-20)/68)*(k==now&&i?1.120:.95)*(i?1:.8);c.scale(s,s);person(c,0,0,LOOKS[k],{dir:1});c.restore()})}
function lookCtx(cv){const d=Math.min(devicePixelRatio||1,3),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return [c,W,H]}
let lkTab=0,lkSaid=null;
const lkRows=()=>[HAIRS,HAIRC,SKINS.map(()=>null),WEARC,extras9()][lkTab],lkOn=i=>{const l=G.look;return lkTab==4?l.x.includes(extras9()[i][0]):l['hcsw'[lkTab]]==i};
function lookDraw(){const w=lkSaid,R=lkRows();$('lkt').innerHTML=LOOKTABS.map(([z],i)=>`<button data-lt="${i}" aria-pressed="${i==lkTab}" lang="zh-CN">${z}</button>`).join('');$('lkw').innerHTML=w?`${qz(...w)}<span class="py">${pyHTML(w[0].split(' ').map(x=>DICT[x][0]).join(' '))}</span><i>${esc(w[1])}</i>`:'';
 $('lkg').className=lkTab==0?'four':'';$('lkg').innerHTML=R.map((r,i)=>`<button data-lk="${i}" aria-pressed="${lkOn(i)}"${r?'':` aria-label="Skin ${i+1}"`}><canvas></canvas>${r?`<span lang="zh-CN">${bare(r[0])}</span>`:''}</button>`).join('');
 [...$('lkg').children].forEach((b,i)=>{const [c,W,H]=lookCtx(b.firstChild),l=G.look,x=l.x,L={hair:HAIRC[l.c][2],skin:SKINS[l.s],top:WEARC[l.w][2],hs:l.h,ex:[...x]};
  if(lkTab==0){L.hs=i;L.ex=[]}if(lkTab==1)L.hair=HAIRC[i][2];if(lkTab==2)L.skin=SKINS[i];if(lkTab==3){L.top=WEARC[i][2]}if(lkTab==4)L.ex=[extras9()[i][0]];L.bun=L.hs==4;
  if(lkTab==4&&i==0){c.translate(W/2,H-3);const s=(H-4)/58;c.scale(s,s);person(c,0,0,{...L,leg:'#34506b'},{dir:1})}else{const s=lkTab==3?H/98:H/82;bust(c,W/2,lkTab==3?H-58*s:H-17*s,s,L)}});lookPaint()}
const firstLook=()=>G.look||window.noSuggest?Promise.resolve():openLook();
function openLook(){G.look=G.look||{...LOOK0,x:[]};lkTab=0;lkSaid=null;wearLook();const p=sheet(`<div class="look9"><canvas id="lk0" aria-hidden="true"></canvas><div id="lkw"></div><div class="tabs" id="lkt"></div><div id="lkg"></div></div><button class="btn red wide" data-close>Done</button>`,'lookup9');lookDraw();return p}
$('sheet').addEventListener('click',e=>{const t=e.target.closest('[data-lt]'),k=e.target.closest('[data-lk]');if(e.target.closest('#jlook')){closeAll();openLook();return}if(t){lkTab=+t.dataset.lt;const q=LOOKTABS[lkTab];lkSaid=q;lookDraw()}
 if(k){const i=+k.dataset.lk,l=G.look,r=lkRows()[i];if(lkTab==4){const w=r[0];l.x=l.x.includes(w)?l.x.filter(y=>y!=w):[...l.x.filter(y=>!(y=='眼镜'&&w=='太阳镜'||y=='太阳镜'&&w=='眼镜')),w]}else l['hcsw'[lkTab]]=i;lkSaid=r&&[r[0],r[1]];wearLook();lookDraw();save()}});
wearLook();
