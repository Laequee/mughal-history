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

- 15 scenes plus an overview, on a parchment-style map.
- The green empire border changes shape from scene to scene, and the camera moves between regions.
- Armies march along routes, and battles, capitals and tombs appear one by one.
- Cartoon portraits of 20 rulers and key figures appear on the map. Tap any of them for a short bio.
- You can drag and pinch-zoom the map. Tap places, lands and faces for details.
- Play/pause, back/next, a clickable timeline and arrow keys.

### Editing

| To change… | Edit |
|---|---|
| Scene text, places, routes, rival labels, camera view | `src/scenes.js` (the `scenes` array) |
| Hand-drawn borders (lon/lat) | `src/scenes.js` (the `E` object) |
| Characters: faces, bios, which scene they appear in and where | `src/characters.js` (`C` and `CAST`) |
| Layout, colours, animation, interaction | `src/template.html` |
| Coastlines and rivers | `src/geo.json`. Regenerate it with `src/geo.py <natural-earth-geojson-dir> src/geo.json` from Natural Earth 50m land, lakes and rivers |

Then rebuild:

```
python storyboard/build.py
```

Places and faces use real longitude and latitude. Label and portrait positions were placed by hand to avoid overlaps, so check the scene after moving one.

## Notes

- Borders are hand-drawn approximations of Mughal control, not exact frontiers.
- The maps, faces and drawings are original. Nothing is copied from the video.
- Coastline and river data: [Natural Earth](https://www.naturalearthdata.com/) (public domain).
