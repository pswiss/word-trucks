# Second opinion on phrases, with the bigger recogniser; new takes at other speeds and pitch-safe punctuation
import sys;src=open("rec.py").read().split('V="am_fenrir"')[0];m=int(sys.argv[1]);sys.argv[2:3]=["4"]
exec(src.split('W=open')[0].replace('exec(open("var.py").read().split("for w in sys.argv")[0])','exec(open("var.py").read().split("for w in sys.argv")[0].replace("base.en","small.en"))'));V="am_fenrir"
D={"6":"six","10":"ten"};H=lambda a:" ".join(D.get(x,x) for x in re.sub(r"[^a-z0-9 ]","",raw(a).lower()).split())
def raw(a):
    n=np.zeros(s//2,"float32");st=r.create_stream();st.accept_waveform(s,np.concatenate([n,a.astype("float32"),n]));r.decode_stream(st);return st.result.text
T=[l.split("?? ")[1].split(" |")[0] for l in open("bad.txt") if l.startswith("S ")]
for t in T[m::4]:
    f=O+"S_"+t.replace(" ","_")+".wav";x=H(sf.read(f)[0])
    if x==t: print("OK now",t,flush=True);continue
    log=[x];hit=0
    for q in (t[0].upper()+t[1:]+".",t[0].upper()+t[1:]+"!","Look! "+t[0].upper()+t[1:]+"."):
        for sp in(.7,.8,.9,1.0):
            c=k.create(q,voice=V,speed=sp,lang="en-us")[0]
            if q[:4]=="Look":
                c,g=last(c)
                if not g: continue
            else: c=clean(c)
            a=ff(c,UP,O+f"S_t{m}.tmp.wav");x=H(a);log.append(x)
            if x==t: hit=1;break
        if hit: break
    if hit: sf.write(f,a,s)
    print("FIXED" if hit else "still",t,log[-1] if hit else log[:5],flush=True)
