import json, pathlib, random
P=pathlib.Path('r99/patch/integration-0.8.0.2r/campaign-depths')
# ID, title, lattice x/z, dimensions, theme, ceiling. Unique plan for each chapter.
# Connections are explicitly authored; no gameplay-time randomness.
Q={
5:dict(title="The Broken Forge",location="Emberheart Foundry",boss="The Damned Forgemaster",score="damned-forgemaster",reward=475,exit="Descent to Blackwater",fragment="The Unbroken Shard",rooms=[
('entrance','Cinder stair',2,4,7,7,'slag',4),('intake','Coal receiving hall',2,3,11,9,'forge',6),('west','Old coal vault',1,3,9,7,'slag',4),('secret','Lost Anvil',0,3,8,8,'forge',5),('workshop','Blackened workshops',1,2,9,10,'forge',5),('store','Tool stores',0,2,7,7,'forge',4),('hub','Great smelting hall',2,2,11,11,'forge',12),('east','Quenching gallery',3,3,10,8,'quench',6),('cache','Overseer’s quarters',4,3,7,8,'stone',4),('bellows','Bellows chamber',3,2,9,9,'forge',7),('slag','Slag tunnels',4,2,7,9,'slag',4),('control','Furnace controls',2,1,8,9,'forge',5),('guard','Iron guard chambers',3,1,9,8,'forge',6),('boss','The Broken Forge',2,0,11,10,'forge',13),('exit','Deep sluice stair',3,0,8,7,'quench',4)],
edges=[('entrance','intake'),('intake','west'),('west','secret','secret'),('west','workshop'),('workshop','store'),('workshop','hub'),('intake','hub'),('intake','east'),('east','cache','key2'),('east','bellows'),('bellows','slag'),('hub','bellows'),('hub','control','key1'),('bellows','guard'),('guard','control'),('control','boss','boss'),('boss','exit','boss defeated')],
keys=[('key1','west','Ironworks Key'),('key2','bellows','Overseer’s Key')], objectives=[('hammer','control','Emberheart Hammer','book'),('shard','boss','The Unbroken Shard','book')],entry=['key1','hammer'],completion=['hammer','shard'],caches=[('secret',120,['twoEarthsplitter']),('store',75,['potion']),('cache',100,['potion']),('slag',45,[]),('east',65,['potion']),('guard',80,['potion']),('boss',90,['forgemasterPlate'])],traps=['slag','west'],ordinary=('Forge guard','Orc',4,3,3,3),bossmodel='Orc',bossstats=[13,4,3,3],weapon='Warhammer',bossrange=0,story="The fires of Emberheart burn without fuel. Recover the Emberheart Hammer, break the Damned Forgemaster, and claim the Unbroken Shard. The heat gathers around his hammer before a shockwave; move out of the marked squares."),
6:dict(title="Beneath the Black Water",location="Blackwater Cisterns",boss="The Blackwater Wraith",score="blackwater-wraith",reward=550,exit="Passage to Skullreach",fragment="The Shard of Sorrow",rooms=[
('entrance','Flooded sluice',0,4,8,7,'wet',4),('intake','Cistern approaches',1,4,10,8,'wet',5),('west','Submerged stores',1,3,8,9,'wet',4),('secret','Sunken Treasury',0,3,9,8,'wet',5),('pump','Pump ward',2,4,10,8,'wet',5),('east','Drowned galleries',3,4,9,9,'wet',6),('cache','Silted chapel',4,4,8,7,'chapel',5),('hub','Great reservoir',2,3,12,11,'water',12),('sluice','Eastern floodgate',3,3,9,9,'water',5),('merchant','Smuggler’s alcove',4,3,8,8,'stone',4),('control','Drain mechanism',2,2,9,10,'wet',6),('well','Whispering wells',1,2,10,8,'water',7),('guard','Drowned watch',3,2,9,9,'wet',5),('vestibule','Lower channels',3,1,8,9,'wet',4),('boss','The Blackwater Crypt',2,1,12,11,'water',11),('exit','Dry rise to Skullreach',2,0,8,7,'stone',4)],
edges=[('entrance','intake'),('intake','west'),('west','secret','secret'),('intake','pump'),('pump','east'),('east','cache'),('pump','hub'),('west','hub'),('hub','sluice'),('east','sluice'),('sluice','merchant','secret'),('hub','control','key1'),('west','well'),('well','control','key2'),('sluice','guard'),('guard','vestibule'),('guard','control','key2'),('control','boss','boss'),('vestibule','boss','boss'),('boss','exit','boss defeated')],
keys=[('key1','west','Blackwater Key of the Upper Sluice'),('key2','sluice','Blackwater Key of the Lower Sluice')],objectives=[('drain','control','Drain the Blackwater Passage','seal'),('shard','boss','The Shard of Sorrow','book')],entry=['key1','key2','drain'],completion=['key1','key2','drain','shard'],caches=[('secret',130,['ringUndying']),('pump',80,['potion']),('cache',110,['potion']),('well',70,['potion']),('guard',90,[]),('vestibule',95,['potion']),('east',65,['potion'])],traps=['well','cache','west'],ordinary=('Lesser Wraith','Gravebound',3,3,1,4),bossmodel='Gravebound',bossstats=[12,4,2,4],weapon='Short sword',bossrange=0,story="The water remembers Ashenreach’s sorrow. Recover the two Blackwater Keys, operate the drain, defeat the Wraith and retrieve the Shard of Sorrow. Leave marked pools before the next Dungeon Master turn."),
7:dict(title="The Warlord’s Stronghold",location="Skullreach",boss="Throgar Blacktusk",score="throgar",reward=625,exit="Road to the First Light",fragment=None,rooms=[
('entrance','Outer barbican',0,4,9,8,'war',5),('intake','Gatehouse',0,3,9,9,'war',6),('guard','Guard barracks',1,3,10,9,'war',5),('stores','Plunder stores',2,3,9,9,'war',5),('west','Training yard',1,2,11,10,'war',9),('hub','Skullreach muster hall',2,2,12,11,'war',12),('east','Feasting hall',3,3,11,9,'war',6),('cache','Quartermaster’s vault',4,3,8,8,'war',4),('warroom','War room',3,2,9,10,'war',7),('secret','Exile’s Fortune',4,2,8,8,'stone',4),('spoils','Spoils of War',2,1,10,9,'war',7),('armoury','Warlord’s armoury',1,1,10,8,'war',5),('hidden','Forgotten forge',0,1,8,8,'forge',5),('council','Council chambers',3,1,10,8,'war',6),('boss','Throgar’s throne hall',2,0,12,11,'war',13),('exit','Sanctuary road',3,0,8,7,'stone',4)],
edges=[('entrance','intake'),('intake','guard'),('guard','stores'),('guard','west'),('west','hub'),('stores','hub'),('stores','east'),('east','cache','key2'),('east','warroom'),('hub','warroom'),('warroom','secret','secret'),('west','armoury'),('armoury','hidden','secret'),('hub','spoils','key1'),('armoury','spoils'),('warroom','council'),('spoils','council'),('spoils','boss','boss'),('boss','exit','boss defeated')],
keys=[('key1','guard','Skullreach Command Key'),('key2','warroom','Quartermaster’s Key')],objectives=[('spoils','spoils','Destroy the Spoils of War','seal'),('scroll','boss','Scroll of Conquest','book')],entry=['key1','spoils'],completion=['spoils','scroll'],caches=[('secret',150,['shadowweave']),('hidden',140,['gauntletsFury']),('warroom',110,['twoOathbreaker']),('stores',95,['potion']),('cache',145,['potion']),('armoury',95,['potion']),('council',90,['potion']),('east',75,[])],traps=['stores','armoury','cache'],ordinary=('Orc veteran','Orc',4,4,3,3),bossmodel='Orc',bossstats=[15,4,3,3],weapon='Short sword',bossrange=0,story="Throgar hoards the spoils of the fallen kingdom. Destroy his Spoils of War and recover the Scroll of Conquest. At half life he throws aside his shield and wields a two-handed axe. Enemy rooms alert together."),
8:dict(title="The Fallen Sanctuary",location="Sanctuary of the First Light",boss="The Saint of Ashes",score="saint-of-ashes",reward=700,exit="Descent to the Shattered Depths",fragment="The Shard of Faith",rooms=[
('entrance','Cloister approach',2,4,8,8,'chapel',4),('intake','Hall of penitence',2,3,10,10,'chapel',7),('west','Western cloister',1,3,10,9,'chapel',6),('secret','Saint’s Confession',0,3,9,8,'chapel',5),('east','Eastern cloister',3,3,10,9,'chapel',6),('cache','Sacristy',4,3,9,8,'chapel',5),('shrine1','Shrine of Mercy',1,2,10,10,'shrine',8),('hub','Grand basilica',2,2,13,12,'chapel',15),('shrine2','Shrine of Courage',3,2,10,10,'shrine',8),('crypt','Burial chapel',0,2,9,9,'crypt',6),('garden','Silent reliquary',4,2,9,9,'chapel',6),('shrine3','Shrine of Truth',1,1,10,10,'shrine',8),('shrine4','Shrine of Faith',3,1,10,10,'shrine',8),('choir','High choir',2,1,12,9,'chapel',12),('hidden','Hidden shrine',4,1,9,8,'shrine',6),('guard','Ashen transept',1,0,10,8,'crypt',7),('boss','Altar of the Fallen Saint',2,0,13,11,'chapel',15),('exit','Pilgrim’s descent',3,0,9,8,'crypt',5)],
edges=[('entrance','intake'),('intake','west'),('west','secret','secret'),('intake','east'),('east','cache'),('west','shrine1'),('shrine1','crypt'),('intake','hub'),('hub','shrine1'),('hub','shrine2'),('east','shrine2'),('shrine2','garden'),('shrine1','shrine3','key1'),('shrine2','shrine4','key2'),('hub','choir'),('shrine3','choir'),('shrine4','choir'),('shrine4','hidden','secret'),('shrine3','guard'),('guard','boss','boss'),('choir','boss','boss'),('boss','exit','boss defeated')],
keys=[('key1','crypt','Cloister Reliquary Key'),('key2','garden','Choir Reliquary Key')],objectives=[*(('shrine'+str(i),'shrine'+str(i),'Purify Shrine of '+n+' · recover sacred relic','seal') for i,n in enumerate(['Mercy','Courage','Truth','Faith'],1)),('shard','boss','The Shard of Faith','book')],entry=['key1','key2'],completion=['shrine1','shrine2','shrine3','shrine4','shard'],caches=[('secret',160,['potion']),('hidden',170,['twoSilverbane']),('cache',130,['potion']),('crypt',110,['potion']),('garden',110,['potion']),('choir',120,['potion']),('guard',120,['potion']),('shrine4',100,['brotherhoodShield'])],traps=['crypt','cache','guard'],ordinary=('Ash acolyte','Gravebound',3,3,2,3),bossmodel='Gravebound',bossstats=[15,4,4,3],weapon='Short sword',bossrange=3,story="Purify the four shrines and collect their sacred relics. The Saint draws protection from the corrupted shrines; once all are purified, the shield falls and the Saint fights in melee. Recover the Shard of Faith and leave the Sanctuary.")
}
def build(n,q):
 rooms=[]; used={}; features=[]; furnishings=[]; enemies=[]; cache={}; traps=[]; starts=[]; rng=random.Random(n)
 for id,name,gx,gz,w,h,theme,height in q['rooms']:
  cx,cz=7+gx*15,7+gz*15
  x0,z0=cx-w//2,cz-h//2;x1,z1=x0+w-1,z0+h-1
  ts={(x,z) for x in range(x0,x1+1) for z in range(z0,z1+1)}
  # Notched corners, off-centre alcoves, never remove central entrances.
  if id not in ('entrance','boss','exit'):
   ts.discard((x0,z0));ts.discard((x1,z1))
   if w>9:ts.discard((x0,z0+1));ts.discard((x1-1,z1))
  r=dict(id=id,name=name,ceilingMetres=height,theme=theme,tiles=sorted(ts),bounds=[x0,z0,x1,z1],centre=[cx,cz])
  rooms.append(r)
  for t in ts:
   assert t not in used;used[t]=id
 R={r['id']:r for r in rooms};con=[]
 for i,(a,b,*g) in enumerate(q['edges']):
  ar,br=R[a],R[b];ax,az=ar['centre'];bx,bz=br['centre'];offset=[-1,0,1,2,-2][i%5]; assert ax==bx or az==bz
  if az==bz:
   z=az+offset;aa=ar['bounds'][2 if bx>ax else 0];bb=br['bounds'][0 if bx>ax else 2];step=1 if bb>aa else -1;ts=[(x,z) for x in range(aa+step,bb,step)]
  else:
   x=ax+offset;aa=ar['bounds'][3 if bz>az else 1];bb=br['bounds'][1 if bz>az else 3];step=1 if bb>aa else -1;ts=[(x0,z) for z in range(aa+step,bb,step) for x0 in [x]]
  assert ts and not any(t in used for t in ts),(n,a,b,ts)
  for t in ts:used[t]='passage'+str(i)
  gate=g[0] if g else None;c=dict(fromRoom=a,toRoom=b,tiles=ts,gate=gate)
  if gate:c['gateAt']=ts[0] if gate=='secret' else ts[len(ts)//2]
  con.append(c)
 occupied=set()
 def place(room,near_edge=False):
  r=R[room];cx,cz=r['centre'];x0,z0,x1,z1=r['bounds']
  cand=[t for t in map(tuple,r['tiles']) if t not in occupied and x0<t[0]<x1 and z0<t[1]<z1 and (abs(t[0]-cx)>1 or abs(t[1]-cz)>1)]
  if near_edge:cand.sort(key=lambda t:(min(t[0]-x0,x1-t[0],t[1]-z0,z1-t[1]),rng.random()))
  else:rng.shuffle(cand)
  t=cand[0];occupied.add(t);return t
 cx,cz=R['entrance']['centre'];starts=[[cx,cz],[cx+1,cz],[cx,cz+1],[cx+1,cz+1]];occupied.update(map(tuple,starts))
 def feat(id,room,name,type):
  x,z=place(room,True);features.append([id,room,x,z,name,type])
 for id,room,name in q['keys']:feat(id,room,name,'key')
 for id,room,name,type in q['objectives']:feat(id,room,name,type)
 for i,(room,gold,items) in enumerate(q['caches'],1):
  id='gold'+str(i);feat(id,room,R[room]['name']+' cache','chest');cache[id]=dict(gold=gold,items=items)
 for i,room in enumerate(q['traps'],1):
  id='trap'+str(i);feat(id,room,['Pressure plate','Dart trap','Falling debris'][i-1],'trap');f=features[-1];traps.append(dict(id=id,kind='spikes' if i==1 else 'darts',name=f[4],x=f[2],z=f[3],room=room,damage=1,state='hidden'))
 if 'merchant' in R:
  r=R['merchant'];x,z=r['centre'];z=r['bounds'][3]-1;features.append(['merchant','merchant',x,z,'Nameless Merchant','merchant']);occupied.update([(x,z),(x+1,z)]);stall=dict(theme='blue',footprint=[[x,z],[x+1,z]],centre=[x+.5,z],rotation=3.14159,fit=[2.7,2.79,1.86])
 else:stall=dict(theme='red',footprint=[],centre=[0,0],rotation=0,fit=[2.7,2.79,1.86])
 cx,cz=R['boss']['centre'];features.append(['boss','boss',cx,cz,q['boss'],'boss']);occupied.add((cx,cz))
 cx,cz=R['exit']['centre'];features.append(['escape','exit',cx,cz,q['exit'],'exit']);occupied.add((cx,cz))
 def enemy(id,room,name,model,hp,a,d,m,**kw):
  x,z=kw.pop('pos',None) or place(room);enemies.append(dict(id=id,name=name,variant=kw.pop('variant',model),modelName=model,x=x,z=z,hp=hp,attack=a,defence=d,move=m,**kw))
 name,model,hp,a,d,m=q['ordinary']
 for r in rooms:
  room=r['id']
  if room in ['entrance','exit','merchant','secret','hidden','boss']:continue
  count=2 if room in ['hub','intake','guard','shrine3','bellows','warroom'] else 1
  for j in range(count):enemy(room+'-'+str(j),room,name,model,hp,a,d,m,variant='Cultist' if n==8 else model,range=3 if n==8 else 0,weapon='Short sword',undead=n==6)
 f=next(f for f in features if f[0]=='boss');enemy('boss','boss',q['boss'],q['bossmodel'],*q['bossstats'],pos=(f[2],f[3]),boss=True,encounter='boss',weapon=q['weapon'],range=q['bossrange'],variant='Cultist' if n==8 else q['bossmodel'],undead=n in (6,8))
 for j in range(2):enemy('boss-guard-'+str(j),'boss',name,model,hp,a,d,m,encounter='boss',range=3 if n==8 else 0,variant='Cultist' if n==8 else model,weapon='Short sword',undead=n==6)
 # palette-specific solid furnishings along room sides. Keep middle approach lanes clear.
 styles={'forge':['forge-hearth','anvil','barrel','brazier-pier'],'slag':['barrel','brazier-pier'],'quench':['water-basin','barrel'],'wet':['barrel','water-basin','pillar'],'water':['water-basin','pillar','brazier-pier'],'war':['armour','weapon-rack','table','brazier-pier'],'chapel':['mother-child-statue','pew','pillar','brazier-pier'],'shrine':['mother-child-statue','brazier-pier','pew'],'crypt':['sarcophagus','brazier-pier'],'stone':['table','barrel']}
 for r in rooms:
  if r['id']=='exit':continue
  x0,z0,x1,z1=r['bounds'];cx,cz=r['centre'];options=[(x0+1,z0+1),(x1-1,z1-1),(x0+1,z1-1),(x1-1,z0+1)]
  if r['ceilingMetres']>=8:options.extend([(cx-3,cz-2),(cx+3,cz+2)])
  for i,t in enumerate(options):
   if t in occupied or used.get(t)!=r['id']:continue
   st=styles[r['theme']];typ=st[i%len(st)];occupied.add(t);furnishings.append([r['id'],*t,typ,0 if i%2==0 else 1.570796])
 for r in rooms:del r['bounds'];del r['centre']
 data=dict(quest=n,title=q['title'],location=q['location'],boss=q['boss'],score=q['score'],story=q['story'],completionGold=q['reward'],fragment=q['fragment'],exitName=q['exit'],rooms=rooms,connections=con,features=features,furnishings=furnishings,heroStarts=starts,start=starts[0],encounters=enemies,traps=traps,cacheLoot=cache,entryRequirements=q['entry'],completionRequirements=q['completion'],architecturalPortals=[],nicheOutline=[],merchantStall=stall,secretOpeningMs=3200,bossEntryRequirements={},mapWidth=max(x for x,z in used)+1,mapHeight=max(z for x,z in used)+1,totalWalkableTiles=len(used),tileMetres=2)
 (P/f'quest-{n}-data.mjs').write_text('export const data='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
 print(n,len(rooms),len(used),len(enemies),len(con),len(furnishings))
for n,q in Q.items():build(n,q)
