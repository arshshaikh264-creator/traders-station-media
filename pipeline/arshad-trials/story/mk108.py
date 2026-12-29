s=open('/home/user/arshad/r105/web/scenes.js').read(); pre=s[:s.index('const HM=[')]
import re
pre=re.sub(r'imgs=\[.*?\],blur','imgs=["av.png",...["strule","stratio","stangry","stcoin"].map(k=>"c_"+k+".png")],blur',pre,count=1)
pre=pre[:pre.index('// the desk clip')]+'''// the reference's two shots: praying trader (0-39) and the buy-sell drawing (200-233)
const clp=(a,n,cx,cy,z0)=>(u,d)=>{const m=n*2-2;let i=Math.floor(u*20)%m;if(i>=n)i=m-i;const f=K.fr(a+i),z=z0+.05*u/d;if(f)x.drawImage(f,cx-cx*z,cy-cy*z,1080*z,1920*z);else{x.fillStyle="#0b0f18";x.fillRect(0,0,1080,1920);}};
const G_=(cx=540,cy=930,z=1)=>clp(0,40,cx,cy,z),S_=(cx=540,cy=930,z=1)=>clp(200,34,cx,cy,z);
const HI=(s,b,c,o={})=>(u,d,A)=>{const w=v=>A2(A,v),p=P(u,w(o.at??0),.18),q=P(u,w(o.at2??.1),.2);if(s&&p>0)T(s,540,278,Math.min(66,fit(s,900,"IN",900)),INK,{f:"IN",w:900,a:p,ls:-.03});if(q>0){const z=Math.min(170,fit(b,940));T(b,540,312+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3)});}};
'''+pre[pre.index('// trade dots'):]
body='''
const HM=[
["hM",0,all(bg("r"),H("F&O MEIN 10 MEIN SE","KAREEB 9 LOSS MEIN",RD,{at:N,at2:"9"}),dots(1,.05),big("LOSS",1200,RD,"loss",{z:260})),[["deep_whoosh",0,.35],["wrong","loss",.4]]],
["hM",1,all(S_(),HI("UNSE POOCHHO","LOSS KYUN HUA?",DR,{at2:"loss"})),[["click","loss",.4]]],
["hM",2,all(bg("p"),H("JAWAAB","PATA NAHI!",YL,{at:N,at2:"pata"}),big("?",1200,YL,"pata",{z:560})),[["vine_boom","pata",.4]],{shake:"pata"}],
["hM",3,all(bg("b"),H("TRADE KAR RAHE HO","3 SAAL SE",YL,{at:N,at2:N}),count(0,3,1150,WH,N,{z:520,f:v=>String(Math.round(v))})),[SW]],
["hM",4,all(bg("r"),H("PROFIT WALA MAHINA","EK BHI NAHI",RD,{at:N,at2:"nahi"}),big("0",1160,RD,"mahina",{z:520})),[["wrong","nahi",.4]]],
["hM",5,all(G_(),H("YE TRADING HAI","BHAGWAN BHAROSE",YL,{at:N,at2:"bhagwan"})),[["riser",.05,.22],["vine_boom","bhagwan",.4]]]];
const BM=[
["bM",0,all(G_(300,900,1.15),H("KHUD SE","EK SAWAAL POOCHHO",YL,{at:N,at2:"sawaal"})),[["riser",.05,.22]]],
["bM",1,all(bg("r"),H("PICHLE 5 LOSS","KYUN HUE THE?",RD,{at:N,at2:"kyun"}),chips([["Loss 1: ?",.1,0,0],["Loss 2: ?",.2,0,0],["Loss 3: ?",.3,0,0],["Loss 4: ?",.4,0,0],["Loss 5: ?",.5,0,0]],570,150)),[["click","5",.45]]],
["bM",2,all(bg("p"),H("JAWAAB YAAD NAHI, TOH","WAHI GALTI PHIR",RD,{at:N,at2:"galti"}),O("stangry",980,840,.02)),[SW,["wrong","galti",.35]]],
["bM",4,all(S_(),HI("LOSS HONA","DIKKAT NAHI HAI",DG,{at2:"dikkat"})),[["click","dikkat",.4]]],
["bM",5,all(S_(300,800,1.18),HI("DIKKAT YE HAI KI","WAJAH NAHI PATA",DR,{at2:"wajah"})),[["vine_boom","wajah",.35]],C],
["bM",6,all(bg("g"),H("ILAAJ AASAAN HAI","4 CHEEZEIN LIKHO",GN,{at:N,at2:"4"}),O("strule",980,840,.02)),[SW,["right","likho",.4]]],
["bM",8,all(bg("b"),H("HAR TRADE KE BAAD","4 CHEEZEIN",YL,{at:N,at2:N}),chips([["1. Entry kyun li","entry",0,1],["2. Stop loss kahan tha","stop",0,1],["3. Risk kitna liya","risk",0,1],["4. Plan maana ya toda","plan",0,1]],600,185)),[["click","entry",.45],["click","stop",.45],["click","risk",.45],["click","plan",.45]]],
["bM",12,all(bg("g"),H("ISE KHOLKAR DEKHO","30 TRADE KE BAAD",GN,{at:N,at2:"30"}),count(0,30,1150,WH,"30",{z:440,f:v=>String(Math.round(v))})),[["riser",.05,.2],["click","30",.45]]],
["bM",13,all(bg("r"),H("20 LOSS MEIN SE 12","PLAN TODNE SE",RD,{at:N,at2:"12"}),bars([[310,.5,DR,"BAAKI WAJAH","8 LOSS",.2],[770,.75,"#FF8A1F","PLAN TODA","12 LOSS","12"]])),[SW,["vine_boom","12",.35]]],
["bM",15,all(bg("b"),H("STRATEGY BADALNE KI","ZAROORAT NAHI",YL,{at:N,at2:"zaroorat"}),chips([["Strategy badlo",.1,0,0],["Wo ek aadat roko",[2.2],0,1]],900,240)),[["wrong",.15,.3],["right",2.2,.4]]],
["bM",17,all(G_(860,900,1.18),H("PLAN MAANKAR BHI","LOSS HO RAHA HAI?",RD,{at:N,at2:"loss"})),[SW]],
["bM",18,all(bg("g"),H("TOH PEHLE","SIZE CHHOTA KARO",GN,{at:N,at2:"size"}),chips([["Size chhota karo","size",0,1],["Strategy test karo","test",0,1]],900,240)),[["click","size",.45],["right","test",.4]]],
["bM",19,all(G_(),H("YAHI FARK HAI","TRADING VS KISMAT",YL,{at:N,at2:"trading"})),[["deep_whoosh",.05,.3]]],
["bM",20,all(bg("p"),H("AAPKO AAKHRI LOSS KI","WAJAH YAAD HAI?",YL,{at:N,at2:"wajah"}),big("?",1200,YL,"wajah",{z:520})),[SW]],
fol("bM",22)];
const HA=[
["hA",0,all(S_(),HI("AANKH BAND KARKE","BUY DABAYA",DR,{at:N,at2:"buy"})),[["deep_whoosh",0,.35],["click","buy",.5]]],
["hA",1,all(G_(),H("LOSS HUA TOH DOSH","KISMAT KO?",YL,{at:N,at2:"kismat"})),[["wrong","loss",.35],["vine_boom","kismat",.35]]],
["hA",2,all(bg("r"),H("YE AAP HO, TOH DIKKAT","MARKET MEIN NAHI",RD,{at:N,at2:"market"}),O("stangry",1000,840,.02)),[SW,["vine_boom","market",.35]],{shake:"market"}]];
const HB=[
["hB",0,all(bg("g"),H("10 MEIN SE","6 TRADE JEETE",GN,{at:N,at2:"6"}),dots(6,.05)),[["deep_whoosh",0,.35],["cash_register","jeete",.4]]],
["hB",1,all(bg("r"),H("PHIR BHI MAHINA","LOSS MEIN GAYA",RD,{at:N,at2:"loss"}),dots(6,-1),big("LOSS",1200,RD,"loss",{z:260})),[["wrong","loss",.4]],{shake:"loss"}],
["hB",2,all(S_(),HI("YE KAISE","HO SAKTA HAI?",DR,{at2:.2})),[["riser",.05,.22]]],
["hB",3,all(bg("b"),H("CHALO","HISAAB LAGAATE HAIN",YL,{at:N,at2:"hisaab"}),O("strule",980,840,.02)),[["click","hisaab",.45]]]];
const BB=[
["bB",0,all(bg("g"),H("HAR JEET MEIN MILE","₹500",GN,{at:N,at2:"₹500"}),chips([["6 jeet = + ₹3,000","₹3,000",0,1]],1000)),[SW,["cash_register","₹3,000",.45]]],
["bB",2,all(bg("r"),H("PAR HAR HAAR MEIN GAYE","₹1,000",RD,{at:N,at2:"₹1,000"}),chips([["4 haar = − ₹4,000","₹4,000",0,0]],1000)),[["click","₹1,000",.4],["wrong","₹4,000",.4]]],
["bB",4,all(bg("r"),H("ZYADA JEETKAR BHI","₹1,000 KA LOSS",RD,{at:N,at2:"₹1,000"}),bars([[310,.62,DG,"6 JEET","+ ₹3,000",.1],[770,.83,DR,"4 HAAR","− ₹4,000",.3]])),[["vine_boom","₹1,000",.4]],{shake:"₹1,000"}],
["bB",5,all(bg("p"),H("JEET CHHOTI","HAAR BADI",YL,{at:N,at2:"badi"}),bars([[310,.45,DG,"EK JEET","₹500",.1],[770,.9,DR,"EK HAAR","₹1,000","badi"]])),[SW,["click","badi",.45]]],
["bB",7,all(G_(300,900,1.12),H("YE TABHI DIKHEGA, JAB","HAR TRADE LIKHOGE",YL,{at:N,at2:"har"})),[["right","likhoge",.4]]],
["bB",9,all(bg("b"),H("MAHINE KE AAKHIR MEIN","3 NUMBER NIKAALO",YL,{at:N,at2:"3"}),chips([["1. Kitne trade jeete","kitne",0,1],["2. Ek jeet mein ausat aaya",[3],0,1],["3. Ek haar mein ausat gaya",[4.6],0,1]],700,200)),[["click","3",.45],["click","kitne",.45],["click",3,.45],["click",4.6,.45]]],
["bB",13,all(bg("g"),H("AB HAR HAAR KO ROKA","₹500 PAR",GN,{at:N,at2:"₹500"}),bars([[310,.62,DG,"6 JEET","+ ₹3,000",.2],[770,.42,DR,"4 HAAR","− ₹2,000","₹500"]])),[SW,["click","₹500",.45]]],
["bB",14,all(bg("g"),H("WAHI 10 TRADE","₹1,000 PROFIT",GN,{at:N,at2:"₹1,000"}),big("+₹1,000",1120,GN,"₹1,000",{z:300})),[["cash_register","₹1,000",.45]]],
["bB",15,all(bg("y"),H("ISMEIN SE KATENGE","CHARGES AUR TAX",YL,{at:N,at2:"charges"}),chips([["Brokerage aur charges",.2,0,0],["Tax",.6,0,0]],900,240)),[["click","charges",.4]]],
["bB",16,all(S_(),HI("SAB KUCH MAT BADLO","STOP LOSS PAR NIKLO",DR,{at2:[1.9]})),[SW,["right",1.9,.4]]],
["bB",18,all(bg("p"),H("AAPKI BADI KYA HAI","JEET YA HAAR?",YL,{at:N,at2:"jeet"}),big("?",1200,YL,"jeet",{z:520})),[SW]],
fol("bB",20)];
const HC=[
["hC",0,all(G_(),H("PLAN SE TRADE, YA","BHAGWAN BHAROSE?",YL,{at:N,at2:"bhagwan"})),[["deep_whoosh",0,.35],["vine_boom","bhagwan",.35]]],
["hC",1,all(bg("b"),H("HAR HAAN PAR 1 POINT","5 SAWAAL",YL,{at:N,at2:"5"}),count(0,5,1150,WH,"5",{z:520,f:v=>String(Math.round(v))})),[["riser",.05,.22],["click","5",.45]]]];
const sq=(n,s,b,c,a,w)=>["bC",n,all(bg(c),H("SAWAAL "+(n+1),b,YL,{at:N,at2:w}),big(String(n+1),1080,WH,N,{z:430}),line(s,1270,WH,a,70)),[SW,["click",w,.45]]];
const BC=[
sq(0,"entry se pehle tay?","STOP LOSS","b",.6,"stop"),
sq(1,"ek trade mein kitna jayega?","RISK PATA HAI?","p",.6,"trade"),
sq(2,"loss ke baad bhi","LOT UTNA HI?","r",.4,"lot"),
sq(3,"har trade kahin?","LIKHTE HO?","g",.4,"likhte"),
sq(4,"setup na mile toh","KHAALI BAITHOGE?","b",.4,"khaali"),
["bC",5,all(bg("p"),H("AB APNE","POINT GINO",YL,{at:N,at2:"point"}),O("strule",980,840,.02)),[["riser",.05,.2]]],
["bC",6,all(bg("g"),H("5 POINT","PLAN SE CHALTE HO",GN,{at:N,at2:"plan"}),big("5/5",1120,GN,N,{z:380})),[["right",.1,.45]]],
["bC",7,all(bg("y"),H("3 YA 4 POINT","EK AADAT THEEK KARO",YL,{at:N,at2:"ek"}),big("3-4",1120,YL,N,{z:380})),[["click",.1,.45]]],
["bC",8,all(bg("r"),H("2 YA USSE KAM","ASLI PAISA NAHI",RD,{at:N,at2:"asli"}),big("0-2",1120,RD,N,{z:380})),[["wrong","asli",.4]],{shake:"asli"}],
["bC",10,all(bg("b"),H("PEHLE KAAGAZ PAR","30 TRADE",YL,{at:N,at2:"30"}),chips([["30 trade kaagaz par",.3,0,1],["Har trade ki wajah likho",[2],0,1]],900,240)),[["click","30",.45],["click",2,.45]]],
["bC",12,all(S_(),HI("MARKET KO FARK NAHI PADTA","AAPKI UMMEED SE",DR,{at2:"ummeed"})),[["vine_boom","ummeed",.35]]],
["bC",13,all(G_(860,900,1.15),H("BINA STOP LOSS WALE","DOST KO BHEJO",YL,{at:N,at2:"dost"})),[SW,["magic_reveal","bhejo",.35]]],
fol("bC",15)];

return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB],C:[...HC,...BC]}[V];}
'''
open('/home/user/arshad/r108/web/scenes.js','w').write(pre+body)
