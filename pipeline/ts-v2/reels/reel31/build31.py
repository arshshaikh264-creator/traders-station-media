# Reel 31 six-pack "trader group join": builds audio/voice_V.wav and web/tl_V.json for V in A..F
import json, subprocess
BS = [100,500,1000,1300,1600,1800,1900,2100, 2400,2800,3000,3200,3400,3600,4000,4200,4300,4400,4600,
      5000,5400,5600,5800,6100,6600,7000,7200,7400,7600,7900,8000,8500,8800,9100,9300,9700,
      10600,10600,10800,11100,11500,11700,12080,12400,
      13100,13200,13500,13600,13800,13900,14000,14200,14400,14700,15000,15300,
      15600,15800,16100,16300,16600,16700,16900,17100,17400,17700,17700,17800,18300,18500,18700,18900,19100]
BE = [500,1000,1300,1600,1800,1900,2100,2300, 2800,3000,3200,3400,3600,4000,4200,4300,4400,4600,4800,
      5400,5600,5800,6100,6600,7000,7200,7400,7600,7900,8000,8400,8800,9100,9300,9700,10000,
      10600,10800,11100,11400,11700,11900,12400,12740,
      13200,13500,13600,13800,13900,14000,14200,14400,14600,15000,15300,15500,
      15800,16100,16300,16600,16700,16900,17100,17400,17700,17700,17800,18100,18500,18700,18900,19100,19400]
BODY = [("GROUPS", "Full", "HAMARE DONO TRADER|y GROUP|y FULL|r HO CHUKE HAIN."),
        ("GROUPS", "Wait", "LEKIN ABHI BHI MERE KUCH FOLLOWERS|y ADD|r NAHI|r HO PAAYE HAIN."),
        ("NEW GROUP", "New", "ISLIYE JAB TAK MERI POORI|y FOLLOWER|y TEAM|y KO GROUP NAHI MIL JAATA, MAIN NAYE|y GROUP|y BANATA RAHUNGA."),
        ("STEP 01 · FOLLOW", "Grow", "TOH MUJHE FOLLOW|y KARKE COMMENT|y KARO: \"LET'S|y GROW!\"|y"),
        ("STEP 02 · JOIN", "Join", "PHIR BIO|y MEIN DIYE GAYE LINK|y PAR CLICK KARKE JOIN|y REQUEST|y BHEJO."),
        ("STEP 03 · APPROVE", "Okay", "MERI TEAM|y CHECK|y KAREGI KI AAPNE MUJHE FOLLOW|y KIYA HAI YA NAHI, PHIR AAPKO APPROVE|y KAR DEGI.")]
