# Original synthesized score + SFX (no third-party audio). 48 kHz stereo.
import numpy as np, json, wave
SR=48000; TOT=752.0; N=int(SR*TOT)
A=json.load(open('src/data/align.json'))
U=lambda i:A[i]['start']; UE=lambda i:A[i]['end']
t=np.arange(N)/SR
rng=np.random.default_rng(11)
def env(points):
    xs=[p[0] for p in points]; ys=[p[1] for p in points]
    return np.interp(t,xs,ys)
def note(f): return 440*2**((f-69)/12)
# section boundaries
secs=[(0,'hook'),(U(21),'s1'),(U(40),'s2'),(U(55),'s3'),(U(71),'s4'),(U(88),'s5'),(U(106),'s6'),(U(125),'s7'),(U(135),'s8'),(U(154),'s9'),(TOT,'end')]
# chord per section (midi), moods: tension→discovery→analytical→expansion→risk→close
chords={'hook':[38,45,50,53],'s1':[41,48,53,57],'s2':[43,50,55,58],'s3':[40,47,52,55],'s4':[38,45,50,53],
        's5':[36,43,48,52],'s6':[41,48,53,57,60],'s7':[43,50,55,59],'s8':[37,44,49,52],'s9':[41,48,53,57,60]}
L=np.zeros(N,np.float32); R=np.zeros(N,np.float32)
def add(sig,a,b,pan=0.0):
    i0,i1=int(a*SR),int(a*SR)+len(sig)
    i1=min(i1,N); sig=sig[:i1-i0]
    L[i0:i1]+=sig*np.sqrt(0.5*(1-pan)); R[i0:i1]+=sig*np.sqrt(0.5*(1+pan))
# pads with crossfades
for k in range(len(secs)-1):
    a,name=secs[k]; b=secs[k+1][0]
    a0=max(0,a-2.0); b0=min(TOT,b+2.0)
    n=int((b0-a0)*SR); tt=np.arange(n)/SR
    sig=np.zeros(n)
    for j,m in enumerate(chords[name]):
        f=note(m)
        for det in (-0.12,0.12):
            ff=f*2**(det/12)
            # warm additive tone, few harmonics
            ph=2*np.pi*ff*tt+rng.uniform(0,6)
            tone=np.sin(ph)+0.35*np.sin(2*ph)+0.12*np.sin(3*ph)
            lfo=0.6+0.4*np.sin(2*np.pi*(0.05+0.013*j)*tt+j)
            sig+=tone*lfo*(0.9 if j==0 else 0.5)
    fade=np.minimum(1,np.minimum(tt/2.0,(tt[-1]-tt)/2.0))
    sig*=fade/ (len(chords[name])*2)
    add(sig.astype(np.float32),a0,0,pan=0)
# sub drone
L+= (0.08*np.sin(2*np.pi*36.7*t)).astype(np.float32); R+=(0.08*np.sin(2*np.pi*36.7*t)).astype(np.float32)
# investigative pulse (soft low thump ~ 66 bpm) in hook, s4, s8
def thump():
    n=int(0.35*SR); tt=np.arange(n)/SR
    return (np.sin(2*np.pi*(55*np.exp(-tt*6)+40)*tt)*np.exp(-tt*12)).astype(np.float32)
th=thump()
for (a,b) in [(0.0,U(7)),(U(71),U(82)),(U(136),U(147))]:
    x=a+0.5
    while x<b:
        add(th*0.55,x,0); x+=60/66
# expansion shimmer (s5-s7, s9 close): sparse sine plucks
def pluck(f,d=1.6):
    n=int(d*SR); tt=np.arange(n)/SR
    return (np.sin(2*np.pi*f*tt)*np.exp(-tt*2.4)*(1-np.exp(-tt*200))).astype(np.float32)
for (a,b,name) in [(U(88),U(125),'s5'),(U(125),U(135),'s7'),(U(155),U(171),'s9')]:
    x=a+1; k=0
    ch=[m+24 for m in chords['s6' if name!='s7' else 's7']]
    while x<b:
        add(pluck(note(ch[k%len(ch)]))*0.10,x,0,pan=0.4*np.sin(k)); x+=0.9 if name!='s9' else 1.2; k+=1
# master music envelope: global level, near-silence around shutdown recall and before final question
# v4 (blueprint): near-silent cold open; dips at "কেউ নিশ্চিত জানে না" (#20), the B-READY score (#31),
# under the circular's legal wording (#28); natural tail to 752 s (#41)
import re as _re
def _clean(x): return _re.sub(r'[\s,।?:"“”\-–]','',x)
def _wl(x): return sum(3 if _re.match(r'[০-৯0-9]',c) else 1 for c in x)
def W(i,sub):
    f=_clean(A[i]['text']); k=f.index(_clean(sub))
    return A[i]['start']+_wl(f[:k])/_wl(f)*(A[i]['end']-A[i]['start'])
