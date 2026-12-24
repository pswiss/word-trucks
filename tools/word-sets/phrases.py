# Phrases for the three and four letter sets. Every word of a set is in at least one phrase of that set; words + phrases stay within the game's 80 per set.
from words_200 import *
A=[w for w in CVC if w[0] in "msfnrlvzwh"];B=[w for w in CVC if w not in A]
MOVE="wing ring king tank sink bath moth wind fast ball wall bolt park".split();i=FOUR.index("cake")
C=[w for w in FOUR[:i] if w not in MOVE];D=[w for w in FOUR if w not in C]
s=lambda t:[x.strip() for x in t.strip().split("\n")]
PA=s("""the fox is on the log
a rat on the rug
the ram has a hat
a hen in the hut
the man can fix the van
the vet has a mop
a red fan
mud on the mat
the men run and win
mom has a map
the sun is hot
the sub is wet
the fox has a nap
a hen in the net
a lid on the mug
the van hit the mud
the ram can hop
a hug for mom
a rip in the rag
a web on the rim
a fin in the fog
the man has a rod
mud on the leg
the lip is red
the sad man has a wig
sit and sip
six men in a van
the van can zip
the rat has ham
mix the mud""")
PB=s("""the cat is in the cab
the cub has a cup
the cop has a cap
the dog can dig a pit
the pig is in the tub
a bug on the bun
a big bus
jam in the pan
a can in the bin
the kid has a bib
dad can jog
the bat is on the bed
a cob in the pot
a tag on the bag
a pin can pop it
the kid has gum
a pen in the box
the cat is on top
a big tug
the jet has gas
a cog in the kit
cut the yam
the dog is on the cot
a dot on the jug
a ten on the bus
a big gap
pet the dog
a pod in the pan
the tap is on""")
PC=s("""the duck is on the pond
a sock on the rock
a lock on the shop
the pack is on the desk
the frog can kick
the jack can lift it
a bell on the sled
the doll is in the crib
a flag on the hill
the crab is on the ship
milk on the chin
a chip in the dish
the fish can swim
a lamp in the tent
the frog can jump
a bump on the ramp
dump the sand
the pump can drip
a duck in the nest
a belt on the vest
a hand on the gift
the frog has a mask
stop at the camp
step on the rock
the drum can spin
clap for the duck
skid in the sand
the lamp has a plug
a long neck""")
PD=s("""the goat is in the barn
the bear has a cake
a boat on the lake
a kite in the tree
the jeep is on the road
the king has a ring
a ball on the nose
a cone at the gate
a rope on the tire
a star on the door
corn on the farm
a fork in the corn
a nail in the wall
tape on the pipe
rain on the leaf
snow on the bike
the moon is up
a moth on the coat
a boot in the sink
the tank has a hose
the bear has a bone
a bolt in the gear
the jeep has a horn
a big load
the jeep is fast
a leaf in the wind
the bear has a bath
the moth has a wing
park the jeep
the book is on the seat""")
SETS={"three-letters-1":("Three letters 1","🚚",A,PA),"three-letters-2":("Three letters 2","🚛",B,PB),"four-letters-1":("Four letters 1","🚜",C,PC),"four-letters-2":("Four letters 2","🚒",D,PD)}
if __name__=="__main__":
    import re
    allp=[]
    for k,(n,_,W,P) in SETS.items():
        u={x for p in P for x in p.split()};allp+=P
        print(k,len(W),len(P),len(W)+len(P),"no phrase:",[w for w in W if w not in u],"bad:",[p for p in P if not re.fullmatch(r"[a-z]{1,10}( [a-z]{1,10}){2,6}",p) or len(p)>=42],"little words:",sorted(u-set(W)))
    print(len(allp),len(set(allp)))
