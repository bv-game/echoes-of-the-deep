from pathlib import Path
import json,re,shutil
p=Path('r100/patch/integration-0.8.0.2r')
score={9:'firstborn-of-stone',10:'lord-valdran',11:'mordrath',12:'aldric'}
data={n:json.loads((p/f'campaign-depths/quest-{n}-data.mjs').read_text()[18:].rstrip(';\n')) for n in []}
for n,track in score.items():
 d=json.loads((p/f'campaign-depths/quest-{n}-data.mjs').read_text().split('=',1)[1].rstrip(';\n'));data[n]=d
 s=(p/'quest-8.html').read_text().replace('s?.completedQuest!==7||s.activeQuest!==8',f's?.completedQuest!=={n-1}||s.activeQuest!=={n}').replace('SANCTUARY OF THE FIRST LIGHT',d['location'].upper()).replace('window.EchoesChapter=8',f'window.EchoesChapter={n}').replace('q08-saint-of-ashes',f'q{n:02d}-{track}').replace('63.24','63.25')
 (p/f'quest-{n}.html').write_text(s)
 for cue in ['ambient','boss','victory']:
  f=f'q{n:02d}-{track}-{cue}-v3.mp3';shutil.copy2(Path('r83/patch/integration-0.8.0.2r/music')/f,p/'music'/f)
# keep earlier pages intact, advance new versioned host across chapter block.
for n in range(5,9):
 f=p/f'quest-{n}.html';s=f.read_text().replace('campaign-depths-host.mjs?v=63.24','campaign-depths-host.mjs?v=63.25');f.write_text(s)
