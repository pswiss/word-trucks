# Builds all 26 word sets into the repo's sets/ folder, and the six that come with the app into game/sets/. --draft fills in for recordings that don't exist yet
import json,base64,subprocess,os,sys,re,glob,hashlib,soundfile as sf,numpy as np
from concurrent.futures import ThreadPoolExecutor
os.chdir("/path/to/work");sys.path[:0]=["v2","."]
from themes import T;from letters import L
DRAFT="--draft" in sys.argv;W="/path/to/repo/";R=W+"sets/";SRC="/path/to/source/"
t=open(SRC+"make/tail.py").read();exec(t[t.index("def env"):t.index("if __name__")])
END=re.compile(r"(n|ne|m|me|ng|mb)$");RAW=SRC+"luke-voice-3.3/recordings/";miss=set()
def wav(n):
    """A clean recording: new ones first, else the older master, with the puff after a last n or m taken out"""
    w=n[:-5] if n.endswith("_slow") else n
    f=next((x for x in(f"voice/raw/{n}.wav",f"voice/out3/{n}.wav",RAW+n+".wav") if os.path.exists(x)),None)
    if not f:
        miss.add(n);assert DRAFT,n;f="voice/out3/S_a_big_bone.wav"
    a,s=sf.read(f)
    if END.search(w): a=fix(a,s,n.endswith("_slow"))[0]
    return a,s
os.makedirs("/tmp/mp3",exist_ok=True)
def mp3(n):
    src=next((x for x in(f"voice/raw/{n}.wav",f"voice/out3/{n}.wav",RAW+n+".wav") if os.path.exists(x)),"none");c=f"/tmp/mp3/{n}.{int(os.path.getmtime(src)) if src!='none' else 0}"
    if os.path.exists(c): return json.load(open(c)) if src!="none" or DRAFT else mp3x(n)
    r=mp3x(n)
    if src!="none": json.dump(r,open(c,"w"))
    return r
def mp3x(n):
    a,s=wav(n);a=np.concatenate([np.zeros(1200),a/abs(a).max()*.85,np.zeros(1200)]);p=f"/tmp/b_{n}.wav";sf.write(p,a,s)
    b=subprocess.run(["ffmpeg","-v","error","-i",p,"-ac","1","-b:a","40k","-f","mp3","-"],check=True,capture_output=True).stdout;os.remove(p)
    return "data:audio/mpeg;base64,"+base64.b64encode(b).decode(),round(len(a)/s-.1,2)
old={}
for f in subprocess.run(["git","-C",W,"ls-tree","--name-only","3c30b5d","sets/"],capture_output=True,text=True).stdout.split():
    old[os.path.basename(f)[:-5]]=json.loads(subprocess.run(["git","-C",W,"show","3c30b5d:"+f],capture_output=True).stdout)
OI={k:{x["word"]:x["img"] for x in d["words"] if x.get("img")} for k,d in old.items()}
enc=lambda f:"data:image/jpeg;base64,"+base64.b64encode(open(f,"rb").read()).decode()
def pic(w,k):
    b=k[:-2]
    if " " in w:
        for f in(f"v2/p4/{w.replace(' ','_')}.jpg",f"themed/img/phrases/{w.replace(' ','_')}.jpg",W+f"game/img/s_{w.replace(' ','_')}.jpg"):
            if os.path.exists(f): return enc(f)
    elif os.path.exists(f"v2/w4/{w}.jpg"): return enc(f"v2/w4/{w}.jpg")
    for q in(k,b,*OI):
        if w in OI.get(q,{}): return OI[q][w]
    if os.path.exists(W+f"game/img/{w}.jpg"): FB.append((k,w)); return enc(W+f"game/img/{w}.jpg")
    raise SystemExit("no picture: "+w)
FB=[]
BUILTIN=set(re.findall(r'^\s*"?([a-z]+)"?:\s*\{',open(W+"game/words.js").read(),re.M))
ALL={**{k:v for k,v in T.items() if k.startswith("trucks")},**L,**{k:v for k,v in T.items() if not k.startswith("trucks")}}
bad=[]
for k,v in ALL.items():
    for w in v[2]+v[3]:
        try: pic(w,k)
        except SystemExit as e: bad.append((k,w))
if bad: raise SystemExit(bad)
if "--check" in sys.argv: print("pictures ok; from photos:",FB);raise SystemExit
names=sorted({x for v in ALL.values() for w in v[2] for x in(w,w+"_slow")}|{"S_"+p.replace(" ","_") for v in ALL.values() for p in v[3]}|{x for v in ALL.values() for p in v[3] for x in p.split()})
with ThreadPoolExecutor(4) as e: M=dict(zip(names,e.map(mp3,names)))
CR="Pictures: drawn for Word Trucks, with Noto Emoji by Google (Apache 2.0). Voice: Kokoro (Apache 2.0)."
for f in glob.glob(R+"*.json"): os.remove(f)
for k,(n,ic,ws,ph) in ALL.items():
    own=set(ws);words=[]
    for w in ws:
        x=dict(word=w,say=M[w][0],slow=M[w+"_slow"][0],sec=M[w+"_slow"][1])
        if not(k.startswith("trucks") and w in BUILTIN): x["img"]=pic(w,k)
        words.append(x)
    words+=[dict(word=p,img=pic(p,k),say=M["S_"+p.replace(" ","_")][0]) for p in ph]
    d=dict(name=n,icon=ic,credits=old.get(k,old.get(k[:-2],{})).get("credits",CR),words=words,voices={x:M[x][0] for x in sorted({x for p in ph for x in p.split()}-own)})
    json.dump(d,open(R+k+".json","w"),ensure_ascii=False)
subprocess.run([sys.executable,"tools/make_index.py"],cwd=W,check=True)
G=W+"game/sets/";os.makedirs(G,exist_ok=True);I=json.load(open(W+"index.json"))["sets"][:6];O=[]
for x in I:
    b=os.path.basename(x["file"]);open(G+b,"wb").write(open(W+x["file"],"rb").read());O.append(dict(file=b,name=x["name"],rev=x["rev"]))
json.dump(O,open(G+"index.json","w"),ensure_ascii=False,indent=1)
for x in json.load(open(W+"index.json"))["sets"]: print(x["name"],x["words"],x["sentences"],x["bytes"]//1000,"KB")
print(len(miss),"recordings missing")
