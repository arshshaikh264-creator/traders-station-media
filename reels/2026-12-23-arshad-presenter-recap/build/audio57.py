# r57 audio: reuse r56 hook-A voice + r56 music bed (unchanged speed) + own synthesized SFX (tsa hs.py), loudnorm -14 LUFS
import sys, subprocess, numpy as np, wave
sys.path.insert(0, '/tmp/claude-0/s/192500004830/scratchpad/tsa/tools'); from hs import HS, SR, add
SP = '/tmp/claude-0/s/192500004830/scratchpad'; D = 48.67; OUT = sys.argv[1]
# times in VIDEO seconds (whole mix is delayed 0.1 s, so subtract 0.1 here)
EV = [(0.05, 'pop', .6), (0.22, 'vine_boom', .35), (0.7, 'pop', .5), (1.32, 'swish_zoom', .7), (1.42, 'pop', .5),
      (2.55, 'deep_whoosh', .8), (2.85, 'pop', .6), (3.6, 'click', .7), (5.70, 'swish_zoom', .6), (5.74, 'pop', .4),
      (7.25, 'swish_zoom', .6), (7.35, 'pop', .6), (8.1, 'pop', .5), (10.0, 'swish_zoom', .6), (10.1, 'pop', .5), (11.0, 'click', .6),
      (12.0, 'quick_whoosh', .5), (13.62, 'quick_whoosh', .7), (13.78, 'vine_boom', .45), (17.18, 'quick_whoosh', .6), (17.35, 'pop', .6),
      (19.5, 'swish_zoom', .6), (19.65, 'vine_boom', .3), (20.4, 'pop', .5), (22.15, 'click', .7), (24.05, 'deep_whoosh', .6), (24.25, 'pop', .5),
      (25.45, 'vine_boom', .45), (26.0, 'pop', .5), (27.3, 'swish_zoom', .5), (27.35, 'pop', .5), (29.15, 'pop', .5),
      (31.38, 'deep_whoosh', .9), (31.8, 'pop', .6), (33.5, 'pop', .5), (36.9, 'pop', .5), (40.33, 'quick_whoosh', .6), (40.42, 'camera_shutter', .7),
      (43.42, 'quick_whoosh', .6), (43.55, 'pop', .6), (44.3, 'pop', .5), (45.02, 'swish_zoom', .6), (45.15, 'vine_boom', .35), (45.7, 'click', .7),
      (46.92, 'quick_whoosh', .5)]
buf = np.zeros(int((D + 1) * SR))
for t, k, g in EV: add(buf, HS[k], max(0, t - 0.1), g)
buf = np.clip(buf, -1, 1)
w = wave.open(f'{SP}/r57/sfx57.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((buf * 32000).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{SP}/r56/audio/voice_A.wav', '-i', f'{SP}/r56/ts/audio/music_A.wav', '-i', f'{SP}/r57/sfx57.wav', '-filter_complex',
    f'[0]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{D - 0.1},highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];'
    '[1]aresample=48000,aformat=channel_layouts=stereo,volume=0.70[m];[m][vk]sidechaincompress=threshold=0.08:ratio=2.5:attack=30:release=400[md];'
    '[2]aresample=48000,aformat=channel_layouts=stereo,volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11,adelay=100|100,atrim=0:' + str(D) + '[o]',
    '-map', '[o]', '-ar', '48000', OUT], check=True)
print('ok')
