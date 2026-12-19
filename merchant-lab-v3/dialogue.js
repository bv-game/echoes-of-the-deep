(function(g){
 // Original IDs 1–20; expansion IDs 21–25 purchase and 26–30 sell.
 const lines={
 silas:{enter:[1,2,3,4,5,6],purchase:[7,8,9,15,16],sell:[9,10,15,17,18],poor:[11,12],leave:[19,20]},
 hadrik:{enter:[1,3,4],purchase:[6,7,17,18,19],weapon:[5,6,7,8,16,17,18],shield:[6,7,9,10,16,19],sell:[3,11,15],poor:[13,14],leave:[16,19,20]},
 nysera:{enter:[1,2,3,6],purchase:[7,8,9,5,19],potion:[4,7,8,9,13,14],spell:[5,7,8,9,19],sell:[4,10,15],poor:[11,12],leave:[19,20]},
 gilded:{enter:[1,2,3,4],purchase:[3,7,8,9,10,17],sell:[3,4,11,16,17],poor:[12,13],leave:[20]},
 nameless:{enter:[1,2,3,4],purchase:[7,8,9,10,11],sell:[5,8,15,16],poor:[13,14],leave:[19,20]}
 };
 function pool(key,event,kind,mode='mixed'){const l=lines[key];if(!l)return[];const original=(event==='purchase'&&kind&&l[kind]?l[kind]:l[event])||[];const extra=event==='purchase'?[21,22,23,24,25]:event==='sell'?[26,27,28,29,30]:[];return mode==='original'||!extra.length?original:mode==='new'?extra:[...original,...extra]}
 function createRotation(random=Math.random){
  const bags=new Map(),last={};return{next(key,event,kind,mode='mixed'){
   const ids=pool(key,event,kind,mode);if(!ids.length)return null;
   const k=key+'|'+event+'|'+ids.join(',');let bag=bags.get(k);
   if(!bag?.length){bag=ids.slice();for(let i=bag.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}bags.set(k,bag)}
   let i=bag.findIndex(n=>n!==last[key]);if(i<0&&ids.length>1){
    // A different event may have just played the final ID. Start a fresh bag without immediately repeating it.
    const held=bag.slice();bag=ids.filter(n=>!held.includes(n));const j=Math.floor(random()*bag.length);[bag[0],bag[j]]=[bag[j],bag[0]];bag.push(...held);bags.set(k,bag);i=0;
   }
   const n=bag.splice(Math.max(0,i),1)[0];last[key]=n;return n;
  }}
 }
 g.MerchantDialogue={lines,pool,createRotation};
})(globalThis);
