# How each word is built. "sh:ʃ i:ˈɪ p" is one car per sound: the letters on the car, then the sounds they make in that word (left out when it is the usual one).
# The sound a car says on its own comes from SOUND, by its letters
SOUNDS={"m":"m","n":"n","s":"s","f":"f","v":"v","l":"l","r":"ɹ","sh":"ʃ","th":"θ","h":"h","w":"w","b":"b","d":"d","g":"ɡ","p":"p","t":"t","k":"k","j":"ʤ","ch":"ʧ","x":"ks","qu":"kw",
 "a":"æ","e":"ɛ","i":"ɪ","o":"ɑ","u":"ʌ","ee":"i","oo":"u","oa":"O","ai":"A","ar":"ɑɹ","or":"ɔɹ","ow":"W"}
SAME={"ck":"k","c":"k","ll":"l","gg":"g","ss":"s","wh":"w","ou":"ow","ew":"oo","ea":"ee"}
VOW=set("æɛɪɑʌiuOAWɔ")
WORDS="""up in on van man mud nut sun gas mix log cog red big dig rim can cab bus fix
j|a|ck p|u|m|p p|l|u|g t|r|u|ck d|r|i|ll b|e|l|t l|i|f|t b|r|u|sh c|l|a|m|p c|ar wh|ee|l s|c|r|ew
pig hen dog cat ram d|u|ck g|oa|t ch|i|ck sh|ee|p ox c|ow fox bat f|r|o|g bug ant b|ee web t|r|ee l|ea|f s|n|ai|l e|gg c|or|n m|i|l|k
hat cap bag s|o|ck b|oo|t c|oa|t d|r|e|ss s|c|ar|f leg ar|m l|i|p|s h|a|n|d t|oo|th bed cup tub b|e|ll c|l|o|ck s|p|oo|n b|r|oo|m box pen
jet b|oa|t sh|i|p s|l|e|d t|r|ai|n t|r|a|m f|o|g m|oo|n r|ai|n s|t|ar s|t|or|m c|l|ou|d w|i|n|d c|r|a|b f|i|sh sh|e|ll sh|ar|k s|h|r|i|m|p""".replace("s|h|r|i|m|p","sh|r|i|m|p").split()
# word: letters | sounds of the whole word, split at the same places | sounds of each part said alone, where they differ
SYL="""hammer ham/mer hˈæm/əɹ hˈæm/mˌəɹ
digger dig/ger dˈɪɡ/əɹ dˈɪɡ/ɡˌəɹ
ladder lad/der lˈæ/dəɹ lˈæd/dˌəɹ
bucket buck/et bˈʌk/ɪt bˈʌk/ˈɪt
tractor trac/tor tɹˈæk/təɹ tɹˈæk/tˌəɹ
engine en/gine ˈɛn/ʤən ˈɛn/ʤˈɪn
battery bat/ter/y bˈæ/təɹ/i bˈæt/tˌəɹ/ˈi
bulldozer bull/doz/er bˈʊl/dˌOz/əɹ bˈʊl/dˈOz/ˌəɹ
turkey tur/key tˈɜɹ/ki tˈɜɹ/kˈi
zebra ze/bra zˈi/bɹə zˈi/bɹˈʌ
tiger ti/ger tˈI/ɡəɹ tˈI/ɡˌəɹ
panda pan/da pˈæn/də pˈæn/dˈʌ
hippo hip/po hˈɪ/pO hˈɪp/pˈO
camel cam/el kˈæm/əl kˈæm/ˈʌl
monkey mon/key mˈʌŋ/ki mˈʌŋ/kˈi
koala ko/a/la kO/ˈɑ/lə kˈO/ˈɑ/lˈʌ
parrot par/rot pˈɛɹ/ət pˈɛɹ/ɹˈʌt
spider spi/der spˈI/dəɹ spˈI/dˌəɹ
flower flow/er flˈW/əɹ flˈW/ˌəɹ
cricket crick/et kɹˈɪk/ɪt kɹˈɪk/ˈɪt
mushroom mush/room mˈʌʃ/ɹum mˈʌʃ/ɹˈum
apple ap/ple ˈæp/əl ˈæp/pˈʌl
pizza piz/za pˈit/sə pˈit/sˈʌ
lemon lem/on lˈɛm/ən lˈɛm/ˈʌn
banana ba/nan/a bə/nˈæn/ə bˈʌ/nˈæn/ˈʌ
carrot car/rot kˈæɹ/ət kˈæɹ/ɹˈʌt
cookie cook/ie kˈʊk/i kˈʊk/ˈi
glasses glass/es ɡlˈæs/ɪz ɡlˈæs/ˈɪz
mirror mir/ror mˈɪɹ/əɹ mˈɪɹ/ɹˌəɹ
canoe ca/noe kə/nˈu kˈʌ/nˈu
rocket rock/et ɹˈɑk/ɪt ɹˈɑk/ˈɪt
scooter scoot/er skˈuT/əɹ skˈut/ˌəɹ
ambulance am/bu/lance ˈæm/bjə/ləns ˈæm/bjˈu/lˈɛns
rainbow rain/bow ɹˈAn/bˌO ɹˈAn/bˈO
planet plan/et plˈæn/ɪt plˈæn/ˈɪt
snowman snow/man snˈO/mˌæn snˈO/mˈæn
turtle tur/tle tˈɜɹ/Təl tˈɜɹ/tˈʌl
octopus oc/to/pus ˈɑk/tə/pˌʊs ˈɑk/tˈu/pˈʊs
dolphin dol/phin dˈɑl/fɪn dˈɑl/fˈɪn
lobster lob/ster lˈɑb/stəɹ lˈɑb/stˌəɹ
penguin pen/guin pˈɛŋ/ɡwɪn pˈɛŋ/ɡwˈɪn"""
def parts(x):
    p=x.split("|") if "|" in x else list(x);return "".join(p),p
def sid(g): return SAME.get(g,g)
def phon(p):
    out=[];st=False
    for g in p:
        q=SOUNDS[sid(g)]
        if q[0] in VOW and not st:q="ˈ"+q;st=True
        out.append(q)
    return out
