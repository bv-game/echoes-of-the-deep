// Persistent, prewarmed dice renderer. One iframe per quest page.
(()=>{let state=null,seq=0,active=false;
function dispose(s){if(state===s)state=null;clearTimeout(s.timer);removeEventListener('message',s.readyListener);s.layer.remove();}
function preload(){
 if(state)return state.ready;
 const layer=document.createElement('div'),frame=document.createElement('iframe'),label=document.createElement('div');
 layer.style.cssText='position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.35);backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;touch-action:none;visibility:hidden;pointer-events:none';
 frame.style.cssText='border:0;width:100%;height:100%;background:transparent';frame.title='Dice roll';
 label.style.cssText='position:absolute;top:8%;color:#ffe4b0;font:bold 18px Georgia;text-shadow:0 2px 4px black;pointer-events:none';
 layer.append(frame,label);const s={layer,frame,label};state=s;
 s.ready=new Promise(resolve=>{
  s.readyListener=e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.kind!=='echoes-dice-ready')return;clearTimeout(s.timer);removeEventListener('message',s.readyListener);resolve(true)};
  addEventListener('message',s.readyListener);s.timer=setTimeout(()=>{dispose(s);resolve(false)},18000);
  frame.src='./dice-overlay.html?v=63.37';document.body.append(layer);
 });return s.ready;
}
async function roll(type,count,results=[],attack=false){
 if(active)throw Error('Dice already rolling');active=true;let s;
 try{
  const ready=preload();s=state;if(!await ready||state!==s)throw Error('Dice preload unavailable');
  const {layer,frame,label}=s,id=++seq;
  label.textContent=type==='move'?'Movement dice':attack?'Attack dice':results.some(x=>x.ok&&x.face==='Hero shield')?'Hero defence':'Defence dice';
  layer.style.visibility='visible';layer.style.pointerEvents='auto';
  return await new Promise((resolve,reject)=>{
   const cleanup=()=>{clearTimeout(timer);removeEventListener('message',receive)};
   const timer=setTimeout(()=>{cleanup();dispose(s);reject(Error('Dice overlay timeout'))},20000);
   function receive(e){if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.kind!=='echoes-dice-result'||e.data.id!==id)return;cleanup();const r=e.data.results;label.textContent=type==='move'?r.join(' + ')+' = '+r.reduce((a,b)=>a+b,0):r.filter(x=>x.ok).length+' / '+count+' successes';setTimeout(()=>resolve(r),1000)}
   addEventListener('message',receive);frame.contentWindow.postMessage({kind:'echoes-dice-roll',id,type,count,results,attack},location.origin);try{window.echoesSfx?.diceRoll(count)}catch{}
  });
 }finally{if(s&&state===s){s.layer.style.visibility='hidden';s.layer.style.pointerEvents='none';s.frame.contentWindow.postMessage({kind:'echoes-dice-hidden'},location.origin)}active=false}
}
window.EchoesDice={preload,roll};if(document.body)preload();else document.addEventListener('DOMContentLoaded',preload,{once:true});
})();
