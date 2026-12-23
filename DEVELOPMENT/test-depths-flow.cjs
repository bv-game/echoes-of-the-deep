const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm'),path=require('path');const base=path.join(__dirname,'..'),st=new Map();
global.localStorage={getItem:k=>st.get(k)??null,setItem:(k,v)=>st.set(k,String(v)),removeItem:k=>st.delete(k)};global.MerchantCatalog={};
vm.runInThisContext(fs.readFileSync(path.join(base,'merchant-lab-v3/campaign-economy.js'),'utf8'));vm.runInThisContext(fs.readFileSync(path.join(base,'integration-0.8.0.2r/campaign-menu.js'),'utf8'));
const E=global.MerchantEconomy,M=global.EchoesCampaignMenu;
for(let n=5;n<=12;n++){
 const s={crownFragments:['deathshard','unbrokenShard','shardOfSorrow','shardOfFaith','shardOfEternity'],completedQuest:n-1,activeQuest:0,gold:1234,owned:['Runeblast'],bags:[[{id:'potion',n:2}],[],[],[]],equip:[{weapon:'starterSword'},{},{},{}]};
 E.store(s);const r=E.beginQuest(n);assert(!r.error);assert.equal(r.state.gold,s.gold);assert.deepEqual(r.state.bags,s.bags);assert.equal(E.read().activeQuest,n);assert(E.beginQuest(n).error);
 const entry=JSON.parse(localStorage.getItem('echoes-q'+String(n).padStart(2,'0')+'-entry-v1'));M.checkpoint({schema:1,quest:n,entryId:entry.entryId,round:2,heroes:[{},{},{},{}],enemies:[{}],treasure:{gold:1234}});assert(M.validEnvelope(M.save(1,'quest-'+n+'.html','Quest '+n)));
 let redirects=[];const html=fs.readFileSync(path.join(base,'integration-0.8.0.2r','quest-'+n+'.html'),'utf8');const entryGuard=html.match(/<script>(.*?)<\/script>/s)[1];vm.runInNewContext(entryGuard,{localStorage,location:{replace:v=>redirects.push(v)}});assert.equal(redirects.length,0);E.store({...s,activeQuest:0});vm.runInNewContext(entryGuard,{localStorage,location:{replace:v=>redirects.push(v)}});assert.equal(redirects.length,1);
 console.log('PASS Guild entry, save envelope and HTML redirect guard',n);
}

E.store({completedQuest:11,activeQuest:0,gold:500,bags:[[],[],[],[]],equip:[{},{},{},{}],owned:[],crownFragments:['deathshard']});assert.match(E.beginQuest(12).error,/fragment/i);console.log('PASS Quest 12 incomplete fragment ledger refused');
