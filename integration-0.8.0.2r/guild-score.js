/* Raven's Hollow score. Independent of narration; preserves existing global music setting. */
(function(root){
'use strict';
function createGuildScore({readVolume,canPlay,source='music/ravens-hollow-guild-hall.mp3?v=63.26'}){
 const music=new Audio(source);music.loop=true;music.preload='auto';music.playsInline=true;
 let ducked=false,stopped=false,pending=false,context=null,gain=null;
 function volume(){const level=Math.max(0,Math.min(1,Number(readVolume())||0))*(ducked?.30:1);
  if(gain){gain.gain.setTargetAtTime(level,context.currentTime,.09);music.volume=1}else music.volume=level;
  music.muted=level===0;return level;
 }
 function start(gesture=false){
  if(stopped||document.hidden||!canPlay()||volume()===0)return;
  // Unlock Web Audio on a real gesture; its gain is reliable on mobile Safari.
  if(gesture&&!context){try{const C=root.AudioContext||root.webkitAudioContext;if(C){context=new C();gain=context.createGain();context.createMediaElementSource(music).connect(gain);gain.connect(context.destination);volume();}}catch{gain=null;context=null}}
  if(context?.state==='suspended')context.resume().catch(()=>{});
  if(!music.paused||pending)return;pending=true;
  try{Promise.resolve(music.play()).catch(()=>{}).finally(()=>{pending=false;if(stopped||document.hidden||!canPlay()||volume()===0)music.pause()})}catch{pending=false}
 }
 function sync(){if(volume()===0){music.pause();return}start(false)}
 function duck(v){ducked=!!v;volume()}
 function gesture(){start(true)}
 function visibility(){if(document.hidden)music.pause();else sync()}
 function dispose(){stopped=true;music.pause();document.removeEventListener('pointerup',gesture,true);document.removeEventListener('click',gesture,true);document.removeEventListener('keydown',gesture,true);document.removeEventListener('visibilitychange',visibility);context?.close().catch(()=>{})}
 document.addEventListener('pointerup',gesture,true);document.addEventListener('click',gesture,true);document.addEventListener('keydown',gesture,true);
 document.addEventListener('visibilitychange',visibility);root.addEventListener('pagehide',()=>music.pause());root.addEventListener('pageshow',sync);
 return {start,sync,duck,dispose};
}
root.createGuildScore=createGuildScore;
})(globalThis);
