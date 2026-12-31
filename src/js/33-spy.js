/* ---------- I spy ----------
   A room full of things that differ in colour, shape, material, feel and place. A clue fits one of them only; later clues come in twos and threes.
   SPY rows: name, English, places it may be in (w wall, k shelf, t table, g ground), colours, shapes, materials, feels, picture.
   A * as the colour is any colour. What follows a ? could also be said of the thing, so it is never a clue for it, nor does a clue point past it. */
const SPYC={红色:'#cf3a2f',黄色:'#f2c037',蓝色:'#2f7fd0',绿色:'#4a9d57',白色:'#fbf7ee',黑色:'#35353c',灰色:'#9aa0a6',粉色:'#f09ab5',紫色:'#8059b8',橙色:'#ee8433',棕色:'#94603a',金色:'#e0b040',银色:'#c5ccd3'};
const ovl=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0z`,box9=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}z`;
const HEART9='M50 88C6 56 10 20 32 20c10 0 16 8 18 14 2-6 8-14 18-14 22 0 26 36-18 68z',STAR9='M50 12l11 26 28 3-21 19 6 28-24-15-24 15 6-28-21-19 28-3z';
/* Parts of a picture: path, fill (C the colour, D a shadow, H a light, anything else as it is), line. */
const SPY=[
 ['钟','clock','w','*','圆形','塑料','硬?',[[ovl(50,50,38),'C'],[ovl(50,50,29),'#fffdf4'],['M50 28v22l15 9',0,'#333']]],
 ['镜子','mirror','w','金色','椭圆形','玻璃','光滑,硬?冷',[[ovl(50,50,32,42),'C'],[ovl(50,50,25,35),'#d6ecf2'],['M38 58l20-28M44 68l20-28',0,'#fff']]],
 ['风筝','kite','w','*','?三角形','纸','轻',[['M50 6l30 34-30 40-30-40z','C'],['M50 6v74M20 40h60',0,'#6b5a48'],['M50 80c10 6-10 8 0 16',0,'#6b5a48']]],
 ['旗子','flag','w','*','三角形','布','软,轻',[['M18 8v86',0,'#8a5d31'],['M20 12l64 26-64 26z','C']]],
 ['灯笼','lantern','w','红色','椭圆形?圆形','纸','轻',[['M50 4v12M50 78v18',0,'#d9a32a'],[ovl(50,48,36,29),'C'],['M50 19c-22 14-22 44 0 58M50 19c22 14 22 44 0 58',0,'#a02a22'],[box9(36,15,28,7),'#e0b040'],[box9(36,74,28,7),'#e0b040']]],
 ['气球','balloon','w','*','椭圆形?圆形','橡胶','轻,软?光滑',[[ovl(50,38,28,33),'C'],['M46 72h8l-4-6z','C'],['M50 72c-10 10 10 14 0 26',0,'#777'],[ovl(40,26,6,10),'H']]],
 ['画','painting','w','棕色?蓝色,绿色','长方形','?木头,纸','?硬',[[box9(8,20,84,60),'C'],[box9(16,28,68,44),'#bfe0ee'],['M16 72l22-28 16 18 10-10 20 20z','#4a9d57'],[ovl(70,38,6),'#f2c037']]],
 ['窗户','window','w','白色','方形','玻璃?木头','透明,光滑,硬?冷',[[box9(12,12,76,76),'C'],[box9(19,19,28,28),'#a9d8ec'],[box9(53,19,28,28),'#a9d8ec'],[box9(19,53,28,28),'#a9d8ec'],[box9(53,53,28,28),'#a9d8ec'],[box9(12,12,76,76),0,'#c9bfae']]],
 ['杯子','cup','kt','*','','陶瓷','硬,光滑',[['M72 42c22-4 22 30-2 28',0,'#666'],['M20 34h54l-5 58H25z','C'],['M60 34h14l-5 58H58z','D']]],
 ['瓶子','bottle','kt','绿色','','玻璃','透明,光滑,硬?冷,滑',[['M42 6h16v24c0 8 12 10 12 24v34c0 4-2 6-6 6H36c-4 0-6-2-6-6V54c0-14 12-16 12-24z','C'],[box9(41,4,18,8),'#8a5d31'],['M37 56v28',0,'rgba(255,255,255,.6)']]],
 ['花瓶','vase','kt','*','','陶瓷','光滑,硬',[['M50 40L38 14M50 40V10M50 40l14-26',0,'#4a9d57'],[ovl(37,14,8),'#ee8433'],[ovl(50,9,8),'#f2c037'],[ovl(64,14,8),'#f09ab5'],['M40 38h20c-2 12 14 16 14 32 0 14-8 24-14 24H40c-6 0-14-10-14-24 0-16 16-20 14-32z','C'],['M28 66c14 8 30 8 44 0',0,'rgba(255,255,255,.7)']]],
 ['茶壶','teapot','kt','*','?圆形,椭圆形','陶瓷','光滑,硬',[['M24 60C8 58 10 40 4 38M76 48c22-6 22 30-4 28',0,'C'],[ovl(50,65,30,27),'C'],[ovl(50,38,17,5),'D'],[ovl(50,31,5),'C']]],
 ['书','book','kt','*','长方形','纸','?硬,重',[[box9(18,14,62,80),'C'],[box9(18,14,9,80),'D'],[box9(36,28,34,14),'#fffdf4']]],
 ['信封','envelope','kt','白色','长方形','纸','轻',[[box9(8,40,84,52),'C'],['M8 40l42 30 42-30',0,'#8f8a80'],[box9(8,40,84,52),0,'#8f8a80'],[box9(76,76,9,10),'#cf3a2f']]],
 ['盒子','box','ktg','*','方形','纸','轻',[[box9(16,30,68,64),'C'],[box9(12,24,76,14),'C'],[box9(12,34,76,4),'D'],[box9(45,24,10,70),'H']]],
 ['苹果','apple','kt','红色','圆形','','光滑?硬',[['M50 34c-8-10-34-8-34 24 0 22 16 36 26 36 4 0 5-2 8-2s4 2 8 2c10 0 26-14 26-36 0-32-26-34-34-24z','C'],['M50 34c0-10 2-14 8-18',0,'#6b4a2c'],['M54 24c6-12 18-10 22-8-4 10-14 12-22 8z','#4a9d57']]],
 ['仙人掌','cactus','ktg','绿色','','','尖?硬,粗糙',[['M42 72V24c0-12 18-12 18 0v48z','C'],['M42 56H30c-8 0-10-4-10-10v-8c0-8 10-8 10 0v6h12zM60 48h8v-10c0-8 10-8 10 0v12c0 6-4 9-10 9h-8z','C'],['M51 22v44M46 30l-6-4M56 34l6-4M46 46l-6-4M56 60l6-4M25 34l-5-5M73 34l5-5',0,'#fdf6d8'],['M30 70h42l-6 24H36z','#b5623c']]],
 ['剪刀','scissors','kt','银色','','金属','锋利?尖,硬,冷,滑,光滑',[['M34 12l18 48-6 6zM66 12L48 60l6 6z','C'],[ovl(36,78,11,14),0,'#cf3a2f'],[ovl(64,78,11,14),0,'#cf3a2f'],[ovl(50,56,3),'#555']]],
 ['钥匙','key','kt','金色','','金属','硬?冷,光滑,轻',[['M20 64h64v12h-8v10h-8V76h-6v14h-8V76H20z','C'],[ovl(26,70,20),'C'],[ovl(21,70,7),'#f4e6c8']]],
 ['勺子','spoon','kt','银色','','金属','光滑,硬?冷,滑',[['M46 44h8l3 50H43z','C'],[ovl(50,26,17,23),'C'],[ovl(48,26,10,15),'D']]],
 ['硬币','coin','kt','金色','圆形','金属','硬?冷,光滑,轻',[[ovl(50,64,28),'C'],[ovl(50,64,22),0,'#a87b1e'],['M50 50v28M42 56h16M42 66h16',0,'#a87b1e']]],
 ['蜡烛','candle','kt','白色','','','?光滑,滑',[[box9(38,36,24,58),'C'],['M50 36v-8',0,'#444'],['M50 6c10 12 8 22 0 22s-10-10 0-22z','#f5a623'],[box9(54,36,8,58),'D'],[box9(38,36,24,58),0,'#cfc6b2']]],
 ['海绵','sponge','kt','黄色','长方形','','软,轻?粗糙',[['M12 52h70l8 8v34H20l-8-8z','C'],[ovl(30,68,5),'D'],[ovl(48,80,4),'D'],[ovl(60,66,6),'D'],[ovl(76,82,4),'D'],[ovl(40,60,3),'D']]],
 ['肥皂','soap','kt','粉色','椭圆形','','滑?光滑,硬',[[ovl(50,72,38,21),'C'],[ovl(50,68,24,10),'H'],[ovl(24,40,8),'rgba(140,200,235,.6)'],[ovl(42,28,5),'rgba(140,200,235,.6)'],[ovl(74,38,10),'rgba(140,200,235,.6)']]],
 ['饼干','biscuit','kt','棕色','心形','','?硬,粗糙,轻',[[HEART9,'C'],[ovl(34,38,4),'#4b2d18'],[ovl(56,46,4),'#4b2d18'],[ovl(44,62,4),'#4b2d18'],[ovl(68,36,4),'#4b2d18']]],
 ['鸡蛋','egg','kt','白色','椭圆形','','光滑?硬,轻',[['M50 34c16 0 24 22 24 36 0 15-10 24-24 24S26 85 26 70c0-14 8-36 24-36z','C'],['M50 34c16 0 24 22 24 36 0 15-10 24-24 24S26 85 26 70c0-14 8-36 24-36z',0,'#cfc6b2']]],
 ['奶酪','cheese','kt','黄色','三角形','','软?光滑',[['M4 94L82 34l10 60z','C'],[ovl(40,82,6),'D'],[ovl(70,62,8),'D'],[ovl(74,85,5),'D']]],
 ['冰块','ice cube','kt','?蓝色,白色','方形','','冷,透明,滑,硬?光滑',[[box9(22,38,56,56),'#bfe6f5'],['M22 38l10-10h56v56L78 94V38z','#9fd3e8'],['M32 50v26M42 50v12',0,'#fff']]],
 ['铅笔','pencil','kt','*','','木头','尖?硬,轻,光滑',[['M42 28h16v58H42z','C'],['M42 28L50 6l8 22z','#ecc894'],['M47 14l3-8 3 8z','#333'],[box9(42,82,16,12),'#f09ab5'],[box9(50,28,8,54),'D']]],
 ['帽子','hat','ktg','*','','布','软,轻',[['M24 76c0-58 52-58 52 0z','C'],['M6 82c24-14 64-14 88 0-22 14-66 14-88 0z','C'],['M24 70c16 6 36 6 52 0v8c-16 6-36 6-52 0z','D']]],
 ['毛线','knitting wool','ktg','*','圆形','羊毛','软,毛茸茸?轻',[[ovl(50,62,32),'C'],['M22 50c20-10 40-6 56 10M20 64c18-10 40-6 54 14M36 34c18 6 34 22 38 46M56 32c-18 8-32 30-30 50M74 84c10 6 14 8 20 8',0,'D']]],
 ['星星','star','w','黄色','星形','塑料','?硬,轻',[[STAR9,'C'],['M50 30v22l-20-6z','H']]],
 ['球','ball','g','橙色','圆形','橡胶','?硬,粗糙',[[ovl(50,60,34),'C'],['M16 60h68M50 26v68M26 36c16 14 16 34 0 48M74 36c-16 14-16 34 0 48',0,'#5a2d12']]],
 ['轮胎','tyre','g','黑色','圆形','橡胶','重?硬,粗糙',[[ovl(50,56,38),'C'],[ovl(50,56,20),'#d8dcdf'],[ovl(50,56,29),0,'#6a6a72'],[ovl(50,56,6),'#777']]],
 ['枕头','pillow','g','*','方形?长方形','布','软,轻',[['M12 34c12 6 64 6 76 0-6 14-6 42 0 58-12-6-64-6-76 0 6-16 6-44 0-58z','C'],['M30 52c14 6 28 6 40 0M30 74c14-6 28-6 40 0',0,'D']]],
 ['玩具熊','teddy bear','g','棕色','','?布','毛茸茸,软?轻',[[ovl(28,22,10),'C'],[ovl(72,22,10),'C'],[ovl(50,72,27,24),'C'],[ovl(50,34,25,22),'C'],[ovl(22,64,9,14),'C'],[ovl(78,64,9,14),'C'],[ovl(32,90,12,7),'C'],[ovl(68,90,12,7),'C'],[ovl(50,42,11,8),'#e9cfa6'],[ovl(50,74,16,14),'#e9cfa6'],[ovl(41,30,3),'#222'],[ovl(59,30,3),'#222'],[ovl(50,38,4,3),'#222']]],
 ['砖','brick','g','红色','长方形','','硬,粗糙,重',[['M10 56l10-10h72v30L82 88z','#9c3026'],[box9(10,56,72,34),'#cf5a45'],[ovl(30,68,3),'D'],[ovl(50,80,3),'D'],[ovl(66,66,4),'D']]],
 ['石头','stone','g','灰色','','','硬,重,粗糙?冷',[['M8 90l10-34 24-20 28 6 22 26 2 22z','C'],['M42 36l-6 26-28 28M36 62l30 8 28 20',0,'D']]],
 ['木箱','wooden crate','g','棕色','方形','木头','硬,重?粗糙',[[box9(12,22,76,72),'C'],[box9(12,22,76,72),0,'#5f3b20'],['M12 40h76M12 58h76M12 76h76',0,'#5f3b20'],['M16 90L84 26',0,'#5f3b20']]],
 ['椅子','chair','g','*','','木头','硬',[['M28 8v86M72 8v86',0,'C'],[box9(28,10,44,10),'C'],[box9(28,28,44,8),'C'],['M20 52h60l6 12H14z','C'],[box9(14,64,72,5),'D'],['M20 66v28M80 66v28',0,'C']]],
 ['靴子','boots','g','棕色?黑色','','皮','?软,光滑,重',[['M28 10h30v46c0 8 30 6 30 24v10H28z','C'],[box9(26,86,64,8),'#3a2a1e'],[box9(28,10,30,9),'D']]],
 ['桶','bucket','g','*','','塑料','轻?硬,光滑',[['M20 40C20 0 80 0 80 40',0,'#666'],['M16 38h68l-9 56H25z','C'],[box9(13,34,74,9),'C'],[box9(13,40,74,4),'D']]],
 ['篮子','basket','ktg','?黄色,棕色','','竹子','轻?粗糙,硬',[['M22 52C22 6 78 6 78 52',0,'#a87b3e'],['M12 50h76l-10 44H22z','#d9b06a'],['M14 60h72M17 72h66M20 84h60M30 50l4 44M44 50l2 44M58 50l-2 44M72 50l-5 44',0,'#a87b3e']]],
 ['手套','gloves','kt','*','','羊毛','软?毛茸茸,轻',[['M30 94V62C12 52 18 38 32 48V24c0-10 36-10 40 0v70z','C'],['M30 82h42',0,'D'],['M38 34h28M38 44h28',0,'H']]]
].map(([w,e,at,c,s,m,f,pic])=>{const two=x=>{const [y,q='']=x.split('?').map(p=>p.split(',').filter(Boolean));return [y,q||[]]};return {w,e,at,c:c=='*'?'*':two(c),s:two(s),m:two(m),f:two(f),pic}});
const SPYEN={圆形:'round',方形:'square',三角形:'triangular',长方形:'rectangular',椭圆形:'oval',心形:'heart-shaped',星形:'star-shaped',木头:'wood',金属:'metal',玻璃:'glass',塑料:'plastic',布:'cloth',纸:'paper',皮:'leather',橡胶:'rubber',陶瓷:'ceramic',羊毛:'wool',竹子:'bamboo',软:'soft',硬:'hard',光滑:'smooth',粗糙:'rough',毛茸茸:'furry',锋利:'sharp, it can cut',尖:'pointed',滑:'slippery',透明:'transparent',冷:'cold',重:'heavy',轻:'light',
 红色:'red',黄色:'yellow',蓝色:'blue',绿色:'green',白色:'white',黑色:'black',灰色:'grey',粉色:'pink',紫色:'purple',橙色:'orange',棕色:'brown',金色:'gold',银色:'silver',墙:'on the wall',架子:'on the shelf',桌子:'on the table',地:'on the floor'};
