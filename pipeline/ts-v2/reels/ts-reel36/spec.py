import json
P = json.load(open('/home/user/traders_station/reel36/pts.json'))
TITLE = "Event day: Nifty ka top aur bottom"
BEATS = [["b1",0,4.7,"6 BAAR"],["b2",4.7,16.2,"EVENT DAY"],["b3",16.2,24.2,"MAHARASHTRA"],["b4",24.2,31.2,"DELHI"],["b5",31.2,38.2,"GST 2.0"],
 ["b6",38.2,44.7,"BIHAR"],["b7",44.7,52.0,"TRADE DEAL"],["b8",52.0,58.6,"CAS"],["b9",58.6,72.0,"15 DEC"],["b10",72.0,999,"RULE"]]
HEADS = {"b1":[(0.0,"PICHHLE 2 SAAL",40,"gr"),(0.1,"6 BAAR PALTA",108,"y")],
 "b2":[(4.7,"WO DIN HAI",40,"gr"),(4.8,"EVENT DAY",120,"y")],
 "b3":[(16.2,"20 NOV 2024",40,"gr"),(16.3,"BOTTOM",124,"g")],
 "b4":[(24.2,"5 FEB 2025",40,"gr"),(24.3,"TOP",130,"r")],
 "b5":[(31.2,"22 SEP 2025",40,"gr"),(31.3,"GST 2.0",124,"w")],
 "b6":[(38.2,"6 NOV 2025",40,"gr"),(38.3,"BOTTOM",124,"g")],
 "b7":[(44.7,"3 FEB 2026",40,"gr"),(44.8,"GAP-UP TOP",108,"r")],
 "b8":[(52.0,"3 AUG 2026",40,"gr"),(52.1,"WAHI KAHANI",108,"w")],
 "b9":[(58.6,"15 DEC 2026",40,"gr"),(58.7,"PHIR SE TOP?",100,"y")],
 "b10":[(72.0,"AGLA BADA EVENT",40,"gr"),(72.1,"CHART KE SAATH",96,"g")]}
HOOKH = {"A":[("CHART NAHI, CALENDAR",76,"y")],"B":[("NIFTY KAB PALATTA?",84,"y")],"C":[("EK KHAAS DIN",108,"w")]}
HOOK = {"A":[(0.1,"Nifty ka *TOP* aur *BOTTOM* pakadna hai?"),(2.4,"Toh chart nahi, *CALENDAR* dekho")],
 "B":[(0.1,"Nifty kab *PALATTA* hai?"),(1.8,"Jawab chart mein nahi, *CALENDAR* mein hai")],
 "C":[(0.1,"Ek din aisa hai"),(1.4,"jab Nifty aksar *ULTA PALAT* jaata hai")]}
BODY0 = [(0.0,"Pichhle do saal mein *6 BAAR*"),(2.3,"Nifty ek hi tarah ke din *PALTA*"),(4.7,"Wo din hai *EVENT DAY*"),(6.8,"Aisa event, jiska poora market"),(8.9,"*INTEZAAR* karta hai"),
 (10.0,"Sab us din ke liye *POSITION* bana lete hain"),(11.9,"aur jab wo din aata hai"),(13.7,"Nifty aksar *ULTA PALAT* jaata hai"),
 (16.2,"Dekho, *20 NOVEMBER 2024*"),(18.6,"*MAHARASHTRA* election"),(19.7,"agle hi din *BOTTOM*"),(20.9,"aur 2 hafte mein lagbhag *7%* upar"),
 (24.2,"*5 FEBRUARY 2025*"),(25.9,"*DELHI* election"),(26.9,"yahan bana *TOP*"),(28.1,"aur 2 mahine mein lagbhag *9%* neeche"),
 (31.2,"*22 SEPTEMBER 2025*"),(32.9,"*GST 2.0* laagu hua"),(34.7,"*TOP* pehle hi ban chuka tha"),(36.4,"aur laagu hote hi *GIRAWAT*"),
 (38.2,"*6 NOVEMBER 2025*"),(39.9,"*BIHAR* election"),(40.6,"phir se *BOTTOM*"),(41.8,"aur ek mahine mein naya *ALL-TIME HIGH*"),
 (44.7,"*3 FEBRUARY 2026*"),(46.5,"*US-INDIA* trade deal"),(48.2,"Nifty bade *GAP-UP* ke saath khula"),(50.1,"aur wahi din *TOP* ban gaya"),
 (52.0,"*3 AUGUST 2026*"),(53.7,"*CLOSING AUCTION* session ka pehla din"),(56.0,"wahi kahani: *TOP* aur phir *GIRAWAT*"),
 (58.6,"Aur ab *15 DECEMBER*"),(60.7,"US-India trade deal *SIGN* hui"),(62.7,"Nifty *26,000* ke upar khula"),(65.4,"aur din khatam hote hote *LAAL* mein band"),
 (68.5,"Kya ye phir se *TOP* hai?"),(70.2,"ye aane wale din batayenge"),
 (72.0,"Agli baar koi *BADA EVENT* aaye"),(73.9,"toh bheed ke saath nahi, *CHART* ke saath chalna"),(76.9,"Aise hi market ke pattern samajhne hain"),(78.8,"toh follow karo *TRADERS STATION*")]
