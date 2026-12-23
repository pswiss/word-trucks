import subprocess,numpy as np,glob,os
def rd(f):return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","24000","-f","f32le","-"],capture_output=True).stdout,"float32").astype("float64")
def f0(a):
    r=[]
    for i in range(0,len(a)-1200,480):
        x=a[i:i+1200]*np.hanning(1200)
        if abs(x).max()<.02:continue
        c=np.correlate(x,x,"full")[1199:];p=c[60:300].argmax()+60
        if c[p]>.6*c[0]:r.append(24000/p)
    return round(float(np.median(r))) if r else None
N="/path/to/tavinathanson/nemophones/sounds/en-us/marin/";Bz="/path/to/hellodeborahuk/buzzphonics/public/sounds/"
if __name__=="__main__":
    for k in "abcdefghijklmnopqrstuvwxyz":
        a=rd(N+k+".wav");bf=Bz+{"q":"qu","k":"c"}.get(k,k)+".m4a";b=rd(bf) if os.path.exists(bf) else np.zeros(1);print(k,round(len(a)/24000,2),f0(a),"| buzz",round(len(b)/24000,2),f0(b))
    for k in("sh","ch","th","ee","oo","ai","oa","ar","or","ow"):b=rd(Bz+k+".m4a");print(k,round(len(b)/24000,2),f0(b))
    for w in("man","sun","log"):print("luke",w,f0(rd(f"/path/to/work/tts/out3/{w}.wav")))
