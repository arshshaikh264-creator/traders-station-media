# Reel 32 · Day 1 v2 (main feed) · Map Explainer street ride -> web/tl.json
import json, re
W = json.load(open('audio/words.json'))
CAP = [(0,"*Day 1.*"),(0.9,"Trading seekhna *shuru*,"),(2.1,"bilkul *zero* se."),(3.6,"Aur pehla *sawaal*:"),(5.0,"trading hoti *kya* hai?"),
 (6.7,"Trading ka formula *simple* hai:"),(8.5,"*buy* plus *sell*."),(10.2,"Gold *$3,700* pe *sasta* khareeda,"),(13.0,"*$3,800* pe *mehnga* becha,"),
 (14.9,"aur beech ka *$100*,"),(16.6,"wahi tumhara *PROFIT*."),(17.6,"Share market mein har *company*"),(19.2,"chhote-chhote *hisson* mein bati hoti hai,"),
 (21.0,"aur ek *share* matlab"),(22.3,"us company ka ek chhota sa *hissa*."),(24.5,"Market *chaar* type ke hote hain."),
 (26.4,"*Equity*, jahan company ke shares trade hote hain."),(29.3,"*F&O*, jahan shares nahi, *contracts* trade hote hain."),
 (32.4,"*Commodity*, jaise gold, silver aur oil."),(35.5,"Aur *Crypto*, jaise Bitcoin."),(37.2,"Aur is series mein hamara *focus*"),(39.4,"rahega *GOLD*."),
 (40.7,"Is reel ko *SAVE* karo,"),(41.8,"kyunki *30 din* ka safar yahin se shuru hota hai."),(44.4,"In sabka price dikhta hai *chart* pe,"),
 (46.4,"aur chart banta hai *candles* se."),(48.6,"Har candle batati hai:"),(49.8,"*Open*, *High*,"),(51.0,"*Low* aur *Close*."),
 (52.4,"*Green* candle matlab price upar,"),(54.0,"*red* candle matlab neeche."),(55.5,"Ab ek *sach* baat:"),(56.8,"market *khatarnak* nahi hai."),
 (58.5,"Bina seekhe *jaldi ameer* banne ki soch"),(60.6,"*khatarnak* hai."),(61.7,"Kyunki trading *gambling* nahi,"),(63.4,"trading ek *SKILL* hai."),
 (65.3,"Toh *shuruaat* aise karo:"),(67.0,"Pehle *seekho*."),(68.1,"Mere reels ke concepts chart pe *mark* karo."),(70.6,"Phir bina paise ke *practice* karo."),
 (72.5,"Aur *real paisa* sirf utna lagao,"),(74.4,"jitna loss tumhari *neend* na udaaye."),(76.7,"Isliye yaad rakho:"),(78.0,"*paisa* baad mein,"),
 (79.1,"*seekhna* pehle."),(80.0,"Kal, *Day 2* mein jaanenge,"),(81.6,"traders *kitne type* ke hote hain,"),(83.2,"aur tum *kaun sa* trader banna chahte ho?"),
 (85.2,"Follow karo, *Trade with Arshad*."),(86.6,"Kal milte hain.")]
SEC = [(0,"DAY 1 · ZERO SE"),(6.6,"TRADING FORMULA"),(17.5,"SHARE = HISSA"),(24.4,"MARKET KE 4 TYPE"),(37.1,"FOCUS: GOLD"),(40.6,"30 DIN KA SAFAR"),
 (44.3,"CHART + CANDLES"),(55.4,"SACH BAAT"),(65.2,"SHURUAAT KAISE KAREIN"),(76.6,"YAAD RAKHO"),(79.9,"KAL · DAY 2"),(85.0,"TRADE WITH ARSHAD")]
ws = [(w['start_ms']/1000, max(w['end_ms'], w['start_ms']+120)/1000) for w in W]
D = 88.8
caps = [(a, re.sub(r'\*([^*]+)\*([.,:?!…]+)', r'*\1\2*', b)) for a, b in CAP]
C = []
for i, (s, tx) in enumerate(caps):
    nxt = caps[i+1][0] if i+1 < len(caps) else D
    spoken = [e for a, e in ws if s - .05 <= a < nxt - .05]
    C.append({'s': s, 'e': nxt, 'se': max(spoken) if spoken else nxt, 't': tx})
secs = [{'a': a, 'b': (SEC[i+1][0] if i+1 < len(SEC) else D), 'title': tt} for i, (a, tt) in enumerate(SEC)]
json.dump({'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'sections': secs, 'captions': C, 'words': ws}, open('web/tl.json', 'w'), ensure_ascii=False)
print('caps', len(C), 'D', D)
