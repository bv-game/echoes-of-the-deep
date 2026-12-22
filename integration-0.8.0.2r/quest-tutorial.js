(()=>{'use strict';
const topics={
 movement:{title:'Movement dice',body:'Roll the movement dice to see how many squares this hero can travel. Use the arrows to turn and move.',anchor:'roll',tone:'explore',preferred:'above'},
 board:{title:'Board view',body:'Tap a reachable square to travel there. Only explored areas are visible. Tap First person to return to your hero.',anchor:'board',tone:'explore',preferred:'above'},
 enemy:{title:'An enemy approaches',body:'Move within attack range, then tap Attack and confirm your target. Combat dice determine hits and blocks. Each hero has one action.',anchor:'interact',tone:'danger',preferred:'left'},
 search:{title:'Search the room',body:'Once a room is clear, use Search room to look for hidden traps, passages or clues. Searching uses your primary action.',anchor:'search',tone:'explore',preferred:'above'},
 trap:{title:'Trap discovered',body:'Avoid the marked floor tile. Move the Dwarf or Wizard beside it and choose Disarm trap. Magical disarming can fail.',anchor:'search',tone:'danger',preferred:'above'},
 chest:{title:'A chest awaits',body:'Stand beside the chest after clearing the room. Search for traps first, then use Open chest and collect the rewards.',anchor:'interact',tone:'explore',preferred:'left'},
 door:{title:'A locked door',body:'Inspect a locked door to learn which key is needed. Find the key and return to unlock the passage.',anchor:'interact',tone:'explore',preferred:'left'},
 key:{title:'Quest item acquired',body:'Quest keys are shared by the party. Return to the matching locked door and select Unlock when you are beside it.',anchor:'interact',tone:'explore',preferred:'left'},
 journal:{title:'Read the journal',body:'Read every page for clues to the quest. You can revisit discovered notes and check objectives using the journal button.',anchor:'interact',tone:'explore',preferred:'left'},
 loot:{title:'Your equipment',body:'Open Inventory to equip compatible gear or use a potion. Items are carried by the hero who collects them; gold is shared.',anchor:'inventoryLab',tone:'explore',preferred:'below'},
 magic:{title:'Wizard’s spellbook',body:'Use Spells to select a known spell. Runeblast is unlimited; Frostbind and Lifeweave have limited uses per quest. Choose a target in range.',anchor:'abilityLab',tone:'magic',preferred:'above'},
 end:{title:'End your turn',body:'When you have finished moving and acting, tap End turn. After all living heroes act, the Dungeon Master takes a turn.',anchor:'endTurn',tone:'explore',preferred:'below'},
 hero:{title:'Choose the next hero',body:'Tap a living hero who has not acted this round. Each hero rolls their own movement dice and has their own action.',anchor:'portraits',tone:'explore',preferred:'below'},
 escape:{title:'Escape the keep',body:'Complete the objectives, defeat the discovered enemies and gather every surviving hero at the escape route before leaving.',anchor:'interact',tone:'explore',preferred:'left'}
};
const key='echoes-q01-field-guide-v1';let seen=new Set(),enabled=true;
try{const stored=JSON.parse(localStorage.getItem(key)||'null');if(stored){enabled=stored.enabled!==false;seen=new Set(Array.isArray(stored.seen)?stored.seen:[])}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({enabled,seen:[...seen]}))}catch{}}
const by=id=>document.getElementById(id);
const panel=document.createElement('aside');
panel.id='questTip';panel.hidden=true;panel.setAttribute('role','region');panel.setAttribute('aria-labelledby','questTipTitle');
panel.innerHTML='<i class="qt-corner" aria-hidden="true"></i><i class="qt-corner" aria-hidden="true"></i><i class="qt-corner" aria-hidden="true"></i><i class="qt-corner" aria-hidden="true"></i><i class="qt-needle" aria-hidden="true"></i><header class="qt-head"><span class="qt-emblem" aria-hidden="true"></span><h2 id="questTipTitle"></h2></header><p id="questTipBody"></p><div class="qt-actions"><button class="qt-close" type="button" aria-label="Close tutorial tip">Close</button></div>';
document.body.append(panel);
let current=null,lastScan=-Infinity,readySince=null,availableAfter=0,events=new Set();
function hide(){if(current){current=null;panel.hidden=true;availableAfter=performance.now()+850;}}
function dismiss(){hide();}
panel.querySelector('button').addEventListener('click',e=>{e.stopPropagation();dismiss()});
panel.addEventListener('pointerdown',e=>e.stopPropagation());
// Non-modal: a gameplay action dismisses the shown tip, not the action.
document.addEventListener('pointerdown',e=>{if(current&&!panel.contains(e.target))dismiss()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current){dismiss();e.stopPropagation();e.preventDefault()}},true);
function anchorFor(t){
 if(t.anchor==='abilityLab')return by('abilityLab')||by('ability')||[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='✦ Spells');
 return by(t.anchor);
}
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function place(){
 if(!current||panel.hidden)return;
 const t=topics[current],viewport=window.visualViewport, vw=viewport?.width||innerWidth,vh=viewport?.height||innerHeight;
 const x0=viewport?.offsetLeft||0,y0=viewport?.offsetTop||0,pad=12,gap=12;
 const a=anchorFor(t),aRect=a?.getBoundingClientRect(),p=panel.getBoundingClientRect(),w=p.width,h=p.height;
 const l=x0+pad,r=x0+vw-pad,top=y0+pad,bottom=y0+vh-pad;
 const valid=aRect&&aRect.width>0&&aRect.height>0&&aRect.right>l&&aRect.left<r&&aRect.bottom>top&&aRect.top<bottom;
 let x,y,side='free',pointer=0;
 if(valid){
  const c=aRect.left+aRect.width/2,cy=aRect.top+aRect.height/2;
  const align=c<x0+vw*.42?'start':'end';
  const ax=clamp(align==='start'?aRect.left:aRect.right-w,l,r-w);
  const above={side:'above',x:ax,y:aRect.top-h-gap,ok:aRect.top-h-gap>=top};
  const below={side:'below',x:ax,y:aRect.bottom+gap,ok:aRect.bottom+gap+h<=bottom};
  const left={side:'left',x:aRect.left-w-gap,y:clamp(cy-h/2,top,bottom-h),ok:aRect.left-w-gap>=l};
  const right={side:'right',x:aRect.right+gap,y:clamp(cy-h/2,top,bottom-h),ok:aRect.right+gap+w<=r};
  const opts=t.preferred==='below'?[below,above,left,right]:t.preferred==='left'?[left,above,below,right]:[above,below,left,right];
  const best=opts.find(o=>o.ok);
  if(best){({side,x,y}=best);pointer=(side==='above'||side==='below')?clamp(c-x-5,12,w-25):clamp(cy-y-5,12,h-25);}
 }
 if(side==='free'){x=clamp(x0+(vw-w)/2,l,r-w);y=clamp(y0+(vh-h)/2,top,bottom-h);}
 panel.style.left=x+'px';panel.style.top=y+'px';panel.dataset.side=side;panel.style.setProperty('--qt-pointer',pointer+'px');
}
function show(id){
 const t=topics[id];if(!t)return false;
 current=id;panel.dataset.tone=t.tone;by('questTipTitle').textContent=t.title;by('questTipBody').textContent=t.body;
 panel.hidden=false;place();return true;
}
function event(id){if(topics[id]&&!seen.has(id))events.add(id)}
function update(state,now=performance.now()){
 if(!enabled||!state.ready||state.blocked){readySince=null;hide();return}
 if(now-lastScan<180)return;lastScan=now;
 if(readySince===null)readySince=now;
 if(now-readySince<400||now<availableAfter)return;
 if(current)return;
 const candidates=[];
 if(state.hero)candidates.push('hero');
 else {
  if(state.enemy)candidates.push('enemy');
  if(state.trap)candidates.push('trap');
  if(state.escape)candidates.push('escape');
  if(state.chest)candidates.push('chest');
  if(state.door)candidates.push('door');
  if(state.journal)candidates.push('journal');
  for(const e of events)candidates.push(e);
  if(state.movement)candidates.push('movement');
  if(state.board)candidates.push('board');
  if(state.magic)candidates.push('magic');
  if(state.search)candidates.push('search');
  if(state.end)candidates.push('end');
 }
 const id=candidates.find(id=>!seen.has(id));
 if(id&&show(id)){seen.add(id);events.delete(id);save();}
}
window.addEventListener('resize',place,{passive:true});window.visualViewport?.addEventListener('resize',place,{passive:true});
const settings=by('settingsSlot');
if(settings){
 const row=document.createElement('div');row.id='tutorialSettings';row.innerHTML='<label><input type="checkbox" id="tutorialToggle"> Tutorial tips</label><button type="button" id="tutorialReplay">Replay tips</button>';
 settings.append(row);by('tutorialToggle').checked=enabled;
 by('tutorialToggle').onchange=()=>{enabled=by('tutorialToggle').checked;if(!enabled)hide();save()};
 by('tutorialReplay').onclick=()=>{enabled=true;seen.clear();events.clear();by('tutorialToggle').checked=true;save();hide();by('labModal').hidden=true;};
}
window.echoesTutorial={update,event,suspend:()=>update({ready:false,blocked:true})};
// The separate preview page uses the same CSS and topic content; never enabled in normal game.
if(document.body.dataset.tutorialPreview==='true')window.echoesTutorial.preview=show;
})();
