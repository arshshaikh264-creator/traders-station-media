// the reference's own cartoon clips (wf/, its caption band painted out), timed to our voice; our own headings, cards and captions
export const top=.34,acc="#FFD60A",foot="Education only. Not advice to buy or sell.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,rows,fit,tick}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#16A34A",C={cut:1};
// clip a..b seconds of the reference; hold = part of the scene used; z zoom about (cx,cy)
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z,1080*z,1920*z);}after&&after(u,d,at);};
// heading in the band above the drawing: small line, big line
const H=(s,b,c,{lt=0,at=0,at2=.1,max=880}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,268,Math.min(62,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(178,fit(b,max));T(b,540,300+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const EMPTY=[5.25,5.68];// boy pointing, empty wall
const num=(s,X,Y,z,c,q)=>{if(q>0)T(s,X,Y,z,c,{sc:mix(1.6,1,eo(q)),a:cl(q*3)});};
const say=(l1,l2,c,t1,t2)=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v;card(640,760,780,430,P(u,w(t1),.25),{},()=>{T(l1,0,-70,Math.min(78,fit(l1,690,"IN",900)),INK,{f:"IN",w:900,ls:-.03});const q=P(u,w(t2),.22);if(q>0){const z=Math.min(230,fit(l2,680));T(l2,0,60+z*.42,z,c,{sc:mix(1.5,1,eo(q)),a:cl(q*3)});}});};
const fol=(p,n)=>[p,n,(u,d)=>{ref(34.35,34.8)(u,d);card(540,640,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const BM=[
["bM",0,all(ref(5.2,6.1),H("ISKO BOLTE HAIN","",BL,{lt:1})),[["magic_reveal",.1,.35]]],
["bM",1,all(ref(6.1,7.3),H("ISKO BOLTE HAIN","3-2-1 CONCEPT",BL,{lt:1})),[["click","3",.5],["click","2",.5],["click","1",.5]],C],
["bM",2,all(ref(7.3,8),H("MATLAB","KYA?",INK,{lt:1})),[["vine_boom","kya",.3]],C],
["bM",3,all(ref(8,9.55),H("EK DIN MEIN","SIRF 3 TRADE",RD,{lt:1,at2:"sirf"})),[["swish_zoom",.1,.3],["cash_register","3",.4]],C],
["bM",5,all(ref(9.95,11.4),H("TRADE 1","PROFIT HUA ✓".replace(" ✓",""),"#36E27B",{at2:"profit"})),[["click",.1,.45],["cash_register","profit",.45]]],
["bM",7,all(ref(11.75,12.6),H("TABHI","TRADE 2",YL,{at2:"doosre"})),[["click","doosre",.5]]],
["bM",8,all(ref(12.6,13.35),H("TRADE 2","PROFIT HUA","#36E27B",{at2:"profit"})),[["cash_register","profit",.45]],C],
["bM",9,all(ref(13.75,14.7),H("TABHI","TRADE 3",YL,{at2:"teesre"})),[["click","teesre",.5]]],
["bM",10,all(ref(14.7,15.35),H("TEESRE TRADE KE","BAAD?",WH,{at2:"baad"})),[["riser",0,.22]],C],
["bM",11,all(ref(15.8,17.1),H("BAS,","BAND KARO!",RD,{lt:1,at2:"band"})),[["vine_boom","band",.45],["right","karo",.35]],{shake:"band"}],
["bM",12,all(ref(17.65,18.1),H("","KYUN?",YL,{at2:0})),[["deep_whoosh",0,.35]]],
["bM",13,all(ref(18.1,19.9),H("TEESRE KE BAAD WALA","TRADE 4",RD,{at2:"jo"})),[["deep_whoosh",.1,.2],["click","trade",.4]],C],
["bM",15,all(ref(19.95,20.95),H("SETUP DEKHKAR","NAHI",RD,{at2:"nahi"})),[["click","setup",.45],["wrong","nahi",.45]],C],
["bM",16,all(ref(21,21.7,{z1:1.1,cx:760,cy:1150}),H("","LAALACH!",YL,{at2:0})),[["vine_boom",0,.45]],{cut:1,shake:0}],
["bM",17,all(ref(22.35,23.1),H("PHIR","TRADE 4",RD,{lt:1,max:560})),[["wrong","chautha",.4]]],
["bM",18,all(ref(23.1,24.0),H("PHIR","TRADE 5",RD,{lt:1,max:560})),[["wrong","paanchva",.4]],C],
["bM",19,all(ref(24.0,24.85),H("KAMAYA HUA","SAB WAAPAS!",RD,{lt:1,at2:"sab",max:760})),[["deep_whoosh",.1,.35],["vine_boom","waapas",.4]],C],
["bM",21,all(ref(25.3,26.0),H("AB AAP","BATAO",INK,{lt:1,at2:"batao"})),[["click","batao",.5]]],
["bM",22,all(ref(26.0,27.75),H("3 TRADE KA","PROFIT",GN,{lt:1,at2:"profit"})),[["cash_register","profit",.4],["cash_register","banaya",.4]],C],
["bM",23,all(ref(27.9,29.2),H("EXTRA TRADE MEIN","WAAPAS?",RD,{lt:1,at2:"waapas"})),[["swish_zoom","extra",.35],["vine_boom","waapas",.35]],C],
["bM",25,all(ref(30.35,31.4),H("","ISLIYE...",WH,{at2:.05,max:620})),[["riser",0,.2]]],
["bM",26,all(ref(31.4,32.4),H("3 TRADE","HO GAYE","#36E27B",{at2:"ho"})),[["right","3",.4],["right","ho",.4]],C],
["bM",27,all(ref(32.4,33.65,{fill:.8}),H("US DIN KE LIYE","CHART BAND!",YL,{at2:"chart"})),[["deep_whoosh",.1,.35],["vine_boom","band",.45]],{cut:1,shake:"band"}],
["bM",29,all(ref(...EMPTY),H("DHYAAN DO","GUARANTEE NAHI",RD,{lt:1,at2:"guarantee"}),(u,d,A)=>rows([["Profit pakka?","NAHI",66,RD],["Laalach kam?","HAAN",66,GN]],720,190,[P(u,A("profit"),.22),P(u,A("bachata")-.4,.22)])),[["wrong","nahi",.4],["right","bachata",.45]]],
["bM",31,all(ref(34.4,35.35),H("COMMENT KARO","KITNE TRADE?",BL,{lt:1,at2:"kitne"})),[["click","Comment",.5],["magic_reveal","kitne",.35]]],
fol("bM",34)];
if(V=="M")return[
["hM",0,all(ref(0,1.6),H("CAN'T STOP","OVERTRADING?",RD,{at:-1,at2:-1})),[["vine_boom",.05,.4],["wrong",.6,.35]]],
["hM",1,all(ref(1.75,2.95),H("TOH MAIN BHI","DEKHTA HOON",WH,{at2:"dekhta"})),[["swish_zoom",0,.35]],C],
["hM",2,all(ref(3.0,4.0),H("AAPKA","OVERTRADING",RD,{at2:"overtrading"})),[["deep_whoosh",0,.35]],C],
["hM",3,all(ref(4.05,4.75),H("KAISE","NAHI NIKALTA!",YL,{at2:0})),[["camera_shutter",.05,.5]],{cut:1,shake:.05}],...BM];
if(V=="A")return[
["hA",0,all(ref(14.4,15.35),H("AAJ KA DIN","PROFIT MEIN THA","#36E27B",{at:-1,at2:-1})),[["cash_register",.05,.45]]],
["hA",1,all(ref(18.2,19.6),H("PHIR","EK AUR TRADE!",YL,{at2:"ek"})),[["deep_whoosh",0,.2],["click","trade",.5]]],
["hA",2,all(ref(23.0,24.85),H("SHAAM TAK","SAB WAAPAS!",RD,{lt:1,at2:"sab",max:760})),[["deep_whoosh",.1,.35],["vine_boom","waapas",.45]],{shake:"waapas"}],
["hA",4,all(ref(1.9,2.9),H("AAPKE SAATH BHI","HUA HAI?",WH,{at2:"hua"})),[["riser",0,.2]]],...BM];
const five=(t)=>(u,d,A)=>rows([["10 trade roz","₹8,000",62,RD],["3 trade roz","₹2,400",62,GN],["Bacha","₹5,600",76,BL]],640,200,[1,1,P(u,A(t),.22)].map((q,i)=>i<2?P(u,i*.15,.22):q));
if(V=="B")return[
["hB",0,all(ref(.05,1.6),H("DIN MEIN","10 TRADE?",YL,{at:-1,at2:-1})),[["vine_boom",.05,.35],["click","trade",.5]]],
["hB",1,all(ref(1.75,2.95),H("BINA EK BHI","GALTI KE",WH,{at2:"galti"})),[["swish_zoom",0,.3]],C],
["hB",2,all(ref(3.0,3.95),H("AAPKA PAISA","KAT GAYA!",RD,{at2:"kat"})),[["wrong","kat",.45]],{cut:1,shake:"kat"}],
["hB",3,all(ref(29.35,29.95),H("PATA HAI","KAISE?",BL,{lt:1,at2:"kaise"})),[["riser",0,.2]]],
["bB",0,all(ref(9.95,11.3),H("HAR TRADE MEIN","2 ORDER",YL,{at2:"2"})),[["click","2",.5]]],
["bB",1,all(ref(...EMPTY),H("1 TRADE","= 2 ORDER",BL,{lt:1,at:-1,at2:-1}),(u,d,A)=>rows([["1. Khareedna","BUY",74,GN],["2. Bechna","SELL",74,RD]],720,200,[P(u,0,.22),P(u,A("bechna")-.1,.22)])),[["click",.05,.5],["click","bechna",.5]]],
["bB",3,all(ref(...EMPTY),H("MAAN LO","HAR ORDER ₹20",INK,{lt:1,at2:"order"}),say("Broker ka charge","₹20","#E5263A",.1,"₹20")),[["click","broker",.45],["cash_register","₹20",.45]],C],
["bB",5,all(ref(...EMPTY),H("1 TRADE KA","₹40",RD,{lt:1,at2:"₹40"}),say("₹20 + ₹20","₹40","#E5263A",0,"₹40")),[["cash_register","₹40",.5]],C],
["bB",7,all(ref(22.35,24.0),H("10 TRADE KE","ROZ ₹400",RD,{lt:1,at2:"roz",max:640})),[["wrong","10",.35],["vine_boom","₹400",.4]]],
["bB",9,all(ref(26.0,27.75),H("20 DIN TRADE KIYA?","",RD,{lt:1})),[["click","20",.45]]],
["bB",10,all(ref(27.9,29.2),H("MAHINE KE","₹8,000!",RD,{lt:1,at2:"₹8,000"})),[["vine_boom","₹8,000",.5]],{cut:1,shake:"₹8,000"}],
["bB",11,all(ref(.4,1.6),H("TRADE JEETO YA HAARO","PAISA JAAYEGA",RD,{at2:"paisa"})),[["deep_whoosh",0,.35],["wrong","jaayega",.4]]],
["bB",13,all(ref(17.7,19.7),H("AUR ISKE UPAR","TAX + CHARGE",YL,{at2:"tax"})),[["deep_whoosh",0,.2],["wrong","tax",.35],["wrong","charge",.35]]],
["bB",16,all(ref(6.4,9.55),H("AB YAHI HISAAB","DIN MEIN 3 TRADE",BL,{lt:1,at2:"din"})),[["magic_reveal",0,.35],["click","3",.5]]],
["bB",18,all(ref(...EMPTY),H("3 TRADE ROZ","MAHINE KA",INK,{lt:1,at2:.1}),say("Sirf","₹2,400",GN,.05,"₹2,400")),[["cash_register","₹2,400",.5]]],
["bB",20,all(ref(...EMPTY),H("BAS KAM TRADE SE","₹5,600 BACHE!",GN,{lt:1,at2:"₹5,600"}),five("₹5,600")),[["click",.1,.45],["cash_register","₹5,600",.5],["right","bache",.4]],C],
["bB",22,all(ref(...EMPTY),H("AAJ HI","EK KAAM KARO",BL,{lt:1,at2:"ek"})),[["click","kaam",.5]]],
["bB",23,all(ref(...EMPTY),H("BROKER KI APP MEIN","CONTRACT NOTE",BL,{lt:1,at2:"contract"}),(u,d,A)=>card(640,860,760,720,P(u,.15,.28),{r:40},()=>{x.fillStyle=BL;x.beginPath();x.roundRect(-380,-360,760,130,[40,40,0,0]);x.fill();T("CONTRACT NOTE",0,-272,62,WH,{f:"IN",w:900,ls:-.03});["Brokerage","STT","GST","Stamp duty"].forEach((s,i)=>{const q=P(u,A("contract")+.1+i*.14,.2);if(q>0)T(s,-320,-130+i*120,58,INK,{f:"IN",w:700,al:"left",a:q}),T("₹ ?",320,-130+i*120,62,RD,{f:"IN",w:900,al:"right",a:q});});})),[["click","app",.45],["magic_reveal","contract",.4]],C],
["bB",25,all(ref(30.35,32.2),H("PICHLE MAHINE","KITNA KATA?",YL,{at2:"kitna"})),[["riser",0,.2],["vine_boom","kitna",.35]]],
["bB",27,all(ref(1.75,2.95),H("NUMBER DEKHKAR","JHATKA LAGA?",RD,{at2:"jhatka"})),[["wrong","jhatka",.4]],{shake:"jhatka"}],
["bB",28,all(ref(34.35,34.8),H("COMMENT MEIN","BATAO",BL,{lt:1,at2:"batao",max:520})),[["click","comment",.5]]],
fol("bB",29)];
return[
["hC",0,all(ref(1.0,1.65),H("TRADE MEIN","LOSS HUA?",RD,{at:-1,at2:-1})),[["wrong",.05,.45]]],
["hC",1,all(ref(3.0,3.95),H("AUR TURANT","AGLA TRADE?",YL,{at2:"agla"})),[["swish_zoom",0,.35],["click","trade",.5]],C],
["hC",2,all(ref(20.95,21.7),H("ISE KEHTE HAIN","REVENGE TRADING",RD,{at2:"revenge"})),[["riser",0,.2],["vine_boom","revenge",.5]],{shake:"revenge"}],
["bC",0,all(ref(...EMPTY),H("OVERTRADING KI","4 NISHAANI",RD,{lt:1,at2:"4"}),(u,d,A)=>[1,2,3,4].forEach((n,i)=>card(400+i*175,780,150,190,P(u,A("4")+i*.1,.2),{fill:BL,r:30},()=>T(n,0,46,130,WH,{f:"IN",w:900})))),[["magic_reveal","4",.4]]],
["bC",1,all(ref(1.75,2.95),H("NISHAANI 1","LOSS KE BAAD TRADE",RD,{at2:"loss"})),[["click",.05,.5],["wrong","loss",.35]]],
["bC",3,all(ref(3.0,3.95),H("KYUN?","PAISA WAAPAS LAANE",YL,{at2:"paisa"})),[["deep_whoosh",0,.35]],C],
["bC",4,all(ref(19.95,20.95),H("NISHAANI 2","SETUP THA NAHI",RD,{at2:"setup"})),[["click",.05,.5],["wrong","nahi",.45]]],
["bC",6,all(ref(18.3,19.7),H("PHIR BHI TRADE","KYUNKI BORE THE",YL,{at2:"kyunki"})),[["click","trade",.4],["vine_boom","bore",.3]],C],
["bC",8,all(ref(14.3,15.35),H("NISHAANI 3","PROFIT HO GAYA","#36E27B",{at2:"profit"})),[["click",.05,.5],["cash_register","profit",.45]]],
["bC",10,all(ref(30.5,32.4),H("PHIR BHI","CHART BAND NAHI",RD,{at2:"chart"})),[["wrong","nahi",.45]]],
["bC",11,all(ref(26.0,27.85),H("NISHAANI 4","QUANTITY BADHTI",RD,{lt:1,at2:"quantity"})),[["click",.05,.5],["riser","quantity",.22]]],
["bC",14,all(ref(...EMPTY),H("INMEIN SE","2 BHI HAIN?",RD,{lt:1,at2:"2"}),(u,d)=>rows([["Loss ke baad trade"],["Setup ke bina trade"],["Chart band nahi hota"],["Quantity badhti hai"]].map(r=>[r[0],"",60]),620,165,[0,1,2,3].map(i=>P(u,.05+i*.08,.2)))),[["click",.1,.45],["vine_boom","2",.35]]],
["bC",15,all(ref(5.7,7.6),H("AAJ HI LIKH LO","3 LIMIT",BL,{lt:1,at2:"3"})),[["click","3",.5],["magic_reveal","aaj",.35]],C],
["bC",17,all(ref(7.9,9.55),H("LIMIT 1","DIN KE 3 TRADE",BL,{lt:1,at2:"din"})),[["click",.05,.5],["cash_register","3",.4]],C],
["bC",19,all(ref(...EMPTY),H("LIMIT 2","MAX LOSS TAY KARO",RD,{lt:1,at2:"loss"}),(u,d,A)=>rows([["Aaj ka max loss","₹ ?",68,RD],["Kab tay karna hai?","PEHLE",60,BL],["Market khulne ka time","9:15",60,INK]],650,195,[P(u,A("loss"),.22),P(u,A("market"),.22),P(u,A("khulne"),.22)])),[["click",.05,.5],["click","loss",.4],["right","pehle",.45]]],
["bC",22,all(ref(23.0,24.85),H("LIMIT 3","2 LOSS LAGATAAR?",RD,{lt:1,at2:"lagataar"})),[["click","3",.5],["wrong","loss",.4]]],
["bC",24,all(ref(32.4,33.65,{fill:.8}),H("US DIN KA","CHART BAND!",YL,{at2:"chart"})),[["deep_whoosh",.1,.35],["vine_boom","band",.45]],{shake:"band"}],
["bC",25,all(ref(16.4,17.1),H("MARKET","KAL BHI KHULEGA",BL,{lt:1,at2:"kal"})),[["click","kal",.45]]],
["bC",26,all(ref(26.4,27.8),H("PAISA BACHEGA","TABHI TRADE",GN,{lt:1,at2:"tabhi"})),[["cash_register","bachega",.45]]],
["bC",28,all(ref(...EMPTY),H("AAP MEIN","KITNI NISHAANI?",RD,{lt:1,at2:"kitni"}),(u,d,A)=>[1,2,3,4].forEach((n,i)=>card(400+i*175,780,150,190,P(u,A(String(n)),.2),{fill:BL,r:30},()=>T(n,0,46,130,WH,{f:"IN",w:900})))),[["click","1",.5],["click","2",.5],["click","3",.5],["click","4",.5]]],
["bC",30,all(ref(34.35,34.8),H("NUMBER","COMMENT KARO",BL,{lt:1,at2:0})),[["click",.05,.5]]],
fol("bC",31)];}
