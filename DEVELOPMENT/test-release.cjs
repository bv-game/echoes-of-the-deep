const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'../integration-0.8.0.2r');
const source=fs.readFileSync(path.join(root,'index.html'),'utf8');
const offer=source.match(/function offerIntro\(\)\{[^\n]+/)[0];
let calls=[],done,save=0,open=0;
const c={majorNarration:(id,callback,defer)=>{calls.push([id,defer]);done=callback;return 'ready'},cmCapture:()=>save++,campaignMenu:{open:()=>open++}};
vm.runInNewContext(offer,c);
assert.equal(c.offerIntro(),'ready');assert.deepEqual(calls,[['q01_intro',true]]);assert.equal(open,0);done();assert.equal(save,1);assert.equal(open,1);
assert(!source.includes('campaign_welcome'));
assert(source.includes('const intro=cmRestored?'));
const migrate=fs.readFileSync(path.join(root,'campaign-test.js'),'utf8');
function run(seed,page='quest-12.html'){
 const data=new Map(Object.entries(seed)),real=new Map([['campaign','real'],['manual-save','keep']]);let route=null;
 const sessionStorage={get length(){return data.size},key:i=>[...data.keys()][i],getItem:k=>data.get(k)||null,removeItem:k=>data.delete(k)};
 const context={sessionStorage,localStorage:real,location:{pathname:'/integration/'+page,replace:p=>route=p},console};context.window=context;vm.runInNewContext(migrate,context);
 assert.equal(context.EchoesTest,undefined);assert.deepEqual([...real],[['campaign','real'],['manual-save','keep']]);return {route,data};
}
let r=run({'echoes-qa-active-v633':'1','echoes-qa-return-v633':'guild.html','echoes-qa-data-v633:campaign':'test','unrelated':'keep'});
assert.equal(r.route,'guild.html?v=63.46');assert.deepEqual([...r.data],[['unrelated','keep']]);
r=run({'echoes-qa-active-v633':'1','echoes-qa-return-v633':'https://bad.example'});assert.equal(r.route,'index.html?v=63.46');
r=run({'unrelated':'keep'});assert.equal(r.route,null);assert.deepEqual([...r.data],[['unrelated','keep']]);
for(let page of ['index.html','guild.html','campaign-finale.html',...Array.from({length:11},(_,i)=>'quest-'+(i+2)+'.html')]){
 const s=fs.readFileSync(path.join(root,page),'utf8');assert(s.includes('campaign-test.js?v=63.46'),page);
}
const cinematic=fs.readFileSync(path.join(root,'../narrator-lab-v8/cinematic.html'),'utf8');assert(cinematic.includes('audio.muted=true'));assert(!cinematic.includes('audio.play()'));
console.log('PASS: single approved deferred opening cue; opening menu after completion; resume condition preserved; isolated QA migration only; no iframe playback.');
