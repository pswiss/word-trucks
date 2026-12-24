# Second opinion from a bigger recogniser; tries text and phoneme versions
import sys;src=open("rec.py").read().split('V="am_fenrir"')[0];m=int(sys.argv[1]);sys.argv[2:3]=["4"];exec(src.split('W=open')[0].replace('exec(open("var.py").read().split("for w in sys.argv")[0])','exec(open("var.py").read().split("for w in sys.argv")[0].replace("base.en","small.en"))'));V="am_fenrir"
_t=open("/path/to/source/make/tail.py").read();exec(_t[_t.index("def env"):_t.index("if __name__")])
R=O;O="raw/"
_f=fix
def fix(a,s,slow=False): return _f(a,s,slow) if w[-1] in "nm" else (a,0)
def hear(a):
    a=fix(a,s)[0]
    n=np.zeros(s//2,"float32");st=r.create_stream();st.accept_waveform(s,np.concatenate([n,a.astype("float32"),n]));r.decode_stream(st);return re.sub(r"[^a-z0-9 ]","",st.result.text.lower()).strip().replace("10","ten").replace("6","six")
X=[x.split("=") for x in sys.argv[3:]]
for w,ph in X:
    cur=sf.read(O+w+".wav")[0];x=hear(cur);log=[x];hit=ok(x,w) or x==w
    if hit: print(w,"CURRENT OK",flush=True);continue
    for t,p in [(f"{w.capitalize()}.",0),(f"{ph}.",1),(f"The word is... {w}.",0),(f"ðə wˈɜɹd ɪz… {ph}.",1),(f"{ph[:-1]}ː{ph[-1]}.",1),(f"ɐ… {ph}.",1),(f"{ph}!",1)]:
        for sp in(.75,.9):
            a,_=k.create(t,voice=V,speed=sp,**({"is_phonemes":True} if p else {"lang":"en-us"}));c,g=last(a) if "..." in t or "…" in t else (clean(a),True)
            if not g: continue
            x=hear(ff(c,UP,O+w+".t.wav"));log.append(x)
            if x==w or ok(x,w): hit=1;break
        if hit: break
    if hit: ff(c,UP,O+w+".wav");ff(c,SLOW,O+w+"_slow.wav")
    print(w,"FIXED" if hit else "still",log,flush=True)
