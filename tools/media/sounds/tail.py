# Luke's words that end in n or m closed with a little puff of air, which sounds like a d or t ("hend"). This fades the hum out before the puff.
# The length stays the same (silence instead), so the timing of the slow words doesn't move. Usage: tail.py [write]
import soundfile as sf,numpy as np,glob,os,re,sys
W="write" in sys.argv;I="out3/";O="out4/";os.makedirs(O,exist_ok=True)
# the parts of words, pictures' words and lines from ../snd that end the same way
exec(re.search(r'SYL="{3}[\s\S]*?"{3}',open("../snd/table.py").read()).group(0))
EXTRA=[f"{l.split()[0]}_{i}" for l in SYL.split("\n") for i,p in enumerate(l.split()[3].split("/")) if p[-1] in "nmŋ"]+["p_queen","l_g_cars","l_gs_word","l_gs_let"]
def env(a,s,h=.005,w=.015):
    k=int(h*s);m=int(w*s);p=np.pad(a,(m//2,m));return np.array([np.sqrt((p[i:i+m]**2).mean()) for i in range(0,len(a),k)])
def low(a,s,f=450): # only the hum: the puff has almost nothing this low
    S=np.fft.rfft(a);q=np.fft.rfftfreq(len(a),1/s);return np.fft.irfft(S*(1/(1+(q/f)**8))*(q>70),len(a))
def fix(a,s,slow=False):
    g=env(low(a,s),s);t0=np.where(g>.05*g.max())[0][-1];m=16 if slow else 8;hum=np.median(g[max(0,t0-3*m):max(1,t0-m)])
    t=np.where(g>max(.4*hum,.03*g.max()))[0][-1];e=env(a,s);e=e/e.max() # the hum's last loud moment
    r=e[t:];i=np.argmin(r[:max(4,len(r)*2//3)]);puff=r[i:].max() # the puff after it
    k=int(.005*s);end=min(len(a),t*k+int(.015*s));n=int((.1 if slow else .05)*s);b=a.copy();st=max(0,end-n)
    b[st:end]*=.5+.5*np.cos(np.linspace(0,np.pi,end-st));b[end:]=0
    return b,dict(end=round(end/s,3),len=round(len(a)/s,3),dip=round(float(r[i]),3),puff=round(float(puff),3))
if __name__=="__main__":
    F=sorted(glob.glob(I+"*.wav"))+[f"../snd/out/{n}.wav" for n in EXTRA]
    for f in F:
        n=os.path.basename(f)[:-4];slow=n.endswith("_slow");w=n[:-5] if slow else n;last=w.split("_")[-1]
        if n not in EXTRA and (n.startswith("l_") or not re.search(r"(n|ne|m|me|ng|mb)$",last)):continue
        a,s=sf.read(f);b,q=fix(a,s,slow);print(n,q)
        if W:sf.write(O+n+".wav",b,s)
