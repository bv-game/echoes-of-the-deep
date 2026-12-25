// V63.40 environmental furnishing plan. Coordinates are existing reserved furnishing tiles;
// only the final throne has an explicit 2x2 footprint. No quest gates or rewards change.
const upgrades={
 4:{'atrium:14,26':'large-statue-1','atrium:30,33':'large-statue-2'},
 5:{'workshop:19,40':'alchemist-workbench','hub:33,41':'large-statue-3','cache:65,49':'dining-table'},
 6:{'cache:64,65':'large-statue-2'},
 7:{'east:48,55':'dining-table','guard:18,55':'dining-table','boss:32,11':'small-throne','stores:34,55':'hanging-cage','hub:32,41':'lion-statue'},
 8:{'hub:32,32':'large-statue-1','hub:34,35':'large-statue-3','boss:32,3':'large-statue-2','choir:41,25':'small-throne'},
 9:{'intake:17,64':'broken-pillar','hub:32,47':'large-statue-2','hub:42,47':'broken-pillar','guard:33,26':'hanging-cage'},
 10:{'east:48,55':'dining-table','cache:64,49':'dining-table','cache:70,49':'cracked-mirror','hub:42,41':'large-statue-1','hub:40,39':'large-statue-3','boss:47,11':'small-throne','honour:56,40':'lion-statue'},
 11:{'hub:32,56':'large-statue-3','guard:33,25':'hanging-cage'},
 12:{'hub:32,47':'large-statue-1','hub:42,47':'large-statue-2','central:42,33':'large-statue-3','boss:42,2':'grand-throne'}
};
const secretFireplaces={4:{gate4:'secret-fireplace'},7:{gate10:'tall-fireplace'},8:{gate17:'sacrificial-altar'},10:{gate17:'secret-fireplace'}};
export function secretFireplace(quest,id){return secretFireplaces[quest]?.[id]||null}
export function upgradedFurnishing(quest,room,x,z,type){return upgrades[quest]?.[room+':'+x+','+z]||(type==='pew'?'church-pew':type)}
export const finalThroneFootprint=[[42,2],[43,2],[42,1],[43,1]];
// Chosen long uninterrupted wall in a single room per chapter. Direction is outward normal.
// Centers are on alternate 2m tiles, for an exact 4m pitch.
const walls={4:['armoury',48,28,0,-1,5],5:['boss',42,2,0,-1,6],6:['well',26,33,0,-1,5],7:['east',47,56,0,1,5],8:['shrine4',56,17,0,-1,5],9:['intake',16,70,0,1,5],10:['guard',42,3,0,-1,6],11:['intake',16,71,0,1,5],12:['boss',31,1,-1,0,7]};
export function knockerSites(quest,cells,key){
 const row=walls[quest];if(!row)return[];
 const [room,x,z,dx,dz,count]=row,tx=dz,tz=-dx;
 // Validate intermediate tiles too, so a gap, doorway or map edit can never split a row.
 for(let i=0;i<2*count-1;i++){let a=x+tx*i,b=z+tz*i;if(cells.get(key(a,b))?.room!==room||cells.has(key(a+dx,b+dz)))throw Error('Invalid knocker wall Q'+quest)}
 return Array.from({length:count},(_,i)=>({room,x:x+tx*i*2,z:z+tz*i*2,dx,dz,y:2.5}));
}

// Stable key appearances; IDs and quest locks are never changed.
export function keyVisual(quest,id){const q4={bronze:'key-padlock',silver:'key-classic',obsidian:'key-skeleton'};if(quest===4)return q4[id]||'key-classic';const n=Number(String(id).match(/(\d+)$/)?.[1]||1);return ['key-classic','key-padlock','key-skeleton'][(quest+n-5)%3];}
