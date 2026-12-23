import subprocess,base64,json,soundfile as sf,numpy as np
W=sum(json.load(open("../groups.json")).values(),[])
s=24000;t=np.arange(int(.55*s))/s
def honk(f0,f1): return sum(np.sign(np.sin(2*np.pi*f*t))*.25+np.sin(2*np.pi*f*t)*.5 for f in(f0,f1))
env=np.minimum(1,np.minimum(t/.02,(t[-1]-t)/.06));env[(t>.2)&(t<.26)]*=.05
sf.write("out/horn.wav",honk(294,370)*env*.12,s)
A={};dur={}
F={w:f"out/{w}.wav" for w in W}|{w+"_slow":f"out/{w}_slow.wav" for w in W}|{"horn":"out/horn.wav",**{f"zoom{i}":f"out/zoom{i}.wav" for i in range(3)},"boing":"out/boing.wav","hello":"out/hello0.wav","sayhello":"out/hello1.wav","uhoh":"v/m2_am_fenrir_cut.wav"}
EX="wet dog hot hat fat pig cat run bug hen bed".split()
F|={w:f"out/{w}.wav" for w in EX+["the","a","is"]}|{w+"_slow":f"out/{w}_slow.wav" for w in EX}|{t:"out/S_"+t.replace(" ","_")+".wav" for t in json.load(open("../sents.json"))}|{"hellotrain":"out/hellotrain.wav","choo":"out/choo.wav","hello_wt":"out/hello_wt.wav","hello_st":"out/hello_st.wav","sayhello_t":"out/sayhello_t.wav"}
for k,f in F.items():
    a,_=sf.read(f);a=a/abs(a).max()*(.35 if k in("horn","boing") else .85);sf.write("/tmp/n.wav",np.concatenate([np.zeros(1200),a,np.zeros(1200)]),s)
    subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/n.wav","-ac","1","-b:a","48k","/tmp/n.mp3"],check=True)
    A[k]="data:audio/mpeg;base64,"+base64.b64encode(open("/tmp/n.mp3","rb").read()).decode()
    if k.endswith("_slow"): dur[k[:-5]]=round(len(a)/s-.1,2)
open("../site/audio.js","w").write("// Recorded words (Kokoro text-to-speech, Apache 2.0), a slow version of each, the horn and the uh oh\nconst AUDIO="+json.dumps(A,indent=0)+";\n")
json.dump(dur,open("dur.json","w"));print(dur)
