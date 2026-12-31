/* ---------- hands-free practice ----------
   Words go by with the screen locked or out of reach: a question, time to think, the answer. e: "How would you say X?", then the Chinese;
   z: "What does X mean, as in: a sentence with X?", then the English. Once 用中文怎么说 and 是什么意思 sit, the question is asked in Chinese.
   For learning by repetition, not for what is due: new and recent words, about eight at a time, each four times with growing gaps. A word nobody
   has explained yet is told first: the word, the English, a sentence, the word. Nothing is graded. Everything is a recording kept on the device; the English ones carry E: before the text (see words.mjs). */
const tidyEn=s=>s.replace(/\bread [^\s:]+: |:\)|[☺→]/g,'').replace(/°C/g,'degrees Celsius').replace(/’/g,"'").replace(/[\u3400-\u9fff]+/g,'').replace(/\blit\.|\bfig\./g,'').replace(/\bsb\b/g,'somebody').replace(/\bsth\b/g,'something').replace(/["“”]/g,'').replace(/\s+/g,' ').replace(/\s([,.;!?])/g,'$1').replace(/^[\s,;:.]+|[\s,;:]+$/g,'');
/* The first two senses; what stands in brackets stays only where it is all there is, or where several words would otherwise be asked in the same way. */
const sense9=(d,all)=>{const a=(all?d.replace(/ ?\(([^()]*)\)/g,(m,x)=>', '+x.replace(/;/g,',')):d.replace(/\([^()]*\)/g,'')).split('; ').map(tidyEn).filter(s=>/[a-z]/i.test(s)).slice(0,2);if(a[1]&&a.join().length>60)a.splice(a[0].length>60&&a[1].length<a[0].length?0:1,1);return a.length?a.join(', '):tidyEn(d.replace(/[()]/g,''))};
let TWICE9=null;const enSay9=w=>{const d=DICT[w]?.[1]||'',s=sense9(d);if(!TWICE9){TWICE9=new Map();for(const k in DICT){const x=sense9(DICT[k][1]);TWICE9.set(x,(TWICE9.get(x)||0)+1)}}const t=TWICE9.get(s)>1&&d.includes('(')?sense9(d,true):s,a=area8(w);return a?t.replace(/[?!]$/,'')+a:t};
const aloud9=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s*…/g,'').replace(/^[\s,?!]+/,'');   // what the voice gets
const vague9=w=>!/[a-z]/i.test((DICT[w]?.[1]||'').replace(/\([^()]*\)/g,''));   // only explained, nothing to translate
const ASK9={how:'How would you say:',what:'What does',as:'mean, as in:',mean:'mean?'},ZHQ={how:'用 中文 怎么 说 ？',what:'是 什么 意思 ？',as:'是 什么 意思 ？ 比如 ：'};
for(const k in ZHQ)SAID9.push([ZHQ[k]]);
/* Sentences for a word: recorded ones first, else one is added to the recordings. */
let CTX9=null;const ctxAll9=()=>{if(CTX9)return CTX9;CTX9=new Map();const A=[...Object.values(SENT).map(v=>[v[0],v[1]]),...PEDIA.sets.flatMap(s=>s.items.map(i=>[i[3],i[4]]))].filter(x=>x[0]&&x[1]&&x[0].length<48),add=(w,x)=>CTX9.get(w)?CTX9.get(w).push(x):CTX9.set(w,[x]);for(const s of SAID9)if(!s[1])LINES[bare(s[0])]??=s[0].replace(/ /g,'');
 for(const x of A){const T=new Set(x[0].split(' '));if(T.size>3)for(const w of T)if(DICT[w])add(w,x)}const K9=new Map(A.map(x=>[x,bare(x[0])])),has=x=>LINES[K9.get(x)]?0:1;
 for(const [w,L] of CTX9){const M=L.map(x=>[has(x)*100+Math.abs(x[0].length-20),x]).sort((a,b)=>a[0]-b[0]).map(m=>m[1]),R=M.filter(x=>!has(x)).slice(0,6);if(!R.length){R.push(M[0]);SAID9.push([M[0][0]]);LINES[bare(M[0][0])]=M[0][0].replace(/ /g,'')}CTX9.set(w,R)}return CTX9};
{const t=setInterval(()=>{if($('load')||moving&&!CTX9)return;clearInterval(t);ctxAll9()},700)}   // it takes a moment: not while the page opens, nor while someone walks
const ctx9=w=>{const n=x=>{const O=x[0].split(' ').filter(y=>HAN.test(y)&&y!=w);return O.filter(y=>!taught(y)).length/O.length},L=(ctxAll9().get(w)||[]).map(x=>[n(x),x]).filter(x=>x[0]<.35);if(!L.length)return null;const m=Math.min(...L.map(x=>x[0]));return any(L.filter(x=>x[0]==m))[1]};
/* One endless stream: clips go through an AudioContext into a single playing <audio>, so a locked phone never has to start anything new. As in the reader. */
const AU9={ac:null,dst:null,el:null,wake:null};
function unlock9(){try{if(!AU9.ac){AU9.ac=new AudioContext();AU9.dst=AU9.ac.createMediaStreamDestination();AU9.el=new Audio();AU9.el.srcObject=AU9.dst.stream}AU9.ac.resume().catch(()=>{});AU9.el.play().catch(()=>{})}catch(e){}}
const buf9=b=>new Promise(res=>{const n=AU9.ac.createBufferSource();n.buffer=b;n.connect(AU9.dst);let d=0;const end=()=>{if(!d){d=1;n.onended=null;clearTimeout(t);res()}},t=setTimeout(end,b.duration*1000+3000);n.onended=end;AU9.wake=()=>{try{n.stop()}catch(e){}end()};n.start()});
const nap9=ms=>AU9.ac?buf9(AU9.ac.createBuffer(1,Math.max(1,AU9.ac.sampleRate*ms*Math.min(1,PACE)/1000|0),AU9.ac.sampleRate)):new Promise(r=>setTimeout(r,ms));
/* Slower or faster at the same pitch: short windows laid over each other where they match best. */
function stretch9(buf,r){if(Math.abs(r-1)<.02)return buf;const sr=buf.sampleRate,N=Math.round(sr*.04)&~1,Hs=N/2,tol=Math.round(sr*.008),x=buf.getChannelData(0),L=x.length,w=new Float32Array(N);for(let i=0;i<N;i++)w[i]=.5-.5*Math.cos(2*Math.PI*i/N);
 const cap=Math.ceil(L/r)+2*N,y=new Float32Array(cap),ws=new Float32Array(cap);let prev=0,end=0;
 for(let k=0;;k++){const so=k*Hs,ideal=Math.round(so*r);if(ideal+N>L||so+N>cap)break;let best=ideal;if(k&&prev+Hs+N<=L){let bc=-Infinity;for(let d=-tol;d<=tol;d+=2){const p=ideal+d;if(p<0||p+N>L)continue;let c=0;for(let i=0;i<N;i+=4)c+=x[p+i]*x[prev+Hs+i];if(c>bc){bc=c;best=p}}}
  for(let i=0;i<N;i++){y[so+i]+=x[best+i]*w[i];ws[so+i]+=w[i]}prev=best;end=so+N}
 if(!end)return buf;const out=AU9.ac.createBuffer(1,end,sr);for(let i=0;i<end;i++)if(ws[i]>.05)y[i]/=ws[i];out.copyToChannel(y.subarray(0,end),0);return out}
async function say9(t,l){const zhs=l=='zh',b=await clip(t,zhs?'':'E');if(b&&AU9.ac)try{return await buf9(stretch9(await AU9.ac.decodeAudioData(await b.arrayBuffer()),zhs?G.rate||.8:1))}catch(e){}
 return new Promise(res=>{let d=0;const end=()=>{if(!d){d=1;clearTimeout(h);res()}},h=setTimeout(end,1500+t.length*(zhs?450:100));AU9.wake=()=>{try{speechSynthesis.cancel()}catch(e){}end()};try{const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices().find(v=>(zhs?/^zh[-_]CN/i:/^en/i).test(v.lang));u.lang=zhs?'zh-CN':'en-GB';if(v)u.voice=v;u.rate=zhs?G.rate||.8:1;u.onend=u.onerror=end;speechSynthesis.speak(u)}catch(e){}})}

let HF9=null;
const knows9=w=>(G.sk[w]?.lv||0)>1;
function item9(w,intro){if(intro){const c=ctx9(w),en=enSay9(w),z0=w.replace(/ /g,'');return {w,intro,en,c,q:[[z0,'zh']],a:[[aloud9(en),'en'],...(c?[[c[0].replace(/ /g,''),'zh']]:[]),[z0,'zh']],wait:500}}const e=G.hfd!='z'&&!vague9(w),n=[...w].length,en=enSay9(w),z0=w.replace(/ /g,'');if(e){const zhQ=knows9('用中文怎么说');return {w,e,en,zhQ,q:zhQ?[[aloud9(en),'en'],[bareQ(ZHQ.how),'zh']]:[[ASK9.how,'en'],[aloud9(en),'en']],a:[[z0,'zh']],wait:Math.min(10000,1500+n*600)}}
 const c=ctx9(w),zhQ=knows9('这是什么意思'),s=c&&c[0].replace(/ /g,'');return {w,e,en,c,zhQ,q:[...(zhQ?[]:[[ASK9.what,'en']]),[z0,'zh'],zhQ?[bareQ(c?ZHQ.as:ZHQ.what),'zh']:[c?ASK9.as:ASK9.mean,'en'],...(c?[[s,'zh']]:[])],a:[[aloud9(en),'en']],wait:Math.min(9000,1500+en.split(' ').length*350+(s?.length||0)*120)}}
const bareQ=z=>z.replace(/ /g,'');
/* What to learn: recent words and new ones in turns, those of the focus first, then all the others, the least known ahead. Words that had their four
   rounds lately (G.hfw) wait behind the rest. */
function learn9(){const now=Date.now(),old=new Map((G.hfw||[]).map((w,i)=>[w,i+1])),all=ranked().filter(k=>DICT[k]),lv=k=>item(k).lv||0,rec=all.filter(k=>lv(k)<3&&now-(G.sk[k]?.f||0)<14*DAY).sort((a,b)=>(G.sk[b].f||0)-(G.sk[a].f||0)),fresh=newWords(24),mix=[];
 for(let i=0;i<Math.max(rec.length,fresh.length);i++)mix.push(...[rec[i],fresh[i]].filter(Boolean));const L=[...new Set([...mix,...all.sort((a,b)=>lv(a)-lv(b))])].filter(enSay9),f=w=>G.focus?.length&&focusOn(w)?0:1;
 return L.map((w,i)=>[old.get(w)||0,f(w),i,w]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]).map(x=>x[3])}
