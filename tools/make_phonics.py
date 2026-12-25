"""Writes game/phonics.js: how the words of the game sound, so that words that sound alike are never offered together,
and which sound each letter makes, for the help in Say the word.
Run from the repo's top folder after adding words. Reads the word sets, the built-in words and voice/names.txt (CMUdict)."""
import glob, json, re

words = set()
for path in glob.glob("sets/*.json") + glob.glob("game/sets/*.json"):
    data = json.load(open(path))
    for one in data.get("sets", [data]) if isinstance(data, dict) else []:
        words |= {x["word"] for x in one.get("words", []) if " " not in x["word"]}
words |= set(re.findall(r'^\s*"?([a-z]+)"?\s*:\s*\{', open("game/words.js").read(), re.M))
shown = set(words)
bank = open("game/lists.js").read()
bank = bank[bank.index("const BANK=("):bank.index(".split(' ')")]
words |= set(" ".join(re.findall(r"'([^']*)'", bank)).split())
sound = dict(l.rstrip("\n").split(" ")[:2] for l in open("game/voice/names.txt", encoding="utf8") if " " in l)
sound.update(wind="wˈɪnd", bow="bˈO")  # the wind that blows, and the bow with a ribbon, not the other two
known = {w: re.sub("[ˈˌ]", "", sound[w]) for w in sorted(words) if w in sound}
print(len(known), "words. Not in the dictionary:", ", ".join(sorted(words - set(known))) or "none")

# Letters, their sound, and its recording (s_...). Longer spellings come first. "a_e" is a long vowel with a silent e after the next letter
CLIP = [("igh", "I", "igh"), ("tch", "ʧ", "ch"), ("sh", "ʃ", "sh"), ("ch", "ʧ", "ch"), ("th", "θ", "th"), ("ph", "f", "f"), ("wh", "w", "w"),
        ("ck", "k", "k"), ("ng", "ŋ", "ng"), ("qu", "kw", "qu"), ("kn", "n", "n"), ("wr", "ɹ", "r"), ("mb", "m", "m"),
        ("ai", "A", "ai"), ("ay", "A", "ai"), ("ee", "i", "ee"), ("ea", "i", "ee"), ("ie", "I", "igh"), ("oa", "O", "oa"), ("ow", "O", "oa"),
        ("ow", "W", "ow"), ("ou", "W", "ow"), ("oo", "u", "oo"), ("oo", "ʊ", "uu"), ("ou", "u", "oo"), ("oe", "O", "oa"), ("oe", "u", "oo"),
        ("oi", "Y", "oi"), ("oy", "Y", "oi"), ("ar", "ɑɹ", "ar"), ("or", "ɔɹ", "or"), ("oor", "ɔɹ", "or"), ("ea", "ɛ", "e"), ("se", "s", "s"), ("se", "z", "z"), ("ce", "s", "s"),
        ("x", "ks", "x"), ("a", "æ", "a"), ("e", "ɛ", "e"), ("i", "ɪ", "i"), ("o", "ɑ", "o"), ("o", "ɔ", "o"), ("u", "ʌ", "u"), ("u", "ʊ", "uu"),
        ("e", "i", "ee"), ("o", "O", "oa"), ("i", "I", "igh"), ("y", "I", "igh"), ("y", "i", "ee"), ("a", "A", "ai"),
        ("c", "k", "k"), ("g", "ɡ", "g"), ("j", "ʤ", "j"), ("r", "ɹ", "r"), ("y", "j", "y"), ("s", "z", "z"), ("n", "ŋ", "ng")]
CLIP += [(c, c, c) for c in "bdfhklmnpstvwz"] + [(c * 2, p, k) for c, p, k in [(c, c, c) for c in "bdflmnpstz"] + [("g", "ɡ", "g"), ("r", "ɹ", "r")]]
CLIP.sort(key=lambda c: -len(c[0]))
SILENT = {"A": ("a", "ai"), "I": ("i", "igh"), "O": ("o", "oa"), "u": ("u", "oo"), "i": ("e", "ee")}


