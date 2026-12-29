/* Builds data/cards.json, what the word cards show beyond the game's own meaning, from the reader's dictionary
   (../../mandarin-reader): further senses with side notes, HSK level, the most frequent expressions, characters and parts.
   Run after the dictionary changes: node src/build.mjs --dict; node src/cards.mjs; node src/build.mjs */
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const SRC=path.dirname(fileURLToPath(import.meta.url)),RD=path.join(SRC,'..','..','mandarin-reader','src','data'),rd=f=>JSON.parse(fs.readFileSync(f)),my=f=>rd(path.join(SRC,'data',f));
const W=new Map(rd(path.join(RD,'words.json')).map((x,i)=>[x[0],{f:x[1],lv:x[2],r:i}]).reverse()),CH=new Map(rd(path.join(RD,'chars.json')).map(x=>[x[0],x])),USES=rd(path.join(RD,'uses.json')),PARTS=rd(path.join(RD,'parts.json'));
/* Meanings of single characters and parts written for a learner (data/chars.txt, data/parts.txt). */
const own=f=>Object.fromEntries(fs.readFileSync(path.join(SRC,'data',f),'utf8').trim().split(/\||\n/).filter(Boolean).map(l=>{const [,k,m]=l.match(/^(\S+) (.+)$/s);return [k.split('@')[0],m]})),OWNC=own('chars.txt'),OWNP=own('parts.txt');
const {d,c}=my('dict.json'),DICT={...my('dict2.json'),...d},CHARS={...my('chars2.json'),...c},RAD=my('radicals.json');
/* What the forms of the radicals mean, and which radical a character stands under: that part never counts as the one that lends its sound. */
const RADM={};for(const r of RAD)for(const f of r.f)if(!'巳已西兀川母'.includes(f[0]))RADM[f[0]]??=r.en;Object.assign(RADM,{月:'body; moon',阝:'hill (left), town (right)',王:'jade; king'});const under=(q,x)=>RAD.some(r=>r.a.includes(x)&&r.f.some(f=>f[0]==q));
/* The reader's cleaning of senses (its 02-word-knowledge.js): brackets become a side note, noise goes. */
const SKIPS=/^(variant|old variant|surname|abbr\.|CL:|see |also pr|Taiwan pr|also written|used in|\(bound form\)$)/i,NOISE=/^(loanword|bound form|coll\.?|colloquial|literary|dialect|slang|old|archaic|onom\.|(also |Taiwan )pr\..*|abbr\..*)$/i;
const tidy=t=>t.replace(/\s*\[[^\]]*\]/g,'').replace(/,?\s*\betc\b\.?/g,'').replace(/\bsth\b/g,'something').replace(/\bsb\b/g,'somebody').replace(/\s+/g,' ').replace(/^[\s,;:.]+|[\s,;:]+$/g,'').trim();
const rich=s=>String(s).split(/;\s*/).map(m=>{m=m.trim();if(SKIPS.test(m)||/[\u4e00-\u9fff]/.test(m))return null;const ns=[];let g=/^\([^()]*\)$/.test(m)?m.slice(1,-1):m.replace(/\s*\(([^()]*)\)/g,(_,x)=>{x=tidy(x);if(x&&!NOISE.test(x))ns.push(x);return ''});g=tidy(g);return g?[g,...ns.length?[ns.join('; ')]:[]]:null}).filter(Boolean);
const norm=t=>t.toLowerCase().trim().replace(/\([^()]*\)/g,'').replace(/^(to be|to|a|an|the) /,'').replace(/[^a-z ]/g,'').trim(),plain=p=>p.normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').toLowerCase(),flat=p=>p.normalize('NFC').replace(/\s/g,'').toLowerCase();
const OWNW=Object.fromEntries(fs.readFileSync(path.join(SRC,'data/words.txt'),'utf8').trim().split('\n').map(l=>{const [,k,m]=l.match(/^(\S+) (.+)$/);return [k,m]})),GL=my('gloss.json');
for(const w in DICT)if(!GL[w]&&(OWNW[w]||OWNC[w]))DICT[w]=[DICT[w][0],OWNW[w]||OWNC[w]];
for(const c in CHARS)if(OWNC[c])CHARS[c]=[CHARS[c][0],OWNC[c]];
const RUDE=/lustful|wanton|breast|penis|vagina|\bsex|testic|prostitut|vulgar|taboo|relieve oneself|erotic|corpse of|semen|genital|damn|fuck|shit|\bass\b|derog|^gay$/i;
/* Further senses, below the taught meaning, are written by hand (data/senses.txt: word|other reading or nothing|sense (note); sense …):
   the dictionary's own lists were too terse to be of use, and full of slang and rarities. */
