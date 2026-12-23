# The title tune. Written for this game, note by note, and played by simple instruments made in code
import numpy as np,soundfile as sf,subprocess,base64
s=32000;bpm=116;b=60/bpm;BARS=16;L=int(round(BARS*4*b*s));mix=np.zeros(L);rng=np.random.default_rng(7)
N={n:i for i,n in enumerate("C C# D D# E F F# G G# A A# B".split())}
hz=lambda n:440*2**((N[n[:-1]]+12*(int(n[-1])+1)-69)/12)
def put(y,beat,g):
    i=(int(beat*b*s)+np.arange(len(y)))%L;np.add.at(mix,i,y*g)      # wraps round, so the loop has no seam
def mar(f,d=.55):
    t=np.arange(int(d*s))/s;return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*22)+.12*np.sin(2*np.pi*9.5*f*t)*np.exp(-t*50))*np.minimum(1,t/.003)
def bell(f,d=1.1):
    t=np.arange(int(d*s))/s;return (np.sin(2*np.pi*f*t)*np.exp(-t*4)+.3*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*9))*np.minimum(1,t/.002)
def pluck(f,d=.5,damp=.985,soft=.5):
    n=int(s/f);buf=rng.uniform(-1,1,n);buf=soft*np.roll(buf,1)+(1-soft)*buf;m=int(d*s);o=np.empty(m)
    for i in range(0,m,n): k=min(n,m-i);o[i:i+k]=buf[:k];buf=damp*.5*(buf+np.roll(buf,1))
    return o*np.minimum(1,(d-np.arange(m)/s)/.05)
def bass(f,d=.42):
    t=np.arange(int(d*s))/s;return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.03)
def shk(d=.05):
    t=np.arange(int(d*s))/s;x=rng.normal(size=len(t));return (x-np.convolve(x,np.ones(5)/5,'same'))*np.exp(-t*70)
def tok(f):
    t=np.arange(int(.06*s))/s;return np.sin(2*np.pi*f*t)*np.exp(-t*75)
CH=dict(C=("C2","G2","G3 C4 E4"),Am=("A2","E2","A3 C4 E4"),F=("F2","C2","A3 C4 F4"),G=("G2","D2","G3 B3 D4"),Em=("E2","B2","G3 B3 E4"),Dm=("D2","A2","A3 D4 F4"))
prog="C F C G Am F G C F C Dm G Am Em F G".split()
# (beat in the bar, note, length) for each bar
mel=["0:G4 .5:E4 1:G4 1.5:C5 2.5:A4 3:G4","0:A4 .5:C5 1.5:A4 2:F4 3:A4","0:G4 1:E4 1.5:G4 2:E5 3:D5","0:D5 .5:B4 1.5:G4 2.5:A4 3:B4",
"0:C5 .5:C5 1:E5 2:C5 2.5:A4 3:E4","0:F4 .5:A4 1:C5 2:D5 3:C5","0:B4 .5:D5 1.5:B4 2:G4 2.5:A4 3:B4","0:C5 1:G4 1.5:E4 2:C5",
"0:A4 1:C5 1.5:F5 2.5:E5 3:C5","0:G4 .5:C5 1:E5 2.5:D5 3:C5","0:F5 .5:E5 1:D5 2:A4 3:D5","0:B4 1:D5 1.5:G5 2.5:F5 3:D5",
"0:E5 .5:C5 1.5:A4 2:E5 3:C5","0:B4 .5:G4 1:B4 2:E5 3:B4","0:A4 .5:C5 1:F5 2:E5 2.5:D5 3:C5","0:B4 .5:C5 1:D5 2:G4"]
for i,c in enumerate(prog):
    B=i*4;lo,al,tri=CH[c];put(bass(hz(lo)),B,.34);put(bass(hz(al)),B+2,.28)
    for q in(1,2.5,3): 
        for k,n in enumerate(tri.split()): put(pluck(hz(n),.42 if q!=2.5 else .22),B+q+k*.018,.10)
    for q in range(8): put(shk(),B+q/2+(.03 if q%2 else 0),.05 if q%2 else .028)
    put(tok(900),B+1,.09);put(tok(720),B+3,.09)
    for x in mel[i].split():
        q,n=x.split(":");put(mar(hz(n)),B+float(q),.30)
        if i>=8: put(bell(hz(n)*2),B+float(q),.035)
mix/=abs(mix).max();mix=np.tanh(mix*1.25)*.72
wav=np.concatenate([mix[-int(.2*s):],mix,mix[:int(.4*s)]]);sf.write("out/music.wav",wav,s)
subprocess.run("ffmpeg -v error -y -i out/music.wav -ac 1 -b:a 72k out/music.mp3".split(),check=True)
d=open("out/music.mp3","rb").read();open("../site/music.js","w").write('// The title tune, written for this game (CC0). It repeats exactly every "loop" seconds\nconst MUSIC={loop:%.6f,mp3:"%s"};\n'%(L/s,base64.b64encode(d).decode()))
print("loop",round(L/s,3),"KB",len(d)//1024,"rms",round(float(np.sqrt((mix**2).mean())),3),"seam",abs(mix[0]-mix[-1]).round(3))
