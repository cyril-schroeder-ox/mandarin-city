/* Runs in the page: one correct move in the baby or school stage. Returns what it did, or null when there was nothing to do. */
window.bot=()=>{const T=cityTest,G=T.G,q=s=>document.querySelector(s);if(q('#sheet.on .close')){T.closeAll();return 'close'}
 if(q('#scene.on')){const nx=q('#body [data-next]');if(nx){if(nx.dataset.did)return null;nx.dataset.did=1;nx.click();return 'next'}
  if(q('#tr')){if(!T.trace())return null;return 'trace'}if(T.art){T.art.res(T.ans);return 'art'}
  const R=T.rows;if(!R)return null;const v=R.map(r=>r[1]),A=T.ans,hit=i=>{if(i<0)return 'lost';q(`#body [data-i="${i}"]`).click();return 'pick'};
  if(v.includes('maths'))return hit(v.indexOf(v.includes(G.req?.k)?G.req.k:'maths'));
  if(v.includes('sleep')&&v.includes(G.req?.k))return hit(v.indexOf(G.req.k));if(v.includes('sleep'))return hit(v.indexOf(G.req?.k=='eat'?'eat':G.req?.k=='homework'&&v.includes('work')?'work':'sleep'));
  if(v.some(x=>/^k红色/.test(x))){for(const [s,k] of A.paint){const b=q(`#body [data-i="${v.indexOf('s'+s)}"] svg`);if(b.getAttribute('style').includes('none')){const on=q('#body .ink.on')?.closest('[data-i]').dataset.i;return hit(on==v.indexOf('k'+k)?v.indexOf('s'+s):v.indexOf('k'+k))}}return hit(v.indexOf('ok'))}
  if(A&&typeof A=='object'&&!Array.isArray(A)&&q('.stockk')){for(const w in A)if(+(q(`#body [data-i="${v.indexOf(w)}"] em`)?.textContent||0)<A[w])return hit(v.indexOf(w));return hit(v.indexOf('pay'))}
  if(v.some(x=>x&&x.ok))return hit(v.findIndex(x=>x&&x.ok));if(v.includes(A))return hit(v.indexOf(A));return hit(0)}
 if(T.paused||!G.req)return null;const r=G.req;if(G.stage=='baby'){T.touch(T.things().find(o=>o.w==r.w));return 'do '+r.kind}T.enter(r.at);return 'go '+r.at};
