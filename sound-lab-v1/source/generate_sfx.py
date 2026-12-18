import numpy as np, scipy.signal as sig, wave, json, pathlib, hashlib
R=32000
base=pathlib.Path(__file__).resolve().parent.parent
rng=np.random.default_rng(54065)
def n(d):return round(R*d)
def time(d):return np.arange(n(d))/R
def noise(d,lo=80,hi=9000):
 x=rng.standard_normal(n(d))
 lo=max(20,lo);hi=min(R*.47,hi)
 return sig.sosfilt(sig.butter(2,[lo,hi],btype='bandpass',fs=R,output='sos'),x)
def env(t,a=.01,r=.15):return np.minimum(1,t/max(a,.0001))*np.exp(-t/max(r,.0001))
def hit(d=.4,f=90,dec=.12,bright=1800):
 t=time(d);return .6*np.sin(2*np.pi*f*t)*env(t,.002,dec)+.5*noise(d,60,bright)*env(t,.002,dec*.65)
def metal(d=.9,basef=480,dec=.22,amount=.7):
 t=time(d);a=np.zeros_like(t)
 for k,f in enumerate([1,1.37,2.15,2.81,4.19,5.3]):
  a+=np.sin(2*np.pi*(basef*f*(1+rng.uniform(-.016,.016)))*t+rng.random()*3)*env(t,.001,dec/(1+.32*k))/(1+k*.7)
 return amount*a+.3*noise(d,900,11000)*env(t,.001,.035)
def scrape(d,lo,hi):
 t=time(d);shape=np.sin(np.pi*t/d)**.7; g=(.7+.3*np.sin(2*np.pi*(17+rng.uniform(-3,3))*t))
 return noise(d,lo,hi)*shape*g
def squeak(d,f=230,scale=1):
 t=time(d);freq=f*(1+.25*np.sin(2*np.pi*1.3*t)+.08*np.sin(2*np.pi*9*t));p=2*np.pi*np.cumsum(freq)/R
 return scale*(.5*np.sin(p)+.22*np.sin(2.05*p)+.1*np.sin(3.1*p)+.16*noise(d,250,2200))*np.sin(np.pi*t/d)**.8*(.6+.4*np.sin(2*np.pi*7*t)**2)
def whoosh(d=.45,lo=300,hi=6500):
 t=time(d);shape=np.sin(np.pi*t/d)**2
 return noise(d,lo,hi)*shape
def combine(d,*items):
 y=np.zeros(n(d))
 for offset,x,g in items:
  i=n(offset);m=min(len(x),len(y)-i)
  if m>0:y[i:i+m]+=g*x[:m]
 return y
def steps(weight=1,armor=0,stone=True):
 d=.48;t=time(d)
 impact=hit(.28,75/weight,.055*weight,1900 if stone else 1000)
 grit=noise(.21,350,5500 if stone else 2200)*env(time(.21),.005,.06)
 return combine(d,(.025,impact,.85),(0,grit,.42),(.10,hit(.23,115/weight,.055,1600),.30),(.09,metal(.38,760,.04),armor))
def magic(d,f,kind):
 t=time(d);p=2*np.pi*np.cumsum(f*(1+.85*t/d+.09*np.sin(2*np.pi*4*t)))/R
 e=np.sin(np.pi*t/d)**.7
 if kind=='ice': return e*(.38*np.sin(p)+.2*np.sin(2.7*p)+.16*noise(d,2800,10000))+.3*metal(d,950,.19)*np.sin(np.pi*t/d)
 if kind=='fire':return e*(.65*noise(d,60,1800)+.3*np.sin(p*.3)+.23*noise(d,900,4000))
 if kind=='heal':return e*(.5*np.sin(p)+.3*np.sin(p*1.5)+.15*np.sin(p*2.0)+.1*noise(d,500,3000))
 if kind=='storm':return e*(.7*noise(d,100,6300)*(.25+.75*np.sin(2*np.pi*26*t)**6)+.35*np.sin(p*.5))
 return e*(.5*np.sin(p)+.2*np.sin(p*1.51)+.3*noise(d,150,2500))
