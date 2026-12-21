TITLE = "India-EU deal: BMW, Mercedes kal se saste?"
BEATS = [["b1",0,6.28,"DEAL SIGN"],["b2",6.28,10.59,"TIME LAGEGA"],["b3",10.59,15.99,"DO ALAG DEALS"],["b4",15.99,20.23,"INDIA ASSEMBLE"],
 ["b5",20.23,24.20,"POORI IMPORT"],["b6",24.20,26.80,"FINE PRINT"],["b7",26.80,999,"COMMENT"]]
HEADS = {"b1":[(0.0,"INDIA + EUROPE",40,"gr"),(0.1,"DEAL SIGN",124,"y")],
 "b2":[(6.28,"SIGN KE BAAD BHI",40,"gr"),(6.38,"TIME LAGEGA",110,"g")],
 "b3":[(10.59,"TARIFF ALAG, INVESTMENT ALAG",40,"gr"),(10.69,"DO ALAG DEALS",100,"y")],
 "b4":[(15.99,"INDIA MEIN ASSEMBLE",40,"gr"),(16.09,"THODA SASTA",110,"w")],
 "b5":[(20.23,"POORI BANI HUI IMPORT",40,"gr"),(20.33,"ZYADA FARK",116,"g")],
 "b6":[(24.20,"HEADLINE NAHI",40,"gr"),(24.30,"FINE PRINT",116,"y")],
 "b7":[(26.80,"AAP KAUNSI LOGE?",40,"gr"),(26.90,"COMMENT KARO",104,"g")]}
HOOKH = {"A":[("BMW, MERCEDES",100,"w"),("KAL SE SASTE?",110,"y")],
 "B":[("DEAL SIGN HUI",104,"w"),("GAADI SASTI NAHI",88,"r")],
 "C":[("CAR LENA ROKA?",100,"w"),("PEHLE YE SAMJHO",88,"y")],
 "D":[("HEADLINE PADHI",96,"w"),("FINE PRINT NAHI",92,"y")],
 "E":[("EK PE BADA FARK",92,"w"),("DUSRI PE THODA",96,"g")],
 "F":[("INDIA-EUROPE DEAL",84,"w"),("BADI GALATFEHMI",92,"r")]}
HOOKE = {"A":[["pic",0.15,None,"merc",540,850,280],["pic",0.7,None,"bmw",540,1115,230],["burst",1.5,None,"?",880,760,64,"y",60]],
 "B":[["pic",0.15,None,"handshake",540,900,400],["stamp",1.5,None,"ABHI NAHI",540,1180,56,"r"]],
 "C":[["icon",0.15,None,"car",540,880,260,"grey"],["stamp",1.7,None,"RUKO",540,1130,64,"y"]],
 "D":[["pic",0.15,1.9,"ndtv",540,900,340],["pic",1.95,None,"ckdtext",540,920,400]],
 "E":[["bar",0.2,None,710,1180,200,380,"g","IMPORT","BADA"],["bar",1.3,None,370,1180,200,170,"t","ASSEMBLE","THODA"]],
 "F":[["pic",0.15,None,"signing",540,880,340],["stamp",1.4,None,"GALATFEHMI",540,1150,60,"r"]]}
BODYE = [
 # b1 deal signed, everyone thinks cars cheaper
 ["pic",0.1,2.45,"ndtv",540,920,380],
 ["pic",2.5,None,"merc",540,850,280],["pic",3.3,None,"bmw",540,1115,230],["burst",4.6,None,"?",880,760,64,"y",60],
 # b2 signing -> takes time
 ["pic",6.33,8.4,"signing",540,900,380],
 ["stamp",8.45,None,"TIME LAGTA HAI",540,880,64,"y"],["tag",9.2,None,"SIGN ≠ LAGU",540,1080],
 # b3 two separate deals
 ["pic",10.64,12.35,"ecpolicy",540,940,500],
 ["pic",12.4,None,"theprint",540,900,380],["tag",13.6,None,"ABHI NEGOTIATION MEIN",540,1205],
 # b4 assembled in India -> a little cheaper
 ["pic",16.04,None,"assembly",540,900,420],["tag",17.95,None,"PRICE THODA HI KAM",540,1205],
 # b5 fully imported -> bigger difference
 ["pic",20.28,22.3,"merc",540,900,340],["tag",20.9,22.3,"POORI IMPORT",540,1160],
 ["bar",22.36,None,370,1180,200,170,"t","ASSEMBLE","THODA"],["bar",22.9,None,710,1180,200,380,"g","IMPORT","ZYADA"],
 # b6 fine print
 ["pic",24.25,None,"ckdtext",540,900,400],["tag",25.0,None,"FINE PRINT PADHO",540,1205],
 # b7 comment
 ["icon",26.85,29.0,"car",540,880,260,"y"],["stamp",27.6,29.0,"COMMENT KARO",540,1130,56,"g"],
 ["follow",29.06,None],
]
TURN = 26.75
Q = 26.65
RISERS = [10.55, 20.2, 26.75]
