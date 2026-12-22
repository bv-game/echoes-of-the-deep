"""Original Echoes score. Python, NumPy, SciPy, libfluidsynth 2.x, TimGM6mb.sf2, ffmpeg.
No pre-existing songs. Program changes use a local sampled instrument bank.
"""
import ctypes as C, os, sys, math, json, subprocess, pathlib
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
SR=32000
ROOT=pathlib.Path(__file__).resolve().parent.parent
OUT=ROOT/'integration-0.8.0.2r'/'music'
OUT.mkdir(parents=True,exist_ok=True)
SF=os.environ.get('ECHOES_SOUNDFONT','/usr/share/sounds/sf2/TimGM6mb.sf2')
lib=C.CDLL('libfluidsynth.so.3')
def fn(name,args,result=C.c_int):
 f=getattr(lib,name);f.argtypes=args;f.restype=result;return f
P=C.c_void_p;I=C.c_int;D=C.c_double;S=C.c_char_p
settings=fn('new_fluid_settings',[],P);setnum=fn('fluid_settings_setnum',[P,S,D]);setint=fn('fluid_settings_setint',[P,S,I])
new=fn('new_fluid_synth',[P],P);load=fn('fluid_synth_sfload',[P,S,I]);select=fn('fluid_synth_program_select',[P,I,I,I,I])
cc=fn('fluid_synth_cc',[P,I,I,I]);on=fn('fluid_synth_noteon',[P,I,I,I]);off=fn('fluid_synth_noteoff',[P,I,I])
render=fn('fluid_synth_write_float',[P,I,P,I,I,P,I,I])
delete=fn('delete_fluid_synth',[P],None);delset=fn('delete_fluid_settings',[P],None)
# q, slug, boss, root, BPM, metre, harmonic progression, motif intervals, exploration bells
QUESTS=[
(1,'dreadfall-keep','murgath',38,98,4,[0,-3,-5,-2],[0,3,7,6,3,1],14),
(2,'iron-warrens','grond',35,108,4,[0,1,-3,-5],[0,1,5,3,1,0],47),
(3,'tombs-of-the-unresting','malrik',36,92,3,[0,-4,-2,-5],[0,7,6,3,1,0],10),
(4,'vault-of-forbidden-knowledge','arcane-sentinel',38,104,4,[0,2,3,-2],[0,2,6,7,9,6],9),
(5,'emberheart-foundry','damned-forgemaster',33,114,4,[0,-2,3,-5],[0,0,5,6,3,1],15),
(6,'blackwater-cisterns','blackwater-wraith',37,86,3,[0,1,-2,-4],[0,3,2,7,6,1],11),
(7,'skullreach','throgar',34,112,4,[0,-5,-3,1],[0,7,5,3,5,1],46),
(8,'sanctuary-of-the-first-light','saint-of-ashes',40,94,3,[0,-3,2,-5],[0,3,10,7,8,3],14),
(9,'shattered-depths','firstborn-of-stone',31,82,4,[0,3,1,-2],[0,5,6,3,1,0],47),
(10,'court-of-fallen-kings','lord-valdran',38,100,3,[0,-2,-4,1],[0,7,10,8,5,3],6),
(11,'obsidian-gate','mordrath',36,110,4,[0,1,6,-3],[0,1,6,5,3,1],9),
(12,'heart-of-oblivion','aldric',35,104,4,[0,-3,-5,1],[0,3,7,12,10,6],14)]
# Separate channels for orchestral colors and stereo placement.
# program, pan, volume, room send (zero-indexed GM programs)
INST=[(48,39,100,42),(49,87,105,48),(42,52,102,36),(43,61,105,30),
      (60,49,109,44),(61,80,96,41),(52,68,100,60),(45,36,84,30),
      (47,58,98,38),(14,82,83,55),(19,64,79,57),(46,30,82,42)]
