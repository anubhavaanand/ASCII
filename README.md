# ASCII — Bamboo Cutting Test

A quiet, first-person samurai grove rendered as live ASCII. Walk into a bamboo
grove, face a stalk, and strike when the glowing ring crosses the middle band.
Untimed: there is no score, no countdown, no way to lose.

## Play

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

It must be served over HTTP — the game is an ES module and loads a GLB model.

## Controls

| | |
|---|---|
| Move | W A S D / arrows |
| Look | drag |
| Cut | Space or click |
| Dash | Shift |
| Pause | Esc |

## What is in the tree

| Path | |
|---|---|
| `index.html` | the game — ASCII post-process, grove scene, samurai, cut logic |
| `garden.html` | companion ASCII 3D exploration scene (WASD + look) |
| `vendor/three.module.js` | vendored three.js (r160) so the game runs offline |
| `assets/models/` | CC0 3D models — see `assets/CREDITS.md` |
| `selftest.mjs` | node check of `scoreCut()` thresholds |

## How the ASCII look works

The scene renders into an off-screen render target at 3× the character-cell
resolution. The full-screen pass then averages a 3×3 block of that buffer per
character cell, so glyphs are not aliased point samples. Edge cells become ink
strokes whose angle follows the form's own gradient direction; flat cells get a
dithered ramp glyph only where the surface is genuinely bright; sky and distance
stay black.

## Tests

```bash
node selftest.mjs                               # scoreCut thresholds (7 cases)
# then open index.html?selftest=1 in a browser — drives a cut end to end
```

## Licence

Code: MIT. Models: CC0 1.0 (see `assets/CREDITS.md`).
