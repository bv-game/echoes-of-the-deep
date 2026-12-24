// Floor and highlight helpers shared by every production combat runtime.
// No dependency on the logical board coordinates, no changes to movement rules.
const visuals=new WeakMap();
const visibleFrom=(node,root)=>{for(let n=node;n&&n!==root;n=n.parent)if(!n.visible)return false;return true;};
export function registerActorVisual(a,bones){
 const refs=['foot_l','foot_r'].map(k=>bones?.get(k)).filter(Boolean);
 visuals.set(a.entity,{pivot:a.pivot,parent:a.parent,refs,a});
}
export function placeActorHighlight(entity,marker,height=.06){
 if(!entity?.model||!marker)return;
 const v=visuals.get(entity),root=entity.model;
 root.updateWorldMatrix(true,false);
 const floor=root.getWorldPosition(marker.position.clone()).y;
 let point=(v?.pivot||root).getWorldPosition(marker.position.clone());
 // Project actual foot positions onto the floor. When the rig has no mapped
 // feet, the visual pivot still follows its scripted lunge/recovery.
 if(v?.refs.length){
  const avg=point.clone().set(0,0,0);let count=0;
  for(const foot of v.refs){const p=foot.getWorldPosition(point.clone());if(Number.isFinite(p.x)&&Number.isFinite(p.z)){avg.add(p);count++;}}
  if(count)point=avg.multiplyScalar(1/count);
 }
 point.y=floor+height;
 if(marker.parent)marker.parent.worldToLocal(point);
 marker.position.copy(point);
}
// getVertexPosition includes the current skeletal deformation and morphs.
// Use all vertices, not a rest-pose bounding box or sparse sampled bounds.
// Cache the mesh list, but check visibility each time; rigs can hide equipment.
const meshes=new WeakMap();
function surfaceLowest(root){
 let list=meshes.get(root);
 if(!list){list=[];root.traverse(m=>{if(m.isMesh&&m.geometry?.attributes?.position)list.push(m)});meshes.set(root,list);}
 const p=root.position.clone();let low=Infinity;
 for(const m of list){
  if(!visibleFrom(m,root))continue;
  const n=m.geometry.attributes.position.count;
  for(let i=0;i<n;i++){m.getVertexPosition(i,p);p.applyMatrix4(m.matrixWorld);if(Number.isFinite(p.y)&&p.y<low)low=p.y;}
 }
 return low;
}
// A protruding gauntlet/boot can hold the torso above the floor even when
// the lowest vertex is exactly grounded. On the final Sentinel pose, find a
// small tilt that gives the armour body a better support plane without sinking.
function settleSentinelSupport(a){
 if(!['ArcaneSentinel','SentinelFragment'].includes(a.entity.name)||a.contactSettled)return;
 a.contactSettled=true;
 const root=a.pivot,origin=root.getWorldPosition(root.position.clone()),p=origin.clone(),body=[],all=[];
 root.traverse(m=>{
  if(!m.isSkinnedMesh||!visibleFrom(m,root))return;
  const {position,skinIndex,skinWeight}=m.geometry.attributes;if(!position||!skinIndex||!skinWeight)return;
  const torso=m.skeleton.bones.map(b=>/hips|spine|chest|pelvis/i.test(b.name)),f=['getX','getY','getZ','getW'];
  for(let i=0;i<position.count;i++){
   m.getVertexPosition(i,p);p.applyMatrix4(m.matrixWorld).sub(origin);const q=[p.x,p.y,p.z];if(!q.every(Number.isFinite))continue;all.push(q);
   let w=0;for(const k of f)if(torso[skinIndex[k](i)])w+=skinWeight[k](i);if(w>.65)body.push(q);
  }
 });
 if(!all.length||!body.length)return;
 const span=axis=>Math.max(...body.map(p=>p[axis]))-Math.min(...body.map(p=>p[axis]));
 if(span(1)>Math.max(span(0),span(2)))return; // standing/falling, not a settled horizontal body
 const score=(rx,rz)=>{const sx=Math.sin(rx),cx=Math.cos(rx),sz=Math.sin(rz),cz=Math.cos(rz),y=p=>(p[1]*cx-p[2]*sx)*cz+p[0]*sz;let low=Infinity,torso=Infinity;for(const p of all)low=Math.min(low,y(p));for(const p of body)torso=Math.min(torso,y(p));return torso-low+.045*(Math.abs(rx)+Math.abs(rz));};
 let best=score(0,0),rx=0,rz=0;if(best<.055)return;
 for(const x of [-.22,-.11,0,.11,.22])for(const z of [-.22,-.11,0,.11,.22]){const v=score(x,z);if(v<best-.008){best=v;rx=x;rz=z;}}
 if(rx||rz){
  // Convert world tilt axes to the actor's parent orientation.
  const parentQ=a.parent.getWorldQuaternion(root.quaternion.clone()).invert();
  const axisX=root.position.clone().set(1,0,0).applyQuaternion(parentQ),axisZ=root.position.clone().set(0,0,1).applyQuaternion(parentQ);
  root.quaternion.premultiply(root.quaternion.clone().setFromAxisAngle(axisX,rx));root.quaternion.premultiply(root.quaternion.clone().setFromAxisAngle(axisZ,rz));a.parent.updateMatrixWorld(true);
 }
}
export function groundEnemyDeath(a,clip,finalPose=false){
 if(!a.enemy||!clip||!(/death|die|dying/i.test(clip.name)))return false;
 // Update parent and all descendant bone world matrices before sampling;
 // SkinnedMesh.updateMatrixWorld also refreshes attached bindMatrixInverse.
 a.parent.updateWorldMatrix(true,false);a.parent.updateMatrixWorld(true);
 if(finalPose)settleSentinelSupport(a);
 const floor=a.parent.getWorldPosition(a.parent.position.clone()).y;
 const low=surfaceLowest(a.pivot),scale=a.parent.getWorldScale(a.parent.position.clone()).y;
 if(!Number.isFinite(low)||!Number.isFinite(scale)||scale<1e-5)return false;
 // Correct after every limb adjustment, in world metres. No arbitrary cap
 // or late blend; the lowest body surface stays on the floor throughout.
 a.pivot.position.y+=(floor-low)/scale;
 a.parent.updateMatrixWorld(true);
 return true;
}
export function groundEnemyGear(a,clip){
 if(!a.enemy||!clip||!(/death|die|dying/i.test(clip.name)))return;
 const floor=a.parent.getWorldPosition(a.parent.position.clone()).y;
 for(const {o} of a.gear||[]){
  if(!o.visible)continue;
  o.updateWorldMatrix(true,true);
  // Weapons can change their child meshes with equipped gear. Don't reuse a
  // stale geometry profile for them.
  meshes.delete(o);
  const low=surfaceLowest(o);
  if(!Number.isFinite(low)||low>=floor-.001)continue;
  // Last-resort correction after the existing grip rotation: translate just
  // the offending gear, never lift the corpse because a blade penetrates.
  const p=o.getWorldPosition(o.position.clone());p.y+=floor-low;
  o.position.copy(o.parent.worldToLocal(p));o.updateWorldMatrix(true,true);
 }
}
