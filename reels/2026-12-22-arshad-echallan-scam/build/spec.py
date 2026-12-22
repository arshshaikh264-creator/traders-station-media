TITLE = "Fake e-challan SMS scam: kaise bacho?"
BEATS = [["b1",0,6.62,"FAKE CHALLAN SMS"],["b2",6.62,18.91,"DIMAAG KA KHEL"],["b3",18.91,25.22,"DARR"],
 ["b4",25.22,30.7,"RUKO, CHECK KARO"],["b5",30.7,45.91,"3 STEPS"],["b6",45.91,999,"SHARE KARO"]]
HEADS = {"b1":[(0.0,"SCAM ALERT",40,"gr"),(0.1,"FAKE E-CHALLAN",96,"r")],
 "b2":[(6.62,"SCAMMER KI CHAAL",40,"gr"),(6.72,"DIMAAG KA KHEL",96,"y")],
 "b3":[(18.91,"DOOSRI CHAAL",40,"gr"),(19.01,"DARR",130,"r")],
 "b4":[(25.22,"PEHLE RUKO",40,"gr"),(25.32,"KHUD CHECK KARO",88,"g")],
 "b5":[(30.7,"SCAM HO GAYA?",40,"gr"),(30.8,"TURANT 3 STEPS",92,"y")],
 "b6":[(45.91,"FAMILY KO BACHAO",40,"gr"),(46.01,"SHARE KARO",110,"g")]}
HOOKH = {"A":[("E-CHALLAN SMS",92,"w"),("AAYA HAI?",104,"y")],
 "B":[("OTP NAHI DIYA?",92,"w"),("PHIR BHI SCAM",96,"r")],
 "C":[("SCAMMER KA",100,"w"),("DIMAAG KA KHEL",88,"y")],
 "D":[("LINK PE CLICK?",92,"w"),("RUKO",130,"r")],
 "E":[("GAADI HO YA NA HO",78,"w"),("AAPKE LIYE",104,"g")],
 "F":[("ASLI YA",110,"w"),("NAKLI CHALLAN?",88,"y")]}
HOOKE = {"A":[["pic",0.15,None,"sms",540,950,500],["burst",1.0,None,"?",880,720,70,"y",64]],
 "B":[["pic",0.15,None,"hacker",540,930,400],["stamp",1.6,None,"OTP NAHI MAANGTA",540,1180,50,"r"]],
 "C":[["pic",0.15,None,"scammer",540,930,430],["stamp",1.6,None,"SACH JAANO",540,1200,56,"y"]],
 "D":[["pic",0.15,None,"sms",540,950,500],["mark",1.3,None,0,880,720,90]],
 "E":[["pic",0.15,None,"notif",540,950,520],["stamp",1.8,None,"AAPKE SAATH BHI",540,1225,50,"g"]],
 "F":[["pic",0.15,1.6,"sms",540,950,500],["pic",1.65,None,"official",540,930,420]]}
BODYE = [
 ["pic",0.1,6.5,"sms",540,950,520],["stamp",4.4,6.5,"SCAM HO SAKTA HAI",540,1235,50,"r"],
 ["pic",6.75,10.1,"scammer",540,930,420],["stamp",7.4,10.1,"OTP NAHI MAANGTA",540,1180,50,"y"],
 ["pic",10.25,14.4,"trust",540,950,560],
 ["pic",14.55,18.8,"people",540,940,520],["tag",15.4,18.8,"SIRF EXAMPLE",540,1240],
 ["pic",19.0,20.95,"fear",540,950,540],
 ["pic",21.0,21.7,"police",540,950,520],
 ["pic",21.75,22.9,"relative",540,950,540],
 ["pic",22.95,25.1,"hacker",540,930,400],["stamp",23.5,25.1,"SOCHNE KA TIME NAHI",540,1180,48,"r"],
 ["pic",25.3,26.95,"breath",540,950,540],
 ["pic",27.0,28.85,"reverify",540,950,520],
 ["pic",28.95,30.6,"sms",540,950,520],["mark",29.6,30.6,0,880,720,90],
 ["num",30.8,33.45,"3",540,960,300,"y"],
 ["pic",33.55,36.0,"flight",540,950,420],
 ["pic",36.1,41.15,"bank",540,950,440],
 ["pic",41.25,45.8,"h1930",540,950,420],
 ["card",46.0,48.0,"FAMILY KE SAATH SHARE",540,930,760,180,"#16a34a"],
 ["follow",48.11,None],
]
TURN = 30.7
Q = 30.6
RISERS = [18.9, 30.7, 45.9]
