exec(open("pack.py").read().split("SINGLE=")[0].replace('if k!="qu":','if k not in("qu","y","z"):'))
import re,os
for k in("y","z","qu","ng","igh","oi","uu"):A["s_"+k]=mp3(f"out/s_{k}.wav")
for v in("truck","train"):
    for l in("l_let_","l_slet_"):A[l+v]=mp3(f"out/{l}{v}.wav")
for w in "ant apple bat cat dog duck egg fox fish goat hat hen jet kite lion leaf moon nose ox octopus pig panda rain rocket tiger umbrella web box yo-yo zebra queen ship sheep chick cheese thumb tooth bee tree spoon train boat star corn fork cow".split():
    f=f"out/p_{w}.wav";A["p_"+w]=mp3(f if os.path.exists(f) else f"../tts/out3/{w}.wav")
A["l_build"]=mp3("out/l_build.wav")
for k in("g_word","g_sent","g_cars","g_build","g_let","gs_word","gs_let"):A["l_"+k]=mp3(f"out/l_{k}.wav")
p="../site/sounds.js";t=open(p).read();i=t.index("Object.assign(AUDIO,")
t=t[:i].replace("y_ a syllable\n","y_ a syllable, p_ a word that shows a letter\n")+"Object.assign(AUDIO,"+json.dumps(A,indent=0)+");\n";open(p,"w").write(t);print(len(A),len(t))
