"""Build storyboard/index.html from the files in src/.

head.html  page markup (with __CSS__ for style.css)
map.js     the parchment map, borders, labels and markers (with data placeholders)
engine.js  the click-driven story engine
tail.js    timeline, camera, chapters and the opening
Data: scenes.js, prelude.js, characters.js, steps.js, geo.json, img/manifest.json
"""
from pathlib import Path
here = Path(__file__).resolve().parent
src = here / "src"
read = lambda name: (src / name).read_text(encoding="utf-8")
opt = lambda p, default: p.read_text(encoding="utf-8") if p.exists() else default
steps = (opt(src / "steps.js", "const STEPS={},SIDE={};") + "\n" + opt(src / "stepimgs.js", "") + "\n" + opt(src / "arch.js", ""))
imgs = opt(here / "img" / "manifest.json", "[]")
script = (read("map.js").replace("__GEO__", read("geo.json")).replace("__DATA__", read("scenes.js"))
          .replace("__PRELUDE__", read("prelude.js")).replace("__CHARS__", read("characters.js"))
          .replace("__STEPS__", steps).replace("__IMGS__", imgs))
voice = opt(here / "audio" / "voice" / "manifest.json", "{}")
music = opt(here / "audio" / "music" / "manifest.json", "{}")
extras = "".join(opt(src / f, "") + "\n" for f in ("music.js", "taj.js", "battle.js", "art.js", "modern.js"))
page = (read("head.html").replace("__CSS__", read("style.css")) + script + "const VOICE=" + voice + ";\nconst MUSIC_FILES=" + music + ";\n" + extras
        + read("engine.js") + read("sound.js") + read("tail.js"))
(here / "index.html").write_text(page, encoding="utf-8")
print(f"wrote index.html ({len(page):,} chars)")
