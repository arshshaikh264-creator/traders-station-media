# Music for the five "TS post" carousels (27 to 31 Dec 2026)
User, 26 Dec 2026: music on every carousel before posting. Instagram's API cannot add a song to a photo carousel, so slide 1 becomes a 15 s video with our own music; the other slides stay photos.

| Day, 12:00 PM IST | Carousel | Track |
|---|---|---|
| 27 Dec | credit-card-rules-jan-2027 | credit-card-rules.m4a |
| 28 Dec | rare-earth-magnet-plant | rare-earth-magnet.m4a |
| 29 Dec | aadhaar-email-free-update | aadhaar-email.m4a |
| 30 Dec | ecb-keep-cash-at-home | ecb-cash.m4a |
| 31 Dec | vedanta-bihar-investment | vedanta-bihar.m4a |

1. In the carousel's `instagram/` folder, download its track from
   `https://raw.githubusercontent.com/arshshaikh264-creator/traders-station-media/main/carousels/music/<track>` as `music.m4a`.
2. `ffmpeg -v error -y -loop 1 -framerate 30 -i slide-01-cover.jpg -i music.m4a -t 15 -vf "scale=1080:1350:flags=lanczos,format=yuv420p" -c:v libx264 -crf 16 -tune stillimage -c:a copy -movflags +faststart slide-01-music.mp4`
   Check: 15 s, 1080x1350, with sound.
3. Posting day: upload `slide-01-music.mp4` with Windsor `instagram_upload_video` and the other slides with `instagram_upload_image`, then call `instagram_create_carousel_post` with `items` (not `image_urls`): first `{video_url}`, then `{image_url}` for each other slide in order.
