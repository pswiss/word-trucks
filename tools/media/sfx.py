import numpy as np,soundfile as sf
rng=np.random.default_rng(4);s=24000
def rev(top,d=.95):
    t=np.arange(int(d*s))/s;f=60+top*np.clip((t-.12)/.5,0,1)**1.5;p=np.cumsum(f)/s
    x=sum(((p*k)%1-.5)*g for k,g in((1,.5),(2,.3),(.5,.4)));x=np.convolve(x,np.ones(6)/6,'same');n=np.convolve(rng.normal(size=len(t)),np.ones(12)/12,'same')
    return (x*.35+n*.25)*np.minimum(1,t/.03)*np.clip((d-t)/.4,0,1)
def honk(d,fs):
    t=np.arange(int(d*s))/s;return sum(np.sign(np.sin(2*np.pi*f*t))*.2+np.sin(2*np.pi*f*t)*.4 for f in fs)*np.minimum(1,np.minimum(t/.01,(t[-1]-t)/.04))*.3
for i,(top,at,fs) in enumerate(((160,(0,.15),(330,415)),(190,(),()),(130,(.02,),(294,370)))):
    m=rev(top)
    for a in at: h=honk(.1 if len(at)>1 else .22,fs);q=int(a*s);m[q:q+len(h)]+=h
    sf.write(f"out/zoom{i}.wav",m/abs(m).max()*.8,s)
n=int(1.45*s);x=np.zeros(n)
def hoot(at,d):
    t=np.arange(int(d*s))/s;y=sum(np.sin(2*np.pi*f*(1-.03*np.exp(-t*18))*t)*g for f,g in((311,.5),(370,.4),(466,.3),(622,.12)))+rng.normal(size=len(t))*.06;q=int(at*s);x[q:q+len(t)]+=y*np.minimum(1,np.minimum(t/.03,(d-t)/.06))*.5
hoot(0,.18);hoot(.24,.36);T=.3;gap=.2
while T<1.35:
    t=np.arange(int(.1*s))/s;y=np.convolve(rng.normal(size=len(t)),np.ones(5)/5,'same')*np.exp(-t*30);q=int(T*s);e=min(n,q+len(t));x[q:e]+=y[:e-q]*1.1;T+=gap;gap=max(.09,gap*.84)
sf.write("out/choo.wav",x/abs(x).max()*.8,s)
