import assert from 'node:assert/strict';
import {data} from './quest4-data.mjs';import {cells,gates,features,key,dirs,newState,gateReady,route,canTestBoss,canEscape,solidTiles,furnishings} from './quest4-routes.mjs';
assert.equal(cells.size,889);assert.equal(data.rooms.length,15);assert.equal(data.connections.length,18);
let s=newState();const start=data.start,byId=id=>[...features.values()].find(f=>f.id===id),reach=(f)=>dirs.some(([dx,dz])=>route(start,[f.x+dx,f.z+dz],s,solidTiles)!==null);const openReady=()=>{for(const g of gates.values())if(gateReady(g,s))s.opened.add(g.id)};
assert(reach(byId('bronze')));assert(!reach(byId('grimoire')));assert(!reach(byId('seal3')));assert(!reach(byId('boss')));assert(!reach(byId('escape')));
s.items.add('bronze');openReady();assert(reach(byId('grimoire')));s.items.add('grimoire');assert(reach(byId('silver')));assert(reach(byId('seal1')));assert(reach(byId('seal2')));
s.items.add('silver');openReady();assert(reach(byId('seal3')));assert(reach(byId('obsidian')));assert(!reach(byId('boss')));s.items.add('obsidian');openReady();assert(!reach(byId('boss')));assert(!canTestBoss(s));
const vault=[...gates.values()].find(g=>g.requiresAllSeals);
for(const id of ['seal1','seal2']){s.seals.add(id);openReady();assert(!gateReady(vault,s));assert(!reach(byId('boss')));assert(!canTestBoss(s));assert(![...cells].some(([k,c])=>c.room==='boss'&&route(start,k.split(',').map(Number),s,solidTiles)!==null));}
s.seals.add('seal3');assert(canTestBoss(s));assert(gateReady(vault,s));assert(!reach(byId('boss')));openReady();assert(reach(byId('boss')));assert(!reach(byId('escape')));s.boss=true;openReady();assert(canEscape(s));assert(reach(byId('escape')));
for(const g of gates.values())if(g.gate==='secret')s.opened.add(g.id);for(const f of features.values())assert(reach(f),'Unreachable '+f.id);
for(const r of data.rooms)assert(r.tiles.some(t=>route(start,t,s,solidTiles)!==null),'Room inaccessible '+r.id);
console.log('PASS: 889 cells, 15 rooms, 18 connections; bronze lock cannot be bypassed, both silver paths locked, obsidian/grimoire gate, all seals, boss and escape checks; all 18 feature positions and 15 rooms accessible after unlocks.');
// Every traversable square stays reachable after all locks are cleared.
let free=0;for(const [k,c] of cells)if(!solidTiles.has(k)){assert(route(start,k.split(',').map(Number),s,solidTiles)!==null,'Unreachable clear tile '+k);free++}
// No physical adjacency may leak across rooms, unrelated corridors, or shortcut dog-legs.
for(const [i,c] of data.connections.entries()){
 for(const [j,t] of c.tiles.entries()){
  const k=key(...t);for(const [dx,dz] of dirs){
   const n=key(t[0]+dx,t[1]+dz),cell=cells.get(n);if(!cell)continue;
   const expected=cell.link===i&&[c.tiles[j-1],c.tiles[j+1]].some(p=>p&&key(...p)===n)||j===0&&cell.room===c.fromRoom||j===c.tiles.length-1&&cell.room===c.toRoom;
   assert(expected,'Unintended passage adjacency '+i+' '+k+' '+n);
  }
 }
 const g=[...gates.values()].find(g=>g.id==='gate'+i);
 if(g){const adjacent=dirs.filter(([dx,dz])=>cells.has(key(g.x+dx,g.z+dz)));assert.equal(adjacent.length,2);assert.equal(adjacent[0][0]+adjacent[1][0],0);assert.equal(adjacent[0][1]+adjacent[1][1],0);}
}
for(const [k,c] of cells)if(c.room){const [x,z]=k.split(',').map(Number);for(const [dx,dz] of dirs){const other=cells.get(key(x+dx,z+dz));assert(!other?.room||other.room===c.room,'Room boundary leak '+k)}}
// Verify an actual monotonic progression: collect accessible items and open only reachable gates.
const sim=newState();let changed=true;let iteration=0;
while(changed&&iteration++<30){changed=false;
 for(const g of gates.values())if(!sim.opened.has(g.id)&&(g.gate==='secret'||gateReady(g,sim))&&dirs.some(([dx,dz])=>route(start,[g.x+dx,g.z+dz],sim,solidTiles)!==null)){sim.opened.add(g.id);changed=true}
 for(const f of features.values())if(!sim.claimed.has(f.id)&&dirs.some(([dx,dz])=>route(start,[f.x+dx,f.z+dz],sim,solidTiles)!==null)){
  if(f.type==='boss'&&!canTestBoss(sim)||f.type==='exit'&&!canEscape(sim))continue;
  if(f.type==='key'||f.type==='book')sim.items.add(f.id);if(f.type==='seal')sim.seals.add(f.id);if(f.type==='boss')sim.boss=true;if(f.type==='exit')sim.escaped=true;sim.claimed.add(f.id);changed=true;
 }
}
assert(sim.escaped);assert.equal(sim.claimed.size,features.size);assert.equal(sim.opened.size,gates.size);
console.log('PASS:',free,'free tiles reached; no adjacency leaks or bent gates; all objectives and secrets reachable through actual legal unlock order.');
// The hearth anchors face into genuine walls, and the widened arch joins a straight approach.
for(const [room,x,z,type,rot] of furnishings){
 assert.equal(cells.get(key(x,z))?.room,room);
 assert(!features.has(key(x,z)),'Furnishing on feature');
 if(type==='corner-fireplace'){assert.equal(rot,-Math.PI/2);assert(!cells.has(key(x+1,z)));assert(!cells.has(key(x,z-1)));}
 if(type==='castle-fireplace'){assert(!cells.has(key(x+1,z)));for(const dz of [-1,1])assert(!cells.has(key(x+1,z+dz)));}
}
for(const p of data.architecturalPortals){
 const [x,z]=p.passage,[dx,dz]=p.direction,[sx,sz]=[-dz,dx];
 assert.equal(cells.get(key(x,z)).height,p.height);
 assert.equal(cells.get(key(x+dx,z+dz)).room,p.room);
 assert.equal(cells.get(key(x-dx,z-dz)).link,cells.get(key(x,z)).link);
 for(const sign of [-1,1]){
  assert(!cells.has(key(x+sx*sign,z+sz*sign)));
  assert.equal(cells.get(key(x+dx+sx*sign,z+dz+sz*sign)).room,p.room);
 }
 assert(!solidTiles.has(key(x,z)));assert(!solidTiles.has(key(x+dx,z+dz)));
 assert(p.width>2&&p.depth<2);
}
console.log('PASS: fireplace back-wall anchors and straight, unobstructed arch threshold.');
// Inset features are decoration, never genuine passages or floor obstacles.
for(const [room,x,z,type,rot] of furnishings.filter(f=>f[3]==='wall-niche')){
 const dx=-Math.round(Math.sin(rot)),dz=-Math.round(Math.cos(rot));
 assert(!cells.has(key(x+dx,z+dz)),'Inset must face solid wall');
 assert(!solidTiles.has(key(x,z)),'Inset must not occupy floor square');
 assert(!walkableForTest(x+dx,z+dz),'False doorway must remain solid');
}
function walkableForTest(x,z){return cells.has(key(x,z))}
assert(data.nicheOutline.length>30);assert(data.nicheOutline.every(([x,y])=>Math.abs(x)<.5&&y>0&&y<1));
console.log('PASS: both inset false doors are on sealed wall boundaries; adjacent floor squares remain free.');
const stall=data.merchantStall;
assert.equal(stall.footprint.length,2);
for(const t of stall.footprint){assert.equal(cells.get(key(...t)).room,'merchant');assert(solidTiles.has(key(...t)));assert(!cells.has(key(t[0],t[1]+1)));assert(route(start,[t[0],t[1]-1],s,solidTiles));}
const [cx,cz]=stall.centre;const [w,h,depth]=stall.fit;
assert(cx*2-w/2>=42*2-1&&cx*2+w/2<=43*2+1);
assert(cz*2-depth/2>=42*2-1&&cz*2+depth/2<=42*2+1);
assert(h<cells.get(key(42,42)).height);
assert.equal(data.secretOpeningMs,3200);
console.log('PASS: full-size stall fits both reserved tiles, both counter approaches remain accessible.');

for(const missing of ['obsidian','grimoire','seal1','seal2','seal3']){
 const t=newState();for(const id of ['obsidian','grimoire'])if(id!==missing)t.items.add(id);
 for(const id of ['seal1','seal2','seal3'])if(id!==missing)t.seals.add(id);
 for(const g of gates.values())if(g.gate!=='boss defeated')t.opened.add(g.id);
 assert(!gateReady(vault,t));assert(!canTestBoss(t));assert(!canEscape(t));assert(!route(start,[vault.x,vault.z],t,solidTiles));
 for(const [k,c] of cells)if(c.room==='boss')assert(!route(start,k.split(',').map(Number),t,solidTiles));
}
console.log('PASS: all five required items/seals mandatory; no room entry or stale-gate bypass; third seal unlocks only with key/grimoire.');
