// Deterministic torch placement: only actual wall faces, not open passages.
export function wallTorchSites({cells,key,dirs,rooms,links,features=[],gates=[],furnishings=[],roomTiles=[],portals=[],excludedFaces=[]}){
 const excluded=new Set(excludedFaces.map(o=>key(o.x,o.z)+':'+o.dx+','+o.dz));
 const result=[],portalTiles=new Set(portals.flatMap(p=>{const [x,z]=p.passage||[];return dirs.map(([dx,dz])=>key(x+dx,z+dz)).concat(key(x,z))}));
 const niches=new Set(furnishings.filter(f=>f[3]==='wall-niche').map(f=>key(f[1],f[2])));
 const wallFaces=(x,z,room)=>portalTiles.has(key(x,z))||niches.has(key(x,z))?[]:dirs.filter(([dx,dz])=>!cells.has(key(x+dx,z+dz))&&!excluded.has(key(x,z)+':'+dx+','+dz)).map(([dx,dz])=>({x,z,dx,dz,room}));
 const distance=(a,b)=>Math.hypot(a.x+a.dx*.5-b.x-(b.dx||0)*.5,a.z+a.dz*.5-b.z-(b.dz||0)*.5);
 rooms.forEach((r,i)=>{
  const tiles=roomTiles[i]?.tiles||[],id=roomTiles[i]?.id;
  const candidates=tiles.flatMap(([x,z])=>wallFaces(x,z,i)),chosen=[];
  const hints=[...features.filter(f=>f.room===id&&['chest','book','journal'].includes(f.type)),...furnishings.filter(f=>f[0]===id&&f[3]==='table').map(f=>({x:f[1],z:f[2]})),...gates.filter(g=>g.gate==='secret'&&g.fromRoom===id)];
  const cap=Math.max(2,Math.min(10,Math.ceil(tiles.length/14)+Math.min(2,hints.length)));
  // Prioritise practical reading/interaction lighting without marking secret doors themselves.
  for(const hint of hints){if(chosen.length>=cap||chosen.some(c=>distance(c,hint)<2.2))continue;const nearest=candidates.filter(c=>!chosen.includes(c)).sort((a,b)=>distance(a,hint)-distance(b,hint))[0];if(nearest)chosen.push(nearest);}
  while(chosen.length<cap){const remaining=candidates.filter(c=>!chosen.includes(c));if(!remaining.length)break;const score=c=>chosen.length?Math.min(...chosen.map(a=>distance(a,c))):0;remaining.sort((a,b)=>score(b)-score(a));chosen.push(remaining[0]);}
  result.push(...chosen);
 });
 // Greedy distance spacing is independent of connection-array ordering.
 for(const [x,z] of links){const c=wallFaces(x,z,-1)[0];if(c&&!result.some(a=>distance(a,c)<2.7))result.push(c);}
 return result;
}
export function mountWallTorch({T,site,g,scene,lamps,flames,flameTex,iron,box,mesh}){
 const {x,z,dx,dz}=site,X=x*2+dx*.76,Z=z*2+dz*.76;
 const wrap=new T.Group();wrap.position.set(x*2+dx*.99,1.83,z*2+dz*.99);wrap.rotation.y=Math.atan2(-dx,-dz);g.add(wrap);
 const stub=new T.Group();wrap.add(stub);
 box(stub,0,.27,.025,.23,.44,.08,iron);
 box(stub,0,.27,.14,.09,.09,.25,iron);
 mesh(stub,new T.CylinderGeometry(.075,.045,.48,10),iron,0,.32,.23);
 const light=new T.PointLight(0xffbc80,13,7,2);light.position.set(X,2.46,Z);scene.add(light);lamps.push(light);
 const flame=new T.Sprite(new T.SpriteMaterial({map:flameTex,transparent:true,depthWrite:false}));flame.position.set(X,2.5,Z);flame.scale.set(.28,.48,1);g.add(flame);flames.push(flame);
 return {replace(original){const m=original.clone(true);m.updateMatrixWorld(true);const b=new T.Box3().setFromObject(m,true),size=b.getSize(new T.Vector3());if(!Number.isFinite(size.length())||size.y<.001)return false;
 // The supplied model has a negative-Z rear and a positive-Z flame roughly .25m from its back.
 const k=.82/size.y;m.scale.multiplyScalar(k);m.position.set(-(b.min.x+b.max.x)*.5*k,-b.min.y*k,-b.min.z*k);wrap.add(m);stub.visible=false;
 // Retain the moving flame sprite for flicker; overlap it with the modelled flame.
 flame.position.set(x*2+dx*.72,2.52,z*2+dz*.72);light.position.copy(flame.position);return true;}};
}
