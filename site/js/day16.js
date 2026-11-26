// Three hidden objects in one painted room; hit regions use scene-relative coordinates.
const TIDY_TITLE='Ein kleines Weihnachtsdurcheinander';
const TIDY_IDS=['mug','cookie','teddy'];
const TIDY_NAMES={mug:'Tasse',cookie:'Lebkuchen',teddy:'Teddy'};
const TIDY_SPOTS={mug:[34,73],cookie:[21,55],teddy:[88,71.5]};
let realTidyState=null,previewTidyState=null,tidyGame=null;
function readTidyState(value){if(!value||typeof value!=='object')return null;return{found:[...new Set(Array.isArray(value.found)?value.found.filter(id=>TIDY_IDS.includes(id)):[])],earned:value.earned===true}}
try{realTidyState=readTidyState(JSON.parse(localStorage.getItem('adv26-day16')||'null'))}catch(error){}
function persistTidy(g){const state={found:[...g.found],earned:g.earned};if(g.progress===realOpened){realTidyState=state;try{localStorage.setItem('adv26-day16',JSON.stringify(state))}catch(error){}}else previewTidyState=state}
function clearTidyActivity(g){g.timers.forEach(clearTimeout);g.timers.clear();g.animations.forEach(a=>a.cancel());g.animations.clear();g.hint=null;g.epoch++;$('tidy-effects').innerHTML=''}
function stopTidy(){if(!tidyGame)return;persistTidy(tidyGame);clearTidyActivity(tidyGame);tidyGame=null}
function tidyLater(g,fn,delay){const epoch=g.epoch,id=setTimeout(()=>{g.timers.delete(id);if(tidyGame===g&&g.epoch===epoch)fn()},delay);g.timers.add(id);return id}
function renderTidy(){const g=tidyGame;if(!g)return;$('tidy-progress').textContent=g.found.size+' / 3';$('tidy-reward').hidden=!g.done;$('tidy-package').hidden=!g.done;$('tidy-tip-actions').hidden=g.done;$('tidy-repeat-actions').hidden=!g.done;$('tidy-scene').classList.toggle('tidy-complete',g.done);
 for(const id of TIDY_IDS){const found=g.found.has(id),button=$('tidy-find-'+id);button.style.left=TIDY_SPOTS[id][0]+'%';button.style.top=TIDY_SPOTS[id][1]+'%';button.classList.toggle('tidy-found',found);button.classList.toggle('tidy-hinted',g.hint===id&&!found);button.setAttribute('aria-disabled',String(found));button.setAttribute('aria-label',TIDY_NAMES[id]+(found?' gefunden':' finden'));$('tidy-list-'+id).classList.toggle('is-found',found);$('tidy-check-'+id).hidden=!found;$('tidy-list-'+id).setAttribute('aria-label',TIDY_NAMES[id]+(found?' gefunden':' noch gesucht'))}
}
function startTidy(progress,replay=false){stopTidy();const saved=progress===realOpened?realTidyState:previewTidyState,found=replay?[]:saved?saved.found:progress.has(16)?TIDY_IDS:[],done=found.length===3;
 tidyGame={progress,found:new Set(found),done,earned:progress.has(16)||done||Boolean(saved?.earned),hint:null,reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,timers:new Set(),animations:new Set(),epoch:0};if(done&&!progress.has(16)){progress.add(16);save(progress)}for(const id of TIDY_IDS)$('tidy-sample-'+id).setAttribute('href','assets/day-16/search-items.webp');$('tidy-package').innerHTML=art(15);$('tidy-status').textContent=done?'Alle drei Dinge gefunden.':found.length?found.length+' von 3 Dingen gefunden.':'Gesucht: eine Tasse, ein Lebkuchen und ein Teddy.';renderTidy()
}
function collectTidy(id){const g=tidyGame;if(!g||g.done||!TIDY_IDS.includes(id)||g.found.has(id))return;clearTidyActivity(g);g.found.add(id);g.done=g.found.size===3;if(g.done){g.earned=true;g.progress.add(16);save(g.progress);grid()}persistTidy(g);renderTidy();$('tidy-status').textContent=g.done?'Alles gefunden. Das Päckchen Nummer 16 ist freigeschaltet.':TIDY_NAMES[id]+' gefunden. '+g.found.size+' von 3.';
 if(!g.reduced){const [x,y]=TIDY_SPOTS[id];for(let i=0;i<8;i++){const spark=document.createElement('i');spark.className='tidy-spark';spark.style.left=x+'%';spark.style.top=y+'%';$('tidy-effects').appendChild(spark);const a=spark.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.25},{opacity:0,transform:`translate(${(Math.random()-.5)*65}px,${-15-Math.random()*35}px) scale(.2)`}],{duration:700,delay:i*25});g.animations.add(a);a.onfinish=()=>{spark.remove();g.animations.delete(a)}}}
 if(g.done){const focus=()=>{$('tidy-reward').focus({preventScroll:true});$('tidy-reward').scrollIntoView({block:'nearest'})};if(g.reduced)focus();else tidyLater(g,focus,650)}
}
function hintTidy(){const g=tidyGame;if(!g||g.done)return;clearTidyActivity(g);g.hint=TIDY_IDS.find(id=>!g.found.has(id));$('tidy-status').textContent='Hier versteckt sich noch etwas. Schau auf die leuchtende Stelle.';renderTidy();tidyLater(g,()=>{g.hint=null;renderTidy()},2600)}
function initTidy(){for(const id of TIDY_IDS)$('tidy-find-'+id).onclick=()=>collectTidy(id);$('tidy-tip').onclick=hintTidy;$('tidy-again').onclick=()=>{if(!tidyGame)return;const p=tidyGame.progress;startTidy(p,true);persistTidy(tidyGame);$('card').scrollTop=0;$('tidy-scene').focus({preventScroll:true})};document.addEventListener('visibilitychange',()=>{const g=tidyGame;if(g&&document.hidden){clearTidyActivity(g);renderTidy()}})}
markDayScript(16);
