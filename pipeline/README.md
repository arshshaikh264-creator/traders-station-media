Traders Station reel pipeline (Three.js, 1080x1920, 30fps).
- shared/head.js (stage framework) + extra.js (helpers) + bodyX.js (scenes, ends with `return SC; }`) are concatenated into video/scenes.js.
- shared/index_tpl.html: replace __META__ (JSON chip labels per scene id) and __DISC__ (footer disclaimer).
- timeline.json: {fps,width,height,duration,L:[[start,end] per script line],scenes:[{id:"main",...},{id:"cover",start:100,end:101}]}.
- mkvoice.py <dir>: reads cfg.json {lines,groups}, blocks/b1..N.wav (Speko Zephyr, google-tts, hi-IN), writes voice.wav + lines.json.
- video-template/render.py: `python3 render.py probe t1,t2` or `full` (needs playwright + three in node_modules + ffmpeg). Cover = frame at t=100.5.

- shared/style.js: style layers (styleMicro, styleSci) inserted between extra.js and the body; call styleX(S, L[, cover]) right after stage(). Example bodies: bodyD_taxdeadlines_microgame.js, bodyE_fed_scifi.js (body files assume the A() wrapper with a -210 y offset).
- video-template/render_param.py <abs workdir> probe t1,t2 | full (env PORT sets the server port; workdir holds video/).
- shared/style.js: style layers (styleMicro arcade frame + timer bar + level counter; styleSci neon grid + HUD brackets + rings). Concatenate head.js + extra.js + style.js + body; call styleMicro(S, L) / styleSci(S, L) right after stage() in SC.main and styleX(S, L, true) in SC.cover. bodyTax.js / bodyFed.js are the 9 Dec examples (world content offset -210).
- render.py usage now: `PORT=4173 python3 render.py <workdir> probe t1,t2` or `... full` (workdir contains video/). For 4K: new_page(device_scale_factor=2) + renderer.setPixelRatio(2) in index.html.
