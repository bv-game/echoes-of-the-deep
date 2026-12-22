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
function play(a,clip,loop=false){if(!clip)throw Error('No animation clip');restoreIdle(a);a.mixer.stopAllAction();a.rest();a.action=a.mixer.clipAction(clip).reset();a.action.setLoop(loop?T.LoopRepeat:T.LoopOnce,loop?Infinity:1);a.action.clampWhenFinished=!loop;a.action.play();a.mixer.update(0);a.state=clip.name;a.action.timeScale=['walk','run'].includes(clipCategory(clip.name))?1.25:1;a.groundSettled=false;if($('ground').checked){flattenIdle(a);floorActor(a,true);}return a.action}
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
 // Skeleton + hammer only: sampled from the approved retargeted clips and
 // actual hammer geometry. A smooth attack-specific curve keeps the swing
 // farther from the rib cage without shifting the palm or replacing clips.
 const skeletonHammerCurves={"warrior-sword-and-shield-slash-cross-body-attack":[[0,15],[0,15],[0,15],[0,15],[0,15],[0,15],[0,0],[0,0],[-15,-15],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-45,-30],[-30,-15],[-30,15],[-15,15],[-15,15],[-15,15],[-15,15],[-15,15]],"warrior-sword-and-shield-cross-body-slash-alternative":[[-15,-15],[-15,-15],[-15,-15],[-15,-15],[-15,-15],[-15,-15],[-15,-15],[-15,-15],[-15,-15],[-15,-15],[-30,-15],[-45,-15],[-60,-30],[-75,-45],[-90,-15],[-75,0],[-60,0],[-45,0],[-30,0],[-15,0],[-15,0],[-15,0],[-15,0],[-15,0],[-15,0],[-15,0],[-15,0]],"warrior-sword-and-shield-overhead-strike":[[0,0],[0,0],[-15,0],[-15,-30],[-30,-30],[-30,-15],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-30,0],[-45,15],[-45,30],[-30,30],[-30,30],[-30,30]],"warrior-sword-and-shield-rising-strike":[[0,15],[0,15],[0,15],[0,15],[0,15],[0,15],[0,0],[0,0],[-15,-15],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-30,-30],[-45,-30],[-30,-15],[-30,15],[-15,15],[-15,15],[-15,15],[-15,15],[-15,15]],"warrior-two-handed-sword-rising-strike":[[-30,15],[-30,0],[-45,0],[-60,0],[-60,0],[-60,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,0],[-45,15],[-45,30],[-45,45],[-15,60],[15,45],[0,45],[0,15],[15,0],[30,-15],[45,0],[60,30],[75,45],[60,30],[30,30],[0,30],[-15,30],[-15,15],[-30,15],[-30,15],[-30,15]]};
 const gearTwistAxis=new T.Vector3(0,1,0);
 const swingA=new T.Quaternion(),swingB=new T.Quaternion(),swingEuler=new T.Euler();
 function swingQuaternion(pair,out){
  return out.setFromEuler(swingEuler.set(T.MathUtils.degToRad(pair[0]),0,T.MathUtils.degToRad(pair[1])));
 }
 function weaponCorrection(a,id,out){
  out.identity();
  if(id==='axe')return out.setFromAxisAngle(gearTwistAxis,T.MathUtils.degToRad(axeEdgeTwist[a.id]??0));
  if(id!=='hammer'||a.id!=='skeleton'||!a.action||clipCategory(a.state)!=='attack')return out;
  const c=skeletonHammerCurves[a.state.toLowerCase()];if(!c)return out;
  const u=T.MathUtils.clamp(a.action.time/a.action.getClip().duration,0,1)*(c.length-1);
  const i=Math.floor(u),j=Math.min(i+1,c.length-1);
  return out.copy(swingQuaternion(c[i],swingA)).slerp(swingQuaternion(c[j],swingB),u-i);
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
 $('export').onclick=()=>{const a=slots.fighter;const json={lab:'Enemy Combat V6',attackStyle:$('attackStyle').value,model:a?.id,weapon:$('weapon').value,height:+$('height').value,variant:$('variant').value,grip,gripProfile:a?gripProfiles[a.id]:null,weaponShaftProfile:shaftProfiles[$('weapon').value]||null,clip:a?.state,contactTime:+$('contactTime').value,defenderReaction:$('defenderReaction').value,combatApproved:false,approvedV5Except:['battle axe blade direction','skeleton warhammer attack clearance'],axeEdgeTwist:a?axeEdgeTwist[a.id]:null};const url=URL.createObjectURL(new Blob([JSON.stringify(json,null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='enemy-combat-'+(a?.id||'settings')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),500)};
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
