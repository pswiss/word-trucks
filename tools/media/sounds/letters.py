# The letter games: the last three sounds (y, z, qu), Luke's lines, and a word for each letter that isn't already in the game
import sys;sys.argv=["x"]
from kd import *;import sherpa_onnx
exec(open("chk.py").read().split("import sherpa_onnx")[1].split("for x in WORDS")[0])
def rb(z,t):
    sf.write("/tmp/cz.wav",z,s);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/cz.wav","-af",f"rubberband=tempo={max(.1,min(1,t)):.3f}:transients=smooth","-ar",str(s),"/tmp/co.wav"],check=True);return sf.read("/tmp/co.wav")[0]
def save(k,b,i0,o0):
    b=b-b.mean();b[:i0]*=np.linspace(0,1,i0);b[-o0:]*=np.linspace(1,0,o0);w=abs(b)>abs(b).max()*.1;b*=min(.11/np.sqrt((b[w]**2).mean()),.85/abs(b).max());sf.write(f"out/s_{k}.wav",b,s);print(k,round(len(b)/s,2))
Q=1800 # sounds start about 75 ms before the lengths say
def word(p,sp=.8):
    a,e,_,_=say(p,speed=sp);return up(a,"/tmp/w.wav"),e
a,e=word("zˈɪp.",.7);x,y=max(0,e[0][0]-Q),e[0][1]-Q;L=y-x;save("z",rb(a[x+int(.25*L):y-int(.15*L)],.6*L/s/.55),1200,3200)
a,e=word("jˈæk.");x=max(0,e[0][0]-Q);save("y",a[x:e[0][1]-Q+80*24].copy(),200,1200)
a,e=word("kwˈin.");x=max(0,e[0][0]-Q);on=x+np.where(abs(a[x:])>abs(a).max()*.02)[0][0]-120;save("qu",a[max(0,on):e[1][1]-Q+45*24].copy(),40,1000)
def line(f,t,sps=(.95,.88,1.0)):
    for sp in sps:
        a=K.create(t,voice="am_fenrir",speed=sp,lang="en-us")[0];o=np.where(abs(a)>.012)[0];b=up(a[max(0,o[0]-700):o[-1]+2000],f"out/{f}.wav");x=asr(b)
        if re.sub("[^a-z]","",x.lower())==re.sub("[^a-z]","",t.lower()):break
    print(f,sp,x)
for v in("truck","train"):
    line("l_let_"+v,f"Touch the {v} with the sound I make!");line("l_slet_"+v,f"Say the sound, and the {v} will go!")
WORDS_="ant apple cat dog egg engine fox goat hat jet kite log man net ox octopus pig rain umbrella vest web box yo-yo yellow zebra zoo queen ship sheep chick cheese thumb bath bee tree moon spoon goat boat corn fork cow owl nose".split()
import os
for w in dict.fromkeys(WORDS_):
    if os.path.exists(f"../tts/out3/{w}.wav"):continue
    line("p_"+w,w.replace("-"," ").capitalize()+".",(.85,.75,.95))