const SPYAT={w:'墙',k:'架子',t:'桌子',g:'地'};
/* A clue about a thing: kind and word, said in Chinese and English. */
const spySay=(k,w)=>({c:[`是 ${w} 的`,`it is ${SPYEN[w]}`],s:[`是 ${w} 的`,`it is ${SPYEN[w]}`],m:[`是 ${w} 做 的`,`it is made of ${SPYEN[w]}`],f:[['软','硬','光滑','粗糙','冷','滑'].includes(w)?`摸 起来 很 ${w}`:['毛茸茸','透明'].includes(w)?`是 ${w} 的`:`很 ${w}`,(['软','硬','光滑','粗糙','冷','滑'].includes(w)?'it feels ':'it is ')+SPYEN[w]],p:[`在 ${w} 上`,`it is ${SPYEN[w]}`],n:[`不 是 ${w} 的`,`it is not ${SPYEN[w]}`]})[k];
const spyFits=(o,[k,w])=>k=='n'?!o.c[0].includes(w)&&!o.c[1].includes(w):o[k][0].includes(w)||o[k][1].includes(w);
/* Where the fourteen things are: centre and size. */
const spyAt=(W,H)=>{const s=Math.min(W/4.500,H*.205);return [...[.15,.44,.71].map(x=>['w',x,.115]),...[.14,.38,.62,.86].map(x=>['k',x,.365]),...[.14,.38,.62,.86].map(x=>['t',x,.61]),...[.2,.5,.8].map(x=>['g',x,.88])].map(([p,x,y])=>({p,x:x*W,y:y*H,s}))};
function spyRoom(){const used1=new Set(),cols=[];return ['w','w','w','k','k','k','k','t','t','t','t','g','g','g'].map(p=>{const o=any(SPY.filter(o=>o.at.includes(p)&&!used1.has(o.w)));used1.add(o.w);let c=o.c;if(c=='*'){const L=Object.keys(SPYC).slice(0,11);c=[[any(L.filter(x=>cols.filter(y=>y==x).length<2))],[]]}cols.push(c[0][0]);return {...o,c,p:[[SPYAT[p]],[]]}})}
function spyDraw(c,o,x,y,s){const C=SPYC[o.c[0][0]]||'#ddd',col=f=>({C,D:'rgba(0,0,0,.2)',H:'rgba(255,255,255,.38)'})[f]||f;c.save();c.translate(x-s/2,y-s/2);c.scale(s/100,s/100);c.lineJoin=c.lineCap='round';
 for(const [d,f,l] of o.pic){const p=new Path2D(d);if(f){c.fillStyle=col(f);c.fill(p);if(f=='C'){c.lineWidth=2;c.strokeStyle='rgba(40,30,20,.45)';c.stroke(p)}}if(l){c.lineWidth=l=='C'?8:4;c.strokeStyle=col(l);c.stroke(p)}}c.restore()}
