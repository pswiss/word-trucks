import sys,re,soundfile as sf,numpy as np,sherpa_onnx
from kokoro_onnx import Kokoro
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
d="../dl/asr/sherpa-onnx-whisper-base.en/base.en-"
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"encoder.int8.onnx",decoder=d+"decoder.int8.onnx",tokens=d+"tokens.txt",num_threads=1)
def asr(a,s=24000):
    n=np.zeros(s//2,"float32");st=r.create_stream();st.accept_waveform(s,np.concatenate([n,a.astype("float32"),n]));r.decode_stream(st);return re.sub(r"[^a-z ]","",st.result.text.lower()).strip()
def last(a,s=24000):
    # keep what follows the last pause of 90ms+
    h=240;e=np.array([np.abs(a[i:i+h]).max() for i in range(0,len(a),h)]);on=np.where(e>.015)[0];on=on[:]
    g=[i for i in range(1,len(on)) if on[i]-on[i-1]>=14]
    st=on[g[-1]] if g else on[0]
    return a[max(0,st*h-960):min(len(a),(on[-1]+8)*h)],bool(g)
for w in sys.argv[1:]:
    for v in ["af_heart","af_bella"]:
        for t in [f"The word is... {w}.",f"Look! {w.capitalize()}!",f"{w}!"]:
            for sp in (.8,.95):
                a,s=k.create(t,voice=v,speed=sp,lang="en-us");c,g=last(a);x=asr(c)
                n=f"{w}_{v}_{t[0]}{sp}";sf.write("v/"+n+".wav",c,s)
                print(("OK " if x==w else "   ")+n,g,round(len(c)/s,2),x,flush=True)
