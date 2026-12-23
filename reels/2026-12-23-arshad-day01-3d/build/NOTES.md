# Day 1 · Trading from zero — 3D remake (preview, 23 Dec 2026)
Full-3D Three.js remake of Day 1 MAIN (IG DhI6Es3T-s3), same voice/mix (r38 audio/mix_M.wav), same captions/sections (web/tl.json = r38 tl_M.json).
- Deterministic renderer: `window.renderFrame(f)` (60 fps, 1080x1920, MSAA, PCF soft shadows, ACES tone mapping). Captions/section tag/watermark drawn on a 2D overlay canvas at native res.
- Real 3D camera moves (dolly + FOV), Hermite-interpolated keyframes (`CK`, `shot()`); zoom-ins on "DAY 1", "ZERO SE", "?", the difference arrow; pull-outs to reveal road/stations.
- Host: original 3D build (green sport bike #76 + helmeted rider, no logos), no hand movement.
- Setup: `npm i three@0.170.0 playwright` next to render.cjs; copy fonts (InterBlack/InterBold/ArchivoBlackWide .woff2 + InterBlack.ttf via fontTools) into web/fonts (OFL fonts, not committed).
- Render: `node render.cjs part <f0> <f1> out.mp4` in 4 parallel chunks (x264 High, CRF 14, preset slow, keyint 120) → concat (copy) → mux AAC 192k.
- Preview = 0–10 s only (600 frames). Full length (82.1 s, 4926 frames) needs stations for the remaining beats (Share market, 4 market types, equity, candle, sach baat, sahi order, Day 2, outro) — not built yet.

## Preview v2 (23 Dec 2026) — `video/arshad_day01_3d_preview10s_v2.mp4`
Fixes for the user's feedback on v1:
1. **"A" in DAY 1 broken** — the Inter Black TTF (converted from woff2) draws D/A/4… as overlapping contours; three.js triangulated them as
   separate solids, so the A's counter was filled and seam lines showed. Fixed by merging overlaps (`fontTools removeOverlaps`) →
   `web/fonts/InterBlackNO.ttf`. Hook shot re-framed so the full title is in frame from frame 0.
2. **Toy-like bike/rider** — replaced the procedural host with a realistic photo-textured cafe-racer + rider model:
   "Low Poly Male Biker" by **novusod** (Sketchfab, uid f1a7290f39a44a7caa51ec87ac92cf86), **CC BY 4.0**, fetched from the Objaverse
   mirror on Hugging Face (`allenai/objaverse`, glbs/000-*/f1a7290f…glb). Rider's bare skin repainted to a black leather jacket
   (`prep_assets.py`). No brand logos visible. The GLB and repainted texture are **not committed** (texture provenance looks
   photo-derived, so kept local; `build/assets/` is git-ignored). Attribution: "Low Poly Male Biker" by novusod, CC BY 4.0.
   PBR: clearcoat/metal physical material + RoomEnvironment reflections, rim light, real headlight spot, soft contact shadow,
   wheels re-pivoted and spun at road speed, ~0.5° lean, no hand movement. City calmed: neutral facades, floor slabs, 8.5% lit
   windows, denser fog.
3. **No music** — the r38 mix ducked `music_M.wav` ~10 dB under the voice and then sidechained it again (inaudible). v2 mix:
   voice unchanged (same chain as r38 mix.sh) + music at 0.65 (was 0.32), gentler duck (ratio 2.5, thr 0.08) + sfx 0.42,
   two-pass loudnorm → −14.0 LUFS, TP −1.0. Music now ~5–7 dB louder in voice gaps.
4. **Bike leaving frame in zooms** — "framing guard": every frame projects the bike+rider bounding box; if it leaves the safe area
   (x 60–1020, y 600–1395) the camera is blended toward a wider shot nearer the bike by the smallest amount that fits; that
   amount is max-filtered (±0.6 s) and gaussian-smoothed so zooms stay smooth. Verified 0/600 frames outside the safe area.
   Bike rides the front lane (z 3.0) so it never covers the title/cards. Watermark now sits on the road under the bike
   (no longer touches "30 DIN KI SERIES").

## Preview v3 (23 Dec 2026) — `video/arshad_day01_3d_preview10s_v3.mp4`
Same camera, bike and audio as v2. Fixed: card text auto-fits its card ("SABSE BADA SAWAAL" was clipped); near footpath deepened so no empty
void shows below it; brighter picture (exposure 1.35, less fog, cards/chart board ignore fog), deeper red title. Waiting for user approval before full length.