const SPYWALL=[['#f3e4c8','#c08a52'],['#dbe8df','#a98a5e'],['#e4deee','#9a7b62'],['#f1dcd3','#b98552']];
ARTS.spy=(c,W,H,{room,look=0,at,name}={})=>{const [w,f]=SPYWALL[look];c.fillStyle=w;c.fillRect(0,0,W,H);c.fillStyle=f;c.fillRect(0,H*.76,W,H*.24);c.fillStyle='rgba(0,0,0,.1)';c.fillRect(0,H*.76,W,3);const A=spyAt(W,H),s=A[0].s,ky=A[3].y+s*.46,ty=A[7].y+s*.46;
 rr(c,W*.02,ky,W*.96,H*.022,2,'#a8713d');c.fillStyle='rgba(0,0,0,.09)';c.fillRect(W*.04,ky+H*.022,W*.92,4);c.fillStyle='#8a5d31';c.fillRect(W*.05,ty,W*.03,H*.98-ty);c.fillRect(W*.92,ty,W*.03,H*.98-ty);rr(c,W*.01,ty,W*.98,H*.03,3,'#c98f55');
 A.forEach((q,i)=>{const o=room[i];if(q.p!='w'){c.fillStyle='rgba(0,0,0,.13)';c.beginPath();c.ellipse(q.x,q.y+s*.45,s*.36,s*.05,0,0,7);c.fill()}if(o==at){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(q.x,q.y,s*.58,0,7);c.fill()}spyDraw(c,o,q.x,q.y,s*.94)});
 if(at){const q=A[room.indexOf(at)];c.strokeStyle='#c8281f';c.lineWidth=4;c.beginPath();c.arc(q.x,q.y,s*.58,0,7);c.stroke();if(name){const t=at.w,b=t.length*20+22,x=clamp(q.x,b/2+4,W-b/2-4),y=q.y+(q.y>H*.7?-1:1)*s*.72;rr(c,x-b/2,y-16,b,32,16,'#c8281f');txt(c,t,x,y,20,'#fff')}}};
