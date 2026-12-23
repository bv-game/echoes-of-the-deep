export const key=(x,z)=>x+','+z, dirs=[[0,-1],[1,0],[0,1],[-1,0]];
export function buildRoutes(data){
 const cells=new Map(),gates=new Map(),features=new Map(),furnishings=data.furnishings;
 for(const r of data.rooms)for(const [x,z] of r.tiles){const k=key(x,z);if(cells.has(k))throw Error('Overlapping room '+k);cells.set(k,{room:r.id,height:r.ceilingMetres,theme:r.theme})}
 for(const [i,c] of data.connections.entries()){for(const [x,z] of c.tiles){const k=key(x,z);if(cells.has(k))throw Error('Overlapping passage '+k);cells.set(k,{room:null,height:3.2,link:i,theme:data.rooms.find(r=>r.id===c.fromRoom).theme})}if(c.gate){const [x,z]=c.gateAt;gates.set(key(x,z),{...c,id:'gate'+i,x,z})}}
 for(const [id,room,x,z,name,type] of data.features){const k=key(x,z);if(cells.get(k)?.room!==room||features.has(k))throw Error('Invalid feature '+id);features.set(k,{id,room,x,z,name,type})}
 const newState=()=>({items:new Set(),opened:new Set(),seals:new Set(),boss:false,escaped:false,claimed:new Set()});
 const has=(s,id)=>s.items.has(id)||s.seals.has(id);
 const canTestBoss=s=>data.entryRequirements.every(id=>has(s,id));
 const done=s=>data.completionRequirements.every(id=>has(s,id));
 const gateReady=(g,s)=>g.gate==='secret'?false:g.gate==='boss'?canTestBoss(s):g.gate==='boss defeated'?s.boss&&done(s):has(s,g.gate);
 const walkable=(x,z,s,blocked=new Set())=>{const k=key(x,z),c=cells.get(k),g=gates.get(k);return !!c&&!blocked.has(k)&&(c.room!=='boss'||canTestBoss(s))&&(!g||s.opened.has(g.id)&&(g.gate==='secret'||gateReady(g,s)))};
 function route(start,end,s,blocked=new Set()){const a=key(...start),b=key(...end),seen=new Map([[a,null]]),q=[a];if(!walkable(...end,s,blocked))return null;for(let i=0;i<q.length;i++){const k=q[i];if(k===b){const out=[];for(let p=k;p!==a;p=seen.get(p))out.unshift(p.split(',').map(Number));return out}const [x,z]=k.split(',').map(Number);for(const [dx,dz] of dirs){const v=key(x+dx,z+dz);if(!seen.has(v)&&walkable(x+dx,z+dz,s,blocked)){seen.set(v,k);q.push(v)}}}return null}
 return {cells,gates,features,furnishings,newState,gateReady,walkable,route,canTestBoss,canEscape:s=>s.boss&&done(s)&&canTestBoss(s),done,has};
}
