// Presentation only: games still own their rules, timers, progress and result visibility.
const GIFT_UI={
1:{result:'pirate-result',repeat:'pirate-again',live:['pirate-status']},
2:{result:'memory-reward',repeat:'memory-again',live:['memory-status'],title:'Finde die vier Paare.',complete:()=>$('wh').classList.contains('on')},
3:{result:'bear-reward',repeat:'bear-replay',live:['bear-status'],complete:()=>$('bear-scene').classList.contains('bear-done')},
4:{result:'elixir-result',repeat:'elixir-again',live:['elixir-status'],used:['elixir-ingredients']},
5:{result:'lotus-voucher',repeat:'lotus-again',live:['lotus-status'],used:['lotus-ingredients'],complete:()=>Boolean(lotusGame&&lotusGame.step===3&&!lotusGame.busy)},
6:{result:'massage-reward',live:['massage-caption'],complete:()=>true},
7:{result:'movie-invitation',repeat:'movie-again',live:['movie-status']},
8:{result:'tree-reward',repeat:'tree-again',live:['tree-status','tree-help'],title:'Finde die drei Sterne.',complete:()=>$('tree-scene').classList.contains('tree-complete')},
9:{result:'energy-reward',repeat:'energy-again',live:['energy-prompt','energy-help','energy-status']},
10:{result:'match-reward',repeat:'match-again',feedback:['match-status']},
11:{result:'mirror-reward',repeat:'mirror-again',live:['mirror-status','mirror-live'],complete:()=>$('mirror-scene').classList.contains('mirror-clear')},
12:{result:'cookie-message',repeat:'cookie-again',live:['cookie-status'],complete:()=>$('cookie-stage').classList.contains('cookie-broken')},
13:{result:'dress13-reward',repeat:'dress13-again',feedback:['dress13-feedback'],extras:['dress13-brief-row']},
14:{result:'snack-reward',repeat:'snack-again'},15:{result:'tail-reward',repeat:'tail-again'},
16:{result:'tidy-reward',repeat:'tidy-again',extras:['tidy-list-row']},
17:{result:'syrniki-reward',repeat:'syrniki-again',feedback:['syrniki-status']},
18:{result:'rocket-reward',repeat:'rocket-again',feedback:['rocket-status']},
19:{result:'treasure-reward',repeat:'treasure-again',feedback:['treasure-status'],title:'Ahoi, Käpt’n Andre!'},
20:{result:'wash-reward',repeat:'wash-again',feedback:['wash-status']},
21:{result:'taste-reward',repeat:'taste-again',feedback:['taste-message']},
22:{result:'mouse22-reward',repeat:'mouse22-again'},23:{result:'cocoa-reward',repeat:'cocoa-again'},
24:{result:'words-reward',repeat:'words-again',feedback:['words-status'],extras:['words-list']}
};
const giftLayouts=new Set();
function giftClass(node,name,on=true){if(node&&node.classList.contains(name)!==on)node.classList.toggle(name,on)}
function prepareGiftLayout(day){if(giftLayouts.has(day))return;const ui=GIFT_UI[day],panel=$(DAYS[day].panel);if(!panel||!ui)return;giftLayouts.add(day);
// Keep task, goal, scene, controls and reward in one predictable reading order.
for(const child of Array.from(panel.children)){
 if(child.classList.contains('gift-instructions')||child.classList.contains('gift-instruction'))giftClass(child,'gift-intro-row');
 if(child.classList.contains('gift-progress')||/progress-row/.test(child.className))giftClass(child,'gift-goal-row');
 if(child.classList.contains('gift-actions'))giftClass(child,'gift-play-controls');
}
for(const id of ui.live||[])giftClass($(id),'gift-live-only');
for(const id of ui.feedback||[])giftClass($(id),'gift-game-feedback');
for(const id of ui.used||[])giftClass($(id),'gift-used-controls');
for(const id of ui.extras||[])giftClass($(id),'gift-goal-row');
const result=$(ui.result);giftClass(result,'gift-end-card');if(result)result.setAttribute('tabindex','-1');
if(ui.repeat){const button=$(ui.repeat);if(button){button.textContent='Nochmal spielen';const slot=document.createElement('div');slot.id='gift-replay-'+day;slot.className='gift-actions gift-replay-slot';slot.appendChild(button);panel.appendChild(slot)}}
}
function syncGiftLayout(day){const ui=GIFT_UI[day],d=DAYS[day];if(!ui||!d)return;prepareGiftLayout(day);const panel=$(d.panel),result=$(ui.result);const done=ui.complete?ui.complete():Boolean(result&&!result.hidden);
// A few older games revealed only a message inside their scene. They share a result below now.
if(ui.complete&&result&&result.hidden===done)result.hidden=!done;
const wasDone=panel.classList.contains('gift-is-complete');giftClass(panel,'gift-is-complete',done);
if(done&&!wasDone&&$('card').classList.contains('on')&&result){result.focus({preventScroll:true});result.scrollIntoView({block:'nearest'})}
const replay=$('gift-replay-'+day);if(replay)giftClass(replay,'gift-layout-hidden',!done);
if(day===2&&$('memory-again').hidden===done)$('memory-again').hidden=!done;
if(ui.title&&!done&&$('ch').textContent!==ui.title)$('ch').textContent=ui.title;
for(const child of Array.from(panel.children))if(child.classList.contains('gift-play-controls'))giftClass(child,'gift-empty-controls',child.children.length===0||Array.from(child.children).every(c=>c.hidden));
for(const id of ui.feedback||[]){const node=$(id);if(!node)continue;const redundant=/^(Tippe auf ein Kreuz|Fange fünf|Tippe auf den ersten und den letzten|Deine gefundenen|Alle neun|Alle drei|Fünf Treffer)/.test(node.textContent);giftClass(node,'gift-redundant-feedback',redundant)}
}
function initGiftLayout(){
for(const key of Object.keys(DAYS))prepareGiftLayout(Number(key));
// Pull nested progress/control rows out of scenes without changing scene-relative coordinates.
for(const [id,panelId,cls] of [['energy-progress-row','energy','gift-goal-row'],['match-goals-row','match','gift-goal-row'],['rocket-charge','rocket','gift-goal-row']]){const node=$(id);if(node){giftClass(node,cls);$(panelId).appendChild(node)}}
const start=$('energy-start'),controls=document.createElement('div');controls.id='energy-main-controls';controls.className='gift-actions gift-play-controls gift-main-controls';controls.appendChild(start);$('energy').appendChild(controls);
$('memory-again').onclick=()=>{if(!memoryGame)return;const p=memoryGame.progress;$('wh').classList.remove('on');startMemory(p);syncGiftLayout(2);$('card').scrollTop=0;memoryGame.buttons[0]?.focus({preventScroll:true})};
if(typeof MutationObserver==='function'){const observer=new MutationObserver(()=>{const day=Number($('card').dataset.day);if(day)syncGiftLayout(day)});observer.observe($('card'),{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','aria-hidden']})}
}
