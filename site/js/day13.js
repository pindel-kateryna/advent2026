// Day 13 paper doll: independently selected upper/lower garments on one aligned canvas.
const LOCKER_TITLE='Drei Looks für Andre';
const DRESS13_BASE='assets/day-13/andre-base-drawn.webp';
const DRESS13_IMAGES=['assets/day-13/andre-sport-drawn.webp','assets/day-13/andre-casual-drawn.webp','assets/day-13/andre-cozy-drawn.webp'];
const DRESS13_NAMES={top:['Grauer Hoodie','Streifenhemd','Weißer Hoodie'],bottom:['Sportshorts','Jeansshorts','Blaue Jeans']};
const DRESS13_MISSIONS=[
 {title:'Ab ins Gym!',hint:'Fürs Training: der graue Hoodie und die schwarzen Sportshorts.'},
 {title:'Ein Date mit Katya',hint:'Für unser Date: das kurzärmelige Streifenhemd und die schwarzen Jeansshorts.'},
 {title:'Ein gemütlicher Sonntag',hint:'Der weiße Hoodie und die blauen Jeans passen zum gemütlichen Sonntag.'}
];
let realLockerState=null,previewLockerState=null,lockerGame=null;
function readLockerState(value){
 if(!value||typeof value!=='object')return null;
 if(value.version!==3)return value.done===true||value.round===3||value.earned===true?{round:3,top:1,bottom:1,ready:false,earned:true}:null;
 if(!Number.isInteger(value.round)||value.round<0||value.round>3)return null;
 const valid=i=>Number.isInteger(i)&&i>=0&&i<3;
 const top=valid(value.top)?value.top:null,bottom=valid(value.bottom)?value.bottom:null;
 return{round:value.round,top,bottom,ready:value.ready===true&&value.round<3&&top===value.round&&bottom===value.round,earned:value.earned===true||value.round===3};
}
try{realLockerState=readLockerState(JSON.parse(localStorage.getItem('adv26-day13')||'null'))}catch(error){}
function persistLocker(g){const state={version:3,round:g.round,top:g.top,bottom:g.bottom,ready:g.ready,earned:g.earned};if(g.progress===realOpened){realLockerState=state;try{localStorage.setItem('adv26-day13',JSON.stringify(state))}catch(error){}}else previewLockerState=state}
function clearDress13(g){g.timers.forEach(clearTimeout);g.timers.clear();g.animations.forEach(a=>a.cancel());g.animations.clear();$('dress13-effects').innerHTML='';g.advanceTimer=null;g.epoch=(g.epoch||0)+1}
function stopLocker(){if(!lockerGame)return;persistLocker(lockerGame);clearDress13(lockerGame);lockerGame=null}
function dress13Later(g,fn,delay){const epoch=g.epoch,id=setTimeout(()=>{g.timers.delete(id);if(lockerGame===g&&g.epoch===epoch)fn()},delay);g.timers.add(id);return id}
function dress13Message(text){$('dress13-status').textContent=text;$('dress13-feedback').textContent=text}
function renderLocker(){const g=lockerGame;if(!g)return;const done=g.round===3,mission=DRESS13_MISSIONS[Math.min(g.round,2)];
 $('dress13-progress').textContent=done?'3 / 3':`Look ${g.round+1} / 3`;
 $('dress13-mission').textContent=done?'Dein Style steht dir.':mission.title;
 $('dress13-top').setAttribute('href',g.top===null?DRESS13_BASE:DRESS13_IMAGES[g.top]);$('dress13-bottom').setAttribute('href',g.bottom===null?DRESS13_BASE:DRESS13_IMAGES[g.bottom]);
 $('dress13-head').setAttribute('href',DRESS13_BASE);
 $('dress13-person').setAttribute('aria-label',`Andre: ${g.top===null?'ohne Oberteil':DRESS13_NAMES.top[g.top]}, ${g.bottom===null?'schwarze Sportshorts':DRESS13_NAMES.bottom[g.bottom]} und weiße Sneaker.`);
 $('dress13-scene').classList.toggle('dress13-done',done);$('dress13-options').hidden=done;
 $('dress13-reward').hidden=!done;$('dress13-again').hidden=!done;$('dress13-package').hidden=!done;
 $('dress13-repeat-actions').hidden=!done;
 for(const part of ['top','bottom'])for(let i=0;i<3;i++){const button=$(`dress13-${part}-${i}`);button.setAttribute('aria-pressed',String(g[part]===i));button.classList.toggle('dress13-selected',g[part]===i);button.disabled=done||g.ready||g.busy}
}
function startLocker(progress,replay=false){stopLocker();const saved=progress===realOpened?realLockerState:previewLockerState;
 const state=replay?null:saved|| (progress.has(13)?{round:3,top:1,bottom:1,ready:false,earned:true}:null),round=state?.round||0;
 lockerGame={progress,round,top:state?.top??null,bottom:state?.bottom??null,ready:state?.ready===true,done:round===3,earned:progress.has(13)||Boolean(state?.earned),busy:false,tries:0,reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,timers:new Set(),animations:new Set(),advanceTimer:null,epoch:0};
 if(round===3&&!progress.has(13)){progress.add(13);save(progress)}$('dress13-package').innerHTML=art(12);dress13Message(round===3?'Drei Looks, dreimal gut angezogen.':lockerGame.ready?'Passt perfekt! Weiter zum nächsten Look.':'Wähle ein Oberteil und eine Hose.');renderLocker();if(lockerGame.ready)queueDress13Advance(lockerGame);
}
function chooseDress13(part,index){const g=lockerGame;if(!g||g.done||g.ready||g.busy||!['top','bottom'].includes(part)||!Number.isInteger(index)||index<0||index>2)return;g[part]=index;persistLocker(g);dress13Message(`${DRESS13_NAMES[part][index]} ausgewählt.`);renderLocker();if(g.top!==null&&g.bottom!==null)submitLocker()}
function reactDress13(g,success){if(g.reduced)return;const node=$('dress13-person');const animation=node.animate(success?[{transform:'translateY(0)'},{transform:'translateY(-5px)',offset:.45},{transform:'translateY(0)'}]:[{transform:'rotate(0)'},{transform:'rotate(-2deg)',offset:.4},{transform:'rotate(0)'}],{duration:success?480:420,easing:'ease-in-out'});g.animations.add(animation);animation.onfinish=()=>g.animations.delete(animation)}
function submitLocker(){const g=lockerGame;if(!g||g.done||g.ready||g.busy||g.top===null||g.bottom===null)return;
 if(g.top!==g.round||g.bottom!==g.round){g.tries++;dress13Message(g.tries>=2?DRESS13_MISSIONS[g.round].hint:'Ein mutiger Mix! Passt das schon zu dieser Mission?');reactDress13(g,false);renderLocker();return}
 g.ready=true;g.busy=false;g.tries=0;reactDress13(g,true);
 if(g.round===2){g.round=3;g.done=true;g.earned=true;g.ready=false;g.progress.add(13);save(g.progress);grid();dress13Message('Drei Looks, dreimal gut angezogen.');if(!g.reduced)for(let i=0;i<10;i++){const spark=document.createElement('i');spark.className='dress13-spark';spark.style.left=(20+Math.random()*60)+'%';spark.style.top=(25+Math.random()*45)+'%';$('dress13-effects').appendChild(spark);const a=spark.animate([{opacity:0,transform:'scale(.4)'},{opacity:1,offset:.25},{opacity:0,transform:'translateY(-30px) scale(.3)'}],{duration:850,delay:i*30});g.animations.add(a);a.onfinish=()=>{spark.remove();g.animations.delete(a)}}}
 else dress13Message('Passt perfekt! Dieser Look ist bereit.');persistLocker(g);renderLocker();
 if(g.done){const focus=()=>{$('dress13-reward').focus({preventScroll:true});$('dress13-reward').scrollIntoView({block:'nearest'})};if(g.reduced)focus();else dress13Later(g,focus,650)}else queueDress13Advance(g);
}
function queueDress13Advance(g){if(lockerGame!==g||!g.ready||g.done||g.advanceTimer||document.hidden)return;g.advanceTimer=dress13Later(g,()=>{g.advanceTimer=null;if(document.hidden)return;if(!$('card').classList.contains('on')){queueDress13Advance(g);return}nextDress13()},g.reduced?900:1150)}
function nextDress13(){const g=lockerGame;if(!g||!g.ready||g.done)return;clearDress13(g);g.round++;g.top=null;g.bottom=null;g.ready=false;g.tries=0;persistLocker(g);dress13Message('Wähle ein Oberteil und eine Hose.');renderLocker();$('dress13-mission').focus({preventScroll:true})}
function initLocker(){for(const part of ['top','bottom'])for(let i=0;i<3;i++)$(`dress13-${part}-${i}`).onclick=()=>chooseDress13(part,i);
 $('dress13-again').onclick=()=>{const g=lockerGame;if(!g)return;const p=g.progress;startLocker(p,true);persistLocker(lockerGame);$('card').scrollTop=0;$('dress13-mission').focus({preventScroll:true})};
 document.addEventListener('visibilitychange',()=>{const g=lockerGame;if(!g)return;if(document.hidden){clearDress13(g);g.busy=false;renderLocker()}else if(g.ready)queueDress13Advance(g)})
}
markDayScript(13);
