Traders Station reel pipeline (Three.js, 1080x1920, 30fps).
- shared/head.js (stage framework) + extra.js (helpers) + bodyX.js (scenes, ends with `return SC; }`) are concatenated into video/scenes.js.
- shared/index_tpl.html: replace __META__ (JSON chip labels per scene id) and __DISC__ (footer disclaimer).
- timeline.json: {fps,width,height,duration,L:[[start,end] per script line],scenes:[{id:"main",...},{id:"cover",start:100,end:101}]}.
- mkvoice.py <dir>: reads cfg.json {lines,groups}, blocks/b1..N.wav (Speko Zephyr, google-tts, hi-IN), writes voice.wav + lines.json.
- video-template/render.py: `python3 render.py probe t1,t2` or `full` (needs playwright + three in node_modules + ffmpeg). Cover = frame at t=100.5.

- shared/style.js: style layers (styleMicro, styleSci) inserted between extra.js and the body; call styleX(S, L[, cover]) right after stage(). Example bodies: bodyD_taxdeadlines_microgame.js, bodyE_fed_scifi.js (body files assume the A() wrapper with a -210 y offset).
- video-template/render_param.py <abs workdir> probe t1,t2 | full (env PORT sets the server port; workdir holds video/).
