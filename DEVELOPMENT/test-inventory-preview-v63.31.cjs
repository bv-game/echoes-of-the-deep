const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'../integration-0.8.0.2r');
async function test(f){
 const s=fs.readFileSync(path.join(root,f),'utf8'),start=s.indexOf('function itemPreview('),end=s.indexOf('\nfunction isPointedPreview',start);assert(start>=0&&end>start);
 let creates=0,cancels=0,removes=0,disposed=0,loadResolvers=[],frames=new Map(),seq=0;
 const point={set(){},lookAt(){}};
 class Node{constructor(){this.position=point;this.children=[];}add(...a){this.children.push(...a)}clear(){this.children=[]}}
 class Camera extends Node{lookAt(){}}
 class Renderer{constructor(){creates++;this.domElement={style:{},addEventListener(){},removeEventListener(){},remove(){removes++}};this.renderLists={dispose(){}}}setPixelRatio(v){assert.equal(v,1)}}
 class Loader{loadAsync(){return new Promise(r=>loadResolvers.push(r))}}
 const panel={hidden:false},host=()=>({style:{},isConnected:true,clientWidth:200,clientHeight:200,append(o){this.canvas=o}});
 const c=vm.createContext({T:{WebGLRenderer:Renderer,Scene:Node,Group:Node,HemisphereLight:Node,DirectionalLight:Node,PerspectiveCamera:Camera},GLTFLoader:Loader,URL,location:{href:'https://example.com/integration-0.8.0.2r/quest-4.html'},previewFiles:{twoGravecleaver:'gravecleaver.glb'},treasurePanel:panel,active:1,console,document:{hidden:false},requestAnimationFrame:fn=>{frames.set(++seq,fn);return seq},cancelAnimationFrame:id=>{frames.delete(id);cancels++},previewUnavailable(){},devicePixelRatio:3});
 vm.runInContext('let previewStop=null,itemPreviewRenderer=null;'+s.slice(start,end),c);
 c.h1=host();c.h2=host();vm.runInContext("itemPreview(h1,'twoGravecleaver');itemPreview(h2,'twoGravecleaver')",c);
 assert.equal(creates,1);assert.equal(c.h2.style.position,'relative');assert.equal(c.h2.style.overflow,'hidden');assert.equal(c.h2.canvas.style.pointerEvents,'none');assert.equal(c.h2.canvas.style.width,'100%');assert.equal(cancels,1);assert.equal(removes,1);
 vm.runInContext('previewStop()',c);assert.equal(frames.size,0);assert.equal(removes,2);
 for(const r of loadResolvers)r({scene:{traverse(fn){fn({isMesh:true,geometry:{dispose(){disposed++}},material:[]})}},animations:[]});
 await new Promise(r=>setImmediate(r));assert.equal(disposed,2);assert.equal(vm.runInContext('previewStop',c),null);
 console.log('PASS contained preview, single renderer, cleanup and late-load disposal:',f);
}
(async()=>{for(const f of ['index.html','quest-2.html','quest-3.html','quest-4.html','campaign-depths-host.mjs'])await test(f);const s=fs.readFileSync(path.join(root,'campaign-balance.js'),'utf8');assert(s.includes('#boardExtras:not([hidden]) #names:not([hidden]){display:inline-block!important}'));console.log('PASS room-name visibility override scoped to active board view')})().catch(e=>{console.error(e);process.exitCode=1});
