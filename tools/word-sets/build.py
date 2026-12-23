import json,base64,subprocess,os,soundfile as sf,numpy as np
from concurrent.futures import ThreadPoolExecutor
from sets import SETS
O="/path/to/work/tts/out3/"
BUILTIN=set(sum(json.load(open("/path/to/work/groups.json")).values(),[]))|set("wet dog hot hat fat pig cat run bug hen bed the a is".split())
def mp3(n):
    a,s=sf.read(O+n+".wav");a=np.concatenate([np.zeros(1200),a/abs(a).max()*.85,np.zeros(1200)]);t=f"/tmp/b_{n}.wav";sf.write(t,a,s)
    b=subprocess.run(["ffmpeg","-v","error","-i",t,"-ac","1","-b:a","40k","-f","mp3","-"],check=True,capture_output=True).stdout;os.remove(t)
    return "data:audio/mpeg;base64,"+base64.b64encode(b).decode(),round(len(a)/s-.1,2)
img=lambda n:"data:image/jpeg;base64,"+base64.b64encode(open(f"/path/to/work/sets/img/{n}.jpg","rb").read()).decode()
need={x for v in SETS.values() for w in v[3] for x in(w,w+"_slow")}|{t if False else "S_"+t.replace(" ","_") for v in SETS.values() for t in v[4]}|{w for v in SETS.values() for t in v[4] for w in t.split()}
with ThreadPoolExecutor(4) as p: M=dict(zip(need,p.map(mp3,need)))
os.makedirs("out",exist_ok=True);allS=[]
for i,(k,(name,icon,_,W,T)) in enumerate(SETS.items()):
    words=[dict(word=w,emoji=e,img=img(w),say=M[w][0],slow=M[w+"_slow"][0],sec=M[w+"_slow"][1]) for w,e in W.items()]
    words+=[dict(word=t,emoji=S[0][0],img=img(t.replace(" ","_")),say=M["S_"+t.replace(" ","_")][0]) for t,S in T.items()]
    extra={x for t in T for x in t.split()}-set(W)-BUILTIN
    d=dict(name=name,icon=icon,words=words,voices={x:M[x][0] for x in sorted(extra)});allS.append(d)
    f=f"out/word-set-{k}.json";json.dump(d,open(f,"w"),ensure_ascii=False);print(f,os.path.getsize(f)//1024,"KB",len(W),len(T),sorted(extra))
json.dump(dict(sets=allS),open("out/all-ten-word-sets.json","w"),ensure_ascii=False);print(os.path.getsize("out/all-ten-word-sets.json")//1024)
