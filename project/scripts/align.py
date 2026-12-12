import re, json, sys, subprocess
import os
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'work') + '/'  # put vo.mp3 and alignment inputs in project/work/
HEAD = sys.argv[1]=='1'
# pauses
out=subprocess.run(['ffmpeg','-hide_banner','-i',S+'vo.mp3','-af','silencedetect=noise=-35dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
starts=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)]
ends=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
pauses=[(s,e) for s,e in zip(starts,ends)]
TOTAL=746.79
# units
units=[]; sec=None
for l in open(S+'src/narration.txt'):
    l=l.rstrip('\n')
    if not l.strip(): continue
    if l.startswith('## '):
        sid,title=l[3:].split('|'); sec=sid
        if HEAD and sid!='hook': units.append(dict(sec=sec,text=title,kind='heading',para_start=True))
        continue
    if l.startswith('@cue|'): continue
    parts=re.findall(r'[^।?]+(?:[।?]["”]?)?',l)
    parts=[p.strip() for p in parts if p.strip()]
    for i,p in enumerate(parts): units.append(dict(sec=sec,text=p,kind='vo',para_start=(i==0)))
def L(t): return len(re.sub(r'[\s,।?:"\-–]','',t))
N=len(units)
lens=[L(u['text']) for u in units]
# speech start/end
sp_start=ends[0] if starts and starts[0]<0.05 else 0.0
sp_end=starts[-1] if ends[-1]>TOTAL-0.1 else TOTAL
# candidate boundaries: pauses in middle
cands=[p for p in pauses if p[0]>sp_start+0.5 and p[1]<sp_end-0.5]
M=len(cands)
# speech time excluding pauses between positions
def speech(a,b):
    t=b-a
    for s,e in cands:
        if s>=a and e<=b: t-=(e-s)
    return t
tot_speech=speech(sp_start,sp_end)
rate=tot_speech/sum(lens)
import math
INF=1e18
# DP over units boundaries (N-1) choosing pause indices increasing
pos=[sp_start]+[None]*0
# dp[i][j]: unit i ends at cand j
pre=[]  # cumulative
import bisect
cs=[c[0] for c in cands]; ce=[c[1] for c in cands]
# precompute speech between cand j end and cand k start
dp=[[INF]*M for _ in range(N)]; bp=[[-1]*M for _ in range(N)]
def cost(dur,ln,pdur,para):
    exp=rate*ln
    c=((dur-exp)/ (0.35*exp+0.6))**2
    # reward longer pauses, esp. paragraphs
    c-= (1.5 if para else 0.8)*min(pdur,1.2)
    return c
for j in range(M):
    if N>1:
        dp[0][j]=cost(speech(sp_start,cs[j]),lens[0],ce[j]-cs[j],units[1]['para_start'])
for i in range(1,N-1):
    exp=rate*lens[i]
    for j in range(M):
        best=INF;b=-1
        for k in range(j-1,-1,-1):
            if dp[i-1][k]>=INF: continue
            d=speech(ce[k],cs[j])
            if d>exp*3+4: break
            v=dp[i-1][k]+cost(d,lens[i],ce[j]-cs[j],units[i+1]['para_start'])
            if v<best: best=v;b=k
        dp[i][j]=best;bp[i][j]=b
# final
best=INF;bj=-1
for j in range(M):
    if dp[N-2][j]<INF:
        v=dp[N-2][j]+cost(speech(ce[j],sp_end),lens[N-1],1.0,True)
        if v<best:best=v;bj=j
seq=[bj]
for i in range(N-2,0,-1): seq.append(bp[i][seq[-1]])
seq=seq[::-1]
t=[sp_start]
for j in seq: t+= [cs[j],ce[j]]
t.append(sp_end)
res=[]
for i,u in enumerate(units):
    u=dict(u); u['start']=round(t[2*i],3); u['end']=round(t[2*i+1],3); u['ratio']=round((u['end']-u['start'])/(rate*lens[i]),2); res.append(u)
print('rate',rate,'score',best, 'units',N,'cands',M)
json.dump(res,open(S+('align_h.json' if HEAD else 'align.json'),'w'),ensure_ascii=False,indent=1)