SP = lambda t0,t1,k,ev,lab,c: ["spark",t0,t1,540,1010,860,240,P[k],ev,lab,c]
HOOKE = {"A":[SP(0.1,None,'hook',10,"TOP","r"),["burst",2.5,None,"?",540,800,60,"y",54]],
 "B":[SP(0.1,None,'hook',15,"BOTTOM","g"),["burst",1.9,None,"?",540,800,60,"y",54]],
 "C":[SP(0.1,None,'hook',10,"TOP","r")]}
BODYE = [
 ["num",0.2,4.6,"6×",540,960,260,"y"],["lab",1.0,4.6,"NIFTY 50 · 2024–2026",540,1120,44,"w"],
 ["card",4.8,9.9,"?? · EVENT DAY",540,820,0,100,"rgba(255,212,0,.16)"],
 ["icon",7.2,9.9,"person",360,1030,110,"grey"],["icon",7.4,9.9,"person",540,1030,110,"grey"],["icon",7.6,9.9,"person",720,1030,110,"grey"],["tag",8.9,9.9,"SAB INTEZAAR MEIN",540,1150],
 ["card",10.0,13.6,"SAB KI POSITION READY",540,860,0,96],["mark",11.2,13.6,1,540,1000,70],
 SP(13.7,16.1,'td',15,"ULTA PALAT","r"),
 ["card",16.3,24.1,"MAHARASHTRA ELECTION",540,735,0,72],SP(16.5,24.1,'mh',15,"BOTTOM","g"),["num",21.0,24.1,"+7%",870,1190,72,"g"],
 ["card",24.3,31.1,"DELHI ELECTION",540,735,0,72],SP(24.5,31.1,'dl',15,"TOP","r"),["num",28.3,31.1,"−9%",870,1190,72,"r"],
 ["card",31.3,38.1,"GST 2.0 LAAGU",540,735,0,72],SP(31.5,38.1,'gst',15,"EVENT","y"),["stamp",34.8,38.1,"TOP PEHLE",300,1185,40,"r"],
 ["card",38.3,44.6,"BIHAR ELECTION",540,735,0,72],SP(38.5,44.6,'bh',15,"BOTTOM","g"),["stamp",42.0,44.6,"ALL-TIME HIGH",320,840,40,"g"],
 ["card",44.8,51.9,"US–INDIA TRADE DEAL",540,735,0,72],SP(45.0,51.9,'td',15,"TOP","r"),["flag",46.6,51.9,"US",260,1185,90],["flag",46.8,51.9,"IN",820,1185,90],
 ["card",52.1,58.5,"CAS · DAY 1",540,735,0,72],SP(52.3,58.5,'cas',15,"TOP","r"),
 ["card",58.7,67.9,"DEAL SIGNED · 15 DEC",540,735,0,72],SP(58.9,71.9,'dec',27,"OPEN > 26,000","y"),["stamp",65.6,71.9,"LAAL CLOSE",760,1185,40,"r"],["burst",68.6,71.9,"?",300,1185,46,"y",44],
 ["card",72.1,76.8,"✗ BHEED KE SAATH",540,860,0,96],["card",73.9,76.8,"✓ CHART KE SAATH",540,1000,0,96,"rgba(57,255,20,.14)"],
 ["follow",77.0,None]]
TURN = 16.2; Q = 68.5; RISERS = [15.0, 57.5]