const GAP9=[2,5,9],SET9=8;
function hNext9(){const H=HF9;H.n++;let x=H.set.filter(s=>s.at<=H.n).sort((a,b)=>a.at-b.at)[0];
 if(!x&&H.set.length<SET9){if(!H.pool.length)H.pool=learn9().filter(w=>!H.set.some(s=>s.w==w));const w=H.pool.shift();if(w){x={w,k:0,new:!taught(w)};H.set.push(x)}}
 x??=H.set.filter(s=>s.w!=H.it?.w).sort((a,b)=>a.at-b.at)[0]||H.set[0];if(!x)return null;const it=item9(x.w,x.new&&!x.k);x.at=H.n+GAP9[x.k++]+1;
 if(x.k>GAP9.length){H.set.splice(H.set.indexOf(x),1);G.hfw=[...(G.hfw||[]).filter(w=>w!=x.w),x.w].slice(-80);save()}return it}
async function loop9(){const H=HF9,tok=++H.tok,live=()=>HF9==H&&H.on&&H.tok==tok;while(live()){const it=H.it=H.redo&&H.it||hNext9();H.redo=false;if(!it)return stop9();H.jump=false;H.ph='q';draw9();
  for(const [t,l] of it.q){if(H.jump)break;await say9(t,l);if(!live())return;if(!H.jump)await nap9(l=='zh'?350:120)}if(!H.jump)await nap9(it.wait/clamp((G.rate||.8)/.8,.6,1.3));if(!live())return;
  H.jump=false;H.ph='a';draw9();for(const [t,l] of it.a){await say9(t,l);if(!live())return;if(H.jump)break}if(!H.jump)await nap9(1300);if(!live())return}}
