TITLE = "Australia ne aadha gold kyun becha?"
BEATS = [["b1",0,4.52,"HEADLINE"],["b2",4.52,12.85,"KITNA"],["b3",12.85,14.99,"CRASH?"],["b4",14.99,20.61,"ASLI REASON"],
 ["b5",20.61,27.56,"10% TARGET"],["b6",27.56,31.80,"FORECAST NAHI"],["b7",31.80,35.28,"SEEKH"],["b8",35.28,999,"COMMENT IN"]]
HEADS = {"b1":[(0.0,"AUSTRALIA KA CENTRAL BANK",40,"gr"),(0.1,"AADHA GOLD SOLD",96,"y")],
 "b2":[(4.52,"KITNA BECHA?",40,"gr"),(4.62,"~36 TONNE",120,"y")],
 "b3":[(12.85,"TOH KYA",40,"gr"),(12.95,"GOLD CRASH?",112,"r")],
 "b4":[(14.99,"ASLI REASON",40,"gr"),(15.09,"HISSA BADA HUA",96,"y")],
 "b5":[(20.61,"AB RBA KA",40,"gr"),(20.71,"10% TARGET",116,"g")],
 "b6":[(27.56,"RBA NE KAHA",40,"gr"),(27.66,"FORECAST NAHI",100,"r")],
 "b7":[(31.80,"NEWS DEKH KE",40,"gr"),(31.90,"PANIC MAT KARO",96,"y")],
 "b8":[(35.28,"AISE UPDATES CHAHIYE?",40,"gr"),(35.38,"COMMENT \"IN\"",110,"g")]}
HOOKH = {"A":[("AUSTRALIA NE",104,"w"),("GOLD KYUN BECHA?",88,"y")],
 "B":[("36 TONNE GOLD",100,"y"),("BECH DIYA. KYUN?",88,"w")],
 "C":[("GOLD CRASH KA",100,"w"),("SIGNAL?",124,"r")],
 "D":[("PANIC",116,"r"),("YA PLAN?",116,"g")],
 "E":[("GOLD MEIN PAISA?",88,"w"),("YE NEWS SAMJHO",92,"y")],
 "F":[("1997 KE BAAD",104,"w"),("PEHLI BAAR",112,"y")]}
HOOKE = {"A":[["flag",0.15,None,"AU",540,860,380],["burst",0.9,None,"?",840,740,70,"y",64],["icon",1.2,None,"ingot",540,1130,150,"gold"]],
 "B":[["icon",0.15,None,"ingot",540,880,300,"gold"],["num",1.0,None,"36 TONNE",540,1120,96,"y"]],
 "C":[["icon",0.15,None,"ingot",540,880,280,"gold"],["burst",0.7,None,"?",790,760,70,"r",64],["stamp",1.2,None,"RBA KA JAWAB SUNO",540,1180,54,"y"]],
 "D":[["bar",0.2,None,370,1180,200,300,"r","PANIC",""],["bar",1.5,None,710,1180,200,380,"g","PLAN",""]],
 "E":[["icon",0.15,None,"wallet",540,860,260,"gold"],["icon",1.0,None,"ingot",760,1000,140,"gold"],["tag",1.5,None,"GOLD INVESTOR?",540,1205]],
 "F":[["pic",0.15,None,"rba",540,900,380],["stamp",1.8,None,"1997 KE BAAD",540,1225,54,"y"]]}
BODYE = [
 ["pic",0.1,4.45,"rba",540,930,440],
 ["pic",4.6,12.8,"facts",540,940,500],
 ["icon",12.9,14.95,"ingot",540,860,260,"gold"],["stamp",13.3,14.95,"CRASH?",540,1110,72,"r"],
 ["icon",15.05,18.1,"ingot",540,880,260,"gold"],["stamp",15.9,18.1,"PRICE UPAR",540,1130,60,"g"],
 ["pic",18.2,20.55,"share",540,940,480],
 ["pic",20.7,24.15,"share",540,940,480],
 ["icon",24.25,27.5,"ingot",330,900,200,"gold"],["lab",24.25,27.5,"GOLD",330,1060,48,"gold"],["burst",24.7,27.5,"→",540,900,60,"w",56],["icon",25.0,27.5,"wallet",750,900,200,"g"],["lab",25.0,27.5,"FOREX",750,1060,48,"g"],
 ["pic",27.65,30.1,"forecast",540,920,420],
 ["icon",30.2,31.75,"shield",540,880,260,"g"],["stamp",30.4,31.75,"RISK MANAGEMENT",540,1120,58,"g"],
 ["stamp",31.9,33.4,"NO PANIC",540,860,64,"r"],["tag",33.4,35.2,"APNA TIME FRAME DEKHO",540,1050],
 ["card",35.4,39.3,"COMMENT \"IN\"",540,900,640,200,"#16a34a"],["tag",38.2,39.3,"YA DM KARO",540,1120],
 ["follow",39.4,None],
]
TURN = 35.2
Q = 35.1
RISERS = [12.8, 27.5, 35.2]
