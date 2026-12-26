# Arshad page kit (own style, never mixed with Traders Station)
Free, runs offline: Chromium canvas renderer, Whisper word times, house sound effects, Blender covers.
Folder per reel: `rNN/` with `spec.py` (BODY, SEC, HOOK, HV), `sfx.json`, `cov/covers.json`, `web/` (index.html, fonts, img, clip/<name>/%03d.jpg, clips.json), `audio/` (body.wav, hookM.wav ... hookF.wav, words.json).
1. Voice: Speko until its credit is used up, then AI Awaaz "My Voice" (the user's clone), voice_id AIA-3F8Q-DX7F-EC97, model v2, hi-IN, speed 1 (MEMORY.md START HERE rule 3). Word times: Whisper large-v3-turbo on body and hooks -> `audio/words.json`.
2. Clips: cut the reference's own graphics with ffmpeg crop (no face, handle or promo) to `web/clip/<name>`; counts in `clips.json`.
3. `python3 build.py MABCDEF` -> timelines + voice. M skips the body's first lines when they repeat its hook (BCUT).
4. `R=<reel> V=M node render.cjs full` (30 fps; A-F zoomed out to 95%).
5. `./mix.sh M "<track>" <start>`: voice + ducked music + sound effects (`sfx.py`, `sfx/`), -14 LUFS. Sound effects go in every reel, both pages (user, 26 Dec 2026).
6. Covers: `python3 ../../video-tools/covers3d/c3d.py <scene> out.png 28`, then `node covers.cjs <reel> MABCDEF`.
A `warp` on a map clip keeps each country on screen exactly when it is spoken. Paths inside the scripts point to the maker's workspace: change them to your own.
