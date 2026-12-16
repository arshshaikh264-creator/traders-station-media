# Reel 26 · Six-pack topic 1 "Trading kya hai, from zero" (personal account @arshad_76__)
Six versions A–F = six looks (reel 24 renderer, new scenes) × six hooks (#1–#6 of the hook bank). Same body for all.
- Voice: Speko google-tts gemini-3.8-flash-tts, hi-IN. `audio/body.mp3` + `audio/hook1..6.mp3` (put back as .wav, 48 kHz).
- `python3 build_tl.py` → `web/tl_V.json` + `audio/voice_V.wav` (hook + 0.25 s + body).
- Fonts: as reel 24 (`web/fonts/`, not stored). Render: `V=A node render.cjs full`; check: `./sheet.sh A`.
- Audio: `python3 audio/synth26.py A` (in-house bed + SFX), `./mix.sh A` (bed 0.32, -14 LUFS).
