// Lab-only semantic mapping. Missing required bones block retargeting rather than guessing.
const norm=s=>s.toLowerCase().replace(/^.*:/,'').replace(/^mixamorig\d*/,'').replace(/[^a-z0-9]/g,'');
const base={hips:'pelvis',pelvis:'pelvis',spine01:'spine1',spine02:'spine2',spine03:'spine3',spine1:'spine1',spine2:'spine2',spine3:'spine3',neck:'neck',neck01:'neck',head:'head'};
const suffix={shoulder:'clavicle',clavicle:'clavicle',arm:'upperarm',upperarm:'upperarm',forearm:'lowerarm',lowerarm:'lowerarm',hand:'hand',upleg:'thigh',thigh:'thigh',leg:'calf',calf:'calf',shin:'calf',foot:'foot',toebase:'toe',toe0:'toe',toe:'toe',ball:'toe'};
const skeleton={l5:'spine1',th12:'spine2',th1:'spine3',c7:'neck',skull:'head'};
export const required=['pelvis','spine1','head','upperarm_l','lowerarm_l','hand_l','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'];
export function key(name,flavour='auto'){
 const n=norm(name);
 if(flavour==='characterCreator'){
 const x=n.replace(/^ccbase/,'');
 const core={pelvis:'pelvis',waist:'spine1',spine01:'spine2',spine02:'spine3',necktwist01:'neck',head:'head'};
 if(core[x])return core[x];
 const r=x.match(/^([lr])(clavicle|upperarm|forearm|hand|thigh|calf|foot|toebase)$/);
 return r?suffix[r[2]]+'_'+r[1]:null;
 }
 if(flavour==='malrik'){
  const m={spine:'pelvis',spine001:'spine1',spine002:'spine2',spine003:'spine3',spine005:'neck',spine006:'head'};
  if(m[n])return m[n];
  let r=n.match(/^(shoulder|upperarm|forearm|hand|thigh|shin|foot|toe)([lr])$/);
  return r?suffix[r[1]]+'_'+r[2]:null;
 }
 if(flavour==='aldric'){
  const x=norm(name.replace(/_\d+$/,'')).replace(/^bip01/,'');
  const m={pelvis:'pelvis',spine:'spine1',spine1:'spine3',neck:'neck',head:'head'};
  if(m[x])return m[x];
  const r=x.match(/^([lr])(clavicle|upperarm|forearm|hand|thigh|calf|foot|toe0)$/);
  return r?suffix[r[2]]+'_'+r[1]:null;
 }
 if(flavour==='skeleton'){
  let x=name.toLowerCase().replace(/\.\d+_\d+$/,'');
  // Three sanitises dots in GLTF node names. Recover the anatomical prefix.
  const exact={th1211_11:'th12',th122_22:'th1'}; if(exact[x])x=exact[x];
  const short=['pelvis','l5','th12','th1','c7','skull'];
  const parts=['clavicle_base','humerus','elbow','wrist','hip_n','knee_n','ankle_n','foot1'];
  const known=[...short,...['l','r'].flatMap(side=>parts.map(part=>side+'_'+part))].sort((a,b)=>b.length-a.length);
  x=known.find(p=>x===p||new RegExp('^'+p+'(?:[0-9]+)?_[0-9]+$').test(x))||x;
  if(x==='pelvis')return 'pelvis';
  if(skeleton[x])return skeleton[x];
  const r=x.match(/^([lr])_(clavicle_base|humerus|elbow|wrist|hip_n|knee_n|ankle_n|foot1)$/);
  const m={clavicle_base:'clavicle',humerus:'upperarm',elbow:'lowerarm',wrist:'hand',hip_n:'thigh',knee_n:'calf',ankle_n:'foot',foot1:'toe'};
  if(r)return m[r[2]]+'_'+r[1];
 }
 if(flavour==='reversedMixamo'){
  const m={hips:'pelvis',spine02:'spine1',spine01:'spine2',spine:'spine3'};
  if(m[n])return m[n];
 }
 if(base[n])return base[n];
 if(n==='spine')return 'spine1';
 let x=n.replace(/^ccbase/,'');
 if(x==='necktwist01')return 'neck';
 if(base[x])return base[x];
 let r=x.match(/^(left|right)(.+)$/);
 if(r&&suffix[r[2]])return suffix[r[2]]+'_'+r[1][0];
 r=x.match(/^([lr])(.+)$/);
 if(r&&suffix[r[2]])return suffix[r[2]]+'_'+r[1];
 r=x.match(/^(.+)([lr])$/);
 if(r&&suffix[r[1]])return suffix[r[1]]+'_'+r[2];
 return null;
}
export function family(names){
 const all=new Set(names.map(norm));
 return all.has('hips')&&all.has('spine02')&&all.has('spine01')&&all.has('spine')?'reversedMixamo':'auto';
}
export function clipCategory(n){
 n=n.toLowerCase();if(/death|dying|die/.test(n))return 'death';
 if(/impact|stun|hit|damage/.test(n))return 'hit';
 if(/block|dodge/.test(n))return 'block';
 if(/strike|slash|attack/.test(n))return 'attack';
 if(/walk.forwards|walk/.test(n))return 'walk';
 if(/run/.test(n))return 'run';
 if(/idle|battle.stand/.test(n))return 'idle';
 return null;
}

// Draw every compatible clip before reshuffling, including across bag boundaries.
export function drawShuffled(pool,last,bags,group){
 const key=group+':'+pool.map(e=>e.label).join('|');
 let bag=bags.get(key);
 if(!bag?.length){
  bag=pool.slice();
  for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}
  bags.set(key,bag);
 }
 if(bag.length>1&&bag[0].label===last){
  const i=bag.findIndex(e=>e.label!==last);if(i>0)[bag[0],bag[i]]=[bag[i],bag[0]];
 }
 if(bag.length===1&&bag[0].label===last&&pool.length>1){
  // Manual selection can leave the last remaining bag entry identical to last.
  const alternative=pool.find(e=>e.label!==last);return alternative;
 }
 return bag.shift();
}
