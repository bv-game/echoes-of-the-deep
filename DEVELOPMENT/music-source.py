# Original procedural, seamless loops. No sampled copyrighted material.
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
import subprocess
from pathlib import Path
sr=32000
out=Path(__file__).resolve().parent.parent/'integration-0.8.0.2r'/'music'
out.mkdir(parents=True,exist_ok=True)
def midi(n):return 440*2**((n-69)/12)
def save(name,a):
 a=np.array(a); a=np.tanh(a*1.1);a*=.79/max(.001,np.max(np.abs(a)))
 f=out/(name+'.wav');write(f,sr,(a*32767).astype(np.int16))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(f),'-codec:a','libmp3lame','-b:a','96k',str(out/(name+'.mp3'))],check=True);f.unlink()
def ambient(name,root,seed):
 rng=np.random.default_rng(seed); dur=48;N=int(dur*sr);t=np.arange(N)/sr
 # periodic frequency bins keep looping tones phase continuous
 a=np.zeros((N,2))
 for j,n in enumerate([root,root+7,root+12,root+13,root+19,root+24,root+31]):
  f=round(midi(n)*dur)/dur
  for c in range(2):
   v=sum(np.sin(2*np.pi*(f*k+round((c-.5)*(j+1))/dur)*t+rng.uniform(0,2*np.pi))/k**1.8 for k in range(1,4))
   env=.46+.24*np.sin(2*np.pi*(1+j%3)*t/dur+rng.uniform(0,6.28))+.18*np.cos(2*np.pi*(2+j%4)*t/dur)
   a[:,c]+=v*env*(.15 if j<3 else .035)
 # spectral wind made from circular filtered noise (no clicks)
 for c in range(2):
  freqs=np.fft.rfftfreq(N,1/sr); bins=rng.normal(size=len(freqs))+1j*rng.normal(size=len(freqs)); bins*=np.exp(-((freqs-410)/360)**2)/(1+(freqs/750)**2);wind=np.fft.irfft(bins,n=N);wind/=wind.std()
  a[:,c]+=.022*wind*(.6+.3*np.sin(2*np.pi*t/dur+c))
 # bell/chiming low percussion, wrap tail across loop boundary
 for j,at in enumerate([5,16,28,40]):
  tt=np.arange(sr*5)/sr; f=midi(root+24+[0,1,7,3][j]);v=(np.sin(2*np.pi*f*tt)+.36*np.sin(2*np.pi*f*2.19*tt))*np.exp(-tt/1.5)*np.minimum(tt/.06,1)*.047
  idx=(np.arange(len(tt))+int(at*sr))%N;a[idx,0]+=v;a[idx,1]+=.82*v
 save(name,a)
def boss(name,root,bpm,seed):
 rng=np.random.default_rng(seed);beat=60/bpm;bars=16;N=round(bars*4*beat*sr);a=np.zeros((N,2))
 def add(at,v,pan=0):
  ii=(np.arange(len(v))+round(at*sr))%N
  a[ii,0]+=v*np.sqrt((1-pan)/2);a[ii,1]+=v*np.sqrt((1+pan)/2)
 # syncopated heavy power-chord riff, distorted saw-like partials
 patterns=[[0,0,0,3,0,0,5,3],[0,0,0,6,0,3,0,1],[0,0,7,5,0,0,3,0],[0,0,0,1,0,3,0,0]]
 for bar in range(bars):
  pat=patterns[(bar//2+bar%2)%4]
  for step,n in enumerate(pat):
   at=(bar*4+step*.5)*beat; length=beat*(.48 if step in (3,7) else .39);tt=np.arange(round(length*sr))/sr
   env=np.minimum(tt/.009,1)*np.minimum((length-tt)/.025,1)*np.exp(-tt/(length*.95))
   f=midi(root+n)
   for pan,det in [(-.75,.997),(.75,1.003)]:
    v=np.zeros(len(tt))
    for ratio,g in [(1,1),(1.5,.69),(2,.40)]:
     v+=g*sum(np.sin(2*np.pi*f*det*ratio*k*tt)/k for k in range(1,9))
    v=np.tanh(v*2)*env*.16; v=sosfilt(butter(2,[105,3900],btype='bandpass',fs=sr,output='sos'),v);add(at,v,pan)
   bass=np.sin(2*np.pi*f*.5*tt)+.4*np.sin(2*np.pi*f*tt);add(at,bass*env*.13)
   # metallic cymbal/hi hat
   ht=np.arange(round(.12*sr))/sr;nv=sosfilt(butter(2,6500,btype='highpass',fs=sr,output='sos'),rng.normal(size=len(ht)));add(at,nv*np.exp(-ht/.027)*.055,.4)
  for j in [0,1.5,2,2.75,3.5]:
   tt=np.arange(round(.25*sr))/sr;v=np.sin(2*np.pi*(48*tt+48*.035*(1-np.exp(-tt/.035))))*np.exp(-tt/.045)*.30;add((bar*4+j)*beat,v)
  for j in [1,3]:
   tt=np.arange(round(.25*sr))/sr;noise=sosfilt(butter(2,[800,6000],btype='bandpass',fs=sr,output='sos'),rng.normal(size=len(tt)));add((bar*4+j)*beat,(noise*.15+np.sin(2*np.pi*182*tt)*.13)*np.exp(-tt/.055),-.15)
 # short circular echo adds depth without a seam
 a+=np.roll(a,round(.12*sr),axis=0)*.10
 save(name,a)
ambient('iron-warrens',34,13);ambient('restless-tombs',31,20)
boss('iron-clash',38,134,19);boss('bone-and-steel',36,148,37)
