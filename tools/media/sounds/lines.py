import sys;sys.argv=["x"]
from kd import *;import sherpa_onnx
exec(open("chk.py").read().split("import sherpa_onnx")[1].split("for x in WORDS")[0])
from table import SYL
for f,t in {"l_cars":"Touch the train cars, and make a word!","l_done":"All done! Great driving!"}.items():
    for sp in(.95,.88,1.0):
        a=K.create(t,voice="am_fenrir",speed=sp,lang="en-us")[0];o=np.where(abs(a)>.012)[0];b=up(a[max(0,o[0]-700):o[-1]+2000],f"out/{f}.wav");x=asr(b);print(f,sp,x)
        if re.sub("[^a-z]","",x.lower())==re.sub("[^a-z]","",t.lower()):break
for l in SYL.split("\n"):
    w,t,_,_=l.split();n=len(t.split("/"));a=np.concatenate([np.concatenate([sf.read(f"out/{w}_{i}.wav")[0],np.zeros(1200)]) for i in range(n)]);print(w,"=",asr(a),[round(len(sf.read(f"out/{w}_{i}.wav")[0])/s,2) for i in range(n)],end="; ")
