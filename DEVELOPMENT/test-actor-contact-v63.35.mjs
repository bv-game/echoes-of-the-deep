import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const dir=path.resolve(process.argv[2]||'base/integration-0.8.0.2r');
const T=await import(pathToFileURL(path.join(dir,'quest4-lab/three/three.module.js')));
const {GLTFLoader}=await import(pathToFileURL(path.join(dir,'quest4-lab/three/GLTFLoader.js')));
const {registerActorVisual,placeActorHighlight,groundActorDeath,groundActorGear}=await import(pathToFileURL(path.join(dir,'actor-contact.mjs')));
async function loadGLB(file){
 const b=fs.readFileSync(path.join(dir,file)),n=b.readUInt32LE(12);
 const d=JSON.parse(b.subarray(20,20+n).toString());
 // Texture loading requires a real browser; only material images are omitted
 // from this test. Mesh, bone, skin weights and animation tracks are intact.
 delete d.images;delete d.textures;delete d.samplers;delete d.extensionsUsed;delete d.extensionsRequired;
 d.materials=d.materials.map(()=>({}));
 const txt=Buffer.from(JSON.stringify(d));const pad=(4-txt.length%4)%4;const json=Buffer.concat([txt,Buffer.alloc(pad,32)]);
 const header=Buffer.alloc(20);header.write('glTF',0);header.writeUInt32LE(2,4);header.writeUInt32LE(header.length+json.length+b.length-(20+n),8);header.writeUInt32LE(json.length,12);header.writeUInt32LE(0x4e4f534a,16);
 const bytes=Buffer.concat([header,json,b.subarray(20+n)]);return await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
}
function minY(root){root.updateWorldMatrix(true,false);root.updateMatrixWorld(true);const v=new T.Vector3();let low=Infinity;root.traverse(m=>{if(m.isMesh&&m.visible)for(let i=0;i<m.geometry.attributes.position.count;i++){m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);low=Math.min(low,v.y)}});return low;}
const models=[['ArcaneSentinel','quest4-lab/assets/arcane-sentinel-candidate.glb',2.5],['SentinelFragment','quest4-lab/assets/arcane-sentinel-candidate.glb',1.9],['BlackwaterWraith','enemy-models/blackwater-wraith.glb',2.2],['AshenRevenant','enemy-models/ashen-revenant.glb',1.76]];
for(const [name,file,height] of models){
 const {scene:model,animations}=await loadGLB(file);
 const stage=new T.Group(),parent=new T.Group(),pivot=new T.Group();stage.add(parent);parent.add(pivot);pivot.add(model);parent.position.set(4,.3,-6);parent.rotation.y=.45;parent.scale.setScalar(1.15);
 model.updateMatrixWorld(true);const box=new T.Box3().setFromObject(model,true);const k=height/(box.max.y-box.min.y);model.scale.multiplyScalar(k);model.position.multiplyScalar(k);model.position.y-=box.min.y*k;
 let left,right;model.traverse(n=>{if(n.isBone&&/LeftFoot$/i.test(n.name))left=n;if(n.isBone&&/RightFoot$/i.test(n.name))right=n});
 const a={parent,pivot,enemy:true,entity:{name,model:parent},gear:[]};
 registerActorVisual(a,new Map([['foot_l',left],['foot_r',right]]));
 const marker=new T.Object3D();stage.add(marker);
 const mix=new T.AnimationMixer(model);const clip=animations.find(c=>/death/i.test(c.name))||animations[0];const act=mix.clipAction(clip).play();act.setLoop(T.LoopOnce,1);act.clampWhenFinished=true;
 // Synthetic fall orientations exercise forward, backward and side contacts
 // in addition to native animation samples (including Ashen Revenant death).
 for(const side of [-1,1])for(let i=0;i<=12;i++){
  const t=i/12;mix.setTime(clip.duration*t);
  pivot.rotation.set(side*t*Math.PI/2,.3,t*.18);pivot.position.set(.8*t,1.3*Math.sin(t*4),-.5*t);
  a.contactSettled=false;assert(groundActorDeath(a,{name:'death-test'},i===12));const low=minY(pivot);assert(Math.abs(low-.3)<1e-5,[name,t,low]);
 }
 pivot.rotation.set(0,0,0);pivot.position.set(.85,0,.4);parent.updateMatrixWorld(true);
 placeActorHighlight(a.entity,marker);const expected=left&&right?left.getWorldPosition(new T.Vector3()).add(right.getWorldPosition(new T.Vector3())).multiplyScalar(.5):pivot.getWorldPosition(new T.Vector3());assert(Math.abs(marker.position.x-expected.x)<1e-6);assert(Math.abs(marker.position.z-expected.z)<1e-6);assert(Math.abs(marker.position.y-.36)<1e-6);
 const sword=new T.Mesh(new T.BoxGeometry(.1,2,.1));parent.add(sword);sword.position.y=-1;a.gear=[{o:sword}];groundActorGear(a,{name:'death-test'});assert(Math.abs(minY(sword)-.3)<1e-5);assert.equal(parent.position.y,.3);
 console.log('PASS real model contact and ring tracking:',name,'(26 samples)');
}
// Source-level coverage check for every animation module and page.
for(const f of ['hero-runtime-hud-v46.js','hero-runtime-hud-v47-q03.js','hero-runtime-hud-v47-q04.js','hero-runtime-hud-v47-q09-12.js']){
 const s=fs.readFileSync(path.join(dir,f),'utf8');assert((s.match(/groundActorDeath\(/g)||[]).length>=4);assert((s.match(/groundActorGear\(/g)||[]).length>=4);assert(s.includes('registerActorVisual(a,boneMap'));console.log('PASS all death paths:',f)
}
for(const f of ['index.html','quest-2.html','quest-3.html','quest-4.html','campaign-depths-host.mjs']){const s=fs.readFileSync(path.join(dir,f),'utf8');assert(s.includes("actor-contact.mjs?v=63.35"));assert(s.includes('if(fighting)'));assert(s.includes('syncActorHighlights();renderer.render(scene,camera)'));console.log('PASS render coverage:',f)}
// Native Wizard-style rig: body and both equipment objects share a skinned mesh.
// The staff must never raise the body, even when its far end penetrates the floor.
{
 const parent=new T.Group(),pivot=new T.Group();parent.add(pivot);parent.position.y=.4;
 const body=new T.Bone();body.name='Bip001-Spine';const staff=new T.Bone();staff.name='Bone-WP_0132';staff.position.set(.4,1,0);body.add(staff);
 const g=new T.BufferGeometry(),points=[-.2,0,-.2,.2,0,-.2,0,1.5,.2,.4,1,0,.4,3,0,.4,-1,0];
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute([0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],4));
 g.setAttribute('skinWeight',new T.Float32BufferAttribute(Array.from({length:6},()=>[1,0,0,0]).flat(),4));
 const mesh=new T.SkinnedMesh(g,new T.MeshBasicMaterial());pivot.add(mesh,body);parent.updateMatrixWorld(true);mesh.bind(new T.Skeleton([body,staff]));
 const actor={entity:{name:'Wizard',model:parent},parent,pivot,enemy:false,gear:[]};registerActorVisual(actor,new Map());
 for(const angle of [0,.4,.8,1.2,Math.PI/2]){
  staff.position.set(.4,1,0);staff.quaternion.identity();pivot.rotation.x=angle;pivot.position.y=1;actor.contactSettled=false;
  groundActorDeath(actor,{name:'Wizard_Preist_Death_01'},false);
  let low=Infinity;const v=new T.Vector3();
  for(let i=0;i<3;i++){mesh.getVertexPosition(i,v);v.applyMatrix4(mesh.matrixWorld);low=Math.min(low,v.y)}
  assert(Math.abs(low-.4)<1e-5);const bodyY=pivot.position.y;
  groundActorGear(actor,{name:'Wizard_Preist_Death_01'});assert.equal(pivot.position.y,bodyY);
  assert(minY(mesh)>=.399-1e-5);
 }
 console.log('PASS Wizard-style native weighted staff geometry, hero body grounding and equipment isolation');
}
