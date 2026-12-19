const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const js=read('lab.js'),html=read('index.html'),cfg=read('merchant-profiles.js');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
for(const m of js.matchAll(/\$\('([^']+)'\)/g))assert(ids.includes(m[1]),'Missing '+m[1]);
class V{constructor(x=0,y=0,z=0){Object.assign(this,{x,y,z})}clone(){return new V(this.x,this.y,this.z)}add(v){this.x+=v.x;this.y+=v.y;this.z+=v.z;return this}copy(v){Object.assign(this,v);return this}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z)}lerp(v,f){this.x+=(v.x-this.x)*f;this.y+=(v.y-this.y)*f;this.z+=(v.z-this.z)*f;return this}}
const controls=Object.fromEntries(ids.map(k=>[k,{classList:{toggle(){}}}])),profile={},camera={position:new V(),lookAt(v){this.target=v.clone()},updateProjectionMatrix(){}};
let writes=0;
const env={T:{Vector3:V},profile,shop:'silas',stageReady:true,stageCamera:camera,stageModel:null,localStorage:{getItem(){return '{"silas":{"distance":99},"gilded":{"distance":2.5}}'},setItem(){writes++}},$:id=>controls[id]};
vm.createContext(env);vm.runInContext(cfg+'\n'+js.slice(js.indexOf("const cameraSaveKey="),js.indexOf('function selectMotion(')),env);
for (const key of ['silas','hadrik','nysera','nameless']){
 env.shop=key;
 const p=vm.runInContext('getProfile()',env);
 const expected=vm.runInContext('MerchantProfiles[shop]',env);
 for(const k of ['facing','distance','height','targetX','cameraHeight','orbit','depth','fov'])assert.equal(p[k],expected[k]);
 vm.runInContext("applyPreset('wide');saveCamera();setupTab(true)",env);
 assert.equal(writes,0);assert(controls.cameraPanel.hidden);assert(!controls.assetsPanel.hidden);
 const model=fs.readFileSync(path.join(__dirname,'models',expected.model));assert.equal(model.toString('ascii',0,4),'glTF');assert.equal(model.readUInt32LE(8),model.length);
 const j=JSON.parse(model.toString('utf8',20,20+model.readUInt32LE(12)));
 assert.deepEqual(j.animations.map(a=>a.name),Array.from(expected.clips));assert(j.skins.length);
}
env.shop='silas';
vm.runInContext("var p=getProfile(); p.object={updateMatrixWorld(){},worldToLocal(v){return v},localToWorld(v){return v},rotation:{}};p.rig={traverse(cb){cb({isBone:true,name:'mixamorig:Head',getWorldPosition(v){return v.copy(new T.Vector3(.3,3.2,0))}})}};stageModel=p.object;calibrateHead(p);cameraUpdate();",env);
assert(Math.abs(camera.target.y-(3.2+.14-.475))<.001);assert.equal(camera.target.x,.3);assert(Math.abs(camera.position.z-(-.125+Math.cos(-48*Math.PI/180)*2.375))<.001);
env.shop='gilded';assert.equal(vm.runInContext('getProfile().distance',env),2.5);vm.runInContext("applyPreset('wide');setupTab(true)",env);assert.equal(vm.runInContext('getProfile().distance',env),3.7);assert(writes>0);assert(!controls.cameraPanel.hidden);
assert(js.includes("loader.loadAsync('./models/'+encodeURIComponent(file))"));assert(js.includes('selectMotion(true)'));assert(js.includes('filter(i=>i!==lastClip)'));
console.log('V3: four exact locked profiles, actual embedded GLB clip registers, stale camera storage ignored, unlocked Gilded setup, head-relative camera geometry, DOM IDs and automatic model paths passed.');
