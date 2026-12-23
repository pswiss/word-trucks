# More tries for the words that speech recognition misheard in Luke's voice
src=open("luke_all.py").read().split("V=\"am_fenrir\"")[0].replace('int(sys.argv[1]),int(sys.argv[2])','int(sys.argv[1]),4');exec(src);V="am_fenrir"
X={"hen":"hˈɛn","chick":"ʧˈɪk","ant":"ˈænt","bear":"bˈɛɹ","squid":"skwˈɪd","cricket":"kɹˈɪkɪt","bee":"bˈi","the":"ðə"}
S={"the hen can run":"ðə hˈɛn kæn ɹˈʌn","a hot sun":"ɐ hˈɑt sˈʌn","the hen and the chick":"ðə hˈɛn ænd ðə ʧˈɪk"}
Q=[(w,1) for w in X]+[(w,0) for w in S]
for w,one in Q[m::4]:
    done=False;alt=None
    ph=X.get(w) or S[w]
    T=[(f"ðə wˈɜɹd ɪz… {ph}.",1),(f"ˈI kæn sˈi ðə… {ph}!",1),(f"{ph}.",0),(f"{ph}!",0),(f"lˈʊk! {ph}!",1),(f"jˈɛs, {ph}.",1)] if one else [(f"{ph}.",0),(f"{ph}!",0),(f"lˈʊk! {ph}.",1)]
    for t,tail in T:
        for sp in(.65,.75,.85,.95):
            a,_=k.create(t,voice=V,speed=sp,is_phonemes=True)
            c,g=last(a) if tail else (clean(a),True)
            if not g: continue
            f=O+(w if one else "S_"+w.replace(" ","_"))+".try.wav";a2=ff(c,UP,f);x=asr(a2)
            if one: hit=ok(x,w) or (w=="the" and x in("the","thuh","duh"))
            else: hit=x==w
            if hit: done=True;break
        if done: break
    if done:
        os.replace(f,f.replace(".try",""))
        if one: ff(c,SLOW,O+w+"_slow.wav")
    else: os.remove(f)
    print(w,"FIXED" if done else "still",x,t,sp,flush=True)
