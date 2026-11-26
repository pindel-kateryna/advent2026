// Find three different, briefly peeking clues; old clues can reappear as distractions.
const MOUSE22_TITLE='Wer nascht denn hier heimlich?';
const MOUSE22_IDS=['ears','tail','paw'];
const MOUSE22_NAMES={ears:'Kleine Ohren',tail:'Ein gebogener Schwanz',paw:'Ein winziges Pfötchen'};
const MOUSE22_SPOTS={ears:[[20,23],[32,23]],tail:[[60,64],[88,72]],paw:[[25,78],[54,82]]};
let realMouse22State=null,previewMouse22State=null,mouse22Game=null;
function readMouse22State(value){if(!value||typeof value!=='object')return null;return{found:[...new Set(Array.isArray(value.found)?value.found.filter(id=>MOUSE22_IDS.includes(id)):[])],earned:value.earned===true,calm:value.calm===true}}
try{realMouse22State=readMouse22State(JSON.parse(localStorage.getItem('adv26-day22')||'null'))}catch(error){}
function persistMouse22(game){const state={found:[...game.found],earned:game.earned,calm:game.calm};if(game.progress===realOpened){realMouse22State=state;try{localStorage.setItem('adv26-day22',JSON.stringify(state))}catch(error){}}else previewMouse22State=state}
function mouse22Later(game,fn,delay){const id=setTimeout(()=>{game.timers.delete(id);if(mouse22Game===game)fn()},delay);game.timers.add(id);return id}
function clearMouse22Activity(game){game.timers.forEach(clearTimeout);game.timers.clear();game.animations.forEach(a=>a.cancel());game.animations.clear();game.active=null;game.waiting=false;game.hinted=false;$('mouse22-effects').innerHTML=''}
function stopMouse22(){const game=mouse22Game;if(!game)return;persistMouse22(game);clearMouse22Activity(game);mouse22Game=null}
function renderMouse22(){const game=mouse22Game;if(!game)return;
$('mouse22-progress').textContent=game.found.size+' / 3';$('mouse22-scene').classList.toggle('mouse22-done',game.done);$('mouse22-scene').classList.toggle('mouse22-restored',game.restored);$('mouse22-scene').classList.toggle('mouse22-calm',game.calm);
$('mouse22-instruction').hidden=game.done;$('mouse22-controls').hidden=game.done;$('mouse22-calm').hidden=game.calm;$('mouse22-reward').hidden=!game.done;$('mouse22-again').hidden=!game.done;$('mouse22-guest').hidden=!game.done;$('mouse22-tag').setAttribute('visibility',game.done?'visible':'hidden');
for(const id of MOUSE22_IDS){const button=$('mouse22-'+id);button.hidden=game.active!==id||game.done;button.classList.toggle('mouse22-hinted',game.hinted&&game.active===id);$('mouse22-found-'+id).classList.toggle('is-found',game.found.has(id));$('mouse22-found-'+id).textContent=game.found.has(id)?'✓':'·';$('mouse22-found-'+id).setAttribute('aria-label',game.found.has(id)?MOUSE22_NAMES[id]+' gefunden':'Noch eine unbekannte Spur')}
}
function queueMouse22(game,delay){if(mouse22Game!==game||game.done||game.hidden||game.waiting)return;game.waiting=true;mouse22Later(game,()=>{game.waiting=false;if(!$('card').classList.contains('on')){queueMouse22(game,350);return}showMouse22(game)},delay??(game.calm?150:1100+Math.random()*1100))}
function expireMouse22(game,id){if(mouse22Game!==game||game.done||game.active!==id)return;if(document.activeElement===$('mouse22-'+id)){mouse22Later(game,()=>expireMouse22(game,id),700);return}game.active=null;game.hinted=false;renderMouse22();queueMouse22(game)}
function showMouse22(game,forced=null){if(mouse22Game!==game||game.done||game.hidden)return;const missing=MOUSE22_IDS.filter(id=>!game.found.has(id));if(!missing.length)return;
const pool=!game.calm&&game.shows%3===2&&game.found.size?[...game.found]:missing;const id=forced||pool[Math.floor(Math.random()*pool.length)];if(!MOUSE22_IDS.includes(id))return;game.shows++;game.active=id;const spots=MOUSE22_SPOTS[id];let spot=Math.floor(Math.random()*spots.length);if(game.lastSpot[id]===spot)spot=(spot+1)%spots.length;game.lastSpot[id]=spot;const [x,y]=spots[spot];$('mouse22-'+id).style.left=x+'%';$('mouse22-'+id).style.top=y+'%';renderMouse22();if(!game.calm&&!game.hinted)mouse22Later(game,()=>expireMouse22(game,id),game.found.size?1450:1850)
}
function startMouse22(progress,replay=false){stopMouse22();const state=progress===realOpened?realMouse22State:previewMouse22State,found=replay?[]:state?state.found:progress.has(22)?MOUSE22_IDS:[],done=found.length===3,reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
mouse22Game={progress,found:new Set(found),done,earned:done||progress.has(22)||Boolean(state?.earned),calm:reduced||Boolean(state?.calm),reduced,restored:true,active:null,waiting:false,hinted:false,shows:0,lastSpot:{},hidden:document.hidden===true,timers:new Set(),animations:new Set()};if(done&&!progress.has(22)){progress.add(22);save(progress)}
// The original gift is a separate clipped illustration layer on the clean table.
$('mouse22-objects-image').setAttribute('href',$('mouse22-table').src||'assets/day-22/table-clean.webp');$('mouse22-gift-image').setAttribute('href',$('mouse22-gift-source').src||'assets/day-22/table-with-gift.webp');$('mouse22-status').textContent=done?'Alle drei Spuren sind gefunden.':found.length?'Deine gefundenen Spuren sind gespeichert.':'Schau genau hin: Drei verschiedene Spuren zählen.';renderMouse22();if(!done)queueMouse22(mouse22Game,900)
}
function finishMouse22(game){if(mouse22Game!==game||game.done||game.found.size!==3)return;clearMouse22Activity(game);game.done=true;game.earned=true;game.restored=false;game.progress.add(22);save(game.progress);persistMouse22(game);grid();renderMouse22();$('mouse22-status').textContent='Alle drei Hinweise entdeckt. Der kleine Gast zeigt sich!';
if(!game.reduced){for(let i=0;i<10;i++){const node=document.createElement('i');node.className='mouse22-spark';node.style.left=(40+Math.random()*30)+'%';node.style.top=(60+Math.random()*25)+'%';$('mouse22-effects').appendChild(node);const a=node.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.25},{opacity:0,transform:'translateY(-25px) scale(.2)'}],{duration:900,delay:i*30});game.animations.add(a);a.onfinish=()=>{node.remove();game.animations.delete(a)}}}
const focus=()=>{$('mouse22-reward').focus({preventScroll:true});$('mouse22-reward').scrollIntoView({block:'nearest'})};if(game.reduced)focus();else mouse22Later(game,focus,1150)
}
function collectMouse22(id){const game=mouse22Game;if(!game||game.done||game.hidden||game.active!==id)return;const fresh=!game.found.has(id);clearMouse22Activity(game);if(fresh){game.found.add(id);$('mouse22-status').textContent=MOUSE22_NAMES[id]+`! ${game.found.size} von 3 verschiedenen Spuren.`}else $('mouse22-status').textContent='Diese Spur kennst du schon. Suche nach einer anderen!';persistMouse22(game);renderMouse22();$('mouse22-scene').focus({preventScroll:true});if(game.found.size===3)finishMouse22(game);else queueMouse22(game,game.calm?180:900+Math.random()*900)
}
function hintMouse22(){const game=mouse22Game;if(!game||game.done||game.hidden)return;const id=MOUSE22_IDS.find(id=>!game.found.has(id));clearMouse22Activity(game);game.hinted=true;showMouse22(game,id);$('mouse22-status').textContent='Hier raschelt etwas. Diese Spur fehlt dir noch.';if(!game.calm)mouse22Later(game,()=>expireMouse22(game,id),5000)}
function initMouse22(){
for(const id of MOUSE22_IDS)$('mouse22-'+id).onclick=()=>collectMouse22(id);
$('mouse22-tip').onclick=hintMouse22;
$('mouse22-calm').onclick=()=>{const game=mouse22Game;if(!game||game.done)return;clearMouse22Activity(game);game.calm=true;persistMouse22(game);showMouse22(game);$('mouse22-status').textContent='In Ruhe suchen: Die Spur bleibt sichtbar, bis du sie findest.';renderMouse22()};
$('mouse22-again').onclick=()=>{if(!mouse22Game)return;const progress=mouse22Game.progress;startMouse22(progress,true);persistMouse22(mouse22Game);$('card').scrollTop=0;$('mouse22-scene').focus({preventScroll:true})};
document.addEventListener('visibilitychange',()=>{const game=mouse22Game;if(!game||game.done)return;game.hidden=document.hidden===true;if(game.hidden){clearMouse22Activity(game);persistMouse22(game);renderMouse22()}else queueMouse22(game,400)});
}
markDayScript(22);
