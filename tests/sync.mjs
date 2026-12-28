/* Two devices and a pretend GitHub: the same life on both, and nothing learned is lost when they were offline or played at once. */
export async function syncTests({ok,b,U}){
 const gists=[{id:'reader',created_at:'0',files:{'reader-progress.json':{content:'{"v":1}'}}}];let id=0,net=true;
 const api=async r=>{const q=r.request(),p=new URL(q.url()).pathname,H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'},send=(s,x)=>r.fulfill({status:s,headers:H,contentType:'application/json',body:JSON.stringify(x)});
  if(!net)return r.abort();if(q.method()=='OPTIONS')return r.fulfill({status:204,headers:H});if(q.headers().authorization!='Bearer good')return send(401,{});
  if(p=='/gists'&&q.method()=='GET')return send(200,gists.map(g=>({...g,files:Object.fromEntries(Object.keys(g.files).map(f=>[f,{filename:f}]))})));
  if(p=='/gists'){const g={id:'g'+ ++id,created_at:'1'+id,...q.postDataJSON()};gists.push(g);return send(201,g)}
  const g=gists.find(g=>p=='/gists/'+g.id);if(!g)return send(404,{});if(q.method()=='PATCH')Object.assign(g.files,q.postDataJSON().files);return send(200,g)};
 const T0=Date.now(),DAY=864e5,w=(o,f)=>({n:1,ok:o,lk:0,in:1,rc:1,lv:1,f,due:f+DAY}),day=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
 const life=o=>({v:1,seenIntro:true,look:{h:0,c:0,s:0,w:0,x:[]},rc:1,ex:{},frozen:{},frz:0,...o});
 const device=async(g,key)=>{const c=await b.newContext({viewport:{width:360,height:640},serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>ok('no error while syncing',false,e.message));await c.route('https://api.github.com/**',api);
  await p.addInitScript(([g,k])=>{window.noSuggest=window.noAudio=true;if(!localStorage.life1)localStorage.life1=JSON.stringify(g);if(k&&!localStorage.mgr1tok)localStorage.mgr1tok=k},[g,key]);
  const ready=()=>p.waitForFunction(()=>window.cityTest&&!document.getElementById('load')),open=async()=>{await p.goto(U);await ready();await p.waitForTimeout(900);await ready()};await open();
  /* out of the start of the day and of every sheet, as the merge waits for that */
  const away=async()=>{for(let i=0;i<5&&await p.evaluate(()=>{const s=document.getElementById('scene').classList.contains('on');if(s)document.getElementById('leave').click();else cityTest.closeAll();return s||cityTest.paused>0});i++)await p.waitForTimeout(80)};
  return {p,open,away,get:()=>p.evaluate(()=>JSON.parse(localStorage.life1)),ready,
   /* playing: change the progress on a safe screen and leave the app */
   play:async f=>{await p.evaluate(`(()=>{const T=cityTest;T.closeAll()})()`);await away();await p.evaluate(`(()=>{const T=cityTest;(${f})(T.G);T.save()})()`)},sync:async()=>{await away();await p.evaluate(()=>{const T=cityTest;T.SYNC.touch();return T.SYNC.run()}).catch(()=>{});await p.waitForTimeout(700);await ready()}}};
 const mac=await device(life({stage:'job',d:9,money:500,home:true,step:9,sk:{苹果:w(2,T0-9e8),药店:w(1,T0-5e8)},days:{[day(1)]:7},tale:{c:2,i:1}}),'good');
 const mine=()=>gists.filter(g=>g.files['mandarin-city.json']);ok('one private gist, and the reader keeps its own',mine().length==1&&mine()[0].public===false&&gists[0].files['reader-progress.json'].content=='{"v":1}');
 const phone=await device(life({stage:'kid',d:3,money:20,sk:{苹果:w(1,T0-2e8),猫:w(3,T0-3e8)},days:{[day(1)]:2,[day(2)]:4},frozen:{},tale:{c:1,i:3}}));ok('without a key nothing is sent',mine().length==1);
 await phone.away();await phone.p.click('#bbk');await phone.p.click('#jsync');const fits=await phone.p.waitForFunction(()=>document.getElementById('sgo').getBoundingClientRect().bottom<=innerHeight&&document.documentElement.scrollWidth<=innerWidth).then(()=>true,()=>false);ok('the key can be pasted',fits);
 await phone.p.fill('#skey','bad');await phone.p.click('#sgo');await phone.p.waitForFunction(()=>/no longer accepts/.test(document.getElementById('syncline')?.textContent));ok('a wrong key says so',true);
 await phone.away();await phone.p.evaluate(()=>{const T=cityTest;T.SYNC.use('good')}).catch(()=>{});await phone.p.waitForTimeout(1200);await phone.ready();let a=await phone.get();
 ok('the life that got further goes on, whole',a.stage=='job'&&a.d==9&&a.money==500&&a.step==9,`${a.stage} ${a.d} ${a.money}`);
 ok('words of both devices',a.sk['药店']&&a.sk['猫']?.ok==3&&a.sk['苹果'].ok==2&&a.sk['苹果'].due==T0-2e8+DAY,JSON.stringify(a.sk['苹果']));ok('days and story of both',a.days[day(1)]==7&&a.days[day(2)]==4&&a.tale.c==2,JSON.stringify([a.days,a.tale]));
 ok('the copy from before is kept',await phone.p.evaluate(()=>JSON.parse(localStorage.life1before).life.stage=='kid'));
 /* both offline, both learn; the phone's life goes on */
 await mac.sync();net=false;await mac.play(`G=>{G.sk['河马']={n:1,ok:1,lk:0,in:1,rc:1,lv:1,f:${T0},due:${T0+DAY}};G.sk['苹果'].r=2;G.days['${day(0)}']=3}`);await phone.play(`G=>{G.sk['长颈鹿']={n:1,ok:1,lk:0,in:1,rc:1,lv:1,f:${T0},due:${T0+DAY}};G.sk['苹果'].r=1;G.days['${day(0)}']=5;G.d=12;G.money=90}`);
 await mac.sync();a=await mac.get();ok('offline the game goes on as it is',a.sk['河马']&&!a.sk['长颈鹿'],JSON.stringify([a.d,Object.keys(a.sk),await mac.p.evaluate(()=>cityTest.SYNC.last)]));net=true;await mac.sync();await phone.sync();await mac.sync();a=await mac.get();const c=await phone.get();
 for(const [n,x] of [['Mac',a],['phone',c]])ok(`after being offline the ${n} has it all`,x.sk['河马']&&x.sk['长颈鹿']&&x.sk['苹果'].r==3&&x.days[day(0)]==8&&x.d==12&&x.money==90,JSON.stringify([x.sk['苹果'].r,x.days[day(0)],x.d,x.money]));
 /* a scene is not interrupted */
 await phone.play('G=>{G.d=13}');await phone.sync();await mac.away();await mac.p.evaluate(()=>{cityTest.playGame('pairs')});await mac.p.waitForTimeout(300);await mac.p.evaluate(()=>cityTest.SYNC.run());await mac.p.waitForTimeout(500);ok('a game that is open is not interrupted',await mac.p.evaluate(()=>document.getElementById('scene').classList.contains('on')&&cityTest.G.d==12));
 await mac.p.evaluate(()=>cityTest.closeAll());await mac.open();ok('it comes in at the next opening',(await mac.get()).d==13);
 for(const x of [mac,phone])await x.p.context().close()}
