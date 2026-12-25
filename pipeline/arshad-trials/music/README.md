# Background music method (user, 25 Dec 2026)
"Use the Background Music Method in Our every Video" (reference DZiCxgXBrZC) and "Do not use same sound in every video Go in Proper Sequence method After Deciding what we are making".

1. Decide the type of the video: educational, story (engaging), emotional, vlog, ad.
2. Take the next track of that type: `pick(reel, version, type)` in pick.py. No track repeats until its whole group is used.
3. music_ledger.json records every use. Every version (M, A-F) gets its own track.

lib.txt = 33 public domain (CC0) tracks from FreePD (Hugging Face dataset Youmiel/FreePD-Data, music/<category>/<track>.mp3; put them in src/, not committed). The songs named in the reference reel are commercial recordings, so they are not used.
Level: every track is set to the same loudness, about 12 dB under the voice.
