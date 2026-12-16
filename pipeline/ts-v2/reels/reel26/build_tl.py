# Reel 26 six-pack: hook n (look) + 0.25 s + shared body. -> web/tl_V.json, audio/voice_V.wav
import json, subprocess, re
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
LOOK = {'A':1,'B':2,'C':3,'D':4,'E':5,'F':6}
H = {
 1: ("Ye basic koi nahi batata 🤫", [(0,"Main ye *batana* toh nahi chahta tha,"),(1.8,"par… trading ka poora *basic*"),(3.4,"sirf *1 minute* ka hai.")]),
 2: ("Dhakke kha ke seekha 😮‍💨", [(0,"Maine ye sab bahut *dhakke*"),(1.35,"kha ke seekha hai."),(2.4,"Aapko *nahi* khane padenge.")]),
 3: ("School mein nahi sikhaya! 🏫", [(0,"Ye baat shayad aapko *school* mein"),(1.5,"nahi sikhayi gayi hogi,"),(2.35,"par… market mein *paisa*"),(4.3,"banta *kaise* hai?")]),
 4: ("Saalon ka lesson, 1 minute mein ⏱️", [(0,"Mujhe ye samajhne mein"),(1.05,"*saalon* lag gaye,"),(2.0,"par main aapko ye *1 minute* mein"),(3.3,"samjha dunga.")]),
 5: ("Haar maanne wala tha…", [(0,"Main bas *haar* maanne wala tha,"),(1.75,"par tabhi maine trading"),(3.05,"*zero* se dobara seekhi.")]),
 6: ("Sab ulta hai! 🔄", [(0,"Ye baat aapki seekhi hui"),(1.55,"har cheez ki"),(2.4,"*bilkul ulti* hai:"),(3.8,"trading *jua* nahi hai.")]),
}
BODY = [(0,"Trading ka *formula* simple hai:"),(1.65,"*sasta* khareedo,"),(2.55,"*mehnga* becho."),(3.55,"Beech ka farak,"),(4.45,"wahi aapka *PROFIT*."),
 (5.75,"*Share* matlab, kisi *company* ka"),(6.95,"ek chhota sa *hissa*."),(8.35,"Market ke *chaar* bade type hain:"),(10.25,"*Equity*, *F&O*,"),(11.65,"*Commodity* aur *Crypto*."),
 (13.35,"Har cheez ka price"),(14.25,"*chart* pe dikhta hai,"),(15.15,"aur chart bante hain *candles* se."),(17.05,"*Green* candle, price upar."),(18.85,"*Red* candle, price neeche."),
 (20.3,"Aur sabse *zaroori* baat:"),(21.65,"trading *gambling* nahi,"),(22.95,"ek *SKILL* hai."),(24.15,"Pehle *seekho*,"),(24.95,"phir *paisa* lagao."),
 (26.15,"Ye reel *SAVE* karo"),(27.15,"aur us *dost* ko *bhejo*"),(28.25,"jo trading *shuru*"),(28.75,"karna chahta hai 📤")]
SEC = [(0,"SASTA KHAREEDO, MEHNGA BECHO"),(5.6,"SHARE = COMPANY KA HISSA"),(8.2,"MARKET KE 4 TYPE"),(13.2,"CHART = CANDLES 🕯️"),(20.25,"SKILL HAI, JUA NAHI"),(24.1,"PEHLE SEEKHO, PHIR PAISA"),(26.05,"SAVE KARO 🔖|DOST KO BHEJO 📤")]
for V, n in LOOK.items():
    L = dur(f'audio/hook{n}.wav'); off = round(L + .25, 3)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'audio/hook{n}.wav','-i','audio/body.wav','-filter_complex','[0]apad=pad_dur=0.25[a];[a][1]concat=n=2:v=0:a=1,aformat=sample_rates=48000:channel_layouts=mono[o]','-map','[o]',f'audio/voice_{V}.wav'],check=True)
    vend = dur(f'audio/voice_{V}.wav'); D = round(vend + 1.4, 1)
    secs = [{'a':0.0,'b':off,'title':H[n][0]}] + [{'a':round(a+off,3),'b':round((SEC[i+1][0] if i+1<len(SEC) else 0)+off,3),'title':tt} for i,(a,tt) in enumerate(SEC)]
    secs[-1]['b'] = D
    caps = list(H[n][1]) + [(round(s+off,3),tx) for s,tx in BODY]
    caps = [(a, re.sub(r'\*([^*]+)\*([.,:?!…]+)', r'*\1\2*', b)) for a, b in caps]
    C = [{'s':s,'e':(caps[i+1][0] if i+1<len(caps) else D),'t':tx} for i,(s,tx) in enumerate(caps)]
    json.dump({'fps':30,'width':1080,'height':1920,'duration':D,'hook':n,'off':off,'sections':secs,'captions':C}, open(f'web/tl_{V}.json','w'), ensure_ascii=False, indent=1)
    print(V, 'hook', n, 'L', round(L,2), 'D', D)
