# How it's built

The game is one plain web page, with no build step and no dependencies. The Android app is a small WebView wrapper around it.

| Folder | What's in it |
|---|---|
| `game/` | The game. Open `index.html` through a local web server, for example `python3 -m http.server` in that folder. |
| `android/` | The Android wrapper: one Java file, a manifest, icons and `build.sh`. |
| `sets/`, `index.json` | The downloadable word sets, and the list of them that the app reads. |
| `voice/` | Luke's voice, which the app downloads in parts if a grown-up asks for it. |
| `tests/` | Browser tests with Playwright: `npm i playwright`, `npx playwright install chromium`, then `node tests/play.cjs` and `node tests/settings.cjs`. |
| `tools/make_index.py` | Rebuilds `index.json`. |
| `tools/word-sets/`, `tools/media/` | The scripts that made the pictures and voices. They are kept as a record: replace `/path/to/work` before running one. |
| `word-trucks.apk` | The latest app. |

## Building the app

`android/build.sh` needs a JDK, Ubuntu's `aapt`, `dalvik-exchange`, `zipalign` and `apksigner` packages, and an `android.jar`.

```
KEY=/safe/place/my.jks KEY_PASS=... android/build.sh /path/to/android.jar out.apk
```

The signing key for the released app is not in this repository. An app that you build is signed with your own key, so uninstall the released one first. Raise `versionCode` in the manifest for every release.

The page can reach only its own files and this repository. `Main.java` blocks every other address.

If you copy this project, change the library address in `game/index.html` (`LIB`) and `Main.java` (`LIBRARY`).

## Luke's voice on the phone

`game/voice.js` turns spelling into sounds with a dictionary and a few rules, and runs the voice in a web worker. It is used for the child's name and for words that a grown-up types in. Each recording is made once and kept, so the game never waits for it. The name and its recording never leave the device. Everything else that Luke says is recorded in `audio.js` and the word sets, in the same voice.

## Adding a word set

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

- `word`: one word of 2 to 12 letters, or a sentence of 3 to 7 words. Letters only.
- `emoji`: used for the picture if there is no `img`.
- `img`: a JPEG, PNG or WebP picture, about 900 pixels wide.
- `say` and `slow`: the word at normal speed, and slowly. `sec` is the length of `slow` in seconds. Without them, Luke records the words on the device if his voice was downloaded, and otherwise the device's own voice is used.
- `voices`: recordings of other words that appear in the sentences.

Only add pictures and recordings that are free to share, and credit them in [CREDITS.md](CREDITS.md).
