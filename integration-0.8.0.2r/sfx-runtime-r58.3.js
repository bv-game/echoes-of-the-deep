// r58.3: Quest 1 effects predecoded and pinned; no network wait at a timed cue.
(()=>{const base='../sound-lav-v2-1/', pools=new Map(), cache=new Map(), decoded=new Map(), last=new Map(), playing=new Set();let context,master,ambientGain,effectsGain,roomVerb,volume=.65,ambientVolume=.25,narrator=false,ambienceStarted=false,ambientEpoch=0,lastAmbient=0,nextAmbientRetry=0;
try{const p=JSON.parse(localStorage.getItem('echoes-r57-audio')||'{}');if(Number.isFinite(p.volume))volume=p.volume;if(Number.isFinite(p.ambient))ambientVolume=p.ambient}catch{}
// Embedded source mapping: gameplay does not depend on a separate manifest request.
for(const [id,files] of Object.entries({"wood_open":["659425.mp3","381963.mp3","801774.mp3"],"wood_close":["659423.mp3","659426.mp3","659427.mp3","659434.mp3","381962.mp3","381964.mp3","801771.mp3"],"hinge":["659424.mp3","659437.mp3","458458.mp3","801768.mp3","801769.mp3"],"gate_stone":["578490.mp3","578491.mp3","578487.mp3","578488.mp3","578489.mp3"],"gate_iron":["379803.mp3","731607.mp3","381965.mp3","381966.mp3","381967.mp3"],"lock":["580442.mp3","795476.mp3","381961.mp3","381968.mp3","801780.mp3"],"chest_candidate":["550348.mp3","550349.mp3","550350.mp3","550351.mp3","550408.mp3","550409.mp3","550410.mp3"],"step_stone":["197778.mp3","197779.mp3","197780.mp3","197781.mp3","505135.mp3"],"step_hard":["505142.mp3","505143.mp3","505148.mp3","505149.mp3","505150.mp3","505151.mp3","505162.mp3","505163.mp3","505164.mp3","505165.mp3"],"step_wood":["620329.mp3","620330.mp3","620331.mp3","620332.mp3","620333.mp3","620334.mp3","754782.mp3","754783.mp3","754784.mp3","754785.mp3","754786.mp3","754787.mp3"],"step_gravel":["384871.mp3","384872.mp3","384873.mp3","384874.mp3","384875.mp3","384876.mp3","384877.mp3","384878.mp3","384879.mp3","384880.mp3","505138.mp3","505154.mp3","505153.mp3","505152.mp3","505155.mp3","505156.mp3","505157.mp3","505158.mp3","505159.mp3","505161.mp3","505137.mp3","505136.mp3","505141.mp3","505140.mp3"],"step_mud":["505160.mp3","505146.mp3","505145.mp3","505144.mp3","505147.mp3"],"step_grass":["505132.mp3","505133.mp3","505134.mp3","505139.mp3"],"armour_rustle":["209400.mp3","209404.mp3","209405.mp3"],"cloth":["209396.mp3","209397.mp3","209403.mp3"],"melee":["420673.mp3","443527.mp3","446132.mp3","497706.mp3","536189.mp3","797821.mp3","797822.mp3","806663.mp3","812742.mp3"],"metal_hit":["209401.mp3","536258.mp3","728759.mp3"],"body_fall":["209402.mp3","492938.mp3"],"wood_hit":["658587.mp3","569495.mp3","653068.mp3"],"bow":["209399.mp3"],"runeblast":["682635.mp3","632336.mp3","202147.mp3"],"frostbind":["541479.mp3","879915.mp3"],"infernal":["442872.mp3","541478.mp3","649361.mp3"],"stormweave":["541480.mp3"],"lifeweave":["641897.mp3"],"dispel":["202148.mp3","211641.mp3","817464.mp3","609025.mp3"],"potion":["862159.mp3","862161.mp3","774141.mp3"],"monster_small":["132874.mp3","263014.mp3","753854.mp3","505131.mp3"],"monster_large":["232289.mp3","487513.mp3","489901.mp3","497056.mp3","580766.mp3","635292.mp3"],"monster_undead":["787943.mp3"],"monster_grunt":["432197.mp3"],"monster_death":["607202.mp3","318321.mp3"],"dungeon":["860192.mp3"],"drip":["874060.mp3"],"dice":["519419.mp3","558119.mp3","736744.mp3"],"levelup":["810753.mp3","810754.mp3","810755.mp3"],"chime":["789596.mp3","789599.mp3"],"button":["376749.mp3"],"swing":["420668.mp3","110615.mp3","110616.mp3"],"clash":["334169.mp3","275159.mp3","729183.mp3","326868.mp3","223632.mp3"],"shield":["761503.mp3","184343.mp3","170959.mp3","168822.mp3"],"anvil":["260626.mp3","333608.mp3"],"spike":["766480.mp3"],"chest":["629534.mp3","202092.mp3"],"coins":["497937.mp3","637080.mp3","869884.mp3"],"rare":["849035.mp3","878617.mp3","849032.mp3"],"heal_reward":["878621.mp3"],"bottle":["792924.mp3"],"book":["179007.mp3"],"chains":["167912.mp3"],"haunted":["789680.mp3","696330.mp3","132738.mp3","580320.mp3","485009.mp3"],"reserve":["130105.mp3","351811.mp3","445256.mp3","517065.mp3","801763.mp3","801764.mp3","801765.mp3","801781.mp3","801782.mp3","882268.mp3"]}))pools.set(id,files);
let lastError='',lastCue='none',testResult='',resumePending=false;
function init(resume=true){
 if(!context){
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC){lastError='Web Audio unavailable';return false}
  try{
   context=new AC();master=context.createGain();master.connect(context.destination);
   effectsGain=context.createGain();ambientGain=context.createGain();effectsGain.connect(master);ambientGain.connect(master);
   try{const impulse=context.createBuffer(2,Math.round(context.sampleRate*.95),context.sampleRate);for(let c=0;c<2;c++){const x=impulse.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3)*.22;}roomVerb=context.createConvolver();roomVerb.buffer=impulse;roomVerb.connect(effectsGain)}catch{roomVerb=null}
   apply();
  }catch(e){lastError='Audio setup: '+e.message;try{context?.close()}catch{}context=null;return false}
 }
 if(resume&&context.state!=='running'){
  resumePending=true;
  try{Promise.resolve(context.resume()).then(()=>{resumePending=false;if(context.state==='running'){if(!narrator)ambience()}else lastError='Audio context '+context.state}).catch(e=>{resumePending=false;lastError='Audio unlock: '+e.message})}catch(e){resumePending=false;lastError=e.message}
 }
 return true
}
function apply(){if(!context)return;effectsGain.gain.setTargetAtTime(narrator?0:volume,context.currentTime,.07);ambientGain.gain.setTargetAtTime(narrator?0:volume*ambientVolume,context.currentTime,.15)}
const questCues=['dice','step_stone','step_wood','armour_rustle','swing','melee','clash','shield','wood_open','wood_close','lock','runeblast','frostbind','lifeweave','infernal','stormweave','heal_reward','body_fall','monster_death','monster_large','monster_small','monster_undead','spike','chest','gate_stone','gate_iron','chime','book','coins','rare','chains','haunted'];
let preparing=null,progress={total:0,ready:0,failed:0};
function choice(id,readyOnly=true){const arr=(pools.get(id)||[]).filter(f=>!readyOnly||decoded.has(f));const others=arr.filter(f=>f!==last.get(id));const pool=others.length?others:arr;const file=pool[Math.floor(Math.random()*pool.length)];if(file)last.set(id,file);return file}
async function load(file){if(cache.has(file))return cache.get(file);const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
 const p=fetch(base+'assets/'+encodeURIComponent(file),{signal:controller.signal}).then(r=>{if(!r.ok)throw Error(file+' HTTP '+r.status);return r.arrayBuffer()}).then(b=>context.decodeAudioData(b)).then(b=>{decoded.set(file,b);return b}).catch(e=>{cache.delete(file);lastError=String(e.message||e);throw e}).finally(()=>clearTimeout(timer));cache.set(file,p);return p}
