const V='city-f258aa52a0',CORE=["./","index.html","manifest.webmanifest","fonts/brush.woff2","fonts/city.woff2","fonts/cloth.woff2","fonts/cute.woff2","fonts/neon.woff2","fonts/paper.woff2","fonts/plaque.woff2","fonts/serif.woff2","life-192.png","life-512.png","life-mask-192.png","life-mask-512.png"];
const fill=()=>caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'}))));
const whole=()=>caches.open(V).then(c=>Promise.all(CORE.slice(0,2).map(u=>c.match(u).then(r=>r.text())))).then(L=>{if(!L.every(s=>s.includes('1467a5d')))return caches.delete(V).then(()=>{throw 0})});
self.addEventListener('install',e=>e.waitUntil(fill().then(whole).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('city-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
 if(u.pathname.includes('/audio/'))return; // recordings have a cache of their own, 02-words.js
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;if(r.mode=='navigate')e.waitUntil(fill().catch(()=>{}));const x=await fetch(r);if(x.ok)await c.put(r,x.clone());return x}))});
