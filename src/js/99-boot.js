/* ---------- start ---------- */
async function boot(){size();for(const m of G.msgs)metEx(m.zh,m.en);
 try{await Promise.all([document.fonts.load('700 20px "City Sans"','面馆超市药店地铁站'),document.fonts.load('700 20px "City Brush"','面馆福')])}catch(e){}
 enterStage();$('load').remove();requestAnimationFrame(loop);
 if(!G.seenIntro){sheet(`<div class="intro"><div class="logo" lang="zh-CN">人生</div><h2>You are a baby, and everyone around you speaks Chinese.</h2><p>Do what the note at the top says. Tap any Chinese word to look it up. Learn enough and you grow up.</p><button class="btn red wide" data-close>Start</button></div>`).then(()=>{G.seenIntro=true;plan();tick();save()})}else plan();
 setInterval(()=>{if(!paused)save()},8000)}
if(location.hostname=='localhost')window.cityTest={CNOTE,SPOKEN,APPS,noteScene,noteTime,peek,closeWord,cardHTML,XC,ARCADE,CHARS,HEADS,GDATA,playGame,openGames,cn,SUMS,likeSum,wayTo,COOK,openBook,findSet,playP,review,ENTRY,PEDIA,findList,foundIt,interview,skillN,face:()=>[mback,mdir],moving:()=>moving,dueNow,item,dict:DICT,strokes:STROKES,CITY5,GOAL,SKYAT,PIC,ORDER,deal,pinyinAnswers,englishAnswers,enter,grow:k=>scene('grow',()=>grow(k)),plan,pass,things,touch,prog,stageWords,stage,closeAll,get inPlay(){return inPlay},get map(){return MAP},get ans(){return ANS},set pace(v){PACE=v},get art(){return artHit},get rows(){return askRes&&askRes.rows},trace:()=>!!traceNow&&(traceNow(),true),SPOTS,BODY,RIDDLE,tick,morning,walkTo,night:()=>scene('hall',night),get G(){return G},get paused(){return paused},iso,cam};
boot();
