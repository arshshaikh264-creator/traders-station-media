import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),2)
BODY0=[(0.0,"Ye main nahi keh raha."),(1.4,"*SONIA GANDHI* ki nayi memoir *BELONGING*"),(5.4,"par desh ke *BADE AKHBAAR* keh rahe hain"),
(7.8,"Maine poori kitaab nahi padhi"),(9.3,"par jo hisse saamne aaye"),(10.6,"unmein *FACTUAL GALTIYON* ki"),(12.9,"*LAMBI LIST* hai"),
(14.3,"*INDIA TODAY* ne karib *55 GALTIYAN* gini"),(17.1,"aur ye *DO TARAH* ki hain"),(18.6,"Pehli: *ELEMENTARY MISTAKES*"),
(20.4,"jaise *AHMEDABAD* ko Gujarat ki *CAPITAL* bataya"),(23.2,"jabki capital hai *GANDHINAGAR*"),(25.2,"*RSS* ki sthapna *1921* likhi"),(27.8,"jabki RSS bana *1925* mein"),
(30.6,"Unke apne political secretary *AHMED PATEL*"),(33.0,"ki maut *2022* likhi"),(35.2,"jabki wo gaye *NOVEMBER 2020* mein"),
(38.2,"Aisi galtiyon ko *TYPO* maan lo"),(41.8,"par kuch baatein"),(43.5,"*CHHODI NAHI* ja sakti"),(44.9,"jaise *EMERGENCY*"),
(46.5,"*CREDIT* dena hoga"),(47.5,"kitaab mein wo khud maanti hain"),(49.2,"Emergency *GALAT* thi"),(50.7,"par sawaal hai:"),(51.7,"*GALTI KISKI?*"),
(53.5,"*CRITICS* ka kehna hai"),(54.6,"kitaab zyada blame *SANJAY GANDHI* par daalti hai"),
(57.1,"Dekho, *SANJAY GANDHI* par sawaal"),(59.5,"*JAYAZ* hain"),(60.2,"*JABRAN NASBANDI*"),(62.0,"Emergency ka *KAALA SACH* hai"),
(63.8,"Lekin *RECORD SAAF* hai"),(65.1,"*12 JUNE 1975*"),(67.4,"*ALLAHABAD HIGH COURT* ne"),(68.6,"*INDIRA GANDHI* ka election"),(69.4,"*VOID* kar diya"),
(71.2,"*13 DIN BAAD*"),(72.2,"*25 JUNE* ki raat"),(73.5,"*PRIME MINISTER* ki salah par"),(74.8,"*PRESIDENT* ne"),(76.1,"*EMERGENCY* laga di"),
(77.8,"*CABINET* ko bataya gaya"),(78.5,"*AGLI SUBAH!*"),(80.1,"Phir *OPPOSITION LEADERS* jail mein"),(82.2,"*PRESS CENSORSHIP*"),(83.9,"aur *1 LAKH* se zyada log *DETAIN*"),
(86.1,"Ye sab us sarkar ke under hua"),(88.4,"jiski *CONSTITUTIONAL AUTHORITY*"),(90.0,"*PM* ke paas thi"),
(91.6,"Aur Sanjay Gandhi ka"),(93.2,"*1980* mein nidhan ho gaya"),(94.8,"aaj wo *JAWAB DENE* ke liye nahi hain"),
(97.1,"Sanjay kai *GALAT FAISLON* mein the"),(99.7,"par Emergency ki *ZIMMEDARI*"),(102.6,"*INDIRA GANDHI* ki banti hai"),
(104.8,"Memoir mein *TAREEKH* ki galti maaf"),(107.8,"par *HISTORY REWRITE* hogi"),(109.7,"toh *SAWAAL* uthenge"),(110.9,"aur *SAHI WAJAH* se"),
(112.6,"Trader ho ya voter"),(114.3,"sabak ek hai:"),(115.5,"*HEADLINE* nahi, *PRIMARY SOURCE* padho"),
(118.4,"*ANNUAL REPORT* padho"),(119.7,"promoter ki *KAHANI* nahi"),
(121.6,"Comment mein batao:"),(122.9,"*MEMOIR* par bharosa"),(124.3,"ya *RECORD* par?"),
(125.4,"*FOLLOW* karo *TRADERS STATION*"),(127.1,"*JAI HIND, JAI BHARAT!*")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"Ek kitaab,"),(1.3,"karib *55 GALTIYAN*..."),(2.5,"aur sabse bada sawaal,"),(4.4,"*EMERGENCY* par!")],
 'B':[(0.0,"*AHMEDABAD*, Gujarat ki capital?"),(2.1,"*RSS*, *1921* mein bana?"),(4.7,"ye galtiyan ek *BADI MEMOIR* mein chhapi hain")],
 'C':[(0.0,"*25 JUNE 1975* ki raat"),(3.1,"desh mein *EMERGENCY* lagi"),(4.8,"par aaj uska *BLAME*"),(6.4,"*KIS PAR* daala ja raha hai?")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.3,"1975 mein *EMERGENCY*"),(3.8,"kisne lagayi thi?"),(5.0,"*SANJAY GANDHI* ne,"),(6.0,"ya *INDIRA GANDHI* ki sarkar ne?")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+1.2,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
