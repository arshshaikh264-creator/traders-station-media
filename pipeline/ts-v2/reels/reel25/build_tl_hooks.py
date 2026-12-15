# Reel 25 hook variants: hook bank #2-#7 + the shared body of reel 25 (voice.wav from 4.25 s on).
# usage: python3 build_tl_hooks.py  -> web/tl_h{n}.json, audio/voice_h{n}.wav
import json, subprocess
base = json.load(open('web/tl.json'))
CUT = 4.25
H = {
 2: dict(g=4.1, title="Dhakke kha ke seekha… 😮‍💨", caps=[(0, "Maine trading bahut *dhakke* kha ke seekhi hai."), (2.2, "*Akele.*"), (3.0, "Isliye ab…")]),
 3: dict(g=6.7, title="School mein nahi sikhaya! 🏫", caps=[(0.1, "Ye baat shayad aapko *school* mein"), (1.6, "nahi sikhayi gayi hogi,"), (2.5, "par… trading *akele* nahi,"), (4.4, "*saath* mein seekhi jaati hai."), (6.0, "Isliye…")]),
 4: dict(g=6.4, title="Saalon ka lesson, 1 line mein ⏱️", caps=[(0, "Mujhe ye samajhne mein *saalon* lag gaye,"), (2.0, "par main aapko *ek line* mein samjha dunga:"), (4.1, "*akele* trade mat karo."), (5.6, "Isliye…")]),
 5: dict(g=6.5, title="Haar maanne wala tha…", caps=[(0, "Main bas *haar* maanne wala tha,"), (1.8, "par tabhi maine socha,"), (3.4, "*akele* kyun ladna?"), (5.2, "Isliye…")]),
 6: dict(g=7.3, title="Sab ulta hai! 🔄", caps=[(0.1, "Ye baat aapki seekhi hui har cheez ki"), (2.2, "*bilkul ulti* hai:"), (3.3, "trading mein *competition* nahi,"), (5.0, "*community* jitati hai."), (6.7, "Isliye…")]),
 7: dict(g=5.2, title="Kitni mehnat lagi! 😤", caps=[(0, "Aap *believe* nahi karoge"), (1.3, "ki is group ke peeche"), (2.3, "kitni *mehnat* lagi hai."), (3.8, "Par *finally*…")]),
}
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
for n, h in H.items():
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'audio/hook{n}.wav', '-af', 'areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', '-ar', '48000', f'audio/hook{n}_t.wav'], check=True)
    L = dur(f'audio/hook{n}_t.wav'); off = round(L + .15 - CUT, 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'audio/hook{n}_t.wav', '-ss', str(CUT), '-i', 'audio/voice.wav', '-filter_complex',
                    '[0]apad=pad_dur=0.15[a];[a][1]concat=n=2:v=0:a=1,aformat=sample_rates=48000:channel_layouts=mono[o]', '-map', '[o]', f'audio/voice_h{n}.wav'], check=True)
    vend = dur(f'audio/voice_h{n}.wav'); D = round(vend + 1.4, 1)
    secs = [{'a': 0.0, 'b': h['g'] - .1, 'title': h['title']}, {'a': h['g'] - .1, 'b': L + .2, 'title': base['sections'][1]['title']}]
    for s in base['sections'][2:]: secs.append({'a': round(s['a'] + off, 3), 'b': round(s['b'] + off, 3), 'title': s['title']})
    secs[2]['a'] = L + .2; secs[-1]['b'] = D
    caps = list(h['caps']) + [(h['g'], "traders ka *GROUP* ban raha hai!")] + [(round(c['s'] + off, 3), c['t']) for c in base['captions'][3:]]
    C = []
    for i, (s, t) in enumerate(caps):
        e = caps[i + 1][0] if i + 1 < len(caps) else D
        C.append({'s': s, 'e': e, 'spoken': min(e, vend) - .08, 't': t})
    json.dump({**base, 'duration': D, 'hook': n, 'off': off, 'hookLen': L, 'sections': secs, 'captions': C}, open(f'web/tl_h{n}.json', 'w'), ensure_ascii=False, indent=1)
    print(n, 'hook', round(L, 2), 'off', off, 'total', D)
