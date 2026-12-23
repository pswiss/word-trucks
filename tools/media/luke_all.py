# Records everything the game says in Luke's voice (Kokoro am_fenrir, pitched up 1.16). Usage: luke_all.py part parts [word ...]
exec(open("var.py").read().split("for w in sys.argv")[0])
import json,subprocess,os
sys.path.insert(0,"../sets");from sets import SETS
s=24000;P=1.16;O="out3/";m,n=int(sys.argv[1]),int(sys.argv[2]);only=sys.argv[3:]
def ff(a,af,f):
    t=f"/tmp/la{m}.wav";sf.write(t,a,s);subprocess.run(["ffmpeg","-v","error","-y","-i",t,"-af",af,"-ar",str(s),f],check=True);return sf.read(f)[0]
def clean(a): o=np.where(abs(a)>.012)[0];return a[max(0,o[0]-700):o[-1]+2000]
UP=f"asetrate={int(s*P)},aresample={s},atempo={1/P:.4f}";SLOW=f"rubberband=pitch={P}:tempo=0.5"
SAME={"deer":"dear","tow":"toe","sun":"son","red":"read","bee":"be","ant":"aunt","pea":"p","eye":"i","tie":"thai","wheel":"will","rose":"rows","hair":"hare","bear":"bare","plane":"plain","fir":"fur","web":"webb","cog":"cogg","hen":"hen","tire":"tyer","nose":"knows","pear":"pair","sea":"see","seal":"seal","whale":"wail","wave":"waive","bell":"belle","cook":"cook","pie":"pi","tools":"tools","hippo":"hippo","rim":"rim"}
def ok(x,w): return x==w or x==SAME.get(w) or x.replace(" ","")==w
W=sum(json.load(open("../groups.json")).values(),[])+"wet dog hot hat fat pig cat run bug hen bed the a is".split();T=json.load(open("../sents.json"))
for v in SETS.values():
    W+=list(v[3]);T=T+list(v[4])
    for t in v[4]: W+=t.split()
L={"l_hi":"Hi!","l_play_truck":"Let's play word trucks!","l_play_train":"Let's play word trains!"}
for v in("truck","train"):
    L[f"l_word_{v}"]=f"Touch the {v} with the word I say!";L[f"l_words_{v}"]=f"Touch the {v} with the words I say!";L[f"l_say_{v}"]=f"Say the word, and the {v} will go!"
J=[("L",k_,t) for k_,t in L.items()]+[("S","S_"+t.replace(" ","_"),t) for t in dict.fromkeys(T)]+[("W",w,w) for w in dict.fromkeys(W)]
DONE={(l.split()[0],re.sub(r"^\S+ \S+ (.*?) \|.*",r"\1",l.strip())) for l in open("done.log") if " | " in l} if os.path.exists("done.log") else set()
if not only: J=[j for j in J if (j[0],j[2]) not in DONE]
if only: J=[j for j in J if j[1] in only]
elif m==0: print(len(J),"recordings",flush=True)
V="am_fenrir"
for kind,f,t in J[m::n]:
    if kind!="W":
        want=re.sub(r"[^a-z ]","",t.lower());best=None
        for sp in((.95,.88,1.0) if kind=="L" else (.8,.72,.88)):
            a=ff(clean(k.create(t if kind=="L" else t[0].upper()+t[1:]+".",voice=V,speed=sp,lang="en-us")[0]),UP,O+f+".wav");x=asr(a)
            if best is None or x==want: best=(a,x)
            if x==want: break
        sf.write(O+f+".wav",best[0],s);print(kind,"OK" if best[1]==want else "??",t,"|",best[1],flush=True);continue
    best=None
    if t in("the","a"): tries=[("ðə wˈɜːd ɪz... "+{"the":"ðə","a":"ɐ"}[t]+".",.8,True)]
    else: tries=[(p.format(w=t,W=t.capitalize()),sp,False) for p in("The word is... {w}.","Look! {W}!","I can see the... {w}.") for sp in(.8,.92,.7)]+[(p.format(W=t.capitalize()),sp,False) for p in("{W}.","{W}!") for sp in(.75,.9)]
    for p,sp,ph in tries:
        a,_=k.create(p,voice=V,speed=sp,is_phonemes=True) if ph else k.create(p,voice=V,speed=sp,lang="en-us")
        c,g=(clean(a),True) if p in("{W}.".format(W=t.capitalize()),t.capitalize()+"!") else last(a)
        if not g and not ph: continue
        a2=ff(c,UP,O+f+".wav");x=asr(a2)
        if best is None or ok(x,t): best=(c,x)
        if ok(x,t): break
    c=best[0];ff(c,UP,O+f+".wav");b=ff(c,SLOW,O+f+"_slow.wav");print("W","OK" if ok(best[1],t) else "??",t,"|",best[1],round(len(c)/s,2),"slow",round(len(b)/s,2),asr(b),flush=True)
