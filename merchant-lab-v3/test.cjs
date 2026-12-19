const assert=require('node:assert/strict');require('./catalog.js');require('./economy.js');const E=MerchantEconomy,C=MerchantCatalog;
let s=E.fresh();assert.equal(s.gold,1000);assert.equal(E.buy(s,'nameless','twoGravecleaver',0),'');assert.equal(s.gold,450);assert.equal(E.sell(s,'nameless',1,0),'');assert.equal(s.gold,725);s=E.fresh();
assert.equal(E.buy(s,'silas','potion',0),'');assert.equal(s.gold,975);assert.equal(s.stock.silas.potion,5);
assert.equal(E.buy(s,'silas','potion',0),'');assert.equal(E.buy(s,'silas','potion',0),'');assert.equal(s.bags[0].find(i=>i.id==='potion').n,3);
assert.equal(E.buy(s,'silas','potion',0),'');assert.equal(s.bags[0].filter(i=>i.id==='potion').length,2);
assert.equal(E.sell(s,'silas',1,0),'');assert.equal(s.gold,912);assert.equal(s.stock.silas.potion,3);
assert.equal(E.buy(s,'nysera','spell:Infernal Breath',0),'Incompatible hero');assert.equal(E.buy(s,'nysera','spell:Infernal Breath',3),'');assert.equal(s.gold,762);assert.equal(E.buy(s,'nysera','spell:Infernal Breath',3),'Already learned');
assert.equal(E.buy(s,'silas','batch27ironAxe',0),'Not stocked');assert.equal(E.buy(s,'hadrik','twoDwarfWarriorBattleAxe',3),'Incompatible hero');
s.gold=0;const before=JSON.stringify(s);assert.equal(E.buy(s,'silas','potion',0),'Not enough gold');assert.equal(JSON.stringify(s),before);
s=E.fresh();s.bags[0]=Array.from({length:12},()=>({id:'batch27bhuj',n:1}));assert.equal(E.buy(s,'silas','potion',0),'Backpack full');
s.bags[0][11]={id:'potion',n:2};assert.equal(E.buy(s,'silas','potion',0),'');assert.equal(s.bags[0].length,12);
assert.equal(E.sell(s,'hadrik',0,0),'This merchant does not buy that item');
for(const [id,shop] of Object.entries(E.shops)){assert.equal(MerchantVoices[id].length,30);for(const [item,price,qty] of shop.stock){assert(C[item]?.file);assert(price>0&&qty>0)}}
s=E.fresh();s.gold=99999;for(let i=0;i<6;i++)assert.equal(E.buy(s,'silas','potion',0),'');assert.equal(E.buy(s,'silas','potion',0),'Sold out');
console.log('Merchant economy tests passed: stock, gold, stack caps, backpack capacity, shop isolation, compatibility, permanent spell ownership, sellback, voice and model register coverage.');
