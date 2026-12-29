/* ---------- a speaker beside every line ----------
   Whatever is said and has an EN button gets a speaker in front of it: text, speaker, EN. The line is read from the page when the speaker is tapped.
   Lines without a recording under their own text are looked up by their bare characters (L:, see words.mjs); syllables on their own are P:. */
const BOX9='.say,#task>div,.goal9,.msgs article,.bub,.line,.slip,.nq,.pap9,.told9',key9=t=>t.replace(/[^\u4e00-\u9fffA-Za-z0-9]/g,'');
let MEN9=null;const voiceOf9=box=>{const n=key9(box.querySelector('small')?.textContent||'');if(!n)return '';if(!MEN9){MEN9=new Map();for(const k in WHO){const v=VOICE9[k]||(MAN9.has(k)||k=='boss'||k=='landlord'?'B':'');if(v)MEN9.set(key9(WHO[k]),v)}}return MEN9.get(n)||''};
function lineOf9(en){const box=en.closest(BOX9);if(!box||en.parentElement.closest('.cue,.tile,.row,button,.hear9')||box.querySelector('.blank,[data-say9],[data-line],[data-h9],[data-hz],[data-act="say"]'))return null;const p=en.previousElementSibling,src=p&&HAN.test(p.textContent)&&!p.matches('small')?p:box,c=src.cloneNode(true);for(const x of c.querySelectorAll('button,small,.ens,.hlp9,time,h5,rt'))x.remove();const t=c.textContent.replace(/\s+/g,'');return (t.match(/[\u4e00-\u9fff]/g)||[]).length>1&&t.length<320?[t,voiceOf9(box)]:null}
function hearAll9(root){for(const en of root.querySelectorAll?.('.en[data-en]')||[])if(!en.previousElementSibling?.matches('.hz9')&&lineOf9(en))en.insertAdjacentHTML('beforebegin',`<button class="ic hz9" data-hz aria-label="Listen">${I.spk}</button>`)}
const units9=t=>{const b=t.replace(/[^\u4e00-\u9fff]/g,''),w=LINES[b];return w&&key9(w)==key9(t)?[w]:cut9(t)};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-hz],[data-hp],[data-hw]');if(!b)return;e.stopPropagation();if(b.dataset.hp)return sayAll(b.dataset.hp.split(' ').map(y=>['P:'+y.toLowerCase(),'']),b);if(b.dataset.hw)return sayAll([[b.dataset.hw,'']],b);
 const en=b.nextElementSibling;b.removeAttribute('data-hz');const L=lineOf9(en);b.setAttribute('data-hz','');if(L)sayAll(units9(L[0]).map(t=>[t,L[1]]),b)},true);
new MutationObserver(M=>{for(const m of M)for(const n of m.addedNodes)if(n.nodeType==1)hearAll9(n.matches('.en')?n.parentElement:n)}).observe(document.body,{childList:true,subtree:true});
/* After an answer in the revision: the other answers, each to listen to. */
const others9=(O,a)=>`<div class="oth9">${O.map(o=>`<button ${o.p&&!o.w?`data-hp="${esc(o.p)}"`:`data-hw="${esc((o.w||'').replace(/ /g,''))}"`} class="${o===a?'no':''}" aria-label="Listen">${I.spk}<span>${o.p?pyHTML(o.p):`<b lang="zh-CN">${esc(bare(o.w))}</b>`}</span></button>`).join('')}</div>`;
const spk9=k=>`<button class="ic" data-hw="${esc(k.replace(/ /g,''))}" aria-label="Listen">${I.spk}</button>`;
const sayIt9=(k,right)=>{if(!G.mute&&!quiet9&&!(right&&still8([k])))sayAll([[k.replace(/ /g,''),'']])};
