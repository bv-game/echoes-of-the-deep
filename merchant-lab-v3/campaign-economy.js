/* Production guild economy. The quest save is the sole source of truth. */
(function(g){
const C=g.MerchantCatalog, KEY='echoes-q01-dreadfall-v1';
const names=['Barbarian','Dwarf','Elf','Wizard'];
const shops={
 silas:{name:'Silas Blackwood',title:'General supplies',stock:[['potion',25,-1,2],['batch27bhuj',35,-1,2],['batch27kama',40,-1,2],['batch26MedievalShield',55,-1,2]]},
 hadrik:{name:'Hadrik Forgekeeper',title:'Weapons & armour',stock:[['batch27ironAxe',90,2,2],['twoIronLongsword',100,-1,2],['exileSword',95,2,2],['twoDwarfWarriorBattleAxe',150,1,3],['batch26MedievalShield2',90,2,2],['copperShield',85,1,2],['twoStoneboundHammer',170,1,4],['steelBroadsword',230,1,5],['twoStormcleaver',390,1,7]]},
 nysera:{name:'Nysera Duskmere',title:'Magic & potions',stock:[['potion',25,-1,2],['spell:Ward of Light',120,1,2],['spell:Infernal Breath',150,1,3],['spell:Stormweave',200,1,5]]},
 gilded:{name:'The Gilded Stranger',title:'Rare artefacts',stock:[['nightreaver',125,1,2],['verdantEdge',240,1,4],['batch26FantasyShield1',210,1,4],['steelSword',330,1,6],['batch26Emberblade',350,1,7]]},
 nameless:{name:'The Nameless Merchant',title:'Hidden wares',stock:[['brotherhoodShield',500,1,8]]}
};
const starter=['Runeblast','Frostbind','Lifeweave'];
const clone=x=>JSON.parse(JSON.stringify(x));
const protectedItem=id=>!id||id.startsWith('starter')||['key','ring','sword','robe','twoGravecleaver','twoSilverbane','twoEarthsplitter','twoOathbreaker','twoKingsbane','batch26ShieldofAshenreach'].includes(id);
const compatible=(id,i)=>{const t=C[id];return !!t&&!t.excluded&&(t.heavy?i<2:t.all||(t.wizard?i===3:i!==3))};
const offer=(k,id)=>shops[k]?.stock.find(x=>x[0]===id);
const level=s=>s.testMode&&s.completedQuest===1?99:(s.completedQuest||0)+1;
const priceOf=id=>Object.values(shops).flatMap(x=>x.stock).find(x=>x[0]===id)?.[1]||({Common:35,Uncommon:90,Rare:200,Epic:330,Legendary:500}[C[id]?.rarity]||0);
const sellPrice=(k,id)=>{const it=C[id];if(!it||protectedItem(id)||it.excluded)return 0;const valid=k==='silas'?it.kind==='potion'||it.kind==='weapon'&&it.rarity==='Common':k==='hadrik'?['weapon','shield','armour'].includes(it.kind):k==='nysera'?it.kind==='potion':k==='gilded'?['Rare','Epic','Legendary'].includes(it.rarity):k==='nameless';return valid?Math.floor(priceOf(id)/2):0};
const freshStock=()=>Object.fromEntries(Object.entries(shops).map(([k,v])=>[k,Object.fromEntries(v.stock.map(([id,p,n])=>[id,n]))]));
function read(){try{const x=JSON.parse(localStorage.getItem(KEY));return x&&x.completedQuest>=1&&Array.isArray(x.bags)&&x.bags.length===4&&x.equip?.length===4?x:null}catch{return null}}
function normalize(x){const s=clone(x);if(s.completedQuest===1&&!s.testGrantApplied){s.gold=Math.max(5000,s.gold||0);s.testGrantApplied=true;s.testMode=true}s.owned=Array.isArray(s.owned)?s.owned:starter.slice();s.capacity??=[12,12,12,12];if(s.guildStockQuest!==s.completedQuest||!s.stock){s.stock=freshStock();s.guildStockQuest=s.completedQuest;s.buyback={}}s.buyback??={};return s}
function store(s){localStorage.setItem(KEY,JSON.stringify(s))}
function rows(s,k){return shops[k].stock.filter(([id,p,n,q])=>q<=level(s)&&C[id]&&!C[id].excluded).map(([id,price])=>({id,price,quantity:s.stock[k][id]}))}
function canBuy(s,k,id,i){const o=offer(k,id),t=C[id];if(!o||!t||o[3]>level(s)||k==='nameless')return 'Not available in this chapter';if(!compatible(id,i))return 'Incompatible hero';if(t.kind==='spell'&&s.owned.includes(t.name))return 'Already learned';if(s.stock[k][id]===0)return 'Sold out';if(s.gold<o[1])return 'Not enough gold';if(t.kind!=='spell'&&s.bags[i].length>=s.capacity[i]&&!(id==='potion'&&s.bags[i].some(x=>x.id===id&&x.n<3)))return 'Backpack full';return ''}
function buy(s,k,id,i){const err=canBuy(s,k,id,i);if(err)return err;const t=C[id],o=offer(k,id);if(t.kind==='spell')s.owned.push(t.name);else{const stack=id==='potion'&&s.bags[i].find(x=>x.id===id&&x.n<3);if(stack)stack.n++;else s.bags[i].push({id,n:1})}s.gold-=o[1];if(s.stock[k][id]>0)s.stock[k][id]--;return ''}
function sell(s,k,slot,i){const item=s.bags[i]?.[slot],price=sellPrice(k,item?.id);if(!price)return 'This merchant does not buy that item';s.gold+=price;s.buyback[k]??=[];s.buyback[k].push({id:item.id,price});if(--item.n===0)s.bags[i].splice(slot,1);return ''}
function buyback(s,k,slot,i){const x=s.buyback[k]?.[slot];if(!x||!compatible(x.id,i))return 'Unavailable for this hero';if(s.gold<x.price)return 'Not enough gold';const stack=x.id==='potion'&&s.bags[i].find(v=>v.id===x.id&&v.n<3);if(!stack&&s.bags[i].length>=s.capacity[i])return 'Backpack full';if(stack)stack.n++;else s.bags[i].push({id:x.id,n:1});s.gold-=x.price;s.buyback[k].splice(slot,1);return ''}
function equip(s,slot,i){const bag=s.bags[i],x=bag[slot],t=C[x?.id],eq=s.equip[i];if(!x||!t||!compatible(x.id,i)||!['weapon','shield','armour','accessory'].includes(t.kind))return 'Cannot equip this item';if(t.kind==='shield'&&C[eq.weapon]?.two)return 'Two-handed weapon equipped';const old=eq[t.kind],stow=t.two?eq.shield:null;const leftovers=[old,stow].filter(id=>id&&!['starterStaff','starterArmour','starterRobes'].includes(id));if(bag.length-1+leftovers.length>s.capacity[i])return 'Backpack full — free space to swap';bag.splice(slot,1);for(const id of leftovers)bag.push({id,n:1});eq[t.kind]=x.id;if(t.two)eq.shield=null;return ''}
function transact(op,k,idOrSlot,i){let s=read();if(!s)return {error:'Campaign save unavailable'};s=normalize(s);if(!Number.isInteger(i)||i<0||i>3)return {error:'Invalid hero'};const fn={buy,sell,buyback}[op];const error=op==='equip'?equip(s,idOrSlot,i):fn?fn(s,k,idOrSlot,i):'Unknown transaction';if(error)return {error};try{store(s);return {state:s}}catch{return {error:'Cannot save transaction — no gold or inventory changed'}}}
function beginQuest2(){const s=read();if(!s||s.completedQuest!==1||s.activeQuest===2)return {error:'Quest 2 not available'};const state=normalize(s),entry={...state,entryId:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),activeQuest:2};try{localStorage.setItem('echoes-q02-entry-r61',JSON.stringify(entry));localStorage.removeItem('echoes-q02-state-r61');store({...state,activeQuest:2});return {state:entry}}catch{return {error:'Could not save expedition. Please retry.'}}}
g.MerchantEconomy={beginQuest2,shops,names,compatible,offer,sellPrice,canBuy,read,normalize,store,rows,transact,freshStock,buy,sell,buyback,equip,level};
})(globalThis);
