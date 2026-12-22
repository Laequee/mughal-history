"""Build storyboard/index.html from the files in src/.

Run from anywhere:  python storyboard/build.py
"""
from pathlib import Path

here = Path(__file__).resolve().parent
src = here / "src"
read = lambda name: (src / name).read_text(encoding="utf-8")

page = (read("template.html")
        .replace("__DATA__", read("scenes.js"))
        .replace("__PRELUDE__", read("prelude.js"))
        .replace("__CHARS__", read("characters.js"))
        .replace("__GEO__", read("geo.json")))
(here / "index.html").write_text(page, encoding="utf-8")
print(f"wrote index.html ({len(page):,} chars)")
