const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const file=process.argv[2]||path.join(__dirname,'../integration-0.8.0.2r/dice-overlay.html');
const html=fs.readFileSync(file,'utf8'),launch=html.match(/^function launch\(.*$/m)[0],listener=html.match(/^addEventListener\('message'.*$/m)[0];
const nodes={type:{value:'combat'},count:{value:'',},result:{},roll:{},replay:{}};
class Obj{constructor(){this.rotation={};this.quaternion={set(){}};this.velocity={set(){}};this.angularVelocity={set(){}};this.material={dispose(){}};this.geometry={dispose(){}}}}
class Mesh extends Obj{constructor(g,m){super();this.material=m;this.geometry=g}}
const material=()=>({clone:material,map:{dispose(){}},bumpMap:{dispose(){}},dispose(){}});
const c=vm.createContext({$:id=>nodes[id],Math,T:{Mesh,PlaneGeometry:Obj,MeshBasicMaterial:Obj},C:{Body:Obj,Box:Obj,Vec3:Obj},geo:{},contactTex:{},names:['Skull','Skull','Skull','Hero shield','Hero shield','Monster shield'],scene:{add(){},remove(){}},world:{addBody(){},removeBody(){}},material,location:{origin:'test'},parent:{postMessage(){}},addEventListener:(kind,f)=>c.handle=f,renderer:{clear(){}},warmDice:()=>{},clearDice:()=>{vm.runInContext('dice=[]',c)},templates:new Map([1,2,3,4,5,6,'Skull','Hero shield','Monster shield'].map(x=>[x,material()])),prepareCombatThrow:()=>{c.prepared=vm.runInContext('dice.length',c)},finishRoll:r=>{c.zero=r.length}});
vm.runInContext('let last=null,dice=[],rolling=false,elapsed=0,quiet=0,request=null,recorded=null;'+launch+'\n'+listener,c);
for(const n of [1,2,3,4,5,6,7,8,9,12]){
 // The DOM select can return empty for unsupported choices. Incoming request is authoritative.
 Object.defineProperty(nodes.count,'value',{get:()=>'',set:()=>{},configurable:true});
 c.handle({origin:'test',source:c.parent,data:{kind:'echoes-dice-roll',type:'combat',count:n,results:Array(n).fill({face:'Skull',ok:true})}});
 assert.equal(c.prepared,n);assert.equal(vm.runInContext('dice.length',c),n);
 vm.runInContext('rolling=false;dice=[]',c);
}
c.handle({origin:'test',source:c.parent,data:{kind:'echoes-dice-roll',type:'move',count:2}});assert.equal(vm.runInContext('dice.length',c),2);vm.runInContext('rolling=false',c);
c.handle({origin:'test',source:c.parent,data:{kind:'echoes-dice-roll',type:'combat',count:0,results:[]}});assert.equal(c.zero,0);
console.log('PASS actual overlay message handler creates 1–8 dice including 7/8, handles 9/12 and movement 2 dice, and completes zero dice');