HOOKS = {
 'A': dict(n=1, theme='map', tag='SECRET', bg='Shh', pill='🤫 Secret', text="MAIN YE BATANA TOH NAHI|r CHAHTA THA, PAR... EK NAYA|y TRADER|y GROUP|y AA RAHA HAI!",
   ts=[0,200,400,700,800,900,1200,1700,2900,3200,3700,4000,4300,4400,4500], te=[200,400,700,800,900,1200,1400,2000,3200,3700,4000,4300,4400,4500,4600],
   pose=[[0, [.95, .95], ["🤲", None], None, "?"], [2.9, [2.3, 2.3], ["🙌", "🙌"], None, None]]),
 'B': dict(n=7, theme='map', tag='MEHNAT', bg='Mehnat', pill='💪 Mehnat', text="AAP BELIEVE|y NAHI KAROGE, IN TRADER|y GROUPS|y KE PEECHE KITNI MEHNAT|r LAGI HAI!",
   ts=[0,200,600,700,1200,1300,1600,1900,2000,2300,2700,3100,3400], te=[200,600,700,1200,1300,1600,1900,2000,2300,2700,3100,3400,3500],
   pose=[[0, [2.5, 2.5], ["💪", "💪"], None, None], [2.3, [.2, 2.75], [None, "☝️"], None, "!"]]),
 'C': dict(n=3, theme='sci', tag='NOT IN SCHOOL', bg='School', pill='🏫 School', text="YE BAAT SHAYAD AAPKO SCHOOL|y MEIN NAHI|r SIKHAYI GAYI HOGI, PAR... SAHI|y GROUP|y MEIN TRADING JALDI|y SEEKHTE HO!",
   ts=[100,400,700,1100,1300,1600,1700,1900,2200,2400,3000,3400,3800,4100,4200,4700,5000,5200], te=[400,700,1100,1300,1600,1700,1900,2200,2400,2800,3400,3800,4100,4200,4700,5000,5200,5300],
   pose=[[0, [.2, 2.75], [None, "☝️"], None, "!"], [3.0, [2.3, 2.3], ["🙌", "🙌"], None, None]]),
 'D': dict(n=6, theme='sci', tag='ULTA SACH', bg='Ulta', pill='🔄 Ulta sach', text="YE BAAT AAPKI SEEKHI HUI HAR CHEEZ KI BILKUL ULTI|r HAI: TRADING AKELE|r NAHI, GROUP|y KE SAATH|y SEEKHO!",
   ts=[0,400,700,900,1200,1400,1800,2100,2400,2900,3200,3600,4000,4200,4700,5100,5200,5400], te=[400,700,900,1200,1400,1800,2100,2400,2900,3200,3400,4000,4200,4500,5100,5200,5400,5700],
   pose=[[0, [.95, .95], ["🤲", None], None, "?"], [3.6, [1.45, .2], ["👉", None], None, None], [4.7, [2.3, 2.3], ["🙌", "🙌"], None, None]]),
 'E': dict(n=2, theme='hd2d', tag='MERI KAHANI', bg='Dhakke', pill='🧗 Dhakke', text="MAINE TRADING BAHUT DHAKKE|r KHA KE SEEKHI HAI, ISLIYE MAINE YE TRADER|y GROUP|y BANAYA HAI!",
   ts=[0,400,1000,1500,1900,2000,2200,2600,2800,3300,3600,3700,4000,4200,4500], te=[400,1000,1500,1900,2000,2200,2600,2800,3300,3600,3700,4000,4200,4500,4600],
   pose=[[0, [.95, .95], ["🤲", None], None, None], [2.8, [2.5, 2.5], ["💪", "💪"], None, None]]),
 'F': dict(n=5, theme='hd2d', tag='TURNING POINT', bg='Never quit', pill='🔥 Turning point', text="MAIN BAS HAAR|r MAANNE WALA THA, PAR TABHI MAINE TRADERS|y KA GROUP|y BANA LIYA!",
   ts=[100,200,500,700,1000,1200,1600,1800,2100,2400,2800,2900,3200,3500], te=[200,500,700,1000,1200,1500,1800,2100,2400,2800,2900,3200,3500,3600],
   pose=[[0, [-.55, -.55], [None, None], None, None], [1.6, [2.3, 2.3], ["🙌", "🙌"], None, "!"]]),
}
POSE_BODY = [[0.1, [.2, 2.2], [None, "✌️"], None, None], [2.4, [.95, .95], ["🤲", None], None, "?"], [5.0, [.2, 2.75], [None, "☝️"], None, "!"],
             [8.5, [2.3, 2.3], ["🙌", "🙌"], None, None], [10.6, [1.45, .2], ["👉", None], None, None], [12.0, [.2, 1.25], [None, "👍"], None, None],
             [13.1, [2.5, .2], ["☝️", None], None, None], [15.6, [.2, 2.2], [None, "👌"], None, "!"], [18.3, [-.95, -.95], [None, None], "🫶", "hearts"]]
# cards per body block: rows [text, tick time (body clock) | 0 = done from start | -1 never | -2 crossed at t3]
CARDS = [{"title": "TRADER GROUPS", "rows": [["Group 1 · FULL", 1.3], ["Group 2 · FULL", 1.6]]},
         {"title": "STATUS", "rows": [["Groups full", 0], ["Kuch followers add", -2, 4.2]]},
         {"title": "PLAN", "rows": [["Group 1", 0], ["Group 2", 0], ["Naya group", 9.1]]},
         {"title": "STEP 01", "rows": [["Follow", 10.8], ["Comment", 11.5], ["\"Let's grow\"", 12.4]]},
         {"title": "STEP 02", "rows": [["Bio link", 13.9], ["Click", 14.2], ["Join request", 15.0]]},
         {"title": "STEP 03", "rows": [["Team check", 16.1], ["Follow verified", 17.1], ["Approved", 18.7]]}]
