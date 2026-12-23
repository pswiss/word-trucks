# "ar" is the one sound that isn't from Buzzphonics: the British one has no r, so Luke says it, as a whole sound
import sys;sys.argv=["x","3"]
src=open("soundset.py").read();exec(src[:src.index("for k in \"a b k")])
import sherpa_onnx;exec(open("chk.py").read().split("import sherpa_onnx")[1].split("for x in WORDS")[0])
best=None
for p in("ˈɑɹ.","ɑːɹ.","ˈɑːɹ.","ˈɑɹ!"):
    for sp in(.6,.75,.9,1.05):
        a=lev(trim(up(say(p,speed=sp)[0],"/tmp/v.wav")));x=asr(a);print(p,sp,round(len(a)/s,2),x)
        ok=x.lower().strip(" .!?") in("are","r","ar","our");q=(not ok,abs(len(a)/s-.5))
        if best is None or q<best[0]:best=(q,p,sp,x,a)
sf.write("out/s_ar.wav",best[4],s);print("kept",best[1:4])
