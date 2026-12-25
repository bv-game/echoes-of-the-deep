import {upgradedFurnishing,secretFireplace,knockerSites,finalThroneFootprint,keyVisual} from '../campaign-environment-upgrades.mjs?v=63.45';
import {createArmourDisplay} from '../quest4-lab/armour-display-geometry.mjs?v=63.45';
import {buildRoutes,key,dirs} from './depths-routes.mjs';
export function buildVaultEnvironment({T,GLTFLoader,Utils,scene,renderer,materials={},loadModels=true,data}){
 const {cells,gates,features,furnishings,newState,gateReady,walkable,route,canTestBoss,canEscape}=buildRoutes(data);
 const webgl=loadModels;
function texture(kind){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');let seed=5;const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 g.fillStyle='#352e27';g.fillRect(0,0,256,256);
 const h=kind==='wall'?64:128,w=kind==='wall'?128:128;
 for(let y=0;y<256;y+=h)for(let x=-w;x<256;x+=w){const ox=x+(kind==='wall'&&y/h%2?w/2:0);let a=kind==='wall'?105:89;a+=rnd()*22;g.fillStyle='rgb('+[a,a*.93,a*.81].map(Math.round).join(',')+')';g.fillRect(ox+2,y+2,w-4,h-4);g.fillStyle='#ffffff18';g.fillRect(ox+3,y+3,w-6,3);g.fillStyle='#00000035';g.fillRect(ox+3,y+h-5,w-6,3)}
 for(let i=0;i<18000;i++){g.fillStyle=rnd()>.5?'#ffffff09':'#00000012';g.fillRect(rnd()*256,rnd()*256,1+rnd()*3,1+rnd()*3)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
}
const stone=materials.stone||new T.MeshStandardMaterial({map:texture('wall'),roughness:.9}),floor=materials.floor||new T.MeshStandardMaterial({map:texture('floor'),roughness:.95}),darkStone=new T.MeshStandardMaterial({color:0x4b4035,roughness:.92}),wood=new T.MeshStandardMaterial({color:0x42291a,roughness:.95}),gold=new T.MeshStandardMaterial({color:0xb59750,metalness:.6,roughness:.5}),iron=new T.MeshStandardMaterial({color:0x646765,metalness:.72,roughness:.45}),blue=new T.MeshStandardMaterial({color:0x2b5778,emissive:0x143451,emissiveIntensity:1.4}),purple=new T.MeshStandardMaterial({color:0x9474d0,emissive:0x372577,emissiveIntensity:2}),flame=new T.MeshBasicMaterial({color:0xffdf85});
const passageGroups=new Map(),roofs=[], roomGroups=new Map(), gatesMesh=new Map(),featureMesh=new Map(),blocked=new Set(),boxGeo=new T.BoxGeometry(1,1,1);
function box(g,x,y,z,w,h,d,m){const o=new T.Mesh(boxGeo,m);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o}
function mesh(g,geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
for(const id of [...data.rooms.map(r=>r.id),'passages']){const g=new T.Group();scene.add(g);roomGroups.set(id,g)}
for(const [k,c] of cells)if(!c.room){const g=new T.Group();roomGroups.get("passages").add(g);passageGroups.set(k,g)}
const themeColors={cavern:[0x6a777a,0x66706c],royal:[0xb19877,0x8d776a],obsidian:[0x504b64,0x62566e],abyss:[0x51464a,0x594850],forge:[0x9b6650,0x9b7160],slag:[0x73675e,0x77645d],quench:[0x697c7d,0x548288],water:[0x627a84,0x456a7a],wet:[0x667b78,0x576e70],war:[0x938278,0x86786b],chapel:[0xc4b59e,0xa79b85],shrine:[0xaaa29a,0x9b8c77],crypt:[0x85817b,0x74716c],stone:[0xa39b90,0x96928a]};
const variants=new Map();function palette(theme){if(!variants.has(theme)){const [w,f]=themeColors[theme]||themeColors.stone;const wm=stone.clone(),fm=floor.clone();wm.color.setHex(w);fm.color.setHex(f);variants.set(theme,[wm,fm]);}return variants.get(theme);}
for(const r of data.rooms){const g=roomGroups.get(r.id);[g.userData.wallMaterial,g.userData.floorMaterial]=palette(r.theme);}
for(const [k,g] of passageGroups){[g.userData.wallMaterial,g.userData.floorMaterial]=palette(cells.get(k).theme);}
function plane(g,x,y,z,w,h,m,rx,ry){const geo=new T.PlaneGeometry(w,h);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/2,uv.getY(i)*h/2);const o=mesh(g,geo,m,x,y,z);o.rotation.set(rx,ry,0);return o}
// An architectural opening spans the room threshold, not the middle of a corridor tile.
const portalList=data.architecturalPortals.map(p=>({...p,side:[-p.direction[1],p.direction[0]],extra:(p.width-2)/2,arrival:[p.passage[0]+p.direction[0],p.passage[1]+p.direction[1]]}));
const portalByPassage=new Map(portalList.map(p=>[key(...p.passage),p]));
const portalSideWalls=new Map();
const niches=new Map(furnishings.filter(f=>f[3]==='wall-niche').map(([room,x,z,type,rot])=>[key(x,z),{room,x,z,rot,dx:-Math.round(Math.sin(rot)),dz:-Math.round(Math.cos(rot))}]));
const insetGroups=[];
function insetWall(g,X,Z,h,n){
 const wrap=new T.Group();g.add(wrap);wrap.position.set(X+n.dx,0,Z+n.dz);wrap.rotation.y=n.rot;
 const width=1.92,height=Math.min(3.12,h-.12);
 // The opening is cut to the projected outline of the actual model. The surrounding
 // blocks stay at the original wall plane, and continuous masonry seals the recess.
 const outline=new T.Shape();outline.moveTo(-1,0);outline.lineTo(1,0);outline.lineTo(1,h);outline.lineTo(-1,h);outline.closePath();
 const hole=new T.Path();data.nicheOutline.forEach(([x,y],i)=>i?hole.lineTo(x*width,y*height):hole.moveTo(x*width,y*height));hole.closePath();outline.holes.push(hole);
 const geo=new T.ShapeGeometry(outline),pos=geo.attributes.position,uv=geo.attributes.uv;
 for(let i=0;i<pos.count;i++)uv.setXY(i,(pos.getX(i)+1)/2,pos.getY(i)/2);
 mesh(wrap,geo,stone,0,0,0);
 plane(wrap,0,h/2,-.44,2,h,stone,0,0);
 // Solid fallback covers the recess if the downloaded model is unavailable.
 const fallback=plane(wrap,0,h/2,.004,2,h,stone,0,0);
 insetGroups.push({wrap,width,height,fallback});
}

for(const p of portalList)for(const sign of [-1,1]){
 const x=p.arrival[0]+p.side[0]*sign,z=p.arrival[1]+p.side[1]*sign;
 portalSideWalls.set(key(x,z),{p,sign});
}
const skirtRects=[];
function wallStrip(g,X,Z,dx,dz,bottom,top,width=2,shiftX=0,shiftZ=0,skirt=false){
 const a=dx?-dx*Math.PI/2:dz===1?Math.PI:0;
 plane(g,X+dx+shiftX,(bottom+top)/2,Z+dz+shiftZ,width,top-bottom,g.userData.wallMaterial||stone,0,a);
 if(skirt){const x=X+dx*.94+shiftX,z=Z+dz*.94+shiftZ,w=dx?.12:width,d=dx?width:.12;skirtRects.push({g,x,z,w,d,dx});}
}
for(const [k,c] of cells){
 const [x,z]=k.split(',').map(Number),X=x*2,Z=z*2,h=c.height,g=c.room?roomGroups.get(c.room):passageGroups.get(k),portal=portalByPassage.get(k),flank=portalSideWalls.get(k);
 plane(g,X,0,Z,2,2,g.userData.floorMaterial||floor,-Math.PI/2,0);
 roofs.push(plane(g,X,h,Z,2,2,g.userData.wallMaterial||stone,Math.PI/2,0));
 for(const [dx,dz] of dirs){
  const n=cells.get(key(x+dx,z+dz));
  if(!n){
   const niche=niches.get(k);
   if(niche&&niche.dx===dx&&niche.dz===dz){insetWall(g,X,Z,h,niche);continue}
   if(portal&&dx*portal.direction[0]+dz*portal.direction[1]===0)continue;
   if(flank&&dx===-flank.p.direction[0]&&dz===-flank.p.direction[1]){
    const {p,sign}=flank,sx=p.side[0]*sign,sz=p.side[1]*sign;
    wallStrip(g,X,Z,dx,dz,0,h,2-p.extra,sx*p.extra/2,sz*p.extra/2,true);
    wallStrip(g,X,Z,dx,dz,p.height,h,p.extra,-sx*(1-p.extra/2),-sz*(1-p.extra/2));
   }else wallStrip(g,X,Z,dx,dz,0,h,2,0,0,true);
  }else if(n.height<h){wallStrip(g,X,Z,dx,dz,n.height,h)}
 }
 if(portal){
  // Expand the final straight section by the exact jamb width. The centre grid lane stays clear.
  const [dx,dz]=portal.direction,[sx,sz]=portal.side,e=portal.extra;
  for(const sign of [-1,1]){
   const sideX=sx*sign,sideZ=sz*sign,px=X+sideX*(1+e/2),pz=Z+sideZ*(1+e/2);
   plane(g,px,0,pz,sx?e:2,sx?2:e,floor,-Math.PI/2,0);
   roofs.push(plane(g,px,h,pz,sx?e:2,sx?2:e,stone,Math.PI/2,0));
   wallStrip(g,X,Z,sideX,sideZ,0,h,2,sideX*e,sideZ*e,true);
   // Short return walls join the wider entrance to the ordinary two-metre passage.
   wallStrip(g,X,Z,-dx,-dz,0,h,e,sideX*(1+e/2),sideZ*(1+e/2),true);
  }
 }
}

// Give horizontal trims priority at right-angle joins; subtract overlapping
// intervals from vertical trims. This removes coplanar top-face flicker while
// preserving the exact wall plane and walkable grid.
const trimPieces=[];
const overlap=(a,b,c,d)=>Math.min(b,d)-Math.max(a,c)>1e-7;
for(const r of skirtRects){
 let ranges=[[r.z-r.d/2,r.z+r.d/2]];
 if(r.dx)for(const q of skirtRects){
  if(q.dx||!overlap(r.x-r.w/2,r.x+r.w/2,q.x-q.w/2,q.x+q.w/2))continue;
  const a=q.z-q.d/2,b=q.z+q.d/2;
  ranges=ranges.flatMap(([lo,hi])=>!overlap(lo,hi,a,b)?[[lo,hi]]:[[lo,Math.min(hi,a)],[Math.max(lo,b),hi]].filter(([x,y])=>y-x>1e-7));
 }
 for(const [lo,hi] of ranges){const z=(lo+hi)/2,d=hi-lo;box(r.g,r.x,.12,z,r.w,.24,d,darkStone);trimPieces.push({x:r.x,z,w:r.w,d,dx:r.dx});}
}
// Merge walls/floors separately from ceiling geometry. The board camera must
// hide actual attached roof meshes, not the detached source tiles.
const roofSources=new Set(roofs),mergedRoofs=[];
for(const g of roomGroups.values()){
 const groups=new Map();
 for(const child of [...g.children])if(child.isMesh){
  const k=child.material.uuid+':'+(roofSources.has(child)?'roof':'masonry');
  if(!groups.has(k))groups.set(k,[]);groups.get(k).push(child);
 }
 for(const list of groups.values()){
  if(list.length<2)continue;
  const isRoof=roofSources.has(list[0]);
  const geometries=list.map(o=>{o.updateMatrix();return o.geometry.clone().applyMatrix4(o.matrix)});
  const merged=Utils.mergeGeometries(geometries);
  geometries.forEach(o=>o.dispose());
  if(merged){
   const batch=new T.Mesh(merged,list[0].material);g.add(batch);
   if(isRoof)mergedRoofs.push(batch);
   for(const o of list)g.remove(o);
  }
 }
}
roofs.splice(0,roofs.length,...roofs.filter(o=>o.parent!==null),...mergedRoofs);
const apparitions=[];
const modelCache=new Map(),modelStats={loaded:0,failed:0},modelJobs=[];
function asset(name){if(!modelCache.has(name))modelCache.set(name,new Promise((resolve,reject)=>new GLTFLoader().load(new URL((name.startsWith('key-')?'../equipment-test-models/':name.startsWith('merchant-stall-')?'../assets/secret-merchants/':'../quest4-lab/assets/furnishings/')+name+'.glb?v=63.45',import.meta.url).href,g=>resolve(g.scene),undefined,reject)));return modelCache.get(name)}
for(const {wrap,width,height,fallback} of insetGroups){
 if(!webgl)continue;
 modelJobs.push(asset('wall-niche').then(original=>{
  const model=original.clone(true);model.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(model),d=b.getSize(new T.Vector3()),mid=b.getCenter(new T.Vector3());
  const sx=width/d.x,sy=height/d.y,sz=.40/d.z;
  model.scale.set(sx,sy,sz);
  // Max front extent is just 7.5cm out of the wall. The hollow face sits behind it.
  model.position.set(-mid.x*sx,-b.min.y*sy,.075-b.max.z*sz);
  wrap.add(model);fallback.visible=false;modelStats.loaded++;
 }).catch(e=>{modelStats.failed++;console.warn('Inset masonry fallback',e)}));
}
// All models are fitted to their reserved tile or overhead span, using actual world bounds.
function decorate(parent,name,fit,offset=[0,0,0],rotation=0,replace=[],material=null,spin=false,anchor=null,onReady=null){
 if(!webgl)return;
 modelJobs.push(asset(name).then(original=>{
  const model=new T.Group();const content=original.clone(true);model.add(content);
  if(name.startsWith('key-'))content.rotation.x=Math.PI/2;
  if(name==='tall-fireplace')content.rotation.y+=Math.PI/2;
  if(name==='small-throne')content.rotation.y+=Math.PI;
  model.updateMatrixWorld(true);
  const bounds=new T.Box3().setFromObject(model),dim=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3());
  if(!Number.isFinite(dim.x+dim.y+dim.z)||Math.max(dim.x,dim.y,dim.z)<=0)throw Error('Invalid model '+name);
  const k=Math.min(fit[0]/Math.max(dim.x,.001),fit[1]/Math.max(dim.y,.001),fit[2]/Math.max(dim.z,.001));
  const wrap=new T.Group();wrap.position.set(...offset);wrap.rotation.y=rotation;
  // Anchors are in the model's local axes, before the parent hearth rotation.
  if(anchor==='rear-corner')wrap.position.x=-1+dim.x*k/2+.012;
  if(anchor==='rear-wall'||anchor==='rear-corner')wrap.position.z=-1+dim.z*k/2+.012;
  const scale=anchor==='secret-hearth'?new T.Vector3(fit[0]/dim.x,fit[1]/dim.y,fit[2]/dim.z):new T.Vector3(k,k,k);
  if(name==='grand-throne')scale.y*=1.16;
  model.scale.copy(scale);model.position.set(-mid.x*scale.x,-bounds.min.y*scale.y,-mid.z*scale.z);
  if(material)model.traverse(o=>{if(o.isMesh)o.material=material});
  wrap.add(model);parent.add(wrap);if(spin){wrap.userData.spin=true;wrap.userData.keySpin=true;wrap.userData.spinSign=name==='enchanted-key'?-1:1};
  for(const child of replace)child.visible=false;modelStats.loaded++;if(onReady)onReady(wrap,dim.clone().multiply(scale));
 }).catch(e=>{modelStats.failed++;console.warn('Furnishing fallback:',name,e)}));
}

const bookColors=[0x63392a,0x43352b,0x564b30,0x354b43,0x343c56,0x715741,0x4e2934].map(color=>new T.MeshStandardMaterial({color,roughness:.93}));
const pages=new T.MeshStandardMaterial({color:0xb5a07b,roughness:1}),bookBand=new T.MeshStandardMaterial({color:0x94744a,roughness:.84});
const bookBatches=new Map();
function book(g,x,y,z,w,h,d,color,flat=false,tilt=0){
 const v=new T.Group();g.add(v);v.position.set(x,y,z);
 if(flat)v.rotation.y=tilt;else v.rotation.z=tilt;
 if(flat){
  box(v,0,h/2,0,w,h*.64,d*.93,pages);
  for(const yy of [.09,.91])box(v,0,h*yy,0,w*1.03,h*.18,d,color);
  box(v,0,h/2,d*.46,w,h,d*.08,color);
 }else{
  box(v,0,h/2,-.01,w*.74,h*.94,d*.90,pages);
  for(const xx of [-.44,.44])box(v,w*xx,h/2,0,w*.12,h,d,color);
  box(v,0,h/2,d*.46,w,h,d*.09,color);
  if(w>.07){box(v,0,h*.20,d*.513,w*.86,.012,.008,bookBand);box(v,0,h*.78,d*.513,w*.86,.012,.008,bookBand)}
 }
}
function bookcase(g,room,x,z,rot){
 let seed=((x+1)*73856093^(z+1)*19349663)>>>0;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const scale=1.38,depth=.30*scale;
 const rearX=-Math.round(Math.sin(rot)),rearZ=-Math.round(Math.cos(rot));
 const wall=!cells.has(key(x+rearX,z+rearZ)),cz=wall?-1+depth/2+.018:-.16;
 const shelf=new T.Group();g.add(shelf);shelf.position.z=cz;
 const fallback=[];fallback.push(box(shelf,0,1.40,-.19,1.38,2.8,.04,wood));
 for(const xx of [-.66,.66])fallback.push(box(shelf,xx,1.40,0,.06,2.8,depth,wood));
 for(const yy of [.035,.51,1,1.49,1.99])fallback.push(box(shelf,0,yy*scale,0,1.32,.055,depth,wood));
 decorate(shelf,'bookcase',[1.38,2.8152,.414],[0,0,0],0,fallback);
 const volumes=new T.Group();shelf.add(volumes);
 // All bookcases have at least one entirely empty shelf, with several partial clusters.
 const empty=Math.floor(rand()*4);
 for(let j=0;j<4;j++){
  if(j===empty||rand()<.20)continue;
  const base=[.056,.544,1.034,1.524][j]*scale;
  let cursor=-.60+rand()*.24, count=2+Math.floor(rand()*8);
  for(let i=0;i<count;i++){
   const w=.055+rand()*.075,h=.25+rand()*.20,d=.23+rand()*.10;
   if(cursor+w>.61)break;
   book(volumes,cursor+w/2,base,.045-rand()*.06,w,h,d,bookColors[Math.floor(rand()*bookColors.length)]);
   cursor+=w+.012+rand()*.022;
   if(i===Math.floor(count/2)&&rand()<.7)cursor+=.09+rand()*.08;
  }
  if(cursor<.34&&rand()<.7){
   for(let n=0;n<1+Math.floor(rand()*2);n++)book(volumes,cursor+.14,base+n*.052,.035,.25,.052,.20,bookColors[Math.floor(rand()*bookColors.length)],true,(rand()-.5)*.22);
  }
 }
 // Debris stays inside the case's already reserved square (no new blocking tiles).
 if(rand()<.68){
  const debris=new T.Group();g.add(debris);
  for(let n=0,c=2+Math.floor(rand()*4);n<c;n++){
   const xx=-.53+rand()*1.06,zz=Math.min(.80,Math.max(cz+depth/2+.16,cz+depth/2+.17+rand()*.35));
   book(debris,xx,.012+n*.047,zz,.23+rand()*.10,.047,.19+rand()*.07,bookColors[Math.floor(rand()*bookColors.length)],true,(rand()-.5)*2.5);
  }
  // Lower each floor book individually unless it overlaps another, avoiding a floating pile.
  for(let i=0;i<debris.children.length;i++){
   const v=debris.children[i];v.position.y=.008;
   for(let j=0;j<i;j++){const other=debris.children[j];if(Math.abs(v.position.x-other.position.x)<.25&&Math.abs(v.position.z-other.position.z)<.22)v.position.y=Math.max(v.position.y,other.position.y+.048)}
  }
 }
 // Batch the small decorative book meshes at room scale, retaining local coordinates.
 let list=bookBatches.get(room);if(!list)bookBatches.set(room,list=[]);
 for(const group of g.children)if(group===shelf)list.push(volumes);else if(group.isGroup)list.push(group);
}
function mergeBookBatches(){
 for(const [room,groups] of bookBatches){
  const root=roomGroups.get(room),byMaterial=new Map();root.updateMatrixWorld(true);
  const inv=root.matrixWorld.clone().invert();
  for(const group of groups){group.traverse(o=>{if(!o.isMesh)return;let list=byMaterial.get(o.material);if(!list)byMaterial.set(o.material,list=[]);list.push(o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)))});group.removeFromParent()}
  for(const [material,list] of byMaterial){const merged=Utils.mergeGeometries(list);if(merged)root.add(new T.Mesh(merged,material));list.forEach(v=>v.dispose())}
 }
}
function furnish(room,x,z,type,rot=0){const k=key(x,z);if(cells.get(k)?.room!==room||features.has(k)||blocked.has(k)||type==='wall-niche')return;blocked.add(k);if(type==='clearance')return;const g=new T.Group();roomGroups.get(room).add(g);g.position.set(x*2,0,z*2);g.rotation.y=rot;
 const upgrade=upgradedFurnishing(data.quest,room,x,z,type);
 if(upgrade!==type){
  const height=cells.get(k).height;
  g.userData.environmentUpgrade=upgrade;
  if(upgrade.startsWith('large-statue-')){
   const base=box(g,0,.27,0,1.72,.54,1.72,darkStone);
   decorate(g,upgrade,[1.72,Math.min(height-.85,5.1),1.72],[0,.54,0],0,[]);
  }else if(upgrade==='grand-throne'){
   // A genuine two-tile-wide throne in the final chamber's NE wall corner.
   for(const [a,b] of finalThroneFootprint){const fk=key(a,b);if(cells.get(fk)?.room!==room||features.has(fk))throw Error('Invalid final throne footprint');blocked.add(fk);}
   g.position.set(85,0,3);g.rotation.y=0;
   decorate(g,upgrade,[3.85,5.5,3.85],[0,0,0]);
  }else if(upgrade==='small-throne'){
   g.rotation.y=0;decorate(g,upgrade,[1.85,2.15,1.85],[0,0,0]);
  }else if(upgrade==='dining-table'){
   // Existing table footprint remains solid. Place items at the loaded table's actual top height.
   box(g,0,.85,0,1.52,.13,1.06,wood);for(const xx of [-.61,.61])for(const zz of [-.39,.39])box(g,xx,.42,zz,.12,.82,.12,wood);
   decorate(g,upgrade,[1.85,1.20,1.85],[0,0,0],0,[...g.children],null,false,null,(wrap,d)=>{
    decorate(g,'candle-holder',[.25,.30,.25],[-d.x*.22,d.y,d.z*.12],0);
    decorate(g,'medieval-goblet',[.19,.26,.19],[d.x*.22,d.y,-d.z*.12],0);
   });
  }else if(upgrade==='hanging-cage'){
   const h=Math.min(2.2,height-1.2),y=height-h-.10;
   decorate(g,upgrade,[1.62,h,1.62],[0,y,0],0,[],null,false,null,(wrap,d)=>{
    const top=y+d.y;box(g,0,(top+height)/2,0,.045,Math.max(.04,height-top),.045,iron);
   });
  }else if(upgrade==='cracked-mirror'){
   decorate(g,upgrade,[1.50,2.4,.8],[0,0,0]);
  }else if(upgrade==='broken-pillar'){
   decorate(g,upgrade,[1.75,Math.min(height-.2,3.0),1.75],[0,0,0],0,[],stone);
  }else if(upgrade==='church-pew'){
   decorate(g,upgrade,[1.85,1.25,1.85],[0,0,0]);
  }else if(upgrade==='lion-statue'){
   box(g,0,.28,0,1.75,.56,1.75,darkStone);decorate(g,upgrade,[1.82,Math.min(height-.7,2.8),1.82],[0,.56,0]);
  }else if(upgrade==='alchemist-workbench'){
   decorate(g,upgrade,[1.85,1.85,1.85],[0,0,0]);
  }
  return;
 }

 if(type==='forge-hearth'){box(g,0,.61,0,1.6,1.22,1.35,darkStone);box(g,0,1.15,-.55,1.6,1.7,.35,iron);for(const dx of [-.35,0,.35])mesh(g,new T.ConeGeometry(.19,.45,7),flame,dx,1.43,0);}
 if(type==='anvil'){box(g,0,.3,0,.82,.6,.7,darkStone);box(g,0,.75,0,.48,.4,.65,iron);box(g,0,1.01,0,1.53,.23,.48,iron);mesh(g,new T.ConeGeometry(.23,.55,4),iron,.95,1.02,0).rotation.z=-Math.PI/2;}
 if(type==='barrel'){mesh(g,new T.CylinderGeometry(.55,.62,1.15,12),wood,0,.575,0);for(const y of [.15,.9])mesh(g,new T.CylinderGeometry(.625,.625,.09,12),iron,0,y,0);decorate(g,'medieval-barrel',[1.35,1.20,1.35],[0,0,0],0,[...g.children],null,false,null,(wrap,d)=>{if((x+z)%7===0)decorate(g,'iron-lantern',[.27,.42,.27],[0,d.y,0]);});}
 if(type==='water-basin'){box(g,0,.22,0,1.85,.44,1.85,darkStone);for(const x of [-.85,.85])box(g,x,.49,0,.15,.24,1.85,stone);for(const z of [-.85,.85])box(g,0,.49,z,1.7,.24,.15,stone);const water=new T.MeshStandardMaterial({color:0x296978,metalness:.45,roughness:.22,transparent:true,opacity:.85});box(g,0,.47,0,1.63,.03,1.63,water);}
 if(type==='weapon-rack'){box(g,0,.13,0,1.6,.26,.66,wood);for(const x of [-.64,.64])box(g,x,.9,-.1,.12,1.8,.12,wood);box(g,0,1.4,-.1,1.5,.12,.17,wood);for(const x of [-.4,0,.4]){box(g,x,1.08,0,.06,1.45,.07,iron);box(g,x,.52,0,.27,.08,.09,gold);}}
 if(type==='pew'){box(g,0,.52,0,1.7,.13,.64,wood);box(g,0,.91,-.3,1.7,.72,.1,wood);for(const x of [-.65,.65])box(g,x,.28,0,.13,.56,.57,wood);}
 if(type==='sarcophagus'){box(g,0,.28,0,1.1,.56,1.72,darkStone);box(g,0,.66,0,1.16,.2,1.78,stone);box(g,0,.78,0,.7,.04,1.2,gold);}
 if(data.quest===11&&room==='hidden'&&x===4&&z===34&&type==='sarcophagus'){decorate(g,'crypt-apparition',[1.2,1.75,1.2],[0,1.03,0],0,[],null,false,null,(wrap)=>{wrap.traverse(o=>{if(!o.isMesh)return;o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.48;o.material.depthWrite=false;o.material.emissive.setHex(0x5375a1);o.material.emissiveIntensity=.42;});apparitions.push({wrap,y:wrap.position.y});});}
 if(type==='shelf')bookcase(g,room,x,z,rot);
 if(type==='pillar'||type==='arch-pier'){box(g,0,.18,0,1.12,.36,1.12,darkStone);mesh(g,new T.CylinderGeometry(.38,.48,Math.min(5.5,cells.get(k).height-.6),10),stone,0,Math.min(3.05,(cells.get(k).height-.6)/2+.3),0);box(g,0,Math.min(5.9,cells.get(k).height-.18),0,1.15,.35,1.15,darkStone)}
 if(type==='armour'){box(g,0,.18,0,1.15,.36,1.15,darkStone);g.add(createArmourDisplay(T));modelStats.loaded++;}
 if(type==='statue'){box(g,0,.18,0,1.15,.36,1.15,darkStone);const m=darkStone;for(const dx of [-.19,.19]){box(g,dx,.73,0,.22,.85,.28,m);box(g,dx*2.05,1.48,0,.2,.7,.23,m)}box(g,0,1.4,0,.62,.77,.38,m);mesh(g,new T.SphereGeometry(.23,10,8),m,0,1.99,0);}
 if(type==='table'){box(g,0,.85,0,1.52,.13,1.06,wood);for(const xx of [-.61,.61])for(const zz of [-.39,.39])box(g,xx,.42,zz,.12,.82,.12,wood);decorate(g,room==='annex'?'scroll-02':'scroll-01',[.5,.16,.6],[0,.92,0])}
 if(type==='pillar'||type==='arch-pier'){decorate(g,'church-pier',[1.75,Math.min(cells.get(k).height,type==='arch-pier'?5.15:8.4),1.75],[0,0,0],0,[...g.children],stone)}
 
 if(type==='statue')decorate(g,'demon-statue',[1.65,2.4,1.65],[0,.36,0],0,g.children.slice(1));
 if(type==='corner-fireplace'||type==='castle-fireplace'){
  const corner=type==='corner-fireplace';
  // Both assets stand directly on the floor. No decorative plinth under a hearth.
  const fallback=box(g,corner?-.08:0,1.2,-.25,corner?1.8:2.8,2.4,1.48,darkStone);
  decorate(g,type,corner?[1.92,3.2,1.92]:[3.05,3.2,1.84],[0,0,0],0,[fallback],null,false,corner?'rear-corner':'rear-wall');
 }
 if(['demon-statue','mother-child-statue','brazier-pier'].includes(type)){
  const foot=box(g,0,.12,0,1.58,.24,1.58,darkStone);
  const fallback=box(g,0,.84,0,1.25,1.2,1.15,darkStone);
  decorate(g,type,[type==='castle-fireplace'?3.05:1.84,type.includes('fireplace')?3.2:2.7,1.84],[0,.24,0],0,[fallback]);
  if(type==='brazier-pier'){const fire=mesh(g,new T.ConeGeometry(.18,.45,7),flame,0,1.48,0);fire.userData.brazier=true}
 }
}
for(const args of furnishings)furnish(...args);
const knockerRows=knockerSites(data.quest,cells,key);
for(const {room,x,z,dx,dz,y} of knockerRows){
 const g=roomGroups.get(room);
 // Keep back of the shallow model touching the wall and its face pointed into the room.
 const angle=Math.atan2(-dx,-dz);const wrap=new T.Group();
 wrap.rotation.y=angle;wrap.position.set(x*2+dx*.995,y-.24,z*2+dz*.995);g.add(wrap);
 decorate(wrap,'iron-knocker',[.42,.48,.16],[0,0,.08],0,[],null,false,null,(model,d)=>{model.position.y=.24-d.y/2;model.position.z=d.z/2;});
}
mergeBookBatches();
// Each chapter's large rooms receive its own overhead and floor detail.
for(const r of data.rooms){if(r.ceilingMetres<8)continue;const g=roomGroups.get(r.id),xs=r.tiles.map(t=>t[0]),zs=r.tiles.map(t=>t[1]),midX=(Math.min(...xs)+Math.max(...xs)),midZ=(Math.min(...zs)+Math.max(...zs));if(['chapel','shrine'].includes(r.theme)){for(const z of [midZ-4,midZ+4])decorate(g,'church-rib',[8,6.8,.9],[midX,r.ceilingMetres-6.9,z],0,[],g.userData.wallMaterial);const ring=mesh(g,new T.RingGeometry(.8,1.4,12),gold,midX,.015,midZ);ring.rotation.x=-Math.PI/2;}else if(r.theme==='forge'){for(const z of [midZ-4,midZ+4])box(g,midX,r.ceilingMetres-.4,z,10,.55,.45,iron);}}
// Full-height pointed stone arch: its rear face meets the room threshold exactly.
for(const p of portalList){
 const [dx,dz]=p.direction,[x,z]=p.passage,g=passageGroups.get(key(x,z));
 const angle=Math.atan2(-dx,-dz); // model front faces arriving adventurers
 decorate(g,'arch-doorway',[p.width,p.height,p.depth],[x*2+dx*(1-p.depth/2),0,z*2+dz*(1-p.depth/2)],angle);
}
for(const [k,g] of gates){
 const alongX=dirs.filter(([dx,dz])=>cells.has(key(g.x+dx,g.z+dz))).every(([dx,dz])=>dz===0),o=new T.Group();passageGroups.get(k).add(o);o.position.set(g.x*2,0,g.z*2);if(alongX)o.rotation.y=Math.PI/2;
 if(g.gate==='secret'){
  // Flush masonry face at the room threshold. No hinges, bands, handles or visible doorway outline.
  const side=dirs.find(([dx,dz])=>cells.get(key(g.x+dx,g.z+dz))?.room===g.fromRoom);
  if(side){o.position.x+=side[0]*.98;o.position.z+=side[1]*.98;}
  const wallMat=roomGroups.get(g.fromRoom)?.userData.wallMaterial||stone;plane(o,0,1.6,0,2,3.2,wallMat,0,0);plane(o,0,1.6,-.12,2,3.2,wallMat,0,Math.PI);
  const hearth=secretFireplace(data.quest,g.id);
  if(hearth&&side){
   const faceAngle=Math.atan2(side[0],side[1])-o.rotation.y;
   const facade=new T.Group();o.add(facade);facade.rotation.y=faceAngle;
   // Masonry backing remains with the facade; all slide down together, clear of adjacent props.
   if(hearth==='sacrificial-altar')decorate(facade,hearth,[1.88,1.32,.78],[0,0,.35],0,[],null,false,null,(wrap,d)=>{wrap.position.z=.035+d.z/2;});
   else decorate(facade,hearth,[1.88,3.10,.68],[0,0,.35],0,[],null,false,'secret-hearth',(wrap,d)=>{wrap.position.z=.035+d.z/2;});
  }

 }else{
  box(o,0,1.34,0,1.68,2.68,.24,wood);for(const y of [.35,2.2])box(o,0,y,.14,1.7,.12,.09,iron);box(o,.56,1.18,.16,.15,.25,.09,gold);
  if(g.gate==='boss'&&g.toRoom==='boss'){
   // The entire closed sculpted gate retracts with the existing gate animation.
   // Its static header uses the same masonry as the passage and is not part of the moving door.
   const frame=new T.Group();passageGroups.get(k).add(frame);frame.position.copy(o.position);frame.rotation.copy(o.rotation);
   const header=box(frame,0,2.69,0,2,1.02,.48,passageGroups.get(k).userData.wallMaterial||stone);
   // Keep the normal fallback and its original height until the sculpted asset resolves.
   header.visible=false;
   const fallback=[...o.children];
   const jobCount=modelJobs.length;
   decorate(o,[5,7,10].includes(data.quest)?'boss-gateway-03':'boss-gateway-02',[1.98,2.6,.48],[0,0,0],0,fallback);
   if(modelJobs.length>jobCount)modelJobs[modelJobs.length-1].then(()=>{header.visible=fallback.every(n=>!n.visible);});
  }else{
   const grille=(data.quest===7&&g.id==='gate13')||(data.quest===10&&g.id==='gate14');
   decorate(o,grille?'portcullis':'medieval-gate',grille?[1.98,2.8,.60]:[1.84,2.8,.4],[0,0,0],0,[...o.children]);
   if(g.gate==='locked'||g.key)for(const front of [-1,1])box(o,0,1.03,front*.24,.22,.31,.10,iron);
  }
 }
 o.userData.gateId=g.id;gatesMesh.set(g.id,o);
}
for(const [k,f] of features){const g=new T.Group();roomGroups.get(f.room).add(g);g.position.set(f.x*2,0,f.z*2);featureMesh.set(f.id,g);if(['seal','book','key','chest','merchant'].includes(f.type))blocked.add(k);
 if(f.type==='seal'||f.type==='book'||f.type==='key'){box(g,0,.16,0,.92,.32,.92,darkStone);box(g,0,.54,0,.59,.62,.59,stone);box(g,0,.88,0,1,.12,1,darkStone);if(f.type==='seal'){const o=mesh(g,new T.OctahedronGeometry(.4),purple,0,1.35,0);o.userData.spin=true;decorate(g,'floor-lever',[.58,.6,.58],[.49,0,.39])}else if(f.type==='book'){box(g,0,1,0,.62,.12,.45,wood);box(g,0,1.08,0,.54,.045,.39,gold)}else{const o=mesh(g,new T.TorusGeometry(.12,.038,8,16),gold,0,1.23,0);box(g,0,1.02,0,.055,.25,.055,gold);box(g,.06,.94,0,.12,.06,.06,gold);decorate(g,keyVisual(data.quest,f.id),[.53,.54,.53],[0,1.02,0],0,g.children.slice(3),null,true)}}
 if(f.type==='chest'){box(g,0,.32,0,1.15,.64,.81,wood);box(g,0,.73,0,1.2,.2,.85,wood);for(const xx of [-.39,.39])box(g,xx,.42,.42,.1,.67,.06,iron);box(g,0,.54,.45,.2,.14,.07,gold)}
 if(f.type==='trap')g.visible=false;
 if(f.type==='merchant'){
  const stall=data.merchantStall;
  for(const t of stall.footprint)blocked.add(key(...t));
  g.position.set(stall.centre[0]*2,0,stall.centre[1]*2);g.rotation.y=stall.rotation;
  const old=[box(g,0,.53,0,2.48,1.06,1.38,wood),box(g,0,1.05,0,2.58,.1,1.50,wood),box(g,0,2.65,0,2.68,.16,1.84,blue)];
  decorate(g,'merchant-stall-'+stall.theme,stall.fit,[0,0,0],0,old);
 }
 if(f.type==='exit'){for(let i=0;i<5;i++)box(g,0,.05+i*.09,-.65+i*.3,1.58,.1+i*.18,.31,darkStone)}
}

// No lab boss model is inserted. Real gameplay creates and rigs its enemy actor.
// The boss entry condition remains a hard grid guard until all objectives are met.
return {data,cells,gates,features,roomGroups,passageGroups,roofs,gatesMesh,featureMesh,blocked,modelStats,trimPieces,knockerRows,
 ready:(async()=>{let n=0;while(n<modelJobs.length){const jobs=modelJobs.slice(n);n=modelJobs.length;await Promise.allSettled(jobs)}})(),newState,gateReady,canEnterBoss:canTestBoss,canEscape,
 walkable:(x,z,state)=>walkable(x,z,state,blocked),
 route:(start,end,state)=>route(start,end,state,blocked),
 bossSpawn:[...features.values()].find(f=>f.type==='boss'),
 start:[...data.start],secretOpeningMs:data.secretOpeningMs,
 animateApparitions(now){for(const {wrap,y} of apparitions){wrap.position.y=y+.09*Math.sin(now*.0014);wrap.rotation.y=.13*Math.sin(now*.0008);}},
 dispose(){for(const group of roomGroups.values())group.removeFromParent();}
};
}

export {keyVisual};
