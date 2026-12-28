/* Two windows of one browser: a tab beside the installed app. */
export async function windowTests({ok,b,U}){const c=await b.newContext({viewport:{width:360,height:640},serviceWorkers:'block'}),errs=[];
 const w=(o,x)=>({n:1,ok:o,lk:0,in:1,rc:1,lv:1,f:1,due:9e12,...x}),D=(()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`})();
 await c.addInitScript(g=>{window.noSuggest=true;if(!localStorage.life1)localStorage.life1=JSON.stringify(g)},{v:1,stage:'job',seenIntro:true,look:{h:0,c:0,s:0,w:0,x:[]},rc:1,ex:{},frozen:{},frz:0,d:4,money:100,home:true,step:9,hi:D,sk:{苹果:w(1)},days:{[D]:3}});
 const open=async()=>{const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await ready(p);await p.evaluate(()=>cityTest.closeAll());return p},ready=p=>p.waitForFunction(()=>window.cityTest&&!document.getElementById('load')),get=p=>p.evaluate(()=>JSON.parse(localStorage.life1));
 const old=await open(),now=await open();for(const p of [old,now])for(let i=0;i<4&&await p.evaluate(()=>{const s=document.getElementById('scene').classList.contains('on');if(s)document.getElementById('leave').click();else cityTest.closeAll();return cityTest.paused>0});i++)await p.waitForTimeout(80);
 await old.evaluate(()=>cityTest.save());await now.evaluate(()=>cityTest.save());
 for(const p of [old,now]){await p.evaluate(()=>window.dispatchEvent(new Event('focus')));await p.waitForTimeout(700);/* it may load itself again */for(let i=0;;i++)try{await ready(p);await p.evaluate(()=>cityTest.closeAll());break}catch(e){if(i>5||!/navigation/.test(e.message))throw e;await p.waitForTimeout(300)}}
 /* the newer window plays on; the older one is in a game and answers there */
 await old.evaluate(()=>{cityTest.playGame('pairs')});await old.waitForTimeout(200);
 await now.evaluate(d=>{const G=cityTest.G;Object.assign(G,{d:6,money:777});G.sk['猫']={n:1,ok:2,lk:0,in:1,lv:1,f:1,due:9e12};G.days[d]=8;cityTest.save()},D);
 await old.evaluate(d=>{const G=cityTest.G;G.sk['狗']={n:1,ok:1,lk:0,in:1,lv:1,f:1,due:9e12};G.days[d]+=2;cityTest.save()},D);let a=await get(old);
 ok('a second window does not overwrite the newer progress',a.d==6&&a.money==777&&a.sk['猫']&&a.sk['狗']&&a.days[D]==10,JSON.stringify([a.d,a.money,a.days[D],Object.keys(a.sk)]));
 await old.evaluate(d=>{const G=cityTest.G;G.sk['鱼']={n:1,ok:1,lk:0,in:1,lv:1,f:1,due:9e12};G.days[d]+=1;cityTest.save()},D);a=await get(old);ok('nor does it later on in its game',a.d==6&&a.money==777&&a.sk['猫']&&a.sk['鱼']&&a.days[D]==11,JSON.stringify([a.d,a.money,a.days[D]]));
 await old.evaluate(()=>document.getElementById('leave').click());await old.waitForTimeout(300);await Promise.all([old.waitForNavigation(),/* the reload may come before this has answered */old.evaluate(()=>window.dispatchEvent(new Event('focus'))).catch(()=>{})]);await ready(old);ok('and shows it once the game is over',await old.evaluate(()=>cityTest.G.d==6&&!!cityTest.G.sk['鱼']));
 ok('no error with two windows',!errs.length,errs.join(' | '));await c.close()}
