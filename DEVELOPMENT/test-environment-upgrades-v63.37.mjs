import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as T from './three/three.module.js';
import {GLTFLoader} from './three/GLTFLoader.js';
import * as Utils from './three/BufferGeometryUtils.js';
import {buildVaultEnvironment as q4} from './vault-environment.mjs';
import {buildVaultEnvironment as depths} from '../campaign-depths/depths-environment.mjs';
import {wallTorchSites} from '../campaign-furnishings.mjs';
import {secretFireplace,finalThroneFootprint} from '../campaign-environment-upgrades.mjs';
globalThis.self=globalThis;
// The node test checks real mesh geometry and material references without a browser GPU.
globalThis.createImageBitmap=async()=>({width:2,height:2,close(){}});
const dir=new URL('./assets/furnishings/',import.meta.url),m=new T.MeshStandardMaterial();
const files=['iron-knocker','tall-fireplace','secret-fireplace','large-statue-1','large-statue-2','large-statue-3','grand-throne','small-throne','dining-table','candle-holder','lion-statue','hanging-cage','alchemist-workbench','cracked-mirror','broken-pillar','church-pew','medieval-barrel','medieval-goblet','iron-lantern','portcullis'];
const parsed=new Map();
for(const name of files){
 const b=await fs.readFile(new URL(name+'.glb',dir));const gltf=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
 const size=new T.Box3().setFromObject(gltf.scene,true).getSize(new T.Vector3());assert(size.x>0&&size.y>0&&size.z>0,name);parsed.set(name,gltf.scene);console.log(name,size.toArray().map(x=>x.toFixed(3)).join(' '));
}
class LocalLoader{load(url,ok,p,err){const name=new URL(url).pathname.split('/').pop().replace('.glb','');if(parsed.has(name)){queueMicrotask(()=>ok({scene:parsed.get(name)}));return}const stub=new T.Group();stub.add(new T.Mesh(new T.BoxGeometry(1,1,1),m));queueMicrotask(()=>ok({scene:stub}));}}
for(let q=4;q<=12;q++){
 const {data}=await import(q===4?'./quest4-data.mjs':'../campaign-depths/quest-'+q+'-data.mjs');
 const env=(q===4?q4:depths)({T,Utils,GLTFLoader:LocalLoader,scene:new T.Scene(),materials:{stone:m,floor:m},data,loadModels:true});await env.ready;
 const row=env.knockerRows;assert(row.length>=5&&row.length<=8);assert.equal(new Set(row.map(s=>s.room)).size,1);for(let i=1;i<row.length;i++)assert.equal(Math.hypot(row[i].x-row[i-1].x,row[i].z-row[i-1].z)*2,4);
 assert.equal(env.modelStats.failed,0);
 if(q===12)for(const [x,z] of finalThroneFootprint)assert(env.blocked.has(x+','+z));
 const gates=[...env.gates.values()].filter(g=>secretFireplace(q,g.id));for(const g of gates)assert(env.gatesMesh.get(g.id).children.length>=3);
 console.log('Q'+q,'wall',row[0].room,row.length,'actual models loaded',env.modelStats.loaded);
}
