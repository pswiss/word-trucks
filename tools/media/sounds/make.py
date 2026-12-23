# Makes the clips of the Build the word game: one per sound, one per syllable, and every word said slowly with the time at which each car's part starts
import sys;sys.argv=["x"]
from kd import *;from table import *
import sherpa_onnx
src=open("../tts/var.py").read().split("def last")[0].split("k=Kokoro")[0];exec(open("../tts/var.py").read().split('d="../dl')[1].join(['d="../dl','']).split("def last")[0]) if False else None
d="../dl/asr/sherpa-onnx-whisper-base.en/base.en-";rr=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"encoder.int8.onnx",decoder=d+"decoder.int8.onnx",tokens=d+"tokens.txt",num_threads=3)
def asr(a):
    n=np.zeros(s//2,"float32");st=rr.create_stream();st.accept_waveform(s,np.concatenate([n,a.astype("float32"),n]));rr.decode_stream(st);return re.sub(r"[^a-z ]","",st.result.text.lower()).strip()
os.makedirs("out",exist_ok=True);LEAD=1800
def ff(a,f,tempo=1):
    sf.write("/tmp/mk.wav",a,s);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/mk.wav","-af",(f"rubberband=pitch={P}:tempo={tempo}" if tempo!=1 else f"rubberband=pitch={P}:tempo=1"),"-ar",str(s),f],check=True);return sf.read(f)[0]
def fade(a,i=120,o_=700):
    a=a.copy();i=min(i,len(a));o_=min(o_,len(a));a[:i]*=np.linspace(0,1,i);a[-o_:]*=np.linspace(1,0,o_)**1.5;return a
def level(f,rms=.11):
    a,_=sf.read(f);q=np.abs(a);w=a[q>q.max()*.1];r=np.sqrt((w**2).mean());a=a*min(rms/r,.9/q.max());sf.write(f,a,s);return a
def word(p,pre="",post=".",sp=.8):
    """the word's audio and the sample at which each part starts, then its end"""
    q=pre+"".join(p)+post;a,e,_,_=say(q,speed=sp);i=len(pre);st=[]
    for x in p:st.append(max(0,e[i][0]-LEAD));i+=len(x)
    end=e[i][0]-LEAD if post else len(a);return a,st,end
if __name__=="__main__":
    T={"w":{},"y":{}};bad=[]
    jobs=[("w",*parts(x)) for x in WORDS];jobs=[(k,w,p,phon(p)) for k,w,p in jobs]
    for l in SYL.split("\n"):
        w,t,ph,al=l.split();jobs.append(("y",w,t.split("/"),ph.split("/")))
        for g,q in zip(t.split("/"),al.split("/")):
            a,st,end=word([q],sp=.75);on=np.where(abs(a)>.012)[0];a=fade(a[max(0,on[0]-300):on[-1]+900]);ff(a,f"out/{w}_{t.split('/').index(g)}.wav",.8);level(f"out/{w}_{t.split('/').index(g)}.wav")
    for k,w,p,ph in jobs:
        best=None
        for sp in(.7,.8,.62,.9):
            a,st,end=word(ph,sp=sp);on=np.where(abs(a)>.012)[0];o0=max(0,on[0]-400);z=on[-1]+1500;x=asr(ff(a[o0:z],"/tmp/n.wav"))
            if best is None or x==w:best=(a[o0:z],[max(0,v-o0) for v in st],x)
            if x==w:break
        a,st,x=best;tp=.42 if k=="w" else .55;ff(fade(a,60,600),f"out/{w}_j{k}.wav",tp);b=level(f"out/{w}_j{k}.wav")
        T[k][w]=[p,[round(v/tp/s,2) for v in st],round(len(b)/s,2)]
        if x!=w:bad.append((w,x))
        print(k,w,"OK" if x==w else "?? "+x,T[k][w][1:],asr(b),flush=True)
    json.dump(T,open("table.json","w"));print("BAD",bad)
