(function(g){
 const shops={
 silas:{name:'Silas Blackwood',title:'General supplies',stock:[['potion',25,6],['batch27bhuj',35,2],['batch27kama',40,2],['batch26MedievalShield',55,2]]},
 hadrik:{name:'Hadrik Forgekeeper',title:'Weapons & armour',stock:[['batch27ironAxe',90,2],['twoIronLongsword',100,1],['twoDwarfWarriorBattleAxe',150,1],['batch26MedievalShield2',90,2],['copperShield',85,1]]},
 nysera:{name:'Nysera Duskmere',title:'Magic & potions',stock:[['potion',25,4],['spell:Infernal Breath',150,1],['spell:Ward of Light',120,1],['spell:Stormweave',200,1]]},
 gilded:{name:'The Gilded Stranger',title:'Rare artefacts',stock:[['verdantEdge',240,1],['steelSword',330,1],['batch26Emberblade',350,1],['batch26FantasyShield1',210,1]]},
 nameless:{name:'The Nameless Merchant',title:'Hidden wares',stock:[['twoGravecleaver',550,1],['twoSilverbane',550,1],['brotherhoodShield',500,1]]}
 };
 const names=['Barbarian','Dwarf','Elf','Wizard'], catalog=g.MerchantCatalog;
 const fresh=()=>({gold:400,bags:[[{id:'batch27bhuj',n:1}],[],[],[{id:'potion',n:1}]],owned:['Runeblast','Frostbind','Lifeweave'],stock:Object.fromEntries(Object.entries(shops).map(([k,v])=>[k,Object.fromEntries(v.stock.map(([id,p,n])=>[id,n]))]))});
 const compatible=(id,i)=>{const t=catalog[id];return !!t&&(t.heavy?i<2:t.all|| (t.wizard?i===3:i!==3))};
 const offer=(k,id)=>shops[k]?.stock.find(v=>v[0]===id);
 const sellPrice=(k,id)=>Math.floor((offer(k,id)?.[1]||0)/2);
 function canBuy(s,k,id,i){let o=offer(k,id),t=catalog[id];if(!o||!t)return 'Not stocked';if(!compatible(id,i))return 'Incompatible hero';if(t.kind==='spell'&&s.owned.includes(t.name))return 'Already learned';if(!s.stock[k][id])return 'Sold out';if(s.gold<o[1])return 'Not enough gold';if(t.kind!=='spell'&&s.bags[i].length>=12&&!(id==='potion'&&s.bags[i].some(x=>x.id===id&&x.n<3)))return 'Backpack full';return ''}
 function buy(s,k,id,i){let err=canBuy(s,k,id,i);if(err)return err;let t=catalog[id],o=offer(k,id);if(t.kind==='spell')s.owned.push(t.name);else{let stack=id==='potion'&&s.bags[i].find(x=>x.id===id&&x.n<3);if(stack)stack.n++;else s.bags[i].push({id,n:1})}s.gold-=o[1];s.stock[k][id]--;return ''}
 function sell(s,k,slot,i){const item=s.bags[i][slot];if(!item||!sellPrice(k,item.id))return 'This merchant does not buy that item';s.gold+=sellPrice(k,item.id);s.stock[k][item.id]++;if(--item.n===0)s.bags[i].splice(slot,1);return ''}
 g.MerchantEconomy={shops,names,fresh,compatible,offer,sellPrice,canBuy,buy,sell};
})(globalThis);
