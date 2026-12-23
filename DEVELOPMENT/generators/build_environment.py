from pathlib import Path
s=Path('r98/patch/integration-0.8.0.2r/quest4-lab/vault-environment.mjs').read_text()
s=s[s.index('export function'):].replace('materials={},loadModels=true','materials={},loadModels=true,data')
s="import {buildRoutes,key,dirs} from './depths-routes.mjs';\n"+s
s=s.replace(' const webgl=loadModels;',' const {cells,gates,features,furnishings,newState,gateReady,walkable,route,canTestBoss,canEscape}=buildRoutes(data);\n const webgl=loadModels;')
s=s.replace("'./assets/furnishings/'","'../quest4-lab/assets/furnishings/'")
s=s.replace('function wallStrip(g,X,Z,dx,dz,bottom,top,width=2,shiftX=0,shiftZ=0,skirt=false){','function wallStrip(g,X,Z,dx,dz,bottom,top,width=2,shiftX=0,shiftZ=0,skirt=false){')
s=s.replace('width,top-bottom,stone,0,a','width,top-bottom,g.userData.wallMaterial||stone,0,a')
# room/passage-specific materials, consistent within rooms.
i=s.index('function plane(')
s=s[:i]+"""const themeColors={forge:[0x9b6650,0x9b7160],slag:[0x73675e,0x77645d],quench:[0x697c7d,0x548288],water:[0x627a84,0x456a7a],wet:[0x667b78,0x576e70],war:[0x938278,0x86786b],chapel:[0xc4b59e,0xa79b85],shrine:[0xaaa29a,0x9b8c77],crypt:[0x85817b,0x74716c],stone:[0xa39b90,0x96928a]};
const variants=new Map();function palette(theme){if(!variants.has(theme)){const [w,f]=themeColors[theme]||themeColors.stone;const wm=stone.clone(),fm=floor.clone();wm.color.setHex(w);fm.color.setHex(f);variants.set(theme,[wm,fm]);}return variants.get(theme);}
for(const r of data.rooms){const g=roomGroups.get(r.id);[g.userData.wallMaterial,g.userData.floorMaterial]=palette(r.theme);}
for(const [k,g] of passageGroups){[g.userData.wallMaterial,g.userData.floorMaterial]=palette(cells.get(k).theme);}
"""+s[i:]
s=s.replace('plane(g,X,0,Z,2,2,floor','plane(g,X,0,Z,2,2,g.userData.floorMaterial||floor').replace('plane(g,X,h,Z,2,2,stone','plane(g,X,h,Z,2,2,g.userData.wallMaterial||stone')
a=s.index('for(const [room,z] of');b=s.index('// Full-height pointed',a)
s=s[:a]+"""// Each chapter's large rooms receive its own overhead and floor detail.
for(const r of data.rooms){if(r.ceilingMetres<8)continue;const g=roomGroups.get(r.id),xs=r.tiles.map(t=>t[0]),zs=r.tiles.map(t=>t[1]),midX=(Math.min(...xs)+Math.max(...xs)),midZ=(Math.min(...zs)+Math.max(...zs));if(['chapel','shrine'].includes(r.theme)){for(const z of [midZ-4,midZ+4])decorate(g,'church-rib',[8,6.8,.9],[midX,r.ceilingMetres-6.9,z],0,[],g.userData.wallMaterial);const ring=mesh(g,new T.RingGeometry(.8,1.4,12),gold,midX,.015,midZ);ring.rotation.x=-Math.PI/2;}else if(r.theme==='forge'){for(const z of [midZ-4,midZ+4])box(g,midX,r.ceilingMetres-.4,z,10,.55,.45,iron);}}
"""+s[b:]
# correct pillar size for low ceilings
s=s.replace('5.5,10),stone,0,3.05,0','Math.min(5.5,cells.get(k).height-.6),10),stone,0,Math.min(3.05,(cells.get(k).height-.6)/2+.3),0').replace('0,5.9,0,1.15,.35,1.15','0,Math.min(5.9,cells.get(k).height-.18),0,1.15,.35,1.15')
s=s.replace("type==='arch-pier'?5.15:8.4","Math.min(cells.get(k).height,type==='arch-pier'?5.15:8.4)")
i=s.index(" if(type==='shelf')bookcase")
s=s[:i]+""" if(type==='forge-hearth'){box(g,0,.61,0,1.6,1.22,1.35,darkStone);box(g,0,1.15,-.55,1.6,1.7,.35,iron);for(const dx of [-.35,0,.35])mesh(g,new T.ConeGeometry(.19,.45,7),flame,dx,1.43,0);}
 if(type==='anvil'){box(g,0,.3,0,.82,.6,.7,darkStone);box(g,0,.75,0,.48,.4,.65,iron);box(g,0,1.01,0,1.53,.23,.48,iron);mesh(g,new T.ConeGeometry(.23,.55,4),iron,.95,1.02,0).rotation.z=-Math.PI/2;}
 if(type==='barrel'){mesh(g,new T.CylinderGeometry(.55,.62,1.15,12),wood,0,.575,0);for(const y of [.15,.9])mesh(g,new T.CylinderGeometry(.625,.625,.09,12),iron,0,y,0);}
 if(type==='water-basin'){box(g,0,.22,0,1.85,.44,1.85,darkStone);for(const x of [-.85,.85])box(g,x,.49,0,.15,.24,1.85,stone);for(const z of [-.85,.85])box(g,0,.49,z,1.7,.24,.15,stone);const water=new T.MeshStandardMaterial({color:0x296978,metalness:.45,roughness:.22,transparent:true,opacity:.85});box(g,0,.47,0,1.63,.03,1.63,water);}
 if(type==='weapon-rack'){box(g,0,.13,0,1.6,.26,.66,wood);for(const x of [-.64,.64])box(g,x,.9,-.1,.12,1.8,.12,wood);box(g,0,1.4,-.1,1.5,.12,.17,wood);for(const x of [-.4,0,.4]){box(g,x,1.08,0,.06,1.45,.07,iron);box(g,x,.52,0,.27,.08,.09,gold);}}
 if(type==='pew'){box(g,0,.52,0,1.7,.13,.64,wood);box(g,0,.91,-.3,1.7,.72,.1,wood);for(const x of [-.65,.65])box(g,x,.28,0,.13,.56,.57,wood);}
 if(type==='sarcophagus'){box(g,0,.28,0,1.1,.56,1.72,darkStone);box(g,0,.66,0,1.16,.2,1.78,stone);box(g,0,.78,0,.7,.04,1.2,gold);}
"""+s[i:]
# avoid visible hidden trap decorations (host marks them)
s=s.replace("if(f.type==='trap')box(g,0,.018,0,1.45,.036,1.45,iron);","if(f.type==='trap')g.visible=false;")
Path('r99/patch/integration-0.8.0.2r/campaign-depths/depths-environment.mjs').write_text(s)
