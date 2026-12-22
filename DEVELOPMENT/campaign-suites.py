"""Original Echoes campaign suites: distinct motifs, tempi and chord progressions."""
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
# Quest, theme, root (low tonic), boss bpm, ambient bpm, 8-bar progression,
# 4-note motif (indexes into chord voicing: root, third, fifth, approach tone),
# rhythmic profile, foreground melodic instrument, additional color.
SUITES=[
(1,'murgath',38,106,65,['i','i','VI','VI','iv','iv','V','V'],[0,2,1,0],0,60,14),
(2,'grond',36,94,60,['i','i','iv','iv','III','III','V','V'],[2,0,1,2],1,60,47),
(4,'arcane-sentinel',41,112,72,['i','III','VI','VI','iv','i','V','V'],[0,1,2,1],2,60,9),
(5,'damned-forgemaster',33,118,64,['i','i','bII','bII','VI','iv','V','V'],[0,0,2,1],3,61,15),
(6,'blackwater-wraith',37,88,58,['i','VI','iv','iv','i','bII','V','V'],[1,2,0,1],1,60,11),
(7,'throgar',34,115,68,['i','i','III','iv','VI','VI','V','V'],[2,2,1,0],3,61,46),
(8,'saint-of-ashes',40,92,60,['i','VI','III','III','iv','VI','V','V'],[1,0,2,1],2,60,14),
(9,'firstborn-of-stone',31,86,57,['i','iv','VI','VI','bII','iv','V','V'],[0,2,2,0],0,61,47),
(10,'lord-valdran',38,102,66,['i','III','iv','VI','i','VI','V','V'],[2,1,0,2],2,60,6),
(11,'mordrath',36,110,63,['i','bII','i','iv','VI','bII','V','V'],[0,1,0,2],1,60,9),
(12,'aldric',35,100,59,['i','VI','III','iv','VI','iv','V','V'],[0,2,1,2],0,60,14)]
# 0 attack strings, 1 lush strings, 2 cello 3 bass 4 horn 5 brass 6 choir 7 harp 8 timpani 9 accent 10 organ 11 pizz
INSTR=[(48,44,100,55),(49,84,96,62),(42,51,104,45),(43,64,105,37),(60,42,106,45),(61,84,91,45),(52,65,89,68),(46,78,91,54),(47,48,105,39),(14,80,77,58),(19,60,84,59),(45,29,85,35)]
VOICINGS={'i':(0,3),'VI':(-4,4),'III':(3,4),'iv':(5,3),'V':(-5,4),'bII':(1,4),'I':(0,4)}
def voicing(root,ch):
 offset,third=VOICINGS[ch]; lo=root+offset
 return (lo,lo+12,lo+19,lo+24,lo+24+third,lo+31)
