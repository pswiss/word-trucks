import sys;sys.argv=["x"]
src=open("letters.py").read();i=src.index("def rb(");j=src.index("def line(");k=src.index("for v in(");exec(src[:i]+src[j:k])
line("l_build","Put the train cars in order, and make the word I say!")
