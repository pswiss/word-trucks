# Builds the fourteen sets into the repo's sets/ folder: words added to the ten themed sets, phrases added to the letter sets
import json,base64,subprocess,os,sys,re,shutil,soundfile as sf,numpy as np
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,"themed");from new import NEW
from phrases import SETS
R="/path/to/repo/sets/";SRC="/path/to/work/"
t=open(SRC+"make/tail.py").read();exec(t[t.index("def env"):t.index("if __name__")])
END=re.compile(r"(n|ne|m|me|ng|mb)$");RAW=SRC+"luke-voice-3.3/recordings/";done={}
def wav(n):
    """A clean recording: new ones first, else the older master, with the puff after a last n or m taken out"""
    w=n[:-5] if n.endswith("_slow") else n
    f=f"voice/raw/{n}.wav" if os.path.exists(f"voice/raw/{n}.wav") else f"voice/out3/{n}.wav"
    if not os.path.exists(f): f=RAW+n+".wav"
    a,s=sf.read(f)
    if END.search(w): a=fix(a,s,n.endswith("_slow"))[0]
    return a,s
def mp3(n):
    a,s=wav(n);a=np.concatenate([np.zeros(1200),a/abs(a).max()*.85,np.zeros(1200)]);p=f"/tmp/b_{n}.wav";sf.write(p,a,s)
    b=subprocess.run(["ffmpeg","-v","error","-i",p,"-ac","1","-b:a","40k","-f","mp3","-"],check=True,capture_output=True).stdout;os.remove(p)
    return "data:audio/mpeg;base64,"+base64.b64encode(b).decode(),round(len(a)/s-.1,2)
img=lambda f:"data:image/jpeg;base64,"+base64.b64encode(open(f,"rb").read()).decode()
P=[p for v in SETS.values() for p in v[3]];LIT=sorted({x for p in P for x in p.split()})
names=sorted({x for v in NEW.values() for w in v for x in(w,w+"_slow")}|{x for v in SETS.values() for w in v[2] for x in(w,w+"_slow")}|{"S_"+p.replace(" ","_") for p in P}|set(LIT))
with ThreadPoolExecutor(4) as e: M=dict(zip(names,e.map(mp3,names)))
word=lambda w,i:dict(word=w,img=img(i),say=M[w][0],slow=M[w+"_slow"][0],sec=M[w+"_slow"][1])
def save(k,d):
    json.dump(d,open(R+k+".json","w"),ensure_ascii=False);n=sum(" " not in x["word"] for x in d["words"]);print(k,n,"words",len(d["words"])-n,"phrases",os.path.getsize(R+k+".json")//1024,"KB")
for k,(n,ic,W,ph) in SETS.items():
    old=json.load(open(R+k+".json"));own=set(W)
    d=dict(name=n,icon=ic,credits=old["credits"],words=[word(w,f"img/{w}.jpg") for w in W]+[dict(word=p,img=img(f"themed/img/phrases/{p.replace(' ','_')}.jpg"),say=M["S_"+p.replace(" ","_")][0]) for p in ph],
      voices={x:M[x][0] for x in sorted({x for p in ph for x in p.split()}-own)})
    save(k,d)
for k,v in NEW.items():
    d=json.load(open(R+k+".json"));o=[x for x in d["words"] if x["word"] not in v]
    d["words"]=[x for x in o if " " not in x["word"]]+[word(w,f"themed/img/{k}/{w}.jpg") for w in v]+[x for x in o if " " in x["word"]];save(k,d)