def score(params,boss):
 q,slug,bname,root,bpm,meter,progress,motif,bell=params
 rng=np.random.default_rng(1701+q*101+boss)
 if boss:
  beat=60/bpm; bars=24; duration=bars*meter*beat
 else:
  beat=2.2+(q%4)*.13;bars=12;meter=4;duration=bars*meter*beat
 # audio lengths target 42–75s boss and about 110s ambience
 N=round(duration*SR);duration=N/SR
 ev=[];drums=np.zeros((N,2),np.float32)
 def note(ch,n,t,l,v):
  n=int(n);t=t%duration;l=min(l,duration-t-.003);v=int(np.clip(v,1,127))
  if l<=.005 or not 0<=n<128:return
  ev.append((round(t*SR),1,ch,n,v));ev.append((round((t+l)*SR),0,ch,n,0))
 def chord(ch,notes,t,l,v):
  for i,n in enumerate(notes):note(ch,n,t+i*.035,l-i*.035,v-i*2)
 def add(at,v,pan=0):
  ix=(np.arange(len(v))+round(at*SR))%N
  drums[ix,0]+=v*np.sqrt((1-pan)/2);drums[ix,1]+=v*np.sqrt((1+pan)/2)
 def hit(at,vel,kind='low'):
  if kind=='low':
   t=np.arange(int(SR*1.8))/SR
   f=44+(q%5)*3
   phase=2*np.pi*(f*t+45*.055*(1-np.exp(-t/.055)))
   body=np.sin(phase)+.37*np.sin(phase*1.58)+.2*np.sin(phase*2.23)
   noise=sosfilt(butter(2,[80,1800],btype='bandpass',fs=SR,output='sos'),rng.normal(size=len(t)))
   env=(1-np.exp(-t/.006))*np.exp(-t/.33)
   add(at,vel*(body*.55*env+noise*.2*np.exp(-t/.075)),rng.uniform(-.16,.16))
  elif kind=='tom':
   t=np.arange(int(SR*.8))/SR;f=95+q*2+rng.uniform(0,35)
   phase=2*np.pi*(f*t+36*.05*(1-np.exp(-t/.05)))
   noise=sosfilt(butter(2,[180,3500],btype='bandpass',fs=SR,output='sos'),rng.normal(size=len(t)))
   add(at,vel*(np.sin(phase)*.43+noise*.16)*np.exp(-t/.15)*np.minimum(t/.004,1),rng.uniform(-.5,.5))
  else:
   t=np.arange(int(SR*3.0))/SR
   noise=sosfilt(butter(2,[2000,9200],btype='bandpass',fs=SR,output='sos'),rng.normal(size=len(t)))
   add(at,vel*noise*(1-np.exp(-t/.015))*np.exp(-t/.67)*.32,.55)
 if boss:
  # Three distinct phrases: ominous gathering, main conflict, escalating finale.
  for bar in range(bars):
   p=bar//6; at=bar*meter*beat; R=root+progress[(bar//2)%4]; A=root+progress[((bar+2)//2)%4]; span=meter*beat
   energy=[.75,1,.90,1.18][p]
   third=3 if (bar+q)%5!=3 else 2
   # voiced sustained orchestra, not electric/chiptune leads
   chord(1,[R+12,R+19,R+24+third],at,span*.97,51*energy)
   note(3,R-12,at,span*.94,71*energy)
   note(2,R,at,span*.96,78*energy)
   # use deliberate offbeat ostinati, each quest distinct
   steps=([0,.75,1.5,2.5,3.25] if meter==4 else [0,.75,1.5,2.25])
   if (bar+q)%3==0:steps=([0,.5,1,2,3] if meter==4 else [0,.5,1,2])
   if p==0 and bar%2==0:steps=steps[::2]
   for i,j in enumerate(steps):
    n=R+([0,7,12,7,3,0][(i+q+bar)%6])
    note(0,n+12,at+j*beat,beat*(.48 if i%2 else .70),int((71+10*(i==0))*energy))
    if i%2==0:note(7,n,at+j*beat,beat*.38,70*energy)
   # broad horn phrases with distinctive minor / modal motif, alternate with choir
   if bar%2==0:
    for j,k in enumerate([0,2,4]):
     t=at+(j*meter*2/3)*beat
     n=root+12+motif[(k+p)%len(motif)]
     note(4,n,t,beat*(meter*.62),int((76+4*p)*energy))
     if p>=1:note(5,n-12,t,beat*(meter*.54),61*energy)
   if (p>0 and bar%2==1) or q in [3,8,11,12]:
    chord(6,[R+19,R+24+third,R+31],at+.07,span*.91,49*energy)
   # cinematic war drums; no drum-machine hi-hats or snare loops
   hit(at,.48*energy)
   hit(at+(meter-1.5)*beat,.32*energy)
   if p>=1:
    hit(at+(meter-.5)*beat,.28*energy,'tom')
    if bar%2:hit(at+(meter-1)*beat,.27*energy,'tom')
   if bar in [0,6,12,18,22]:
    note(8,R+12,at,beat*.9,83*energy);hit(at,.36*energy,'crash')
  # Last cadence returns to the tonic smoothly, making looping intentional.
  chord(4,[root+12,root+19],duration-beat*1.8,beat*1.5,68)
 else:
  # No constant ostinato; wide, slow, quiet harmonic beds, sparse distant instrument events.
  for bar in range(bars):
   at=bar*meter*beat;span=meter*beat
   R=root+progress[(bar//3)%4]
   third=3 if q not in [4,8] else (2 if q==4 else 3)
   # varying voicing and color, leaving air for game dialogue and footsteps
   note(3,R-12,at,span*.99,39+(q%3)*3)
   chord(1,[R+12,R+19,R+24+third],at+.12,span*.94,39+(bar%3)*3)
   if (bar+q)%3==1:note(2,R+12,at+beat*.8,span*.60,45)
   if q in [3,6,8,10,11,12] and bar%2==0:
    chord(6,[R+19,R+24+third],at+beat*.4,span*.80,34)
   if q in [4,8,10,12] and bar%3==0:
    chord(10,[R+12,R+19,R+24],at+beat*.1,span*.75,27)
   if bar%3==q%3:
    n=root+31+motif[(bar+q)%len(motif)]
    note(9,n,at+beat*.5,beat*1.1,35+(q%4))
    if q in [4,6,8,10]:note(11,n-12,at+beat*2,beat*.6,34)
   if q in [2,5,7,9,11] and bar in [2,7,10]:
    hit(at+beat*.9,.04*(1+q%3),'low')
 # Make each loop in stereo; play previous cycle to preserve room tails.
 s=settings();setnum(s,b'synth.sample-rate',SR);setnum(s,b'synth.gain',.60);setint(s,b'synth.polyphony',128)
 syn=new(s);sf=load(syn,os.fsencode(SF),0);assert sf>=0
 for ch,(program,pan,vol,room) in enumerate(INST):
  select(syn,ch,sf,0,bell if ch==9 else program)
  cc(syn,ch,10,pan);cc(syn,ch,7,vol);cc(syn,ch,91,room);cc(syn,ch,93,20 if ch in [0,1,6] else 0)
 ev.sort()
 buf=np.empty((N,2),np.float32)
 def cycle(out):
  cursor=0
  for t,flag,ch,n,v in ev:
   t=min(t,N)
   if t>cursor:
    # contiguous interleaved samples
    addr=out.ctypes.data+cursor*8
    render(syn,t-cursor,addr,0,2,addr,1,2);cursor=t
   if flag:on(syn,ch,n,v)
   else:off(syn,ch,n)
  if cursor<N:
   addr=out.ctypes.data+cursor*8;render(syn,N-cursor,addr,0,2,addr,1,2)
 cycle(buf);cycle(buf)
 delete(syn);delset(s)
 # low-pass high-frequency GM harshness, room and drum reflections; circular
 buf=sosfilt(butter(2,7000 if boss else 3200,fs=SR,output='sos'),buf,axis=0).astype(np.float32)
 if boss:
  bus=buf+drums*.52
  bus+=np.roll(drums,round(.15*SR),axis=0)*.1
  bus+=np.roll(drums[:,::-1],round(.29*SR),axis=0)*.065
 else:
  # very quiet diffuse wind, different spectral color for every dungeon.
  for c in range(2):
   bins=rng.normal(size=N//2+1)+1j*rng.normal(size=N//2+1)
   freq=np.fft.rfftfreq(N,1/SR)
   center=110+q*33
   bins*=np.exp(-((freq-center)/(160+q*10))**2)/(1+(freq/800)**2)
   wind=np.fft.irfft(bins,n=N);wind/=max(.001,wind.std())
   t=np.arange(N)/SR
   buf[:,c]+=(.0028+.0011*np.sin(2*np.pi*(q%3+1)*t/duration+c))*wind
  bus=buf+drums*.25
 # subtle stereo reflections add depth. Saturation softens peaks, avoid crushed music.
 bus+=np.roll(bus[:,::-1],round(.082*SR),axis=0)*.095
 bus+=np.roll(bus,round(.211*SR),axis=0)*.05
 bus=np.tanh(bus*(1.4 if boss else 1.0))
 rms=np.sqrt(np.mean(bus**2));target=10**((-18 if boss else -30)/20)
 bus*=min(target/max(.0001,rms),.87/max(.0001,np.max(np.abs(bus))))
 # smooth actual sample seam over last 10ms; no silence on repeat.
 n=int(SR*.01);delta=bus[-1]-bus[0];bus[-n:]-=np.linspace(0,1,n)[:,None]*delta
 filename=f'q{q:02d}-'+(bname+'-boss' if boss else slug+'-ambient')
 wave=OUT/(filename+'.wav');mp3=OUT/(filename+'.mp3')
 write(wave,SR,(bus*32767).astype(np.int16))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(wave),'-codec:a','libmp3lame','-b:a','112k' if boss else '80k',str(mp3)],check=True)
 wave.unlink()
 print(filename,round(duration,2),'s RMS',round(20*np.log10(max(.0001,np.sqrt(np.mean(bus**2)))),1),flush=True)
 return filename+'.mp3'
if __name__=='__main__':
 chosen=set(map(int,sys.argv[1:])) if len(sys.argv)>1 else set(range(1,13))
 for p in QUESTS:
  if p[0] not in chosen:continue
  if p[0]>1:score(p,False)
  score(p,True)
