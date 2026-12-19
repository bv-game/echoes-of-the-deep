const assert=require('node:assert/strict');require('./catalog.js');require('./dialogue.js');
const D=MerchantDialogue;
for(const key of Object.keys(MerchantVoices)){
 for(const event of ['purchase','sell']){
  const ids=D.pool(key,event);assert.equal(D.pool(key,event,null,"new").length,5);assert(D.pool(key,event,null,"original").every(n=>n<=20));assert(D.pool(key,event,null,"new").every(n=>n>20));assert(ids.length>=3);
  assert(ids.every(i=>MerchantVoices[key][i-1]?.file));
  const r=D.createRotation(()=>.41);
  const selected=ids.map(()=>r.next(key,event));
  assert.equal(new Set(selected).size,ids.length);
  let prev=selected.at(-1);for(let i=0;i<100;i++){const n=r.next(key,event);assert.notEqual(n,prev);prev=n}
 }
 const r=D.createRotation(()=>.37);let prev;
 for(let i=0;i<100;i++){const n=r.next(key,i%2?'sell':'purchase');assert.notEqual(n,prev);prev=n}
}
assert(!D.pool('hadrik','purchase','shield').includes(5));assert(!D.pool('hadrik','purchase','weapon').includes(10));console.log('All five merchants: purchase/sell pools, valid recording IDs, shuffled no-repeat cycles and item-specific lines passed.');
