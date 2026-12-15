# Reel 25 (@arshad_76__): follow-up to reel 24, "the trader group is opening". Voice = audio/voice.wav (Speko gemini-3.8-flash-tts, hi-IN, 28.6 s)
# Hook from the hook bank (#1 "Main ye batana toh nahi chahta tha, par..."), share-first ending (brand.md). Times follow the word timings of the voice.
import json
D = 30.0
SECS = [(0.0, 2.4, "Ek secret… 🤫"), (2.4, 4.3, "Trader group ban raha hai!"), (4.3, 8.3, "Pichli video ka promise"),
        (8.3, 9.55, "Ab ye ho raha hai! 🎉"), (9.55, 10.65, "Rules simple hain"), (10.65, 11.95, "Sirf genuine traders ✅"),
        (11.95, 14.15, "No randoms · No tips sellers"), (14.15, 15.45, "Seats limited!"), (15.45, 20.3, "Setups · Feedback · Grow"),
        (20.3, 23.65, "Follow + comment 'IN'"), (23.65, 25.15, "Link seedha DM mein! 📩"), (25.15, D, "Ye us dost ko bhejo 📤")]
CAPS = [(0.0, "Main ye abhi batana *nahi* chahta tha,"), (1.4, "par…"), (2.5, "traders ka *GROUP* ban raha hai!"),
        (4.4, "Pichli video mein maine bola tha,"), (5.8, "chhote traders milkar ek *COMMUNITY* banayenge."), (8.3, "Toh ab ye *ho raha hai!*"),
        (9.6, "Is baar rules *simple* hain."), (10.7, "Sirf *genuine* traders."), (12.0, "No *random* accounts."), (13.0, "No *tips* bechne wale."),
        (14.2, "Aur seats *limited* hain."), (15.5, "Yahan hum *setups* share karenge,"), (17.3, "ek dusre ko *feedback* denge,"),
        (18.7, "aur saath mein *grow* karenge."), (20.4, "Join karna hai?"), (21.3, "*Follow* karo, aur comment karo *IN*."),
        (23.7, "Link seedha aapke *DM* mein."), (25.2, "Aur ye video us *trader dost* ko bhejo,"), (27.1, "jo abhi bhi *akele* trade kar raha hai.")]
VOICE_END = 28.6
C = []
for i, (s, t) in enumerate(CAPS):
    e = CAPS[i + 1][0] if i + 1 < len(CAPS) else D
    C.append({'s': s, 'e': e, 'spoken': min(e, VOICE_END) - .08, 't': t})
json.dump({'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'sections': [{'a': a, 'b': b, 'title': t} for a, b, t in SECS], 'captions': C},
          open('web/tl.json', 'w'), ensure_ascii=False, indent=1)
print('ok')
