# Reel 24 · Trader community call (personal account @arshad_76__)
Six looks of one choreography, all in `web/film.js` (Canvas 2D): A comic-history, B midcentury toon, C sci-fi toon, D rubber-hose, E 80s cel anime, F manga panels.
- Voice: `audio/voice.mp3` (Speko google-tts gemini-3.8-flash-tts, hi-IN, 21.6 s; one take shared by all six). Put it back as `audio/voice.wav` to remix.
- `build_tl.py` → `web/tl.json` (cards + captions, timed to the voice).
- Fonts (Google Fonts, OFL; not stored here): put the Latin woff2 files in `web/fonts/` as Bangers, SpecialElite, Oswald (700), BarlowXBI (Barlow Condensed 800 italic), CrimsonPro (600), Unbounded (800), MrsSaint, Luckiest (Luckiest Guy), Russo (Russo One), Yellowtail, DelaGothic (Dela Gothic One), Inter (700).
- Render: `V=A node render.cjs full` (or `stills t1 t2 …` + `python3 sheet.py A`), then `python3 audio/synth24.py A` and `./mix.sh A`.
- Music bed and SFX are synthesized in-house (no third-party audio in the files).
