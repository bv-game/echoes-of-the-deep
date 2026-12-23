const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../integration-0.8.0.2r/guild-score.js'),'utf8');
const listeners={},events={};let a,ready=false,level=.25,blocked=true,calls=0;
class Audio{constructor(url){a=this;this.url=url;this.paused=true;this.volume=1}play(){calls++;if(blocked)return Promise.reject(Error('autoplay prevented'));this.paused=false;return Promise.resolve()}pause(){this.paused=true}}
const document={hidden:false,addEventListener:(n,fn)=>listeners[n]=fn,removeEventListener:n=>delete listeners[n]};
const context={document,Audio,addEventListener:(n,fn)=>events[n]=fn};vm.createContext(context);vm.runInContext(source,context);
const score=context.createGuildScore({readVolume:()=>level,canPlay:()=>ready});
const tick=()=>new Promise(r=>setImmediate(r));
(async()=>{score.start();assert.equal(calls,0);ready=true;score.start();await tick();assert(a.paused);assert.equal(calls,1);blocked=false;listeners.click();await tick();assert(!a.paused);assert(a.loop);assert.equal(a.volume,.25);score.duck(true);assert.equal(a.volume,.075);score.duck(false);assert.equal(a.volume,.25);level=0;score.sync();assert(a.paused&&a.muted);level=.5;score.sync();await tick();assert(!a.paused);assert.equal(a.volume,.5);document.hidden=true;listeners.visibilitychange();assert(a.paused);document.hidden=false;listeners.visibilitychange();await tick();assert(!a.paused);events.pagehide();assert(a.paused);events.pageshow();await tick();assert(!a.paused);score.dispose();assert(a.paused&&!listeners.click);console.log('PASS gilded hall score: autoplay blocked/retried, loop, dialogue duck, mute, volume, page lifecycle.');})().catch(e=>{console.error(e);process.exit(1)});
