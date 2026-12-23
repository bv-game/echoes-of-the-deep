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
export function groundEnemyDeath(a,clip){
 if(!a.enemy||!clip||!(/death|die|dying/i.test(clip.name)))return false;
 // Update parent and all descendant bone world matrices before sampling;
 // SkinnedMesh.updateMatrixWorld also refreshes attached bindMatrixInverse.
 a.parent.updateWorldMatrix(true,false);a.parent.updateMatrixWorld(true);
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
