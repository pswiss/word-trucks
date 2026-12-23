# Finds where each car's part starts in the recordings the game already has, by matching them with a copy whose sound lengths are known
import sys;sys.argv=["x"]
from kd import *;from table import *
LEAD=1800
def feat(a,h=240,n=600):
    a=a/(np.abs(a).max()+1e-9);a=np.pad(a,(n//2,n));f=np.stack([a[i:i+n]*np.hanning(n) for i in range(0,len(a)-n,h)]);S=abs(np.fft.rfft(f,1024))**2
    ed=700*(10**(np.linspace(0,2595*np.log10(1+8000/700),28)/2595)-1);fr=np.arange(513)*s/1024;B=np.stack([np.maximum(0,np.minimum((fr-ed[i])/(ed[i+1]-ed[i]),(ed[i+2]-fr)/(ed[i+2]-ed[i+1]))) for i in range(26)])
    M=np.log(S@B.T+1e-3);C=np.cos(np.pi*np.outer(np.arange(13),np.arange(26)+.5)/26);X=M@C.T;X[:,0]*=.6;return (X-X.mean(0))/(X.std(0)+1e-6)
def dtw(A,B):
    D=((A[:,None]-B[None])**2).sum(-1);n,m=D.shape;C=np.full((n+1,m+1),1e18);C[0,0]=0
    for i in range(n):
        for j in range(m):C[i+1,j+1]=D[i,j]+min(C[i,j],C[i,j+1]+1,C[i+1,j]+1)
    i,j=n,m;P=[]
    while i and j:
        P.append((i-1,j-1));k=np.argmin([C[i-1,j-1],C[i-1,j],C[i,j-1]]);i,j=(i-1,j-1) if k==0 else (i-1,j) if k==1 else (i,j-1)
    return P[::-1],C[n,m]/(n+m)
out={"w":{},"y":{}}
jobs=[("w",*parts(x)) for x in WORDS];jobs=[(k,w,p,phon(p)) for k,w,p in jobs]
for l in SYL.split("\n"):
    w,t,ph,al=l.split();jobs.append(("y",w,t.split("/"),ph.split("/")))
miss=[];cost=[]
for k,w,p,ph in jobs:
    f=f"../tts/out3/{w}.wav"
    if not os.path.exists(f):miss.append(w);continue
    ref,_=sf.read(f);best=None
    for sp in(.7,.85):
        a,e,_,_=say("".join(ph)+".",speed=sp);on=np.where(abs(a)>.012)[0];o0=max(0,on[0]-400);a=a[o0:on[-1]+1200];st=[];i=0
        for x in ph:st.append(max(0,e[i][0]-LEAD-o0));i+=len(x)
        b=up(a,"/tmp/al.wav");Pt,c=dtw(feat(b),feat(ref))
        if best is None or c<best[0]:
            r=[]
            for v in st:
                js=[j for i,j in Pt if i==min(Pt[-1][0],v//240)];r.append(round(float(np.mean(js))*240/len(ref),3) if js else 0)
            best=(c,r)
    r=best[1];r[0]=0.0;out[k][w]=[p,r];cost.append((round(best[0],1),w))
json.dump(out,open("time.json","w"));print("missing",miss);print(sorted(cost)[-12:]);print({w:v[1] for d in out.values() for w,v in list(d.items())[:200]})
