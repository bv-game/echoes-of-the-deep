"""Original Malrik suite: D minor, fixed motifs, traditional harmonic phrases."""
import runpy, pathlib, subprocess, os
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
engine=runpy.run_path(str(pathlib.Path(__file__).with_name('orchestra-engine.py')))
globals().update({k:engine[k] for k in ['SR','SF','C','settings','setnum','setint','new','load','select','cc','on','off','render','delete','delset']})
OUT=pathlib.Path(__file__).resolve().parent.parent/'integration-0.8.0.2r/music'
OUT.mkdir(parents=True,exist_ok=True)
# Every chord in the suite comes from the same tonal language and motif.
# pitch classes voiced as Dm | Bb | F | A, and Dm | Gm | Bb | A
CHORDS={'Dm':(38,50,57,62,65,69),'Bb':(34,46,53,58,62,65),'F':(41,53,60,65,69,72),'A':(33,45,52,57,61,64),'Gm':(43,55,62,67,70,74),'D':(38,50,57,62,66,69)}
# two-bar motif: D A G F | E F E C#; varied rhythm, never random pitches
MELODY=[[(0,62,1.4),(1.5,69,.75),(2.5,67,.5),(3,65,.9)],[(0,64,1),(1,65,.75),(2,64,.75),(3,61,.85)]]
# 0 attack strings, 1 lush strings, 2 cello 3 bass 4 horn 5 brass 6 choir 7 harp 8 timpani 9 bell 10 organ 11 pizz
INSTR=[(48,44,100,55),(49,84,96,62),(42,51,104,45),(43,64,105,37),(60,42,106,45),(61,84,91,45),(52,65,89,68),(46,78,91,54),(47,48,105,39),(14,80,77,58),(19,60,84,59),(45,29,85,35)]
def make(mode):
 bpm={'ambient':66,'boss':100,'victory':100}[mode]; beat=60/bpm
 bars={'ambient':24,'boss':32,'victory':4}[mode]
 duration=bars*4*beat+(1.8 if mode=='victory' else 0)
 N=round(duration*SR);duration=N/SR;events=[];rng=np.random.default_rng(318)
 drum=np.zeros((N,2),np.float32)
 def note(ch,p,t,length,vel):
  t=t*beat;l=length*beat
  if t>=duration or t<0:return
  l=min(l,duration-t-.006)
  if l<.01:return
  events.append((round(t*SR),1,ch,int(p),int(np.clip(vel,1,127))))
  events.append((round((t+l)*SR),0,ch,int(p),0))
 def chord(ch,notes,t,l,v):
  for j,p in enumerate(notes):note(ch,p,t+.018*j,l-.018*j,v-j*2)
 def pulse(t,v,kind='low'):
  end=2.4 if kind=='cymbal' else 1.2
  tt=np.arange(round(end*SR))/SR
  if kind=='cymbal':
   x=sosfilt(butter(2,[1800,7500],btype='bandpass',fs=SR,output='sos'),rng.normal(size=len(tt)))
   x*=np.exp(-tt/.65)*(1-np.exp(-tt/.015))*.24
  else:
   f=44 if kind=='low' else 90
   phase=2*np.pi*(f*tt+40*.055*(1-np.exp(-tt/.055)))
   x=(np.sin(phase)+.29*np.sin(phase*1.56)+.13*np.sin(phase*2.31))*np.exp(-tt/(.35 if kind=='low' else .16))*.65
   noise=sosfilt(butter(2,[95,1900],btype='bandpass',fs=SR,output='sos'),rng.normal(size=len(tt)))
   x+=noise*np.exp(-tt/.085)*.14;x*=np.minimum(tt/.004,1)
  pan=0 if kind=='low' else rng.uniform(-.3,.3)
  start=round(t*beat*SR);idx=(np.arange(len(x))+start)%N;drum[idx,0]+=x*v*np.sqrt((1-pan)/2);drum[idx,1]+=x*v*np.sqrt((1+pan)/2)
 if mode=='ambient':
  # Six 4-bar phrases; alternating two/four note harp motifs followed by genuine silence.
  sequence=['Dm','Bb','Gm','A','Dm','A']
  for phrase,name in enumerate(sequence):
   at=phrase*16;lo,bass,fifth,tonic,third,high=CHORDS[name]
   # 3-beat quiet notes with air between phrases, not a continuous drone
   note(2,bass,at+.12,3.1,44)
   chord(1,[tonic,third],at+.25,3.4,37)
   # clear three-note recurring pattern: root, fifth, minor/major third
   for offset,p in [(0,tonic+12),(2,fifth+12),(4,third+12),(7,fifth+12)]:
    note(7,p,at+offset+.2,1.25,47 if offset==0 else 38)
   note(9,tonic+12,at+11.5,.6,28)
   # short, tense bowed string stabs; only every other phrase
   if phrase in [1,3,5]:
    chord(0,[tonic,third,high],at+13.1,.32,57)
    chord(0,[tonic,third,high],at+13.8,.22,43)
 elif mode=='boss':
  prog=['Dm','Dm','Bb','Bb','F','F','A','A',
        'Dm','Dm','Gm','Gm','Bb','Bb','A','A',
        'Dm','Dm','Bb','Bb','F','F','A','A',
        'Gm','Gm','Bb','Bb','Dm','Bb','A','A']
  # Motif tied to each chord: same primary contour (root,fifth,fourth,third), repeated
  # in the opening/answer, octave expansion and final cadence. Avoid chromatic randomization.
  for bar,name in enumerate(prog):
   at=bar*4;phase=bar//8;lo,bass,fifth,tonic,third,high=CHORDS[name]
   dyn=[.78,.92,1.11,1.0][phase]
   # rhythmic low cello figure: constant pulse and clear harmonic bass
   for j,p in enumerate([bass,fifth,bass,tonic,bass,fifth,bass,tonic]):
    note(2,p,at+j*.5,.40,int((77+6*(j%4==0))*dyn))
   for j,p in enumerate([bass,tonic,fifth,tonic,bass,tonic,fifth,third]):
    if phase>0 or bar%2==0:note(0,p+12,at+j*.5,.41,int((63+5*(j in [0,4]))*dyn))
   note(3,lo,at,3.8,78*dyn)
   chord(1,[tonic,third,high],at+.05,3.85,63*dyn)
   # Repeated and answered 2-bar horn melody built from current chord tones.
   if bar%2==0:
    for t,p,l in [(0,tonic,1.45),(1.5,high,.85),(2.5,high-2,.40),(3,third,.85)]:
     note(4,p,at+t,l,90*dyn)
     if phase>=1:note(5,p-12,at+t,l*.92,70*dyn)
   else:
    # answer sustains through the beat and resolves to the next bar
    for t,p,l in [(0,third,1),(1,tonic,1.4),(2.5,fifth,.45),(3,tonic,.9)]:
     note(4,p,at+t,l,85*dyn)
     if phase>=1:note(5,p-12,at+t,l*.9,66*dyn)
   # second section and climax carry a wider wordless choral harmony and upper strings
   if phase>=1:
    chord(6,[tonic,third,high],at+.12,3.74,57*dyn)
    if phase>=2:
     note(1,high+12,at+.15,3.62,66*dyn)
     if bar%4 in [0,2]:note(4,tonic+12,at+.05,1.4,78*dyn)
   # orchestral impact rhythm repeats each measure; fill every fourth bar
   pulse(at,.50*dyn)
   pulse(at+2,.40*dyn)
   if phase>=1:
    pulse(at+1.5,.22*dyn,'tom');pulse(at+3.5,.24*dyn,'tom')
   if bar%4==3:
    for t in [3,3.25,3.5,3.75]:pulse(at+t,.21*dyn,'tom')
   if bar in [0,8,16,24,30]:
    note(8,lo+12,at,.95,90*dyn);pulse(at,.47*dyn,'cymbal')
 elif mode=='victory':
  # Quoted from the main battle's root/fifth/fourth/third phrase; resolves to a D major
  # Picardy-third cadence. A short ending, not another loop.
  for bar,name in enumerate(['Dm','Bb','A','D']):
   at=bar*4;lo,bass,fifth,tonic,third,high=CHORDS[name]
   chord(1,[tonic,third,high,tonic+12],at,3.77,67-3*bar)
   note(3,lo,at,3.65,68-4*bar);note(2,bass,at,3.7,74-3*bar)
   chord(6,[tonic,third,high],at+.1,3.7,57-4*bar)
   if bar==0:
    for t,p,l in [(0,62,1.4),(1.5,69,.8),(2.5,67,.4),(3,65,.9)]:note(4,p,at+t,l,84)
   else:
    note(4,high,at,.95,77-3*bar);note(4,third,at+1,1,72-3*bar);note(4,tonic,at+2,1.65,72-4*bar)
   if bar in [0,3]:pulse(at,.26);pulse(at,.20,'cymbal')
 s=settings();setnum(s,b'synth.sample-rate',SR);setnum(s,b'synth.gain',.60);setint(s,b'synth.polyphony',128);syn=new(s);sf=load(syn,os.fsencode(SF),0);assert sf>=0
 for ch,(program,pan,vol,room) in enumerate(INSTR):
  select(syn,ch,sf,0,program)
  cc(syn,ch,10,pan);cc(syn,ch,7,vol);cc(syn,ch,91,room);cc(syn,ch,93,15 if ch in [0,1,6] else 0)
 events.sort()
 buf=np.empty((N,2),np.float32)
 def cycle():
  cursor=0
  for t,flag,ch,n,v in events:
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
 buf=sosfilt(butter(2,6600 if mode!='ambient' else 4000,fs=SR,output='sos'),buf,axis=0).astype(np.float32)
 audio=buf+drum*(.52 if mode=='boss' else .35)
 for delay,g in [(.093,.09),(.181,.05),(.293,.04)]:
  shift=round(delay*SR)
  if mode=='victory':audio[shift:]+=audio[:-shift,::-1]*g
  else:audio+=np.roll(audio[:,::-1],shift,axis=0)*g
 audio=np.tanh(audio*(1.35 if mode=='boss' else 1))
 if mode=='victory':
  fade=round(1.35*SR);audio[-fade:]*=np.linspace(1,0,fade)[:,None]
 else:
  n=round(SR*.012);delta=audio[-1]-audio[0];audio[-n:]-=np.linspace(0,1,n)[:,None]*delta
 # Dynamic but audible, with room left for effects and voice.
 level={'ambient':-27,'boss':-16,'victory':-19}[mode]
 audio*=min(10**(level/20)/max(.0001,np.sqrt(np.mean(audio**2))),.91/max(.0001,np.max(np.abs(audio))))
 path=OUT/f'q03-malrik-{mode}-v2.mp3'
 wav=path.with_suffix('.wav');write(wav,SR,(audio*32767).astype(np.int16))
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(wav),'-codec:a','libmp3lame','-b:a','112k' if mode!='ambient' else '96k',str(path)],check=True);wav.unlink()
 print(path.name,round(duration,2),'sec, RMS',round(20*np.log10(np.sqrt(np.mean(audio**2))),1),flush=True)
for mode in ['boss','ambient','victory']:make(mode)
