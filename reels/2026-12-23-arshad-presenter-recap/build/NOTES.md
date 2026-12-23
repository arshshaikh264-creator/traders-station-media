# Reel 57: Nifty recap 22 Dec 2026, Arshad as on-screen presenter (style preview, not posted)

- Script, voice (hook A) and numbers: reused unchanged from reel 56 (`reels/2026-12-22-arshad-nifty-recap/build/SOURCES.md`). Voice not re-generated, not sped up.
- Editing style copied from the user's style reference (founder-intro edit): light-grey seamless set, red-gradient kinetic type with letter pop,
  small lead-in lines, text behind the subject (GIRAWAT), pixel-square glitch accents, red starbursts, red-framed tilted cards, punch zoom in/out,
  zoom-blur cuts, red swoosh + halftone ring, vertical line wipe, star wipe.
- Presenter: Arshad's own photos (armchair wide + close-up). Photos and cut-outs are PRIVATE: kept in scratchpad only, never committed
  (see .gitignore). Cut-out: rembg isnet-general-use + dark-key fill for the chair (`cutout.py`, `fixarm.py`).
- Motion (user asked for talking + hand + body movement, free only): `rig.py` is our own 2D puppet rig on the still photo:
  breathing, torso sway/lean, head nods/tilts on stressed words, small hand lifts/turns (knee hand + armrest hand) on numbers,
  and a procedural mouth (jaw drop + mouth interior) driven by the voice loudness envelope. No AI face generation, no paid tools.
- Audio: r56 voice_A + r56 music bed + own synthesized SFX (tsa hs.py), loudnorm -14 LUFS (`audio57.py`).
- Render: `python3 render57.py frames <a> <b> seg.mp4` in 4 parallel chunks (~1 min on 4 CPU), concat + mux; `render57.py cover cover.jpg`.

## v2 (lip-sync) — 23 Dec
- Real lip-sync with Wav2Lip GAN (open-source, run locally on CPU, free) on his armchair photo + r56 voice_A; mouth-region patches
  blended into the sharp photo with a feathered ellipse, sharpened and colour-matched (`rig.py` apply_lip). Patches live in scratchpad/w2l (private).
- Close-up photo dropped: Wav2Lip output is too soft at close-up size; punch-ins now zoom the lip-synced wide shot (up to 1.45x).
- Output: video/arshad_presenter_recap_lipsync.mp4 (48.6 s).
