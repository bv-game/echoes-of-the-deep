import * as T from '../quest4-lab/three/three.module.js';
import * as Utils from '../quest4-lab/three/BufferGeometryUtils.js';
import {buildVaultEnvironment} from './depths-environment.mjs';
import {questRuntime} from './depths-runtime.mjs';
import {key,dirs} from './depths-routes.mjs';
import assert from 'node:assert/strict';
for(const chapter of [5,6,7,8,9,10,11,12]){
 const {data}=await import('./quest-'+chapter+'-data.mjs');
 const m=new T.MeshStandardMaterial(),env=buildVaultEnvironment({T,Utils,scene:new T.Scene(),materials:{stone:m,floor:m},data,loadModels:false});await env.ready;
 const R=questRuntime(data);assert(R.validatePlacements(env));
 const hero={x:data.heroStarts[0][0],z:data.heroStarts[0][1],hp:7},heroes=[hero],enemies=data.encounters.map(e=>({...e,hp:0,found:false}));
 let now=0,caches=0;
 const q=R.createVaultQuest({environment:env,actors:()=>({heroes,enemies}),consumeAction:()=>true,carriedFragments:Object.values(data.anchorFragments||{}),awardCache:()=>{caches++;return true},now:()=>now});
 assert(env.roofs.length>env.passageGroups.size);assert(env.roofs.every(r=>r.parent));
 const found=new Set([data.rooms[0].id]);q.visibility(found,new Set(),true);assert(env.roofs.every(r=>!r.visible&&r.parent));assert(env.roomGroups.get(data.rooms[0].id).children.some(r=>r.isMesh&&r.visible&&!env.roofs.includes(r)));q.visibility(found,new Set(),false);assert(env.roofs.every(r=>r.visible&&r.parent));
 function reachable(){const st=key(hero.x,hero.z),s=new Set([st]),queue=[st];for(const k of queue){const [x,z]=k.split(',').map(Number);for(const [dx,dz] of dirs){const a=x+dx,b=z+dz,n=key(a,b);if(!s.has(n)&&q.walkable(a,b)){s.add(n);queue.push(n);}}}return s}
 function stand(f,room){const reach=reachable();for(const [dx,dz] of [[0,0],...dirs]){const x=f.x+dx,z=f.z+dz,k=key(x,z);if(reach.has(k)&&(!room||env.cells.get(k)?.room===room)){hero.x=x;hero.z=z;return true}}return false}
 assert(!q.canEnterBoss());assert(!q.canComplete());
 if(chapter===12){
   const missing=R.createVaultQuest({environment:env,actors:()=>({heroes,enemies}),consumeAction:()=>true,awardCache:()=>true,carriedFragments:[]});
   const first=[...env.features.values()].find(f=>f.type==='seal');
   const start=[hero.x,hero.z];hero.x=first.x;hero.z=first.z;
   assert.match(missing.collect(hero,first.id).reason,/fragment/i);
   assert.throws(()=>missing.restore({...missing.snapshot(),seals:[first.id]}),/fragment/i);
   [hero.x,hero.z]=start;
 }
 const bossGate=[...env.gates.values()].find(g=>g.gate==='boss');assert(!q.walkable(bossGate.x,bossGate.z));
 for(let i=0;i<60;i++){
   let moved=false;
   for(const g of env.gates.values()){if(q.snapshot().opened.includes(g.id))continue;
     if(g.gate==='secret'){const reach=reachable(),p=[...reach].find(k=>env.cells.get(k)?.room===g.fromRoom);
       if(!p)continue;[hero.x,hero.z]=p.split(',').map(Number);const r=q.search(hero,g.id);if(!r.ok)continue;
     }else{if(!stand(g))continue;const r=q.openGate(hero,g.id);if(!r.ok)continue;}
     assert(!q.walkable(g.x,g.z));now+=5000;q.tick(now);assert(q.walkable(g.x,g.z));moved=true;
   }
   for(const f of env.features.values()){if(!['key','book','seal','chest'].includes(f.type))continue;const s=q.snapshot();if([...s.items,...s.seals,...s.claimed].includes(f.id)||!stand(f,f.room))continue;
     const r=q.collect(hero,f.id);assert(r.ok,f.id+': '+r.reason);assert(!q.collect(hero,f.id).ok);moved=true;
   }
   if(!moved)break;
 }
 assert(q.progress().objectives.every(o=>o.done),JSON.stringify(q.progress()));assert.equal(caches,Object.keys(data.cacheLoot).length);
 const exit=[...env.features.values()].find(f=>f.id==='escape');assert(stand(exit,'exit'));assert(q.collect(hero,'escape').ok);assert(q.canComplete());
 const prior={completedQuest:chapter-1,activeQuest:chapter},treasure={gold:100,bags:[[],[],[],[]],equip:[{},{},{},{}]};
 const result=R.completeVaultCampaign({quest:q,previous:prior,treasure,owned:[],cinematicFinished:true});assert(result.ok);assert.equal(result.state.gold,100+data.completionGold);
 if(chapter===9)assert(result.state.crownFragments.includes('shardOfEternity'));
 if(chapter===12){assert(result.state.campaignComplete);assert.equal(result.state.epilogueSeen,false);}
 assert(R.completeVaultCampaign({quest:q,previous:result.state,treasure,owned:[],cinematicFinished:true}).already);
 const snap=q.snapshot();q.restore(snap);assert.deepEqual(q.snapshot(),snap);
 console.log('PASS all reachable gates, objectives, caches, exit, reward once and restore',chapter,env.cells.size,caches);
}
