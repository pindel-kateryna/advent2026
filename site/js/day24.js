// Word search: nine memories of our year, written left-to-right or top-to-bottom in a 14 × 14 grid.
const WORDS_TITLE='Das Beste kommt zum Schluss.';
const WORDS_GRID=[
'PFGZKHRBIGBOSS',
'BAEWKEAGLIUNES',
'CMHNEIMWUWHEEY',
'EIUWMDREDGAWDR',
'ALRABEUKBIZEBN',
'MIGIMLEHKDWKOY',
'EEHOKBHBEPENWK',
'RNASLELZHWTASY',
'IUDRURLLMCMIEH',
'CRADEGMERWDEHN',
'ALKAVILSALPSEE',
'BAPARTYRIEZSED',
'SUONABELBRUCHL',
'KBPEMGLNUTGOZO'];
const WORDS_SIZE=14;
// [word in the grid, display name, row, column, direction]
const WORDS_LIST=[
['VILSALPSEE','Vilsalpsee',10,4,'H'],
['HEIDELBERG','Heidelberg',0,5,'V'],
['BIGBOSS','Big Boss',0,7,'H'],
['PARTY','Party',11,2,'H'],
['NABELBRUCH','Nabelbruch',12,3,'H'],
['FAMILIENURLAUB','Familienurlaub',0,1,'V'],
['HURGHADA','Hurghada',2,2,'V'],
['SYRNYKY','Syrnyky',1,13,'V'],
['AMERICA','America',4,0,'V']];
const WORDS_COLORS=['#f2a65a','#8fd0c4','#e8849f','#b9a6f5','#ffd36b','#93c47d','#f08a72','#7fb4e8','#d9a3e0'];
let realWordsState=null,previewWordsState=null,wordsGame=null,wordsCells=[],wordsItems={};
function readWordsState(value){if(!value||typeof value!=='object'||!Array.isArray(value.found))return null;const keys=WORDS_LIST.map(w=>w[0]);return{found:[...new Set(value.found.filter(word=>keys.includes(word)))],earned:value.earned===true}}
try{realWordsState=readWordsState(JSON.parse(localStorage.getItem('adv26-day24-words')||'null'))}catch(error){}
function persistWords(game){const state={found:[...game.found],earned:game.earned};if(game.progress===realOpened){realWordsState=state;try{localStorage.setItem('adv26-day24-words',JSON.stringify(state))}catch(error){}}else previewWordsState=state}
function wordsLater(game,fn,delay){const epoch=game.epoch,id=setTimeout(()=>{game.timers.delete(id);if(wordsGame===game&&game.epoch===epoch)fn()},delay);game.timers.add(id)}
function clearWords(game){game.timers.forEach(clearTimeout);game.timers.clear();game.animations.forEach(a=>a.cancel());game.animations.clear();game.epoch++;game.pending=null;game.drag=null;game.preview=[];game.hint=null;$('words-effects').innerHTML=''}
function stopWords(){if(!wordsGame)return;persistWords(wordsGame);clearWords(wordsGame);wordsGame=null}
function wordCells(entry){const [word,,row,col,dir]=entry;return Array.from(word,(_,i)=>dir==='H'?row*WORDS_SIZE+col+i:(row+i)*WORDS_SIZE+col)}
// Cells from a to b along one row or column, or null for any other shape.
function wordsLine(a,b){const ar=Math.floor(a/WORDS_SIZE),ac=a%WORDS_SIZE,br=Math.floor(b/WORDS_SIZE),bc=b%WORDS_SIZE;if(ar!==br&&ac!==bc)return null;const len=Math.max(Math.abs(br-ar),Math.abs(bc-ac))+1,dr=Math.sign(br-ar),dc=Math.sign(bc-ac);return Array.from({length:len},(_,i)=>(ar+dr*i)*WORDS_SIZE+ac+dc*i)}
function wordsLetter(i){return WORDS_GRID[Math.floor(i/WORDS_SIZE)][i%WORDS_SIZE]}
function renderWords(){const game=wordsGame;if(!game)return;const done=game.found.size===WORDS_LIST.length,owner=new Map();
WORDS_LIST.forEach((entry,k)=>{if(game.found.has(entry[0]))for(const i of wordCells(entry))owner.set(i,k)});
$('words-progress').textContent=game.found.size+' / '+WORDS_LIST.length;$('words-instruction').hidden=done;$('words-controls').hidden=done;$('words-reward').hidden=!done;$('words-again-actions').hidden=!done;$('words-board').classList.toggle('words-done',done);
const preview=new Set(game.preview);
wordsCells.forEach((cell,i)=>{const k=owner.get(i);cell.classList.toggle('is-found',k!==undefined);if(k!==undefined)cell.style.setProperty('--wc',WORDS_COLORS[k]);else cell.style.removeProperty('--wc');cell.classList.toggle('is-selecting',preview.has(i)||game.pending===i);cell.classList.toggle('words-hinted',game.hint===i);cell.setAttribute('aria-pressed',String(game.pending===i))});
WORDS_LIST.forEach((entry,k)=>{const item=wordsItems[entry[0]];if(!item)return;const found=game.found.has(entry[0]);item.classList.toggle('is-found',found);if(found)item.style.setProperty('--wc',WORDS_COLORS[k]);item.setAttribute('aria-label',entry[1]+(found?', gefunden':', noch gesucht'))})}
function startWords(progress,replay=false){stopWords();const state=progress===realOpened?realWordsState:previewWordsState,all=WORDS_LIST.map(w=>w[0]),found=replay?[]:state?state.found:progress.has(24)?all:[];
wordsGame={progress,found:new Set(found),earned:progress.has(24)||found.length===all.length||Boolean(state?.earned),pending:null,drag:null,preview:[],hint:null,suppressClickUntil:0,reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,timers:new Set(),animations:new Set(),epoch:0};
if(found.length===all.length&&!progress.has(24)){progress.add(24);save(progress)}
$('words-status').textContent=found.length===all.length?'Alle neun Erinnerungen gefunden.':found.length?'Deine gefundenen Wörter sind gespeichert.':'Tippe auf den ersten und den letzten Buchstaben – oder zieh mit dem Finger darüber.';renderWords()}
function finishWords(game){if(wordsGame!==game)return;clearWords(game);game.earned=true;game.progress.add(24);save(game.progress);persistWords(game);grid();renderWords();$('words-status').textContent='Alle neun gefunden! Was für ein Jahr.';
if(!game.reduced){for(let i=0;i<24;i++){const node=document.createElement('i');node.className='words-spark';node.style.left=(5+Math.random()*90)+'%';node.style.top=(5+Math.random()*90)+'%';$('words-effects').appendChild(node);const a=node.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.25},{opacity:0,transform:'translateY(-30px) scale(.2)'}],{duration:950,delay:i*30});game.animations.add(a);a.onfinish=()=>{node.remove();game.animations.delete(a)}}}
const focus=()=>{$('words-reward').focus({preventScroll:true});$('words-reward').scrollIntoView({block:'nearest'})};if(game.reduced)focus();else wordsLater(game,focus,700)}
// Checks a finished selection; words count in either reading direction.
function selectWords(a,b){const game=wordsGame;if(!game||game.found.size===WORDS_LIST.length)return false;game.pending=null;game.preview=[];const line=wordsLine(a,b);
if(!line||line.length<2){$('words-status').textContent='Wörter stehen nur waagerecht oder senkrecht.';renderWords();return false}
const text=line.map(wordsLetter).join(''),entry=WORDS_LIST.find(w=>(w[0]===text||w[0]===[...text].reverse().join('')));
if(!entry){$('words-status').textContent='Das ist leider keins der gesuchten Wörter. Versuch es noch einmal!';renderWords();return false}
if(game.found.has(entry[0])){$('words-status').textContent=entry[1]+' hast du schon gefunden.';renderWords();return false}
game.found.add(entry[0]);game.hint=null;persistWords(game);$('words-status').textContent=entry[1]+'! '+game.found.size+' von '+WORDS_LIST.length+' gefunden.';renderWords();if(game.found.size===WORDS_LIST.length)finishWords(game);return true}
function tapWords(i){const game=wordsGame;if(!game||game.found.size===WORDS_LIST.length||Date.now()<game.suppressClickUntil)return;if(game.pending===null){game.pending=i;$('words-status').textContent='Erster Buchstabe: '+wordsLetter(i)+'. Jetzt den letzten Buchstaben antippen.';renderWords();return}if(game.pending===i){game.pending=null;$('words-status').textContent='Auswahl aufgehoben.';renderWords();return}selectWords(game.pending,i)}
function wordsCellAt(x,y){const node=typeof document.elementFromPoint==='function'?document.elementFromPoint(x,y):null,cell=node&&node.closest?node.closest('.words-cell'):null;return cell?Number(cell.dataset.cell):null}
function hintWords(){const game=wordsGame;if(!game||game.found.size===WORDS_LIST.length)return;const entry=WORDS_LIST.find(w=>!game.found.has(w[0]));game.hint=wordCells(entry)[0];$('words-status').textContent='Ein kleiner Tipp: Am leuchtenden Buchstaben beginnt ein Wort.';renderWords();const hint=game.hint;wordsLater(game,()=>{if(game.hint===hint){game.hint=null;renderWords()}},2600)}
function initWords(){const board=$('words-board'),list=$('words-list');
for(let i=0;i<WORDS_SIZE*WORDS_SIZE;i++){const cell=document.createElement('button');cell.type='button';cell.className='words-cell';cell.dataset.cell=String(i);cell.textContent=wordsLetter(i);cell.setAttribute('aria-label','Zeile '+(Math.floor(i/WORDS_SIZE)+1)+', Spalte '+(i%WORDS_SIZE+1)+': '+wordsLetter(i));
cell.onclick=()=>tapWords(i);
cell.onpointerdown=event=>{const game=wordsGame;if(!game||game.found.size===WORDS_LIST.length||(event.button!==undefined&&event.button!==0))return;game.drag={start:i,end:i,id:event.pointerId}};
board.appendChild(cell);wordsCells.push(cell)}
board.addEventListener('pointermove',event=>{const game=wordsGame,drag=game&&game.drag;if(!drag||drag.id!==event.pointerId)return;const i=wordsCellAt(event.clientX,event.clientY);if(i===null||i===drag.end)return;drag.end=i;if(event.cancelable)event.preventDefault();game.pending=null;game.preview=wordsLine(drag.start,i)||[drag.start];renderWords()});
const endDrag=event=>{const game=wordsGame,drag=game&&game.drag;if(!drag||drag.id!==event.pointerId)return;game.drag=null;if(drag.end!==drag.start){game.suppressClickUntil=Date.now()+400;selectWords(drag.start,drag.end)}else{game.preview=[];renderWords()}};
board.addEventListener('pointerup',endDrag);board.addEventListener('pointercancel',event=>{const game=wordsGame;if(game&&game.drag){game.drag=null;game.preview=[];renderWords()}});
for(const entry of WORDS_LIST){const item=document.createElement('li');item.className='words-item';item.textContent=entry[1];list.appendChild(item);wordsItems[entry[0]]=item}
$('words-tip').onclick=hintWords;
$('words-again').onclick=()=>{if(!wordsGame)return;const progress=wordsGame.progress;startWords(progress,true);persistWords(wordsGame);$('card').scrollTop=0;wordsCells[0].focus({preventScroll:true})};
}
markDayScript(24);
