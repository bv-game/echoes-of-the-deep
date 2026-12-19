import * as T from 'three';
import {GLTFLoader} from 'https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/GLTFLoader.js';
import {FBXLoader} from 'https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/FBXLoader.js';
const $=id=>document.getElementById(id), C=MerchantCatalog,E=MerchantEconomy;
const saveKey='echoes-merchant-lab-v4-only';
let state=E.fresh();try{const x=JSON.parse(localStorage.getItem(saveKey));if(x?.bags?.length===4&&x.stock&&Array.isArray(x.owned)&&Number.isFinite(x.gold))state=x}catch{}
const save=()=>{try{localStorage.setItem(saveKey,JSON.stringify(state))}catch{}};
let shop=null,secret=false,hero=0,tab='buy',selected=null,slot=-1,voice=true,audio=null,voiceToken=0,profile={},previewToken=0;
const rarity={Common:'#d7d7d7',Uncommon:'#8ecf9c',Rare:'#8fbcff',Epic:'#cd96fc',Legendary:'#ffd68d'};
const dialogueRotation=MerchantDialogue.createRotation();
let voiceSet='mixed';
$('voiceSet').onclick=()=>{voiceSet=({mixed:'new',new:'original',original:'mixed'})[voiceSet];$('voiceSet').textContent='Lines: '+({mixed:'mixed',new:'new only',original:'original'})[voiceSet]};
function stopVoice(){voiceToken++;if(audio){audio.pause();audio=null}}
function speak(event,key=shop,itemKind=null){if(!key)return;const n=dialogueRotation.next(key,event,itemKind,voiceSet);if(!n)return;const line=MerchantVoices[key][n-1];if(!line)return;stopVoice();const token=voiceToken;$('dialogue').textContent=line.text;if(!voice)return;audio=new Audio(voiceCache.get(line.file)||voiceURL(line.file));audio.onended=()=>{if(token===voiceToken)audio=null};audio.play().catch(()=>{if(token===voiceToken)$('notice').textContent='Voice playback unavailable — subtitle shown.'})}
function gold(){ $('gold').textContent=state.gold+' gold'}
const btn=(label,cb)=>{const b=document.createElement('button');b.textContent=label;b.onclick=cb;return b};
for(const [k,v] of Object.entries(E.shops)){if(k==='nameless')continue;const b=btn('',()=>openShop(k,false));b.className='door';const sym=document.createElement('span');sym.className='symbol';sym.textContent=({silas:'◈',hadrik:'⚒',nysera:'✧',gilded:'♜'})[k];const strong=document.createElement('strong');strong.textContent=v.name;const small=document.createElement('small');small.textContent=v.title;b.append(sym,strong,small);$('doors').append(b)}
E.names.forEach((n,i)=>$('heroes').append(btn(n,()=>{hero=i;selected=null;slot=-1;render()})));
$('secretOpen').onclick=()=>openShop($('secret').value,true);
function openShop(k,isSecret){if(!arrivalReady)return;shop=k;$('set').style.backgroundImage='url("'+artURL(k)+'")';secret=isSecret;hero=0;tab='buy';selected=null;slot=-1;$('hall').hidden=true;$('shop').hidden=false;$('back').hidden=false;$('back').textContent=secret?'‹ Leave hidden shop':'‹ Guild hall';$('heading').textContent=E.shops[k].name;$('setupOpen').hidden=false;$('notice').textContent='';showMerchant();render();speak('enter')}
$('back').onclick=()=>{const previous=shop;stopVoice();speak('leave',previous);shop=null;$('shop').hidden=true;$('hall').hidden=false;$('back').hidden=true;$('setupOpen').hidden=true;$('setup').hidden=true;$('heading').textContent='Guild Hall · Raven’s Hollow';selected=null;clearPreview();if(stageModel){stageModel.visible=false;releaseMerchantGPU(stageModel)}if(mixer){mixer.stopAllAction();mixer.uncacheRoot(mixer.getRoot());mixer=null;currentAction=null}};
$('voice').onclick=()=>{voice=!voice;$('voice').textContent='Voice: '+(voice?'on':'off');if(!voice)stopVoice();else if(shop)speak('enter')};
for(const [id,t] of [['buyTab','buy'],['sellTab','sell'],['spellsTab','spells']])$(id).onclick=()=>{tab=t;if(t==='spells')hero=3;selected=null;slot=-1;render()};
$('reset').onclick=()=>{if(!confirm('Restock all test shops and reset party gold to 1,000? This also resets test purchases.'))return;state=E.fresh();save();selected=null;slot=-1;gold();if(shop)render()};
function stockRows(){if(tab==='buy')return E.shops[shop].stock.map(([id,price])=>({id,price,quantity:state.stock[shop][id]}));if(tab==='sell')return state.bags[hero].map((x,i)=>({id:x.id,price:E.sellPrice(shop,x.id),quantity:x.n,slot:i}));return state.owned.map(n=>({id:'spell:'+n,price:null,quantity:null}))}
function render(){gold();$('notice').textContent='';[...$('heroes').children].forEach((b,i)=>b.classList.toggle('selected',i===hero));for(const [id,t] of [['buyTab','buy'],['sellTab','sell'],['spellsTab','spells']])$(id).classList.toggle('selected',tab===t);
const rows=stockRows();let row=rows.find(x=>x.id===selected&&(tab!=='sell'||x.slot===slot))||rows[0];selected=row?.id||null;slot=row?.slot??-1;$('list').replaceChildren();if(!rows.length){$('list').textContent='Backpack is empty.'}
for(const r of rows){const it=C[r.id]||{name:r.id.replace('spell:',''),rarity:'Common'};const b=btn('',()=>{selected=r.id;slot=r.slot??-1;render()});b.classList.toggle('selected',r.id===selected&&(tab!=='sell'||r.slot===slot));const name=document.createElement('span');name.textContent=it.name;name.style.color=rarity[it.rarity];const q=document.createElement('small');q.textContent=tab==='buy'?(r.quantity+' in stock'):tab==='sell'?(r.quantity+' owned'):'Learned permanently';name.append(q);const p=document.createElement('b');p.textContent=r.price===null?'':r.price?r.price+' g':'—';b.append(name,p);$('list').append(b)}
const it=C[selected]|| (row?{name:selected.replace('spell:',''),rarity:'Common',kind:'spell',effect:'Starting spell'}:null);$('itemName').textContent=it?.name||'No item selected';$('itemName').style.color=rarity[it?.rarity]||'#eee';$('itemInfo').textContent=it?[it.rarity+' · '+it.kind,it.effect||((it.attackBonus?('+'+it.attackBonus+' attack · '):'')+(it.defence?('+'+it.defence+' defence · '):'')+(it.two?'Two-handed · ':'')+E.names.filter((_,i)=>E.compatible(selected,i)).join(', '))].join(' — '):'';let err=!row?'No item selected':tab==='buy'?E.canBuy(state,shop,selected,hero):tab==='sell'&&!row.price?'Not purchased here':'';$('action').hidden=tab==='spells';$('action').textContent=err||(tab==='buy'?'Buy':'Sell')+' · '+(row?.price||0)+' gold';$('action').disabled=!!err||tab==='spells';if(row&&tab==='buy'&&err==='Not enough gold')$('notice').textContent='Not enough party gold';showItem(it?.file)}
$('action').onclick=()=>{if(!shop||!selected)return;const err=tab==='buy'?E.buy(state,shop,selected,hero):E.sell(state,shop,slot,hero);if(err){$('notice').textContent=err;if(err==='Not enough gold')speak('poor');return}const name=C[selected].name,kind=C[selected].kind;save();render();$('notice').textContent=tab==='buy'?(name+' acquired for '+E.names[hero]):(name+' sold');speak(tab==='buy'?'purchase':'sell',shop,kind)};
gold();
// Shared dungeon-style 3D set. Fetch only the existing texture maps and selected item.
let stageRenderer,previewRenderer,stageScene,stageCamera,previewScene,previewCamera,stageModel,previewModel,previewFile=null,mixer=null,currentAction=null,lastClip=-1,nextMotionAt=0;
let stageReady=false,previewReady=false;const loader=new GLTFLoader(),fbx=new FBXLoader(),clock=new T.Clock();
const objects={},texLoader=new T.TextureLoader(), materials={},textureTasks=[];
function mat(color,path){const m=new T.MeshStandardMaterial({color,roughness:.9});if(path)textureTasks.push(()=>texLoader.loadAsync('../environment-assets/'+path+'/color.jpg').then(t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;m.map=t;m.color.setHex(0xffffff);m.needsUpdate=true;return true}).catch(()=>false));return m}
function cube(scene,w,h,d,x,y,z,m){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);scene.add(o);return o}
let warm,fill,flameA,flameB;
function initStage(){if(stageReady)return;try{stageRenderer=new T.WebGLRenderer({alpha:true,antialias:true});stageRenderer.setPixelRatio(Math.min(devicePixelRatio,1.5));stageRenderer.outputColorSpace=T.SRGBColorSpace;stageRenderer.toneMapping=T.ACESFilmicToneMapping;stageRenderer.toneMappingExposure=1.15;$('stage').append(stageRenderer.domElement);stageScene=new T.Scene();stageScene.background=null;stageScene.fog=null;stageRenderer.setClearColor(0x000000,0);stageCamera=new T.PerspectiveCamera(44,1,.05,25);
materials.wood=mat(0x533821,'wood/weathered_brown_planks');materials.trim=mat(0x3b2b1b);materials.cloth=mat(0x6a2f25);
cube(stageScene,3.45,.13,.84,0,.93,.86,materials.wood);cube(stageScene,3.2,.86,.55,0,.43,.86,materials.wood);cube(stageScene,3.28,.11,.60,0,.08,.86,materials.trim);
for(let i=-1;i<=1;i++)cube(stageScene,.065,.72,.04,i*1.02,.48,1.16,materials.trim);
warm=new T.PointLight(0xffb56b,18,7);warm.position.set(-1.4,2.3,2);stageScene.add(warm);fill=new T.PointLight(0x9c84ff,8,7);fill.position.set(1.6,2.8,.25);stageScene.add(fill);stageScene.add(new T.HemisphereLight(0xd3c8bd,0x302016,1.35));stageReady=true}catch(e){$('merchantStatus').textContent='3D shop unavailable on this device';}}
function initPreview(){if(previewReady)return;try{previewRenderer=new T.WebGLRenderer({alpha:true,antialias:true});previewRenderer.setPixelRatio(Math.min(devicePixelRatio,1.5));previewRenderer.outputColorSpace=T.SRGBColorSpace;previewRenderer.toneMapping=T.ACESFilmicToneMapping;$('preview').append(previewRenderer.domElement);previewScene=new T.Scene();previewCamera=new T.PerspectiveCamera(38,1,.01,30);previewCamera.position.set(0,.10,3.4);previewCamera.lookAt(0,0,0);previewScene.add(new T.HemisphereLight(0xffefda,0x7e6248,2));const l=new T.DirectionalLight(0xffdfaf,3);l.position.set(2,3,4);previewScene.add(l);const r=new T.DirectionalLight(0xaabfff,1.5);r.position.set(-2,1,-2);previewScene.add(r);previewReady=true}catch(e){$('modelStatus').textContent='3D preview unavailable'}}
function releaseMerchantGPU(o){const seen=new Set();o?.traverse(n=>{if(!n.isMesh)return;for(const a of [n.geometry,...[].concat(n.material||[]).flatMap(m=>Object.values(m).filter(v=>v?.isTexture))])if(a&&!seen.has(a)){seen.add(a);a.dispose()}})}
function dispose(o){o?.traverse(n=>{if(n.isMesh){n.geometry?.dispose();for(const m of [].concat(n.material||[])){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose()}}})}
function clearPreview(){previewToken++;previewFile=null;if(previewModel){previewScene.remove(previewModel);dispose(previewModel);previewModel=null}}
async function showItem(file){if(file&&previewFile===file)return;clearPreview();if(!file){$('modelStatus').textContent='';return}initPreview();if(!previewReady)return;previewFile=file;const token=previewToken;$('modelStatus').textContent='Loading model…';try{const gltf=await loader.loadAsync('../integration-0.8.0.2r/equipment-test-models/'+encodeURIComponent(file));if(token!==previewToken){dispose(gltf.scene);return}const model=gltf.scene;let box=new T.Box3().setFromObject(model),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());if(!Number.isFinite(size.length())||!size.length())throw Error('Empty model');const container=new T.Group();model.position.sub(center);container.add(model);container.scale.setScalar(1.55/Math.max(size.x,size.y,size.z));previewModel=container;previewScene.add(container);$('modelStatus').textContent=''}catch(e){if(token===previewToken){$('modelStatus').textContent='Preview asset unavailable';previewFile=null}}}
// Camera settings are independent of the model asset and persist per merchant.
const cameraSaveKey='echoes-merchant-lab-v3-unlocked-camera';
const isLocked=(key=shop)=>Object.hasOwn(MerchantProfiles,key);
const defaultCamera={facing:0,distance:1.40,height:-.12,targetX:0,cameraHeight:.02,orbit:0,depth:0,fov:40};
const cameraKeys=Object.keys(defaultCamera);
let cameraSaved={};try{cameraSaved=JSON.parse(localStorage.getItem(cameraSaveKey))||{}}catch{}
function getProfile(key=shop){const source=isLocked(key)?MerchantProfiles[key]:cameraSaved[key];return profile[key]??={...defaultCamera,...Object.fromEntries(cameraKeys.filter(k=>Number.isFinite(source?.[k])).map(k=>[k,source[k]])),clips:[]}}
function saveCamera(){if(!shop||isLocked())return;const p=getProfile();cameraSaved[shop]=Object.fromEntries(cameraKeys.map(k=>[k,p[k]]));try{localStorage.setItem(cameraSaveKey,JSON.stringify(cameraSaved))}catch{}}
function findHead(rig){let head=null,tip=null;rig.traverse(n=>{if(!n.isBone)return;const name=n.name.toLowerCase().replace(/[^a-z0-9]/g,'');if(/(?:^|mixamorig|bip[0-9]*|rig)head$/.test(name)||name==='head'||name.endsWith('headjoint'))head??=n;if(/head(top|end|tip)/.test(name))tip??=n});return{head,tip}}
function calibrateHead(p){
 const carrier=p.object;if(!carrier)return;
 carrier.updateMatrixWorld(true);const {head,tip}=findHead(p.rig);
 let at=new T.Vector3(0,1.67,0);
 if(head){head.getWorldPosition(at);if(tip){const top=tip.getWorldPosition(new T.Vector3());if(top.distanceTo(at)>.035&&top.distanceTo(at)<.6)at.lerp(top,.52);else at.y+=.14}else at.y+=.14;p.headDescription='Head bone · '+head.name;}
 else{const bb=new T.Box3().setFromObject(carrier,true);const size=bb.getSize(new T.Vector3());bb.getCenter(at);at.y=bb.max.y-size.y*.12;p.headDescription='Upper model bounds (no head bone)';}
 p.headLocal=carrier.worldToLocal(at.clone());
}
function cameraUpdate(){if(!shop||!stageReady)return;const p=getProfile();
 if(stageModel){stageModel.rotation.y=p.facing*Math.PI/180;stageModel.updateMatrixWorld(true)}
 const at=p.headLocal&&stageModel?stageModel.localToWorld(p.headLocal.clone()):new T.Vector3(0,1.67,0);
 at.add(new T.Vector3(p.targetX,p.height,p.depth));
 const angle=p.orbit*Math.PI/180;
 stageCamera.position.copy(at).add(new T.Vector3(Math.sin(angle)*p.distance,p.cameraHeight,Math.cos(angle)*p.distance));
 stageCamera.lookAt(at);stageCamera.fov=p.fov;stageCamera.updateProjectionMatrix();
}
function syncCameraControls(){const p=getProfile();for(const k of cameraKeys){$(k).value=p[k];const v=p[k];$(k+'Value').value=['facing','orbit','fov'].includes(k)?Math.round(v)+'°':v.toFixed(2)+' m'}$('anchorInfo').textContent='Head anchor: '+(p.headDescription||'load a model');}
function applyPreset(name){if(isLocked())return;const p=getProfile();const preset={portrait:{distance:1.40,height:-.12,fov:40},mid:{distance:2.2,height:-.40,fov:44},wide:{distance:3.7,height:-.71,fov:44}}[name];Object.assign(p,defaultCamera,preset,{facing:p.facing});syncCameraControls();cameraUpdate();saveCamera()}
function setupTab(camera){if(isLocked())camera=false;$('cameraPanel').hidden=!camera;$('assetsPanel').hidden=camera;$('cameraTab').classList.toggle('selected',camera);$('assetsTab').classList.toggle('selected',!camera)}
function selectMotion(preferIdle=false){if(!shop||!mixer)return;const p=getProfile(),valid=p.clips.filter(c=>c.duration>.1&&c.tracks.length);if(!valid.length)return;let pool=valid.map((_,i)=>i).filter(i=>i!==lastClip);if(!pool.length)pool=[0];const idleIndex=preferIdle?valid.findIndex(c=>/idle|breathing/i.test(c.name)):-1;const i=idleIndex>=0?idleIndex:pool[Math.floor(Math.random()*pool.length)],clip=valid[i];lastClip=i;const a=mixer.clipAction(clip);if(a===currentAction){a.reset().play()}else{a.reset().setLoop(T.LoopOnce,1);a.clampWhenFinished=true;a.enabled=true;a.setEffectiveWeight(1);a.play();if(currentAction)a.crossFadeFrom(currentAction,.28,false);currentAction=a}mixer.update(0);nextMotionAt=performance.now()+Math.max(350,clip.duration*1000-250);if(stageModel)stageModel.visible=true}
function showMerchant(){initStage();if(!stageReady)return;if(stageModel){stageScene.remove(stageModel);releaseMerchantGPU(stageModel);stageModel=null}mixer=null;currentAction=null;lastClip=-1;const p=getProfile();const color={silas:0xc69864,hadrik:0xff783a,nysera:0xa78aff,gilded:0xffd77c,nameless:0x6580a6}[shop];fill.color.setHex(color);materials.cloth.color.setHex(color);if(p.object){stageModel=p.object;stageScene.add(stageModel);stageModel.visible=!p.skinned;stageModel.rotation.y=p.facing*Math.PI/180;if(p.clips.length){mixer=new T.AnimationMixer(p.rig);selectMotion(true)}if(!p.headLocal)calibrateHead(p);$('merchantStatus').textContent=stageModel.visible?'':'Matching idle animation required'}else {const file=MerchantProfiles[shop]?.model;$('merchantStatus').textContent=file?(p.loadFailed?'Merchant model unavailable · check upload or Model setup':'Loading merchant…'):'Merchant model pending · open Model setup';if(file&&!p.loadFailed&&!p.pending)loadDefaultModel(shop)}cameraUpdate()}
function clipMatches(clip,rig){const names=new Set();rig.traverse(n=>names.add(n.name));const rotations=clip.tracks.filter(t=>t.name.endsWith('.quaternion'));return rotations.length>0&&rotations.filter(t=>names.has(t.name.slice(0,t.name.lastIndexOf('.')))).length/rotations.length>=.85}
function refreshSetup(){
 const p=getProfile(),locked=isLocked();
 $('cameraTab').hidden=locked;$('resetCamera').hidden=locked;$('exportSetup').hidden=locked;$('lockedInfo').hidden=!locked;
 syncCameraControls();setupTab(!locked&&!!p.object);
 $('setupStatus').textContent=p.object?('Model loaded · '+p.clips.length+' embedded/matching clips'):(p.pending?'Loading merchant model…':'Load a character model. FBX clips are optional.');
}
$('setupOpen').onclick=()=>{$('setup').hidden=false;refreshSetup()};
$('setupClose').onclick=()=>{$('setup').hidden=true;saveCamera()};
$('cameraTab').onclick=()=>setupTab(true);$('assetsTab').onclick=()=>setupTab(false);
$('portraitPreset').onclick=()=>applyPreset('portrait');$('midPreset').onclick=()=>applyPreset('mid');$('widePreset').onclick=()=>applyPreset('wide');
$('resetCamera').onclick=()=>{if(isLocked())return;const p=getProfile();Object.assign(p,defaultCamera);if(p.object)calibrateHead(p);syncCameraControls();cameraUpdate();saveCamera()};
function installModel(g,key,token){
 const p=getProfile(key),rig=g.scene||g;
 if(token!==p.request){dispose(rig);return false}
 rig.updateMatrixWorld(true);const box=new T.Box3().setFromObject(rig,true),size=box.getSize(new T.Vector3()),c=box.getCenter(new T.Vector3());
 if(size.y<=0||!Number.isFinite(size.y))throw Error('Invalid model bounds');
 const carrier=new T.Group(),root=new T.Group();root.add(rig);root.position.set(-c.x,-box.min.y,-c.z);carrier.add(root);carrier.scale.setScalar(1.9/size.y);
 const old=p.object;
 p.object=carrier;p.rig=rig;p.headLocal=null;p.headDescription=null;p.skinned=false;rig.traverse(n=>{if(n.isSkinnedMesh)p.skinned=true});
 p.clips=(g.animations||rig.animations||[]).filter(c=>clipMatches(c,rig));
 p.loadFailed=false;
 if(shop===key){showMerchant();if(!$('setup').hidden)refreshSetup()}
 if(old){if(old.parent)old.parent.remove(old);dispose(old)}
 return true;
}
async function loadDefaultModel(key){
 const p=getProfile(key),file=MerchantProfiles[key]?.model;
 if(!file||p.pending||p.object)return;
 const token=p.request=(p.request||0)+1;p.pending=true;
 try{const g=await loader.loadAsync('./models/'+encodeURIComponent(file));return installModel(g,key,token)}
 catch(e){if(token===p.request){p.loadFailed=true;if(shop===key)$('merchantStatus').textContent='Merchant model unavailable · check upload or Model setup'}}
 finally{if(token===p.request){p.pending=false;if(shop===key&&!$('setup').hidden)refreshSetup()}}
}
$('modelFile').onchange=async()=>{
 const f=$('modelFile').files[0];if(!f||!shop)return;
 const key=shop,p=getProfile(),token=p.request=(p.request||0)+1;p.pending=true;
 $('setupStatus').textContent='Loading '+f.name;const url=URL.createObjectURL(f);
 try{const g=f.name.toLowerCase().endsWith('.fbx')?await fbx.loadAsync(url):await loader.loadAsync(url);installModel(g,key,token)}
 catch(e){if(token===p.request&&shop===key)$('setupStatus').textContent='Model could not load: '+e.message}
 finally{if(token===p.request)p.pending=false;URL.revokeObjectURL(url);$('modelFile').value=''}
};
$('motionFiles').onchange=async()=>{if(!shop)return;const key=shop,p=getProfile();if(!p.rig){$('setupStatus').textContent='Load the character model first.';return}let added=0;for(const f of $('motionFiles').files){const url=URL.createObjectURL(f);try{const g=await fbx.loadAsync(url);for(const c of g.animations||[])if(clipMatches(c,p.rig)){p.clips.push(c);added++}}catch{}finally{URL.revokeObjectURL(url)}}if(shop===key){p.headLocal=null;showMerchant();syncCameraControls();$('setupStatus').textContent=added+' clips added · '+p.clips.length+' matching clips total. '+(added?'':'Check animation and model skeleton names.')} $('motionFiles').value=''};
for(const id of cameraKeys)$(id).oninput=()=>{if(shop&&!isLocked()){getProfile()[id]=Number($(id).value);syncCameraControls();cameraUpdate();saveCamera()}};
$('exportSetup').onclick=()=>{saveCamera();const json=Object.fromEntries(Object.entries({...MerchantProfiles,...cameraSaved}).map(([k,v])=>[k,{...v,anchor:'head',clips:profile[k]?.clips.map(c=>c.name)||[]} ]));const url=URL.createObjectURL(new Blob([JSON.stringify(json,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='merchant-camera-v3.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
function fit(r,c,host){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return false;const sz=r.getSize(new T.Vector2());if(sz.x!==w||sz.y!==h){r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()}return true}
function frame(now){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.05);if(!shop||document.hidden)return;if(stageReady&&fit(stageRenderer,stageCamera,$('stage'))){if(mixer){mixer.update(dt);if(now>nextMotionAt)selectMotion()}warm.intensity=17+Math.sin(now*.012)*1.6+Math.sin(now*.023);stageRenderer.render(stageScene,stageCamera)}if(previewReady&&fit(previewRenderer,previewCamera,$('preview'))){if(previewModel)previewModel.rotation.y+=dt*.65;previewRenderer.render(previewScene,previewCamera)}}
requestAnimationFrame(frame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice()});


// Guild Hall arrival: load artwork, the five skinned GLBs and all existing voice MP3s before enabling merchants.
const voiceCache=new Map(),artCache=new Map();
const voiceURL=file=>'../Echoes_Voice_Library_V1/'+file;
const artURL=key=>'./art/'+key+'.jpg?v=6';
let arrivalReady=false,arrivalRunning=false;
const failed=new Map(),done=new Set();
const merchantKeys=Object.keys(MerchantProfiles);
const voiceFiles=[...new Set(Object.values(MerchantVoices).flat().map(v=>v.file))];
const artKeys=['hall',...merchantKeys];
const phrases=['Warming the forge…','Counting Silas’s suspiciously affordable supplies…','Checking the wards on Nysera’s shelves…','Polishing the Stranger’s finest wares…','Trying to find the Nameless Merchant…','Convincing the merchants to stand still…','Preparing the voices of Raven’s Hollow…','Restocking the shelves for the next expedition…'];
const sleepLimit=(promise,ms)=>new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Asset load timed out')),ms);Promise.resolve(promise).then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)})});
async function loadVoice(file){
 if(voiceCache.has(file))return true;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000);
 try{const resp=await fetch(voiceURL(file),{signal:controller.signal,cache:'force-cache'});if(!resp.ok)throw Error('HTTP '+resp.status);const blob=await resp.blob();if(!blob.size||/text\/html/i.test(blob.type))throw Error('Invalid audio response');voiceCache.set(file,URL.createObjectURL(blob));return true}finally{clearTimeout(timer)}
}
async function loadArt(key){if(artCache.has(key))return true;const im=new Image();im.src=artURL(key);await sleepLimit(im.decode?im.decode():new Promise((resolve,reject)=>{im.onload=resolve;im.onerror=reject}),18000);artCache.set(key,im);return true}
async function warmModel(key){
 const p=getProfile(key);
 if(!p.object){p.loadFailed=false;await sleepLimit(loadDefaultModel(key),35000)}
 if(!p.object||!p.clips.length)throw Error('Model or poses unavailable');
 if(!stageReady||shop)return true;
 // Render the neutral idle while the canvas is hidden behind the hall, to upload the GLB textures.
 const obj=p.object;stageScene.add(obj);obj.visible=true;obj.rotation.y=p.facing*Math.PI/180;
 const mx=new T.AnimationMixer(p.rig);const clip=p.clips.find(c=>/idle|breathing/i.test(c.name))||p.clips[0];mx.clipAction(clip).reset().play();mx.update(0);
 calibrateHead(p);
 const at=obj.localToWorld(p.headLocal.clone()).add(new T.Vector3(p.targetX,p.height,p.depth));
 const angle=p.orbit*Math.PI/180;stageCamera.position.copy(at).add(new T.Vector3(Math.sin(angle)*p.distance,p.cameraHeight,Math.cos(angle)*p.distance));stageCamera.lookAt(at);stageCamera.fov=p.fov;stageCamera.aspect=1.4;stageCamera.updateProjectionMatrix();
 stageRenderer.setSize(280,200,false);try{stageRenderer.render(stageScene,stageCamera)}finally{stageScene.remove(obj);obj.visible=false;mx.stopAllAction();mx.uncacheRoot(p.rig);releaseMerchantGPU(obj)}
 return true;
}
const tasks=[
 ...artKeys.map(key=>({id:'art:'+key,kind:'art',label:'Illustrating the '+(key==='hall'?'Guild Hall':E.shops[key].name+' shop'),run:()=>loadArt(key)})),
 ...merchantKeys.map(key=>({id:'model:'+key,kind:'model',label:'Preparing '+E.shops[key].name+' and movements',run:()=>warmModel(key)})),
 ...voiceFiles.map(file=>({id:'voice:'+file,kind:'voice',label:'Preparing merchant voices',run:()=>loadVoice(file)})),
 {id:'wood',kind:'art',label:'Preparing the shop counter',run:async()=>{const a=await Promise.all(textureTasks.map(load=>load()));return a.every(Boolean)}}
];
function progress(){
 const settled=done.size+failed.size,total=tasks.length,percent=Math.round(settled/total*100);
 $('arrivalPercent').textContent=percent+'%';$('arrivalFill').style.width=percent+'%';$('arrivalProgress').setAttribute('aria-valuenow',percent);
 const groups=['model','art','voice'].map(k=>[k,tasks.filter(t=>t.kind===k&&done.has(t.id)).length,tasks.filter(t=>t.kind===k).length]);
 $('arrivalDetail').textContent=groups.map(([k,n,t])=>({model:'Merchants',art:'Textures',voice:'Voices'})[k]+' '+n+'/'+t).join(' · ')+(failed.size?' · '+failed.size+' unavailable':'');
}
async function runTask(task){try{if(await task.run()===false)throw Error('Asset unavailable');done.add(task.id);failed.delete(task.id)}catch(e){failed.set(task.id,String(e?.message||e))}finally{progress()}}
async function runPool(items,limit){let n=0;await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{while(n<items.length)await runTask(items[n++])}))}
function unlockArrival(){arrivalReady=true;$('arrival').hidden=true;$('doors').hidden=false;$('hallFoot').hidden=false}
async function arrive(){
 if(arrivalRunning||arrivalReady)return;arrivalRunning=true;$('arrivalActions').hidden=true;initStage();
 const todo=tasks.filter(t=>!done.has(t.id));for(const t of todo)failed.delete(t.id);progress();
 let tick=0;$('arrivalPhrase').textContent=phrases[tick++%phrases.length];
 const phraseTimer=setInterval(()=>{$('arrivalPhrase').textContent=phrases[tick++%phrases.length]},2500);
 const slowTimer=setTimeout(()=>{if(arrivalRunning&&!arrivalReady){$('arrivalRetry').hidden=true;$('arrivalActions').hidden=false;$('arrivalContinue').textContent='Enter while loading continues'}},45000);
 // Only one GLB parse/render at a time; voices use a small network pool.
 await Promise.all([runPool(todo.filter(t=>t.kind==='model'),1),runPool(todo.filter(t=>t.kind==='art'),2),runPool(todo.filter(t=>t.kind==='voice'),4)]);
 clearInterval(phraseTimer);clearTimeout(slowTimer);arrivalRunning=false;if(arrivalReady)return;
 if(failed.size){$('arrivalPhrase').textContent='Some assets could not be loaded';$('arrivalRetry').hidden=false;$('arrivalContinue').textContent='Continue';$('arrivalActions').hidden=false}else{$('arrivalPhrase').textContent='The Guild Hall is ready';unlockArrival()}
}
$('arrivalRetry').onclick=arrive;$('arrivalContinue').onclick=unlockArrival;
arrive();
