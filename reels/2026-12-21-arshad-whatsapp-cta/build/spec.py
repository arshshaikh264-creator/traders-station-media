TITLE = "Mera personal WhatsApp number"
BEATS = [["b1",0,8.165,"DM KA SAWAAL"],["b2",8.165,11.368,"SOLUTION"],["b3",11.368,19.373,"WHATSAPP"],["b4",19.373,28.159,"GROUP LINK"],["b5",28.159,999,"SCREENSHOT"]]
HEADS = {"b1":[(0.0,"ROZ DM MEIN",40,"gr"),(0.1,"EK HI SAWAAL",110,"y")],
 "b2":[(8.2,"TOH SIMPLE",40,"gr"),(8.3,"SOLUTION",124,"g")],
 "b3":[(11.4,"PERSONAL NUMBER",40,"gr"),(11.5,"MERA WHATSAPP",104,"g")],
 "b4":[(19.4,"GROUP LINK CHAHIYE?",40,"gr"),(19.5,"COMMENT KARO",110,"y")],
 "b5":[(28.2,"NUMBER SAVE KARO",40,"gr"),(28.3,"SCREENSHOT LO",104,"g")]}
HOOKH = {"A":[("TRADING MEIN",100,"w"),("ATAK GAYE?",116,"y")],
 "B":[("SERIOUS TRADER?",92,"w"),("YE AAPKE LIYE",100,"g")],
 "C":[("DM MEIN KHO GAYA",88,"w"),("WHATSAPP = SEEDHA",84,"g")],
 "D":[("COMMENT MAT KARO",88,"w"),("SEEDHA MESSAGE",100,"g")],
 "E":[("EK DOUBT?",116,"w"),("EK MESSAGE KAAFI",88,"g")],
 "F":[("ZYADA LOG ATAKTE",88,"w"),("KUCH LOG POOCHTE",88,"g")]}
HOOKE = {"A":[["pic",0.15,None,"dm_q1",540,900,400],["burst",1.2,None,"?",880,760,70,"y",64],["tag",1.7,None,"KOI GUIDE NAHI?",540,1205]],
 "B":[["icon",0.15,None,"person",540,880,260,"skin"],["stamp",1.1,None,"SERIOUS?",790,780,56,"y"],["tag",2.0,None,"YE REEL AAPKE LIYE",540,1205]],
 "C":[["pic",0.15,1.75,"dm_lost",540,920,440],["mark",0.9,1.75,0,860,780,90],["pic",1.85,None,"wa_card",540,910,500],["mark",2.6,None,1,880,740,90]],
 "D":[["icon",0.15,1.5,"bubble",540,900,260,"grey"],["mark",0.7,1.5,0,760,800,100],["pic",1.55,None,"msg_send",540,900,400],["stamp",2.1,None,"SEEDHA MESSAGE",540,1180,52,"g"]],
 "E":[["num",0.15,None,"1 DOUBT",540,840,150,"y"],["num",1.4,None,"= 1 MESSAGE",540,1030,120,"g"],["icon",1.4,None,"bubble",540,1200,0,"g"]],
 "F":[["bar",380,1180,200,380,"r","ZYADA LOG","AKELE"],["bar",700,1180,200,200,"g","KUCH LOG","POOCHTE"]]}
# bar has no t0/t1 in its args -> wrap with times below
HOOKE["E"] = HOOKE["E"][:2]
HOOKE["F"] = [["bar",0.2,None,370,1180,200,380,"r","ZYADA LOG","AKELE"],["bar",1.6,None,710,1180,200,200,"g","KUCH LOG","POOCHTE"]]
BODYE = [
 # b1 DM ka sawaal
 ["pic",0.15,2.1,"dm_pile",540,930,560],["tag",0.7,2.1,"ROZ EK HI SAWAAL",540,1215],
 ["pic",2.2,5.2,"dm_q1",540,920,400],["tag",4.0,5.2,"SOLUTION KYA HAI?",540,1205],
 ["pic",5.35,8.1,"dm_q2",540,920,400],["tag",7.0,8.1,"GROUP KAISE JOIN?",540,1205],
 # b2 solution
 ["icon",8.2,9.3,"bubble",540,900,260,"g"],["burst",8.5,9.3,"!",770,790,70,"y",64],
 ["pic",9.4,11.3,"msg_send",540,900,400],["tag",9.9,11.3,"PERSONAL WHATSAPP",540,1205],
 # b3 number card
 ["pic",11.4,None,"wa_card",540,900,520],
 ["tag",15.8,17.4,"SEEDHA MESSAGE KARO",540,1215],
 ["tag",17.5,19.3,"PROBLEM LIKH KE BHEJO",540,1215],
 # b4 comment keyword for the group link
 ["pic",19.45,24.15,"comment_wa",540,900,500],
 ["stamp",20.95,22.45,"COMMENT \"WHATSAPP\"",540,1215,52,"g"],
 ["tag",22.5,24.15,"LINK DM MEIN AAYEGA",540,1215],
 ["icon",24.3,28.1,"shield",540,830,220,"g"],["stamp",24.5,26.3,"NO PROFIT GUARANTEE",540,1100,56,"r"],
 ["tag",26.4,28.1,"BAAT SIRF SEEKHNE KI",540,1100],
 # b5 back to the number
 ["pic",28.2,29.95,"wa_card",540,900,520],["stamp",28.9,29.95,"SCREENSHOT LE LO",540,1215,54,"y"],
 ["follow",30.0,None],
]
TURN = 11.3
Q = 11.2
RISERS = [11.35, 19.35]