SFX_BODY = [['quick_whoosh', b - .08, .55] for b in [2.4, 5.0, 10.6, 13.1, 15.6]] + [['right', t, .35] for t in [1.3, 1.6, 9.1, 10.8, 11.5, 12.4, 13.9, 14.2, 15.0, 16.1, 17.1, 18.7]] + \
    [['magic_reveal', 1.6, .45], ['wrong', 4.2, .45], ['pop', 2.45, .5], ['pop', 5.05, .5], ['click', 14.2, .7], ['keyboard_typing', 11.5, .35], ['magic_reveal', 18.3, .5], ['pop', 19.45, .5]]
GAP = .35
def words(s):
    out = []
    for tok in s.split(' '):
        w, _, e = tok.partition('|'); out.append((w, e))
    return out
for V, h in HOOKS.items():
    hd = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'audio/hook{h["n"] if False else "XYZ"}.wav'.replace('XYZ', str(list(HOOKS).index(V) + 1))]).decode())
    OFF = round(hd + GAP, 3); hk = list(HOOKS).index(V) + 1
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'audio/hook{hk}.wav', '-i', 'audio/body.wav', '-filter_complex',
                    f'[0]apad=pad_dur={GAP}[h];[h][1]concat=n=2:v=0:a=1', '-ar', '48000', f'audio/voice_{V}.wav'], check=True)
    hw = words(h['text']); assert len(hw) == len(h['ts']) == len(h['te']), (V, len(hw), len(h['ts']), len(h['te']))
    blocks = [{"tag": h['tag'], "bg": h['bg'], "a": 0.0, "words": [{"w": w, "e": e, "s": s / 1000, "d": d / 1000} for (w, e), s, d in zip(hw, h['ts'], h['te'])]}]
    allw = [[s / 1000, d / 1000] for s, d in zip(h['ts'], h['te'])]
    i = 0
    for tag, bg, txt in BODY:
        ws = words(txt); bw = []
        for w, e in ws:
            bw.append({"w": w, "e": e, "s": round(OFF + BS[i] / 1000, 3), "d": round(OFF + BE[i] / 1000, 3)}); allw.append([bw[-1]['s'], bw[-1]['d']]); i += 1
        blocks.append({"tag": tag, "bg": bg, "a": round(bw[0]['s'] - .1, 3), "words": bw})
    assert i == len(BS) == len(BE), (i, len(BS), len(BE))
    end = OFF + 19.4; D = round(end + 1.9, 2)
    sh = lambda v: round(v + OFF, 3)
    cards = [None] + [{"title": c["title"], "rows": [[r[0], sh(r[1]) if r[1] > 0 else r[1]] + ([sh(r[2])] if len(r) > 2 else []) for r in c["rows"]]} for c in CARDS]
    pose = h['pose'] + [[sh(p[0])] + p[1:] for p in POSE_BODY]
    labels = [[h['pill'], 'info', .5, blocks[1]['a']], ['FULL', 'warn', sh(1.6), sh(2.4)], ['🔗 Link in bio', 'info', sh(13.9), sh(15.6)],
              ['✅ APPROVED', 'ok', sh(18.7), 99], ['@arshad_76__', 'handle', sh(19.4), 99]]
    sfx = [['vine_boom', .05, .5], ['riser', max(0, OFF - 1.7), .35], ['pop', .55, .45]] + [[n, sh(t), g] for n, t, g in SFX_BODY]
    tl = {"fps": 30, "width": 1080, "height": 1920, "duration": D, "theme": h['theme'], "ver": V, "hook": h['n'], "off": OFF, "blocks": blocks, "words": allw,
          "cards": cards, "pose": pose, "labels": labels, "topst": [0, sh(10.6), sh(13.1), sh(15.6), sh(19.4)], "wash": [0, 1, 4, 6], "sfx": sfx, "hot": sh(10.6)}
    json.dump(tl, open(f'web/tl_{V}.json', 'w'), ensure_ascii=False)
    print(V, h['theme'], 'hook', h['n'], 'off', OFF, 'dur', D)