function prepareQuest(){if(preparing)return preparing;try{if(!init(false))return Promise.resolve(progress)}catch{return Promise.resolve(progress)}
 preparing=(async()=>{
 const ordered=questCues.flatMap(id=>(pools.get(id)||[]).slice(0,1));const rest=questCues.flatMap(id=>(pools.get(id)||[]).slice(1));
 const files=[...new Set([...ordered,...rest])];progress={total:files.length,ready:0,failed:0};let next=0;
 await Promise.all(Array.from({length:5},async()=>{while(next<files.length){const f=files[next++];try{await load(f);progress.ready++}catch{progress.failed++}}}));return progress})();return preparing}
function playBuffer(b,opt={}){if(narrator||!context||context.state!=='running'||(playing.size>=12&&!opt.loop))return null;const s=context.createBufferSource(),g=context.createGain(),p=context.createStereoPanner?context.createStereoPanner():context.createGain();s.buffer=b;s.loop=!!opt.loop;s.playbackRate.value=opt.pitch||1;g.gain.value=(opt.gain??.75)/(1+(opt.distance||0)*.12);if(p.pan)p.pan.value=Math.max(-1,Math.min(1,opt.pan||0));s.connect(g);g.connect(p);p.connect(opt.loop?ambientGain:effectsGain);let wet;if(!opt.loop&&roomVerb){wet=context.createGain();wet.gain.value=opt.reverb??.15;p.connect(wet);wet.connect(roomVerb)}playing.add(s);s.onended=()=>{playing.delete(s);for(const n of [s,g,p,wet])try{n?.disconnect()}catch{}};s.start();if(opt.max)s.stop(context.currentTime+opt.max);return s}
function cue(id,opt={}){try{if(narrator||!context)return null;
 // Timed cues use only decoded buffers. If unavailable, omit rather than play late.
 if(!opt.loop){const f=choice(id,true);const result=f?playBuffer(decoded.get(f),opt):null;lastCue=id+' · '+(result?'played':!f?'not decoded':context.state!=='running'?'audio locked':'not played');return result;}
 // Longer room loops are fetched separately and are not on the critical cue path.
 return (async()=>{if(narrator)return null;const f=choice(id,false);if(!f)return null;const b=decoded.get(f)||await load(f);return playBuffer(b,opt)})().catch(()=>null)
 }catch(e){lastError=String(e.message||e);return null}}
