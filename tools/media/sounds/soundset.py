# The letter sounds. Usage: soundset.py 1|2|3
# 1: nemophones (CC0) as it comes. 2: the same, lowered towards Luke. 3: Buzzphonics (MIT).
# With 1 and 2, sh, ch and th come from Buzzphonics, and Luke says the vowel pairs himself, as whole sounds
import sys;SET=sys.argv[1];sys.argv=["x"]
from an import rd,N,Bz,f0
from kd import *
def trim(a):  # the sound itself: from its loudest point outwards, over gaps of up to 90 ms, without the quiet before and after
    n=240;e=np.array([np.sqrt((a[i:i+n]**2).mean()) for i in range(0,len(a)-n,n)]);on=np.where(e>e.max()*.07)[0];p=e.argmax();lo=hi=p
    for q in on[on<p][::-1]:
        if lo-q>9:break
        lo=q
    for q in on[on>p]:
        if q-hi>9:break
        hi=q
    a=a[max(0,lo*n-480):hi*n+n+1200].copy();a[:240]*=np.linspace(0,1,240);m=min(960,len(a)//4);a[-m:]*=np.linspace(1,0,m);return a
def lev(a,q=.1):
    w=abs(a)>abs(a).max()*.1;return a*min(q/np.sqrt((a[w]**2).mean()),.85/abs(a).max())
def shift(a,r=.82):
    sf.write("/tmp/z.wav",a,s);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/z.wav","-af",f"rubberband=pitch={r}:formant=shifted:transients=crisp","-ar",str(s),"/tmp/zo.wav"],check=True);return sf.read("/tmp/zo.wav")[0]
# Buzzphonics clips start with a rumble too low to hear, which confused the trimming
def buzz(k):return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",Bz+k+".m4a","-af","highpass=f=100,highpass=f=100","-ac","1","-ar","24000","-f","f32le","-"],capture_output=True).stdout,"float32").astype("float64")
VOW=dict(ee="ˈi.",oo="ˈu.",oa="ˈO.",ai="ˈA.",ar="ˈɑɹ.",ow="ˈW.");VOW["or"]="ˈɔɹ."
for k in "a b k d e f g h i j l m n o p qu r s t u v w x y z sh ch th ee oo oa ai ar or ow".split():
    if k=="ar" and SET=="3":continue # Luke says this one: see ar.py
    if SET=="3":a=buzz({"k":"c","oo":"ooo"}.get(k,k));src="buzz"
    elif k in("sh","ch","th"):
        a=buzz(k);src="buzz"
    elif k in VOW:a=up(say(VOW[k],speed=.7)[0],"/tmp/v.wav");src="luke"
    else:
        a=rd(N+k[0]+".wav");src="nemo"
        if SET=="2":a=shift(a)
    a=lev(trim(a),.08 if k in("s","sh","ch","f","th","h") else .1)
    sf.write(f"out/s_{k}.wav",a,s);print(k,src,round(len(a)/s,2),f0(a),end=" | ")
