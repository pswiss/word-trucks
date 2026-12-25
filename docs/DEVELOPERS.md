# How it's built

The game is one plain web page, with no build step and no dependencies. The Android app is a small WebView wrapper around it.

| Folder | What's in it |
|---|---|
| `game/` | The game. Open `index.html` through a local web server, for example `python3 -m http.server` in that folder. |
| `android/` | The Android wrapper: one Java file, a manifest, icons and `build.sh`. |
| `sets/`, `index.json` | The word sets, and the list of them that the app reads. |
| `game/sets/` | Copies of the six sets that come with the app: Trucks and tools, Three letters and Four letters, 1 and 2 of each. |
| `maker/` | The word set maker, a web page for parents. It uses `game/lists.js`, so it accepts the same words as the app. GitHub Pages serves it, and `.nojekyll` makes Pages serve the files as they are. |
| `tests/` | Browser tests with Playwright: `npm i playwright`, `npx playwright install chromium`, then `node tests/play.cjs` and `node tests/settings.cjs`. `tests/allsets.cjs` plays every word set, and `tests/sets.cjs` checks new installs and updates. |
| `tools/make_index.py` | Rebuilds `index.json`. |
| `tools/make_phonics.py` | Rebuilds `game/phonics.js`: which words sound alike, and the sounds in each word. Run it after adding words to a set that is packed in the app. |
| `tools/word-sets/`, `tools/media/` | The scripts that made the pictures and voices. They are kept as a record: replace `/path/to/work` before running one. |

## Building the app

The finished app is `word-trucks.apk`, in the top folder. It is about 88 MB, and GitHub refuses files over 100 MB.

`android/build.sh` needs a JDK, Ubuntu's `aapt`, `dalvik-exchange`, `zipalign` and `apksigner` packages, and an `android.jar`.

```
KEY=/safe/place/my.jks KEY_PASS=... android/build.sh /path/to/android.jar out.apk
```

The signing key for the released app is not in this repository. An app that you build is signed with your own key, so uninstall the released one first. Raise `versionCode` in the manifest for every release.

The page can reach only its own files and this repository. `Main.java` blocks every other address.

If you copy this project, change the library address in `game/index.html` (`LIB`) and `Main.java` (`LIBRARY`).

## Luke's voice on the phone

`game/voice.js` turns spelling into sounds with a dictionary and a few rules, and runs the voice in a web worker. It is used for the child's name and for words that a grown-up types in. Each recording is made once and kept, so the game never waits for it. The name and its recording never leave the device. Everything else that Luke says is recorded in `audio.js` and the word sets, in the same voice.

## Sound train

`game/sounds.js` has every sound and syllable clip, and says how each word is split over the cars. The letter sounds are from Buzzphonics, and the syllables were made with Luke's voice. The scripts are in `tools/media/sounds/`: `soundset.py` picks the letter sounds and `pack2.py` writes the file. Only words listed there appear in that game, whichever sets are switched on.

## Groups, and set 1 and set 2

Two sets named "Farm animals 1" and "Farm animals 2" show up as one group, "Farm animals", with a switch for the group and one for each set inside it. Set 1 is the easier one, and its words come first. The phrases of a set 2 wait until a child is past the first levels.

The six sets in `game/sets/` are unpacked and switched on when the app first starts. If you change one of them, change the copy in `sets/` too, and raise `PACK` in `game/index.html`. When an app that has an older, single "Farm animals" gets both new sets, they take over its switch and any photos that a parent put in, and the old one goes.

A set holds at most 80 words and phrases together. `tools/word-sets/v2/` has the lists and scripts behind all 26 sets.

## Adding a word set

The word set maker in `maker/` writes files in this format, and parents can send theirs in as an issue. Check every picture's license before you add a set.

Put a JSON file in `sets/`, using lowercase letters, digits and hyphens in its name. Then run `python3 tools/make_index.py` from the top folder and commit both files. The app shows it straight away, with no app update. If you change a set, the app offers an update.

```json
{
  "name": "Farm animals",
  "icon": "🐷",
  "words": [
    {"word": "pig", "emoji": "🐷"},
    {"word": "the pig is wet", "emoji": "🐷", "img": "data:image/jpeg;base64,...", "say": "data:audio/mpeg;base64,..."}
  ],
  "voices": {"wet": "data:audio/mpeg;base64,..."}
}
```

- `word`: one word of 2 to 12 letters, or a phrase of 3 to 7 words. Letters only.
- `emoji`: used for the picture if there is no `img`.
- `img`: a JPEG, PNG or WebP picture, about 900 pixels wide.
- `say` and `slow`: the word at normal speed, and slowly. `sec` is the length of `slow` in seconds. Without them, Luke records the words on the device. If that fails, the device's own voice is used.
- `voices`: recordings of other words that appear in the phrases.

Only add pictures and recordings that are free to share, and credit them in [CREDITS.md](CREDITS.md).

## Scenery

`scene()` in `game/index.html` picks the background: a road for trucks, fields and a railway for trains. `banks()` finds each track in a game and puts a bank of grass under it, so trains never float in the sky.
