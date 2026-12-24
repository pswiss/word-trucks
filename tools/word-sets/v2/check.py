import sys,re,json,os,glob
sys.path[:0]=['.','..']
from themes import T;from letters import L;import phrases as OP
LIT=set("a an the is has can and at it up on in for to its long".split());let=set(sum((v[2] for v in L.values()),[]))
old=[p for v in OP.SETS.values() for p in v[3]]
allp={}
for k,(n,ic,w,p) in T.items():
    if len(w)!=40 or len(set(w))!=40 or len(set(p))!=40 or len(p)!=40: print(k,len(w),len(set(w)),'phr',len(p),len(set(p)),[x for x in w if w.count(x)>1])
    for x in p:
        if x in allp and allp[x]!=k: print('dup',x,allp[x],k)
        allp[x]=k
        if not re.fullmatch(r"[a-z]{1,10}( [a-z]{1,10}){2,6}",x) or len(x)>41: print('bad',x)
    o=set(T[k[:-1]+('1' if k[-1]=='2' else '2')][2])
    if o&set(w):print(k,'both halves',o&set(w))
    if k[-1]=='1':
        for x in p:
            h=[y for y in x.split() if y in o or len(y)>5]
            if h: print('hard in 1:',k,x,h)
    else:
        for x in p:
            if not set(x.split())&set(w): print('no own word in 2:',k,x)
print("ok")
