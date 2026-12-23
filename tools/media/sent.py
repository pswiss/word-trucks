exec(open("var.py").read().split("for w in sys.argv")[0])
import json,subprocess
S=json.load(open("../sents.json"));m=int(sys.argv[1])
def clean(a): o=np.where(abs(a)>.012)[0];return a[max(0,o[0]-900):o[-1]+2400]
for i,t in enumerate(S):
    if i%3!=m: continue
    a,s=k.create(t[0].upper()+t[1:]+".",voice="af_heart",speed=.78,lang="en-us");a=clean(a);sf.write("out/S_"+t.replace(" ","_")+".wav",a,s);x=asr(a);print("OK" if x==t else "??",t,round(len(a)/s,2),"|",x,flush=True)
if m==0:
    for t,f in(("Hi! Touch the train with the words I say!","hellotrain"),):
        a,_=k.create(t,voice="am_fenrir",speed=.85,lang="en-us");sf.write(f"/tmp/ht.wav",clean(a),s);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/ht.wav","-af",f"asetrate={int(s*1.16)},aresample={s},atempo=0.78",f"out/{f}.wav"],check=True);b,_=sf.read(f"out/{f}.wav");print(t,round(len(b)/s,2),asr(b))
if m==1:
    for w,ph in(("the","ðə"),("a","ɐ"),("is",None)):
        a,_=(k.create("ðə wˈɜːd ɪz... "+ph+".",voice="af_heart",speed=.8,is_phonemes=True) if ph else k.create(f"The word is... {w}.",voice="af_heart",speed=.8,lang="en-us"));c,g=last(a);sf.write(f"out/{w}.wav",c,s);print(w,g,round(len(c)/s,2),asr(c))
if m==2:
    rng=np.random.default_rng(2);n=int(2.1*s);x=np.zeros(n)
    def hoot(at,d):
        t=np.arange(int(d*s))/s;y=sum(np.sin(2*np.pi*f*(1-.03*np.exp(-t*18))*t)*g for f,g in((311,.5),(370,.4),(466,.3),(622,.12)))+rng.normal(size=len(t))*.06;q=int(at*s);x[q:q+len(t)]+=y*np.minimum(1,np.minimum(t/.03,(d-t)/.08))*.5
    hoot(0,.32);hoot(.42,.6);T=.75;gap=.26
    while T<2.0:
        t=np.arange(int(.12*s))/s;y=np.convolve(rng.normal(size=len(t)),np.ones(5)/5,'same')*np.exp(-t*28);q=int(T*s);x[q:min(n,q+len(t))]+=y[:max(0,n-q)]*1.1;T+=gap;gap=max(.1,gap*.86)
    sf.write("out/choo.wav",x/abs(x).max()*.8,s)
