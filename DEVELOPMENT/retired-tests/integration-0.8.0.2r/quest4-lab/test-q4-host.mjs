import "../campaign-balance.js";
import fs from 'node:fs';
import * as Three from './three/three.module.js';
import * as Utils from './three/BufferGeometryUtils.js';
import {buildVaultEnvironment} from './vault-environment.mjs';
import * as Rules from './vault-quest-runtime.mjs';
import assert from 'node:assert/strict';
const noop=()=>{};
const ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:50}),getImageData:()=>({data:new Uint8ClampedArray(16)})},{get:(o,k)=>o[k]??noop});
class Node{
 constructor(tag='div',id=''){this.tagName=tag.toUpperCase();this.id=id;this.children=[];this.childNodes=this.children;this.style={setProperty:noop,removeProperty:noop};this.dataset={};this.hidden=true;this.value=id==='hero'?'0':id==='quality'?'High':'100';this.classList={add:noop,remove:noop,toggle:noop,contains:()=>false};this.clientWidth=800;this.clientHeight=500;this.width=800;this.height=500;this.isConnected=true;this.parentNode=null}
 append(...n){n.forEach(x=>{if(x&&typeof x==='object')x.parentNode=this;this.children.push(x)})}
 after(){} appendChild(n){this.append(n);return n}
 prepend(...n){this.children.unshift(...n)}
 replaceChildren(...n){this.children.length=0;this.append(...n)}
 get firstChild(){return this.children[0]??(this.children[0]=new Node('div'))}
 get firstElementChild(){return this.firstChild}
 get lastElementChild(){return this.children.at(-1)??this.firstChild}
 set innerHTML(v){this._html=v;this.children=[new Node('input')]}
 get innerHTML(){return this._html||''}
 getContext(){return ctx}
 getBoundingClientRect(){return {top:0,bottom:50,left:0,right:100,width:100,height:50}}
 addEventListener(){} removeEventListener(){} setAttribute(){} removeAttribute(){} setPointerCapture(){} blur(){} remove(){this.isConnected=false}
 querySelector(){return new Node('div')} querySelectorAll(){return []} cloneNode(){return new Node(this.tagName)} click(){return this.onclick?.()}
}
const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,new Node('div',id));return elements.get(id)};
for(const k of ['portraits','hero','storyPanel','controls','hud'])get(k);
get('hero').options=Array.from({length:4},(_,i)=>Object.assign(new Node(),{value:String(i)}));for(let i=0;i<4;i++)get('portraits').append(new Node());
globalThis.window=globalThis;globalThis.document={getElementById:get,createElement:t=>new Node(t),createTextNode:t=>Object.assign(new Node(),{textContent:t}),body:new Node('body'),head:new Node('head'),documentElement:new Node('html'),querySelectorAll:()=>[],querySelector:()=>new Node(),addEventListener:noop};
globalThis.innerWidth=960;globalThis.innerHeight=540;globalThis.devicePixelRatio=1;globalThis.location={search:'',href:'http://localhost/quest-4.html',replace:noop};
globalThis.addEventListener=noop;globalThis.removeEventListener=noop;
let callbacks=[];globalThis.requestAnimationFrame=f=>{callbacks.push(f);return callbacks.length};globalThis.cancelAnimationFrame=noop;
globalThis.setInterval=()=>0;
globalThis.fetch=async()=>({ok:false});
globalThis.Audio=class{play(){return Promise.resolve()}pause(){}};
const entry={completedQuest:3,activeQuest:4,entryId:'test',gold:1000,bags:[[],[],[],[]],equip:[{weapon:'starterBarb',shield:'starterShield'},{weapon:'starterSword',shield:'starterShield'},{weapon:'starterSword',shield:'starterShield'},{weapon:'starterStaff'}],owned:['Runeblast','Frostbind','Lifeweave'],starterVersion:5};
const saved=new Map([['echoes-q04-entry-v1',JSON.stringify(entry)],['echoes-q01-dreadfall-v1',JSON.stringify(entry)]]);
globalThis.localStorage={getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,String(v)),removeItem:k=>saved.delete(k)};globalThis.sessionStorage=localStorage;
globalThis.bootReport=noop;globalThis.hudLabUpdate=noop;globalThis.hudDebug=noop;globalThis.hudRecord=noop;globalThis.finishBootSplash=noop;globalThis.bootFail=e=>{throw e};
globalThis.EchoesCampaignMenu={CAM:'echoes-q01-dreadfall-v1',read:(k,d)=>JSON.parse(saved.get(k)||'null')??d,live:()=>null,isOpen:()=>false,install:noop,checkpoint:noop,auto:noop,archive:noop,clearLive:noop};
globalThis.echoesSfx={duckNarration:noop,cue:noop,tick:noop,setBossMusic:noop,settings:()=>({volume:.65,ambient:.25}),set:noop};globalThis.echoesTreasureBusy=()=>false;
class Renderer{constructor(){this.domElement=new Node('canvas');this.capabilities={getMaxAnisotropy:()=>1};this.info={render:{calls:0}}}setPixelRatio(){}setSize(){}initTexture(){}compileAsync(){return Promise.resolve()}render(s,c){s.updateMatrixWorld(true);c.updateMatrixWorld(true)}}
class TextureLoader{loadAsync(){return Promise.resolve(new Three.Texture())}}
const T={...Three,WebGLRenderer:Renderer,TextureLoader};class GLTFLoader{loadAsync(){return Promise.resolve({scene:new Three.Group(),animations:[]})}}
const runtime={installCharacters:async(h,e)=>h.length+e.length,tickCharacters:noop,tickEscapeActor:noop,preloadCombat:async()=>{},refreshInventoryEquipment:noop};
globalThis.__modules={T,Utils,GLTFLoader,runtime,rules:Rules,geometry:{buildVaultEnvironment:opts=>buildVaultEnvironment({...opts,loadModels:false})}};
let source=fs.readFileSync(new URL('../quest-4.html',import.meta.url),'utf8').split('<script type="module">').at(-1).split('</script>')[0];
source=source.replace(/async function moduleAt\(label,url\)\{.*?\n(?=const T=)/s,`async function moduleAt(label,url){const x=globalThis.__modules;if(url.includes('BufferGeometryUtils'))return x.Utils;if(url.includes('vault-environment'))return x.geometry;if(url.includes('vault-quest-runtime'))return x.rules;if(url.includes('hero-runtime'))return x.runtime;if(url.includes('GLTFLoader'))return {GLTFLoader:x.GLTFLoader};return x.T;}\n`);
source=source.replace("const intro=cmRestored?{prepared:Promise.resolve({sceneReady:true,voiceReady:true}),present(){}}:offerIntro();","const intro={prepared:Promise.resolve({sceneReady:true,voiceReady:true}),present(){}};");
source=source.replace("await (async()=>{stage('Preparing textures');","globalThis.__game={q4,heroes,enemies,fixtures,vault,frame,cmSnapshot,cmRestore,walkable,escapeBlockReason,questObjectives,nearbyStoryOptions,runStoryInteraction,scene};await (async()=>{stage('Preparing textures');");
const out=new URL('../.q4-host-test.generated.mjs',import.meta.url);fs.writeFileSync(out,source);
try{await import(out)}finally{fs.unlinkSync(out)}
assert(bootDone);
const game=globalThis.__game;assert.equal(game.heroes.length,4);assert.equal(game.enemies.length,13);assert.equal(game.fixtures.length,6);assert.equal(game.cmSnapshot().quest,4);
game.frame(performance.now()+16);
assert(!game.q4.canEnterBoss());assert(!game.walkable(23,7));
assert(game.cmRestore(game.cmSnapshot()));
game.frame(performance.now()+32);
// Use host save restore to move into a clear room and exercise actual interaction
// handler (not the isolated adapter's direct collect method).
const orig=game.cmSnapshot();
let checkpoint=JSON.parse(JSON.stringify(orig));
checkpoint.heroes[0].x=20;checkpoint.heroes[0].z=39;checkpoint.px=20;checkpoint.pz=39;
checkpoint.visited.push(1);checkpoint.enemies.forEach(e=>{e.hp=0;e.found=false;});
assert(game.cmRestore(checkpoint));
assert(game.nearbyStoryOptions().some(o=>o.id==='bronze'));
game.runStoryInteraction('bronze');
assert.equal(game.q4.progress().keys,1);assert(game.cmSnapshot().actionUsed);
get('story').hidden=true;
const acquired=game.cmSnapshot();assert(acquired.flags.vault.items.includes('bronze'));assert(game.cmRestore(acquired));
assert.equal(game.q4.progress().keys,1);
assert(game.cmRestore(orig));assert.equal(game.q4.progress().keys,0);
console.log('PASS: Quest 4 actual module boot, first frame, runtime state, closed boss, save restore (DOM/GPU/animation mocked)');
process.exit(0);
