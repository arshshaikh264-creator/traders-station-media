# Traders Station workflow v2 (code-rendered reels)

Four versions per reel: A map explainer (feed), B sci-fi toon, C HD-2D, D midcentury toon + quiz (trial reels).

- `web/`: Canvas 2D scene code. `core.js` (text, captions, lockups), `base.js` (shared kit primitives), `kitA–D.js` (visual skins), `scenes.js` (per-reel scenes; this copy is reel 11, Atomberg IPO).
- `scripts/`: `build_tl.py` (voice timeline + captions), `render.cjs` (Playwright frame render → ffmpeg), `synthN.py` (procedural music bed + house SFX cues), `mix.sh` (−14 LUFS mix + baked zoom-out), `nomusic.sh` (voice + SFX only, for in-app music), `stills.sh`/`sheet.py` (contact sheets), `export_repo.py` (copies finished reels into `reels/`).
- `brand/brand.md`: the standing rules (voice, safe zone, SFX kit, music by mood, font pairs).

Reels from this workflow are in `reels/` with the suffix `-v2` (for topics another workflow also covered) or their own slug.
