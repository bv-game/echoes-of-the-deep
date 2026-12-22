import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import JSZip from 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm';
import {key,family,required,clipCategory,drawShuffled} from './enemy-combat-mapping.mjs';
const $=id=>document.getElementById(id),el=$('stage'), status=$('status'), phase=$('phase'),fill=$('fill'),events=$('events'),buttons=[...document.querySelectorAll('[data-motion]')];
const root='../universal-equipment/models/';
const roster={
 aldric:{label:'Aldric the Hollow · Q12',url:'enemy-models/aldric-the-hollow.glb',h:2.35,rig:'aldric',yaw:Math.PI},
 malrik:{label:'Malrik the Restless · Q3',url:'enemy-models/malrik-candidate.glb',h:2.10,rig:'malrik'},
 sentinel:{label:'Arcane Sentinel · Q4',url:'enemy-models/arcane-sentinel-candidate.glb',h:2.05,rig:'reversedMixamo',fixed:true},
 guardian:{label:'Stone Guardian · Q9',url:'enemy-models/stone-guardian.glb',h:1.90,rig:'reversedMixamo'},
 firstborn:{label:'Firstborn of Stone · Q9',url:'enemy-models/firstborn-of-stone.glb',h:2.45,rig:'reversedMixamo',cape:true},
 skeleton:{label:'Skeleton · approved existing',url:root+'skeleton-mobile.glb',h:1.8,rig:'skeleton',yaw:0,extraReach:.5},
};
for(const id of ['fighter','victim'])for(const [k,r] of Object.entries(roster))$(id).add(new Option(r.label,k));
$('fighter').value='aldric';$('victim').value='guardian';
const scene=new T.Scene();scene.background=new T.Color(0x211b17);scene.fog=new T.Fog(0x211b17,8,20);
const cam=new T.PerspectiveCamera(38,1,.05,50),renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;el.prepend(renderer.domElement);
const controls=new OrbitControls(cam,renderer.domElement);controls.enableDamping=true;controls.target.set(0,1.05,0);
scene.add(new T.HemisphereLight(0xffe1b9,0x8a749d,2.0));for(const [pos,c,i]of [[[3,4,4],0xffd3a0,3],[[-3,2,2],0xbbc5ff,2],[[0,4,-4],0xffeed6,2.7]]){const l=new T.DirectionalLight(c,i);l.position.set(...pos);scene.add(l)}
const floor=new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshStandardMaterial({color:0x42352a,roughness:.93}));floor.rotation.x=-Math.PI/2;floor.position.y=-.015;scene.add(floor);
const grid=new T.GridHelper(20,20,0xb7915b,0x67543c);grid.position.y=0;scene.add(grid);
for(const x of [-1.6,1.6]){const ring=new T.Mesh(new T.RingGeometry(.53,.55,48),new T.MeshBasicMaterial({color:x<0?0xc39a60:0x9c77cf,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.003,0);scene.add(ring)}
let side=false;function camera(){cam.position.set(side?5.8:0,2.65,side?4.0:6.9);controls.target.set(0,1.05,0);controls.update()}camera();
new ResizeObserver(()=>{if(!el.clientWidth||!el.clientHeight)return;renderer.setSize(el.clientWidth,el.clientHeight,false);cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix()}).observe(el);
const loader=new GLTFLoader();loader.setDRACOLoader(new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/libs/draco/gltf/').setWorkerLimit(1));
const cache=new Map();
function get(url){if(!cache.has(url))cache.set(url,loader.loadAsync(url).catch(e=>{cache.delete(url);throw Error(url+' — '+e.message)}));return cache.get(url)}
const wq=o=>o.getWorldQuaternion(new T.Quaternion()),wp=o=>o.getWorldPosition(new T.Vector3());
function mapBones(model,rig){const m=new Map(),bones=[];model.traverse(o=>{if(o.isBone)bones.push(o)});const f=rig==='auto'?family(bones.map(b=>b.name)):rig;for(const b of bones){const k=key(b.name,f);if(k&&!m.has(k))m.set(k,b)}return m}
function depth(o){let n=0;while(o.parent){o=o.parent;n++}return n}
function orientation(map){const a=map.get('upperarm_l'),b=map.get('upperarm_r');if(!a||!b)throw Error('No shoulder calibration');const v=wp(a).sub(wp(b));if(Math.hypot(v.x,v.z)<.00001)throw Error('Invalid shoulder axis');return Math.atan2(v.z,v.x)}
function poseSnapshot(model){const nodes=[];model.traverse(n=>nodes.push([n,n.position.clone(),n.quaternion.clone(),n.scale.clone()]));return ()=>{for(const [n,p,q,s]of nodes){n.position.copy(p);n.quaternion.copy(q);n.scale.copy(s)}model.updateMatrixWorld(true)}}
let pack=null,packPromise=null,reference=null,refRest=null,refYaw=0,entries=[],packEpoch=0;
async function importPack(bytes){
 const zip=await JSZip.loadAsync(bytes);
 const modelFile=zip.file('model.fbx')||Object.values(zip.files).find(f=>/(^|\/)model\.fbx$/i.test(f.name));
 if(!modelFile)throw Error('No model.fbx found in the approved pack');
 const files=Object.values(zip.files).filter(f=>!f.dir&&/(^|\/)animations\/.*\.fbx$/i.test(f.name)).map(f=>({f,label:f.name.split('/').pop().replace(/\.fbx$/i,'').toLowerCase()})).filter(e=>clipCategory(e.label));
 if(!files.some(e=>clipCategory(e.label)==='attack')||!files.some(e=>clipCategory(e.label)==='death'))throw Error('Animation folder lacks attack or death clips');
 const model=new FBXLoader().parse(await modelFile.async('arraybuffer'),'');model.updateMatrixWorld(true);const m=mapBones(model,'auto');const missing=required.filter(k=>!m.has(k));if(missing.length)throw Error('Reference rig missing '+missing.join(', '));
 reference=model;refRest=new Map([...m].map(([k,b])=>[k,wq(b)]));refYaw=orientation(m);entries=files;pack=zip;packEpoch++;$('sourceStatus').textContent=files.length+' recognised approved clips • reference mapped '+m.size+' joints. Combat clips are retargeted on demand.';
 $('clip').innerHTML='<option value="">Shuffled matching clips</option>';for(const e of entries)$('clip').add(new Option(e.label,e.label));return true
}
async function ensurePack(file=null){
 if(pack&&!file)return true;if(packPromise)return packPromise;
 $('sourceStatus').textContent='Loading warrior-pack.zip and reference rig…';
 const task=(async()=>{try{const bytes=file?await file.arrayBuffer():await (async()=>{const r=await fetch(root+'warrior-pack.zip');if(!r.ok)throw Error('HTTP '+r.status+' from '+root+'warrior-pack.zip');return r.arrayBuffer()})();return await importPack(bytes)}catch(e){$('sourceStatus').textContent='Source unavailable: '+e.message+'. Select the existing warrior-pack.zip manually.';throw e}finally{packPromise=null}})();packPromise=task;return task
}
async function fileClip(entry){if(!entry.promise)entry.promise=(async()=>{const obj=new FBXLoader().parse(await entry.f.async('arraybuffer'),'');const clip=obj.animations[0];if(!clip||clip.duration<=0)throw Error('No usable clip: '+entry.label);return {obj,clip}})().catch(e=>{entry.promise=null;throw e});return entry.promise}
const point=new T.Vector3();
// Preclassify skinned BODY vertices once; no weapons, hands, fingers or rigid props
// can define the floor. Sentinel's baked sword is part of the same mesh.
function contactProfile(a){
 const semantic=new Map([...a.bones].map(([k,b])=>[b,k]));
 const nearest=b=>{while(b){if(semantic.has(b))return semantic.get(b);b=b.parent}return ''};
 const profile={body:[],left:[],right:[]};
 a.parent.updateMatrixWorld(true);
 const cape=a.r.cape||a.id==='firstborn-of-stone'||a.id==='firstborn';
 const hip=a.bones.get('pelvis'),head=a.bones.get('head');
 const forward=new T.Vector3(0,0,1).applyQuaternion(wq(a.orient));forward.y=0;forward.normalize();
 const right=new T.Vector3(1,0,0).applyQuaternion(wq(a.orient));right.y=0;right.normalize();
 const origin=hip?wp(hip):new T.Vector3();
 const height=hip&&head?Math.abs(wp(head).y-origin.y):.46;
 const trunk=[...['pelvis','spine1','spine2','spine3','neck','head'].map(k=>a.bones.get(k)).filter(Boolean)].map(wp);
 const legs=['l','r'].map(side=>['thigh','calf','foot','toe'].map(k=>a.bones.get(k+'_'+side)).filter(Boolean).map(wp));
 const lerpDepth=(chain,v)=>{let best=Infinity,depth=0;for(let i=1;i<chain.length;i++){const x=chain[i-1],y=chain[i];const k=Math.min(1,Math.max(0,(v.y-x.y)/(y.y-x.y||.00001))),q=x.clone().lerp(y,k);const d=Math.abs(v.y-q.y)+Math.abs(v.clone().sub(q).dot(right))*.35;if(d<best){best=d;depth=v.clone().sub(q).dot(forward)}}return depth};
 const capeVertex=(m,i,classes,skinIndex,skinWeight)=>{
  if(!cape)return false;
  m.getVertexPosition(i,point);const v=point.clone().applyMatrix4(m.matrixWorld);
  // Cape is fused with the armour in one skinned primitive. Detect trailing vertices behind the
  // anatomical torso/leg axes at bind pose, even if they were weighted to spine or legs.
  const torso= v.y>=origin.y-.05*height;
  const chain=torso?trunk:legs[v.clone().sub(origin).dot(right)>=0?0:1];
  const d=lerpDepth(chain,v);
  const rearLimit=torso?.43*height:.37*height;
  return d < -rearLimit;
 };
 a.model.traverse(m=>{
  if(!m.isSkinnedMesh)return;
  // Aldric's long cape and helmet plume are clothing, not load-bearing anatomy.
  if((a.r.rig==='aldric'&&/^(Object_10|Object_12)$/.test(m.name))||/cloth|cape|plume/i.test([m.name,...(Array.isArray(m.material)?m.material:[m.material]).map(v=>v?.name||'')].join(' ')))return;
  const {position,skinIndex,skinWeight}=m.geometry.attributes;if(!position||!skinIndex||!skinWeight)return;
  const classes=m.skeleton.bones.map(nearest);
  const indices={body:[],left:[],right:[]};
  for(let i=0;i<position.count;i++){
   let body=0,left=0,right=0;
   for(let j=0;j<4;j++){
    const k=classes[skinIndex[['getX','getY','getZ','getW'][j]](i)]||'',w=skinWeight[['getX','getY','getZ','getW'][j]](i);
    if(/^(pelvis|spine[123]|neck|head|thigh_|calf_|foot_|toe_)/.test(k)||(!a.r.fixed&&/^(clavicle_|upperarm_|lowerarm_)/.test(k)))body+=w;
    if(/^(foot|toe)_l$/.test(k))left+=w;if(/^(foot|toe)_r$/.test(k))right+=w;
   }
   const excluded=(body>=.6||left>=.55||right>=.55)&&capeVertex(m,i,classes,skinIndex,skinWeight);
   if(!excluded&&body>=.6)indices.body.push(i);
   if(!excluded&&left>=.55)indices.left.push(i);
   if(!excluded&&right>=.55)indices.right.push(i);
  }
  for(const k of Object.keys(indices))if(indices[k].length){
   const full=indices[k],cap=k==='body'?1150:280,step=Math.max(1,Math.ceil(full.length/cap));
   profile[k].push({m,full,sample:full.filter((_,i)=>i%step===0)});
  }
 });
 return profile;
}
function contactPoints(a,group,exact=false){
 const points=[];for(const {m,full,sample} of a.contacts[group]){
  for(const i of exact?full:sample){m.getVertexPosition(i,point);point.applyMatrix4(m.matrixWorld);if(Number.isFinite(point.x+point.y+point.z))points.push(point.clone())}
 }return points;
}
function bounds(a,exact=false){
 a.parent.updateMatrixWorld(true);const b=new T.Box3();
 for(const p of contactPoints(a,'body',exact))b.expandByPoint(p);
 return b;
}
function minimum(points){let y=Infinity;for(const p of points)y=Math.min(y,p.y);return y}
function rotateWorld(b,axis,angle){
 const q=new T.Quaternion().setFromAxisAngle(axis,angle),parent=wq(b.parent);
 b.quaternion.premultiply(parent.clone().invert().multiply(q).multiply(parent)).normalize();b.updateWorldMatrix(false,true);
}
// Flatten idle soles using heel/toe samples, not arbitrary bone-local Euler angles.
// Restore mixer-authored pose before every new sample to avoid accumulating corrections.
function restoreIdle(a){if(!a?.idleOriginal)return;for(const [b,q] of a.idleOriginal)b.quaternion.copy(q);a.idleOriginal=null}
function flattenIdle(a){
 if(clipCategory(a.state)!=='idle'||!a.action)return;
 a.parent.updateMatrixWorld(true);const originals=new Map();
 for(const [side,group] of [['l','left'],['r','right']]){
  const foot=a.bones.get('foot_'+side),toe=a.bones.get('toe_'+side);if(!foot||!toe)continue;
  const p=wp(foot),f=wp(toe).sub(p);f.y=0;if(f.lengthSq()<1e-7)continue;f.normalize();
  const pts=contactPoints(a,group,a.r.rig!=='skeleton');if(pts.length<8)continue;
  const along=pts.map(v=>({y:v.y,d:v.clone().sub(p).dot(f)})).sort((u,v)=>u.d-v.d);
  const n=Math.max(2,Math.floor(along.length*.22)),heel=along.slice(0,n),tip=along.slice(-n);
  const dy=Math.min(...heel.map(v=>v.y))-Math.min(...tip.map(v=>v.y)),len=tip.at(-1).d-heel[0].d;
  if(len<.015)continue;
  const angle=T.MathUtils.clamp(Math.atan2(dy,len),-.58,.58);if(Math.abs(angle)<.015)continue;
  originals.set(foot,foot.quaternion.clone());rotateWorld(foot,new T.Vector3().crossVectors(f,new T.Vector3(0,1,0)).normalize(),angle);
 }
 // Bring the higher sole into contact without translating a detached foot.
 a.parent.updateMatrixWorld(true);
 const soleL=minimum(contactPoints(a,'left',a.r.rig!=='skeleton')),soleR=minimum(contactPoints(a,'right',a.r.rig!=='skeleton'));
 const diff=Math.abs(soleL-soleR);
 if(Number.isFinite(diff)&&diff>.025&&diff<.20){
  // Raise the lower ankle slightly by bending the leg, then ground both
  // soles together. Keep the foot's world rotation from the sole correction.
  const side=soleL<soleR?'l':'r',foot=a.bones.get('foot_'+side),calf=a.bones.get('calf_'+side),thigh=a.bones.get('thigh_'+side);
  if(foot&&calf&&thigh){
   for(const b of [foot,calf,thigh])if(!originals.has(b))originals.set(b,b.quaternion.clone());
   const keep=wq(foot),ankle=wp(foot),hip=wp(thigh),knee=wp(calf),target=ankle.clone().add(new T.Vector3(0,diff,0));
   // Solve the two-bone leg geometry while preserving the authored knee plane.
   const l1=knee.distanceTo(hip),l2=ankle.distanceTo(knee),line=target.clone().sub(hip);
   if(l1>.001&&l2>.001&&line.length()>.001){
    const dir=line.clone().normalize(),d=T.MathUtils.clamp(line.length(),Math.abs(l1-l2)+.0001,l1+l2-.0001);
    const along=(l1*l1-l2*l2+d*d)/(2*d),bend=knee.clone().sub(hip);bend.addScaledVector(dir,-bend.dot(dir));
    if(bend.lengthSq()<1e-8){bend.set(0,0,1);bend.addScaledVector(dir,-bend.dot(dir));}
    if(bend.lengthSq()>1e-8){
     const aimKnee=hip.clone().addScaledVector(dir,along).addScaledVector(bend.normalize(),Math.sqrt(Math.max(0,l1*l1-along*along))),aimFoot=hip.clone().addScaledVector(dir,d);
     const turn=(joint,child,aim)=>{const from=wp(child).sub(wp(joint)).normalize(),to=aim.clone().sub(wp(joint)).normalize(),q=new T.Quaternion().setFromUnitVectors(from,to),p=wq(joint.parent);joint.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p)).normalize();joint.updateWorldMatrix(false,true);};
     turn(thigh,calf,aimKnee);turn(calf,foot,aimFoot);
    }
   }
   foot.quaternion.copy(wq(foot.parent).invert().multiply(keep));foot.updateWorldMatrix(false,true);
  }
 }
 if(originals.size)a.idleOriginal=originals;
 a.parent.updateMatrixWorld(true);
}
function floorActor(a,force=false){
 if(!a)return;if(!force&&!$('ground').checked)return;
 a.parent.updateMatrixWorld(true);
 const death=clipCategory(a.state)==='death',terminal=death&&a.action?.paused;
 // Stand on actual sole geometry; a fallen body uses the body silhouette
 // (including head and torso but excluding the sword). Exact terminal pose.
 const body=death?bounds(a,force||terminal).min.y:Infinity;
 const feet=Math.min(minimum(contactPoints(a,'left',force||terminal)),minimum(contactPoints(a,'right',force||terminal)));
 let y=Math.min(body,feet);if(!Number.isFinite(y))y=bounds(a,force).min.y;
 if(Number.isFinite(y)){const dy=-y;a.ground.position.y+=dy;a.parent.updateMatrixWorld(true);a.residual=dy;}
}
const slots={fighter:null,victim:null};let serial=0,playing=false,token=0,mode='idle',elapsed=0,cycle=null,locked=false,gearToken=0,gear=null,variantMats=[],clock=new T.Clock(),fps=0,frames=0,clockFrames=0;
function setStatus(v){status.textContent=v}
function disposeActor(a){if(!a)return;a.mixer.stopAllAction();a.mixer.uncacheRoot(a.model);a.parent.removeFromParent();for(const m of a.mats)m.dispose()}
function stop(){token++;playing=false;cycle=null;locked=false;elapsed=0;phase.textContent='Stopped';fill.style.width='0%';syncButtons()}
function applyVariant(a,v){for(const {m,original} of a.matPairs){m.color?.copy(original.color);m.emissive?.copy(original.emissive);m.emissiveIntensity=original.ei;m.opacity=original.opacity;m.transparent=original.transparent;m.depthWrite=original.depthWrite;
 if(v==='ash'){m.color?.multiplyScalar(.52);m.emissive?.setHex(0x69351b);m.emissiveIntensity=.19}
 if(v==='royal'){m.color?.multiply(new T.Color(0x766c79));m.emissive?.setHex(0x2d1835);m.emissiveIntensity=.2}
 if(v==='spectral'){m.color?.setHex(0x8fe9e9);m.emissive?.setHex(0x208f99);m.emissiveIntensity=.55;m.opacity=.45;m.transparent=true;m.depthWrite=false}
 if(v==='corrupted'){m.color?.multiply(new T.Color(0x9284ba));m.emissive?.setHex(0x6a20d5);m.emissiveIntensity=.48}
 m.needsUpdate=true;
}}
async function actorFor(id,side){
 const r=roster[id],g=await get(r.url),model=clone(g.scene),parent=new T.Group(),ground=new T.Group(),orient=new T.Group();
 parent.add(ground);ground.add(orient);orient.add(model);parent.position.x=side==='fighter'?-1.6:1.6;
 const mats=[],matPairs=[];model.traverse(m=>{if(!m.isMesh)return;m.frustumCulled=false;const adjust=old=>{const c=old.clone();mats.push(c);matPairs.push({m:c,original:{color:c.color?.clone()??new T.Color(1,1,1),emissive:c.emissive?.clone()??new T.Color(0),ei:c.emissiveIntensity??0,opacity:c.opacity,transparent:c.transparent,depthWrite:c.depthWrite}});return c};m.material=Array.isArray(m.material)?m.material.map(adjust):adjust(m.material)});
 const a={id,r,side,parent,ground,orient,model,mats,matPairs,mixer:new T.AnimationMixer(model),clips:new Map(g.animations.map(c=>[c.name.toLowerCase(),c])),derived:new Map(),rest:poseSnapshot(model),bones:mapBones(model,r.rig),last:{},action:null,state:'rest',residual:0};
 // Calibrate visual facing from known source orientation; actor turns to opponent.
 orient.rotation.y=(r.yaw??0)+(side==='fighter'?Math.PI/2:-Math.PI/2);
 scene.add(parent);a.contacts=contactProfile(a);
 if(a.clips.has('idle')){play(a,a.clips.get('idle'),true)}
 const b=bounds(a,true),h=b.max.y-b.min.y;if(!Number.isFinite(h)||h<.01){disposeActor(a);throw Error('Invalid visible model bounds')}
 a.baseH=h;a.targetH=r.h;orient.scale.setScalar(r.h/h);floorActor(a,true);a.restGround=a.ground.position.y;applyVariant(a,r.variant||'original');
 return a
}
async function loadBoth(){
 stop();gearToken++;const s=++serial;setStatus('Loading selected models…');for(const k of ['fighter','victim']){disposeActor(slots[k]);slots[k]=null}removeGear();syncButtons();
 try{
  const a=await actorFor($('fighter').value,'fighter');if(s!==serial){disposeActor(a);return}slots.fighter=a;const b=await actorFor($('victim').value,'victim');if(s!==serial){disposeActor(b);return}slots.victim=b;
  $('height').value=a.targetH;$('heightLabel').textContent=a.targetH.toFixed(2)+' m';$('variant').value=a.r.variant||'original';$('weapon').value='none';$('gripStatus').textContent=a.r.fixed?'Integrated sword — no external weapon added.':'Select a weapon to adjust the grip.';
  setStatus(a.r.label+'\n'+a.bones.size+' mapped joints · '+a.clips.size+' native clips');phase.textContent='Ready • choose motion or load approved pack';syncButtons()
 }catch(e){if(s===serial)setStatus('Model load failed: '+e.message)}
}
function play(a,clip,loop=false){if(!clip)throw Error('No animation clip');if(a.side==='fighter'&&a.id==='skeleton'&&gearId==='hammer'&&clipCategory(clip.name)==='attack')clip=hammerAttackClip(a,clip);restoreIdle(a);a.mixer.stopAllAction();a.rest();a.action=a.mixer.clipAction(clip).reset();a.action.setLoop(loop?T.LoopRepeat:T.LoopOnce,loop?Infinity:1);a.action.clampWhenFinished=!loop;a.action.play();a.mixer.update(0);a.state=clip.name;a.action.timeScale=['walk','run'].includes(clipCategory(clip.name))?1.25:1;a.groundSettled=false;if($('ground').checked){flattenIdle(a);floorActor(a,true);}return a.action}
function resetActor(a){if(!a)return;restoreIdle(a);a.groundSettled=false;a.mixer.stopAllAction();a.rest();a.action=null;a.state='rest';a.parent.position.x=a.side==='fighter'?-1.6:1.6;const native=a.clips.get('idle')||[...a.derived.values()].find(c=>clipCategory(c.name)==='idle');if(native)play(a,native,true);if($('ground').checked)floorActor(a,true);else a.ground.position.y=a.restGround??0;}
async function retarget(a,entry){
 const ck=packEpoch+':'+entry.label;if(a.derived.has(ck))return a.derived.get(ck);
 const {obj,clip}=await fileClip(entry);const src=mapBones(obj,'auto'),target=a.bones,missing=required.filter(k=>!src.has(k)||!refRest.has(k)||!target.has(k));if(missing.length)throw Error('Rig mapping incomplete: '+missing.join(', '));
 // Use the same world-rest delta method as the original runtime (V59), but account for differing facing axes.
 restoreIdle(a);const saved=poseSnapshot(a.model);const qOrient=a.orient.quaternion.clone(),sOrient=a.orient.scale.clone();
 a.mixer.stopAllAction();a.rest();a.orient.quaternion.identity();a.orient.scale.setScalar(1);a.model.updateWorldMatrix(true,true);
 try{
 const targetYaw=orientation(target);const align=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),refYaw-targetYaw),inv=align.clone().invert();
 const pairs=[...target].filter(([k])=>src.has(k)&&refRest.has(k)).map(([k,n])=>({n,b:src.get(k),sr:refRest.get(k).clone(),tr:wq(n),values:[]})).sort((a,b)=>depth(a.n)-depth(b.n));
 obj.updateMatrixWorld(true);const sm=new T.AnimationMixer(obj),sa=sm.clipAction(clip).setLoop(T.LoopOnce,1);sa.clampWhenFinished=true;sa.play();const ts=[],count=Math.max(1,Math.ceil(clip.duration*24));
 for(let i=0;i<=count;i++){
  const t=i*clip.duration/count;ts.push(t);sm.setTime(Math.min(t,clip.duration-.00001));obj.updateMatrixWorld(true);
  for(const p of pairs){const delta=wq(p.b).multiply(p.sr.clone().invert());const q=align.clone().multiply(delta).multiply(inv).multiply(p.tr);if(p.n.parent)q.premultiply(wq(p.n.parent).invert());q.normalize();if(!Number.isFinite(q.x+q.y+q.z+q.w))throw Error('Invalid quaternion');p.n.quaternion.copy(q);p.n.updateWorldMatrix(false,true);p.values.push(...q.toArray())}
 }
 sm.stopAllAction();sm.uncacheRoot(obj);
 const result=new T.AnimationClip(entry.label,clip.duration,pairs.map(p=>new T.QuaternionKeyframeTrack(p.n.name+'.quaternion',ts,p.values)));a.derived.set(ck,result);return result
 }finally{a.orient.quaternion.copy(qOrient);a.orient.scale.copy(sOrient);saved();a.orient.updateWorldMatrix(true,true);}
}
function nativeClip(a,cat){return a.clips.get(cat)||[...a.clips.values()].find(c=>clipCategory(c.name)===cat)}
async function obtain(a,cat,{specific=true}={}){
 const nc=nativeClip(a,cat);if(nc&&!['attack','death','block'].includes(cat)&&(!specific||!$('clip').value||clipCategory($('clip').value)!==cat))return nc;
 await ensurePack();
 let pool=entries.filter(e=>clipCategory(e.label)===cat);
 if(cat==='walk'||cat==='run'){const forward=pool.filter(e=>!/backwards|backward/.test(e.label));if(forward.length)pool=forward;}
 if(specific&&$('clip').value){const e=pool.find(e=>e.label===$('clip').value);if(e){a.last[cat]=e.label;return retarget(a,e)}}
 
 if(cat==='attack'&&$('attackStyle').value!=='all'){const preferred=pool.filter(e=>$('attackStyle').value==='two'?/two.hand/i.test(e.label):/shield|one.hand/i.test(e.label));if(preferred.length)pool=preferred}
 if(!pool.length)throw Error('No approved '+cat+' clip in source pack');
 const e=drawShuffled(pool,a.last[cat],a.bags??=new Map(),cat);a.last[cat]=e.label;return retarget(a,e)
}
function syncButtons(){for(const b of buttons)b.disabled=locked||!slots.fighter;$('cycle').disabled=locked||!slots.fighter||!slots.victim}
function log(s){events.textContent=(events.textContent+'\n'+s).trim().split('\n').slice(-5).join('\n')}
const audioFiles={step:['754784.mp3','754785.mp3','754786.mp3','754787.mp3'],clash:['334169.mp3','275159.mp3','729183.mp3'],hit:['209401.mp3','536258.mp3'],death:['607202.mp3','318321.mp3']};
let context=null,decoded=new Map(),audioPromise=null,lastAudio={};
async function preloadAudio(){
 if(!$('sound').checked)return;try{context??=new (window.AudioContext||window.webkitAudioContext)();await context.resume()}catch(e){$('audioStatus').textContent='Audio unlock failed: '+e.message;return}
 if(audioPromise)return audioPromise;if(decoded.size===Object.values(audioFiles).flat().length)return;
 $('audioStatus').textContent='Decoding sounds…';
 audioPromise=Promise.allSettled(Object.values(audioFiles).flat().filter(f=>!decoded.has(f)).map(async f=>{let error;for(const path of ['../sound-lav-v2-1/assets/','../sound-lab-v2-1/assets/'])try{const r=await fetch(path+f);if(!r.ok)throw Error('HTTP '+r.status);decoded.set(f,await context.decodeAudioData(await r.arrayBuffer()));return}catch(e){error=e}throw error})).then(()=>{$('audioStatus').textContent=decoded.size+'/'+Object.values(audioFiles).flat().length+' sounds decoded; '+(decoded.size===0?'check asset folder':'ready; unavailable cues stay silent')}).finally(()=>audioPromise=null);return audioPromise
}
function cue(kind,t){log(t.toFixed(2)+'s · '+kind);if(!$('sound').checked||!context||context.state!=='running')return;const files=(audioFiles[kind]||[]).filter(f=>decoded.has(f));const alt=files.filter(f=>f!==lastAudio[kind]);const pool=alt.length?alt:files;if(!pool.length)return;const f=pool[Math.floor(Math.random()*pool.length)];lastAudio[kind]=f;const source=context.createBufferSource(),gain=context.createGain();source.buffer=decoded.get(f);gain.gain.value=.65;source.connect(gain);gain.connect(context.destination);source.start()}
function simpleTick(dt){const a=slots.fighter;if(!a||!playing)return;elapsed+=dt;if(a.action){const d=a.action.getClip().duration;fill.style.width=100*Math.min(1,elapsed/d)+'%';if(!['idle','walk','run'].includes(mode)&&elapsed>=d){playing=false;phase.textContent='Finished • '+a.state}}
 if(mode==='attack'&&elapsed>=a.contactTime&&!a.cued){a.cued=true;cue('clash',a.contactTime)}
 if(mode==='death'&&elapsed>=.2&&!a.cued){a.cued=true;cue('death',.2)}
}
async function single(cat){
 stop();const my=token,a=slots.fighter;if(!a)return;locked=true;syncButtons();events.textContent='';phase.textContent='Preparing '+cat+'…';
 try{if(['attack','hit','death'].includes(cat))await preloadAudio();const c=await obtain(a,cat);if(my!==token)return;resetActor(a);play(a,c,['idle','walk','run'].includes(cat));a.cued=false;a.contactTime=Math.min(+$('contactTime').value,c.duration*.92);mode=cat;elapsed=0;playing=true;phase.textContent='Playing '+c.name;setStatus(a.r.label+'\n'+(a.clips.has(c.name.toLowerCase())?'Native clip':'Approved-source retarget candidate')+' · '+c.duration.toFixed(2)+'s');}
 catch(e){if(my===token){resetActor(a);phase.textContent='Motion unavailable';setStatus(e.message)}}finally{if(my===token){locked=false;syncButtons()}}
}
async function battle(){
 stop();const my=token,a=slots.fighter,b=slots.victim;if(!a||!b)return;locked=true;syncButtons();events.textContent='';phase.textContent='Preparing battle clips & audio…';
 try{await preloadAudio();const fatal=$('fatal').checked,kind=fatal?'death':$('defenderReaction').value;const walk=await obtain(a,'walk',{specific:false}),attack=await obtain(a,'attack'),reaction=await obtain(b,kind,{specific:false});if(my!==token)return;
 resetActor(a);resetActor(b);play(a,walk,true);const approachDistance=1+(a.r.extraReach||0),stepTime=.6*approachDistance,hitTime=Math.min(+$('contactTime').value,attack.duration*.92),reactionTime=kind==='block'?Math.max(0,hitTime-.10):hitTime,attackEnd=Math.max(attack.duration,reactionTime+reaction.duration,reactionTime+.2,hitTime);
 cycle={a,b,walk,attack,reaction,approachDistance,stepTime,hitTime,reactionTime,attackEnd,fatal,kind,stage:'approach',t:0,fired:new Set()};
 phase.textContent='Approach';setStatus('Battle cycle · '+attack.name+'\nReaction · '+reaction.name);playing=true;
 }catch(e){if(my===token){resetActor(a);resetActor(b);setStatus(e.message);phase.textContent='Battle unavailable — missing compatible clips'}}finally{if(my===token){locked=false;syncButtons()}}
}
function cycleTick(dt){const c=cycle;if(!c)return;c.t+=dt;const fire=(key,at,kind)=>{if(c.t>=at&&!c.fired.has(key)){c.fired.add(key);cue(kind,at)}};
 if(c.stage==='approach'){c.a.parent.position.x=-1.6+Math.min(1,c.t/c.stepTime)*c.approachDistance;fire('step1',.11,'step');fire('step2',.42,'step');if(c.approachDistance>1)fire('halfStep',.72,'step');fill.style.width=(Math.min(1,c.t/c.stepTime)*22)+'%';if(c.t>=c.stepTime){c.stage='attack';c.t=0;c.fired.clear();play(c.a,c.attack);phase.textContent='Attack phase';}}
 else if(c.stage==='attack'){
  fire('clang',c.hitTime,'clash');
  if(c.t>=c.reactionTime&&!c.fired.has('reaction')){c.fired.add('reaction');play(c.b,c.reaction);phase.textContent=c.fatal?'Defender death':c.kind==='block'?'Defender block':'Defender hit';if(c.kind==='hit')cue('hit',c.reactionTime)}
  if(c.fatal)fire('death',c.reactionTime+.2,'death');
  fill.style.width=(22+Math.min(1,c.t/c.attackEnd)*60)+'%';if(c.t>=c.attackEnd){c.stage='return';c.t=0;c.fired.clear();play(c.a,c.walk,true);phase.textContent='Return';}}
 else if(c.stage==='return'){c.a.parent.position.x=-1.6+c.approachDistance*(1-Math.min(1,c.t/c.stepTime));fire('step3',.11,'step');fire('step4',.42,'step');if(c.approachDistance>1)fire('halfStepReturn',.72,'step');fill.style.width=(82+Math.min(1,c.t/c.stepTime)*18)+'%';if(c.t>=c.stepTime){resetActor(c.a);if(!c.fatal)resetActor(c.b);cycle=null;playing=false;phase.textContent='Battle complete'+(c.fatal?' · defender remains down':'');fill.style.width='100%'}}
}
const weaponFiles={sword:['15th_century_long_sword.glb',1.15,.18],axe:['axe_-_game_ready_asset.glb',1.15,.33],hammer:['boss_war_hammer.glb',1.28,.30],staff:['staff-pack-twisted-root-staff.glb',1.6,.47]};
// Geometry-measured shaft anchors for these specific assets, in fractions of
// their original length from the bounding-box centre (X/Z) and bottom (Y).
// The wide axe blade and hammer head skew the bounds far away from the grip.
const shaftProfiles={
 axe:{offsetX:.0003,offsetZ:.1716,axis:[0,1,-.05]},
 hammer:{offsetX:.0008,offsetZ:.1390,axis:[0,1,-.74]}
};
function placeWeaponGrip(id,axisGroup,bb,h,anchor){
 const c=bb.getCenter(new T.Vector3()),p=shaftProfiles[id];
 if(!p){
  // Preserve approved sword/staff transforms exactly as in V4.
  axisGroup.position.sub(c);axisGroup.position.y+=h/2-h*anchor;return;
 }
 const contact=new T.Vector3(c.x+h*p.offsetX,bb.min.y+h*anchor,c.z+h*p.offsetZ);
 const correction=new T.Quaternion().setFromUnitVectors(new T.Vector3(...p.axis).normalize(),new T.Vector3(0,1,0));
 // Rotate about the measured grip, not the weapon's bounding-box centre.
 axisGroup.quaternion.premultiply(correction);
 axisGroup.position.copy(contact.applyQuaternion(correction).negate());
}
 // Local wrist axes measured on each actual GLB. Offsets are in rest metres, not bone units.
 const gripProfiles={
  aldric:{p:[.001,.075,.025],axis:[1,0,0],palm:[0,1,0]},
  malrik:{p:[.025,.080,.005],axis:[0,0,1],palm:[0,1,0]},
  guardian:{p:[.030,.110,.007],axis:[0,0,-1],palm:[0,1,0]},
  firstborn:{p:[.016,.105,.016],axis:[0,0,-1],palm:[0,1,0]},
  skeleton:{p:[-.034,-.020,.075],axis:[0,-1,0],palm:[0,0,1]}
 };
 function baseGrip(a){
  const p=gripProfiles[a.id]||{p:[0,.075,0],axis:[0,1,0],palm:[0,0,1]};
  const y=new T.Vector3(...p.axis).normalize(),x=new T.Vector3(...p.palm).normalize();
  x.addScaledVector(y,-x.dot(y)).normalize();const z=new T.Vector3().crossVectors(x,y).normalize();
  return {offset:new T.Vector3(...p.p).multiplyScalar(a.orient.scale.x),rotation:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
 }
 // V6: measured edge-facing twist about the existing shaft/palm contact.
 // Negative Z is the axe cutting edge in the calibrated asset space.
 const axeEdgeTwist={aldric:-110,malrik:-79,guardian:-50,firstborn:-65,skeleton:-110};
 // Skeleton/warhammer: only the right upper arm animation track is corrected.
 // All hand/forearm tracks and the fixed V5 weapon-to-hand transform are retained.
 const skeletonHammerArmTracks={"warrior-sword-and-shield-slash-cross-body-attack":{"duration":1.6666666269302368,"bone":"r_humerus59_59","values":[0.7004838,-0.1336997,-0.3306048,-0.6181806,0.7052486,-0.1321835,-0.3354803,-0.6104137,0.7317204,-0.2013033,-0.3016272,-0.5771337,0.7363258,-0.2037504,-0.3026504,-0.5698358,0.7407112,-0.2100166,-0.2991612,-0.5636865,0.7449506,-0.2162918,-0.2957304,-0.5575033,0.7465929,-0.2257829,-0.2889157,-0.5551116,0.7480775,-0.2352366,-0.2820976,-0.5526887,0.7501163,-0.2460107,-0.2717483,-0.5504154,0.7525912,-0.2579228,-0.2578528,-0.5482648,0.7547684,-0.269547,-0.2439225,-0.5460502,0.7564489,-0.2780266,-0.2213248,-0.5490917,0.7576865,-0.2862576,-0.1985695,-0.5518495,0.755898,-0.294357,-0.1741184,-0.5582607,0.7509237,-0.3023355,-0.1479677,-0.5681658,0.7334389,-0.2373662,-0.1316023,-0.6232219,0.7203483,-0.2465325,-0.0959515,-0.6411812,0.7059258,-0.255243,-0.0601233,-0.6579551,0.6934333,-0.2625495,-0.0169856,-0.6707678,0.6824206,-0.2682582,0.0333878,-0.6791354,0.6695234,-0.2732261,0.0836689,-0.6856278,0.6450879,-0.290712,0.0628276,-0.7038471,0.6355908,-0.2965618,0.1246787,-0.7018053,0.6188279,-0.3886234,0.1830134,-0.6576701,0.6152587,-0.4063752,0.2266876,-0.63634,0.6045775,-0.4741688,0.3504558,-0.5355658,0.6061251,-0.4485439,0.4505663,-0.4779234,0.5840119,-0.4794553,0.5452536,-0.3629754,0.5710114,-0.4714627,0.5718182,-0.3531186,0.5604443,-0.4584419,0.5947217,-0.3493411,0.5497515,-0.4446662,0.616748,-0.3459293,0.5805906,-0.4436024,0.570414,-0.3751791,0.6385352,-0.3403272,0.5518758,-0.4145881,0.6798466,-0.3034694,0.5429372,-0.3885025,0.7500698,-0.2960249,0.422905,-0.4134198,0.8028576,-0.2360987,0.3452826,-0.4248024,0.8169652,-0.2187726,0.339341,-0.4117695,0.8304973,-0.2012923,0.3331605,-0.3984467,0.8277253,-0.1791804,0.3392734,-0.4094616,0.8074376,-0.1521953,0.3571716,-0.4441954,0.7849968,-0.1248044,0.3741175,-0.4777447,0.7578682,-0.1080932,0.3967378,-0.5065084,0.7289555,-0.0911276,0.4184241,-0.5340795,0.7064525,-0.0918172,0.4177399,-0.5639041,0.6905203,-0.110175,0.3947505,-0.5959994,0.6731039,-0.128296,0.3709125,-0.6268135,0.6745563,-0.2173258,0.2997139,-0.6386821,0.6671461,-0.3035002,0.2245774,-0.6421594,0.6769715,-0.3822751,0.1434246,-0.6123763,0.7019089,-0.4514622,0.0569439,-0.5479628,0.714888,-0.5129579,-0.0305069,-0.4742137,0.7190148,-0.5271368,-0.0906528,-0.4437641,0.719717,-0.5388051,-0.150367,-0.411201,0.7160353,-0.5461309,-0.2027137,-0.3846319,0.7092077,-0.5500128,-0.2478025,-0.3648345,0.7006166,-0.5525271,-0.292275,-0.3441299,0.6941902,-0.5548515,-0.3131201,-0.3349561,0.6873714,-0.5568621,-0.3337881,-0.3255929,0.6817249,-0.5590185,-0.3479759,-0.3188452,0.677491,-0.561514,-0.3557972,-0.3148276,0.6731883,-0.5639525,-0.3635823,-0.310778,0.6683962,-0.5669318,-0.3631656,-0.3161418,0.6635634,-0.5698766,-0.3627268,-0.3214864,0.6575154,-0.571877,-0.3624209,-0.3305771,0.6501748,-0.5728651,-0.3622051,-0.3433741,0.642692,-0.573728,-0.36191,-0.356096,0.6347835,-0.5698114,-0.3671283,-0.3709202,0.6266687,-0.5657097,-0.3722272,-0.385624,0.6184618,-0.5553537,-0.3843455,-0.4017037,0.6098459,-0.5384605,-0.4032784,-0.4189448,0.6006108,-0.5210206,-0.4218019,-0.4357606,0.6008045,-0.5053224,-0.4242116,-0.4513622,0.6007003,-0.4893736,-0.4264109,-0.4667401,0.6037177,-0.4739243,-0.4234949,-0.4812201,0.6108593,-0.4117268,-0.4849394,-0.4713446,0.6171871,-0.353281,-0.5429156,-0.4466713,0.6403906,-0.3443762,-0.5993304,-0.3348254,0.6308049,-0.3645816,-0.6468881,-0.2251694,0.6219559,-0.4309994,-0.6292545,-0.1773391,0.6219678,-0.428109,-0.6265208,-0.1932628,0.5872137,-0.4022558,-0.6831347,-0.1633931,0.6226946,-0.4185987,-0.6192729,-0.2313606,0.6232341,-0.4143896,-0.6135039,-0.2519393,0.6326353,-0.336285,-0.6274927,-0.3048573,0.6300052,-0.3370636,-0.6224772,-0.3193803,0.6620548,-0.3368384,-0.5508057,-0.3805737,0.6608407,-0.3353138,-0.5438358,-0.3938235,0.6541976,-0.2556552,-0.5638789,-0.4344037,0.6782913,-0.2407851,-0.4901697,-0.4916066,0.677033,-0.236339,-0.4840561,-0.5014578,0.6967735,-0.2078513,-0.4074212,-0.5525509,0.7117079,-0.1760959,-0.3299231,-0.5946535,0.7109096,-0.16969,-0.3255658,-0.5998498,0.7111168,-0.1678011,-0.3213502,-0.6024033,0.7123664,-0.1704749,-0.317289,-0.602329,0.7135967,-0.1731272,-0.3131929,-0.6022599,0.689854,-0.1103049,-0.3477027,-0.6253297,0.6928234,-0.1164982,-0.3434426,-0.6232745,0.695549,-0.1224164,-0.3391743,-0.6214391,0.6980363,-0.1280602,-0.3349007,-0.6198286,0.700481,-0.133693,-0.3306099,-0.6181825]},"warrior-sword-and-shield-cross-body-slash-alternative":{"duration":1.2999999523162842,"bone":"r_humerus59_59","values":[0.3829152,-0.4357971,-0.431869,-0.6906128,0.3907843,-0.4391919,-0.4258668,-0.6877759,0.3986074,-0.4425351,-0.4198145,-0.6848581,0.4082363,-0.4446015,-0.4131599,-0.6818882,0.4192374,-0.4456403,-0.4060056,-0.6788256,0.4303254,-0.446372,-0.3986594,-0.6757535,0.4424702,-0.4454321,-0.3904068,-0.6733446,0.4545165,-0.4443932,-0.3820675,-0.670786,0.462788,-0.4476517,-0.3746543,-0.6671351,0.4693204,-0.4528417,-0.3676447,-0.6629556,0.4727597,-0.461749,-0.3618224,-0.657549,0.4669336,-0.4818172,-0.3595754,-0.6484834,0.4608628,-0.5016329,-0.3571401,-0.6390781,0.4461033,-0.530381,-0.3573005,-0.6261183,0.428799,-0.5605407,-0.3576257,-0.6115794,0.4093244,-0.591265,-0.3560013,-0.5967599,0.3865653,-0.6232682,-0.3513799,-0.5819246,0.3631168,-0.6541596,-0.3461317,-0.5660515,0.3424384,-0.6805992,-0.3334615,-0.5552694,0.321509,-0.7058684,-0.3198712,-0.5441178,0.3097405,-0.7248489,-0.3079067,-0.5327742,0.3073767,-0.7380487,-0.2978095,-0.5216447,0.3060396,-0.7505693,-0.2888201,-0.5094786,0.3217524,-0.7568533,-0.2980507,-0.4845764,0.3371461,-0.7623867,-0.3069858,-0.4591936,0.3434647,-0.7721663,-0.3134047,-0.4330921,0.3035603,-0.7875451,-0.3868981,-0.3713944,0.2621744,-0.7911229,-0.4540569,-0.3149945,0.2466499,-0.7911458,-0.4964244,-0.2584861,0.2507868,-0.7888331,-0.5291609,-0.186647,0.3148197,-0.7408196,-0.5694498,-0.166739,0.4386501,-0.7042712,-0.4881205,-0.2707888,0.5502577,-0.722003,-0.2690859,-0.3217466,0.5676593,-0.7134002,-0.0784893,-0.4033144,0.5107773,-0.7016617,0.0258707,-0.4960929,0.4243934,-0.6840495,0.0230458,-0.5928199,0.3813145,-0.6722237,0.0162227,-0.6343906,0.3272025,-0.651717,-0.0038298,-0.6842433,0.2502944,-0.6170738,-0.0179079,-0.745823,0.2044183,-0.5400878,-0.1289824,-0.8061525,0.2139308,-0.4446878,-0.1424169,-0.8580232,0.1684585,-0.3641109,-0.0032618,-0.9159882,0.1239167,-0.2406677,0.1573519,-0.9497179,0.122971,-0.0759055,0.3177043,-0.9371128,0.192288,0.0538316,0.370606,-0.9070715,0.310557,0.1252928,0.4112415,-0.8477833,0.4827692,0.0937219,0.4398502,-0.7514532,0.596289,0.0080222,0.4684662,-0.6518547,0.6745874,-0.0927341,0.4895783,-0.5446516,0.7200596,-0.1931227,0.4972826,-0.4437655,0.7304394,-0.3096432,0.4343267,-0.426544,0.7494078,-0.3871971,0.4107109,-0.3460967,0.7627313,-0.3742086,0.3954864,-0.3489977,0.7734376,-0.3569233,0.3805615,-0.3599626,0.7792744,-0.3377076,0.3630012,-0.3832951,0.7762244,-0.3149746,0.3407218,-0.4268201,0.7709102,-0.2913228,0.3174485,-0.4691001,0.7567811,-0.2842641,0.2710351,-0.5225095,0.7381261,-0.2768334,0.2216784,-0.5739267,0.7145125,-0.2786042,0.1628206,-0.6207584,0.6850882,-0.2891792,0.0945752,-0.6618799,0.6507849,-0.298602,0.0252306,-0.697624,0.6135574,-0.3201953,-0.050387,-0.7200579,0.5713764,-0.3392035,-0.1255979,-0.7366784,0.5310262,-0.3590606,-0.1950286,-0.7423278,0.4910342,-0.3787066,-0.2603245,-0.7400661,0.4518816,-0.3946452,-0.3195716,-0.7334386,0.4279004,-0.4032659,-0.3584642,-0.7251077,0.4029645,-0.4109868,-0.3965569,-0.7151588,0.3902604,-0.4111113,-0.4173969,-0.7102564,0.3817156,-0.4087797,-0.4325497,-0.7071726,0.3751939,-0.4063397,-0.4439752,-0.7049848,0.3733429,-0.4038966,-0.4474487,-0.7051753,0.3714839,-0.4014448,-0.4509126,-0.7053507,0.3719186,-0.4044079,-0.449895,-0.7040776,0.3726748,-0.4081379,-0.4482297,-0.7025859,0.3748896,-0.4148542,-0.4445583,-0.6998011,0.3789365,-0.4253619,-0.4382567,-0.6952736,0.3829102,-0.4357839,-0.4318771,-0.6906188]},"warrior-sword-and-shield-overhead-strike":{"duration":1.5,"bone":"r_humerus59_59","values":[0.7004838,-0.1336997,-0.3306049,-0.6181806,0.6998423,-0.15657,-0.3281872,-0.6148169,0.6988224,-0.1793557,-0.3255921,-0.6111208,0.6839217,-0.2259013,-0.3933594,-0.5713914,0.6866752,-0.2463634,-0.3832882,-0.566456,0.6891685,-0.2666182,-0.3729879,-0.5611074,0.6896629,-0.3668288,-0.4066448,-0.4737528,0.7024046,-0.4461399,-0.3649473,-0.4176127,0.6693758,-0.4762867,-0.4305602,-0.3737711,0.6668708,-0.4914217,-0.4258422,-0.3639321,0.6640726,-0.5065755,-0.4207998,-0.3540006,0.6277783,-0.5440302,-0.4289904,-0.3548136,0.629806,-0.5703973,-0.3636592,-0.3817633,0.5997139,-0.5470907,-0.3980557,-0.4273017,0.5977601,-0.5213097,-0.346871,-0.5005993,0.5618874,-0.5683173,-0.3432629,-0.4934254,0.5757491,-0.6009575,-0.2619367,-0.4886228,0.5522512,-0.6417686,-0.2570865,-0.4658951,0.5306188,-0.676156,-0.2548768,-0.4430515,0.5113347,-0.7045712,-0.2555184,-0.4205076,0.4911876,-0.7317971,-0.2557287,-0.3972539,0.4873106,-0.7436587,-0.2633455,-0.3743652,0.4830741,-0.7549717,-0.2707681,-0.3512004,0.4764897,-0.7644201,-0.2761243,-0.3352235,0.4677448,-0.7722915,-0.2795167,-0.3265747,0.4588948,-0.7799893,-0.2828463,-0.3178525,0.433101,-0.7976878,-0.2629719,-0.3270527,0.4066756,-0.8142231,-0.242714,-0.3357761,0.3817869,-0.8238009,-0.2288355,-0.3510345,0.321838,-0.7992649,-0.2520356,-0.4405383,0.2632464,-0.7614584,-0.2742393,-0.5250479,0.1463436,-0.7436154,-0.3197626,-0.5686578,0.0422542,-0.7045551,-0.3746488,-0.6012113,0.0221351,-0.6252848,-0.4587091,-0.6309635,0.2616983,-0.5937058,-0.3846163,-0.6565804,0.4182876,-0.5650891,-0.2286229,-0.6733805,0.5066774,-0.5622795,-0.1154475,-0.6432664,0.5491635,-0.556338,0.0207166,-0.6232803,0.5168194,-0.5663255,0.1166468,-0.6313214,0.4805547,-0.5271515,0.1368542,-0.6873496,0.4395848,-0.4839108,0.1562556,-0.7403916,0.4258071,-0.4688894,0.1584478,-0.7574466,0.4114675,-0.4426208,0.1559556,-0.7813189,0.4143996,-0.4181994,0.1575204,-0.7928238,0.4351158,-0.4008777,0.1664154,-0.7888455,0.4483007,-0.4185989,0.0913851,-0.7845064,0.480385,-0.4196468,0.1081566,-0.7625149,0.5116068,-0.4199414,0.124734,-0.7391544,0.5396678,-0.4233832,0.1375543,-0.7145518,0.5646757,-0.4300895,0.1466348,-0.6889577,0.5888885,-0.4361903,0.155509,-0.6623936,0.6048033,-0.444082,0.1571252,-0.6421183,0.6202769,-0.4516498,0.1586268,-0.6213747,0.6318223,-0.4569228,0.1570216,-0.6061076,0.6396896,-0.4600839,0.1523746,-0.5965753,0.6474389,-0.4631602,0.1476995,-0.586933,0.6526309,-0.4628984,0.1410961,-0.5830008,0.6577666,-0.4625967,0.1344806,-0.5790184,0.6634706,-0.4603727,0.1271423,-0.5759328,0.6697223,-0.4562126,0.1190782,-0.5737269,0.6758894,-0.4519949,0.110999,-0.5714486,0.6911485,-0.4398941,0.0997794,-0.564669,0.7060267,-0.4275509,0.0885048,-0.5575782,0.7214061,-0.413157,0.0770669,-0.5503956,0.7371922,-0.3966716,0.0654631,-0.5430597,0.7524554,-0.3799049,0.053813,-0.5353386,0.7686925,-0.359794,0.0409199,-0.5272435,0.784238,-0.3393593,0.02799,-0.5186739,0.8004033,-0.3147587,0.013939,-0.5099876,0.8168635,-0.2858944,-0.0012248,-0.5009959,0.832168,-0.2566257,-0.016387,-0.4912953,0.84006,-0.2463872,-0.0346068,-0.4820735,0.8474613,-0.2360049,-0.0528064,-0.4725701,0.8530942,-0.2299644,-0.0717598,-0.4628145,0.8570055,-0.2282829,-0.0914603,-0.4528394,0.8604834,-0.2264859,-0.1111146,-0.4426353,0.851541,-0.292026,-0.1772704,-0.397711,0.8502625,-0.3839061,-0.1804289,-0.3116331,0.8194926,-0.4366441,-0.2588201,-0.2660562,0.8079274,-0.4866917,-0.2239544,-0.2454157,0.7603351,-0.5286163,-0.3152216,-0.2075831,0.7482437,-0.5194664,-0.3435124,-0.2286595,0.7350791,-0.509492,-0.3712772,-0.2494594,0.7210597,-0.4987119,-0.3958665,-0.2732197,0.7445559,-0.4524686,-0.3572979,-0.3365217,0.729949,-0.3732457,-0.4278489,-0.3805358,0.7325109,-0.2559661,-0.4256176,-0.4655736,0.7361653,-0.2070931,-0.3710466,-0.5267803,0.7178759,-0.1946797,-0.3818014,-0.548618,0.7186908,-0.1454552,-0.3213702,-0.5992057,0.7005061,-0.1337135,-0.330594,-0.6181582]},"warrior-sword-and-shield-rising-strike":{"duration":1.6666666269302368,"bone":"r_humerus59_59","values":[0.7004838,-0.1336997,-0.3306048,-0.6181806,0.7052486,-0.1321835,-0.3354803,-0.6104137,0.7317204,-0.2013033,-0.3016272,-0.5771337,0.7363258,-0.2037504,-0.3026504,-0.5698358,0.7407112,-0.2100166,-0.2991612,-0.5636865,0.7449506,-0.2162918,-0.2957304,-0.5575033,0.7465929,-0.2257829,-0.2889157,-0.5551116,0.7480775,-0.2352366,-0.2820976,-0.5526887,0.7501163,-0.2460107,-0.2717483,-0.5504154,0.7525912,-0.2579228,-0.2578528,-0.5482648,0.7547684,-0.269547,-0.2439225,-0.5460502,0.7564489,-0.2780266,-0.2213248,-0.5490917,0.7576865,-0.2862576,-0.1985695,-0.5518495,0.755898,-0.294357,-0.1741184,-0.5582607,0.7509237,-0.3023355,-0.1479677,-0.5681658,0.7334389,-0.2373662,-0.1316023,-0.6232219,0.7203483,-0.2465325,-0.0959515,-0.6411812,0.7059258,-0.255243,-0.0601233,-0.6579551,0.6934333,-0.2625495,-0.0169856,-0.6707678,0.6824206,-0.2682582,0.0333878,-0.6791354,0.6695234,-0.2732261,0.0836689,-0.6856278,0.6450879,-0.290712,0.0628276,-0.7038471,0.6355908,-0.2965618,0.1246787,-0.7018053,0.6188279,-0.3886234,0.1830134,-0.6576701,0.6152587,-0.4063752,0.2266876,-0.63634,0.6045775,-0.4741688,0.3504558,-0.5355658,0.6061251,-0.4485439,0.4505663,-0.4779234,0.5840119,-0.4794553,0.5452536,-0.3629754,0.5710114,-0.4714627,0.5718182,-0.3531186,0.5604443,-0.4584419,0.5947217,-0.3493411,0.5497515,-0.4446662,0.616748,-0.3459293,0.5805906,-0.4436024,0.570414,-0.3751791,0.6385352,-0.3403272,0.5518758,-0.4145881,0.6798466,-0.3034694,0.5429372,-0.3885025,0.7500698,-0.2960249,0.422905,-0.4134198,0.8028576,-0.2360987,0.3452826,-0.4248024,0.8169652,-0.2187726,0.339341,-0.4117695,0.8304973,-0.2012923,0.3331605,-0.3984467,0.8277253,-0.1791804,0.3392734,-0.4094616,0.8074376,-0.1521953,0.3571716,-0.4441954,0.7849968,-0.1248044,0.3741175,-0.4777447,0.7578682,-0.1080932,0.3967378,-0.5065084,0.7289555,-0.0911276,0.4184241,-0.5340795,0.7064525,-0.0918172,0.4177399,-0.5639041,0.6905203,-0.110175,0.3947505,-0.5959994,0.6731039,-0.128296,0.3709125,-0.6268135,0.6745563,-0.2173258,0.2997139,-0.6386821,0.6671461,-0.3035002,0.2245774,-0.6421594,0.6769715,-0.3822751,0.1434246,-0.6123763,0.7019089,-0.4514622,0.0569439,-0.5479628,0.714888,-0.5129579,-0.0305069,-0.4742137,0.7190148,-0.5271368,-0.0906528,-0.4437641,0.719717,-0.5388051,-0.150367,-0.411201,0.7160353,-0.5461309,-0.2027137,-0.3846319,0.7092077,-0.5500128,-0.2478025,-0.3648345,0.7006166,-0.5525271,-0.292275,-0.3441299,0.6941902,-0.5548515,-0.3131201,-0.3349561,0.6873714,-0.5568621,-0.3337881,-0.3255929,0.6817249,-0.5590185,-0.3479759,-0.3188452,0.677491,-0.561514,-0.3557972,-0.3148276,0.6731883,-0.5639525,-0.3635823,-0.310778,0.6683962,-0.5669318,-0.3631656,-0.3161418,0.6635634,-0.5698766,-0.3627268,-0.3214864,0.6575154,-0.571877,-0.3624209,-0.3305771,0.6501748,-0.5728651,-0.3622051,-0.3433741,0.642692,-0.573728,-0.36191,-0.356096,0.6347835,-0.5698114,-0.3671283,-0.3709202,0.6266687,-0.5657097,-0.3722272,-0.385624,0.6184618,-0.5553537,-0.3843455,-0.4017037,0.6098459,-0.5384605,-0.4032784,-0.4189448,0.6006108,-0.5210206,-0.4218019,-0.4357606,0.6008045,-0.5053224,-0.4242116,-0.4513622,0.6007003,-0.4893736,-0.4264109,-0.4667401,0.6037177,-0.4739243,-0.4234949,-0.4812201,0.6108593,-0.4117268,-0.4849394,-0.4713446,0.6171871,-0.353281,-0.5429156,-0.4466713,0.6403906,-0.3443762,-0.5993304,-0.3348254,0.6308049,-0.3645816,-0.6468881,-0.2251694,0.6219559,-0.4309994,-0.6292545,-0.1773391,0.6219678,-0.428109,-0.6265208,-0.1932628,0.5872137,-0.4022558,-0.6831347,-0.1633931,0.6226946,-0.4185987,-0.6192729,-0.2313606,0.6232341,-0.4143896,-0.6135039,-0.2519393,0.6326353,-0.336285,-0.6274927,-0.3048573,0.6300052,-0.3370636,-0.6224772,-0.3193803,0.6620548,-0.3368384,-0.5508057,-0.3805737,0.6608407,-0.3353138,-0.5438358,-0.3938235,0.6541976,-0.2556552,-0.5638789,-0.4344037,0.6782913,-0.2407851,-0.4901697,-0.4916066,0.677033,-0.236339,-0.4840561,-0.5014578,0.6967735,-0.2078513,-0.4074212,-0.5525509,0.7117079,-0.1760959,-0.3299231,-0.5946535,0.7109096,-0.16969,-0.3255658,-0.5998498,0.7111168,-0.1678011,-0.3213502,-0.6024033,0.7123664,-0.1704749,-0.317289,-0.602329,0.7135967,-0.1731272,-0.3131929,-0.6022599,0.689854,-0.1103049,-0.3477027,-0.6253297,0.6928234,-0.1164982,-0.3434426,-0.6232745,0.695549,-0.1224164,-0.3391743,-0.6214391,0.6980363,-0.1280602,-0.3349007,-0.6198286,0.700481,-0.133693,-0.3306099,-0.6181825]},"warrior-two-handed-sword-rising-strike":{"duration":1.8333333730697632,"bone":"r_humerus59_59","values":[0.4870453,-0.1886451,0.1750784,-0.8345942,0.4598458,-0.1484784,0.1545827,-0.8617425,0.4808424,-0.170104,0.1324098,-0.8498958,0.4471843,-0.1357991,0.1197952,-0.8759189,0.4820461,-0.1335429,0.0223329,-0.8656207,0.5001221,-0.1547069,0.0078551,-0.8519871,0.4696241,-0.1129393,0.0167405,-0.8754528,0.4896226,-0.1308404,0.0137132,-0.8619527,0.5107784,-0.1459537,0.0193548,-0.8470114,0.5326202,-0.1593405,0.030502,-0.83066,0.5368976,-0.0640589,-0.005222,-0.8411957,0.5519818,0.0424382,-0.0151776,-0.8326372,0.6019512,0.0801705,-0.053457,-0.7926978,0.641232,0.1142707,-0.0940746,-0.7529367,0.6702077,0.1459666,-0.1377607,-0.714519,0.6887358,0.1309908,-0.1159705,-0.7035874,0.7013127,0.111223,-0.1040695,-0.6963903,0.7137707,0.0916423,-0.0915015,-0.6883027,0.7239398,0.0694213,-0.0907207,-0.6803393,0.732816,0.0458755,-0.0935636,-0.6724002,0.7450657,-0.014949,-0.0204327,-0.6665105,0.750311,0.0103793,0.0794338,-0.6562133,0.7554502,-0.0376026,0.1450996,-0.6378301,0.7736013,-0.1550327,0.1808475,-0.5871968,0.7891829,-0.2593631,0.2207522,-0.5110671,0.8044269,-0.3412804,0.1857366,-0.4493629,0.8070521,-0.4234164,0.1594353,-0.3794283,0.7825802,-0.5086425,0.0674691,-0.3525607,-0.7535048,0.5940072,-0.0692256,0.2731185,-0.7519193,0.6099101,-0.0888682,0.2339435,-0.747907,0.6248427,-0.1124662,0.1937994,-0.7407433,0.6386665,-0.1419884,0.1524592,-0.7314884,0.6506874,-0.1711098,0.1106886,-0.7216916,0.65768,-0.1995133,0.0825391,-0.7107614,0.663313,-0.2275575,0.0552425,-0.7022432,0.6660207,-0.2485354,0.0387423,-0.6974223,0.6662579,-0.2617272,0.0346624,-0.6924521,0.6663525,-0.274863,0.030575,-0.6952761,0.662202,-0.2746541,0.0514283,-0.6977802,0.6577468,-0.2743187,0.0722578,-0.7016771,0.649432,-0.2726979,0.1073461,-0.7056891,0.6367271,-0.2695256,0.154717,-0.7080666,0.6219979,-0.2656451,0.2029606,-0.708962,0.5983127,-0.2600425,0.2679044,-0.7064467,0.571749,-0.2531888,0.3315593,0.7047937,-0.5429077,0.2341021,-0.3920628,0.7024564,-0.5116669,0.2065006,-0.4495659,-0.6976306,0.4798079,-0.1764279,0.5019653,-0.6969418,0.4588265,-0.1363705,0.5339976,-0.6962187,0.4492662,-0.0097536,0.5597716,0.691255,-0.421334,0.0623886,-0.5837395,0.688388,-0.4098987,0.032415,-0.5975401,0.683979,-0.3970973,0.0039089,-0.6119405,0.6759505,-0.3803613,-0.0185737,-0.6309289,0.6671036,-0.363165,-0.0410339,-0.6491534,0.6520141,-0.3302291,-0.074356,-0.6784523,0.6324209,-0.2904562,-0.1113489,-0.7094226,0.607307,-0.2472027,-0.1542772,-0.7390992,0.5029858,-0.2370579,-0.239124,-0.7960079,0.3941392,-0.2409635,-0.3039536,-0.8331885,0.2397277,-0.1901429,-0.3532527,-0.8840751,0.0894591,-0.1513246,-0.3402487,-0.9237579,-0.0207888,-0.1235096,-0.2615809,-0.9570207,0.0118148,0.0227687,-0.2282222,-0.9732711,0.0162717,0.1117182,-0.1438624,-0.9831367,0.0838921,0.1947522,-0.1556084,-0.96479,0.169881,0.2124931,-0.230639,-0.9342338,0.2050571,0.2894186,-0.2702557,-0.89507,0.2183886,0.3514694,-0.3252061,-0.8503039,0.1986385,0.4359095,-0.2806186,-0.8317325,0.1422813,0.5326854,-0.3357896,-0.7637065,0.0901318,0.5323188,-0.4306358,-0.7232328,0.0639497,0.4358925,-0.5536367,-0.7066786,0.0326304,0.3119396,-0.6561907,-0.6863255,0.1168088,0.2212246,-0.635089,-0.7308059,0.2219423,0.1281175,-0.6042073,-0.7544939,0.2622189,0.0118397,-0.6012871,-0.7546887,0.2780755,-0.0253467,-0.5962736,-0.7526549,0.2992735,-0.0649256,-0.5854878,-0.7506158,0.3208029,-0.1033879,-0.5708514,-0.7486823,0.3432743,-0.1416323,-0.5449505,-0.7517526,0.3207254,-0.115756,-0.5560844,-0.7579616,0.3395722,-0.1536601,-0.5276093,-0.7633529,0.2948434,-0.2483596,-0.4979115,-0.7768327,0.3151173,-0.2847185,-0.4649267,-0.7768395,0.2804691,-0.2623287,-0.4820992,-0.787465,0.3001058,-0.2940819,-0.4589672,-0.7828163,0.2607904,-0.3832714,-0.4460261,-0.7656057,0.2828881,-0.4057358,-0.4414599,-0.7486427,0.305327,-0.4255458,-0.437647,-0.7308566,0.3251445,-0.4361062,-0.4455677,-0.7110288,0.3479296,-0.445396,-0.4494944,-0.691753,0.3688719,-0.4485635,-0.4563269,-0.6741588,0.3905081,-0.4480414,-0.4620129,-0.6582601,0.3904055,-0.3455852,-0.5305122,-0.6683646,0.4048688,-0.3419854,-0.5363149,-0.6568816,0.420738,-0.3368668,-0.540129,-0.6463444,0.4327481,-0.3309084,-0.53979,-0.6417596,0.4835127,-0.3352999,-0.4646237,-0.6617509,0.4925484,-0.327434,-0.460066,-0.6622102,0.4992861,-0.3223857,-0.4517678,-0.6653471,0.5059104,-0.3170049,-0.4433684,-0.6685709,0.5111026,-0.3161627,-0.4305231,-0.6733983,0.5158637,-0.3159144,-0.4169448,-0.6784098,0.5202291,-0.3173982,-0.4019891,-0.6833921,0.5241354,-0.3215997,-0.384978,-0.6882206,0.5278228,-0.3257309,-0.3678782,-0.6927973,0.5314568,-0.3337855,-0.348527,-0.6961823,0.5348397,-0.3420513,-0.3289033,-0.6991209,0.5384832,-0.3516846,-0.3083858,-0.7008937,0.5423962,-0.3628294,-0.2867894,-0.7013651,0.5459491,-0.3737971,-0.265011,-0.701416]}};
 const hammerAttackCache=new WeakMap();
 function hammerAttackClip(a,clip){
  const data=skeletonHammerArmTracks[clip.name.toLowerCase()];
  if(!data||Math.abs(data.duration-clip.duration)>.001)return clip;
  const name=a.bones.get('upperarm_r')?.name+'.quaternion';
  const match=clip.tracks.find(t=>t.name===name);
  if(!match||name!==data.bone+'.quaternion')return clip;
  if(hammerAttackCache.has(clip))return hammerAttackCache.get(clip);
  const n=data.values.length/4,times=Array.from({length:n},(_,i)=>clip.duration*i/(n-1));
  const track=new T.QuaternionKeyframeTrack(name,times,data.values);
  const result=new T.AnimationClip(clip.name,clip.duration,clip.tracks.map(t=>t===match?track:t));
  hammerAttackCache.set(clip,result);return result;
 }
 const gearTwistAxis=new T.Vector3(0,1,0);
 function weaponCorrection(a,id,out){
  out.identity();
  if(id==='axe')out.setFromAxisAngle(gearTwistAxis,T.MathUtils.degToRad(axeEdgeTwist[a.id]??0));
  return out;
 }
 const gearCorrection=new T.Quaternion();
 let grip=[0,0,0,0,0,0],gearBase=null,gearId=null,gripStorageKey=null;
 function removeGear(){if(gear){gear.removeFromParent();gear=null;}gearBase=null;gearId=null;gripStorageKey=null;}
 function setGripValues(v){grip=v.slice();for(let i=0;i<6;i++){const s=$('grip'+i);if(s){s.value=v[i];$('gripValue'+i).textContent=String(v[i]);}}updateGear();}
 function rememberGrip(){try{if(gripStorageKey)localStorage.setItem(gripStorageKey,JSON.stringify(grip));}catch{}}
 async function equip(){
  const a=slots.fighter,id=$('weapon').value,seq=++gearToken;removeGear();if(!a||id==='none')return;
  if(a.r.fixed){$('weapon').value='none';$('gripStatus').textContent='This model has a fused sword; no extra weapon permitted.';return}
  if(!a.bones.has('hand_r')){$('gripStatus').textContent='Right-hand bone missing';return}
  try{const [file,len,anchor]=weaponFiles[id],g=await get('equipment-test-models/'+file);if(seq!==gearToken||a!==slots.fighter)return;
   const mesh=clone(g.scene),b=new T.Box3().setFromObject(mesh,true),s=b.getSize(new T.Vector3()),long=s.x>=s.y&&s.x>=s.z?'x':s.z>s.y?'z':'y',axisGroup=new T.Group(),pivot=new T.Group();axisGroup.add(mesh);pivot.add(axisGroup);
   if(long==='x')axisGroup.rotation.z=Math.PI/2;if(long==='z')axisGroup.rotation.x=-Math.PI/2;
   pivot.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(axisGroup,true),c=bb.getCenter(new T.Vector3()),h=bb.max.y-bb.min.y;if(h<.0001)throw Error('Invalid weapon geometry');
   // Center the actual handle location, not the entire weapon, in the palm.
   placeWeaponGrip(id,axisGroup,bb,h,anchor);pivot.scale.setScalar(len/h);
   gear=new T.Group();gear.add(pivot);scene.add(gear);gearId=id;gearBase=baseGrip(a);gripStorageKey=(id==='axe'?'echoes-enemy-grip-v6:':id==='hammer'?'echoes-enemy-grip-v5:':'echoes-enemy-grip-v4:')+a.id+':'+id;
   let saved=null;try{saved=JSON.parse(localStorage.getItem(gripStorageKey)||'null')}catch{};if(!Array.isArray(saved)||saved.length!==6||!saved.every(Number.isFinite))saved=[0,0,0,0,0,0];setGripValues(saved);
   $('gripStatus').textContent='Calibrated palm grip · '+a.bones.get('hand_r').name+'. Fine adjustments are saved per model and weapon.';updateGear()
  }catch(e){$('gripStatus').textContent='Weapon unavailable: '+e.message}
 }
 function updateGear(){const a=slots.fighter;if(!a||!gear||!gearBase)return;const b=a.bones.get('hand_r');if(!b)return;const q=wq(b),base=baseGrip(a);gear.position.copy(wp(b)).add(base.offset.add(new T.Vector3(...grip.slice(0,3))).applyQuaternion(q));gear.quaternion.copy(q).multiply(base.rotation).multiply(weaponCorrection(a,gearId,gearCorrection)).multiply(new T.Quaternion().setFromEuler(new T.Euler(...grip.slice(3).map(T.MathUtils.degToRad))));}
 const names=['X','Y','Z','Pitch','Yaw','Roll'];for(let i=0;i<6;i++){const label=document.createElement('label'),v=document.createElement('span'),slider=document.createElement('input');label.append(names[i]+' ',v);slider.type='range';slider.min=i<3?-.4:-180;slider.max=i<3?.4:180;slider.step=i<3?.005:1;slider.value=0;v.id='gripValue'+i;v.textContent='0';slider.id='grip'+i;slider.oninput=()=>{grip[i]=+slider.value;v.textContent=slider.value;updateGear();rememberGrip()};$('gripSliders').append(label,slider)}
 $('gripReset').onclick=()=>{setGripValues([0,0,0,0,0,0]);rememberGrip()};
 $('gripFlip').onclick=()=>{const v=grip.slice();v[3]=v[3]>=0?v[3]-180:v[3]+180;setGripValues(v);rememberGrip()};
 $('export').onclick=()=>{const a=slots.fighter;const json={lab:'Enemy Combat V7',attackStyle:$('attackStyle').value,model:a?.id,weapon:$('weapon').value,height:+$('height').value,variant:$('variant').value,grip,gripProfile:a?gripProfiles[a.id]:null,weaponShaftProfile:shaftProfiles[$('weapon').value]||null,clip:a?.state,contactTime:+$('contactTime').value,defenderReaction:$('defenderReaction').value,combatApproved:false,approvedV5Except:['battle axe blade direction','skeleton warhammer attack clearance'],axeEdgeTwist:a?axeEdgeTwist[a.id]:null};const url=URL.createObjectURL(new Blob([JSON.stringify(json,null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='enemy-combat-'+(a?.id||'settings')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),500)};
 $('fighter').onchange=$('victim').onchange=loadBoth;$('variant').onchange=()=>slots.fighter&&applyVariant(slots.fighter,$('variant').value);
$('height').oninput=()=>{const a=slots.fighter;if(!a)return;a.groundSettled=false;a.targetH=+$('height').value;a.orient.scale.setScalar(a.targetH/a.baseH);$('heightLabel').textContent=a.targetH.toFixed(2)+' m';floorActor(a,true)};
$('speed').oninput=()=>$('speedLabel').textContent=(+$('speed').value).toFixed(2)+'×';$('contactTime').oninput=()=>$('contactLabel').textContent=(+$('contactTime').value).toFixed(2)+'s';
$('reset').onclick=()=>{stop();for(const a of Object.values(slots))resetActor(a);phase.textContent='Reset';events.textContent=''};$('stop').onclick=()=>{stop();for(const a of Object.values(slots))resetActor(a)};$('camera').onclick=()=>{side=!side;camera()};$('cycle').onclick=battle;
for(const b of buttons)b.onclick=()=>single(b.dataset.motion);
$('loadSource').onclick=()=>ensurePack().catch(e=>setStatus(e.message));$('sourceFile').onchange=()=>{const f=$('sourceFile').files[0];if(f)ensurePack(f).catch(e=>setStatus(e.message))};
$('weapon').onchange=equip;$('audio').onclick=preloadAudio;$('ground').onchange=()=>{for(const a of Object.values(slots)){if(!a)continue;restoreIdle(a);a.groundSettled=false;if($('ground').checked){flattenIdle(a);floorActor(a,true);}else{a.ground.position.y=a.restGround??0;a.parent.updateMatrixWorld(true);}}};
let sample=0;
renderer.setAnimationLoop(()=>{const real=clock.getDelta(),raw=Math.min(real,.06),dt=raw*(+$('speed').value);frames++;clockFrames+=real;if(clockFrames>=1){fps=Math.round(frames/clockFrames);frames=0;clockFrames=0}if(!locked){for(const a of Object.values(slots))if(a?.action){restoreIdle(a);a.mixer.update(dt);}if(cycle)cycleTick(dt);else simpleTick(dt);if($('ground').checked)for(const a of Object.values(slots)){if(!a||a.groundSettled)continue;flattenIdle(a);floorActor(a,false);if(clipCategory(a.state)==='death'&&a.action?.paused)a.groundSettled=true;}sample+=raw;if(sample>=.25){sample=0;$('stats').textContent=fps+' FPS · '+(slots.fighter?slots.fighter.bones.size+' mapped joints':'loading');}}updateGear();controls.update();renderer.render(scene,cam)});
syncButtons();loadBoth();