async function ambience(){if(ambienceStarted||narrator||!context||context.state!=='running'||performance.now()<nextAmbientRetry)return;nextAmbientRetry=performance.now()+10000;ambienceStarted=true;const epoch=++ambientEpoch;const s=await cue('dungeon',{loop:true,gain:.65});if(epoch!==ambientEpoch){try{s?.stop()}catch{}return}if(!s)ambienceStarted=false;const d=await cue('drip',{loop:true,gain:.3,pan:.55});if(epoch!==ambientEpoch)try{d?.stop()}catch{} }
function pauseForNarrator(on){narrator=on;apply();if(on){ambientEpoch++;for(const s of playing)try{s.stop()}catch{}playing.clear();ambienceStarted=false;nextAmbientRetry=0}else ambience()}
function tick(){if(narrator||!context||context.state!=='running')return;if(!ambienceStarted)ambience();const now=performance.now();if(now-lastAmbient>20000+Math.random()*18000){lastAmbient=now;cue(Math.random()<.5?'chains':'haunted',{gain:.19,pan:Math.random()*1.6-.8,distance:10,reverb:.35})}}
function warm(){if(!init())return;prepareQuest();if(!narrator)ambience()}
function unlock(){try{warm()}catch(e){lastError=String(e.message||e)}}
for(const event of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(event,unlock,{capture:true,passive:true});
function status(){return 'Audio: '+(context?.state||'not started')+' · '+progress.ready+'/'+progress.total+' loaded'+(progress.failed?' · '+progress.failed+' failed':'')+' | '+(testResult||'Last: '+lastCue)+(lastError?' | '+lastError:'')}
function test(){
 unlock();testResult='Testing…';
 const f=choice('dice',true);
 if(f&&context?.state==='running'&&!narrator&&volume>0){const played=playBuffer(decoded.get(f),{gain:1,reverb:0});if(played){testResult='Test dice played';return}}
 // Direct media test started within this tap. Separates missing files from WebAudio unlock.
 try{const a=new Audio(base+'assets/'+encodeURIComponent((pools.get('dice')||[])[0]));a.volume=.75;a.onplaying=()=>{testResult='Direct MP3 playing'};a.onerror=()=>{testResult='Direct MP3 failed (check asset path)'};Promise.resolve(a.play()).catch(e=>{testResult='Direct MP3: '+e.message})}catch(e){testResult=e.message}
}
window.echoesSfx={cue,tick,unlock,status,test,pauseForNarrator,prepareQuest,progress:()=>({...progress}),settings(){return{volume,ambient:ambientVolume}},set(v,a){volume=Math.max(0,Math.min(1,v));ambientVolume=Math.max(0,Math.min(1,a));try{localStorage.setItem('echoes-r57-audio',JSON.stringify({volume,ambient:ambientVolume}))}catch{}apply()}};
})();
