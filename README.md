# The Great Mughals: study notes and animated storyboard

A study of the Mughal Empire (Babur to Aurangzeb, 1483–1707, and the decline to 1761). It is built from the YouTube documentary *The History of the Great Mughals, Babur to Aurangzeb* by Al Muqaddimah, plus extra history and corrections.

## What's here

| Path | What it is |
|---|---|
| `notes/mughal-study-notes.md` | Full study notes. Video timestamps, additions (➕), corrections to the video (⚠️), timeline and self-test questions |
| `storyboard/index.html` | The interactive animated journey. Open it in a browser; it needs no server |
| `storyboard/src/` | Source files for the journey (see below) |
| `storyboard/build.py` | Puts the source files together into `index.html` |
| `storyboard/archive/` | Earlier versions: phase 1 static storyboard, phase 2 plain animated map |

## The journey

**Live:** https://laequee.github.io/mughal-history/storyboard/

- Opens on a parchment map of the world in 1483 lying on a desk. Tap baby Babur and a scroll unrolls: "Start the Mughal story".
- 20 chapters, from Babur's birth in Andijan to the fall after 1707. The story is driven entirely by clicks: one person or place glows on the map, and tapping it unfolds the next line of the story as an illuminated card. Then the next one glows.
- 134 story steps, 27 side stories (opened from a step), and 64 original paintings and photos (Baburnama, Akbarnama, Padshahnama, portraits, monuments) in the cards, side stories, character cards and a lightbox with credits.
- Royal manuscript styling: lapis, crimson and gold, Cinzel and EB Garamond, a Nastaliq title, sunburst rosettes, chapter title cards, a seal stamped at the end of each chapter.
- The empire border morphs between chapters, the camera follows the story, marches draw along routes. Drag and pinch the map; tap faces, places and lands for details.
- Back / Next step through the story, Narrate plays it on its own, the timeline jumps between chapters, arrow keys work too.

### Editing

| To change… | Edit |
|---|---|
| The click-by-click story: what glows, the text, camera moves, routes, side stories | `src/steps.js` (`STEPS`, `SIDE`, `CAST_ADD`) |
| Which painting goes with which step, side story or character | `src/stepimgs.js` |
| Chapter titles, intro text, places, routes, rival labels, camera view | `src/scenes.js` (chapters from 1494) and `src/prelude.js` (the 1483 world and the opening chapters) |
| Hand-drawn borders (lon/lat) | `src/scenes.js` and `src/prelude.js` (the `E` object) |
| Characters: faces, bios, where they stand | `src/characters.js` (`C` and `CAST`) |
| Page markup / styling | `src/head.html` / `src/style.css` |
| Map drawing; story engine; camera, chapters and opening | `src/map.js`; `src/engine.js`; `src/tail.js` |
| Paintings | `img/` and `img/manifest.json` (title, artist, date, source, licence, caption). `tools/` has the scripts that fetched them from Wikimedia Commons |
| Coastlines and rivers | `src/geo.json`. Regenerate it with `src/geo.py <natural-earth-geojson-dir> src/geo.json` from Natural Earth 50m land, lakes and rivers |

Then rebuild:

```
python storyboard/build.py
```

Places and faces use real longitude and latitude. Label and portrait positions were placed by hand to avoid overlaps, so check the chapter after moving one.

## Notes

- Borders are hand-drawn approximations of Mughal control, not exact frontiers.
- The maps, faces and drawings are original. Nothing is copied from the video.
- Paintings and photos are public domain or CC BY-SA, from Wikimedia Commons; each one's source and licence is in `img/manifest.json` and shown in the page.
- Legends (Anarkali, Babur circling Humayun's bed, Shivaji's baskets and others) are marked as legends in the text.
- Coastline and river data: [Natural Earth](https://www.naturalearthdata.com/) (public domain).