const poke9=()=>{HF9.jump=true;AU9.wake?.()};
async function lock9(){try{HF9.lock=await navigator.wakeLock?.request('screen')}catch(e){}}
function play9(){hush();unlock9();HF9.on=true;lock9();loop9()}
function stop9(){const H=HF9;if(!H)return;H.on=false;H.tok++;H.redo=true;AU9.wake?.();try{AU9.el?.pause()}catch(e){}H.lock?.release?.().catch(()=>{});H.lock=null;draw9()}
const toggle9=()=>HF9.on?stop9():play9();
/* On: skip the wait, then the word. Off: turn the card over. */
function skip9(){const H=HF9;if(H.on)return poke9();if(H.ph=='q')H.ph='a';else{H.it=hNext9();H.ph='q'}draw9()}
async function again9(){const H=HF9,it=H.it;if(H.on){H.redo=H.ph=='q';if(H.ph=='q'){H.tok++;AU9.wake?.();return loop9()}}if(!it)return;unlock9();const on=H.on;if(on)stop9();for(const [t,l] of H.ph=='a'?it.a:it.q)await say9(t,l);if(on&&HF9==H){H.redo=false;play9()}}
function draw9(){const H=HF9,b=$('hf9');if(!H||!b)return;const it=H.it,a=H.ph=='a',m=w=>`<b class="hw9 ${it.w.length>6?'xl':it.w.length>3?'l':''}">${qz(it.w)}</b>`,py=`<div class="py">${pyHTML(DICT[it?.w]?.[0]||'')}</div>`;
 b.innerHTML=it?.intro?`${m()}${it.c&&a?`<p class="hs9">${zt(plain(it.c[0])).split(it.w.replace(/ /g,'')).join(`<mark>${zt(it.w)}</mark>`)}</p>`:''}<div class="ha9">${a?py+`<h2>${esc(it.en)}</h2>`:''}</div>`:it?`${it.e?`<p class="mute">${it.zhQ?qz(ZHQ.how):'How would you say'}</p><h2>${esc(it.en)}</h2>`:`<p class="mute">${it.zhQ?qz(ZHQ.what):'What does this mean'}</p>${m()}${it.c?`<p class="hs9">${zt(plain(it.c[0])).split(it.w.replace(/ /g,'')).join(`<mark>${zt(it.w)}</mark>`)}</p>`:''}`}<div class="ha9">${a?it.e?m()+py:py+`<h2>${esc(it.en)}</h2>`:H.on?'<i class="hd9"></i>':''}</div>`:'';
 b.className='';if($('sheet').scrollHeight>$('sheet').clientHeight+1)b.className='sm';
 $('hfp9').innerHTML=svg(H.on?'<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>':'<path d="M7 4l13 8-13 8z"/>');$('hfp9').setAttribute('aria-label',H.on?'Pause':'Play');
 try{const s=navigator.mediaSession;if(s){s.playbackState=H.on?'playing':'paused';s.setActionHandler('play',()=>HF9&&!HF9.on&&play9());s.setActionHandler('pause',()=>HF9?.on&&stop9());s.setActionHandler('nexttrack',()=>HF9&&skip9());s.setActionHandler('previoustrack',()=>HF9&&again9());if(it&&window.MediaMetadata)s.metadata=new MediaMetadata({title:a||!it.e?it.w:it.en,artist:'人生'})}}catch(e){}}
