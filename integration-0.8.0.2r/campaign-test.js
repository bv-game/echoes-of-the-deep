/* Temporary QA selector. Normal campaign and manual saves are never written in QA mode. */
(function(g){
'use strict';
const FLAG='echoes-qa-active-v633',PREFIX='echoes-qa-data-v633:',RETURN='echoes-qa-return-v633',CAM='echoes-q01-dreadfall-v1';
const native={get:Storage.prototype.getItem,set:Storage.prototype.setItem,remove:Storage.prototype.removeItem};
const session=g.sessionStorage,live=g.localStorage,active=native.get.call(session,FLAG)==='1';
const read=k=>native.get.call(session,k),write=(k,v)=>native.set.call(session,k,v);
const safePage=p=>/^(?:index|guild|campaign-finale|quest-(?:[2-9]|1[012]))\.html$/.test(p)?p:'index.html';
const clearQA=()=>{for(let i=session.length-1;i>=0;i--){const k=session.key(i);if(k?.startsWith(PREFIX))native.remove.call(session,k)}};
if(active){
 Storage.prototype.getItem=function(k){return this===live?read(PREFIX+String(k)):native.get.call(this,k)};
 Storage.prototype.setItem=function(k,v){return this===live?write(PREFIX+String(k),v):native.set.call(this,k,v)};
 Storage.prototype.removeItem=function(k){return this===live?native.remove.call(session,PREFIX+String(k)):native.remove.call(this,k)};
}
const fragments=[[3,'deathshard'],[5,'unbrokenShard'],[6,'shardOfSorrow'],[8,'shardOfFaith'],[9,'shardOfEternity']];
function entry(n){
 const saved=JSON.parse(native.get.call(live,CAM)||'null')||{};
 const defaults=[{weapon:'starterBarb',shield:'starterShield',armour:'starterArmour'},{weapon:'starterSword',shield:'starterShield',armour:'starterArmour'},{weapon:'starterSword',shield:'starterShield',armour:'starterArmour'},{weapon:'starterStaff',armour:'starterRobes'}];
 return {completedQuest:n-1,activeQuest:n,entryId:'qa-'+n+'-'+Date.now(),gold:Number.isFinite(saved.gold)?saved.gold:0,capacity:saved.capacity?.length===4?saved.capacity:[12,12,12,12],bags:saved.bags?.length===4?saved.bags:[[],[],[],[]],equip:saved.equip?.length===4?saved.equip:defaults,starterVersion:5,owned:[...new Set(['Runeblast','Frostbind','Lifeweave',...(saved.owned||[]),...(n>8?['Soulcall']:[]),...(n>11?['Wrath of the Ancients']:[])])],testGrantApplied:true,testMode:false,crownFragments:fragments.filter(([q])=>q<n).map(([,id])=>id)};
}
function start(n,page){
 n=Number(n);if(!Number.isInteger(n)||n<1||n>12)throw Error('Choose a quest from 1 to 12.');
 const seed=n===1?null:entry(n);
 if(!active)write(RETURN,safePage(page));
 clearQA();
 if(seed){const k=n===2?'echoes-q02-entry-r61':n===3?'echoes-q03-entry-r63':'echoes-q'+String(n).padStart(2,'0')+'-entry-v1';write(PREFIX+CAM,JSON.stringify(seed));write(PREFIX+k,JSON.stringify(seed))}
 write(FLAG,'1');g.location.replace((n===1?'index.html':'quest-'+n+'.html')+'?v=63.35');
}
function exit(){const page=safePage(read(RETURN)||'index.html');clearQA();native.remove.call(session,FLAG);native.remove.call(session,RETURN);g.location.replace(page+'?v=63.35')}
g.addEventListener('pageshow',e=>{if(e.persisted&&(read(FLAG)==='1')!==active)g.location.reload()});
g.EchoesTest={active,start,exit};
})(window);
