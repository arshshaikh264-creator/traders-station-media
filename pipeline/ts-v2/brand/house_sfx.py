"""Traders Station house SFX kit (saved 13 Dec 2026, from the user's reference reel DgwzmMAuJ8y).
Usage in a synth script:
    import sys; sys.path.insert(0,'/home/user/traders_station/brand/sfx'); from house_sfx import HS
    add(sfx, HS['vine_boom'], t, .9)
Each entry is a mono float array at 48 kHz, peak ~0.9.

ROLE -> SOUND (the setup):
  unexpected moments / shock reveal / big number   -> vine_boom
  pop-ups (cards, tags, stickers, captions)        -> click  or  quick_whoosh
  the hook (first beat, frame 0)                   -> deep_whoosh
  building hype / before a reveal                  -> riser (end it exactly ON the reveal)
  transition between scenes / beats                -> camera_shutter
  engagement (quiz answers, polls, check/cross)    -> right  /  wrong
Added 13 Dec 2026 from reel Dg22NDcPXTH (7-SFX guide):
  zoom in / zoom out (camera push, map zoom)       -> swish_zoom
  text typing on screen (typewriter captions, search bars, terminal text) -> keyboard_typing
                                                      (1.7 s burst; trim to the typing length)
  money / earnings / profit / price / Rs. / $      -> cash_register
  revealing something (answer, chart, name, result) -> magic_reveal
                                                      (shock or "unexpected" reveals stay vine_boom)
"""
import numpy as np, wave, os
D = os.path.dirname(os.path.abspath(__file__))
def _load(n):
    with wave.open(os.path.join(D, n + '.wav')) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, w.getnchannels()).mean(1) / 32768
    return a / max(1e-9, np.max(np.abs(a))) * .9
NAMES = ['vine_boom', 'click', 'quick_whoosh', 'deep_whoosh', 'riser', 'camera_shutter', 'right', 'wrong',
         'swish_zoom', 'keyboard_typing', 'cash_register', 'magic_reveal']
HS = {n: _load(n) for n in NAMES}
