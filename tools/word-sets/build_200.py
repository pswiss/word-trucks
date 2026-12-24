import json,base64,subprocess,os,sys,soundfile as sf,numpy as np
from concurrent.futures import ThreadPoolExecutor
from words_200 import *
def mp3(n):
    a,s=sf.read(f"voice/out3/{n}.wav");a=np.concatenate([np.zeros(1200),a/abs(a).max()*.85,np.zeros(1200)]);t=f"/tmp/b_{n}.wav";sf.write(t,a,s)
    b=subprocess.run(["ffmpeg","-v","error","-i",t,"-ac","1","-b:a","40k","-f","mp3","-"],check=True,capture_output=True).stdout;os.remove(t)
    return "data:audio/mpeg;base64,"+base64.b64encode(b).decode(),round(len(a)/s-.1,2)
img=lambda n:"data:image/jpeg;base64,"+base64.b64encode(open(f"img/{n}.jpg","rb").read()).decode()
with ThreadPoolExecutor(4) as p: M=dict(zip([w+x for w in CVC+FOUR for x in("","_slow")],p.map(mp3,[w+x for w in CVC+FOUR for x in("","_slow")])))
a=[w for w in CVC if w[0] in "msfnrlvzwh"];b=[w for w in CVC if w not in a]
late=set("ball wall bolt park".split());i=FOUR.index("cake");c=[w for w in FOUR[:i] if w not in late];d=[w for w in FOUR if w not in c]
CR="Pictures drawn for Word Trucks (CC0). Many include Noto Emoji, copyright Google LLC (Apache License 2.0 / SIL Open Font License 1.1). Lettering: Andika, SIL International (OFL 1.1). Voice made with Kokoro-82M (Apache 2.0). All free for commercial use."
os.makedirs("out",exist_ok=True)
for f,parts in{"three-letter-words":[("Three letters 1","🚚",a),("Three letters 2","🚛",b)],"four-letter-words":[("Four letters 1","🚜",c),("Four letters 2","🚒",d)]}.items():
    s=[dict(name=n,icon=e,credits=CR,words=[dict(word=w,img=img(w),say=M[w][0],slow=M[w+"_slow"][0],sec=M[w+"_slow"][1]) for w in W],voices={}) for n,e,W in parts]
    json.dump(dict(sets=s),open(f"out/{f}.json","w"),ensure_ascii=False);print(f,[(x["name"],len(x["words"])) for x in s],os.path.getsize(f"out/{f}.json")//1024,"KB");print(*[" ".join(p[2]) for p in parts],sep="\n")