const HAND={};for(const l of fs.readFileSync(path.join(SRC,'data/senses.txt'),'utf8').trim().split('\n')){const [w,p,t]=l.split('|');HAND[w]??=[];if(t)HAND[w].push([p,t.split(/; (?![^(]*\))/).map(x=>{const m=x.match(/^(.+?) \((.+)\)$/);return m?[m[1],m[2]]:[x]})])}
const senses=w=>{const have=new Set((OWNC[w]&&!DICT[w]?OWNC[w]:(DICT[w]||CHARS[w]||['',''])[1]).split(/[;,]/).map(norm));return (HAND[w]||[]).map(([p,L])=>[p,L.filter(x=>p||!have.has(norm(x[0])))]).filter(r=>r[1].length)};
const short=m=>(rich(m)[0]?.[0]||String(m).split(';')[0]).slice(0,48),name=w=>{const e=W.get(w);return w.length>1&&e&&!e.lv&&/\((a name|a given name|a pet name)\)|surname/i.test(e.f.map(f=>f[1]).join(';'))};
const keys=new Set([...Object.keys(DICT),...Object.keys(CHARS)]),okc=s=>[...s].every(x=>CHARS[x]||DICT[x]||CH.has(x));
/* Frequent words that contain it, then the reader's short written combinations. The game's own words come first among equals. */
const list=[...W].filter(([w,e])=>w.length>1&&w.length<5&&!name(w)&&okc(w)&&(DICT[w]||e.lv&&e.lv<5)&&!RUDE.test(e.f[0][1])&&rich(e.f[0][1]).length).map(([w,e])=>[w,e.r*(DICT[w]?.5:1)]).concat(Object.keys(DICT).filter(w=>w.length>1&&w.length<6&&!W.has(w)).map(w=>[w,2500])).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
const uses={},phr={};for(const w of keys){const dw=[];for(const k of list){if(k.length>w.length&&k.includes(w)){dw.push(k);if(dw.length==5)break}}const ph=(USES[w]||[]).filter(x=>okc(x[0])&&(DICT[x[0]]||!W.has(x[0])||W.get(x[0]).lv<5&&W.get(x[0]).lv)).map(x=>x[0]);
 const L=[...new Set(w.length>1?[...ph,...dw]:[...dw,...ph])].slice(0,4);if(!L.length)continue;uses[w]=L.join(' ');for(const k of L)if(!DICT[k]){const u=(USES[w]||[]).find(x=>x[0]==k);phr[k]=u&&!W.has(k)?[u[1],u[2]]:[W.get(k).f[0][0],short(W.get(k).f[0][1])]}}
/* Words inside those expressions that the game has no entry for. */
for(const k of Object.keys(phr))for(let i=0;i<k.length;i++)for(let L=2;L<k.length;L++){const x=k.slice(i,i+L);if(x.length==L&&!DICT[x]&&!phr[x]&&W.get(x)?.lv&&!RUDE.test(W.get(x).f[0][1]))phr[x]=[W.get(x).f[0][0],short(W.get(x).f[0][1])]}
for(const k in phr)if(OWNW[k])phr[k][1]=OWNW[k];
const C={};for(const s of [...keys,...Object.keys(phr)])for(const x of s)if(CH.has(x)&&!C[x])C[x]=CH.get(x);
/* The characters shown with the radicals: a card, but no expressions. */
for(const x of new Set(RAD.flatMap(r=>[...(r.g+' '+r.b).split(' ').flatMap(s=>/^.[a-zA-Z-]/u.test(s)?[[...s][0]]:[...s].slice(0,2)),...r.f.flatMap(f=>f[3].split(' ').slice(0,8).map(s=>[...s][0]))])))if(x&&CH.has(x)&&!C[x])C[x]=CH.get(x);
const PL=Object.fromEntries([...fs.readFileSync(path.join(RD,'..','app/js/27-parts.js'),'utf8').matchAll(/\['(.{1,2})','([^']+)'\]/gu)].map(m=>[m[1],m[2]])),STROKE=/[丶丿乚亅丨乛丷⺀⺈⺍⺌⺊亠冂冖一乂]/u;
/* What a part does: its meaning if it is a common one, or that it lends its sound. A character cut into bare strokes is not worth showing. */
const syl=x=>plain((CH.get(x)?.[1]||'').split('/')[0]),alike=(a,b)=>a&&b&&(a==b||a.replace(/^(zh|ch|sh|[^aeiouü])/,'')==b.replace(/^(zh|ch|sh|[^aeiouü])/,''));
const lack={},parts={},pm={};for(const x in C){if(!CHARS[x])lack[x]=[C[x][1].split('/')[0],OWNC[x]||C[x][2]];const p=PARTS.p[x];if(p&&p.length>1&&p.length<5&&!p.some(q=>STROKE.test(q))){const L=p.map(q=>{const m=RADM[q]||PL[q]||(DICT[q]||CHARS[q]?short((DICT[q]||CHARS[q])[1]):'');if(OWNP[q])pm[q]=OWNP[q];if(!under(q,x)&&alike(syl(q),syl(x)))return q+'='+CH.get(q)[1].split('/')[0];if(m&&!/^\(/.test(m))pm[q]=m;else if(OWNP[q])pm[q]=OWNP[q];return q});if(L.some(q=>q.includes('=')||pm[q]))parts[x]=L.join(' ')}}
for(const r of RAD)if(!CHARS[r.m]&&!lack[r.m])lack[r.m]=[r.py,r.en];
/* How common words are, for the candidates when typing: the game's words among the reader's first 3000, commonest first. */
const freq=[...W].filter(([w,e])=>e.r<4000&&(DICT[w]||CHARS[w])).sort((a,b)=>a[1].r-b[1].r).map(x=>x[0]).join(' ');
const J=JSON.stringify,f={},lv={};for(const w of [...keys,...Object.keys(lack)]){const s=senses(w);if(s.length)f[w]=s;const l=W.get(w)?.lv;if(l)lv[w]=l}
fs.writeFileSync(path.join(SRC,'data/cards.json'),`{"f":${J(f)},\n"lv":${J(lv)},\n"u":${J(uses)},\n"p":${J(phr)},\n"c":${J(lack)},\n"b":${J(parts)},\n"m":${J(pm)},\n"q":${J(freq)}}\n`.replace(/\],"/g,'],\n"'));
console.log(Object.keys(f).length,'with further senses,',Object.keys(uses).length,'with expressions,',Object.keys(phr).length,'expressions,',Object.keys(lack).length,'more characters,',Object.keys(parts).length,'characters with parts');