RHYTHMS=[
 [(0,1.4),(1.5,.8),(2.5,.4),(3,.9)],
 [(0,.75),(1,1.2),(2.5,.75),(3.5,.4)],
 [(0,1.6),(1.75,.6),(2.5,.6),(3.25,.6)],
 [(0,.55),(.75,.65),(1.5,1.25),(3,.85)]
]
def make(mode,params):
 q,name,root,bossbpm,ambbpm,progress,motif,profile,lead,accent=params

 bpm={'ambient':ambbpm,'boss':bossbpm,'victory':bossbpm}[mode]; beat=60/bpm
 bars={'ambient':24,'boss':32,'victory':4}[mode]
 duration=bars*4*beat+(1.8 if mode=='victory' else 0)
 N=round(duration*SR);duration=N/SR;events=[];rng=np.random.default_rng(318+q*271)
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
   f=38+q%6*2 if kind=='low' else 86+q*2
   phase=2*np.pi*(f*tt+40*.055*(1-np.exp(-tt/.055)))
   x=(np.sin(phase)+.29*np.sin(phase*1.56)+.13*np.sin(phase*2.31))*np.exp(-tt/(.35 if kind=='low' else .16))*.65
   noise=sosfilt(butter(2,[95,1900],btype='bandpass',fs=SR,output='sos'),rng.normal(size=len(tt)))
   x+=noise*np.exp(-tt/.085)*.14;x*=np.minimum(tt/.004,1)
  pan=0 if kind=='low' else rng.uniform(-.3,.3)
  start=round(t*beat*SR);idx=(np.arange(len(x))+start)%N;drum[idx,0]+=x*v*np.sqrt((1-pan)/2);drum[idx,1]+=x*v*np.sqrt((1+pan)/2)
 if mode=='ambient':
  sequence=[progress[0],progress[2],progress[4],progress[5],progress[0],progress[-1]]
  for phrase,ch in enumerate(sequence):
   at=phrase*16;lo,bass,fifth,tonic,third,high=voicing(root,ch)
   note(2,bass,at+.12,3.1,42)
   chord(1,[tonic,third],at+.25,3.4,37)
   options=[tonic+12,third+12,high+12]
   offsets=[[0,2,4,7],[0,1.5,5,8],[0,3,4.5,8],[0,2.5,5,6.5]][profile]
   for j,(offset,n) in enumerate(zip(offsets,motif)):
    note(7,options[n],at+offset+.2,1.25,45 if j==0 else 37)
   note(9,tonic+12,at+11.5,.6,28)
   if phrase in [1,3,5]:
    chord(0,[tonic,third,high],at+13.1,.32,56)
    chord(0,[tonic,third,high],at+13.8,.22,43)
   if q in [4,8,10,11,12] and phrase%2==0:note(6,third,at+6,2.4,33)
 elif mode=='boss':
  second=[progress[0],'iv','VI','VI',progress[4],'iv','V','V']
  prog=progress+second+progress+['iv','iv','VI','VI','i','VI','V','V']
  for bar,ch in enumerate(prog):
   at=bar*4;phase=bar//8;lo,bass,fifth,tonic,third,high=voicing(root,ch)
   dyn=[.78,.92,1.11,1.0][phase]
   bass_patterns=[[bass,fifth,bass,tonic,bass,fifth,bass,tonic],[bass,bass,tonic,fifth,bass,fifth,tonic,fifth],[bass,tonic,fifth,tonic,bass,third,fifth,tonic],[bass,bass,fifth,bass,tonic,bass,fifth,tonic]]
   for j,p in enumerate(bass_patterns[profile]):
    note(2,p,at+j*.5,.40,int((77+6*(j%4==0))*dyn))
   for j,p in enumerate(bass_patterns[(profile+1)%4]):
    if phase>0 or bar%2==0:note(0,p+12,at+j*.5,.41,int((63+5*(j in [0,4]))*dyn))
   note(3,lo,at,3.8,78*dyn)
   chord(1,[tonic,third,high],at+.05,3.85,63*dyn)
   options=[tonic,third,high]
   phrase=motif if bar%2==0 else [motif[2],motif[1],motif[0],0]
   rhythm=RHYTHMS[profile if bar%2==0 else (profile+1)%4]
   for (t,l),m in zip(rhythm,phrase):
    n=options[m];note(4,n,at+t,l,88*dyn)
    if phase>=1:note(5,n-12,at+t,l*.9,67*dyn)
   if phase>=1:
    chord(6,[tonic,third,high],at+.12,3.74,57*dyn)
    if phase>=2:
     note(1,high+12,at+.15,3.62,66*dyn)
     if bar%4 in [0,2]:note(4,tonic+12,at+.05,1.4,78*dyn)
   if q in [4,8,10,11,12] and phase>=2:note(10,bass,at,3.8,42*dyn)
   pulse(at,.50*dyn)
   pulse(at+([2,2.5,2,1.5][profile]),.40*dyn)
   if phase>=1:
    pulse(at+1.5,.22*dyn,'tom');pulse(at+3.5,.24*dyn,'tom')
   if bar%4==3:
    for t in [3,3.25,3.5,3.75]:pulse(at+t,.21*dyn,'tom')
   if bar in [0,8,16,24,30]:
    note(8,lo+12,at,.95,90*dyn);pulse(at,.47*dyn,'cymbal')
 elif mode=='victory':
  for bar,ch in enumerate(['i','VI','V','I']):
   at=bar*4;lo,bass,fifth,tonic,third,high=voicing(root,ch)
   chord(1,[tonic,third,high,tonic+12],at,3.77,67-3*bar)
   note(3,lo,at,3.65,68-4*bar);note(2,bass,at,3.7,74-3*bar)
   chord(6,[tonic,third,high],at+.1,3.7,57-4*bar)
   options=[tonic,third,high]
   if bar==0:
    for (t,l),m in zip(RHYTHMS[profile],motif):note(4,options[m],at+t,l,84)
   else:
    note(4,high,at,.95,77-3*bar);note(4,third,at+1,1,72-3*bar);note(4,tonic,at+2,1.65,72-4*bar)
   if bar in [0,3]:pulse(at,.26);pulse(at,.20,'cymbal')
 s=settings();setnum(s,b'synth.sample-rate',SR);setnum(s,b'synth.gain',.60);setint(s,b'synth.polyphony',128);syn=new(s);sf=load(syn,os.fsencode(SF),0);assert sf>=0
 for ch,(program,pan,vol,room) in enumerate(INSTR):
  select(syn,ch,sf,0,lead if ch==4 else accent if ch==9 else program)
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
 path=OUT/f'q{q:02d}-{name}-{mode}-v2.mp3'
 wav=path.with_suffix('.wav');write(wav,SR,(audio*32767).astype(np.int16))
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(wav),'-codec:a','libmp3lame','-b:a','112k' if mode!='ambient' else '96k',str(path)],check=True);wav.unlink()
 print(path.name,round(duration,2),'sec, RMS',round(20*np.log10(np.sqrt(np.mean(audio**2))),1),flush=True)
if __name__=='__main__':
 import sys
 chosen=set(map(int,sys.argv[1:])) if len(sys.argv)>1 else {p[0] for p in SUITES}
 for p in SUITES:
  if p[0] in chosen:
   for mode in (['boss','victory'] if p[0]==1 else ['boss','ambient','victory']):make(mode,p)
