// Quest 4 production objective adapter. This module never simulates an attack,
// awards gold directly, or declares a boss dead from a scenery interaction.
// Combat, inventory, turn ownership, camera and narration belong to the host.
import {data} from './quest4-data.mjs?v=63.44';
import {cells,gates,features,key,gateReady,canTestBoss} from './quest4-routes.mjs?v=63.44';

export const QUEST=4;
export const HERO_STARTS=Object.freeze([[22,47],[23,47],[22,48],[23,48]].map(Object.freeze));
const enemy=(id,name,variant,x,z,hp,attack,defence,move,extra={})=>Object.freeze({id,name,variant,x,z,hp,attack,defence,move,...extra});
export const ENCOUNTERS=Object.freeze([
 enemy('vestibule-cultist-1','Cultist','Cultist',20,39,2,2,1,3,{range:3}),
 enemy('vestibule-cultist-2','Cultist','Cultist',25,40,2,2,1,3,{range:3}),
 enemy('atrium-fragment-1','Sentinel fragment','SentinelFragment',20,28,4,3,3,2),
 enemy('atrium-fragment-2','Sentinel fragment','SentinelFragment',25,31,4,3,3,2),
 enemy('library-cultist','Cultist','Cultist',8,30,2,2,1,3,{range:3}),
 enemy('annex-cultist','Cultist','Cultist',7,13,2,2,1,3,{range:3}),
 enemy('observatory-fragment','Sentinel fragment','SentinelFragment',22,18,4,3,3,2),
 enemy('armoury-fragment-1','Sentinel fragment','SentinelFragment',35,29,4,3,3,2),
 enemy('armoury-fragment-2','Sentinel fragment','SentinelFragment',44,30,4,3,3,2),
 enemy('sanctum-cultist','Cultist','Cultist',36,17,2,2,1,3,{range:3}),
 enemy('sentinel','Arcane Sentinel','ArcaneSentinel',23,7,11,4,3,2,{boss:true,encounter:'sentinel'}),
 enemy('sentinel-guard-east','Sentinel fragment','SentinelFragment',25,8,4,3,3,2,{encounter:'sentinel'}),
 enemy('sentinel-guard-west','Sentinel fragment','SentinelFragment',21,8,4,3,3,2,{encounter:'sentinel'}),
]);
export const TRAPS=Object.freeze([
 {id:'trap1',kind:'spikes',name:'Pressure plate',x:36,z:39,room:'trapwing',damage:1,state:'hidden'},
 {id:'trap2',kind:'darts',name:'Fallen masonry trap',x:1,z:41,room:'dead_end',damage:1,state:'hidden'}
].map(Object.freeze));
// Values here are initial tuning, not new canonical prices. Host adds items to
// the selected hero's inventory only after checking capacity and existing loot.
export const CACHE_LOOT=Object.freeze({
 gold1:{gold:65,items:['potion']},gold2:{gold:25,items:['potion','potion']},
 gold3:{gold:100,items:['ravenEye']},gold4:{gold:90,items:['potion']},
 gold5:{gold:35,items:[]},gold6:{gold:70,items:['potion']}
});
const itemIds=new Set(['bronze','silver','obsidian','grimoire']),sealIds=new Set(['seal1','seal2','seal3']);
const gatesById=new Map([...gates.values()].map(g=>[g.id,g]));
const featuresById=new Map([...features.values()].map(f=>[f.id,f]));
const near=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.z-b.z)<=1;
const fail=reason=>({ok:false,reason});
const pass=(event,extra={})=>({ok:true,event,...extra});
const arr=s=>[...s].sort();
const readSet=(v,allowed,label)=>{if(!Array.isArray(v)||v.some(x=>!allowed.has(x))||new Set(v).size!==v.length)throw Error('Invalid '+label);return new Set(v)};
export function createVaultQuest({environment,actors,consumeAction,awardCache,canInteract=()=>true,playCue=()=>{},onGateStart=()=>0,now=()=>performance.now()}){
 if(!environment||typeof actors!=='function'||typeof consumeAction!=='function'||typeof awardCache!=='function')throw Error('Live engine bindings required');
 const s={items:new Set(),seals:new Set(),opened:new Set(),claimed:new Set(),discovered:new Set(),escaped:false};
 const motions=new Map(),gateHomes=new Map();
 for(const [id,g] of environment.gatesMesh)gateHomes.set(id,{x:g.position.x,y:g.position.y,z:g.position.z});
 const live=()=>actors();
 const enemies=()=>live().enemies;
 const heroes=()=>live().heroes;
 const bossMembers=()=>enemies().filter(e=>e.encounter==='sentinel');
 const actorRosterValid=()=>ENCOUNTERS.every(e=>enemies().filter(a=>a.id===e.id).length===1);
 const bossDead=()=>actorRosterValid()&&bossMembers().length===3&&bossMembers().every(e=>Number.isFinite(e.hp)&&e.hp<=0);
 const state=()=>({...s,boss:bossDead()});
 const roomOf=a=>cells.get(key(a.x,a.z))?.room;
 const roomClear=a=>!enemies().some(e=>!e.dormant&&e.hp>0&&roomOf(e)===roomOf(a));
 const heroValid=a=>a&&heroes().includes(a)&&a.hp>0&&canInteract(a)&&!s.escaped&&!motions.size;
 const gatePosition=(id,u)=>{const g=environment.gatesMesh.get(id),home=gateHomes.get(id);if(!g||!home)return;
  // Keep the approved secret slab descending into the floor. Ordinary closed gates retract upward.
  g.position.set(home.x,home.y+(gatesById.get(id).gate==='secret'?-3.4:3.35)*u,home.z);g.visible=u<1;
 };
 function reason(g){
  if(g.gate==='secret')return 'Search the adjoining room to find the hidden mechanism.';
  if(g.requiresAllSeals){
   const missing=[...data.bossEntryRequirements.keys,...[data.bossEntryRequirements.grimoire]].filter(id=>!s.items.has(id));
   if(missing.length||s.seals.size!==3)return 'The vault is sealed. '+missing.map(id=>featuresById.get(id)?.name||id).join(', ')+(missing.length&&s.seals.size!==3?' · ':'')+(s.seals.size!==3?(3-s.seals.size)+' Arcane Seal(s) remain.':'');
  }
  if(g.gate==='boss defeated'&&!bossDead())return 'Defeat the Arcane Sentinel and its guards first.';
  if(!gateReady(g,state()))return 'Find the '+g.gate+'.';
  return '';
 }
 function startGate(g){
  const duration=g.gate==='secret'?environment.secretOpeningMs||3200:1800;
  const cue=g.gate==='secret'?'gate_stone':'gate_iron',delay=g.gate==='secret'?Math.max(0,onGateStart(g,duration)||0):0;motions.set(g.id,{start:now()+delay,duration,cue,started:!delay});if(!delay)playCue(cue);
  return pass('gate-opening',{id:g.id,duration});
 }
 function tick(t=now()){
  for(const [id,m] of motions){
   if(t<m.start)continue;if(!m.started){m.started=true;playCue(m.cue);}const u=Math.max(0,Math.min(1,(t-m.start)/m.duration));gatePosition(id,u*u*(3-2*u));
   if(u===1){s.opened.add(id);motions.delete(id);}
  }
 }
 function walkable(x,z){return environment.walkable(x,z,state())}
 function openGate(a,id){
  const g=gatesById.get(id);
  if(!heroValid(a)||!g||!near(a,g))return fail('Choose an available hero beside the gate.');
  if(s.opened.has(id))return fail('Already open.');
  const error=reason(g);if(error)return fail(error);
  return startGate(g);
 }
 function searchable(a){
  if(!heroValid(a)||!roomClear(a))return [];
  return [...gates.values()].filter(g=>g.gate==='secret'&&g.fromRoom===roomOf(a)&&!s.opened.has(g.id)&&!motions.has(g.id));
 }
 function search(a,id){
  const g=searchable(a).find(g=>g.id===id);if(!g)return fail('No available hidden mechanism.');
  if(!consumeAction(a))return fail('No action remaining.');
  s.discovered.add(id);return startGate(g);
 }
 function escapeReason(){
  if(!actorRosterValid())return 'The encounter roster has not loaded.';
  if(!canTestBoss(state()))return 'Recover the Grimoire and destroy all three Arcane Seals.';
  if(!bossDead())return 'Defeat the Arcane Sentinel and its guards.';
  if(enemies().some(e=>e.found&&e.hp>0))return 'Defeat remaining alerted enemies.';
  const exit=featuresById.get('escape'),survivors=heroes().filter(h=>h.hp>0);
  if(!survivors.length)return 'No survivors.';
  if(!survivors.every(h=>roomOf(h)==='exit'&&Math.abs(h.x-exit.x)+Math.abs(h.z-exit.z)<=2))return 'Gather all survivors at the descent.';
  return '';
 }
 function collect(a,id){
  const f=featuresById.get(id);
  if(!heroValid(a)||!f||!near(a,f)||roomOf(a)!==f.room)return fail('Stand beside the discovery.');
  if(f.type==='exit'){
   const error=escapeReason();if(error)return fail(error);s.escaped=true;return pass('escape-ready');
  }
  if(f.type==='boss'||f.type==='trap')return fail('Use the combat or trap system.');
  if(!roomClear(a))return fail('Clear the room before interacting.');
  if(f.type==='merchant')return pass('merchant',{id:'nameless'});
  if(s.claimed.has(id)||s.items.has(id)||s.seals.has(id))return fail('Already collected.');
  if(f.type==='chest'){
   // Host owns chest locks, disarming, capacity and reward application;
   // it must return true only after a successful atomic transaction.
   if(!awardCache(a,id,CACHE_LOOT[id]))return fail('Cache unavailable or inventory full.');
   s.claimed.add(id);return pass('cache',{id});
  }
  if(!consumeAction(a))return fail('No action remaining.');
  if(itemIds.has(id)){s.items.add(id);if(id==='grimoire')playCue('q04_journal');else playCue('chime');}
  else if(sealIds.has(id)){s.seals.add(id);playCue('runeblast');}
  else return fail('Unknown discovery.');
  environment.featureMesh.get(id).visible=false;
  return pass(f.type,{id,name:f.name});
 }
 function snapshot(){
  if(motions.size)throw Error('Wait until gate motion completes');
  return {schema:1,quest:4,items:arr(s.items),seals:arr(s.seals),opened:arr(s.opened),claimed:arr(s.claimed),discovered:arr(s.discovered),escaped:s.escaped};
 }
 function restore(v){
  if(v?.schema!==1||v.quest!==4||typeof v.escaped!=='boolean')throw Error('Invalid vault save');
  const next={items:readSet(v.items,itemIds,'items'),seals:readSet(v.seals,sealIds,'seals'),opened:readSet(v.opened,new Set(gatesById.keys()),'gates'),claimed:readSet(v.claimed,new Set(Object.keys(CACHE_LOOT)),'caches'),discovered:readSet(v.discovered,new Set([...gatesById.values()].filter(g=>g.gate==='secret').map(g=>g.id)),'secrets'),escaped:v.escaped};
  const check={...next,boss:bossDead()};
  for(const id of next.opened){const g=gatesById.get(id);if(g.gate==='secret'?!next.discovered.has(id):!gateReady(g,check))throw Error('Invalid opened gate '+id)}
  if(next.escaped&&(!bossDead()||!canTestBoss(check)))throw Error('Invalid escape');
  Object.assign(s,next);motions.clear();for(const [id] of gatesById)gatePosition(id,s.opened.has(id)?1:0);
  for(const id of [...itemIds,...sealIds])environment.featureMesh.get(id).visible=!s.items.has(id)&&!s.seals.has(id);
 }
 function progress(){return {grimoire:s.items.has('grimoire'),keys:[...itemIds].filter(i=>i!=='grimoire'&&s.items.has(i)).length,seals:s.seals.size,boss:bossDead(),claimed:s.claimed.size,escaped:s.escaped}}
 function visibility(visited,explored,board){
  for(const [id,g] of environment.roomGroups)if(id!=='passages')g.visible=board?visited.has(id):(!['secret_archive','merchant'].includes(id)||[...gates.values()].some(v=>v.toRoom===id&&s.opened.has(v.id)));
  for(const [k,g] of environment.passageGroups)g.visible=board?explored.has(k):true;
  for(const o of environment.roofs)o.visible=!board;
 }
 return {tick,walkable,route:(a,b)=>environment.route(a,b,state()),openGate,searchable,search,collect,escapeReason,snapshot,restore,progress,visibility,stable:()=>!motions.size,canEnterBoss:()=>canTestBoss(state()),canComplete:()=>s.escaped&&actorRosterValid()&&bossDead()&&canTestBoss(state())};
}
export function validatePlacements(environment){
 const seen=new Set();
 for(const p of [...HERO_STARTS.map(([x,z])=>({x,z,id:'hero'})),...ENCOUNTERS]){
  const k=key(p.x,p.z);
  if(!cells.has(k)||environment.blocked.has(k)||seen.has(k))throw Error('Invalid placement: '+p.id+' '+k);
  seen.add(k);
 }
 return true;
}

