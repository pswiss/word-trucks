import sys,os,json
sys.path[:0]=['.','..']
from themes import T;from letters import L
R="/path/to/source/luke-voice-3.3/recordings/"
has=lambda n:os.path.exists(f"../voice/out3/{n}.wav") or os.path.exists(f"../voice/raw/{n}.wav") or os.path.exists(R+n+".wav")
ph=sorted({p for v in [*T.values(),*L.values()] for p in v[3]});ws=sorted({w for v in [*T.values(),*L.values()] for w in v[2]}|{x for p in ph for x in p.split()})
np=[p for p in ph if not has("S_"+p.replace(" ","_"))];nw=[w for w in ws if not has(w) or not has(w+"_slow")]
json.dump(np,open("../voice/phr.json","w"));json.dump(nw,open("../voice/newwords.json","w"))
print(len(ph),len(np),"phrases to record;",len(nw),"words:",*nw)
