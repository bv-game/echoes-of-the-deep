const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=path.join(__dirname,'../integration-0.8.0.2r');
const code=fs.readFileSync(path.join(src,'campaign-test.js'),'utf8');
const cam='echoes-q01-dreadfall-v1',slot='echoes-campaign-slot-1';
const real=new Map([[cam,JSON.stringify({completedQuest:3,activeQuest:0,gold:4305,bags:[[],[],[],[]],owned:['Runeblast']})],[slot,'original slot']]),session=new Map();
const original=[...real];
function page(){
 class Storage{constructor(map){this.map=map}getItem(k){return this.map.has(k)?this.map.get(k):null}setItem(k,v){this.map.set(String(k),String(v))}removeItem(k){this.map.delete(k)}key(i){return [...this.map.keys()][i]??null}get length(){return this.map.size}}
 const ctx={Storage,localStorage:new Storage(real),sessionStorage:new Storage(session),location:{replace(v){this.dest=v}},addEventListener(){}};
 ctx.window=ctx;vm.createContext(ctx);vm.runInContext(code,ctx);return ctx;
}
for(let n=1;n<=12;n++){
 let normal=page();assert(!normal.EchoesTest.active);normal.EchoesTest.start(n,'guild.html');assert.match(normal.location.dest,n===1?/index\.html/:new RegExp('quest-'+n+'\\.html'));
 let test=page();assert(test.EchoesTest.active);assert.equal(test.localStorage.getItem(slot),null);
 if(n>1){const c=JSON.parse(test.localStorage.getItem(cam));assert.equal(c.completedQuest,n-1);assert.equal(c.activeQuest,n);assert.equal(c.gold,4305);const k=n===2?'echoes-q02-entry-r61':n===3?'echoes-q03-entry-r63':'echoes-q'+String(n).padStart(2,'0')+'-entry-v1';assert.equal(JSON.parse(test.localStorage.getItem(k)).entryId,c.entryId);if(n===12)assert.equal(c.crownFragments.length,5)}else assert.equal(test.localStorage.getItem(cam),null);
 test.localStorage.setItem(slot,'test slot');test.localStorage.setItem(cam,'test campaign');assert.equal(test.localStorage.getItem(slot),'test slot');assert.deepEqual([...real],original);
 test.EchoesTest.exit();assert.match(test.location.dest,/guild\.html/);let returned=page();assert(!returned.EchoesTest.active);assert.equal(returned.localStorage.getItem(slot),'original slot');assert.deepEqual([...real],original);
}
console.log('PASS quest selector all 12 routes, entry data, prior fragments, storage isolation and return');
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(src,'campaign-interaction.js'),'utf8'),ctx);
const I=ctx.EchoesInteraction,key=(x,z)=>x+','+z,cells=new Map([['1,1',1],['2,1',1],['3,1',2],['5,2',-1],['6,2',-1],['20,20',-1]]);
assert(!I.localThreat(cells,key,[{x:3,z:1,hp:2}],1,1));
assert(I.localThreat(cells,key,[{x:2,z:1,hp:2}],1,1));
assert(!I.localThreat(cells,key,[{x:2,z:1,hp:2,dormant:true}],1,1));
assert(!I.localThreat(cells,key,[{x:20,z:20,hp:2}],5,2));
assert(I.localThreat(cells,key,[{x:6,z:2,hp:2}],5,2));
const origin={x:0,y:1,z:0},end={x:8,y:1,z:.8};const full=I.stopProjectile(origin,end,()=>true,()=>false);assert.equal(full.x,8);
const hit=I.stopProjectile(origin,end,(x,z)=>x<3,()=>false);assert(hit.x<5&&hit.x>4.85);
console.log('PASS room-local combat and projectile stops before solid cell boundary');
for(const n of ['hero-runtime-hud-v46.js','hero-runtime-hud-v47-q03.js','hero-runtime-hud-v47-q04.js','hero-runtime-hud-v47-q09-12.js']){
 const s=fs.readFileSync(path.join(src,n),'utf8');assert(s.includes('miss:!skulls&&!damage,blocked:!!skulls&&!damage'));assert(s.includes('destination??=target.clone()'));assert(s.includes('if(x.enemy)groundAttack(x)'));
}
console.log('PASS outcome and defender grounding wired in all four animation runtimes (source checks)');
