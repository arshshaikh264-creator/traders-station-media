# Day 1 · Trading from zero — 3D remake (preview, 23 Dec 2026)
Full-3D Three.js remake of Day 1 MAIN (IG DhI6Es3T-s3), same voice/mix (r38 audio/mix_M.wav), same captions/sections (web/tl.json = r38 tl_M.json).
- Deterministic renderer: `window.renderFrame(f)` (60 fps, 1080x1920, MSAA, PCF soft shadows, ACES tone mapping). Captions/section tag/watermark drawn on a 2D overlay canvas at native res.
- Real 3D camera moves (dolly + FOV), Hermite-interpolated keyframes (`CK`, `shot()`); zoom-ins on "DAY 1", "ZERO SE", "?", the difference arrow; pull-outs to reveal road/stations.
- Host: original 3D build (green sport bike #76 + helmeted rider, no logos), no hand movement.
- Setup: `npm i three@0.170.0 playwright` next to render.cjs; copy fonts (InterBlack/InterBold/ArchivoBlackWide .woff2 + InterBlack.ttf via fontTools) into web/fonts (OFL fonts, not committed).
- Render: `node render.cjs part <f0> <f1> out.mp4` in 4 parallel chunks (x264 High, CRF 14, preset slow, keyint 120) → concat (copy) → mux AAC 192k.
- Preview = 0–10 s only (600 frames). Full length (82.1 s, 4926 frames) needs stations for the remaining beats (Share market, 4 market types, equity, candle, sach baat, sahi order, Day 2, outro) — not built yet.
