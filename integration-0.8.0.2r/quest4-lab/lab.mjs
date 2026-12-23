import * as T from './three/three.module.js';
import { GLTFLoader } from './three/GLTFLoader.js';
import * as Utils from './three/BufferGeometryUtils.js';
import {data} from './quest4-data.mjs';
import {cells,gates,features,key,dirs,newState,gateReady,walkable,route,canTestBoss,canEscape,furnishings} from './quest4-routes.mjs';
const $=id=>document.getElementById(id);
try{
const scene=new T.Scene();scene.background=new T.Color(0x0c0a09);scene.fog=new T.FogExp2(0x0c0a09,.022);
let webgl=true;const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;$('view').append(renderer.domElement);
const camera=new T.PerspectiveCamera(68,innerWidth/innerHeight,.05,140);
scene.add(new T.HemisphereLight(0xb6af9e,0x2b2119,1.2));const lamp=new T.PointLight(0xffc789,14,14,1.8);scene.add(lamp);
function texture(kind){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');let seed=5;const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 g.fillStyle='#352e27';g.fillRect(0,0,256,256);
 const h=kind==='wall'?64:128,w=kind==='wall'?128:128;
 for(let y=0;y<256;y+=h)for(let x=-w;x<256;x+=w){const ox=x+(kind==='wall'&&y/h%2?w/2:0);let a=kind==='wall'?105:89;a+=rnd()*22;g.fillStyle='rgb('+[a,a*.93,a*.81].map(Math.round).join(',')+')';g.fillRect(ox+2,y+2,w-4,h-4);g.fillStyle='#ffffff18';g.fillRect(ox+3,y+3,w-6,3);g.fillStyle='#00000035';g.fillRect(ox+3,y+h-5,w-6,3)}
 for(let i=0;i<18000;i++){g.fillStyle=rnd()>.5?'#ffffff09':'#00000012';g.fillRect(rnd()*256,rnd()*256,1+rnd()*3,1+rnd()*3)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
}
const stone=new T.MeshStandardMaterial({map:texture('wall'),roughness:.9}),floor=new T.MeshStandardMaterial({map:texture('floor'),roughness:.95}),darkStone=new T.MeshStandardMaterial({color:0x4b4035,roughness:.92}),wood=new T.MeshStandardMaterial({color:0x42291a,roughness:.95}),gold=new T.MeshStandardMaterial({color:0xb59750,metalness:.6,roughness:.5}),iron=new T.MeshStandardMaterial({color:0x646765,metalness:.72,roughness:.45}),blue=new T.MeshStandardMaterial({color:0x2b5778,emissive:0x143451,emissiveIntensity:1.4}),purple=new T.MeshStandardMaterial({color:0x9474d0,emissive:0x372577,emissiveIntensity:2}),flame=new T.MeshBasicMaterial({color:0xffdf85});
const roomGroups=new Map(), gatesMesh=new Map(),featureMesh=new Map(),blocked=new Set(),boxGeo=new T.BoxGeometry(1,1,1);
function box(g,x,y,z,w,h,d,m){const o=new T.Mesh(boxGeo,m);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o}
function mesh(g,geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
for(const id of [...data.rooms.map(r=>r.id),'passages']){const g=new T.Group();scene.add(g);roomGroups.set(id,g)}
function plane(g,x,y,z,w,h,m,rx,ry){const geo=new T.PlaneGeometry(w,h);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/2,uv.getY(i)*h/2);const o=mesh(g,geo,m,x,y,z);o.rotation.set(rx,ry,0);return o}
// An architectural opening spans the room threshold, not the middle of a corridor tile.
const portalList=data.architecturalPortals.map(p=>({...p,side:[-p.direction[1],p.direction[0]],extra:(p.width-2)/2,arrival:[p.passage[0]+p.direction[0],p.passage[1]+p.direction[1]]}));
const portalByPassage=new Map(portalList.map(p=>[key(...p.passage),p]));
const portalSideWalls=new Map();
for(const p of portalList)for(const sign of [-1,1]){
 const x=p.arrival[0]+p.side[0]*sign,z=p.arrival[1]+p.side[1]*sign;
 portalSideWalls.set(key(x,z),{p,sign});
}
function wallStrip(g,X,Z,dx,dz,bottom,top,width=2,shiftX=0,shiftZ=0,skirt=false){
 const a=dx?-dx*Math.PI/2:dz===1?Math.PI:0;
 plane(g,X+dx+shiftX,(bottom+top)/2,Z+dz+shiftZ,width,top-bottom,stone,0,a);
 if(skirt)box(g,X+dx*.94+shiftX,.12,Z+dz*.94+shiftZ,dx?.12:width,.24,dx?width:.12,darkStone);
}
for(const [k,c] of cells){
 const [x,z]=k.split(',').map(Number),X=x*2,Z=z*2,h=c.height,g=roomGroups.get(c.room||'passages'),portal=portalByPassage.get(k),flank=portalSideWalls.get(k);
 plane(g,X,0,Z,2,2,floor,-Math.PI/2,0);
 plane(g,X,h,Z,2,2,stone,Math.PI/2,0);
 for(const [dx,dz] of dirs){
  const n=cells.get(key(x+dx,z+dz));
  if(!n){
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
   plane(g,px,h,pz,sx?e:2,sx?2:e,stone,Math.PI/2,0);
   wallStrip(g,X,Z,sideX,sideZ,0,h,2,sideX*e,sideZ*e,true);
   // Short return walls join the wider entrance to the ordinary two-metre passage.
   wallStrip(g,X,Z,-dx,-dz,0,h,e,sideX*(1+e/2),sideZ*(1+e/2),true);
  }
 }
}

// Combine static masonry per room and material: fewer draw calls in the expanded map.
for(const g of roomGroups.values()){
 const groups=new Map();
 for(const child of [...g.children])if(child.isMesh){const k=child.material.uuid;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(child)}
 for(const list of groups.values()){
  if(list.length<2)continue;
  const geometries=list.map(o=>{o.updateMatrix();return o.geometry.clone().applyMatrix4(o.matrix)});
  const merged=Utils.mergeGeometries(geometries);
  geometries.forEach(o=>o.dispose());
  if(merged){g.add(new T.Mesh(merged,list[0].material));for(const o of list)g.remove(o)}
 }
}
const modelCache=new Map(),modelStats={loaded:0,failed:0};
function asset(name){if(!modelCache.has(name))modelCache.set(name,new Promise((resolve,reject)=>new GLTFLoader().load('./assets/furnishings/'+name+'.glb',g=>resolve(g.scene),undefined,reject)));return modelCache.get(name)}
// All models are fitted to their reserved tile or overhead span, using actual world bounds.
function decorate(parent,name,fit,offset=[0,0,0],rotation=0,replace=[],material=null,spin=false,anchor=null){
 if(!webgl)return;
 asset(name).then(original=>{
  const model=original.clone(true);model.updateMatrixWorld(true);
  const bounds=new T.Box3().setFromObject(model),dim=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3());
  if(!Number.isFinite(dim.x+dim.y+dim.z)||Math.max(dim.x,dim.y,dim.z)<=0)throw Error('Invalid model '+name);
  const k=Math.min(fit[0]/Math.max(dim.x,.001),fit[1]/Math.max(dim.y,.001),fit[2]/Math.max(dim.z,.001));
  const wrap=new T.Group();wrap.position.set(...offset);wrap.rotation.y=rotation;
  // Anchors are in the model's local axes, before the parent hearth rotation.
  if(anchor==='rear-corner')wrap.position.x=-1+dim.x*k/2+.012;
  if(anchor)wrap.position.z=-1+dim.z*k/2+.012;model.scale.setScalar(k);model.position.set(-mid.x*k,-bounds.min.y*k,-mid.z*k);
  if(material)model.traverse(o=>{if(o.isMesh)o.material=material});
  wrap.add(model);parent.add(wrap);if(spin){wrap.userData.spin=true;wrap.userData.keySpin=true;wrap.userData.spinSign=name==='enchanted-key'?-1:1};
  for(const child of replace)child.visible=false;modelStats.loaded++;
 }).catch(e=>{modelStats.failed++;console.warn('Furnishing fallback:',name,e)});
}

function furnish(room,x,z,type,rot=0){const k=key(x,z);if(cells.get(k)?.room!==room||features.has(k)||blocked.has(k))return;blocked.add(k);if(type==='clearance')return;const g=new T.Group();roomGroups.get(room).add(g);g.position.set(x*2,0,z*2);g.rotation.y=rot;
 if(type==='shelf'){box(g,0,1.25,0,1.5,2.5,.48,wood);for(let j=0;j<4;j++){box(g,0,.25+j*.57,.25,1.5,.07,.62,wood);for(let i=0;i<7;i++)box(g,-.6+i*.19,.47+j*.57,.35,.12,.35-(i%3)*.035,.28,i%3===0?gold:i%3===1?darkStone:blue)}}
 if(type==='pillar'||type==='arch-pier'){box(g,0,.18,0,1.12,.36,1.12,darkStone);mesh(g,new T.CylinderGeometry(.38,.48,5.5,10),stone,0,3.05,0);box(g,0,5.9,0,1.15,.35,1.15,darkStone)}
 if(type==='statue'||type==='armour'){box(g,0,.18,0,1.15,.36,1.15,darkStone);const m=type==='armour'?iron:darkStone;for(const dx of [-.19,.19]){box(g,dx,.73,0,.22,.85,.28,m);box(g,dx*2.05,1.48,0,.2,.7,.23,m)}box(g,0,1.4,0,.62,.77,.38,m);mesh(g,new T.SphereGeometry(.23,10,8),m,0,1.99,0);if(type==='armour')box(g,0,2.02,.21,.31,.08,.08,gold)}
 if(type==='table'){box(g,0,.85,0,1.52,.13,1.06,wood);for(const xx of [-.61,.61])for(const zz of [-.39,.39])box(g,xx,.42,zz,.12,.82,.12,wood);decorate(g,room==='annex'?'scroll-02':'scroll-01',[.5,.16,.6],[0,.92,0])}
 if(type==='pillar'||type==='arch-pier'){decorate(g,'church-pier',[1.75,type==='arch-pier'?5.15:8.4,1.75],[0,0,0],0,[...g.children],stone)}
 if(type==='statue')decorate(g,'demon-statue',[1.65,2.4,1.65],[0,.36,0],0,g.children.slice(1));
 if(type==='corner-fireplace'||type==='castle-fireplace'){
  const corner=type==='corner-fireplace';
  // Both assets stand directly on the floor. No decorative plinth under a hearth.
  const fallback=box(g,corner?-.08:0,1.2,-.25,corner?1.8:2.8,2.4,1.48,darkStone);
  decorate(g,type,corner?[1.92,3.2,1.92]:[3.05,3.2,1.84],[0,0,0],0,[fallback],null,false,corner?'rear-corner':'rear-wall');
 }
 if(['demon-statue','mother-child-statue','brazier-pier','wall-niche'].includes(type)){
  const foot=box(g,0,.12,0,1.58,.24,1.58,darkStone);
  const fallback=box(g,0,.84,0,1.25,1.2,1.15,darkStone);
  decorate(g,type,[type==='castle-fireplace'?3.05:1.84,type.includes('fireplace')?3.2:2.7,1.84],[0,.24,0],0,[fallback]);
  if(type==='brazier-pier'){const fire=mesh(g,new T.ConeGeometry(.18,.45,7),flame,0,1.48,0);fire.userData.brazier=true}
 }
}
for(const args of furnishings)furnish(...args);
for(const [room,z] of [['atrium',26],['atrium',33],['boss',4],['boss',11]]){
 const g=roomGroups.get(room);
 decorate(g,'church-rib',[8,6.8,.9],[46,5.15,z*2],0,[],stone);
}
for(const [x,z] of [[19,17],[22,18],[25,19]]){const g=roomGroups.get('observatory');const ring=mesh(g,new T.RingGeometry(.15,.75,5),gold,x*2,.012,z*2);ring.rotation.x=-Math.PI/2}
// Full-height pointed stone arch: its rear face meets the room threshold exactly.
for(const p of portalList){
 const [dx,dz]=p.direction,[x,z]=p.passage,g=roomGroups.get('passages');
 const angle=Math.atan2(-dx,-dz); // model front faces arriving adventurers
 decorate(g,'arch-doorway',[p.width,p.height,p.depth],[x*2+dx*(1-p.depth/2),0,z*2+dz*(1-p.depth/2)],angle);
}
for(const [k,g] of gates){
 const alongX=dirs.filter(([dx,dz])=>cells.has(key(g.x+dx,g.z+dz))).every(([dx,dz])=>dz===0),o=new T.Group();roomGroups.get('passages').add(o);o.position.set(g.x*2,0,g.z*2);if(alongX)o.rotation.y=Math.PI/2;
 if(g.gate==='secret'){
  // Flush masonry face at the room threshold. No hinges, bands, handles or visible doorway outline.
  const side=dirs.find(([dx,dz])=>cells.get(key(g.x+dx,g.z+dz))?.room===g.fromRoom);
  if(side){o.position.x+=side[0]*.98;o.position.z+=side[1]*.98;}
  plane(o,0,1.6,0,2,3.2,stone,0,0);plane(o,0,1.6,-.12,2,3.2,stone,0,Math.PI);
 }else{
  box(o,0,1.34,0,1.68,2.68,.24,wood);for(const y of [.35,2.2])box(o,0,y,.14,1.7,.12,.09,iron);box(o,.56,1.18,.16,.15,.25,.09,gold);
  decorate(o,'medieval-gate',[1.84,2.8,.4],[0,0,0],0,[...o.children]);
 }
 gatesMesh.set(g.id,o);
}
for(const [k,f] of features){const g=new T.Group();roomGroups.get(f.room).add(g);g.position.set(f.x*2,0,f.z*2);featureMesh.set(f.id,g);if(['seal','book','key','chest','merchant','boss'].includes(f.type))blocked.add(k);
 if(f.type==='seal'||f.type==='book'||f.type==='key'){box(g,0,.16,0,.92,.32,.92,darkStone);box(g,0,.54,0,.59,.62,.59,stone);box(g,0,.88,0,1,.12,1,darkStone);if(f.type==='seal'){const o=mesh(g,new T.OctahedronGeometry(.4),purple,0,1.35,0);o.userData.spin=true;decorate(g,'floor-lever',[.58,.6,.58],[.49,0,.39])}else if(f.type==='book'){box(g,0,1,0,.62,.12,.45,wood);box(g,0,1.08,0,.54,.045,.39,gold)}else{const o=mesh(g,new T.TorusGeometry(.12,.038,8,16),gold,0,1.23,0);box(g,0,1.02,0,.055,.25,.055,gold);box(g,.06,.94,0,.12,.06,.06,gold);decorate(g,f.id==='silver'?'enchanted-key':'ornate-key',[.53,.54,.53],[0,1.02,0],0,g.children.slice(3),null,true)}}
 if(f.type==='chest'){box(g,0,.32,0,1.15,.64,.81,wood);box(g,0,.73,0,1.2,.2,.85,wood);for(const xx of [-.39,.39])box(g,xx,.42,.42,.1,.67,.06,iron);box(g,0,.54,.45,.2,.14,.07,gold)}
 if(f.type==='trap')box(g,0,.018,0,1.45,.036,1.45,iron);
 if(f.type==='merchant'){box(g,0,.54,0,1.45,1.08,.83,wood);box(g,0,1.11,0,1.6,.08,.95,wood);box(g,0,2.2,-.52,1.8,.14,1.4,blue)}
 if(f.type==='exit'){for(let i=0;i<5;i++)box(g,0,.05+i*.09,-.65+i*.3,1.58,.1+i*.18,.31,darkStone)}
}
let mixer=null,bossLoaded=false;
const bossGroup=featureMesh.get('boss');new GLTFLoader().load('./assets/arcane-sentinel-candidate.glb',gltf=>{const m=gltf.scene,b=new T.Box3().setFromObject(m),s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3()),scale=2.5/s.y;m.scale.setScalar(scale);m.position.set(-c.x*scale,-b.min.y*scale,-c.z*scale);bossGroup.add(m);mixer=new T.AnimationMixer(m);const idle=gltf.animations.find(a=>a.name.toLowerCase()==='idle');if(idle)mixer.clipAction(idle).play();bossLoaded=true;},undefined,()=>{box(bossGroup,0,1.2,0,.8,2.4,.6,iron);message('Sentinel model failed to load — placeholder shown')});
let state=newState(),pos=[...data.start],heading=0,board=false,queue=[],motion=null,visited=new Set(),last=performance.now();
const music=new Audio();music.loop=true;music.volume=.34;let musicOn=false,musicMode='';
function setMusic(mode){if(!musicOn)return;if(mode===musicMode)return;musicMode=mode;music.src='./music/q04-arcane-sentinel-'+mode+'-v3.mp3';music.loop=mode!=='victory';music.play().catch(()=>{});}
music.onended=()=>setMusic('ambient');
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent='Music: '+(musicOn?'on':'off');if(musicOn){musicMode='';setMusic(cells.get(key(...pos))?.room==='boss'&&!state.boss?'boss':'ambient')}else music.pause()};
function message(s){$('message').textContent=s}
function nearby(){const candidates=[];for(const [k,g] of gates)if(!state.opened.has(g.id)&&Math.abs(g.x-pos[0])+Math.abs(g.z-pos[1])<=1)candidates.push({kind:'gate',entry:g,d:Math.abs(g.x-pos[0])+Math.abs(g.z-pos[1])});for(const f of features.values())if(!state.claimed.has(f.id)&&Math.abs(f.x-pos[0])+Math.abs(f.z-pos[1])<=1)candidates.push({kind:'feature',entry:f,d:Math.abs(f.x-pos[0])+Math.abs(f.z-pos[1])});const [dx,dz]=dirs[heading];return candidates.sort((a,b)=>a.d-b.d||Number(b.entry.x===pos[0]+dx&&b.entry.z===pos[1]+dz)-Number(a.entry.x===pos[0]+dx&&a.entry.z===pos[1]+dz))[0]}
function interact(){if(motion||queue.length)return;const n=nearby();if(!n){message('Nothing to interact with nearby');return}const f=n.entry;
 if(n.kind==='gate'){if(f.gate!=='secret'&&!gateReady(f,state)){message('Locked: needs '+f.gate);return}state.opened.add(f.id);const gateObject=gatesMesh.get(f.id);if(f.gate==='secret'){gateObject.userData.opening=performance.now();gateObject.userData.startY=gateObject.position.y;}else gateObject.visible=false;message(f.gate==='secret'?'Secret passage uncovered':'Gate opened');update();return}
 if(f.type==='boss'){if(!canTestBoss(state)){message('Recover the grimoire and destroy all three seals before testing the boss exit.');return}state.boss=true;bossGroup.visible=false;setMusic('victory');message('Boss marked defeated for route testing (no combat simulation).')}
 else if(f.type==='exit'){if(!canEscape(state)){message('Complete all required objectives first');return}state.escaped=true;message('Route validated: exit reached. Campaign save unchanged.')}
 else if(f.type==='seal'){state.seals.add(f.id);message(f.name+' deactivated')}
 else if(f.type==='key'||f.type==='book'){state.items.add(f.id);message(f.name+' acquired')}
 else if(f.type==='merchant'){message('Optional merchant placement — shop not integrated in this lab')}
 else if(f.type==='trap'){message('Trap location tested — damage is disabled in this lab')}
 else message(f.name+' inspected — loot is not awarded in this lab');
 state.claimed.add(f.id);if(!['exit','merchant','trap','chest','boss'].includes(f.type))featureMesh.get(f.id).visible=false;update();
}
function update(){const room=cells.get(key(...pos))?.room;const r=data.rooms.find(r=>r.id===room);if(room)visited.add(room);for(const [k,c] of cells){const [x,z]=k.split(',').map(Number),g=gates.get(k);if(g?.gate==='secret'&&!state.opened.has(g.id))continue;if((room&&c.room===room)||Math.abs(x-pos[0])+Math.abs(z-pos[1])<=1)seenCells.add(k);}for(const r of data.rooms)roomGroups.get(r.id).visible=r.tiles.some(([x,z])=>Math.abs(x-pos[0])+Math.abs(z-pos[1])<=17);$('status').textContent=r?.name||'Connecting passage';$('objective').textContent='Grimoire '+(state.items.has('grimoire')?'✓':'○')+'\nArcane seals '+state.seals.size+'/3\nKeys '+['bronze','silver','obsidian'].filter(i=>state.items.has(i)).length+'/3\nSentinel '+(state.boss?'✓':'○')+' · Escape '+(state.escaped?'✓':'○');const n=nearby();$('interact').disabled=!n||!!motion||queue.length>0;$('interact').textContent=n?.kind==='gate'?(n.entry.gate==='secret'?'Search wall':'Open gate'):n?.entry.type==='boss'?'Test boss defeat':n?.entry.type==='seal'?'Deactivate seal':n?.entry.type==='exit'?'Test escape':'Interact';if(room==='boss'&&!state.boss)setMusic('boss');if(board)drawMap()}
function step(p){if([...gatesMesh.values()].some(o=>o.userData.opening!=null)){message('Wait for the concealed passage to open');queue=[];return}if(!walkable(...p,state,blocked)){message('Blocked: wall, furnishing or locked gate');queue=[];return}const h=dirs.findIndex(([x,z])=>pos[0]+x===p[0]&&pos[1]+z===p[1]);if(h<0)return;heading=h;motion={from:[...pos],to:p,t:performance.now()};$('interact').disabled=true}
function manual(sign=1){if(motion||queue.length)return;const [dx,dz]=dirs[heading];step([pos[0]+dx*sign,pos[1]+dz*sign])}
$('forward').onclick=()=>manual();$('back').onclick=()=>manual(-1);$('left').onclick=()=>{if(!motion)heading=(heading+3)%4};$('right').onclick=()=>{if(!motion)heading=(heading+1)%4};$('interact').onclick=interact;
const canvas=$('map'),ctx=canvas.getContext('2d');let transform,exploreMap=false,seenCells=new Set();
$('mapmode').onclick=()=>{exploreMap=!exploreMap;$('mapmode').textContent=exploreMap?'Full map':'Explore map';if(board)drawMap()};
function drawMap(){const d=Math.min(devicePixelRatio,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);const pad=60,scale=Math.min((innerWidth-2*pad)/data.mapWidth,(innerHeight-2*pad)/data.mapHeight);const ox=(innerWidth-scale*data.mapWidth)/2,oz=(innerHeight-scale*data.mapHeight)/2;transform={scale,ox,oz};ctx.fillStyle='#0d0c0a';ctx.fillRect(0,0,innerWidth,innerHeight);for(const [k,c] of cells){if(exploreMap&&!seenCells.has(k))continue;const [x,z]=k.split(',').map(Number);ctx.fillStyle=blocked.has(k)?'#383028':c.room===cells.get(key(...pos))?.room?'#746145':visited.has(c.room)?'#514738':c.room?'#332e29':'#635846';ctx.fillRect(ox+x*scale,oz+z*scale,scale-.5,scale-.5)}
for(const [k,g] of gates){if(state.opened.has(g.id)||exploreMap&&(g.gate==='secret'||!seenCells.has(k)))continue;ctx.fillStyle=g.gate==='secret'?'#9062ac':'#d6a252';ctx.fillRect(ox+g.x*scale,oz+g.z*scale,scale,scale)}
 for(const f of features.values()){if(state.claimed.has(f.id)||exploreMap&&!seenCells.has(key(f.x,f.z)))continue;ctx.fillStyle=f.type==='seal'?'#bc96fa':f.type==='boss'?'#e67656':f.type==='trap'?'#a95050':'#ead6a9';ctx.beginPath();ctx.arc(ox+(f.x+.5)*scale,oz+(f.z+.5)*scale,Math.max(2,scale*.23),0,Math.PI*2);ctx.fill()}
 ctx.fillStyle='#f6e4b8';ctx.textAlign='center';ctx.font=Math.max(8,Math.min(12,scale*.77))+'px Georgia';for(const r of data.rooms){if(exploreMap&&!visited.has(r.id))continue;const cx=r.tiles.reduce((a,v)=>a+v[0],0)/r.tiles.length,cz=r.tiles.reduce((a,v)=>a+v[1],0)/r.tiles.length;ctx.fillText(r.name,ox+(cx+.5)*scale,oz+(cz+.5)*scale)}
 ctx.fillStyle='#81d6b9';ctx.beginPath();ctx.arc(ox+(pos[0]+.5)*scale,oz+(pos[1]+.5)*scale,scale*.4,0,Math.PI*2);ctx.fill();
}
canvas.addEventListener('pointerdown',e=>{if(!board||motion||queue.length||!transform)return;const {scale,ox,oz}=transform,p=[Math.floor((e.clientX-ox)/scale),Math.floor((e.clientY-oz)/scale)];if(exploreMap&&!seenCells.has(key(...p))){message('Explore the next passage in first person');return}const mapBlocked=exploreMap?new Set([...blocked,...[...cells.keys()].filter(k=>!seenCells.has(k))]):blocked;let path=route(pos,p,state,mapBlocked);if(!path){const adjacent=dirs.map(([dx,dz])=>route(pos,[p[0]+dx,p[1]+dz],state,mapBlocked)).filter(Boolean).sort((a,b)=>a.length-b.length);path=adjacent[0]}if(!path){message('No accessible route — find the necessary key or passage');return}queue=path;message('Following route · '+queue.length+' tiles');if(queue.length)step(queue.shift())});
$('board').onclick=()=>{board=!board;canvas.style.display=board?'block':'none';$('board').textContent=board?'First person':'Board view';$('mapmode').hidden=!board;if(board)drawMap()};
$('reset').onclick=()=>location.reload();document.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.key==='ArrowUp'||e.key==='w')manual();if(e.key==='ArrowDown'||e.key==='s')manual(-1);if(e.key==='ArrowLeft'||e.key==='a')$('left').click();if(e.key==='ArrowRight'||e.key==='d')$('right').click();if(e.key===' '||e.key==='e')interact();if(e.key==='m')$('board').click()});
window.addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();if(board)drawMap()});
const desired=new T.Quaternion();function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;let px=pos[0],pz=pos[1];if(motion){let t=Math.min(1,(now-motion.t)/250);let p=t*t*(3-2*t);px=T.MathUtils.lerp(motion.from[0],motion.to[0],p);pz=T.MathUtils.lerp(motion.from[1],motion.to[1],p);if(t===1){pos=motion.to;motion=null;update();if(queue.length)step(queue.shift())}}
 camera.position.set(px*2,1.65,pz*2);desired.setFromAxisAngle(new T.Vector3(0,1,0),-heading*Math.PI/2);camera.quaternion.slerp(desired,Math.min(1,dt*14));lamp.position.set(px*2,2.45,pz*2);for(const g of featureMesh.values())for(const o of g.children)if(o.userData.spin){o.rotation.y+=dt*.6*(o.userData.spinSign||1);if(o.userData.keySpin){o.rotation.x=.24*Math.sin(now*.0005);o.rotation.z=.3*Math.cos(now*.00037)}};for(const o of gatesMesh.values())if(o.userData.opening!=null){const t=Math.min(1,(now-o.userData.opening)/850);o.position.y=o.userData.startY-3.4*t*t*(3-2*t);if(t===1){o.visible=false;delete o.userData.opening;}}if(mixer)mixer.update(dt);if(!board)renderer.render(scene,camera)}
if(new URLSearchParams(location.search).has('test'))window.labTest={get state(){return state},get pos(){return pos},get motion(){return motion},get queue(){return queue},get bossLoaded(){return bossLoaded},get modelStats(){return modelStats},blocked,nearby,interact,routeTo(p){const path=route(pos,p,state,blocked);if(!path)return false;queue=path;if(queue.length)step(queue.shift());return true},face(h){heading=h}};camera.quaternion.setFromAxisAngle(new T.Vector3(0,1,0),0);update();$('boot').hidden=true;requestAnimationFrame(frame);
}catch(e){$('boot').innerHTML='<strong>Environment lab could not start</strong><p></p>';$('boot').querySelector('p').textContent=e.message;console.error(e)}
