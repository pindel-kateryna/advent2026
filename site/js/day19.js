// Hot-and-cold treasure hunt: twelve sand spots, three hidden gummy chests, no penalties.
const TREASURE_TITLE='Ahoi, Käpt’n Andre! Auf dieser Insel liegt ein süßer Schatz.';
const TREASURE_COLS=4,TREASURE_ROWS=3,TREASURE_GOAL=3;
const TREASURE_HEAT=['Schatz','Heiß','Warm','Kalt'];
let realTreasureState=null,previewTreasureState=null,treasureGame=null;
function readTreasureState(value){return value&&typeof value==='object'&&Number.isInteger(value.found)&&value.found>=0&&value.found<=TREASURE_GOAL?{found:value.found,earned:value.earned===true}:null}
try{realTreasureState=readTreasureState(JSON.parse(localStorage.getItem('adv26-day19')||'null'))}catch(error){}
function persistTreasure(game){const state={found:game.found,earned:game.earned};if(game.progress===realOpened){realTreasureState=state;try{localStorage.setItem('adv26-day19',JSON.stringify(state))}catch(error){}}else previewTreasureState=state}
function treasureLater(game,fn,delay){const epoch=game.epoch,id=setTimeout(()=>{game.timers.delete(id);if(treasureGame===game&&game.epoch===epoch)fn()},delay);game.timers.add(id)}
function clearTreasure(game){game.timers.forEach(clearTimeout);game.timers.clear();game.animations.forEach(a=>a.cancel());game.animations.clear();game.epoch++;game.busy=false;$('treasure-effects').innerHTML=''}
function stopTreasure(){if(!treasureGame)return;persistTreasure(treasureGame);clearTreasure(treasureGame);treasureGame=null}
// Distance in grid steps (diagonals count as one step): 0 = treasure, 1 = hot, 2 = warm, 3 = cold.
function treasureDistance(a,b){return Math.min(3,Math.max(Math.abs(a%TREASURE_COLS-b%TREASURE_COLS),Math.abs(Math.floor(a/TREASURE_COLS)-Math.floor(b/TREASURE_COLS))))}
function treasureSpotName(i){return 'Feld '+'ABC'[Math.floor(i/TREASURE_COLS)]+(i%TREASURE_COLS+1)}
function pickTreasure(game){const spots=TREASURE_COLS*TREASURE_ROWS;let next;do next=Math.floor(Math.random()*spots);while(next===game.target||game.used.includes(next));game.target=next;game.used.push(next);game.dug=new Map();game.hinted=false}
function renderTreasure(){const game=treasureGame;if(!game)return;const done=game.found===TREASURE_GOAL;
$('treasure-progress').textContent=game.found+' / '+TREASURE_GOAL;$('treasure-scene').classList.toggle('treasure-done',done);
$('treasure-instruction').hidden=done;$('treasure-controls').hidden=done;$('treasure-reward').hidden=!done;$('treasure-again-actions').hidden=!done;$('treasure-finale').hidden=!done;
for(let k=0;k<TREASURE_GOAL;k++){const gem=$('treasure-gem-'+k);gem.classList.toggle('is-found',k<game.found);gem.setAttribute('aria-label',k<game.found?'Schatz '+(k+1)+' gefunden':'Schatz '+(k+1)+' noch versteckt')}
for(let i=0;i<TREASURE_COLS*TREASURE_ROWS;i++){const spot=$('treasure-spot-'+i),heat=game.dug.has(i)?game.dug.get(i):null;spot.hidden=done;spot.dataset.heat=heat===null?'':String(heat);$('treasure-spot-art-'+i).setAttribute('viewBox',(heat===null?0:heat===0?200:100)+' 0 100 100');spot.classList.toggle('treasure-hinted',game.hinted&&heat===null&&treasureDistance(i,game.target)<=1);spot.setAttribute('aria-disabled',String(heat!==null||game.busy));spot.setAttribute('aria-label',treasureSpotName(i)+(heat===null?': hier graben':': '+TREASURE_HEAT[heat]));$('treasure-heat-'+i).textContent=heat===null||heat===0?'':TREASURE_HEAT[heat].toLowerCase()}
}
function startTreasure(progress,replay=false){stopTreasure();const state=progress===realOpened?realTreasureState:previewTreasureState,found=replay?0:state?state.found:progress.has(19)?TREASURE_GOAL:0;
treasureGame={progress,found,earned:progress.has(19)||found===TREASURE_GOAL||Boolean(state?.earned),target:-1,used:[],dug:new Map(),hinted:false,busy:false,epoch:0,reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,timers:new Set(),animations:new Set()};
if(found===TREASURE_GOAL&&!progress.has(19)){progress.add(19);save(progress)}
for(let i=0;i<12;i++)$('treasure-spot-image-'+i).setAttribute('href','assets/day-19/treasure-pieces.webp');$('treasure-finale-image').setAttribute('href','assets/day-19/treasure-pieces.webp');pickTreasure(treasureGame);$('treasure-status').textContent=found===TREASURE_GOAL?'Alle drei Schätze sind gehoben.':found?'Deine gefundenen Schätze sind gespeichert. Weiter geht’s!':'Tippe auf ein Kreuz und grab nach.';renderTreasure()}
function finishTreasure(game){if(treasureGame!==game)return;clearTreasure(game);game.earned=true;game.progress.add(19);save(game.progress);persistTreasure(game);grid();renderTreasure();$('treasure-status').textContent='Alle drei Schätze gehoben! Käpt’n Andre ist stolz auf dich.';
if(!game.reduced){for(let i=0;i<12;i++){const node=document.createElement('i');node.className='treasure-spark';node.style.left=(38+Math.random()*44)+'%';node.style.top=(40+Math.random()*30)+'%';$('treasure-effects').appendChild(node);const a=node.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.25},{opacity:0,transform:'translateY(-28px) scale(.2)'}],{duration:950,delay:i*35});game.animations.add(a);a.onfinish=()=>{node.remove();game.animations.delete(a)}}}
const focus=()=>{$('treasure-reward').focus({preventScroll:true});$('treasure-reward').scrollIntoView({block:'nearest'})};if(game.reduced)focus();else treasureLater(game,focus,900)}
function digTreasure(i){const game=treasureGame;if(!game||game.busy||game.found===TREASURE_GOAL||game.dug.has(i)||!Number.isInteger(i)||i<0||i>=TREASURE_COLS*TREASURE_ROWS)return;
const heat=treasureDistance(i,game.target);game.dug.set(i,heat);
if(heat>0){$('treasure-status').textContent=heat===1?'Heiß! Der Schatz ist direkt nebenan.':heat===2?'Warm. Du kommst näher.':'Kalt. Hier ist weit und breit nichts.';renderTreasure();return}
game.found++;game.busy=true;persistTreasure(game);$('treasure-status').textContent=game.found===TREASURE_GOAL?'Der dritte Schatz!':'Schatz gefunden! '+game.found+' von '+TREASURE_GOAL+'. Der nächste ist woanders vergraben.';renderTreasure();
const next=()=>{if(game.found===TREASURE_GOAL){finishTreasure(game);return}game.busy=false;pickTreasure(game);renderTreasure();$('treasure-scene').focus({preventScroll:true})};
if(game.reduced)next();else treasureLater(game,next,1100)}
function hintTreasure(){const game=treasureGame;if(!game||game.busy||game.found===TREASURE_GOAL)return;game.hinted=true;$('treasure-status').textContent='Ein kleiner Tipp: Der Schatz liegt bei den leuchtenden Kreuzen.';renderTreasure()}
function initTreasure(){
for(let i=0;i<TREASURE_COLS*TREASURE_ROWS;i++)$('treasure-spot-'+i).onclick=()=>digTreasure(i);
$('treasure-tip').onclick=hintTreasure;
$('treasure-again').onclick=()=>{if(!treasureGame)return;const progress=treasureGame.progress;startTreasure(progress,true);persistTreasure(treasureGame);$('card').scrollTop=0;$('treasure-spot-0').focus({preventScroll:true})};
}
markDayScript(19);