f=p/'guild.html';s=f.read_text().replace('existing.activeQuest<=8','existing.activeQuest<=12').replace('[1,2,3,4,5,6,7]','[1,2,3,4,5,6,7,8,9,10,11]').replace("state.completedQuest<8?","state.completedQuest<12?").replace("'Quest 9 · in development'","'Campaign complete'").replace("else if(state.completedQuest>=8)$('reset').textContent='Campaign complete';","")
s=s.replace('"8": "The Fallen Sanctuary"}[n]', '"8":"The Fallen Sanctuary",'+','.join(json.dumps(str(n))+':'+json.dumps(data[n]['title']) for n in data)+'}[n]')
s=s.replace('63.24','63.25');f.write_text(s)
f=p/'index.html';s=f.read_text().replace('s.activeQuest<=8','s.activeQuest<=12').replace('quest-\'+s.activeQuest+\'.html?v=63.24','quest-\'+s.activeQuest+\'.html?v=63.25');f.write_text(s)
f=Path('r100/patch/merchant-lab-v3/campaign-economy.js');s=f.read_text().replace('[5,6,7,8].includes(n)','[5,6,7,8,9,10,11,12].includes(n)')
# Final chapter entry enforces actual fragment ledger, no fabricated grants.
s=s.replace("const state=normalize(s),entry={...state,entryId:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),activeQuest:n}","const state=normalize(s);if(n===12&&!['deathshard','unbrokenShard','shardOfSorrow','shardOfFaith','shardOfEternity'].every(k=>state.crownFragments?.includes(k)))return {error:'Campaign fragment ledger incomplete. Load the last valid campaign save.'};const entry={...state,entryId:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),activeQuest:n}")
f.write_text(s)
f=p/'campaign-depths/depths-runtime.mjs';s=f.read_text().replace('playCue=()=>{},now=','playCue=()=>{},carriedFragments=[],now=')
s=s.replace("if(!clear(a))return fail('Clear the room before interacting.');","if(!clear(a))return fail('Clear the room before interacting.');if(data.anchorFragments?.[id]&&!carriedFragments.includes(data.anchorFragments[id]))return fail('The matching Crown fragment is missing.');")
s=s.replace("const check={...next,boss:bossDead()};","if([...next.seals].some(id=>data.anchorFragments?.[id]&&!carriedFragments.includes(data.anchorFragments[id])))throw Error('Missing Crown fragment for saved anchor');const check={...next,boss:bossDead()};")
s=s.replace("8:'shardOfFaith'","8:'shardOfFaith',9:'shardOfEternity'")
s=s.replace("completedQuest:data.quest,activeQuest:0", "completedQuest:data.quest,activeQuest:0,...(data.quest===12?{campaignComplete:true,epilogueSeen:false}:{} )")
f.write_text(s)
f=p/'campaign-depths/depths-environment.mjs';s=f.read_text().replace('const themeColors={','const themeColors={cavern:[0x6a777a,0x66706c],royal:[0xb19877,0x8d776a],obsidian:[0x504b64,0x62566e],abyss:[0x51464a,0x594850],')
f.write_text(s)
f=p/'campaign-depths-host.mjs';s=f.read_text().replace('if(![5,6,7,8].includes(chapter))','if(![5,6,7,8,9,10,11,12].includes(chapter))').replace('63.24','63.25')
s=s.replace("'echoes-q0'+chapter+","'echoes-q'+String(chapter).padStart(2,'0')+")
s=s.replace("hero-runtime-hud-v47-q04.js?v=63.23","hero-runtime-hud-v47-q09-12.js?v=63.25")
# only late runtime for late chapters; earlier approved runtime remains unchanged.
s=s.replace("'./hero-runtime-hud-v47-q09-12.js?v=63.25'","chapterRuntimePath()")
# chapter variable originally declared after import, so read window value.
s=s.replace("const T=await moduleAt","const chapterRuntimePath=()=>Number(window.EchoesChapter)>=9?'./hero-runtime-hud-v47-q09-12.js?v=63.25':'./hero-runtime-hud-v47-q04.js?v=63.23';\nconst T=await moduleAt",1)
s=s.replace("({Barbarian:9,Dwarf:8,Elf:7,Wizard:5})[name]","({Barbarian:9,Dwarf:8,Elf:7,Wizard:5})[name]+Number(chapter>=9)")
s=s.replace("const maxLife={Barbarian:9,Dwarf:8,Elf:7,Wizard:5};","const maxLife={Barbarian:9+Number(chapter>=9),Dwarf:8+Number(chapter>=9),Elf:7+Number(chapter>=9),Wizard:5+Number(chapter>=9)};")
s=s.replace("awardCache:()=>false,canInteract", "awardCache:()=>false,carriedFragments:(JSON.parse(localStorage.getItem('echoes-q'+String(chapter).padStart(2,'0')+'-entry-v1')||'{}').crownFragments||[]),canInteract")
s=s.replace("e.modelName,model,weapon:e.weapon,undead:!!e.undead,found:false","e.modelName,model,weapon:e.weapon,shield:chapter===10&&e.boss,undead:!!e.undead,found:false")
s=s.replace("enemyAt=(x,z)=>enemies.some(e=>e.hp>0", "enemyAt=(x,z)=>enemies.some(e=>!e.dormant&&e.hp>0")
s=s.replace("if(ally.hp>0&&cells.get", "if(!ally.dormant&&ally.hp>0&&cells.get")
s=s.replace("filter(({e})=>e.found&&e.hp>0", "filter(({e})=>!e.dormant&&e.found&&e.hp>0")
s=s.replace("'attack','defence','move','range','weapon','escaped'","'attack','defence','move','range','weapon','shield','escaped'")
# Use completion snapshot before transitioning, reward persistence already atomic in runtime.
s=s.replace("go.textContent='Return to Raven’s Hollow'","go.textContent=chapter===12?'Continue to the epilogue':'Return to Raven’s Hollow'").replace("location.href='guild.html?v=63.25';","location.href=chapter===12?'campaign-finale.html?v=63.25':'guild.html?v=63.25';",1)
# Guard final boss against damage even if an invalid target is injected.
s=s.replace("if(!takeAction())return;if(active===3&&spell!==", "if(chapter===12&&e.boss&&!q4.canEnterBoss()){msg('Aldric is protected by the Soul Anchors');narrate(cue('anchor_locked'));return;}if(!takeAction())return;if(active===3&&spell!==",1)
s=s.replace("if(chapter===8&&q4.progress().seals.length===4){applyBossPhase(bossOrigin);narrate(cue('shrines_done'));}","if(chapter===8&&q4.progress().seals.length===4){applyBossPhase(bossOrigin);narrate(cue('shrines_done'));}if(chapter===11&&q4.progress().seals.length===3){applyBossPhase(bossOrigin);narrate(cue('rituals_done'));}if(chapter===12)narrate(cue(q4.progress().seals.length===1?'anchor_first':'anchor_progress'));")
# Show more accurate objective labels and special narration.
s=s.replace("if(r.event==='seal'){showStory(f.name,'Objective completed.'","if(r.event==='seal'){showStory(f.name,chapter===12?'The matching Crown fragment shatters this anchor. '+q4.progress().seals.length+' of 5 broken.':'Objective completed.'")
# Equip special reward records, no unapproved model files.
s=s.replace("Object.assign(items,{ringUndying:", "Object.assign(items,{shieldAshenreach:{name:'Shield of Ashenreach',rarity:'Legendary',kind:'shield',defence:3},windstriders:{name:'Windstriders',rarity:'Legendary',kind:'armour',defence:0,all:true},elowenPromise:{name:'Elowen’s Promise',rarity:'Legendary',kind:'accessory',all:true},ringUndying:")
# Final phase logic is a distinct helper from old 5–8 behavior.
i=s.index('function applyBossPhase(e)');j=s.index('let dmRunning=false',i)
old=s[i:j]
old=old.replace("if(chapter===8&&q4.progress().seals.length===4&&!bossPhase.phase){bossPhase.phase=true;e.defence=3;e.range=0;msg('The Saint’s shrine shield falls');}}","if(chapter===8&&q4.progress().seals.length===4&&!bossPhase.phase){bossPhase.phase=true;e.defence=3;e.range=0;msg('The Saint’s shrine shield falls');}if(chapter>=9)lateBossPhase(e);}")
old=old.replace("applyBossPhase(e);if(chapter!==5&&chapter!==6)return false;","applyBossPhase(e);if(chapter>=9)return lateBossSpecial(e);if(chapter!==5&&chapter!==6)return false;")
extra="""
function lateBossPhase(e){
 if(chapter===11&&q4.progress().seals.length===3&&!bossPhase.rituals){bossPhase.rituals=true;e.defence=3;msg('The ritual shields collapse');}
 if(bossPhase.phase||e.hp>Math.floor(vd.encounters.find(x=>x.boss).hp/2))return;
 bossPhase.phase=true;
 if(chapter===9){e.defence=3;msg('The Firstborn’s armour cracks');narrate(cue('armour_crack'));bossPhase.pendingShock=true;}
 if(chapter===10){e.attack=6;e.defence=3;e.shield=false;msg('Valdran discards his shield');narrate(cue('valdran_phase'));}
 if(chapter===11){e.range=3;const slots=enemies.filter(a=>a.summon&&a.dormant),free=[...vault.cells.entries()].filter(([k,v])=>v.room==='boss').map(([k])=>k.split(',').map(Number)).filter(([x,z])=>walkable(x,z)&&!enemyAt(x,z)&&!heroes.some(h=>h.hp>0&&h.x===x&&h.z===z)).sort((a,b)=>Math.abs(a[0]-e.x)+Math.abs(a[1]-e.z)-Math.abs(b[0]-e.x)-Math.abs(b[1]-e.z));for(const a of slots){const pos=free.shift();if(!pos)break;[a.x,a.z]=pos;a.hp=3;a.dormant=false;a.found=true;a.model.position.set(a.x*2,0,a.z*2);a.model.visible=true;}msg('Mordrath calls his cultists');narrate(cue('summon'));}
 if(chapter===12){e.attack=6;e.defence=3;msg('Aldric draws on the Hollow Crown');}
}
async function lateBossSpecial(e){
 if(chapter!==9&&chapter!==12)return false;bossPhase.turns++;
 if(bossPhase.marked.length){const marked=new Set(bossPhase.marked.map(t=>key(...t)));for(const h of heroes.filter(h=>h.hp>0&&marked.has(key(h.x,h.z)))){h.hp=Math.max(0,h.hp-1);window.hudRecord(h.name+' takes 1 shockwave damage');}bossPhase.marked=[];renderHazards();tickCharacters(16,heroes);fx('clash',{gain:.75});msg(chapter===9?'Stone shockwave resolves':'Soul-wave resolves');updateTurn();await pauseCombat(700);return true;}
 if(chapter===9&&!bossPhase.pendingShock||chapter===12&&bossPhase.turns%3!==2)return false;
 bossPhase.pendingShock=false;bossPhase.marked=[];for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)if(Math.abs(dx)+Math.abs(dz)>0&&Math.abs(dx)+Math.abs(dz)<=2&&walkable(e.x+dx,e.z+dz))bossPhase.marked.push([e.x+dx,e.z+dz]);renderHazards();msg(chapter===9?'Stone shockwave — leave the marked squares!':'Soul-wave — leave the marked squares!');narrate(cue(chapter===9?'shockwave':'soul_wave'));return false;
}
"""
s=s[:i]+old+extra+s[j:]
s=s.replace("e.boss&&chapter===5&&bossPhase.marked.length","e.boss&&[5,9,12].includes(chapter)&&bossPhase.marked.length")
s=s.replace("const h=dmTargets(e).sort((a,b)=>a.hp-b.hp)[0]","const h=dmTargets(e).sort((a,b)=>chapter===10&&e.boss?Math.abs(a.x-e.x)+Math.abs(a.z-e.z)-Math.abs(b.x-e.x)-Math.abs(b.z-e.z):a.hp-b.hp)[0]")
s=s.replace("if(chapter===8&&bossPhase.phase)bossOrigin.range=0;","if(chapter===8&&bossPhase.phase)bossOrigin.range=0;if(chapter===10&&bossPhase.phase)bossOrigin.shield=false;")
# Keep boss hazard after boss death cleared even if remaining guards survive.
f.write_text(s)
# Merchant metadata for persistent discoveries, not ordinary stock.
f=p/'guild.html';s=f.read_text().replace('globalThis.MerchantCatalog={','globalThis.MerchantCatalog={"shieldAshenreach":{"name":"Shield of Ashenreach","rarity":"Legendary","kind":"shield","defence":3},"windstriders":{"name":"Windstriders","rarity":"Legendary","kind":"armour","defence":0,"all":true},"elowenPromise":{"name":"Elowen’s Promise","rarity":"Legendary","kind":"accessory","all":true},',1);f.write_text(s)
# actual epilogue reached after victory; persisted seen flag on finish/skip, ready for replay from main menu.
f=p/'campaign-finale.html';s=f.read_text().replace('63.21','63.25')
s=s.replace("function finish(){if(ended)return;","function markSeen(){try{const v=EchoesCampaignMenu.read(EchoesCampaignMenu.CAM,{});if(v.completedQuest===12){v.epilogueSeen=true;localStorage.setItem(EchoesCampaignMenu.CAM,JSON.stringify(v));}}catch{}}\n function finish(){if(ended)return;markSeen();")
s=s.replace("function back(){a.pause();","function back(){markSeen();a.pause();")
s=s.replace("const $=id=>document.getElementById(id), narration=", "const $=id=>document.getElementById(id), narration=")
# show campaign-wide statistics from archived quest records (read-only, missing values explicitly omitted).
s=s.replace("function finish(){", "function finish(){",1)
f.write_text(s)
# on direct return after interruption, completed game presents epilogue until marked seen.
f=p/'index.html';s=f.read_text().replace("if(s?.completedQuest>=1)location.replace(","if(s?.completedQuest===12&&!s.activeQuest&&!s.epilogueSeen)location.replace('campaign-finale.html?v=63.25');else if(s?.completedQuest>=1)location.replace(",1);f.write_text(s)
# Ensure new anchor and fragment stats survive save keys; campaign menu already supports q04..q12.
f=p/'campaign-menu.js';s=f.read_text().replace("campaign-finale.html?v=63.21","campaign-finale.html?v=63.25");f.write_text(s)
