TITLE = "Mid-air refueling: udte jet mein fuel kaise"
BEATS = [["b1",0,9.7,"TANKER"],["b2",9.7,17.7,"SYNC"],["b3",17.7,28.9,"BOOM"],["b4",28.9,36.2,"DROGUE"],["b5",36.2,42.8,"FUEL"],
 ["b6",42.8,49.1,"3 JETS"],["b7",49.1,51.9,"NIGHT"],["b8",51.9,59.4,"AIR FORCE ONE"],["b9",59.4,999,"FOLLOW"]]
HEADS = {"b1":[(0.0,"25,000 FT KI HEIGHT PE",40,"gr"),(0.1,"MID-AIR REFUEL",104,"y")],
 "b2":[(9.7,"STEP 01 · SYNC",40,"gr"),(9.8,"SAME SPEED",112,"w")],
 "b3":[(17.7,"METHOD 01",40,"gr"),(17.8,"FLYING BOOM",112,"y")],
 "b4":[(28.9,"METHOD 02",40,"gr"),(29.0,"PROBE & DROGUE",96,"w")],
 "b5":[(36.2,"FUEL TRANSFER",40,"gr"),(36.3,"KUCH MINUTES",104,"g")],
 "b6":[(42.8,"EK SAATH",40,"gr"),(42.9,"3 JETS",124,"y")],
 "b7":[(49.1,"RAAT MEIN BHI",40,"gr"),(49.2,"NIGHT OPS",112,"w")],
 "b8":[(51.9,"USA",40,"gr"),(52.0,"AIR FORCE ONE",100,"y")],
 "b9":[(59.4,"AISE HI EXPLAINERS",40,"gr"),(59.5,"FOLLOW KARO",108,"g")]}
HOOKH = {"A":[("FUEL KHATAM?",104,"r")],"B":[("25,000 FT",120,"y")],"C":[("UDTE JET MEIN FUEL?",80,"w")]}
HOOK = {"A":[(0.1,"Fighter jet ka *FUEL* hawa mein"),(1.7,"*KHATAM* ho jaaye toh?")],
 "B":[(0.1,"*25,000 FEET* ki height pe"),(1.6,"jet mein *PETROL* kaise bharte hain?")],
 "C":[(0.1,"Udte hue jet mein *FUEL* bharna?"),(2.0,"Haan dosto, ye *SACH* hai!")]}
BODY0 = [(0.0,"Isse kehte hain *MID-AIR REFUELING*"),(2.8,"ye bada *TANKER* plane"),(4.1,"aasmaan mein udta hua *PETROL PUMP* hai"),(6.4,"jo *1 LAKH LITRE* se bhi zyada"),(8.5,"*FUEL* le jaata hai"),
 (9.9,"Pehle dono planes *EK HI SPEED*"),(11.9,"*EK HI HEIGHT* aur *EK HI DIRECTION*"),(13.8,"mein udte hain"),(14.5,"Isliye *RELATIVE SPEED*"),(16.3,"lagbhag *ZERO* ho jaati hai"),
 (17.7,"Ab tanker se ek lambi *TELESCOPIC PIPE*"),(20.4,"nikalti hai"),(21.1,"jise *FLYING BOOM* kehte hain"),(23.1,"Operator *JOYSTICK* se"),(24.3,"iske *CHHOTE WINGS* control karke"),(25.9,"ise seedha jet ke *FUEL PORT*"),(27.5,"mein *LOCK* kar deta hai"),
 (29.0,"Doosra tareeka hai *PROBE & DROGUE*"),(31.2,"isme pipe ke end pe"),(32.4,"*SHUTTLECOCK* jaisi basket hoti hai"),(34.2,"aur pilot khud apna *PROBE*"),(35.6,"usme ghusata hai"),
 (36.2,"Ek fighter jet mein lagbhag"),(37.9,"*4,000 SE 10,000 LITRE* fuel aata hai"),(40.5,"aur ye sirf *KUCH MINUTES* mein bhar jaata hai"),
 (42.9,"Kuch tankers toh ek saath"),(44.4,"*TEEN JETS* ko fuel de sakte hain"),(46.3,"India ka *IL-78* bhi yahi karta hai"),
 (49.2,"*SPECIAL LIGHTS* ki madad se"),(50.6,"ye kaam *RAAT* mein bhi hota hai"),
 (51.9,"Aur America ka *AIR FORCE ONE*"),(53.6,"bhi hawa mein *REFUEL* ho sakta hai"),(55.4,"yaani *BINA ZAMEEN* pe utre"),(57.2,"*LAMBE SAMAY* tak udta reh sakta hai"),
 (59.5,"Aise hi aur explainers ke liye"),(61.0,"follow karo *TRADERS STATION*")]
HOOKE = {"A":[["stamp",0.6,None,"FUEL LOW",540,1140,70,"r"]],
 "B":[["stamp",0.5,None,"FUEL LOW",540,1140,70,"r"]],
 "C":[["stamp",0.6,None,"FUEL LOW",540,1140,70,"r"]]}
BODYE = [
 ["tag",0.3,2.7,"MID-AIR REFUELING",540,1150],
 ["tag",4.1,6.3,"UDTA PETROL PUMP",540,1150],["icon",4.4,6.3,"pump",860,760,110,"y"],
 ["num",6.6,9.6,"1,00,000+ L",540,1120,96,"y"],
 ["card",9.9,14.3,"SPEED = SPEED",540,1150,0,80,"rgba(57,255,20,.14)"],
 ["card",11.9,14.3,"HEIGHT = HEIGHT",540,1050,0,80],["card",12.9,14.3,"DIRECTION = DIRECTION",540,950,0,80],
 ["num",14.6,17.6,"RELATIVE SPEED ≈ 0",540,1120,72,"g"],
 ["tag",19.4,22.9,"TELESCOPIC PIPE",540,1160],
 ["card",23.1,25.8,"OPERATOR + JOYSTICK",540,1160,0,80],
 ["tag",26.0,28.8,"FUEL PORT",540,1160],["stamp",27.6,28.8,"LOCKED",800,760,56,"g"],
 ["tag",29.2,32.3,"PROBE & DROGUE",540,1160],["tag",32.5,36.1,"SHUTTLECOCK BASKET",540,1160],["mark",35.8,36.1,1,840,760,60],
 ["num",38.0,42.7,"4,000–10,000 L",540,1110,84,"y"],["stamp",40.8,42.7,"KUCH MINUTES",780,760,48,"g"],
 ["burst",44.4,49.0,"1",300,760,46,"y",44],["burst",44.6,49.0,"2",540,760,46,"y",44],["burst",44.8,49.0,"3",780,760,46,"y",44],
 ["flag",46.3,49.0,"IN",540,1150,130],["lab",46.5,49.0,"IL-78",720,1165,44,"w"],
 ["icon",49.3,51.8,"moon",840,760,100,"gold"],["tag",49.5,51.8,"SPECIAL LIGHTS",540,1160],
 ["flag",52.1,59.3,"US",540,1150,130],["stamp",55.5,59.3,"BINA ZAMEEN PE UTRE",540,760,46,"y"],
 ["follow",59.6,None]]
TURN = 17.7; Q = 49.1; RISERS = [16.5, 42.0]