function openHands(){hush();HF9={on:false,tok:0,pool:[],set:[],n:0,it:null,ph:'q'};HF9.it=hNext9();HF9.redo=true;const H=HF9;
 sheet(`<div class="hands9"><div class="tabs" id="hfd9"><button data-hd="e" aria-pressed="${G.hfd!='z'}">EN → 中</button><button data-hd="z" aria-pressed="${G.hfd=='z'}">中 → EN</button></div><div id="hf9" aria-live="off"></div><div class="hb9"><button class="ic" id="hfa9" aria-label="Again">${svg('<path d="M5 12a7 7 0 1 0 2.200-5.100M5 4v4h4" class="s"/>')}</button><button id="hfp9"></button><button class="ic" id="hfn9" aria-label="Next">${svg('<path d="M5 5l9 7-9 7zM16 5h3v14h-3z"/>')}</button></div>${dial()}</div>`,'tall').then(()=>{if(HF9==H){stop9();HF9=null}});draw9();
 $('hfp9').addEventListener('click',toggle9);$('hfn9').addEventListener('click',skip9);$('hfa9').addEventListener('click',again9);
 $('hfd9').addEventListener('click',e=>{const d=e.target.closest('[data-hd]')?.dataset.hd;if(!d||d==(G.hfd||'e'))return;G.hfd=d;save();for(const b of $('hfd9').children)b.setAttribute('aria-pressed',b.dataset.hd==d);const w=HF9.it?.w,on=HF9.on;if(on)stop9();HF9.it=w?item9(w,HF9.it.intro):hNext9();HF9.ph='q';HF9.redo=true;draw9();if(on)play9()})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&HF9?.on)lock9()});
$('bbk').addEventListener('click',()=>{const v=$('sheet').querySelector('.voice9');if(!v||ranked().filter(k=>DICT[k]).length<4)return;v.insertAdjacentHTML('beforebegin',`<div class="row"><div>${qz('免提 练习','hands-free practice')}<span class="pr">🎧</span></div><button class="go" id="jhf" aria-label="Go">${I.go}</button></div>`);$('jhf').addEventListener('click',openHands)});