def fireloop(d=8):
 t=time(d);x=.24*noise(d,60,950)+.045*noise(d,1600,7000)
 for q in rng.uniform(0,d-.12,56):
  i=n(q);cr=hit(.12,rng.uniform(180,380),.016,9500);x[i:i+len(cr)]+=rng.uniform(.06,.26)*cr
 return x
def ambience(d=8):
 t=time(d);return .6*noise(d,30,310)*(.45+.45*np.sin(2*np.pi*.25*t)**2)+.14*noise(d,250,1900)*(.4+.6*np.sin(2*np.pi*.125*t)**2)+.09*np.sin(2*np.pi*48*t)
def drip():
 t=time(.65);p=2*np.pi*np.cumsum(450+900*np.exp(-t/.045))/R
 return .5*np.sin(p)*env(t,.001,.075)+.22*noise(.65,900,7000)*env(t,.002,.026)
catalog=[
 ('doors','wood_open','Wooden door — opening',lambda:combine(1.65,(0,hit(.24,95,.06),.48),(.13,squeak(1.32,190),.55),(.15,scrape(1.25,80,800),.42),(1.42,hit(.22,75,.09),.28))),
 ('doors','wood_close','Wooden door — closing',lambda:combine(1.45,(0,squeak(.83,170),.46),(.1,scrape(.82,100,700),.35),(.92,hit(.45,75,.18),1),(.96,metal(.32,620,.07),.25))),
 ('doors','gate_stone','Stone slab — grinding open',lambda:combine(2.5,(0,hit(.6,48,.3),.48),(.15,scrape(2.1,45,1500),.82),(.4,scrape(1.6,700,3800),.18),(2.1,hit(.4,48,.12),.65))),
 ('doors','gate_iron','Portcullis — iron movement',lambda:combine(2.2,*[(i*.22,metal(.55,330+rng.uniform(-35,35),.12),.45) for i in range(8)],(.04,scrape(1.9,90,1400),.5),(1.85,hit(.35,62,.16),.8))),
 ('doors','lock','Key / iron lock',lambda:combine(.85,(0,metal(.21,900,.05),.5),(.19,metal(.25,630,.06),.6),(.38,hit(.22,210,.04),.7),(.43,metal(.3,870,.09),.43))),
 ('doors','hinge','Old hinge creak',lambda:squeak(1.3,280,.85)),
 ('doors','lever','Lever mechanism',lambda:combine(.95,(0,metal(.22,410,.07),.5),(.1,scrape(.49,250,2800),.6),(.55,hit(.3,100,.1),.85),(.59,metal(.3,690,.1),.45))),
 ('steps','step_heavy','Heavy armoured step',lambda:steps(1.45,.38)),
 ('steps','step_medium','Boot on stone',lambda:steps(1,.08)),
 ('steps','step_light','Light leather step',lambda:steps(.73,.015)),
 ('steps','step_wood','Footstep on old wood',lambda:combine(.48,(0,steps(1,.03,False),.85),(.05,squeak(.3,115),.14))),
 ('steps','step_water','Footstep through water',lambda:combine(.55,(0,steps(.85,0),.35),(.03,noise(.48,450,6800)*env(time(.48),.009,.12),.85))),
 ('steps','cloth','Cloth / leather movement',lambda:scrape(.42,400,3600)),
 ('combat','blade_swing','Sword swing',lambda:whoosh(.38,420,6900)),
 ('combat','heavy_swing','Heavy weapon swing',lambda:whoosh(.52,100,3200)),
 ('combat','blade_hit','Blade impact',lambda:combine(.62,(0,hit(.53,82,.11),.85),(0,metal(.58,530,.15),.5),(.006,noise(.16,600,3000)*env(time(.16),.003,.04),.42))),
 ('combat','blunt_hit','Blunt weapon impact',lambda:combine(.58,(0,hit(.55,58,.14),1),(.035,noise(.25,90,1700)*env(time(.25),.002,.06),.4))),
 ('combat','shield','Shield block',lambda:combine(.85,(0,metal(.8,320,.25),.9),(.002,hit(.36,100,.09),.65))),
 ('combat','critical','Critical strike',lambda:combine(.9,(0,whoosh(.23,130,6500),.6),(.21,hit(.65,65,.18),.9),(.21,metal(.68,410,.2),.65))),
 ('combat','body_fall','Body / armour fall',lambda:combine(.95,(0,whoosh(.23,120,1400),.3),(.21,hit(.65,62,.16),.9),(.23,metal(.55,330,.12),.32),(.42,hit(.38,85,.1),.45))),
 ('magic','runeblast','Runeblast — arcane impact',lambda:combine(1.42,(0,magic(.95,132,'arcane'),.75),(.75,hit(.6,85,.17),.68),(.75,magic(.6,210,'arcane'),.3))),
 ('magic','frostbind','Frostbind — ice',lambda:combine(1.37,(0,magic(.95,310,'ice'),.76),(.73,metal(.61,1150,.18),.72))),
 ('magic','lifeweave','Lifeweave — healing',lambda:magic(1.75,196,'heal')),
 ('magic','infernal','Infernal Breath — fire',lambda:combine(1.7,(0,magic(1.7,110,'fire'),1),(.3,whoosh(1.1,80,2200),.65))),
 ('magic','stormweave','Stormweave — lightning',lambda:combine(1.45,(0,magic(1.3,130,'storm'),.85),(.72,hit(.65,47,.23),.7))),
 ('magic','ward','Ward of Light — protection',lambda:magic(1.35,164,'heal')),
 ('traps','plate','Pressure plate click',lambda:combine(.52,(0,hit(.24,145,.06),.7),(.02,metal(.25,510,.06),.6),(.25,hit(.22,110,.04),.33))),
 ('traps','spikes','Spike trap release',lambda:combine(.78,(0,metal(.4,530,.08),.8),(.1,whoosh(.33,380,6200),.48),(.3,hit(.42,84,.09),.8))),
 ('traps','dart','Dart trap',lambda:combine(.55,(0,metal(.2,900,.045),.47),(.06,whoosh(.19,1000,9500),.85),(.25,hit(.24,145,.045),.65))),
 ('traps','disarm','Trap disarmed',lambda:combine(.88,(0,metal(.26,780,.07),.45),(.23,metal(.29,960,.08),.5),(.57,hit(.23,176,.05),.62))),
 ('treasure','chest','Treasure chest opening',lambda:combine(1.55,(0,metal(.28,650,.06),.63),(.22,squeak(.86,160),.56),(.25,scrape(.85,150,1200),.45),(1.13,hit(.38,92,.09),.64))),
 ('treasure','coins','Coins / metal treasure',lambda:combine(1.15,*[(i*.085,metal(.45,rng.uniform(760,1450),.1),rng.uniform(.27,.58)) for i in range(8)])),
 ('treasure','secret','Secret chamber reveal',lambda:combine(1.75,(0,hit(.62,55,.25),.35),(.2,scrape(1.35,50,1200),.66),(.9,magic(.8,100,'arcane'),.22))),
 ('ambience','torch','Torch fire loop',lambda:fireloop(),True),
 ('ambience','dungeon','Dungeon room tone loop',lambda:ambience(),True),
 ('ambience','drip','Distant water drip',lambda:drip()),
 ('ambience','chain','Distant chain rattle',lambda:combine(1.6,*[(i*.14,metal(.45,440+rng.uniform(-50,50),.12),rng.uniform(.2,.46)) for i in range(7)])),
 ('ambience','rat','Rat scurry / squeak',lambda:combine(1.05,(0,scrape(.6,700,4200),.5),(.2,squeak(.28,1900),.37),(.58,scrape(.38,500,4500),.4))),
]
manifest=[]
for cat,id,label,fn,*loop in catalog:
 files=[]
 for i in range(3 if cat=='steps' else 2):
  x=fn();x=np.tanh(x*.85);fade=n(.025 if not loop else .14)
  x[:fade]*=np.linspace(0,1,fade);x[-fade:]*=np.linspace(1,0,fade)
  x=x/(max(1e-8,np.max(np.abs(x))))*(.69 if cat!='ambience' else .46)
  fname=f'{id}_{i+1}.wav'
  with wave.open(str(base/'assets'/fname),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes())
  files.append({'file':fname,'seconds':round(len(x)/R,3)})
 manifest.append(dict(id=id,category=cat,label=label,loop=bool(loop),variants=files))
(base/'manifest.json').write_text(json.dumps(manifest,indent=2))
print(len(manifest),'cues',sum(len(x['variants']) for x in manifest),'audio files')
