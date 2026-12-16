# Reel 28 · Day 1 (main feed) · Map Explainer (Comic). -> web/tl.json
import json, re, subprocess
W = json.load(open('audio/words.json'))  # voice word timings (ms)
CAP = [(0,"*Day 1.*"),(1.3,"Aaj se trading seekhna *shuru*,"),(3.1,"bilkul *zero* se."),(4.4,"Aur pehla sawaal:"),(5.5,"trading hoti *kya* hai?"),
 (7.0,"Formula bahut *simple* hai:"),(8.8,"*kharido*, aur *becho*."),(10.8,"Maan lo aapne gold"),(12.0,"*₹100* pe *sasta* khareeda,"),(13.9,"aur *₹110* pe *mehnga* becha."),
 (16.2,"Beech ke *₹10*,"),(17.3,"wahi aapka *PROFIT*."),(19.1,"Ab *share market*."),(20.4,"Har company chhote-chhote"),(22.0,"*hisson* mein bati hoti hai,"),
 (23.2,"aur ek *share* matlab"),(24.4,"us company ka ek chhota sa *hissa*."),(26.5,"Market ke *chaar* bade type hain:"),(28.3,"*Equity*,"),(28.9,"jahan company ke shares trade hote hain."),
 (31.0,"*F&O*,"),(31.6,"jahan shares nahi, *contracts* trade hote hain."),(34.2,"*Commodity*,"),(34.9,"jaise gold, silver aur crude."),(36.9,"Aur *Crypto*, jaise Bitcoin."),
 (38.7,"Har cheez ka price"),(39.8,"*chart* pe dikhta hai,"),(40.9,"aur chart bante hain *candles* se."),(42.7,"Har candle *chaar* cheezein batati hai:"),
 (44.7,"*Open*, *High*,"),(46.0,"*Low* aur *Close*."),(47.4,"*Green* candle matlab price upar gaya,"),(49.3,"*red* matlab neeche."),
 (50.7,"Ab ek *sach* baat:"),(51.8,"market *khatarnak* nahi hai."),(53.6,"Bina seekhe *jaldi ameer*"),(55.0,"banne ki soch *khatarnak* hai."),
 (56.8,"Kyunki trading *juaa* nahi,"),(58.4,"ek *SKILL* hai."),(59.0,"Toh *shuruaat* aise karo:"),(60.5,"pehle concepts *seekho*,"),(61.8,"aur chart pe *mark* karo."),
 (63.3,"Phir bina paise ke *practice*."),(64.9,"Aur *real paisa* utna hi lagao,"),(66.7,"jitna doobne pe bhi"),(67.7,"aap *chain* se so sako."),
 (69.1,"Agle *30 din*,"),(70.0,"hum ye poora *map* step by step cover karenge,"),(72.7,"toh ye reel *SAVE* karo."),
 (74.1,"Kal, *Day 2* mein:"),(75.3,"trader *kitne type* ke hote hain,"),(76.7,"aur aapko *kaunsa* banna hai?"),(78.1,"Follow karo,"),(78.8,"*Trade with Arshad*."),(80.0,"Kal milte hain.")]
SEC = [(0,"DAY 1 · ZERO SE"),(6.9,"TRADING FORMULA"),(18.9,"SHARE = HISSA"),(26.3,"MARKET KE 4 TYPE"),(38.5,"CHART + CANDLES"),(50.5,"SACH BAAT"),(58.9,"SHURUAAT KAISE KAREIN"),(68.9,"30 DIN KA MAP"),(73.9,"KAL · DAY 2"),(78.0,"TRADE WITH ARSHAD")]
ws = [(w['start_ms']/1000, max(w['end_ms'], w['start_ms']+120)/1000) for w in W]
D = 83.0
caps = [(a, re.sub(r'\*([^*]+)\*([.,:?!…]+)', r'*\1\2*', b)) for a, b in CAP]
C = []
for i, (s, tx) in enumerate(caps):
    nxt = caps[i+1][0] if i+1 < len(caps) else D
    spoken = [e for a, e in ws if s - .05 <= a < nxt - .05]
    C.append({'s': s, 'e': nxt, 'se': max(spoken) if spoken else nxt, 't': tx})
secs = [{'a': a, 'b': (SEC[i+1][0] if i+1 < len(SEC) else D), 'title': tt} for i, (a, tt) in enumerate(SEC)]
json.dump({'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'sections': secs, 'captions': C, 'words': ws}, open('web/tl.json', 'w'), ensure_ascii=False, indent=0)
print('caps', len(C), 'D', D)
