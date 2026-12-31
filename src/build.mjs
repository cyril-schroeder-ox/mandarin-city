/* Build the game: node src/build.mjs [--dict]
   --dict refreshes data/dict.json from the reader's dictionary (mandarin-reader checked out next to this repository). */
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';
const SRC=path.dirname(fileURLToPath(import.meta.url)),OUT=path.dirname(SRC),rd=p=>fs.readFileSync(path.join(SRC,p),'utf8');
let src=rd('index.src.html').replace(/^@@include (\S+)\n/gm,(m,p)=>rd(p));
/* Every run of Chinese in the code, split at spaces: strings, templates and object keys alike. Comments do not count. */
const js=fs.readdirSync(path.join(SRC,'js')).sort().map(f=>rd('js/'+f)).join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/^const BASE_KNOWN=.*$/m,'');
const words=new Set((js.match(/\p{Script=Han}[\p{Script=Han} ]*/gu)||[]).flatMap(r=>r.split(' ')).filter(Boolean));
const GM={...JSON.parse(rd('data/games.json')),join:rd('data/build.txt').trim().split('\n').map(l=>l.split('|'))},RAD=((o=JSON.parse(rd('data/radown.json')))=>JSON.parse(rd('data/radicals.json')).map(r=>o[r.n]?{...r,o:o[r.n]}:r))(),GC=new Set([...GM.sim.replace(/ /g,''),...GM.rid.join('')]);for(const w of [...GM.words.split(' '),...GM.join.map(j=>j[0])])words.add(w);   // characters and words the games ask for
for(const c in JSON.parse(rd('data/strokes.json')))words.add(c);   // characters to trace
const DRAWN=new Set(['面馆福','面馆超市药店地铁站','号楼','公交站','和平街','禁止停车','请不要走草地']); // painted on walls, never tappable
/* Words the reader's dictionary lacks, or whose first meaning there is not the one used here. */
const GLOSS=JSON.parse(rd('data/gloss.json')),PED=JSON.parse(rd('data/pedia.json')),D2=JSON.parse(rd('data/dict2.json'));
if(process.argv.includes('--dict')){
 const RD=path.join(OUT,'..','mandarin-reader','src','data'),W=new Map(JSON.parse(fs.readFileSync(path.join(RD,'words.json'))).map(x=>[x[0],x[1]])),C=new Map(JSON.parse(fs.readFileSync(path.join(RD,'chars.json'))).map(x=>[x[0],x]));
 const tidy=t=>t.replace(/\((?:[^()]*)\)/g,'').replace(/\[[^\]]*\]/g,'').split(/;\s*/).map(x=>x.replace(/\bsth\b/g,'something').replace(/\bsb\b/g,'somebody').replace(/,?\s*\betc\b\.?/g,'').trim()).filter(x=>x&&!/^(variant|surname|CL:|see |also |abbr)/i.test(x)).slice(0,3).join('; ');
 const D={},K={},miss=[];for(const w of [...words].sort()){if(DRAWN.has(w))continue;const g=GLOSS[w]||(W.has(w)?[W.get(w)[0][0],tidy(W.get(w)[0][1])]:D2[w]);if(!g||!g[1]){miss.push(w);continue}D[w]=g;if([...w].length>1)for(const c of w)if(C.has(c))K[c]=[C.get(c)[1].split('/')[0],C.get(c)[2]]}
 for(const c of GC)if(C.has(c))K[c]=[C.get(c)[1].split('/')[0],C.get(c)[2]];
 if(miss.length){console.error('No meaning for:',miss.join(' '));process.exit(1)}
 fs.writeFileSync(path.join(SRC,'data/dict.json'),JSON.stringify({d:D,c:K},null,0).replace(/\],"/g,'],\n"')+'\n')}
const {d:D,c:K}=JSON.parse(rd('data/dict.json'));
/* The encyclopedia (src/pedia.py): its words come second to the game's own entries. */
for(const w in D2)if(!D[w])D[w]=D2[w];
for(const s of [...PED.sets.flatMap(s=>[s.zh,...s.items.flatMap(i=>[i[0],i[3]])]),...PED.texts.flatMap(t=>[t.zh,...t.items.map(i=>i[0])]),...PED.opp.flat(),...PED.notes.flatMap(n=>[n.sh,n.zh,n.q[0],...n.p.map(x=>x[0])]),...PED.talk.flatMap(t=>[t.zh,...t.items.flatMap(i=>[i[0],i[1],i[5]])]),...PED.cases.flatMap(c=>[c.zh,...[...c.intro,...c.end,...c.who,...c.docs.flatMap(d=>[[d.zh],...d.L,...d.q])].map(x=>x[0])]),...PED.day.flatMap(d=>[d.zh,...[...d.L,...d.q].map(x=>x[0])]),...PED.trips.flatMap(t=>[t.k,t.by,...t.w,...t.S.flatMap(d=>[d.zh,...[...d.say,...d.L,...d.q].map(x=>x[0])])]),...PED.signs.flatMap(s=>[s[0],...s[2].map(x=>x[0])]),...PED.chats.flatMap(c=>[c.zh,c.who,...c.L.flatMap(l=>[l[0],...l.slice(2).map(x=>x[0])])])])for(const w of s.split(' '))if(/\p{Script=Han}/u.test(w))words.add(w);
for(const [c,v] of Object.entries(JSON.parse(rd('data/chars2.json'))))K[c]??=v;
/* Meanings written for a learner come before the dictionaries' (data/words.txt; data/chars.txt, where 佛@fó also corrects the reading). */
for(const l of rd('data/words.txt').trim().split('\n')){const [,w,m]=l.match(/^(\S+) (.+)$/);if(D[w]&&!GLOSS[w])D[w]=[D[w][0],m]}
const XC=JSON.parse(rd('data/cards.json'));
/* Readings put right by hand (data/fix.txt) come before the dictionaries'. */
for(const l of rd('data/fix.txt').trim().split('\n')){const [w,p,m]=l.split('|');if(D[w]&&p&&!GLOSS[w]&&D[w][0]!=p)D[w]=[p,rd('data/words.txt').includes(` ${w} `)?D[w][1]:m]}
for(const l of rd('data/chars.txt').trim().split(/\||\n/).filter(Boolean)){const [,c,p,m]=l.match(/^(.)(?:@(\S+))? (.+)$/su);if(K[c])K[c]=[p||K[c][0],m];if(XC.c[c])XC.c[c]=[p||XC.c[c][0],m];if(D[c]&&!GLOSS[c]&&!/^\(in/.test(m))D[c]=[p||D[c][0],m]}
for(const c of GC)if(!K[c]){console.error('No character entry:',c);process.exit(1)}
/* A syllable for each character, or two are coloured as one (r of 儿 may hang on to the syllable before it). */
const glued=[...words].filter(w=>{const h=(w.match(/[\u4e00-\u9fff]/g)||[]).length,n=D[w]?.[0].trim().split(/\s+/).length;return D[w]&&h==w.length&&n!=h&&!(w.includes('\u513f')&&n==h-1)});if(glued.length){console.error('Pinyin without a space:',glued.join(' '));process.exit(1)}
const lack=[...words].filter(w=>!D[w]&&!DRAWN.has(w));if(lack.length){console.error('Run with --dict. Missing:',lack.join(' '));process.exit(1)}
/* What a dish, place, festival or figure is, in a sentence or two, for its word card (data/about.txt). */
PED.about=Object.fromEntries(rd('data/about.txt').trim().split('\n').map(l=>l.split('|')));for(const p of PED.phr)PED.about[p.w]=p.tip;for(const w in PED.about)if(!D[w]){console.error('about.txt: no entry for',w);process.exit(1)}
const lit=o=>JSON.stringify(o).replace(/</g,'\\u003c');
let html=src.replace('__DICT__',()=>lit(D)).replace('__READ9__',()=>lit(rd('data/readings.txt').trim().split('\n').map(l=>[l.slice(0,l.indexOf(' ')),l.slice(l.indexOf(' ')+1)]))).replace('__CHARS__',()=>lit(K)).replace('__STROKES__',()=>rd('data/strokes.json').trim()).replace('__CARDS__',()=>lit(XC)).replace('__GAMES__',()=>lit({sim:GM.sim,rid:GM.rid,join:GM.join})).replace('__RADS__',()=>lit(RAD)).replace('__PEDIA__',()=>lit(PED)).replace('__MAP__',()=>rd('data/map.json').trim());const VER=crypto.createHash('sha1').update(html).digest('hex').slice(0,7);html=html.replace('@@VER',VER);
fs.mkdirSync(path.join(OUT,'dist','claude','fonts'),{recursive:true});fs.writeFileSync(path.join(OUT,'dist','claude','index.html'),html); // Claude artifact version
const head=`<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#c8281f">\n<link rel="icon" href="life-192.png">\n<link rel="apple-touch-icon" href="life-mask-192.png">\n<meta name="mobile-web-app-capable" content="yes">\n`;
/* Same update rules as the reader: check on open and on return; reload at once when just opened or hidden, otherwise on the next return. */
const sw=`<script>if("serviceWorker" in navigator){const sw=navigator.serviceWorker,t0=Date.now(),had=!!sw.controller;let pend=false,touched=false;addEventListener("pointerdown",()=>touched=true,{once:true,capture:true});const go=()=>{const l=+(sessionStorage.cityup||0);if(Date.now()-l<15000)return;sessionStorage.cityup=Date.now();location.reload()};
sw.register("sw.js",{updateViaCache:"none"}).then(r=>{if(!r)return;const up=()=>r.update().catch(()=>{});setTimeout(up,4000);setInterval(up,18e5);document.addEventListener("visibilitychange",()=>{if(document.visibilityState=="visible"&&!pend)up()})}).catch(()=>{});
sw.addEventListener("controllerchange",()=>{if(!had)return;if(!touched&&Date.now()-t0<20000||document.visibilityState!="visible"&&!window.busy8?.())return go();pend=true;let away=false;/* a new version never comes in the middle of a game or a page: only on coming back, with nothing open */document.addEventListener("visibilitychange",()=>{if(document.visibilityState!="visible")away=true});setInterval(()=>{if(away&&document.visibilityState=="visible"&&!window.busy8?.())go()},1500)})}</script>\n</body>`;
fs.writeFileSync(path.join(OUT,'index.html'),html.replace('<title>',()=>head+'<title>').replace('</body>',()=>sw));
for(const f of fs.readdirSync(path.join(SRC,'assets')))if(f.endsWith('.woff2')){fs.mkdirSync(path.join(OUT,'fonts'),{recursive:true});fs.copyFileSync(path.join(SRC,'assets',f),path.join(OUT,'fonts',f));fs.copyFileSync(path.join(SRC,'assets',f),path.join(OUT,'dist','claude','fonts',f))}else fs.copyFileSync(path.join(SRC,'assets',f),path.join(OUT,f));
const ic=(n,s,p)=>({src:n,sizes:s,type:'image/png',purpose:p});
fs.writeFileSync(path.join(OUT,'manifest.webmanifest'),JSON.stringify({id:'/mandarin-city/',name:'Rénshēng',short_name:'Rénshēng',start_url:'./',scope:'./',display:'standalone',orientation:'portrait',background_color:'#c8281f',theme_color:'#c8281f',icons:[ic('life-192.png','192x192','any'),ic('life-512.png','512x512','any'),ic('life-mask-192.png','192x192','maskable'),ic('life-mask-512.png','512x512','maskable')]}));
const files=['index.html','manifest.webmanifest',...fs.readdirSync(path.join(SRC,'assets')).filter(f=>f.endsWith('.woff2')).sort().map(f=>'fonts/'+f),'life-192.png','life-512.png','life-mask-192.png','life-mask-512.png'],h=crypto.createHash('sha1');for(const f of files)h.update(fs.readFileSync(path.join(OUT,f)));const V='city-'+h.digest('hex').slice(0,10);
/* Right after a release the server may still hand out the old page beside the new sw.js. Then this version is not installed yet; the next look for updates tries again.
   The reader deletes caches it does not know when it updates, so a file missing from the cache is fetched and stored again. */
fs.writeFileSync(path.join(OUT,'sw.js'),`const V='${V}',CORE=${JSON.stringify(['./',...files])};
const fill=()=>caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'}))));
const whole=()=>caches.open(V).then(c=>Promise.all(CORE.slice(0,2).map(u=>c.match(u).then(r=>r.text())))).then(L=>{if(!L.every(s=>s.includes('${VER}')))return caches.delete(V).then(()=>{throw 0})});
self.addEventListener('install',e=>e.waitUntil(fill().then(whole).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('city-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
 if(u.pathname.includes('/audio/'))return; // recordings have a cache of their own, 02-words.js
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;if(r.mode=='navigate')e.waitUntil(fill().catch(()=>{}));const x=await fetch(r);if(x.ok)await c.put(r,x.clone());return x}))});
`);
console.log('built',V,words.size,'words');
