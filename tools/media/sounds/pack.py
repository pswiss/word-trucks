# Writes site/sounds.js: the clip of every sound and syllable, and how each word is split over the cars
import sys;sys.argv=["x"]
import json,base64,subprocess,soundfile as sf,numpy as np
from table import *
import os
T4="/path/to/work/tts/out4/"
def tidy(f): # the copy with a clean n or m, made by tail.py
    g=T4+os.path.basename(f);return g if os.path.exists(g) else f
s=24000;T=json.load(open("time.json"));A={}
def mp3(f):
    a,_=sf.read(tidy(f));sf.write("/tmp/pk.wav",np.concatenate([np.zeros(960),a,np.zeros(1200)]),s);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/pk.wav","-ac","1","-b:a","48k","/tmp/pk.mp3"],check=True);return "data:audio/mpeg;base64,"+base64.b64encode(open("/tmp/pk.mp3","rb").read()).decode()
for k in SOUNDS:
    if k!="qu":A["s_"+k]=mp3(f"out/s_{k}.wav")
for w,(p,_) in T["y"].items():
    for i in range(len(p)):A[f"y_{w}_{i}"]=mp3(f"out/{w}_{i}.wav")
for k in("l_cars","l_done"):A[k]=mp3(f"out/{k}.wav")
SINGLE=set("abcdefghijklmnopqrstuvwxyz");HELD=set("mnsfvlraeiou")
W=[parts(x) for x in WORDS]
stage=lambda p:3 if len(p)>3 else 1 if all(g in SINGLE for g in p) else 2
W.sort(key=lambda x:(stage(x[1]),0 if x[1][0] in HELD else 1))
J={w:[p,T["w"][w][1],stage(p)] for w,p in W}
Y=dict(sorted(T["y"].items(),key=lambda x:len(x[1][0])))
d=lambda o:json.dumps(o,separators=(",",":"))
open("../site/sounds.js","w").write("// Sound train. Each word: the letters on each car, and when that part starts in the slow recording (0 to 1). SOUNDS also has the step: 1 is one letter a sound, 2 adds pairs such as sh, 3 adds blends such as tr.\n// All recordings are Luke's voice (Kokoro text-to-speech, Apache 2.0). s_ is a sound, y_ a syllable\nconst SOUNDS={\n"+",\n".join(f'"{w}":{d(v)}' for w,v in J.items())+"};\nconst SYLLABLES={\n"+",\n".join(f'"{w}":{d(v)}' for w,v in Y.items())+"};\n// Different letters, same sound\nconst SAME="+d(SAME)+";\nObject.assign(AUDIO,"+json.dumps(A,indent=0)+");\n")
print({k:sum(1 for v in J.values() if v[2]==k) for k in(1,2,3)},len(Y),[w for w,v in J.items() if v[2]==1])
