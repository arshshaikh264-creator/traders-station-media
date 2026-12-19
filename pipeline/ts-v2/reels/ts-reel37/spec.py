TITLE = "Trading from zero · Day 1: trading kya hai"
BEATS = [["b1",0,4.5,"DAY 1"],["b2",4.5,15.2,"TRADING"],["b3",15.2,22.6,"SHARE"],["b4",22.6,36.2,"4 MARKETS"],["b5",36.2,40.2,"START"],
 ["b6",40.2,54.3,"CANDLE"],["b7",54.3,64.9,"HARD TRUTH"],["b8",64.9,76.4,"SKILL"],["b9",76.4,80.3,"RULE"],["b10",80.3,999,"DAY 2"]]
HEADS = {"b1":[(0.0,"TRADING FROM ZERO",40,"gr"),(0.1,"DAY 1",150,"y")],
 "b2":[(4.5,"PEHLA SAWAAL",40,"gr"),(4.6,"TRADING KYA HAI?",96,"y"),(10.9,"BUY LOW · SELL HIGH",84,"g")],
 "b3":[(15.2,"SHARE MARKET MEIN",40,"gr"),(15.3,"SHARE = HISSA",104,"w")],
 "b4":[(20.4,"MARKET KE TYPE",40,"gr"),(22.6,"4 MARKETS",124,"y")],
 "b5":[(36.2,"BEGINNERS KAHAN SE?",40,"gr"),(36.3,"EQUITY SE",120,"g")],
 "b6":[(40.2,"AB CHART DEKHO",40,"gr"),(40.3,"CANDLE",130,"w")],
 "b7":[(54.3,"EK SACH BAAT",40,"gr"),(54.4,"ZYAADATAR HAARTE",88,"r")],
 "b8":[(64.9,"YAAD RAKHO",40,"gr"),(65.0,"YE EK SKILL HAI",96,"g")],
 "b9":[(76.4,"ISLIYE",40,"gr"),(76.5,"SEEKHNA PEHLE",104,"y")],
 "b10":[(80.3,"KAL · DAY 2",40,"gr"),(80.4,"STOCK KYA HAI?",100,"w")]}
HOOKH = {"A":[("TRADING FROM ZERO",84,"y")],"B":[("SAB CONFUSE KARTA HAI?",72,"w")],"C":[("NAYI SERIES · DAY 1",84,"y")]}
HOOK = {"A":[(0.1,"Trading bilkul *ZERO* se seekhni hai?"),(1.9,"Toh series *YAHIN* se shuru")],
 "B":[(0.1,"*BUY, SELL, CANDLE, F&O...*"),(2.0,"sab confuse karta hai? Chalo *ZERO* se seekhte hain")],
 "C":[(0.1,"*TRADING FROM ZERO*"),(1.8,"Naya series, aaj *PEHLA DIN*")]}
BODY0 = [(0.1,"*DAY 1*"),(1.1,"Aaj se hum trading seekhna shuru kar rahe hain"),(3.0,"bilkul *ZERO* se"),
 (4.6,"Pehle sabse bada sawaal"),(5.9,"*TRADING* hoti kya hai?"),(7.4,"Toh, *WHAT IS TRADING?*"),(8.9,"Trading is nothing but *BUY AND SELL*"),
 (11.0,"*SASTA* buy karo, *MEHENGA* sell karo"),(12.9,"aur beech ka jo difference hai"),(14.1,"wo aapka *PROFIT*"),
 (15.3,"Share market mein aap *SHARES* buy sell karte ho"),(17.6,"Share matlab kisi *COMPANY* ka"),(19.2,"ek *CHHOTA SA HISSA*"),
 (20.4,"aur market mainly *4 TYPE* ke hote hain"),(22.8,"Pehla, *EQUITY*"),(23.8,"jahan companies ke shares milte hain"),
 (25.4,"Doosra, *F&O*"),(27.1,"jahan bade *CONTRACTS* trade hote hain"),(28.9,"Teesra, *COMMODITY*"),(30.4,"jahan *GOLD, SILVER* aur *OIL*"),
 (32.9,"Chautha, *CRYPTO*"),(34.2,"jahan *BITCOIN* jaise digital coins"),(36.2,"Shuruaat hamesha *EQUITY* se hoti hai"),(38.4,"toh hum bhi wahin se shuru karenge"),
 (40.3,"Ab *CHART* dekho"),(41.3,"ye green aur red dabbe"),(42.9,"inko *CANDLE* bolte hain"),(44.5,"Har candle batati hai ki price"),(46.0,"kahan se *START* hua"),
 (47.2,"kitna *UPAR* gaya, kitna *NEECHE* aaya"),(49.3,"aur kahan *CLOSE* hua"),(50.8,"*GREEN* matlab price upar gaya"),(52.6,"*RED* matlab neeche aaya"),
 (54.4,"Ab ek *SACH BAAT* bolta hoon"),(55.7,"Zyaadatar log trading mein paisa"),(57.3,"isliye nahi haarte ki *MARKET KHARAB* hai"),
 (59.4,"Wo isliye haarte hain kyunki"),(60.8,"bina seekhe *JALDI AMEER* banna chahte hain"),(63.0,"Main bhi starting mein *YAHI MISTAKE* karta tha"),
 (65.0,"Trading *GAMBLING* nahi hai"),(66.6,"ye ek *SKILL* hai"),(67.6,"Pehle *SEEKHO*"),(68.6,"phir *DEMAT ACCOUNT* kholo"),(70.0,"phir bina paise ke *PRACTICE* karo"),
 (71.5,"aur jab *REAL PAISA* lagao na"),(73.2,"toh utna hi, jitna loss hone par"),(75.2,"aapki *NEEND* na ude"),
 (76.6,"Isliye main bolta hoon"),(77.8,"*PAISA BAAD MEIN*"),(79.0,"*SEEKHNA PEHLE*"),
 (80.4,"Kal *DAY 2* mein hum seekhenge"),(81.7,"ki *STOCK* actually hota kya hai"),(84.1,"Trading sach mein seekhni hai"),(85.4,"toh *TRADERS STATION* ko follow kar lo"),(87.2,"Kal milte hain!")]