// Pure completion transaction for the campaign host. Persist the returned object
// atomically with its normal campaign save before clearing the live checkpoint.
// The caller must set cinematicFinished only after the actual escape cinematic.
export function completeVaultCampaign({quest,previous,treasure,owned,cinematicFinished}){
 if(previous?.completedQuest===4&&previous.activeQuest===0)return {ok:true,already:true,state:previous};
 if(previous?.completedQuest!==3||previous.activeQuest!==4||!quest.canComplete()||!cinematicFinished)return fail('Quest 4 has not completed.');
 if(!Number.isSafeInteger(treasure?.gold)||treasure.gold<0||!Array.isArray(treasure.bags)||treasure.bags.length!==4||!Array.isArray(treasure.equip)||treasure.equip.length!==4||!Array.isArray(owned))return fail('Invalid party inventory.');
 const copy=JSON.parse(JSON.stringify(treasure));
 return pass('campaign-complete',{state:{...previous,...copy,
  gold:copy.gold+data.completionGold,guildReward:data.completionGold,
  completedQuest:4,activeQuest:0,testMode:false,
  owned:[...new Set([...owned,'Truthseeker'])],
  campaignDiscoveries:[...new Set([...(previous.campaignDiscoveries||[]),'Grimoire of Thaddeus'])]}});
}
