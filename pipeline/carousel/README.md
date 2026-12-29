> **MUSIC ON EVERY SLIDE (user, 27 Dec 2026: "In carousel music is only on first slide ? Why. Make this correct").** This replaces every "slide 1 with music, the rest photos" line. Every slide is a 15 s video with the same track: `bash pipeline/carousel/music_all.sh <track or slide-1-music.mp4> <out dir> <slide 1> <slide 2> ...` makes slide-1-music.mp4, slide-2-music.mp4 and so on. Push them all, and post them all as `video_url` items, never as `image_url`.

# Carousels (@traders_station____ only)
Locked theme (user, 19 and 26 Dec 2026). Creators for carousels only: stockmarket_times, business.standard. aismmarkets moved to the Arshad page (user, 28 Dec 2026: "ok shift 2 to arshad for carousels").
- REFERENCE IMAGES FIRST (user, 26 Dec 2026): use the pictures of the creator's post that is being re-created as the photo scene of each slide, cropped and darkened into our theme; no creator logo, handle, watermark, text or face; leave out a picture that shows a wrong fact. Save them as `scenes/<name>.jpg`. Our own 3D scenes only fill slides with no usable picture. Carousel 1 was made before this rule.
- `scene.html` + `scenes.cjs`: our own 3D pictures (`node scenes.cjs d1 d2`), needs three@0.170.0 in lib/ and `scenes/`.
- `build.cjs` + a data file (`c01.cjs`): `node build.cjs c01.cjs` makes the slides; the course slide is added last. It warns when text overflows.
- Fonts go in fonts/: Montserrat (normal, italic) and JetBrains Mono variable files from google/fonts.
- Finished sets: `carousels/<date>-<topic>/` with slide-N.jpg, caption.txt, notes.md. Never in `reels/`.
Done up to carousel 5 (Railway Bill penalties, 30 Dec 2026, from stockmarket_times DhiPL4GAHNF with its own scene pictures). Before it: 4 (China payment firms and AI hackers, 29 Dec 2026, from stockmarket_times Dhfhtcdkl4P with its own scene pictures). Before it: 3, bank app shuts down. Next: 6.
