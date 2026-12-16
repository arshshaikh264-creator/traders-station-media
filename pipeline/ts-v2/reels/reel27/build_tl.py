# Reel 27 six-pack (topic 2): hook n (look) + 0.25 s + shared body. -> web/tl_V.json, audio/voice_V.wav
import json, subprocess, re
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
LOOK = {'A':1,'B':2,'C':3,'D':4,'E':5,'F':6}
H = {
 1: ("Sahi order 🤫", [(0,"Main ye *batana* toh nahi chahta tha,"),(1.3,"par… trading seekhne ka"),(2.75,"*sahi order* ye hai.")]),
 2: ("Dhakke kha ke seekha 😮‍💨", [(0,"Maine ye sab bahut *dhakke*"),(1.45,"kha ke seekha hai."),(2.45,"Ab bas ye *order* follow karo.")]),
 3: ("School mein nahi sikhaya! 🏫", [(0,"Ye baat shayad aapko *school* mein"),(1.45,"nahi sikhayi gayi hogi,"),(2.7,"par… trading seekhne ka bhi"),(4.4,"ek *ORDER* hota hai.")]),
 4: ("Saalon ka lesson, 1 minute mein ⏱️", [(0,"Mujhe ye samajhne mein"),(1.05,"*saalon* lag gaye,"),(2.0,"par main aapko ye *1 minute* mein"),(3.3,"samjha dunga.")]),
 5: ("Haar maanne wala tha…", [(0,"Main bas *haar* maanne wala tha,"),(2.0,"par tabhi maine ye *chaar* cheezein"),(3.6,"*order* mein seekhi.")]),
 6: ("Sab ulta hai! 🔄", [(0,"Ye baat aapki seekhi hui"),(1.35,"har cheez ki *bilkul ulti* hai:"),(3.4,"trading mein sabse zaroori cheez"),(5.4,"*chart* nahi hai.")]),
}
BODY = [(0,"Trading *seekhni* hai?"),(1.1,"Toh ye *chaar* cheezein,"),(2.4,"isi *ORDER* mein seekho."),(3.85,"Number 1: *Price Action*."),(5.75,"*Chart* padhna seekho:"),
 (6.95,"*trend*, *support*, *resistance*."),(9.05,"Number 2:"),(9.85,"*Fundamental Analysis*."),(11.45,"*News* aur *data* se"),(12.35,"market kyun hilta hai, ye samjho."),
 (14.85,"Number 3: *Risk Management*."),(16.65,"Har trade pe *stop loss*,"),(18.15,"aur ek trade mein *poora paisa*"),(19.85,"kabhi *nahi*."),(20.55,"Aur number 4,"),(21.25,"*sabse zaroori*:"),
 (22.35,"*Trading Psychology*."),(24.05,"Loss ke baad *revenge trade* nahi,"),(25.85,"greed mein *over trading* nahi."),(27.65,"Ye chaar cheezein seekh li,"),(29.25,"toh aapki *foundation* strong ho jayegi."),
 (31.45,"Ise *SAVE* karo"),(32.35,"aur comment mein likho:"),(33.35,"aapke liye sabse *mushkil* number"),(34.65,"kaunsa hai? 💬")]
SEC = [(0,"4 CHEEZEIN, ISI ORDER MEIN"),(3.75,"#1 PRICE ACTION 📊"),(9.0,"#2 FUNDAMENTAL ANALYSIS 📰"),(14.75,"#3 RISK MANAGEMENT 🛡️"),(20.5,"#4 SABSE ZAROORI: PSYCHOLOGY 🧠"),(27.6,"FOUNDATION STRONG 💪"),(31.35,"SAVE KARO 🔖|COMMENT: KAUNSA NUMBER? 💬")]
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
