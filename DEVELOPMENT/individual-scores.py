"""Echoes of the Deep: independently arranged quest suites.
Each entry defines its own meter, themes, harmonic form, rhythm and instrumentation.
The ambient pieces are separately scored in seconds, not derived from the battle grid.
"""
import runpy, pathlib, os, subprocess, sys
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
engine=runpy.run_path(str(pathlib.Path(__file__).with_name('orchestra-engine.py')))
globals().update({k:engine[k] for k in ['SR','SF','C','settings','setnum','setint','new','load','select','cc','on','off','render','delete','delset']})
OUT=pathlib.Path(__file__).resolve().parent.parent/'integration-0.8.0.2r/music'
# root, meter, tempo, thematic instrument, secondary voice, theme (beat, scale interval, duration),
# countermelody; independent bar-by-bar forms (chord root and quality), arrangement by section.
# layer codes: p pizz, r string rhythm, d drums, b brass, c choir, o organ, s sustained, h harp, t timpani.
S={
1:('murgath',38,4,98,60,42,[(0,0,1.4),(1.5,3,.7),(2.5,5,.4),(3,3,.85)],[(0,7,2),(2,5,1.75)],
 [('0m -2M -4M -5M 0m 3M -5M -5M','rds'),('0m 0m 5m 5m -4M -2M -5M -5M','rdbst'),('3M -2M 0m 5m -4M -5M','ps'),('0m -4M 5m -5M 0m -5M','rdbst')]),
2:('grond',35,3,107,70,60,[(0,0,.7),(.75,1,.25),(1,5,1.1),(2.25,3,.6)],[(0,0,1.25),(1.5,7,1.25)],
 [('0m 0m 1M 0m -5M -5M 1M 0m','pdt'),('0m 5m -2M 1M 0m 5m -5M -5M','rdbt'),('1M 1M 0m 0m -2M -5M','ps'),('0m 1M -5M 0m 5m -5M 1M 0m -5M -5M','rdbst')]),
4:('arcane-sentinel',41,5,114,68,46,[(0,0,.65),(.75,2,.65),(1.5,7,1),(3,6,.8),(4,2,.8)],[(0,12,2.5),(3,9,1.7)],
 [('0m 3M 2m -5M 0m 3M -2M -5M','hps'),('0m 2m 5m 3M -4M -2M -5M','rdbs'),('3M 5m 2m -5M','hcs'),('0m 2m 3M -4M 5m -5M 0m -5M','rdbchst')]),
5:('damned-forgemaster',33,4,121,61,57,[(0,0,.45),(.5,0,.45),(1,5,.8),(2,1,.65),(3,0,.8)],[(0,12,1.6),(2,10,1.6)],
 [('0m 0m 1M 1M 0m -5M','dt'),('0m 1M 0m 5m -4M 1M -5M -5M','rdbt'),('0m 0m -2M 1M -5M','pdt'),('0m 1M 5m -4M 0m 1M -5M -5M 0m -5M','rdbcst')]),
6:('blackwater-wraith',37,6,136,73,52,[(0,0,2),(2.5,3,.65),(3.25,2,.65),(4,7,1.75)],[(0,12,3),(3,8,2.5)],
 [('0m -4M 5m 1M 0m -5M','hcs'),('0m -4M -2M 5m 1M -5M','rdcs'),('3M -2M 5m 0m 1M','hs'),('0m 5m 1M -5M -4M 1M -5M','rdbcst')]),
7:('throgar',34,4,112,60,56,[(0,0,.8),(1,7,.8),(2,5,.45),(2.5,3,.45),(3,0,.9)],[(0,12,1.5),(2,14,.8),(3,15,.8)],
 [('0m 0m -4M -4M -5M 5m -5M -5M','dbt'),('0m 3M -2M 5m 0m 3M -4M -5M','rdbst'),('5m 5m 1M 1M 0m -5M','pdt'),('0m -4M 5m -5M 0m 3M -4M -5M','rdbcst')]),
8:('saint-of-ashes',40,3,92,53,19,[(0,7,.9),(1,3,.45),(1.5,2,.45),(2,0,.85)],[(0,12,1.7),(2,10,.8)],
 [('0m 3M -4M 5m -2M -5M 0m 0m','cos'),('0m -4M 3M 5m 2m -5M 0m -5M','rcost'),('3M -2M -4M 5m -5M -5M','hcs'),('0m 5m -4M -2M 3M 1M -5M -5M 0m -5M','rdbcost')]),
9:('firstborn-of-stone',31,5,90,58,43,[(0,0,1.8),(2,5,.7),(3,6,.7),(4,3,.85)],[(0,12,2.5),(3,10,1.5)],
 [('0m 0m 1M 0m -5M','dst'),('0m 3M 1M 5m -4M -5M','rdbst'),('0m 0m 1M 1M -5M','pct'),('0m 5m 1M -4M 3M -5M 0m -5M','rdbcost')]),
10:('lord-valdran',38,3,120,56,60,[(0,0,.75),(1,7,.65),(1.75,10,.35),(2.25,7,.65)],[(0,12,1),(1,15,.8),(2,14,.8)],
 [('0m 3M -2M -4M 5m -5M 0m -5M','rps'),('0m 5m 3M -2M -4M 5m 1M -5M','rdbst'),('3M -2M 0m 2m 5m -5M','hcos'),('0m 3M 5m -4M 1M -5M 0m -5M 5m -5M','rdbcost')]),
11:('mordrath',36,4,124,61,52,[(0,0,.5),(.75,1,.6),(1.5,6,.6),(2.5,5,.6),(3.25,1,.6)],[(0,12,1.8),(2,13,.7),(3,18,.8)],
 [('0m 1M 0m 1M 5m -5M','rct'),('0m 1M -4M 5m 0m 1M -5M -5M','rdbct'),('1M 0m 1M 0m -4M -5M','cost'),('0m 1M 5m -4M 1M -5M 0m -5M','rdbcost'),('0m 1M 0m -5M','rdbct')]),
12:('aldric',35,4,108,60,56,[(0,0,1),(1,3,.8),(2,7,.8),(3,12,.85)],[(0,19,1.7),(2,15,.8),(3,14,.8)],
 [('0m -4M 3M -2M 5m -5M 0m -5M','hcos'),('0m 3M -4M 5m 0m -2M -5M -5M','rdbcs'),('3M -2M -4M 5m 0m 1M -5M -5M','hcst'),('0m -4M 3M -2M 5m 1M -5M -5M','rdbcost'),('0m 5m -4M 1M 0m -5M 0m -5M','rdbcost')])
}
# Ambient: explicit times in seconds; each is a distinct arrangement, rather than identical phrase layout.
# (seconds, harmonic offset, chord quality, duration, timbral layer, velocity)
A={
2:(78,[(0,0,'m',7,'bass',40),(10,1,'M',3,'pizz',37),(15,0,'m',4,'bass',36),(24,-5,'M',8,'cello',39),(36,0,'m',2,'metal',40),(39,0,'m',3,'metal',29),(46,1,'M',10,'bass',37),(61,-5,'M',5,'cello',42),(69,0,'m',4,'pizz',31)]),
4:(88,[(0,0,'m',9,'harp',41),(11,3,'M',8,'glass',38),(23,2,'m',5,'harp',34),(30,-5,'M',4,'strings',39),(39,0,'m',13,'glass',36),(55,-4,'M',8,'harp',43),(66,5,'m',3,'stab',44),(73,-5,'M',7,'glass',31)]),
5:(68,[(0,0,'m',5,'metal',42),(6,0,'m',3,'metal',32),(12,1,'M',6,'bass',43),(21,0,'m',5,'cello',39),(29,-5,'M',2,'stab',47),(32,-5,'M',6,'metal',34),(42,1,'M',5,'bass',42),(50,0,'m',8,'metal',43),(61,-5,'M',3,'stab',39)]),
6:(102,[(0,0,'m',15,'glass',36),(7,0,'m',5,'flute',36),(19,-4,'M',13,'choir',38),(30,-4,'M',7,'flute',38),(43,5,'m',16,'cello',34),(51,5,'m',6,'glass',34),(67,1,'M',10,'choir',38),(81,-5,'M',8,'flute',40),(92,0,'m',4,'glass',30)]),
7:(78,[(0,0,'m',4,'horn',43),(8,0,'m',9,'pizz',36),(20,-4,'M',5,'cello',41),(28,5,'m',1,'stab',46),(31,5,'m',2,'stab',35),(37,0,'m',7,'metal',34),(45,3,'M',8,'horn',44),(58,-5,'M',9,'pizz',43),(71,0,'m',3,'bass',40)]),
8:(108,[(0,0,'m',17,'organ',32),(5,0,'m',10,'choir',38),(22,3,'M',12,'harp',40),(36,-4,'M',15,'choir',42),(41,-4,'M',8,'glass',37),(55,5,'m',11,'organ',36),(69,-2,'M',7,'harp',42),(77,1,'M',5,'stab',46),(84,-5,'M',15,'choir',42),(99,0,'m',4,'glass',32)]),
9:(94,[(0,0,'m',14,'bass',44),(12,0,'m',4,'horn',40),(21,1,'M',11,'cello',39),(34,0,'m',7,'metal',42),(43,-5,'M',3,'stab',51),(51,3,'M',16,'bass',44),(61,3,'M',9,'choir',34),(73,1,'M',5,'horn',44),(84,-5,'M',6,'cello',40)]),
10:(98,[(0,0,'m',10,'harp',40),(13,3,'M',13,'strings',42),(18,3,'M',6,'flute',43),(29,-2,'M',8,'harp',43),(42,-4,'M',12,'organ',37),(47,-4,'M',7,'horn',42),(59,5,'m',9,'choir',42),(72,1,'M',3,'stab',54),(78,-5,'M',12,'strings',43),(91,0,'m',4,'harp',35)]),
11:(91,[(0,0,'m',11,'organ',40),(5,1,'M',5,'glass',40),(15,0,'m',5,'stab',48),(25,1,'M',13,'choir',43),(32,1,'M',7,'metal',40),(42,0,'m',12,'bass',43),(54,-4,'M',12,'strings',44),(67,1,'M',6,'choir',47),(74,-5,'M',3,'stab',55),(80,-5,'M',6,'organ',43)]),
12:(124,[(0,0,'m',17,'choir',43),(5,0,'m',10,'horn',42),(19,-4,'M',14,'harp',42),(25,-4,'M',12,'strings',42),(39,3,'M',14,'organ',40),(43,3,'M',9,'choir',44),(55,-2,'M',12,'strings',46),(63,5,'m',12,'cello',45),(77,1,'M',7,'stab',57),(86,-5,'M',15,'choir',48),(94,-5,'M',10,'horn',46),(105,0,'m',12,'organ',38),(113,0,'m',5,'glass',35)])
}
# channels: strings/cello/bass/lead/counter/choir/harp/pizz/organ/timpani/glass/brass/flute/metal
PROG=[48,42,43,60,56,52,46,45,19,47,10,61,73,14]
PAN=[35,48,63,54,78,65,25,83,58,60,88,74,41,90]
VOL=[99,100,95,105,90,86,82,85,82,100,73,96,90,76]
def make(q,mode):
 name,root,meter,bpm,lead,counter,theme,answer,forms=S[q]
 beat=60/bpm
 if mode=='ambient': duration=A[q][0]
 elif mode=='boss': duration=sum(len(seq.split()) for seq,_ in forms)*meter*beat
 else: duration=(meter*(3 if q<=5 else 4))*beat+2.3
 N=round(duration*SR);duration=N/SR;ev=[];drum=np.zeros((N,2),np.float32);rng=np.random.default_rng(81+q)
 def note(ch,p,t,l,v):
  if t<0 or t>=duration:return
  l=min(l,duration-t-.002)
  if l<.01:return
  ev.append((round(t*SR),1,ch,int(p),int(np.clip(v,1,127))))
  ev.append((round((t+l)*SR),0,ch,int(p),0))
 def chord(ch,p,t,l,v):
  for i,n in enumerate(p):note(ch,n,t+.022*i,l-.022*i,v-2*i)
 def hit(t,v,kind='low'):
  tt=np.arange(round(SR*(2.2 if kind=='crash' else 1.1)))/SR
  if kind=='crash':
   x=sosfilt(butter(2,[2200,8500],btype='bandpass',fs=SR,output='sos'),rng.normal(size=len(tt)))*np.exp(-tt/.6)*.24
  else:
   f=(39+q%5*3) if kind=='low' else 87+q*2
   phase=2*np.pi*(f*tt+45*.04*(1-np.exp(-tt/.04)))
   x=(np.sin(phase)+.24*np.sin(phase*1.58))*np.exp(-tt/(.34 if kind=='low' else .17))*.62
   x+=sosfilt(butter(2,[110,2300],btype='bandpass',fs=SR,output='sos'),rng.normal(size=len(tt)))*np.exp(-tt/.065)*.17
  x*=np.minimum(tt/.005,1)
  idx=(np.arange(len(x))+round(t*SR))%N
  pan=0 if kind=='low' else rng.uniform(-.28,.28)
  drum[idx,0]+=x*v*np.sqrt((1-pan)/2);drum[idx,1]+=x*v*np.sqrt((1+pan)/2)
 def harmony(offset,qual):
  lo=root+offset; third=3 if qual=='m' else 4
  return lo,[lo+24,lo+24+third,lo+31]
 def mel(ch,pattern,lo,t,v,trans=0,stretch=1):
  for a,p,l in pattern:note(ch,lo+24+p+trans,t+a*beat*stretch,l*beat*stretch,v)
 if mode=='ambient':
  for t,offset,qual,l,style,v in A[q][1]:
   lo,tri=harmony(offset,qual)
   if style=='bass':
    note(2,lo+12,t,l*.72,v);note(1,lo+19,t+l*.48,l*.40,v-6)
   elif style=='cello':
    note(1,lo+19,t,l*.54,v);note(1,lo+24+(3 if qual=='m' else 4),t+l*.6,l*.35,v-5)
   elif style in ['harp','pizz','metal']:
    ch={'harp':6,'pizz':7,'metal':13}[style]
    # Instrument-specific phrases: ringing arpeggio, pizzicato question, or sparse iron taps.
    pats={'harp':[(0,0),(.16,2),(.39,1),(.70,2)],'pizz':[(0,0),(.13,1),(.45,0),(.78,2)],'metal':[(0,0),(.32,2),(.80,0)]}
    for i,(f,p) in enumerate(pats[style]):note(ch,tri[p]+(12 if style=='harp' else 0),t+f*l,min(1.9,l*.18),v-i*2)
   elif style=='glass':
    note(10,tri[2]+12,t,l*.13,v);note(10,tri[1]+12,t+l*.61,l*.17,v-8)
   elif style in ['choir','organ','strings']:
    ch={'choir':5,'organ':8,'strings':0}[style]
    chord(ch,[tri[0]-12,tri[1],tri[2]],t,l*.82,v)
   elif style=='stab':
    chord(0,tri,t,.48,v);chord(0,[p+12 for p in tri],t+min(l*.45,1.4),.25,v-9)
   elif style in ['horn','flute']:
    ch=3 if style=='horn' else 12
    for i,(a,p,ln) in enumerate(theme[:3]):note(ch,lo+24+p,t+a*l/(meter+1),min(l*.3,ln*l/(meter+1)),v-i*3)
 elif mode=='boss':
  bar=0
  for si,(seq,layers) in enumerate(forms):
   progression=seq.split()
   for j,word in enumerate(progression):
    lo,tri=harmony(int(word[:-1]),word[-1]);t=bar*meter*beat;L=meter*beat
    # Score dynamics follow the separate section designs; bridge falls back before the climax.
    strength=(.78 if si==0 else .94 if si==1 else .68 if si==2 else 1.0)
    strength*=1+max(0,q-4)*.018
    v=int(77*strength);phrase=theme if j%2==0 else answer
    if 's' in layers: chord(0,tri,t,L*.96,v-12)
    if 'c' in layers: chord(5,[tri[0]-12,tri[1],tri[2]],t,L*.96,v-13)
    if 'o' in layers: chord(8,[lo+12,tri[0],tri[2]],t,L*.97,v-17)
    if 'h' in layers:
     for k in range(meter):note(6,tri[(k+(j%3))%3]+12,t+k*beat,beat*.83,v-16)
    if 'p' in layers:
     for a in ([0,1.5,2.5] if meter==3 else [0,1.5,meter-1]):note(7,lo+12+(7 if a else 0),t+a*beat,beat*.45,v-9)
    if 'r' in layers:
     # Distinct meters, rhythmic cells and chosen accent patterns; not uniform eighth-note ostinato.
     rh={1:[0,.5,1,1.5,2.5,3,3.5],2:[0,.75,1.5,2.25],4:[0,.5,1.5,2,3,3.5,4.5],5:[0,.5,1,2,2.5,3.5],6:[0,1.5,3,4.5,5.25],7:[0,1,1.5,2,3,3.5],8:[0,1,2],9:[0,1,2,3.5,4],10:[0,.5,1,1.75,2.5],11:[0,.5,1.25,2,2.75,3.5],12:[0,.5,1,1.5,2,2.75,3,3.5]}[q]
     for k,a in enumerate(rh):
      dur=min(.66,(rh[k+1]-a)*.78 if k+1<len(rh) else (meter-a)*.78)*beat
      note(1,lo+12+[0,7,12,7][(k+j)%4],t+a*beat,dur,v+(3 if k==0 else -5))
      if si>=1 and q>=5:note(0,tri[(k+j)%3]+12,t+a*beat,dur*.88,v-8)
    note(2,lo,t,L*.90,v-5)
    if (si!=2 or j%2==0) and ('b' in layers or 's' in layers or 'c' in layers or q==2):
     mel(3,phrase,lo,t,v+8)
     if 'b' in layers and si!=0:
      mel(4,answer if j%2==0 else theme,lo,t,v-5,trans=-12 if q<8 else 0)
      if q>=9 and si>=3:mel(11,phrase,lo,t,v+1,trans=-12)
    if 'd' in layers:
     hits={1:[0,2.5],2:[0,2],4:[0,2,3.5],5:[0,1,2.5,3],6:[0,3],7:[0,1.5,2,3.5],8:[0,2],9:[0,2,4],10:[0,1,2],11:[0,1.5,2,3.25],12:[0,1.5,2,3.5]}[q]
     for k,a in enumerate(hits):hit(t+a*beat,(.50 if k==0 else .31)*strength,'low' if k==0 or k==2 else 'tom')
     if j==len(progression)-1:
      for a in [meter-1,meter-.67,meter-.34]:hit(t+a*beat,.35*strength,'tom')
    if 't' in layers and j%2==0:note(9,lo+12,t,beat*.75,v+8)
    if j==0 and 'd' in layers:hit(t,.35+q*.018,'crash')
    if q>=10 and si>=3 and j%2==0:chord(11,[tri[0],tri[2]],t,beat*1.5,v)
    bar+=1
 else:
  # Victory recalls the actual boss theme, then resolves in a quest-specific cadence.
  cadence={1:[(0,'m'),(-5,'M'),(0,'M')],2:[(0,'m'),(1,'M'),(0,'M')],4:[(0,'m'),(3,'M'),(0,'M')],5:[(0,'m'),(-5,'M'),(0,'M')],6:[(0,'m'),(-4,'M'),(-5,'M'),(0,'m')],7:[(0,'m'),(5,'m'),(-5,'M'),(0,'M')],8:[(0,'m'),(3,'M'),(-5,'M'),(0,'M')],9:[(0,'m'),(1,'M'),(-5,'M'),(0,'M')],10:[(0,'m'),(-2,'M'),(-5,'M'),(0,'M')],11:[(0,'m'),(1,'M'),(-5,'M'),(0,'M')],12:[(0,'m'),(-4,'M'),(-5,'M'),(0,'M')]}[q]
  for j,(o,qual) in enumerate(cadence):
   lo,tri=harmony(o,qual);t=j*meter*beat;L=meter*beat
   chord(0,tri,t,L*.95,64+q*.7);note(2,lo,t,L*.95,61+q)
   if q>=6:chord(5,tri,t,L*.95,55+q)
   if q>=8:chord(8,[lo+12,tri[0]],t,L*.9,50+q)
   if j==0:mel(3,theme,lo,t,76+q)
   elif j==len(cadence)-1:
    note(3,lo+24,t,L*.99,70+q)
    if q>=9:chord(11,tri,t,L*.85,68+q)
    hit(t,.24+q*.02,'crash')
   else:mel(4,answer,lo,t,68+q)
   if q>=5 and j==0:hit(t,.28+q*.02)
 # Render and mix with consistent ambient/battle headroom, varied orchestral density.
 s=settings();setnum(s,b'synth.sample-rate',SR);setnum(s,b'synth.gain',.57);setint(s,b'synth.polyphony',128);syn=new(s);sf=load(syn,os.fsencode(SF),0);assert sf>=0
 for ch,program in enumerate(PROG):
  select(syn,ch,sf,0,lead if ch==3 else counter if ch==4 else program)
  cc(syn,ch,10,PAN[ch]);cc(syn,ch,7,VOL[ch]);cc(syn,ch,91,60 if mode=='ambient' else 40+(q>=8)*12)
 ev.sort();buf=np.empty((N,2),np.float32)
 def cycle():
  cursor=0
  for t,flag,ch,n,v in ev:
   t=min(t,N)
   if t>cursor:
    ptr=buf.ctypes.data+cursor*8;render(syn,t-cursor,ptr,0,2,ptr,1,2);cursor=t
   if flag:on(syn,ch,n,v)
   else:off(syn,ch,n)
  if cursor<N:
   ptr=buf.ctypes.data+cursor*8;render(syn,N-cursor,ptr,0,2,ptr,1,2)
 cycle()
 if mode!='victory':cycle()
 delete(syn);delset(s)
 audio=sosfilt(butter(2,4600 if mode=='ambient' else 7900,fs=SR,output='sos'),buf,axis=0).astype(np.float32)+drum*(.38 if mode!='boss' else .53)
 for d,g in [(.09,.08),(.19,.045),(.31,.025)]:
  shift=round(d*SR)
  if mode=='victory':audio[shift:]+=audio[:-shift,::-1]*g
  else:audio+=np.roll(audio[:,::-1],shift,axis=0)*g
 audio=np.tanh(audio)
 if mode=='victory':
  fade=round(1.7*SR);audio[-fade:]*=np.linspace(1,0,fade)[:,None]
 else:
  n=round(SR*.015);delta=audio[-1]-audio[0];audio[-n:]-=np.linspace(0,1,n)[:,None]*delta
 level=(-29+min(q,12)*.22 if mode=='ambient' else -19+q*.38 if mode=='boss' else -21+q*.28)
 audio*=min(10**(level/20)/max(.0001,np.sqrt(np.mean(audio**2))),.94/max(.0001,np.max(np.abs(audio))))
 p=OUT/f'q{q:02d}-{name}-{mode}-v3.mp3';w=p.with_suffix('.wav');write(w,SR,(audio*32767).astype(np.int16))
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(w),'-codec:a','libmp3lame','-b:a','96k' if mode=='ambient' else '128k',str(p)],check=True);w.unlink()
 print(p.name,round(duration,2),'s',round(20*np.log10(np.sqrt(np.mean(audio**2))),1),'dB RMS',len(ev),'events',flush=True)
if __name__=='__main__':
 for q in (list(map(int,sys.argv[1:])) or S):
  for mode in (['boss','victory'] if q==1 else ['ambient','boss','victory']):make(q,mode)
