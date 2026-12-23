# Luke names each game as it opens. The two Say games also need a grown-up
exec(open("letters.py").read().split("def rb(")[0]);exec("def line("+open("letters.py").read().split("def line(")[1].split("\nfor v in")[0])
for k,t in {"word":"Find the word","sent":"Find the sentence","cars":"Sound train","build":"Build the word","let":"Find the letter"}.items():line("l_g_"+k,f"Let's play {t}!")
for k,t in {"word":"Say the word","let":"Say the letter"}.items():line("l_gs_"+k,f"Let's play {t}! We need a grown-up for this game.")
