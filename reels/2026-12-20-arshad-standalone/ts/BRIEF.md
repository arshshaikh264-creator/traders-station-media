# Brief: scene spec for one @arshad_76__ standalone reel in the Traders Station (ts-v2) list-reel look

Account: @arshad_76__ (personal brand of Arshad Shaikh, faceless). NOT Traders Station: never write "Traders Station" anywhere.
Voice, captions and timings already exist; you only design the visuals by writing `rNN/ts/spec.py` and cropping images.
Scratchpad root: /tmp/claude-0/s/192500004830/scratchpad (below: SP). Reel folder: SP/rNN/ts.

## Inputs
- SP/rNN/timing.txt : body clock (seconds from body start), station names + every spoken line with *highlight* words.
- SP/rNN/web/tl_A.json ... tl_F.json : version hooks: `captions[0].t` is the spoken hook, `hook.head` the old hook headline, `off` = hook length.
  6 versions A-F share one body; each has its own hook. A,B render in kit A (dark), C,D in kit B (sci-fi neon), E,F in kit C (serif HD-2D city).
- SP/rNN/ts/refframes/f_NNN.jpg : 1 frame per second of the reference video (540 px wide; source 1080x1920 at refs/<id>.mp4 if you need full res:
  `ffmpeg -ss T -i SP/refs/<id>.mp4 -frames:v 1 out.png`). Contact sheets: SP/rNN/ts/refsheet_*.jpg (frame number in yellow).
- Example spec (written by hand, no pics yet): SP/r40/ts/spec.py. Builder: SP/tsa/tools/alist.py. Kits: SP/tsa/web/*.js.

## Images (user's rule)
You MAY use anything from the reference video: data sources / screenshots (charts, tables, news headlines, documents), images of anybody
(politicians, CEOs, etc.), company logos, flags, maps. You must NOT use the reference CREATOR's own photo/face (the person talking to camera,
or their picture-in-picture). Also no reference creator handle/watermark/logo text in a crop: crop it out.
Crop clean rectangles with PIL from the full-res source, save as SP/rNN/ts/web/img/<short_name>.jpg (quality 90, longest side <= 900).
Aim for 6-12 good images per reel, one or more per station where the reference has something fitting. No text that says "AI".

## spec.py fields (all times: body seconds for BEATS/HEADS/BODYE/TURN/Q/RISERS; hook seconds for HOOKE)
TITLE; BEATS=[[ "b1", start, end, "LABEL"], ...] (last end 999); one beat per station in timing.txt.
HEADS={"b1":[(t,"SMALL KICKER",40,"gr"),(t+.1,"BIG HEADLINE",96-130,"y"|"g"|"w"|"r")], ...} (colour keys: w g r y b gr sf). Keep headlines <= ~16 chars.
HOOKH={"A":[("LINE 1",96,"w"),("LINE 2",104,"g")], ... "F":...} hook headline per version (from hook.head / hook text).
HOOKE={"A":[elem,...], ... "F":[...]} hook visuals per version (hook seconds; hook lengths 3-6 s). Strong, punchy, use pics here too.
BODYE=[elem,...] ; end with ["follow", <time of the 'Follow' line>, None].  TURN, Q (music lift / hush), RISERS (list of body times).
elem = [kind, t0, t1, *args]; t1=None -> stays until its beat ends. Kinds:
  pic name cx cy height   (rounded photo card; width from aspect, capped 940)
  icon name cx cy size colour   (icons: car plane train shield shirt build bubble person bag ship barrel pump rupee chart lock ingot house box fire wallet moon pick scale gavel doc)
  num text cx cy size colour | lab text cx cy size colour | tag text cx cy | stamp text cx cy size colour
  burst text cx cy r colour fs | flag CODE cx cy w (e.g. "IN","US","CN") | mark 1|0 cx cy s | card text cx cy w h fillcolour
  bar cx base w h colour toplabel botlabel | follow
  colours: y g r w o b t gold skin grey or any css colour.

## Layout (1080x1920 canvas)
- Top: chrome (logo/handle/progress) to y~330, headline from y~412 (2 lines up to ~640). Keep elements below y~700.
- Element zone y 700-1240, x 100-980. Captions sit at y 1300-1420: keep it clear. Nothing below 1450 (IG safe zone).
- Don't pile more than ~3 things on screen at once; time each element to the spoken word it illustrates (timing.txt), fade old ones (t1) before new ones.
- Numbers, names, dates exactly as spoken. Hinglish caps in cards/tags is the house style.
- No boxes/frames around the whole video, nothing that says "AI".

## Build + check loop
  cd SP && python3 tsa/tools/alist.py rNN scenes
  cd SP/rNN/ts && for V in A C E; do V=$V PI=7 RI=<your RI> ROOT=$PWD timeout 300 node render.cjs stills <abs seconds...> > /dev/null 2>&1; done
  (abs time = tl_V.json off + body time; stills land in SP/rNN/ts/stills/V_<t>.png). Make a contact sheet with PIL, Read it, fix overlaps,
  empty screens, cut-off text, bad crops. Check hooks of all 6 versions (A-F) at ~1.5 s and ~(off-0.4) s. Clear stills/ when done.
Do NOT render full videos, do NOT run synth/mix, do NOT post, do NOT touch git or other reels.
Final answer: short list of images used (name -> what it shows, which ref frame) and anything you could not do.