HOOKE = {"A":[["icon",0.1,None,"chart",540,900,200,"g"],["burst",0.6,None,"0",820,780,60,"y",56]],
 "B":[["card",0.1,None,"BUY? SELL?",340,820,0,90],["card",0.5,None,"F&O?",740,880,0,90],["card",0.9,None,"CANDLE?",420,1000,0,90],["burst",1.4,None,"?",780,1050,60,"y",60]],
 "C":[["num",0.1,None,"DAY 1",540,960,200,"y"],["tag",1.8,None,"TRADING FROM ZERO",540,1120]]}
CND = lambda t0,t1,cx,o,c,hi,lo,col,lab: ["candle",t0,t1,cx,o,c,hi,lo,col,lab]
BODYE = [
 ["pic",0.1,4.4,"r37_board",540,925,360],["num",0.4,4.4,"0 → 1",540,945,130,"w"],["tag",1.2,4.4,"BILKUL ZERO SE",540,1175],
 ["card",4.7,10.8,"TRADING = ?",540,820,0,110],["card",8.9,10.8,"BUY  +  SELL",540,980,0,110,"rgba(57,255,20,.14)"],
 ["spark",11.0,15.1,540,1000,820,250,[.5,.36,.22,.12,.15,.26,.38,.5,.58,.66,.76,.86,.94],3,"BUY ₹100","g"],["stamp",12.4,15.1,"SELL ₹150",820,800,44,"r"],["num",14.1,15.1,"PROFIT ₹50",540,1232,60,"g"],
 ["pic",15.4,22.5,"r37_build",540,915,300],["card",19.3,22.5,"1 SHARE = CHHOTA HISSA",540,1130,0,90,"rgba(57,255,20,.14)"],
 ["card",22.8,36.1,"1 · EQUITY",300,800,420,100],["card",25.5,36.1,"2 · F&O",780,800,420,100],["card",29.0,36.1,"3 · COMMODITY",300,960,420,100],["card",33.0,36.1,"4 · CRYPTO",780,960,420,100],
 ["lab",23.9,25.3,"COMPANY SHARES",540,1110,44,"w"],["pic",27.2,28.8,"r37_contract",540,1115,190],["icon",30.5,32.8,"ingot",540,1110,110,"gold"],["pic",34.3,36.1,"r37_btc",540,1120,160],
 ["card",36.3,40.1,"1 · EQUITY",540,880,520,120,"rgba(57,255,20,.16)"],["tag",36.8,40.1,"WE START HERE",540,1030],["mark",37.4,40.1,1,880,880,70],
 CND(40.4,49.2,360,.30,.75,.92,.18,"g","GREEN"),CND(41.8,49.2,720,.72,.32,.88,.12,"r","RED"),
 ["lab",46.0,49.2,"OPEN · HIGH · LOW · CLOSE",540,760,44,"y"],
 CND(49.4,54.2,540,.25,.78,.92,.14,"g","OHLC"),["card",50.8,54.2,"GREEN = UP ↑",300,1195,0,80,"rgba(57,255,20,.16)"],["card",52.6,54.2,"RED = DOWN ↓",780,1195,0,80,"rgba(255,59,31,.18)"],
 ["icon",54.6,60.8,"person",240,960,120,"grey"],["icon",54.7,60.8,"person",390,960,120,"grey"],["icon",54.8,60.8,"person",540,960,120,"grey"],["icon",54.9,60.8,"person",690,960,120,"grey"],["icon",55.0,60.8,"person",840,960,120,"grey"],
 ["card",57.4,59.3,"✗ MARKET KHARAB",540,1140,0,90],["stamp",60.9,64.8,"JALDI AMEER",540,765,56,"r"],["card",63.0,64.8,"MERI BHI YAHI MISTAKE",540,1195,0,80],["pic",60.9,64.8,"r37_shortcut",540,1000,290],
 ["card",65.1,67.5,"✗ GAMBLING",320,820,0,100],["pic",65.1,67.5,"r37_luck",540,1030,250],["card",66.6,67.5,"✓ SKILL",760,820,0,100,"rgba(57,255,20,.16)"],
 ["card",67.7,76.3,"1 · SEEKHO",540,780,600,90],["card",68.7,76.3,"2 · DEMAT ACCOUNT",540,890,600,90],["card",70.1,76.3,"3 · PAPER PRACTICE",540,1000,600,90],["card",71.6,76.3,"4 · REAL PAISA (THODA)",540,1110,600,90,"rgba(255,212,0,.16)"],
 ["icon",73.3,76.3,"moon",930,1110,70,"gold"],
 ["pic",77.9,80.2,"r37_money",540,960,380],
 ["card",80.5,84.0,"✓ DAY 1 · TRADING KYA HAI",540,785,0,86,"rgba(57,255,20,.14)"],["card",81.8,84.0,"→ DAY 2 · STOCK KYA HAI",540,885,0,86],["pic",80.5,84.0,"r37_steps",540,1090,260],
 ["follow",84.1,None]]
TURN = 54.3; Q = 76.4; RISERS = [39.5, 79.5]