def split(letters, sounds):
    """[(letters, recording)], or None when some sound has no recording"""
    if not letters:
        return [] if not sounds else None
    if not sounds:
        return None
    vowel = SILENT.get(sounds[0])
    if vowel and letters[0] == vowel[0] and len(letters) > 2 and letters[-1] == "e" and letters[1] not in "aeiou":
        rest = split(letters[1:-1], sounds[1:])
        if rest and len(rest) == 1:
            return [(letters[0], vowel[1]), (rest[0][0] + "e", rest[0][1])]
    for spelling, sound, clip in CLIP:
        if spelling in ("se", "ce") and letters != spelling or (spelling, sound) == ("ea", "ɛ") and letters.startswith("ear"):
            continue
        if letters.startswith(spelling) and sounds.startswith(sound):
            rest = split(letters[len(spelling):], sounds[len(sound):])
            if rest is not None:
                return [(spelling, clip)] + rest
    return None


known_splits = {w: split(w, p) for w, p in known.items()}
parts = {w: q for w, q in known_splits.items() if q and 1 < len(q) < 7 and w in shown}
print(len(parts), "of", len(shown), "words have a recording for every sound")
open("game/phonics.js", "w").write("""// Which words sound too much alike to be offered together, such as "hem" and "hen". Pairs such as "map" and "man" are fine.
// PHON is how each word sounds, from CMUdict. Written by tools/make_phonics.py
const PHON=""" + json.dumps(" ".join(f"{w}:{p}" for w, p in known.items()), ensure_ascii=False) + """;
// The letters of a word that make one sound together, and the recording of that sound where it isn't the letters' own
const SPLIT=""" + json.dumps(" ".join(w + ":" + "-".join(a if a == b else a + "=" + b for a, b in q) for w, q in parts.items())) + r""";
const splitOf=w=>{const m=new RegExp('(?:^| )'+w+':(\\S+)').exec(SPLIT);return m&&m[1].split('-').map(x=>{const[a,b]=x.split('=');return[a,b||a]})};
const soundsAlike=(()=>{
  const D=new Map(PHON.split(' ').map(x=>x.split(':')));
  // Letters to sounds, roughly, for words that a grown-up typed in
  const RULES=[['tch','ʧ'],['igh','I'],['sh','ʃ'],['ch','ʧ'],['th','θ'],['ph','f'],['wh','w'],['ck','k'],['ng','ŋ'],['qu','kw'],['ay','A'],['ai','A'],['ee','i'],['ea','i'],['oo','u'],['ou','W'],['ow','W'],['oa','O'],['oy','Y'],['oi','Y'],['aw','ɔ'],['au','ɔ'],['er','əɹ'],['ir','əɹ'],['ur','əɹ'],['ar','ɑɹ'],['or','ɔɹ'],['x','ks'],['a','æ'],['e','ɛ'],['i','ɪ'],['o','ɑ'],['u','ʌ'],['y','i'],['c','k'],['g','ɡ'],['j','ʤ'],['r','ɹ']],LONG={a:'A',e:'i',i:'I',o:'O',u:'u'};
  const guess=w=>{let o='';for(let i=0;i<w.length;){const m=/^([aeiou])([bcdfgklmnprstvz])e$/.exec(w.slice(i));if(m){o+=LONG[m[1]]+({c:'s',g:'ʤ',r:'ɹ'}[m[2]]||m[2]);break}
    if(w[i]===w[i+1]&&!/[aeiou]/.test(w[i])){i++;continue}const r=RULES.find(r=>w.startsWith(r[0],i));o+=r?r[1]:w[i];i+=r?r[0].length:1}return o};
  // Sounds that are easy to mix up when they are heard
  const NEAR=['mnŋ','bp','dt','ɡk','fθ','vð','vb','sz','sθ','ʃʧ','ʧʤ','ɹw','ɪɛ','ɛæ','ɪi','ɑɔ','ɑʌ','ʊʌ','ʊu'],close=(a,b)=>a===b||NEAR.some(s=>s.includes(a)&&s.includes(b));
  // "an", "and" and "ant" end almost the same, and so do "win" and "wing"
  const say=w=>(D.get(w)||guess(w)).replace(/n[dt]$/,'n').replace(/ŋk$/,'ŋ');
  return(a,b)=>{const x=[...say(a)],y=[...say(b)];return x.length===y.length&&x.every((p,i)=>close(p,y[i]))};
})();
""")
