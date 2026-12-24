"""Rebuilds index.json, the list the app reads. Run it from the top folder after adding or changing a set."""
import hashlib
import json
from pathlib import Path

ORDER = [f"{name}-{half}" for name in [
    "trucks-and-tools", "three-letters", "four-letters", "farm-animals", "zoo-animals", "bugs-and-garden", "food", "clothes",
    "my-body", "at-home", "things-that-go", "sky-and-weather", "sea-animals"] for half in (1, 2)]

entries = []
for path in Path("sets").glob("*.json"):
    raw = path.read_bytes()
    data = json.loads(raw)
    items = [w["word"] for w in data["words"]]
    sentences = [w for w in items if " " in w]
    entries.append({
        "file": path.as_posix(),
        "name": data["name"],
        "icon": data.get("icon", ""),
        "words": len(items) - len(sentences),
        "sentences": len(sentences),
        "bytes": len(raw),
        "rev": hashlib.sha256(raw).hexdigest()[:10],
    })
entries.sort(key=lambda e: (ORDER.index(Path(e["file"]).stem) if Path(e["file"]).stem in ORDER else len(ORDER), e["name"]))
Path("index.json").write_text(json.dumps({"version": 1, "sets": entries}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(len(entries), "sets")
