import * as T from 'three';
import {GLTFLoader} from 'https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/GLTFLoader.js';
import {FBXLoader} from 'https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/FBXLoader.js';
const $=id=>document.getElementById(id), C=MerchantCatalog,E=MerchantEconomy;
const saveKey='echoes-merchant-lab-v1-only';
let state=E.fresh();try{const x=JSON.parse(localStorage.getItem(saveKey));if(x?.bags?.length===4&&x.stock&&Array.isArray(x.owned)&&Number.isFinite(x.gold))state=x}catch{}
const save=()=>{try{localStorage.setItem(saveKey,JSON.stringify(state))}catch{}};
let shop=null,secret=false,hero=0,tab='buy',selected=null,slot=-1,voice=true,audio=null,voiceToken=0,lastVoice={},profile={},previewToken=0;
const rarity={Common:'#d7d7d7',Uncommon:'#8ecf9c',Rare:'#8fbcff',Epic:'#cd96fc',Legendary:'#ffd68d'};
const lines={silas:{enter:[1,2,3,4,5,6],purchase:[7,8,9],sell:[10],poor:[11,12],leave:[19,20]},hadrik:{enter:[1,3,4],purchase:[5,6,7,8,9,10],sell:[15],poor:[13,14],leave:[16,19,20]},nysera:{enter:[1,2,3,6],purchase:[7,8,9],sell:[],poor:[11,12],leave:[19,20]},gilded:{enter:[1,2,3,4],purchase:[7,8,10],sell:[],poor:[12,13],leave:[20]},nameless:{enter:[1,2,3,4],purchase:[8,9,10],sell:[],poor:[13,14],leave:[19,20]}};
function stopVoice(){voiceToken++;if(audio){audio.pause();audio=null}}
function speak(event,key=shop){if(!key)return;let nums=lines[key][event]||[];if(!nums.length)return;const other=nums.filter(n=>n!==lastVoice[key]);const n=(other.length?other:nums)[Math.floor(Math.random()*(other.length||nums.length))];lastVoice[key]=n;const line=MerchantVoices[key][n-1];if(!line)return;stopVoice();const token=voiceToken;$('dialogue').textContent=line.text;if(!voice)return;audio=new Audio('../Echoes_Voice_Library_V1/'+line.file);audio.onended=()=>{if(token===voiceToken)audio=null};audio.play().catch(()=>{if(token===voiceToken)$('notice').textContent='Voice playback unavailable — subtitle shown.'})}
function gold(){ $('gold').textContent=state.gold+' gold'}
const btn=(label,cb)=>{const b=document.createElement('button');b.textContent=label;b.onclick=cb;return b};
for(const [k,v] of Object.entries(E.shops)){if(k==='nameless')continue;const b=btn('',()=>openShop(k,false));b.className='door';const sym=document.createElement('span');sym.className='symbol';sym.textContent=({silas:'◈',hadrik:'⚒',nysera:'✧',gilded:'♜'})[k];const strong=document.createElement('strong');strong.textContent=v.name;const small=document.createElement('small');small.textContent=v.title;b.append(sym,strong,small);$('doors').append(b)}
E.names.forEach((n,i)=>$('heroes').append(btn(n,()=>{hero=i;selected=null;slot=-1;render()})));
$('secretOpen').onclick=()=>openShop($('secret').value,true);
function openShop(k,isSecret){shop=k;secret=isSecret;hero=0;tab='buy';selected=null;slot=-1;$('hall').hidden=true;$('shop').hidden=false;$('back').hidden=false;$('back').textContent=secret?'‹ Leave hidden shop':'‹ Guild hall';$('heading').textContent=E.shops[k].name;$('setupOpen').hidden=false;$('notice').textContent='';showMerchant();render();speak('enter')}
$('back').onclick=()=>{const previous=shop;stopVoice();speak('leave',previous);shop=null;$('shop').hidden=true;$('hall').hidden=false;$('back').hidden=true;$('setupOpen').hidden=true;$('setup').hidden=true;$('heading').textContent='Guild Hall · Raven’s Hollow';selected=null;clearPreview();if(stageModel)stageModel.visible=false};
$('voice').onclick=()=>{voice=!voice;$('voice').textContent='Voice: '+(voice?'on':'off');if(!voice)stopVoice();else if(shop)speak('enter')};
for(const [id,t] of [['buyTab','buy'],['sellTab','sell'],['spellsTab','spells']])$(id).onclick=()=>{tab=t;if(t==='spells')hero=3;selected=null;slot=-1;render()};
$('reset').onclick=()=>{if(!confirm('Reset only the merchant lab test economy?'))return;state=E.fresh();save();selected=null;slot=-1;gold();if(shop)render()};
function stockRows(){if(tab==='buy')return E.shops[shop].stock.map(([id,price])=>({id,price,quantity:state.stock[shop][id]}));if(tab==='sell')return state.bags[hero].map((x,i)=>({id:x.id,price:E.sellPrice(shop,x.id),quantity:x.n,slot:i}));return state.owned.map(n=>({id:'spell:'+n,price:null,quantity:null}))}
function render(){gold();$('notice').textContent='';[...$('heroes').children].forEach((b,i)=>b.classList.toggle('selected',i===hero));for(const [id,t] of [['buyTab','buy'],['sellTab','sell'],['spellsTab','spells']])$(id).classList.toggle('selected',tab===t);
const rows=stockRows();let row=rows.find(x=>x.id===selected&&(tab!=='sell'||x.slot===slot))||rows[0];selected=row?.id||null;slot=row?.slot??-1;$('list').replaceChildren();if(!rows.length){$('list').textContent='Backpack is empty.'}
for(const r of rows){const it=C[r.id]||{name:r.id.replace('spell:',''),rarity:'Common'};const b=btn('',()=>{selected=r.id;slot=r.slot??-1;render()});b.classList.toggle('selected',r.id===selected&&(tab!=='sell'||r.slot===slot));const name=document.createElement('span');name.textContent=it.name;name.style.color=rarity[it.rarity];const q=document.createElement('small');q.textContent=tab==='buy'?(r.quantity+' in stock'):tab==='sell'?(r.quantity+' owned'):'Learned permanently';name.append(q);const p=document.createElement('b');p.textContent=r.price===null?'':r.price?r.price+' g':'—';b.append(name,p);$('list').append(b)}
const it=C[selected]|| (row?{name:selected.replace('spell:',''),rarity:'Common',kind:'spell',effect:'Starting spell'}:null);$('itemName').textContent=it?.name||'No item selected';$('itemName').style.color=rarity[it?.rarity]||'#eee';$('itemInfo').textContent=it?[it.rarity+' · '+it.kind,it.effect||((it.attackBonus?('+'+it.attackBonus+' attack · '):'')+(it.defence?('+'+it.defence+' defence · '):'')+(it.two?'Two-handed · ':'')+E.names.filter((_,i)=>E.compatible(selected,i)).join(', '))].join(' — '):'';let err=!row?'No item selected':tab==='buy'?E.canBuy(state,shop,selected,hero):tab==='sell'&&!row.price?'Not purchased here':'';$('action').hidden=tab==='spells';$('action').textContent=err||(tab==='buy'?'Buy':'Sell')+' · '+(row?.price||0)+' gold';$('action').disabled=!!err||tab==='spells';if(row&&tab==='buy'&&err==='Not enough gold')$('notice').textContent='Not enough party gold';showItem(it?.file)}
$('action').onclick=()=>{if(!shop||!selected)return;const err=tab==='buy'?E.buy(state,shop,selected,hero):E.sell(state,shop,slot,hero);if(err){$('notice').textContent=err;if(err==='Not enough gold')speak('poor');return}const name=C[selected].name;save();render();$('notice').textContent=tab==='buy'?(name+' acquired for '+E.names[hero]):(name+' sold');speak(tab==='buy'?'purchase':'sell')};
gold();
// Shared dungeon-style 3D set. Fetch only the existing texture maps and selected item.
let stageRenderer,previewRenderer,stageScene,stageCamera,previewScene,previewCamera,stageModel,previewModel,previewFile=null,mixer=null,currentAction=null,lastClip=-1,nextMotionAt=0;
let stageReady=false,previewReady=false;const loader=new GLTFLoader(),fbx=new FBXLoader(),clock=new T.Clock();
const objects={},texLoader=new T.TextureLoader(), materials={};
function mat(color,path){const m=new T.MeshStandardMaterial({color,roughness:.9});if(path)texLoader.load('../environment-assets/'+path+'/color.jpg',t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;m.map=t;m.color.setHex(0xffffff);m.needsUpdate=true},undefined,()=>{});return m}
function cube(scene,w,h,d,x,y,z,m){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);scene.add(o);return o}
let warm,fill,flameA,flameB;
function initStage(){if(stageReady)return;try{stageRenderer=new T.WebGLRenderer({antialias:true});stageRenderer.setPixelRatio(Math.min(devicePixelRatio,1.5));stageRenderer.outputColorSpace=T.SRGBColorSpace;stageRenderer.toneMapping=T.ACESFilmicToneMapping;stageRenderer.toneMappingExposure=1.15;$('stage').append(stageRenderer.domElement);stageScene=new T.Scene();stageScene.background=new T.Color(0x17100d);stageScene.fog=new T.FogExp2(0x150e0a,.085);stageCamera=new T.PerspectiveCamera(44,1,.05,25);
materials.stone=mat(0x82705e,'walls/medieval_blocks_03');materials.wood=mat(0x533821,'wood/weathered_brown_planks');materials.floor=mat(0x72685a,'floors/large_grey_tiles');materials.trim=mat(0x3b2b1b);materials.iron=mat(0x332c25);materials.cloth=mat(0x6a2f25);
cube(stageScene,7,4,.3,0,2,-1.75,materials.stone);cube(stageScene,7,.18,6,0,-.09,0,materials.floor);for(const side of [-1,1]){cube(stageScene,.35,4,4,side*3.3,2,0,materials.stone);for(let y=0;y<3;y++)cube(stageScene,.5,.14,.8,side*2.7,.7+y*.85,-1.4,materials.stone);cube(stageScene,1.4,.12,.58,side*2.05,1,-1.25,materials.wood);cube(stageScene,1.4,.12,.58,side*2.05,1.75,-1.25,materials.wood);for(let j=0;j<3;j++){let o=new T.Mesh(new T.CylinderGeometry(.1,.13,.28,12),j%2?materials.iron:materials.cloth);o.position.set(side*(1.7+j*.27),1.96,-1.25);stageScene.add(o)}}
cube(stageScene,3.45,.13,.84,0,.93,.86,materials.wood);cube(stageScene,3.2,.86,.55,0,.43,.86,materials.wood);cube(stageScene,3.28,.11,.60,0,.08,.86,materials.trim);
for(let i=-1;i<=1;i++)cube(stageScene,.065,.72,.04,i*1.02,.48,1.16,materials.trim);
for(const side of [-1,1]){const t=new T.Mesh(new T.CylinderGeometry(.09,.13,.35,12),materials.iron);t.position.set(side*1.45,2.13,-1.5);stageScene.add(t);const flame=new T.Mesh(new T.ConeGeometry(.085,.32,12),new T.MeshBasicMaterial({color:0xffba50,transparent:true,opacity:.85}));flame.position.set(side*1.45,2.38,-1.44);stageScene.add(flame);if(side===-1)flameA=flame;else flameB=flame;const l=new T.PointLight(0xffa54c,12,6,2);l.position.set(side*1.45,2.39,-1.23);stageScene.add(l)}
warm=new T.PointLight(0xffb56b,18,7);warm.position.set(-1.4,2.3,2);stageScene.add(warm);fill=new T.PointLight(0x9c84ff,8,7);fill.position.set(1.6,2.8,.25);stageScene.add(fill);stageScene.add(new T.HemisphereLight(0xd3c8bd,0x302016,1.35));stageReady=true}catch(e){$('merchantStatus').textContent='3D shop unavailable on this device';}}
function initPreview(){if(previewReady)return;try{previewRenderer=new T.WebGLRenderer({alpha:true,antialias:true});previewRenderer.setPixelRatio(Math.min(devicePixelRatio,1.5));previewRenderer.outputColorSpace=T.SRGBColorSpace;previewRenderer.toneMapping=T.ACESFilmicToneMapping;$('preview').append(previewRenderer.domElement);previewScene=new T.Scene();previewCamera=new T.PerspectiveCamera(38,1,.01,30);previewCamera.position.set(0,.10,3.4);previewCamera.lookAt(0,0,0);previewScene.add(new T.HemisphereLight(0xffefda,0x7e6248,2));const l=new T.DirectionalLight(0xffdfaf,3);l.position.set(2,3,4);previewScene.add(l);const r=new T.DirectionalLight(0xaabfff,1.5);r.position.set(-2,1,-2);previewScene.add(r);previewReady=true}catch(e){$('modelStatus').textContent='3D preview unavailable'}}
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
function showMerchant(){initStage();if(!stageReady)return;if(stageModel){stageScene.remove(stageModel);stageModel=null}mixer=null;currentAction=null;lastClip=-1;const p=getProfile();const color={silas:0xc69864,hadrik:0xff783a,nysera:0xa78aff,gilded:0xffd77c,nameless:0x6580a6}[shop];fill.color.setHex(color);materials.cloth.color.setHex(color);if(p.object){stageModel=p.object;stageScene.add(stageModel);stageModel.visible=!p.skinned;stageModel.rotation.y=p.facing*Math.PI/180;if(p.clips.length){mixer=new T.AnimationMixer(p.rig);selectMotion(true)}if(!p.headLocal)calibrateHead(p);$('merchantStatus').textContent=stageModel.visible?'':'Matching idle animation required'}else {const file=MerchantProfiles[shop]?.model;$('merchantStatus').textContent=file?(p.loadFailed?'Merchant model unavailable · check upload or Model setup':'Loading merchant…'):'Merchant model pending · open Model setup';if(file&&!p.loadFailed&&!p.pending)loadDefaultModel(shop)}cameraUpdate()}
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
 try{const g=await loader.loadAsync('./models/'+encodeURIComponent(file));installModel(g,key,token)}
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
function frame(now){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.05);if(!shop||document.hidden)return;if(stageReady&&fit(stageRenderer,stageCamera,$('stage'))){if(mixer){mixer.update(dt);if(now>nextMotionAt)selectMotion()}warm.intensity=17+Math.sin(now*.012)*1.6+Math.sin(now*.023);flameA.scale.y=1+Math.sin(now*.019)*.15;flameB.scale.y=1+Math.sin(now*.014)*.2;stageRenderer.render(stageScene,stageCamera)}if(previewReady&&fit(previewRenderer,previewCamera,$('preview'))){if(previewModel)previewModel.rotation.y+=dt*.65;previewRenderer.render(previewScene,previewCamera)}}
requestAnimationFrame(frame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice()});
