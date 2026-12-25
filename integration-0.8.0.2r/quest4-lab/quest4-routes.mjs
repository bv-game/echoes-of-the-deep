import {data} from './quest4-data.mjs?v=63.45';
export const key=(x,z)=>`${x},${z}`;
export const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
export const cells=new Map(), gates=new Map(), features=new Map();
for(const room of data.rooms)for(const [x,z] of room.tiles){if(cells.has(key(x,z)))throw Error('Duplicate room tile');cells.set(key(x,z),{room:room.id,height:room.ceilingMetres})}
for(const [i,c] of data.connections.entries()){
 for(const [x,z] of c.tiles){if(cells.has(key(x,z)))throw Error('Duplicate passage tile');cells.set(key(x,z),{room:null,height:3.2,link:i})}
 if(c.gate){const [x,z]=c.gateAt||c.tiles[Math.floor(c.tiles.length/2)];gates.set(key(x,z),{...c,id:'gate'+i,x,z})}
}
for(const [id,room,x,z,name,type] of data.features){if(cells.get(key(x,z))?.room!==room)throw Error('Invalid feature '+id);features.set(key(x,z),{id,room,x,z,name,type})}
export function newState(){return {items:new Set(),opened:new Set(),seals:new Set(),boss:false,escaped:false,claimed:new Set()}}
export function gateReady(g,s){switch(g.gate){
 case 'bronze archive key':return s.items.has('bronze');
 case 'silver seal key':return s.items.has('silver');
 case 'obsidian sentinel key + grimoire':return canTestBoss(s);
 case 'boss defeated':return s.boss;
 case 'secret':return false;
 default:return true;
}}
export function walkable(x,z,s,blocked=new Set()){const k=key(x,z),g=gates.get(k);return cells.has(k)&&!blocked.has(k)&&(cells.get(k).room!=='boss'||canTestBoss(s))&&(!g||(s.opened.has(g.id)&&(!g.requiresAllSeals||canTestBoss(s))))}
export function route(start,end,s,blocked=new Set()){
 const a=key(...start), b=key(...end),q=[a],seen=new Map([[a,null]]);
 if(!walkable(...end,s,blocked))return null;
 for(let i=0;i<q.length;i++){const k=q[i];if(k===b){const path=[];let p=k;while(p!==a){path.unshift(p.split(',').map(Number));p=seen.get(p)}return path}const [x,z]=k.split(',').map(Number);for(const [dx,dz] of dirs){const n=key(x+dx,z+dz);if(!seen.has(n)&&walkable(x+dx,z+dz,s,blocked)){seen.set(n,k);q.push(n)}}}return null;
}
export function canTestBoss(s){const r=data.bossEntryRequirements;return r.keys.every(i=>s.items.has(i))&&s.items.has(r.grimoire)&&r.seals.every(id=>s.seals.has(id))}
export function canEscape(s){return s.boss&&canTestBoss(s)}

export const furnishings=[["entrance",16,48,"brazier-pier",0],["entrance",25,46,"brazier-pier",0],["vestibule",21,42,"table",0],["vestibule",18,40,"brazier-pier",0],["library",5,23,"shelf",0],["library",6,23,"shelf",0],["library",7,25,"shelf",0],["library",8,25,"shelf",0],["library",3,31,"shelf",1.5707963267948966],["library",5,34,"shelf",1.5707963267948966],["library",5,28,"shelf",1.5707963267948966],["library",11,26,"shelf",-1.5707963267948966],["library",11,27,"shelf",-1.5707963267948966],["library",8,27,"table",0],["library",9,32,"table",0],["library",7,33,"table",0],["annex",6,15,"shelf",0],["annex",8,15,"shelf",0],["annex",10,17,"shelf",0],["annex",8,18,"table",0],["annex",10,19,"table",0],["annex",5,21,"brazier-pier",0],["secret_archive",0,19,"shelf",1.5707963267948966],["secret_archive",1,21,"table",0],["atrium",18,26,"pillar",0],["atrium",26,26,"pillar",0],["atrium",18,33,"pillar",0],["atrium",26,33,"pillar",0],["atrium",21,26,"arch-pier",0],["atrium",25,26,"arch-pier",0],["atrium",21,33,"arch-pier",0],["atrium",25,33,"arch-pier",0],["atrium",14,26,"demon-statue",1.5707963267948966],["atrium",30,33,"mother-child-statue",-1.5707963267948966],["atrium",19,32,"brazier-pier",0],["atrium",27,27,"brazier-pier",0],["atrium",28,32,"brazier-pier",0],["observatory",18,19,"table",0],["observatory",23,16,"brazier-pier",0],["observatory",26,20,"brazier-pier",0],["armoury",33,25,"armour",1.5707963267948966],["armoury",33,26,"armour",1.5707963267948966],["armoury",34,32,"armour",1.5707963267948966],["armoury",39,28,"armour",-1.5707963267948966],["armoury",41,29,"armour",-1.5707963267948966],["armoury",39,33,"armour",-1.5707963267948966],["armoury",37,27,"table",0],["armoury",36,31,"table",0],["trapwing",38,41,"wall-niche",3.141592653589793],["merchant",42,37,"table",0],["sealroom",34,19,"mother-child-statue",-1.5707963267948966],["sealroom",33,16,"brazier-pier",0],["sealroom",38,20,"brazier-pier",0],["sealroom",34,18,"table",0],["boss",17,4,"pillar",0],["boss",28,4,"pillar",0],["boss",17,11,"pillar",0],["boss",28,11,"pillar",0],["boss",21,4,"arch-pier",0],["boss",25,4,"arch-pier",0],["boss",21,11,"arch-pier",0],["boss",25,11,"arch-pier",0],["boss",15,5,"demon-statue",1.5707963267948966],["boss",30,11,"brazier-pier",0],["boss",18,8,"brazier-pier",0],["boss",27,8,"brazier-pier",0],["exit",38,3,"brazier-pier",0],["west_cache",10,37,"corner-fireplace",-1.5707963267948966],["west_cache",9,41,"table",0],["dead_end",0,40,"wall-niche",1.5707963267948966],["annex",6,8,"shelf",0],["annex",8,8,"shelf",0],["annex",6,10,"shelf",1.5707963267948966],["annex",6,12,"shelf",1.5707963267948966],["annex",9,11,"table",0],["armoury",44,28,"armour",0],["armoury",46,28,"armour",0],["armoury",48,29,"armour",-1.5707963267948966],["armoury",45,31,"armour",3.141592653589793],["armoury",47,31,"armour",3.141592653589793],["library",11,32,"castle-fireplace",-1.5707963267948966],["library",11,31,"clearance",0],["library",11,33,"clearance",0],["library",11,34,"shelf",-1.5707963267948966]];
export const solidTiles=new Set([...data.merchantStall.footprint.map(t=>key(...t)),...furnishings.filter(f=>f[3]!=='wall-niche').map(([r,x,z])=>key(x,z)), ...[...features].filter(([k,f])=>['seal','book','key','chest','merchant','boss'].includes(f.type)).map(([k])=>k)]);
