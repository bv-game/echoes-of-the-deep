const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const js=fs.readFileSync(path.join(__dirname,'lab.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
for(const m of js.matchAll(/\$\('([^']+)'\)/g))assert(ids.includes(m[1]),'Missing '+m[1]);
class V{constructor(x=0,y=0,z=0){Object.assign(this,{x,y,z})}clone(){return new V(this.x,this.y,this.z)}add(v){this.x+=v.x;this.y+=v.y;this.z+=v.z;return this}copy(v){Object.assign(this,v);return this}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z)}lerp(v,f){this.x+=(v.x-this.x)*f;this.y+=(v.y-this.y)*f;this.z+=(v.z-this.z)*f;return this}}
const controls=Object.fromEntries(ids.map(k=>[k,{}])),profile={},camera={position:new V(),lookAt(v){this.target=v.clone()},updateProjectionMatrix(){}};
const env={T:{Vector3:V},profile,shop:'silas',stageReady:true,stageCamera:camera,stageModel:null,localStorage:{getItem(){return null},setItem(){}},$:id=>controls[id]};
vm.createContext(env);vm.runInContext(js.slice(js.indexOf("const cameraSaveKey="),js.indexOf('function selectMotion()')),env);
vm.runInContext("var p=getProfile(); p.object={updateMatrixWorld(){},worldToLocal(v){return v},localToWorld(v){return v},rotation:{}};p.rig={traverse(cb){cb({isBone:true,name:'mixamorig:Head',getWorldPosition(v){return v.copy(new T.Vector3(.3,3.2,0))}})}};stageModel=p.object;calibrateHead(p);cameraUpdate();",env);
assert(Math.abs(camera.target.y-3.22)<.001);assert.equal(camera.target.x,.3);assert(Math.abs(camera.position.z-1.4)<.001);
vm.runInContext("p.height=1.2;p.targetX=-.2;p.cameraHeight=.5;p.orbit=45;p.distance=2;cameraUpdate();",env);
assert(Math.abs(camera.target.y-4.54)<.001);assert(Math.abs(camera.target.x-.1)<.001);assert(Math.abs(camera.position.y-camera.target.y-.5)<.001);
assert(Math.abs(camera.position.x-camera.target.x-Math.sqrt(2))<.001);assert(Math.abs(camera.position.z-Math.sqrt(2))<.001);
for(const k of ['facing','distance','height','targetX','cameraHeight','orbit','depth','fov'])assert(ids.includes(k)&&ids.includes(k+'Value'));
console.log('Camera checks passed: head above former range, independent aim/elevation, orbit and control IDs.');