mus_env=env([(0,0.0),(1.0,0.18),(U(2),0.45),(U(4),0.45),(U(21),0.5),
              (U(74)-0.3,0.5),(U(74)+0.1,0.08),(UE(74)+0.2,0.08),(UE(74)+1.2,0.5),
              (U(116)-0.3,0.5),(U(116)+0.3,0.28),(UE(118),0.28),(U(119)+0.5,0.5),
              (W(130,'৫২')-0.3,0.5),(W(130,'৫২')+0.1,0.1),(UE(130)+0.4,0.1),(UE(130)+1.4,0.5),
              (U(135),0.5),
              (U(147)-1.0,0.45),(U(147)+0.5,0.06),(UE(150),0.06),(U(151)+0.5,0.45),
              (UE(170),0.45),(U(171)-0.3,0.03),(U(172)+0.5,0.03),(U(173),0.35),(UE(173),0.55),(750.6,0.5),(752,0.0)])
L*=mus_env.astype(np.float32); R*=mus_env.astype(np.float32)
def _lp(x,a=0.985):
    y=np.empty_like(x); acc=0.0
    for n in range(len(x)): acc=a*acc+(1-a)*x[n]; y[n]=acc
    return y*6
_a,_b=int((W(2,'বন্ধ ছিল')-0.1)*SR),int((W(2,'বন্ধ ছিল')+1.3)*SR)
_m=np.sin(np.linspace(0,np.pi,_b-_a))
for ch in (L,R): ch[_a:_b]=ch[_a:_b]*(1-_m)+_lp(ch[_a:_b].astype(np.float64)).astype(np.float32)*_m
music=np.stack([L,R],1)
music/= np.abs(music).max()+1e-9
music*=0.5
# ---------- SFX ----------
SL=np.zeros(N,np.float32); SRR=np.zeros(N,np.float32)
def sadd(sig,a,g=1.0,pan=0.0):
    i0=int(a*SR); i1=min(N,i0+len(sig)); s=sig[:i1-i0]*g
    SL[i0:i1]+=s*np.sqrt(0.5*(1-pan)); SRR[i0:i1]+=s*np.sqrt(0.5*(1+pan))
def whoosh(d=1.1):
    n=int(d*SR); tt=np.arange(n)/SR
    w=rng.normal(0,1,n)
    # crude band sweep via moving-average lowpass with time-varying mix
    k=np.ones(40)/40; lp=np.convolve(w,k,'same'); hp=w-lp
    mix=np.sin(np.pi*tt/d)**2
    return ((lp*0.8+hp*0.25*mix)*mix).astype(np.float32)
def boom(d=2.2,f=48):
    n=int(d*SR); tt=np.arange(n)/SR
    return (np.sin(2*np.pi*(f*np.exp(-tt*1.5)+f*0.5)*tt)*np.exp(-tt*2.2)*(1-np.exp(-tt*300))).astype(np.float32)
def powerdown(d=1.6):
    n=int(d*SR); tt=np.arange(n)/SR
    f=220*np.exp(-tt*2.5)+30
    ph=2*np.pi*np.cumsum(f)/SR
    return (np.sign(np.sin(ph))*0.3*np.exp(-tt*1.2)*(1-np.exp(-tt*80))).astype(np.float32)
def thud():
    n=int(0.5*SR); tt=np.arange(n)/SR
    return (np.sin(2*np.pi*90*np.exp(-tt*8)*tt)*np.exp(-tt*14)+rng.normal(0,0.3,n)*np.exp(-tt*60)).astype(np.float32)
sadd(boom(),0.0,1.0); sadd(boom(f=42),U(1),0.9)
sadd(powerdown(),U(2)+2.4,0.35); sadd(powerdown(),U(148)+5.0,0.3)
for i in [21,40,55,71,88,106,125,135,154]:
    sadd(whoosh(),U(i)-0.9,0.35,pan=-0.3); sadd(boom(1.6,55),U(i)-0.05,0.45)
for a in [U(37), U(118)]: sadd(thud(),a,0.5)
sadd(boom(3.0,40),UE(173)+0.25,0.55)
sfx=np.stack([SL,SRR],1)
def wr(name,x):
    x=np.clip(x,-1,1); y=(x*32767).astype('<i2')
    with wave.open(name,'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr('audio/music.wav',music); wr('audio/sfx.wav',sfx*0.6)
print('ok')
