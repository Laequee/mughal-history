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

- An illuminated title page, then a parchment map of the world in 1483. Tap baby Babur and a scroll unrolls: "Start the Mughal story".
- 21 chapters, from Babur's birth in Andijan to the fall after 1707, including **The builders**, a journey through Mughal architecture from Babur's gardens to the Taj Mahal and Bibi Ka Maqbara.
- The story is driven by clicks: one person or place glows on the map; tapping it unfolds the next line as an illuminated card. The map changes with the story: borders grow and shrink at the turning-point step, rival powers appear when they enter the story, and the year follows.
- **The Taj Mahal, up close**: an illustrated Taj at dusk with 12 hotspots (dome, calligraphy, pietra dura, minarets, cenotaphs, garden, river and the Black Taj legend).
- **Panipat, phase by phase**: an animated battle diorama (carts, guns, the tulughma) opened from the Panipat chapter.
- **Narrator**: every step, chapter intro and side story is read aloud (Kokoro-82M, Apache-2.0, generated locally). **Music**: raga-based Indo-Persian score synthesised live in the browser (Web Audio, no files), changing mood by chapter, ducking under the narrator. Both can be switched off and are remembered.
- 143 story steps, 33 side stories, 77 original paintings and photos with credits.
- Illustrated map art: miniature-style mountains, forts, tombs, mosques, gardens, battle marks, dhows, and armies that march along routes (cavalry, war elephants, foot soldiers).
- Royal manuscript styling: lapis, crimson and gold, Cinzel and EB Garamond, a Nastaliq title, sunburst rosettes, chapter title cards, a seal stamped at the end of each chapter.
- Back / Next, Narrate (paced to the voice), timeline, arrow keys; keyboard and screen-reader friendly; phone layout.

### Editing

| To change… | Edit |
|---|---|
| The click-by-click story: what glows, the text, camera moves, routes, side stories | `src/steps.js` (`STEPS`, `SIDE`, `CAST_ADD`) |
| Which painting goes with which step, side story or character | `src/stepimgs.js` |
| Chapter titles, intro text, places, routes, rival labels, camera view | `src/scenes.js` (chapters from 1494) and `src/prelude.js` (the 1483 world and the opening chapters) |
| Hand-drawn borders (lon/lat) | `src/scenes.js` and `src/prelude.js` (the `E` object) |
| Characters: faces, bios, where they stand | `src/characters.js` (`C` and `CAST`) |
| Page markup / styling | `src/head.html` / `src/style.css` |
| The architecture chapter | `src/arch.js` |
| Taj Mahal showpiece / Panipat battle diorama | `src/taj.js` / `src/battle.js` |
| Map art (icons, terrain, ships, marchers) | `src/art.js` |
| Music engine / sound controls and narrator | `src/music.js` / `src/sound.js` |
| Where the map changes inside a chapter | `STAGE` in `src/engine.js` |
| Narration | `tools/voice.py` regenerates only changed clips into `audio/voice/` (needs Kokoro-82M ONNX + kokoro-onnx + misaki; see the script's header) |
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
