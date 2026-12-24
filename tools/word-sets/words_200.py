CVC="sun van bus mud cab log dig red big mix fix man cat dog pig hen fox bug rat ram pup cub bat hat cap bag bed cup mug jug jar".split()
CVC="""sun van man fan can pan mud mug mop map mat mix men mom net nap
cab cat cap cub cup cut cop cot cog cob bus bug bun bat bag bed bib big bin box
dig dog dot dad pig pin pit pop pot pod pen pet gap red rag ram rat rim rip rod rug run
hat ham hen hit hop hot hug hut jam jet jog jug fin fix fog fox gas gum kid kit
leg lid lip log sad sip sit six sub tag tap ten top tub tug vet web wet wig win yam zip""".split()
FOUR="""duck sock lock rock neck pack kick jack bell doll hill ball wall ship shop chin chip fish dish bath moth
lamp camp jump bump dump pump ramp tent nest vest belt milk hand sand pond wind gift lift bolt mask desk fast tank sink wing ring king
crab frog flag sled step stop spin drum drip plug clap crib swim skid park
cake bike bone cone rope hose nose gate lake kite pipe tire tape star tree leaf seat jeep road load boat goat rain snow moon boot book nail barn farm horn corn fork bear gear door coat""".split()
if __name__=="__main__":
    print(len(CVC),len(set(CVC)),len(FOUR),len(set(FOUR)),[w for w in CVC if len(w)!=3 or w[1] not in "aeiou" or w[0] in "aeiou" or w[2] in "aeiouwy"],[w for w in FOUR if len(w)!=4])