/* A clue that fits one thing: n parts, of which every one is needed. Words that are due or new come first. */
function spyClue(room,kinds,n,seen){const own=[];for(let g=0;g<400&&own.length<40;g++){const o=any(room),k=any(kinds);if(!o[k][0].length)continue;const L=[[k,any(o[k][0])]];let R=room.filter(x=>spyFits(x,L[0]));
  const more=shuffle(['c','s','p',...kinds,...(n>2?['n']:[])].filter((x,i,a)=>x!=k&&a.indexOf(x)==i));for(const m of more){if(R.length<2||L.length>=n)break;if('cn'.includes(m)&&L.some(x=>'cn'.includes(x[0])))continue;const w=m=='n'?any(R.filter(x=>x!=o&&x.c[0][0]&&!spyFits(o,['c',x.c[0][0]])).map(x=>x.c[0][0])):any(o[m][0]);if(!w)continue;const S=R.filter(x=>spyFits(x,[m,w]));if(S.length<R.length&&S.includes(o)){L.push([m,w]);R=S}}
  if(R.length==1&&L.length<=n)L.sort((a,b)=>(a[0]=='n')-(b[0]=='n')),own.push({o,L,v:Math.max(0,L.filter(x=>!readable(x[1])).length-1)*4+(seen.has(L[0][1])?4:0)+(seen.has(o.w)?2:0)+(n-L.length)*1.500+(G.sk[L[0][1]]&&!isDue(G.sk[L[0][1]])?1:0)+Math.random()})}
 return own.sort((a,b)=>a.v-b.v)[0]}
