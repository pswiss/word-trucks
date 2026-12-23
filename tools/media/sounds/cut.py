# Takes each sound straight out of the word recordings the game already uses: the clearest example of it, drawn out if it is a sound that can be held.
# Quick sounds come from the start of a word, with as little "uh" after them as possible
import sys;sys.argv=["x"]
exec(open("best.py").read().split('if __name__')[0])
sd=np.concatenate([np.stack(v) for v in tpl.values()]).std(0);cen={k:np.stack(v).mean(0) for k,v in tpl.items()}
dist=lambda a,k:float((((mf(a).mean(0)-cen[k])/sd)**2).mean()**.5)
NOISE="s f sh th h".split();HOLD="m n v l r a e i o u".split();LONG="ee oo oa ai ar or ow".split();QUICK={"h":0,"w":50,"b":80,"d":80,"g":80,"p":-8,"t":-8,"k":-8,"j":25,"ch":-5,"qu":45}
def rb(z,t,tone=True):
    sf.write("/tmp/cz.wav",z,s);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/cz.wav","-af",f"rubberband=tempo={max(.1,min(1,t)):.3f}:transients=smooth","-ar",str(s),"/tmp/co.wav"],check=True);return sf.read("/tmp/co.wav")[0]
def fin(b,k,i0,o0):
    b=b-b.mean();b[:i0]*=np.linspace(0,1,i0);o0=min(o0,len(b)//2);b[-o0:]*=np.linspace(1,0,o0);w=abs(b)>abs(b).max()*.1;b*=min({"s":.05,"sh":.07,"f":.045,"th":.045,"h":.05}.get(k,.11)/np.sqrt((b[w]**2).mean()),.85/abs(b).max());sf.write(f"out/s_{k}.wav",b,s);return b
from lk import spec
from PIL import Image,ImageDraw
rows=[]
for k in SOUNDS:
    c=[]
    for w,(p,t) in T.items():
        a=sf.read(f"../tts/out3/{w}.wav")[0];b=t+[1]
        for i,g in enumerate(p):
            if sid(g)!=k:continue
            x,y=int(b[i]*len(a)),int(b[i+1]*len(a));nxt=a[y:] ;last_=i==len(p)-1
            if last_:
                v=np.where(abs(a[x:])>abs(a).max()*.05)[0]
                if not len(v):continue
                y=x+v[-1]
            L=y-x
            if k in QUICK and k!='h':
                if i or len(p)<2 or p[1] not in('u','a','e','i','o'):continue
                z=a[x:y+QUICK[k]*24];on=np.where(abs(z)>abs(z).max()*.02)[0];z=z[max(0,on[0]-120):];c.append((dist(z,k),w,z))
            elif k in LONG:
                z=a[max(0,x+int(.05*L)):y-(0 if last_ else int(.12*L))];c.append((dist(z,k)+(0 if last_ else .3),w,z))
            elif k=="x":c.append((dist(a[x:y],k),w,a[x:y]))
            else:
                z=a[x+int(.25*L):y-int(.25*L)];r=len(z)/s
                if len(z)<800:continue
                c.append((dist(z,k)+max(0,.12-r)*8+(0 if k in NOISE else 2*(1-hnr(z)))+(.3 if last_ and k not in NOISE else 0),w,z))
    if k in QUICK and k!='h' and len(c)>2:  # the most typical of them
        M_=[mf(z).mean(0) for _,_,z in c];c=[(float(np.mean([(((m-o)/sd)**2).mean()**.5 for o in M_])),w,z) for m,(_,w,z) in zip(M_,c)]
    if not c:print(k,"none");continue
    q=min(c,key=lambda v:v[0]);z=q[2]
    if k in NOISE:
        rng=np.random.default_rng(3);g=min(900,len(z)*2//3);o_=np.zeros(int((.3 if k=='h' else .55)*s)+g);win=np.hanning(g)
        for j in range(0,len(o_)-g,g//4):
            r_=int(rng.integers(0,len(z)-g+1));o_[j:j+g]+=z[r_:r_+g]*win
        b=fin(o_[g//2:-g//2],k,1400,3000)
    elif k in HOLD:b=fin(rb(z,len(z)/s/.5),k,1200,3200)
    elif k in LONG:b=fin(rb(z,len(z)/s/.6),k,400,2500)
    else:b=fin(z.copy(),k,40,1500 if k in "bdg" else 350 if k!="x" else 1200)
    n3=[v for _,v in sorted((dist(b,v),v) for v in cen)][:3];rows.append((k,spec(b)));print(f"{k}: from {q[1]}, {len(z)/s:.2f}->{len(b)/s:.2f}s, closest {n3}{'' if n3[0]==k else '  <<<'}")
H=180;W=150;im=Image.new("L",(11*W,3*H));dr=ImageDraw.Draw(im)
for j,(n,S) in enumerate(rows):im.paste(Image.fromarray(S[:,:W-6]),(j%11*W,j//11*H));dr.text((j%11*W+4,j//11*H+2),n,fill=255)
im.save("/tmp/so.png")
