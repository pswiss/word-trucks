# Picks, for every held sound, the take that is steadiest and closest to how Luke makes that sound inside real words; then checks every sound against all the others
import sys;sys.argv=["x"]
src=open("align.py").read().split("def dtw")[0];exec(src)
from table import *
def mf(a):  # one row per 10 ms, not normalized per clip, loudness left out
    n=600;a=np.pad(a,(0,n));f=np.stack([a[i:i+n]*np.hanning(n) for i in range(0,max(1,len(a)-n),240)]);S=abs(np.fft.rfft(f,1024))**2
    ed=700*(10**(np.linspace(0,2595*np.log10(1+8000/700),28)/2595)-1);fr=np.arange(513)*s/1024;B=np.stack([np.maximum(0,np.minimum((fr-ed[i])/(ed[i+1]-ed[i]),(ed[i+2]-fr)/(ed[i+2]-ed[i+1]))) for i in range(26)])
    M=np.log(S@B.T/(S.sum(1,keepdims=True)+1e-9)+1e-5);C=np.cos(np.pi*np.outer(np.arange(1,14),np.arange(26)+.5)/26);return M@C.T
def hnr(a):
    r=[]
    for i in range(0,len(a)-1200,480):
        x=a[i:i+1200]*np.hanning(1200);c=np.correlate(x,x,"full")[1199:];w=np.correlate(np.hanning(1200),np.hanning(1200),"full")[1199:];c=c/c[0]/(w/w[0]+1e-3);r.append(c[90:300].max())
    return float(np.median(r)) if r else 0
T=json.load(open("time.json"))["w"];tpl={}
for w,(p,t) in T.items():
    a=sf.read(f"../tts/out3/{w}.wav")[0];b=t+[.97]
    for i,g in enumerate(p):
        x,y=b[i]*len(a),b[i+1]*len(a)
        if i==len(p)-1:y=x+.7*(y-x)
        m=(y-x)*.25;z=a[int(x+m):int(y-m)]
        if len(z)>300:tpl.setdefault(sid(g),[]).append(mf(z).mean(0))
if __name__=="__main__":
    sd=np.concatenate([np.stack(v) for v in tpl.values()]).std(0);cen={k:np.stack(v).mean(0) for k,v in tpl.items()}
    dist=lambda a,k:float((((mf(a).mean(0)-cen[k])/sd)**2).mean()**.5)
    H={"m":["mˈʌm","mˈæn","mˈIn"],"n":["nˈʌn","nˈɛt","nˈIt"],"v":["vˈæn","vˈIn","vˈɛt"],"l":["lˈʌk","lˈɛt","lˈIt"],"r":["ɹˈʌn","ɹˈɛd","ɹˈæt"],"w":["wˈʌn","wˈɛt","wˈIn"],
     "a":["hˈæd","sˈæd","ˈæd","bˈæd"],"e":["hˈɛd","sˈɛd","ˈɛd","bˈɛd"],"i":["hˈɪd","sˈɪt","ˈɪt","bˈɪd"],"o":["hˈɑt","ˈɑd","ɡˈɑt","sˈɑ"],"u":["hˈʌt","ˈʌv","kˈʌt","bˈʌd"]}
    for k_,ws in H.items():
        c=[]
        for p in ws:
            i=0 if k_ in "mnvlrw" else p.index("ˈ")+1
            for h in(0,7,9,12):
                for sp in(.6,.8):
                    a,e,_,_=say(p+".",{i:h} if h else None,speed=sp);x,y=e[i][0]-LEAD,e[i][1]-LEAD
                    if y<=x or x<0:continue
                    L=y-x;z=a[int(x+L*.18):int(y-L*.18)]
                    if len(z)<1500:continue
                    z=z-z.mean();sf.write("/tmp/bz.wav",z,s);r=len(z)/s
                    subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/bz.wav","-af",f"rubberband=pitch={P}:tempo={max(.2,min(1,r/(.3 if k_=='w' else .52))):.3f}","-ar",str(s),"/tmp/bo.wav"],check=True);b=sf.read("/tmp/bo.wav")[0]
                    c.append((dist(b,k_)+2.5*(1-hnr(b))+max(0,.12-r)*6,p,h,sp,round(r,2),round(hnr(b),2),round(dist(b,k_),2),b))
        q=min(c,key=lambda v:v[0]);b=q[-1].copy();b[:1400]*=np.linspace(0,1,1400);b[-3000:]*=np.linspace(1,0,3000);w=abs(b)>abs(b).max()*.1;b*=min(.11/np.sqrt((b[w]**2).mean()),.85/abs(b).max());sf.write(f"out/s_{k_}.wav",b,s);print(k_,q[1:7])
    print("sound: closest three")
    for g in SOUNDS:
        if g not in cen:continue
        b=sf.read(f"out/s_{g}.wav")[0];b=b[:int(len(b)*.8)];print(g,"->",*[k for _,k in sorted((dist(b,k),k) for k in cen)][:3],end=" | ")
