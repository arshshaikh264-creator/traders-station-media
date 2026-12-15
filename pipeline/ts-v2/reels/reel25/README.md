# Reel 25 · Trader group ban raha hai (personal account @arshad_76__)
Follow-up to reel 24. Two looks of one choreography in `web/film.js` (Canvas 2D): A doodle on crumpled grid paper, B cartoon mascot on sunbursts.
- Voice: `audio/voice.mp3` (Speko google-tts gemini-3.8-flash-tts, hi-IN, 28.6 s). Put it back as `audio/voice.wav` (48 kHz) to remix.
- `build_tl.py` → `web/tl.json` (titles + captions, timed to the voice's word timings).
- Fonts: same Latin woff2 set as reel 24 in `web/fonts/` (see `../reel24/README.md`).
- Render: `V=A node render.cjs full` (or `stills t1 t2 …` + `python3 sheet.py A`), then `python3 audio/synth25.py A` and `./mix.sh A`.
- Music bed and SFX are synthesized in-house (no third-party audio in the files).
- Hook variants (hook bank #2–#7): put `audio/hook{n}.mp3` back as `audio/hook{n}.wav`, run `python3 build_tl_hooks.py` (→ `web/tl_h{n}.json`, `audio/voice_h{n}.wav`), `./render_hooks.sh`, `python3 audio/synth25.py <look> web/tl_h{n}.json h{n}`, `./mix_hook.sh {n}`. Looks: #2 B, #3 A, #4 B, #5 A, #6 B, #7 A.
