import json,re
A=json.load(open('src/data/align.json'))
MAX=56
def chunks(text):
    words=text.split(' ')
    out=[];cur=''
    for w in words:
        cand=(cur+' '+w).strip()
        if len(cand)>MAX and cur:
            out.append(cur);cur=w
        else:
            cur=cand
        # prefer break after comma/colon once reasonably long
        if re.search(r'[,:]$',cur) and len(cur)>=26:
            out.append(cur);cur=''
    if cur: out.append(cur)
    # merge tiny tail
    if len(out)>1 and len(out[-1])<10:
        tail=out.pop(); out[-1]+=' '+tail
    return out
cues=[]
for i,u in enumerate(A):
    cs=chunks(u['text'])
    wl=lambda x: sum(3 if ch in '০১২৩৪৫৬৭৮৯' else (0 if ch==' ' else 1) for ch in x)
    tot=sum(wl(c) for c in cs); acc=0
    for c in cs:
        s=u['start']+(u['end']-u['start'])*acc/tot; acc+=wl(c)
        e=u['start']+(u['end']-u['start'])*acc/tot
        cues.append([s,e,c])
# extend ends into gaps (hold up to 0.4s), ensure min 0.9s if room
for k in range(len(cues)):
    nxt=cues[k+1][0] if k+1<len(cues) else 750
    cues[k][1]=min(nxt-0.04, cues[k][1]+0.4)
def ts(x,sep=','):
    h=int(x//3600);m=int(x%3600//60);s=x%60
    return f"{h:02d}:{m:02d}:{int(s):02d}{sep}{int(round((s-int(s))*1000)):03d}"
with open('out/TheHiddenEconomy_bn.srt','w') as f:
    for k,(s,e,c) in enumerate(cues,1): f.write(f"{k}\n{ts(s)} --> {ts(e)}\n{c}\n\n")
def ats(x):
    h=int(x//3600);m=int(x%3600//60);s=x%60
    return f"{h}:{m:02d}:{s:05.2f}"
hdr="""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Noto Sans Bengali,46,&H00F0F0F0,&H000000FF,&H00000000,&H9A0B0B0C,-1,0,0,0,100,100,0,0,3,14,0,2,260,260,48,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
with open('out/TheHiddenEconomy_bn.ass','w') as f:
    f.write(hdr)
    for s,e,c in cues: f.write(f"Dialogue: 0,{ats(s)},{ats(e)},Sub,,0,0,0,,{c}\n")
# verification: concatenated subtitle text == narration units text
joined=' '.join(c for _,_,c in cues); ref=' '.join(u['text'] for u in A)
print('cues',len(cues),'exact match:',joined==ref, 'max len',max(len(c) for *_,c in cues))
