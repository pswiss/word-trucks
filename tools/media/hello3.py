exec(open("var.py").read().split("for w in sys.argv")[0])
import subprocess
s=24000
def clean(a): o=np.where(abs(a)>.012)[0];return a[max(0,o[0]-900):o[-1]+2400]
for t,f in(("Hi! Touch the train with the word I say!","hello_wt"),("Hi! Touch the truck with the words I say!","hello_st"),("Say the word, and the train will go!","sayhello_t")):
    a,_=k.create(t,voice="am_fenrir",speed=.85,lang="en-us");sf.write("/tmp/h3.wav",clean(a),s);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/h3.wav","-af",f"asetrate={int(s*1.16)},aresample={s},atempo=0.78",f"out/{f}.wav"],check=True);b,_=sf.read(f"out/{f}.wav");print(t,round(len(b)/s,2),asr(b))
