# say(phonemes, stretch): Luke's voice, with chosen sounds held for longer. Returns the audio and where each sound starts and ends
import onnxruntime as o,numpy as np,json,re,subprocess,soundfile as sf,os
from kokoro_onnx import Kokoro
o.set_default_logger_severity(3)
K=Kokoro("../tts/kokoro-v1.0.onnx","../tts/voices-v1.0.bin");R=o.InferenceSession("k_read.onnx");T=o.InferenceSession("k_set.onnx");V=K.get_voice_style("am_fenrir");s=24000;P=1.16
def tok(p): return K.tokenizer.tokenize(p)
def say(p,hold=None,speed=.8,scale=1):
    t=tok(p);assert len(t)==len(p),(p,len(t));t=np.array([[0,*t,0]],"int64");st=V[len(p)];st=np.asarray(st,"float32").reshape(1,-1);sp=np.array([speed],"float32")
    a,d=R.run(None,dict(tokens=t,style=st,speed=sp));d=d.reshape(-1).astype("int64")
    if hold is not None or scale!=1:
        d=np.array([max(1,round(x*scale)) for x in d]);
        for i,n in (hold or {}).items():d[i+1]=max(d[i+1],n)
        a=T.run(None,dict(tokens=t,style=st,speed=sp,lengths=d.reshape(1,-1).astype("int64")))[0]
    a=a.reshape(-1);u=len(a)/d.sum();e=np.concatenate([[0],np.cumsum(d)])*u
    return a,[(int(e[i+1]),int(e[i+2])) for i in range(len(p))],d,u
def up(a,f):
    sf.write("/tmp/kd.wav",a,s);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/kd.wav","-af",f"asetrate={int(s*P)},aresample={s},atempo={1/P:.4f}","-ar",str(s),f],check=True);return sf.read(f)[0]
