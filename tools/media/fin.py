import sys,subprocess,soundfile as sf
import importlib.util
src=open("var.py").read().split("for w in sys.argv")[0];exec(src)
for w in sys.argv[1:]:
    if w=="U":
        for i,t in enumerate(["Uh-oh!","Uh oh!","Uh oh. Hee hee!","Whoopsie! Uh oh!"]):
            for v in("am_puck","am_michael"):
                a,s=k.create(t,voice=v,speed=.95,lang="en-us");o=np.where(abs(a)>.012)[0];a=a[max(0,o[0]-900):o[-1]+2400];sf.write(f"v/uh{i}_{v}.wav",a,s);print("uh",i,v,round(len(a)/s,2),asr(a),flush=True)
        continue
    a,s=k.create(f"The word is... {w}.",voice="af_heart",speed=.8,lang="en-us");c,g=last(a)
    sf.write(f"out/{w}.wav",c,s)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"out/{w}.wav","-af","atempo=0.5","-ar","24000",f"out/{w}_slow.wav"],check=True)
    b,_=sf.read(f"out/{w}_slow.wav");print(w,g,round(len(c)/s,2),asr(c),"| slow",round(len(b)/s,2),asr(b),flush=True)
