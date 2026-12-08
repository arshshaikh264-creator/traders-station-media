Traders Station reel pipeline (Three.js, 1080x1920, 30fps).
- shared/head.js (stage framework) + extra.js (helpers) + bodyX.js (scenes, ends with `return SC; }`) are concatenated into video/scenes.js.
- shared/index_tpl.html: replace __META__ (JSON chip labels per scene id) and __DISC__ (footer disclaimer).
- timeline.json: {fps,width,height,duration,L:[[start,end] per script line],scenes:[{id:"main",...},{id:"cover",start:100,end:101}]}.
- mkvoice.py <dir>: reads cfg.json {lines,groups}, blocks/b1..N.wav (Speko Zephyr, google-tts, hi-IN), writes voice.wav + lines.json.
- video-template/render.py: `python3 render.py probe t1,t2` or `full` (needs playwright + three in node_modules + ffmpeg). Cover = frame at t=100.5.