const SPYK=[['颜色 和 形状','Colours and shapes','🎨','cs'],['材料','Materials','🪵','m'],['手感','How things feel','✋','f'],['都 要','All of them','👁️','csmf']],SPYQ={c:['它 是 什么 颜色 的 ？','What colour is it?'],s:['它 是 什么 形状 的 ？','What shape is it?'],m:['它 是 什么 做 的 ？','What is it made of?'],f:['它 怎么样 ？','What is it like?']};
ARCADE.spy={zh:'我 看见 了',en:'I spy with my little eye',pic:'👁️',async play(){art('game',null,'👁️');ANS='csmf';const kinds=[...await ask(`<div class="reveal"><b>${qz('我 的 小 眼睛 看见 了 什么 ？','What does my little eye spy?')}</b></div>`,SPYK.map(k=>[`${k[2]} ${qz(k[0],k[1])}`,k[3]]),{menu:1})],N=10,look=rnd(SPYWALL.length),seen=new Set(),names=new Set();let n=0,room=spyRoom();
 for(let i=0;i<N;i++){if(i==4||i==7)room=spyRoom();const top=hudline(qz('我 看见 了'),`${i+1}/${N}`);
  /* A clue is only a clue when its words are known, so a new one is shown first. The English stays behind its button. Twice it is the player who says what a thing is like. */
  if(i==3||i==7){const k=any(kinds.filter(k=>room.some(o=>o[k][0].length))),o=any(room.filter(o=>o[k][0].length)),w=any(o[k][0].filter(readable))||any(o[k][0]),all=[...new Set(k=='c'?Object.keys(SPYC):SPY.flatMap(x=>x[k][0]))].filter(x=>!spyFits(o,[k,x])),z=SPYQ[k];$('scene').classList.add('close-up');art('spy',null,{room,look,at:o});ANS=w;const a=await ask(top+lineEn(`轮到 你 了 。 ${z[0]}`,`Your turn. ${z[1]}`),shuffle([w,...shuffle(all).slice(0,3)]).map(x=>[han(x)+gloss(x),x,'tile']),{cls:'pics words low'});
   if(a==w){n++;usedP(w)}else missP(w);seen.add(w);names.add(o.w);await mark(a==w,'',`<div class="line sm">${qz(`它 ${spySay(k,w)[0]} 。`,spySay(k,w)[1].replace(/^i/,'I')+'.')}</div>`+wline(w)+wline(o.w));continue}
  let q;for(let g=0;g<9&&!(q=spyClue(room,kinds,i<3?1:i<6?2:3,seen));g++)room=spyRoom();const {o,L}=q,S=L.map(x=>spySay(...x)),z=`它 ${S.map(x=>x[0]).join(' ， ')} 。`,e=S.map(x=>x[1]).join(', ').replace(/^i/,'I')+'.';seen.add(L[0][1]);seen.add(o.w);names.add(o.w);for(const [,w] of L)if(!readable(w)){ANS=null;await tell(card(w));teach(w)}
  $('scene').classList.add('close-up');art('spy',null,{room,look});ANS=o;const a=await askArt(top+`<div class="say"><p>${qz(z)}</p>${enBtn(e)}</div>`+(i?'':how8('Tap the thing that this is about.')),(x,y,W,H)=>nearest(spyAt(W,H).map((p,j)=>[room[j],p.x,p.y]),x,y,W/7)),ok=a==o,read=!!$('body').querySelector('.en');art('spy',null,{room,look,at:o,name:true});
  if(ok){n++;if(read)for(const x of L)usedP(x[1]);await dwell(z)}else{const w=(L.find(x=>x[0]!='n'&&!spyFits(a,x))||L[0])[1];missP(w);await tell(`<div class="line sm">${qz(z)}</div><p class="hint">${enBtn(e)}</p>${wline(w)}${wline(o.w)}`)}}
 $('scene').classList.remove('close-up');return {n,of:N,html:wordList([...names]).replace(/class="z new"/g,'class="z"')}}};
for(const [st,x] of Object.entries({kid:{home:'spy'},parent:{care:'spy'},grandparent:{kinder:'spy'}}))Object.assign(HOSTS[st],x);
