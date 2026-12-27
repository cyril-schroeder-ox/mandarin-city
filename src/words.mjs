// Everything with a listen button, as {text: [pinyin, kind]}, for src/audio.py. Run after build.mjs: node src/words.mjs words.json
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const s=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');fs.createReadStream(path.join(R,'index.html')).pipe(r)});await new Promise(r=>s.listen(0,r));
const b=await chromium.launch(),p=await b.newPage();await p.goto(`http://localhost:${s.address().port}/`);await p.waitForSelector('#load',{state:'detached'});
const o=await p.evaluate(()=>{const T=cityTest,r={};for(const k of [...Object.keys(T.dict),...Object.keys(T.XC.p),...Object.keys(T.CHARS),...Object.keys(T.XC.c),...Object.keys(T.XC.b)]){const e=T.entry(k);if(e?.py&&/[\u4e00-\u9fff]|\d/.test(k))r[k.replace(/ /g,'')]=[e.py,e.kind]}for(const s of [...T.RADIO9,...T.PEDIA.typed.map(x=>x[0])]){const ws=s.split(' ');r[ws.join('')]=[ws.filter(w=>/[\u4e00-\u9fff]/.test(w)).map(w=>T.entry(w).py).join(' '),'line']}return r});
fs.writeFileSync(process.argv[2],JSON.stringify(o));console.log(Object.keys(o).length,'texts');await b.close();s.close();process.exit(0);
