/* Room-local combat and deterministic projectile travel (world tile = 2 metres). */
(function(g){
function localThreat(cells,key,enemies,x,z){
 const room=cells.get(key(x,z));
 return enemies.some(e=>{
  if(e.hp<=0||e.dormant)return false;
  const other=cells.get(key(e.x,e.z));
  return room!=null&&room>=0?other===room:(room===other&&Math.abs(e.x-x)+Math.abs(e.z-z)<=1);
 });
}
// Samples the outgoing bolt against solid floor-grid cells; return last free world point.
function stopProjectile(origin,end,walkable,ignore){
 const dx=end.x-origin.x,dy=end.y-origin.y,dz=end.z-origin.z;
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.07));let prev=origin;
 for(let i=1;i<=steps;i++){
  const t=i/steps,p={x:origin.x+dx*t,y:origin.y+dy*t,z:origin.z+dz*t},x=Math.round(p.x/2),z=Math.round(p.z/2);
  if(!ignore(x,z)&&!walkable(x,z))return prev;
  prev=p;
 }
 return end;
}
g.EchoesInteraction={localThreat,stopProjectile};
})(globalThis);
