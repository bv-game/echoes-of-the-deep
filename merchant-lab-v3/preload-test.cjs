const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
require('./catalog.js');require('./economy.js');
const js=fs.readFileSync(__dirname+'/lab.js','utf8'),source=js.slice(js.indexOf('const voiceCache=')).replace(/arrive\(\);\s*$/,'');
const nodes=new Map(),$=k=>{if(!nodes.has(k))nodes.set(k,{hidden:['doors','hallFoot','arrivalActions'].includes(k),style:{},setAttribute(k,v){this[k]=v}});return nodes.get(k)};
const profiles=Object.fromEntries(Object.keys(MerchantEconomy.shops).map(k=>[k,{object:null,clips:[]}]));
let models=0,peakModels=0,voice=0,peakVoice=0,firstFail=true;
const delay=(ms)=>new Promise(r=>setTimeout(r,ms));
const context={console,$,MerchantProfiles:profiles,MerchantVoices, E:MerchantEconomy,stageReady:false,textureTasks:[async()=>true],getProfile:k=>profiles[k],initStage(){},Image:class{async decode(){await delay(1)}},URL:{createObjectURL:()=> 'blob:cached'},AbortController,fetch:async url=>{voice++;peakVoice=Math.max(peakVoice,voice);await delay(1);voice--;if(firstFail&&url.includes('merchant_1_001'))return {ok:false,status:404};return{ok:true,blob:async()=>({size:1000,type:'audio/mpeg'})}},loadDefaultModel:async k=>{models++;peakModels=Math.max(peakModels,models);await delay(2);profiles[k].object={};profiles[k].clips=[{name:'Idle'}];models--;return true},setTimeout,clearTimeout,setInterval,clearInterval};
vm.createContext(context);vm.runInContext(source,context);
(async()=>{
 const p=vm.runInContext('arrive()',context);assert($('doors').hidden);await p;
 assert.equal(vm.runInContext('voiceCache.size',context),149);assert.equal(vm.runInContext('done.size',context),161);assert.equal(vm.runInContext('failed.size',context),1);assert($('doors').hidden);assert(!$('arrivalActions').hidden);
 firstFail=false;await vm.runInContext('arrive()',context);assert.equal(vm.runInContext('voiceCache.size',context),150);assert.equal(vm.runInContext('done.size',context),162);assert.equal(vm.runInContext('failed.size',context),0);assert.equal($('arrivalPercent').textContent,'100%');assert(!$('doors').hidden);assert(!$('hallFoot').hidden);assert($('arrival').hidden);assert.equal(peakModels,1);assert(peakVoice<=4);
 console.log('V5 arrival: all 5 model/pose sets, all 150 voices, 6 illustrations, 1 counter texture; 1-model/4-voice concurrency; retry missing voice only; no merchant access before ready passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
