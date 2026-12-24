const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.argv[2]||'base/integration-0.8.0.2r', listeners=new Set(),frames=[],sent=[];
let context;function emit(data,source){for(const f of [...listeners])f({origin:'test',source,data})}
const node=tag=>({tag,style:{},append(){},remove(){this.removed=true},...(tag==='iframe'?{contentWindow:{postMessage(msg){sent.push(msg);if(msg.kind==='echoes-dice-roll')queueMicrotask(()=>emit({kind:'echoes-dice-result',id:msg.id,results:msg.type==='move'?[3,4]:msg.results},this))}}}: {})});
const document={body:{append(layer){frames.push(layer)}},createElement(tag){const n=node(tag);if(tag==='iframe')context.frame=n;return n}};
context=vm.createContext({window:{},document,location:{origin:'test'},console,addEventListener:(k,f)=>listeners.add(f),removeEventListener:(k,f)=>listeners.delete(f),setTimeout:(fn,t)=>setTimeout(fn,t===1000?0:t),clearTimeout});
vm.runInContext(fs.readFileSync(root+'/campaign-dice.js','utf8'),context);
(async()=>{assert.equal(frames.length,1);assert(frames[0].style.cssText.includes('visibility:hidden'));emit({kind:'echoes-dice-ready'},context.frame.contentWindow);assert(await context.window.EchoesDice.preload());
const d=context.window.EchoesDice;assert.equal((await d.roll('move',2)).join(','),'3,4');assert.equal((await d.roll('combat',7,Array(7).fill({face:'Skull',ok:true}),true)).length,7);assert.equal(frames.length,1);assert.equal(frames[0].style.visibility,'hidden');assert.equal(sent.filter(x=>x.kind==='echoes-dice-hidden').length,2);
for(const f of ['index.html',...Array.from({length:11},(_,i)=>'quest-'+(i+2)+'.html')])assert(fs.readFileSync(root+'/'+f,'utf8').includes('campaign-dice.js?v=63.35'));
console.log('PASS startup preload, ready handshake, reuse across movement and seven-dice combat, hidden between rolls, all 12 entrypoints');})().catch(e=>{console.error(e);process.exitCode=1})
