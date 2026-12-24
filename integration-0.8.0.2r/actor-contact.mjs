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
const meshes=new WeakMap(),profiles=new WeakMap();
const gearName=/^(?:Bone[-_ ]?WP|Root[-_ ]?WP|Root[-_ ]?Book)|(?:^|[._ -])(?:weapon|staff|sword|shield|book)(?:$|[._ -])/i;
function profile(m){
 if(profiles.has(m))return profiles.get(m);
 const {position,skinIndex,skinWeight}=m.geometry.attributes,body=[],gear=new Map();
 const boneGear=m.skeleton?.bones.map(b=>{let root=null;for(let n=b;n?.isBone;n=n.parent)if(gearName.test(n.name))root=n;return root});
 const f=['getX','getY','getZ','getW'];
 for(let i=0;i<position.count;i++){
  let root=null;
  if(boneGear&&skinIndex&&skinWeight){const weights=new Map();for(const k of f){const b=boneGear[skinIndex[k](i)];if(b)weights.set(b,(weights.get(b)||0)+skinWeight[k](i));}for(const [b,w] of weights)if(w>.5)root=b;}
  if(root){if(!gear.has(root))gear.set(root,[]);gear.get(root).push(i)}else body.push(i);
 }
 const result={body,gear};profiles.set(m,result);return result;
}
function surfaceLowest(root,bodyOnly=false){
 let list=meshes.get(root);
 if(!list){list=[];root.traverse(m=>{if(m.isMesh&&m.geometry?.attributes?.position)list.push(m)});meshes.set(root,list);}
 const p=root.position.clone();let low=Infinity;
 for(const m of list){
  if(!visibleFrom(m,root))continue;
  const n=m.geometry.attributes.position.count;
  for(const i of bodyOnly?profile(m).body:Array.from({length:n},(_,i)=>i)){m.getVertexPosition(i,p);p.applyMatrix4(m.matrixWorld);if(Number.isFinite(p.y)&&p.y<low)low=p.y;}
 }
 return low;
}
// A protruding gauntlet/boot can hold the torso above the floor even when
// the lowest vertex is exactly grounded. On the final Sentinel pose, find a
// small tilt that gives the armour body a better support plane without sinking.
function settleBodySupport(a){
 if(a.contactSettled)return;
 a.contactSettled=true;
 const root=a.pivot,origin=root.getWorldPosition(root.position.clone()),p=origin.clone(),body=[],all=[];
 root.traverse(m=>{
  if(!m.isSkinnedMesh||!visibleFrom(m,root))return;
  const {position,skinIndex,skinWeight}=m.geometry.attributes;if(!position||!skinIndex||!skinWeight)return;
  const torso=m.skeleton.bones.map(b=>/hips|spine|chest|pelvis|Bip001-Body/i.test(b.name)),f=['getX','getY','getZ','getW'];
  for(const i of profile(m).body){
   m.getVertexPosition(i,p);p.applyMatrix4(m.matrixWorld).sub(origin);const q=[p.x,p.y,p.z];if(!q.every(Number.isFinite))continue;all.push(q);
   let w=0;for(const k of f)if(torso[skinIndex[k](i)])w+=skinWeight[k](i);if(w>.65)body.push(q);
  }
 });
 if(!all.length||!body.length)return;
 const span=axis=>body.reduce((v,p)=>Math.max(v,p[axis]),-Infinity)-body.reduce((v,p)=>Math.min(v,p[axis]),Infinity);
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
export function groundActorDeath(a,clip,finalPose=false){
 if(!clip||!(/death|die|dying/i.test(clip.name)))return false;
 // Update parent and all descendant bone world matrices before sampling;
 // SkinnedMesh.updateMatrixWorld also refreshes attached bindMatrixInverse.
 a.parent.updateWorldMatrix(true,false);a.parent.updateMatrixWorld(true);
 if(finalPose)settleBodySupport(a);
 const floor=a.parent.getWorldPosition(a.parent.position.clone()).y;
 const low=surfaceLowest(a.pivot,true),scale=a.parent.getWorldScale(a.parent.position.clone()).y;
 if(!Number.isFinite(low)||!Number.isFinite(scale)||scale<1e-5)return false;
 // Correct after every limb adjustment, in world metres. No arbitrary cap
 // or late blend; the lowest body surface stays on the floor throughout.
 a.pivot.position.y+=(floor-low)/scale;
 a.parent.updateMatrixWorld(true);
 return true;
}
export function groundActorGear(a,clip){
 if(!clip||!(/death|die|dying/i.test(clip.name)))return;
 const floor=a.parent.getWorldPosition(a.parent.position.clone()).y;
 // Native rig equipment (Wizard staff/book) is not body support. Correct
 // its own bone around the grip, not the actor's pelvis or floor height.
 const groups=new Map(),point=a.pivot.position.clone();
 a.pivot.traverse(m=>{if(!m.isSkinnedMesh||!visibleFrom(m,a.pivot))return;for(const [bone,indices] of profile(m).gear){if(!groups.has(bone))groups.set(bone,[]);groups.get(bone).push([m,indices]);}});
 for(const [bone,parts] of groups){
  const origin=bone.getWorldPosition(point.clone()),cloud=[];
  for(const [m,indices] of parts)for(const i of indices){m.getVertexPosition(i,point);point.applyMatrix4(m.matrixWorld);cloud.push([point.x-origin.x,point.y-origin.y,point.z-origin.z]);}
  let low=cloud.reduce((v,p)=>Math.min(v,p[1]+origin.y),Infinity);if(low>=floor-.001)continue;
  // Find the smallest effective tilt about the grip, with no body movement.
  const q=bone.quaternion.clone(),parentQ=bone.parent.getWorldQuaternion(q.clone()).invert();
  let best=low,bestAxis=null,bestAngle=0,found=false;
  for(const angle of [.13,.26,.39,.52,.78,1.05,1.57,2.09,3.14]){
   for(let k=0;k<8;k++){const x=Math.cos(k*Math.PI/4),z=Math.sin(k*Math.PI/4),c=Math.cos(angle),sn=Math.sin(angle);let y=Infinity;
    for(const p of cloud)y=Math.min(y,origin.y+p[1]*c+(z*p[0]-x*p[2])*sn);
    if(y>best){best=y;bestAxis=[x,z];bestAngle=angle}if(y>=floor){found=true;break;}
   }if(found)break;
  }
  if(bestAxis){const axis=point.clone().set(bestAxis[0],0,bestAxis[1]).applyQuaternion(parentQ);bone.quaternion.copy(q).premultiply(q.clone().setFromAxisAngle(axis,bestAngle));a.parent.updateMatrixWorld(true)}
  low=Infinity;for(const [m,indices] of parts)for(const i of indices){m.getVertexPosition(i,point);point.applyMatrix4(m.matrixWorld);low=Math.min(low,point.y);}
  if(low<floor-.001){const pos=bone.getWorldPosition(point.clone());pos.y+=floor-low;bone.position.copy(bone.parent.worldToLocal(pos));a.parent.updateMatrixWorld(true);}
 }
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

// Previous validation scripts import these names.
export const groundEnemyDeath=groundActorDeath,groundEnemyGear=groundActorGear;
