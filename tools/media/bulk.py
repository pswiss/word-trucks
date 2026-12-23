exec(open("var.py").read().split("for w in sys.argv")[0])
import subprocess,os
sys.path.insert(0,"../sets");from sets import SETS
m,n=int(sys.argv[1]),int(sys.argv[2])
W=[];T=[]
for _,_,_,w,s in SETS.values():
    W+=list(w);T+=list(s)
    for t in s: W+=t.split()
W=[w for w in dict.fromkeys(W) if not os.path.exists(f"out/{w}.wav")];T=[t for t in dict.fromkeys(T) if not os.path.exists("out/S_"+t.replace(" ","_")+".wav")]
if m==0: print(len(W),"words",len(T),"sentences")
def clean(a): o=np.where(abs(a)>.012)[0];return a[max(0,o[0]-900):o[-1]+2400]
for t in T[m::n]:
    best=None
    for v,sp in(("af_heart",.78),("af_heart",.7),("af_bella",.8)):
        a,s=k.create(t[0].upper()+t[1:]+".",voice=v,speed=sp,lang="en-us");a=clean(a);x=asr(a)
        if best is None or x==t: best=(a,x)
        if x==t: break
    sf.write("out/S_"+t.replace(" ","_")+".wav",best[0],s);print("S","OK" if best[1]==t else "??",t,"|",best[1],flush=True)
for w in W[m::n]:
    best=None
    for v,sp in(("af_heart",.8),("af_heart",.92),("af_bella",.8)):
        a,s=k.create(f"The word is... {w}.",voice=v,speed=sp,lang="en-us");c,g=last(a);x=asr(c)
        if best is None or x==w: best=(c,x)
        if x==w: break
    c=best[0];sf.write(f"out/{w}.wav",c,s);subprocess.run(["ffmpeg","-v","error","-y","-i",f"out/{w}.wav","-af","atempo=0.5","-ar","24000",f"out/{w}_slow.wav"],check=True)
    print("W","OK" if best[1]==w else "??",w,"|",best[1],round(len(c)/s,2),flush=True)
