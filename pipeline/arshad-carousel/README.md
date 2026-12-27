> **MUSIC ON EVERY SLIDE (user, 27 Dec 2026: "In carousel music is only on first slide ? Why. Make this correct").** This replaces every "slide 1 with music, the rest photos" line. Every slide is a 15 s video with the same track: `bash pipeline/carousel/music_all.sh <track or slide-1-music.mp4> <out dir> <slide 1> <slide 2> ...` makes slide-1-music.mp4, slide-2-music.mp4 and so on. Push them all, and post them all as `video_url` items, never as `image_url`.

# Carousels for @arshad_76__ only (user, 26 Dec 2026)
"source will be our Reel only": one carousel a day, made only from a reel we already made for this page. Same rules as Traders Station's carousels (one a day, 6 to 8 slides, 4:5, facts checked, own art, first slide also with music, pushed as READY; the manager schedules). Arshad's own style, never the Traders Station theme, logo or course slide.
- `node build.cjs a01.cjs` makes the slides in out/; it warns when text overflows. Objects in img/ come from pipeline/video-tools/covers3d (c3d.py).
- Slides: cover, one point per slide (title, 3D object, web address or label pill, 3 short lines), save, share and follow slide last. Hinglish, words of the reel.
- Music: next track from pipeline/arshad-trials/music.
Reels already used: r81 (six websites), r77 (Lok Adalat, 27 Dec 2026), r89 (Demat account, 28 Dec 2026). Done up to a03. Next: a04.
- Fonts (DrukX, Inter) and the small profile picture (img/av.png) are not stored in this repo: take them from the working copy of the latest reel (web/fonts, web/img), or ask the user.
