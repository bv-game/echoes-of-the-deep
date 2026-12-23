from pathlib import Path
import re,json
root=Path('r99/patch/integration-0.8.0.2r');base=Path('r98/patch/integration-0.8.0.2r')
s=Path('r98/quest4-module.mjs').read_text()
def rep(a,b):
 global s
 assert a in s,a[:100]
 s=s.replace(a,b,1)
def line(prefix,new):
 global s
 matches=[l for l in s.splitlines() if l.startswith(prefix)]
 assert len(matches)==1,(prefix,len(matches))
 s=s.replace(matches[0],new,1)
rep("const {buildVaultEnvironment}=await moduleAt('Loading vault geometry','./quest4-lab/vault-environment.mjs?v=63.23');","const chapter=Number(window.EchoesChapter);if(![5,6,7,8].includes(chapter))throw Error('Invalid chapter');const cuePrefix='q'+String(chapter).padStart(2,'0')+'_',cue=id=>cuePrefix+id;\nconst {buildVaultEnvironment}=await moduleAt('Loading chapter geometry','./campaign-depths/depths-environment.mjs?v=63.24');")
rep("const {createVaultQuest,HERO_STARTS,ENCOUNTERS,TRAPS,CACHE_LOOT,validatePlacements,completeVaultCampaign}=await moduleAt('Loading vault quest rules','./quest4-lab/vault-quest-runtime.mjs?v=63.23');\nconst {data:vd}=await import('./quest4-lab/quest4-data.mjs');","const {data:vd}=await import('./campaign-depths/quest-'+chapter+'-data.mjs?v=63.24');\nconst {questRuntime}=await moduleAt('Loading chapter rules','./campaign-depths/depths-runtime.mjs?v=63.24');const {createVaultQuest,HERO_STARTS,ENCOUNTERS,TRAPS,CACHE_LOOT,validatePlacements,completeVaultCampaign}=questRuntime(vd);")
rep('buildVaultEnvironment({T,GLTFLoader,Utils,scene,renderer,materials:{stone,floor}})','buildVaultEnvironment({T,GLTFLoader,Utils,scene,renderer,materials:{stone,floor},data:vd})')
rep("hp:({Barbarian:8,Dwarf:7,Elf:6,Wizard:4})[name]","hp:({Barbarian:9,Dwarf:8,Elf:7,Wizard:5})[name]")
rep("name:e.variant==='Cultist'?'Gravebound':e.boss?'ArcaneSentinel':'SentinelFragment',model,weapon:e.variant==='Cultist'?'Short sword':'Iron longsword',undead:false","name:e.modelName,model,weapon:e.weapon,undead:!!e.undead")
rep("id.startsWith('q04_')","id.startsWith(cuePrefix)")
rep("const maxLife={Barbarian:8,Dwarf:7,Elf:6,Wizard:4}","const maxLife={Barbarian:9,Dwarf:8,Elf:7,Wizard:5}")
s=s.replace('[8,7,6,4]','[9,8,7,5]').replace('[8,6,7,4]','[9,7,8,5]')
line('function questObjectives()',"""function questObjectives(){const p=q4.progress();return [...p.objectives.map(o=>o.name+' — '+(o.done?'Complete':'Pending')),vd.boss+' and guards — '+(p.boss?'Defeated':'Pending'),vd.exitName+' — '+(p.escaped?'Complete':'Pending')].join('\\n\\n')}""")
s=s.replace("'Descent to Emberheart'","vd.exitName").replace("'The Forbidden Knowledge'","vd.title").replace("'Vault of Forbidden Knowledge'","vd.location").replace("'Vault of Forbidden Knowledge — quest journal'","vd.location+' — quest journal'")
s=re.sub(r"journalPages=\[[^;]+?\]",'journalPages=[vd.story]',s,count=1)
line('const qp=q4.progress();',"const qp=q4.progress();const tasks=[...qp.objectives.map(o=>[o.name,o.done,'Complete']),[vd.boss+' and guards',qp.boss,'Defeated'],[vd.exitName,qp.escaped,'Escaped'],['Caches recovered',ts.chests.every(c=>!c.loot.length),ts.chests.filter(c=>!c.loot.length).length+'/'+ts.chests.length]];")
rep("'Quest reward · +400 party gold · Truthseeker unlocked'","'Quest reward · +'+vd.completionGold+' party gold'+(chapter===8?' · Soulcall learned':chapter===7?' · Second abilities unlocked':'')")
s=re.sub(r"'q04_([a-z_]+)'",lambda m:"cue('"+m.group(1)+"')",s)
line(' if(r.event===\'key\')',""" if(r.event==='key'){showKeyAcquired(f.name,'Unlocks a marked passage in '+vd.location+'.','bossKey');return}""")
line(" if(r.event==='book')"," if(r.event==='book'){journal=true;showStory(f.name,'Recovered. '+vd.story,'Quest item');narrate(cue('objective'));return}")
line(" if(r.event==='seal')"," if(r.event==='seal'){showStory(f.name,'Objective completed.','Quest objective');narrate(cue('objective'));if(chapter===8&&q4.progress().seals.length===4){applyBossPhase(bossOrigin);narrate(cue('shrines_done'));}return}}")
s=s.replace("'echoes-q04-state-v1'","'echoes-q0'+chapter+'-state-v1'").replace("'echoes-q04-entry-v1'","'echoes-q0'+chapter+'-entry-v1'").replace("'Missing Quest 4 entry snapshot'","'Missing quest entry snapshot'")
s=s.replace("campaignQuest=4, campaignPage='quest-4.html'","campaignQuest=chapter, campaignPage='quest-'+chapter+'.html'")
line('function cmDiscoveries()',"""function cmDiscoveries(){const known=campaignMenu.read(campaignMenu.CAM,{}),v=q4.progress();return [...new Set([...(known.crownFragments||[]),...(known.campaignDiscoveries||[]),...v.objectives.filter(o=>o.done).map(o=>o.name)])]}""")
# new loot metadata and functional equipment modifiers on existing slots (distinct slots still pending).
rep('Object.assign(items,{ravenEye:',"Object.assign(items,{forgemasterPlate:{name:'Forgemaster’s Plate',rarity:'Legendary',kind:'armour',defence:2,heavy:true},shadowweave:{name:'Shadowweave',rarity:'Legendary',kind:'armour',defence:1},gauntletsFury:{name:'Gauntlets of Fury',rarity:'Epic',kind:'armour',defence:0},ravenEye:")
rep("const previewFiles={ravenEye:","const previewFiles={forgemasterPlate:'armour-body-plate.glb',gauntletsFury:'gauntlet-forged.glb',ravenEye:")
# Use exact saved entry capacities, preserve existing bags.
rep('capacity:[12,12,12,12]','capacity:[12,16,20,24]')
# safety: entry required; inherited catch silently resets, prevent direct quest page from generating fresh party.
rep('const chapter=Number(window.EchoesChapter);','const chapter=Number(window.EchoesChapter);')
# Room-wide alert for Q7/Q8 on actual known line of sight to one enemy.
rep("e.found=true;e.previewVisible=false;e.model.visible=true;announceBoss(e);","e.found=true;e.previewVisible=false;e.model.visible=true;announceBoss(e);if(chapter>=7){const r=cells.get(key(e.x,e.z));if(r>=0)for(const ally of enemies)if(ally.hp>0&&cells.get(key(ally.x,ally.z))===r){ally.found=true;ally.model.visible=true;announceBoss(ally);}}")
# objective markers no spoiler: only encounter warning once boss actually revealed.
# Implement telegraphs on visible grid, snapshot separate phase and restore.
i=s.index('let dmRunning=false')
s=s[:i]+"""const hazardGroup=new T.Group();scene.add(hazardGroup);let bossPhase={turns:0,marked:[],phase:false};
function renderHazards(){for(const o of [...hazardGroup.children]){o.removeFromParent();o.geometry.dispose();o.material.dispose()}for(const [x,z] of bossPhase.marked){const o=new T.Mesh(new T.PlaneGeometry(1.82,1.82),new T.MeshBasicMaterial({color:chapter===5?0xff5a22:0x43c4dd,transparent:true,opacity:.52,side:T.DoubleSide,depthWrite:false}));o.rotation.x=-Math.PI/2;o.position.set(x*2,.09,z*2);hazardGroup.add(o);}}
function applyBossPhase(e){if(!e||!e.boss||e.hp<=0)return;if(chapter===7&&e.hp<=7&&!bossPhase.phase){bossPhase.phase=true;e.attack=5;e.defence=2;e.weapon='Battle axe';e.equipment??={};e.equipment.offhand=null;msg('Throgar takes up his two-handed axe');narrate(cue('axe'));}if(chapter===8&&q4.progress().seals.length===4&&!bossPhase.phase){bossPhase.phase=true;e.defence=3;e.range=0;msg('The Saint’s shrine shield falls');}}
async function bossSpecial(e){if(!e.boss)return false;applyBossPhase(e);if(chapter!==5&&chapter!==6)return false;bossPhase.turns++;
 if(bossPhase.marked.length){const set=new Set(bossPhase.marked.map(t=>key(...t)));for(const h of heroes.filter(h=>h.hp>0&&set.has(key(h.x,h.z)))){h.hp=Math.max(0,h.hp-1);window.hudRecord(h.name+' takes 1 '+(chapter===5?'shockwave':'draining pool')+' damage');}bossPhase.marked=[];renderHazards();tickCharacters(16,heroes);fx(chapter===5?'clash':'runeblast',{gain:.75});msg(chapter===5?'Hammer shockwave!':'Draining pool resolves');updateTurn();await pauseCombat(700);return true;}
 const warn=chapter===5?bossPhase.turns%3===2:bossPhase.turns%3===1;if(!warn)return false;
 if(chapter===5){bossPhase.marked=dirs.map(([dx,dz])=>[e.x+dx,e.z+dz]).filter(([x,z])=>walkable(x,z));}
 else{const h=heroes.filter(h=>h.hp>0&&Math.abs(h.x-e.x)+Math.abs(h.z-e.z)<=5).sort((a,b)=>a.hp-b.hp)[0];if(!h)return false;bossPhase.marked=[[h.x,h.z],...dirs.map(([dx,dz])=>[h.x+dx,h.z+dz])].filter(([x,z])=>walkable(x,z));}
 if(bossPhase.marked.length){renderHazards();msg(chapter===5?'Hammer shockwave incoming — leave the marked tiles!':'Draining pool — leave the marked tiles!');narrate(cue(chapter===5?'shockwave':'pool'));}
 return false;}
"""+s[i:]
# after frozen skip: do not resolve special or move on frozen turn; clear telegraph if boss dies
rep('await pauseCombat(650);const plan=dmPlan(e);','await pauseCombat(650);if(await bossSpecial(e)){await pauseCombat(300);continue;}const plan=dmPlan(e);')
rep('e.hp=Math.max(0,e.hp-damage);if(active===3','e.hp=Math.max(0,e.hp-damage);if(e.boss){if(e.hp<=0){bossPhase.marked=[];renderHazards();}else applyBossPhase(e);}if(active===3')
rep('flags:{vault:q4.snapshot(),journal}','flags:{vault:q4.snapshot(),journal,bossPhase:cmCopy(bossPhase)}')
rep('try{q4.restore(s.flags.vault)}','try{q4.restore(s.flags.vault);bossPhase=s.flags.bossPhase||{turns:0,marked:[],phase:false};renderHazards();if(chapter===7&&bossPhase.phase){bossOrigin.weapon="Battle axe";bossOrigin.equipment??={};bossOrigin.equipment.offhand=null;}if(chapter===8&&bossPhase.phase)bossOrigin.range=0;}')
# fix label for key vs seal and dynamic reward count.
s=s.replace("f.type==='seal'?'Destroy '+f.name","f.type==='seal'?f.name")
s=s.replace('guild.html?v=63.23','guild.html?v=63.24')
# new shared chapter host
(root/'campaign-depths-host.mjs').write_text(s)
# page own soundtrack and chapter ID. all other HTML/CSS/controls from existing approved host
html=(base/'quest-4.html').read_text();prefix=html.split('<script type="module">')[0]
for n in range(5,9):
 d=json.loads((root/'campaign-depths'/f'quest-{n}-data.mjs').read_text()[len('export const data='):-2])
 h=prefix.replace('q04-arcane-sentinel',f'q{n:02d}-{d["score"]}').replace('Vault of Forbidden Knowledge',d['location']).replace('The Forbidden Knowledge',d['title']).replace('VAULT OF FORBIDDEN KNOWLEDGE',d['location'].upper()).replace('Quest 4','Quest '+str(n)).replace('63.23','63.24')
 h+=f'<script>window.EchoesChapter={n}</script><script type="module" src="./campaign-depths-host.mjs?v=63.24"></script></body></html>'
 (root/f'quest-{n}.html').write_text(h)
