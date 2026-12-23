import {data} from './quest4-data.mjs';
export const key=(x,z)=>`${x},${z}`;
export const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
export const cells=new Map(), gates=new Map(), features=new Map();
for(const room of data.rooms)for(const [x,z] of room.tiles){if(cells.has(key(x,z)))throw Error('Duplicate room tile');cells.set(key(x,z),{room:room.id,height:room.ceilingMetres})}
for(const [i,c] of data.connections.entries()){
 for(const [x,z] of c.tiles){if(cells.has(key(x,z)))throw Error('Duplicate passage tile');cells.set(key(x,z),{room:null,height:3.2,link:i})}
 if(c.gate){const [x,z]=c.tiles[Math.floor(c.tiles.length/2)];gates.set(key(x,z),{...c,id:'gate'+i,x,z})}
}
for(const [id,room,x,z,name,type] of data.features){if(cells.get(key(x,z))?.room!==room)throw Error('Invalid feature '+id);features.set(key(x,z),{id,room,x,z,name,type})}
export function newState(){return {items:new Set(),opened:new Set(),seals:new Set(),boss:false,escaped:false,claimed:new Set()}}
export function gateReady(g,s){switch(g.gate){
 case 'bronze archive key':return s.items.has('bronze');
 case 'silver seal key':return s.items.has('silver');
 case 'obsidian sentinel key + grimoire':return s.items.has('obsidian')&&s.items.has('grimoire');
 case 'boss defeated':return s.boss;
 case 'secret':return false;
 default:return true;
}}
export function walkable(x,z,s,blocked=new Set()){const k=key(x,z),g=gates.get(k);return cells.has(k)&&!blocked.has(k)&&(!g||s.opened.has(g.id))}
export function route(start,end,s,blocked=new Set()){
 const a=key(...start), b=key(...end),q=[a],seen=new Map([[a,null]]);
 if(!walkable(...end,s,blocked))return null;
 for(let i=0;i<q.length;i++){const k=q[i];if(k===b){const path=[];let p=k;while(p!==a){path.unshift(p.split(',').map(Number));p=seen.get(p)}return path}const [x,z]=k.split(',').map(Number);for(const [dx,dz] of dirs){const n=key(x+dx,z+dz);if(!seen.has(n)&&walkable(x+dx,z+dz,s,blocked)){seen.set(n,k);q.push(n)}}}return null;
}
export function canTestBoss(s){return s.items.has('grimoire')&&s.seals.size===3}
export function canEscape(s){return s.boss&&canTestBoss(s)}

export const furnishings=[];
export function remap(x,z){return [x+(x>19?2:0)+(x>21?2:0),z+(z>4?2:0)+(z>6?2:0)+(z>22?2:0)+(z>24?2:0)]}
function add(room,x,z,type,rot=0){[x,z]=remap(x,z);if(cells.get(key(x,z))?.room===room&&!features.has(key(x,z)))furnishings.push([room,x,z,type,rot])}
for(const x of [5,6,9,10,11])add('library',x,21,'shelf');for(const x of [5,8,11])add('annex',x,13,'shelf');add('library',9,25,'table');add('annex',6,16,'table');add('secret_archive',0,14,'shelf',Math.PI/2);
for(const x of [18,22])for(const z of [22,25])add('atrium',x,z,'pillar');for(const x of [17,23])add('atrium',x,23,'statue');for(const x of [17,24])for(const z of [4,7])add('boss',x,z,'pillar');for(const x of [29,35])for(const z of [22,24])add('armoury',x,z,'armour',x===35?-Math.PI/2:Math.PI/2);

add('atrium',18,21,'demon-statue');add('atrium',22,26,'mother-child-statue',Math.PI);
add('library',5,24,'corner-fireplace',Math.PI/2);add('library',11,24,'castle-fireplace',-Math.PI/2);
add('annex',11,16,'brazier-pier');add('sealroom',29,13,'mother-child-statue',Math.PI/2);
add('boss',17,6,'demon-statue',Math.PI/2);add('boss',24,6,'brazier-pier',-Math.PI/2);
add('observatory',17,16,'brazier-pier');add('west_cache',5,30,'corner-fireplace',Math.PI/2);
add('secret_archive',0,17,'wall-niche',Math.PI/2);
for(const room of ['atrium','boss'])for(const oz of room==='atrium'?[22,25]:[4,7]){
 const z=remap(20,oz)[1];for(const x of [21,25])if(cells.get(key(x,z))?.room===room&&!features.has(key(x,z)))furnishings.push([room,x,z,'arch-pier',0]);
}
const [fx,fz]=remap(11,24);for(const dz of [-1,1])if(cells.get(key(fx,fz+dz))?.room==='library'&&!features.has(key(fx,fz+dz)))furnishings.push(['library',fx,fz+dz,'clearance',0]);
export const solidTiles=new Set([...furnishings.map(([r,x,z])=>key(x,z)), ...[...features].filter(([k,f])=>['seal','book','key','chest','merchant','boss'].includes(f.type)).map(([k])=>k)]);
