// the reference's own cartoon clips (wf/, its caption band painted out), timed to our voice; our own headings, cards and captions
export const top=.34,acc="#FFD60A",foot="Education only. Not advice to buy or sell.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,rows,fit,tick}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#16A34A",C={cut:1};
// clip a..b seconds of the reference; hold = part of the scene used; z zoom about (cx,cy)
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z,1080*z,1920*z);}after&&after(u,d,at);};
// heading in the band above the drawing: small line, big line
const H=(s,b,c,{lt=0,at=0,at2=.1,max=880}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,268,Math.min(62,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(178,fit(b,max));T(b,540,300+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const EMPTY=[38.55,38.8],GR="#36E27B",MON=[17.9,18.3];
const num=(s,X,Y,z,c,q)=>{if(q>0)T(s,X,Y,z,c,{sc:mix(1.6,1,eo(q)),a:cl(q*3)});};
const say=(l1,l2,c,t1,t2)=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v;card(640,760,780,430,P(u,w(t1),.25),{},()=>{T(l1,0,-70,Math.min(78,fit(l1,690,"IN",900)),INK,{f:"IN",w:900,ls:-.03});const q=P(u,w(t2),.22);if(q>0){const z=Math.min(230,fit(l2,680));T(l2,0,60+z*.42,z,c,{sc:mix(1.5,1,eo(q)),a:cl(q*3)});}});};
const fol=(p,n)=>[p,n,(u,d)=>{ref(57.2,58.6)(u,d);card(540,640,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const grid=(v,on)=>(u,d,A)=>{const w=u-(typeof on=="string"?A(on):on);for(let i=0;i<100;i++){const q=P(w,i*.006,.1);if(q>0){x.globalAlpha=q;x.fillStyle="#f7b515";x.beginPath();x.roundRect(200+(i%10)*70,560+Math.floor(i/10)*52,60,42,8);x.fill();x.globalAlpha=1;}}};

const RR="#FF5A66",L={lt:1},A2=(A,v)=>typeof v=="string"?A(v):v,SK="#8FA8FF",GL="#36E27B";
// ten trades on the reference's empty board: n0 already shown; k = [[from,count,colour,sign,at],..]
const T10=(k,o={})=>(u,d,A)=>{ref(16.72,16.74,{z1:1})(u,d);const dn=P(u,A2(A,o.at??.05),.35);for(let i=0;i<10;i++){const X=495+(i%2)*285,Y=600+Math.floor(i/2)*158,e=k.find(q=>i>=q[0]&&i<q[0]+q[1]),p=e?bk(P(u,(e[4]===undefined?-9:A2(A,e[4]))+(i-(e?e[0]:0))*.09,.18)):0,a=o.pop?bk(P(u,.05+i*.07,.18)):1;if(a<=0)continue;x.save();x.translate(X,Y);x.scale(a,a);x.fillStyle=p>0?e[2]:"#e3e7f1";x.strokeStyle="#22262e";x.lineWidth=6;x.beginPath();x.roundRect(-128,-64,256,128,26);x.fill();x.stroke();if(p>0)T(e[3],0,34*1,96*p,WH,{f:"IN",w:900});else T(String(i+1),0,28,80,"#9aa3b8",{f:"IN",w:900});x.restore();}};
const W6=at=>[0,6,"#E5263A","✕",at],W4=at=>[6,4,GN,"✓",at],R6=at=>[0,6,GN,"✓",at],R4=at=>[6,4,"#E5263A","✕",at];
const s1=(w,n="click",v=.45)=>[n,w,v];
const BM=[
["bM",0,all(ref(6.5,8.9),H("TRADINGVIEW MEIN","EK FREE TOOL",BL,{lt:1,at2:"free"})),[["swish_zoom",.05,.35],["magic_reveal","free",.35]]],
["bM",2,all(ref(9.0,10.6),H("LONG AUR SHORT","POSITION TOOL",BL,{lt:1,at2:"position"})),[s1("long"),s1("short")]],
["bM",3,all(ref(11.6,14.2),H("BUY KARNA HAI?","LONG POSITION",GN,{lt:1,at:"buy",at2:"long"})),[s1("buy"),["right","long",.4]],C],
["bM",5,all(ref(14.4,16.1),H("SELL KARNA HAI?","SHORT POSITION",RD,{lt:1,at2:"short"})),[s1("sell"),["right","short",.4]]],
["bM",7,all(ref(17.0,18.6),H("AB CHART PAR","2 BOX AAYENGE",BL,{lt:1,at2:"2"})),[["swish_zoom",.05,.35],s1("box")],C],
["bM",9,all(ref(18.7,20.5),H("GREEN BOX MATLAB","TARGET",GN,{lt:1,at2:"target"})),[["magic_reveal","target",.35]]],
["bM",10,all(ref(20.6,22.3),H("RED BOX MATLAB","STOP LOSS",RD,{lt:1,at2:"stop"})),[["vine_boom","stop",.35]]],
["bM",11,all(ref(23.2,26.2),H("MAAN LO GOLD MEIN","ENTRY 3,600",SK,{at2:"entry"})),[["deep_whoosh",.05,.3],["cash_register","3,600",.35]],C],
["bM",13,all(ref(26.95,29.0),H("STOP LOSS","3,590",RR,{at2:"3,590"})),[["click","3,590",.5]]],
["bM",14,all(ref(29.2,31.3),H("AUR TARGET","3,620",GL,{at2:"3,620"})),[["magic_reveal","3,620",.35]]],
["bM",15,all(ref(31.95,33.6),H("MATLAB RISK","$10",RD,{lt:1,at:"risk",at2:"$10"})),[["click","$10",.5]],C],
["bM",16,all(ref(33.7,34.75),H("AUR REWARD","$20",GN,{lt:1,at2:"$20"})),[["cash_register","$20",.4]],{shake:"$20"}],
["bM",17,all(ref(35.6,37.2),H("TOOL SEEDHA","DIKHA DEGA",BL,{lt:1,at2:"dikha"})),[["swish_zoom",.05,.35]],C],
["bM",18,all(ref(37.3,39.8),H("RISK TO REWARD","1 IS TO 2",BL,{lt:1,at2:"1"})),[s1("reward"),["magic_reveal","2",.4]],{cut:1,shake:"2"}],
["bM",20,all(ref(40.6,42.9),H("AGAR RED BOX","GREEN SE BADA",RD,{lt:1,at:"red",at2:"green"})),[["riser",.1,.2],["vine_boom","bada",.35]],C],
["bM",22,all(ref(43.2,45.8,{fill:.9}),H("WO TRADE LENE KA","SENSE NAHI",RD,{lt:1,at2:"sense"})),[["wrong","nahi",.45]],{shake:"nahi"}],
["bM",24,all(ref(46.1,48.8),H("YE TOOL SIRF","PLANNING KE LIYE",BL,{lt:1,at:"tool",at2:"planning"})),[["swish_zoom",.05,.35],s1("planning")],C],
["bM",26,all(ref(49.0,51.0),H("ISKO LAGANE SE","TRADE OPEN NAHI",RD,{lt:1,at2:"trade"})),[["wrong","nahi",.4]]],
["bM",28,all(ref(51.6,54.4),H("AAP KITNA LETE HO?","RISK : REWARD",BL,{lt:1,at:.05,at2:"risk"})),[["magic_reveal","risk",.35]],C],
["bM",30,all(ref(54.4,55.2),H("APNA RATIO","COMMENT KARO",GN,{lt:1,at2:"comment"})),[]],
fol("bM",31)];
const BB=[
["bB",0,all(ref(18.7,22.2),H("RISK ₹100","TARGET ₹200",GN,{lt:1,at:"₹100",at2:"₹200"})),[["deep_whoosh",0,.3],s1("₹100"),["cash_register","₹200",.35]]],
["bB",3,all(ref(37.3,39.8),H("YAANI","1 IS TO 2",BL,{lt:1,at2:"1"})),[["magic_reveal","2",.35]],C],
["bB",4,all(T10([],{pop:1}),H("AB LIYE","10 TRADE",BL,{lt:1,at2:"10"})),[["swish_zoom",.05,.35]],C],
["bB",5,all(T10([W6("6")]),H("6 MEIN STOP LOSS","₹600 KA LOSS",RD,{lt:1,at:"6",at2:"₹600"})),[["wrong","6",.35],s1("₹600")]],
["bB",7,all(T10([W6(),W4("4")]),H("4 MEIN TARGET","₹800 KA PROFIT",GN,{lt:1,at:"4",at2:"₹800"})),[["right","4",.35],["cash_register","₹800",.4]]],
["bB",9,all(T10([W6(),W4()]),H("KUL MILAKAR","+ ₹200",GN,{lt:1,at2:"₹200"})),[["riser",.05,.2],["magic_reveal","₹200",.4]],{shake:"₹200"}],
["bB",11,all(ref(40.6,42.9),H("AB ULTA: RISK ₹200","TARGET ₹100",RD,{lt:1,at:"ulta",at2:"target"})),[["swish_zoom",.05,.4],["vine_boom","target",.35]],C],
["bB",13,all(T10([R6("6")]),H("6 TRADE SAHI","₹600 AAYE",GN,{lt:1,at:"6",at2:"₹600"})),[["right","6",.35],s1("₹600")],C],
["bB",15,all(T10([R6(),R4("4")]),H("4 TRADE GALAT","₹800 GAYE",RD,{lt:1,at:"4",at2:"₹800"})),[["wrong","4",.35],["vine_boom","₹800",.35]]],
["bB",17,all(ref(43.2,45.8),H("ZYADA TRADE SAHI","PHIR BHI LOSS!",RD,{lt:1,at2:"phir"})),[["wrong","loss",.4]],{cut:1,shake:"loss"}],
["bB",19,all(ref(46.1,48.6),H("SIRF YE MAT DEKHO","KITNE SAHI HUE",BL,{lt:1,at2:"kitne"})),[["swish_zoom",.05,.35]],C],
["bB",21,all(ref(38.3,39.8),H("SAHI PAR KITNA MILA","GALAT PAR KITNA GAYA",BL,{lt:1,at:"sahi",at2:"galat"})),[s1("mila"),s1("gaya")],C],
["bB",23,all(ref(7.0,8.9),H("YE SIRF EXAMPLE HAI","CHARGES ALAG",RD,{lt:1,at2:"charges"})),[["click","charges",.45]]],
["bB",25,all(ref(4.3,6.2),H("BADA TARGET RAKHA?","MILEGA? ZAROORI NAHI",RR,{at:"bada",at2:"milega"})),[["riser",.05,.2],["wrong","nahi",.35]],C],
["bB",27,all(ref(51.6,54.4),H("AAPKA KITNA HAI?","RISK : REWARD",BL,{lt:1,at:.05,at2:"risk"})),[["magic_reveal","risk",.35]],C],
["bB",28,all(ref(54.4,55.2),H("APNA RATIO","COMMENT KARO",GN,{lt:1,at2:"comment"})),[]],
fol("bB",29)];
const BC=[
["bC",0,all(ref(18.7,22.2),H("GALTI 1","TARGET PEHLE",RD,{lt:1,at2:"target"})),[["deep_whoosh",0,.3],["wrong","baad",.35]]],
["bC",3,all(ref(26.95,29.0),H("PEHLE STOP LOSS","JAHAN TRADE GALAT HO",RR,{at2:"jahan"})),[["click","stop",.45],s1("galat")],C],
["bC",5,all(ref(29.2,31.3),H("PHIR","TARGET DEKHO",GL,{at2:"target"})),[["magic_reveal","target",.35]]],
["bC",6,all(ref(35.6,37.2),H("GALTI 2","BOX KHEENCHNA",RD,{lt:1,at2:"box"})),[["swish_zoom",.05,.4],["wrong","dena",.35]],C],
["bC",9,all(ref(4.3,6.2),H("BOX BADA KAR DIYA","PRICE JAAYEGA KYA?",RR,{at:.05,at2:"price"})),[["riser",.05,.2],s1("price")],C],
["bC",11,all(ref(13.2,16.1),H("TARGET, CHART KE","LEVEL PAR RAKHO",GN,{lt:1,at2:"level"})),[["right","level",.4]],C],
["bC",13,all(ref(43.2,45.0),H("GALTI 3","SABSE MEHNGI",RD,{lt:1,at2:"sabse"})),[["vine_boom","sabse",.4]],{cut:1,shake:"sabse"}],
["bC",14,all(ref(9.0,10.6),H("TOOL LAGAYA, SOCHA","STOP LOSS LAG GAYA",BL,{lt:1,at2:"stop"})),[s1("lagaya"),["click","stop",.45]],C],
["bC",16,all(ref(46.1,48.6),H("NAHI! YE SIRF","EK DRAWING HAI",RD,{lt:1,at2:"ek"})),[["wrong","nahi",.4]],C],
["bC",17,all(ref(49.0,51.0),H("ASLI STOP LOSS","BROKER APP MEIN",GN,{lt:1,at2:"broker"})),[["click","broker",.5]]],
["bC",19,all(ref(20.6,22.3),H("PEHLE STOP LOSS","PHIR TARGET",BL,{lt:1,at:"pehle",at2:"phir"})),[["swish_zoom",.05,.35],s1("phir")],C],
["bC",21,all(ref(38.3,39.8),H("PHIR","RATIO DEKHO",BL,{lt:1,at2:"ratio"})),[["magic_reveal","ratio",.35]],C],
["bC",22,all(ref(49.6,51.0),H("AUR ORDER","BROKER APP MEIN",GN,{lt:1,at2:"broker"})),[["click","broker",.45]],C],
["bC",23,all(ref(57.2,58.8),H("TRADING WALE","DOST KO BHEJO",BL,{lt:1,at:.05,at2:"dost"}),(u,d,A)=>{const p=bk(P(u,A("dost"),.25));if(p>0)K.pill("SEND ➤",540,760,110,BL,WH,p,-4);}),[["swish_zoom","dost",.35]],C],
fol("bC",24)];
const HK={
M:[["hM",0,all(ref(0,2.3),H("TRADE LENE KE BAAD","DARR LAGTA HAI?",SK,{at:-1,at2:-1})),[["deep_whoosh",0,.4],["vine_boom","darr",.3]]],["hM",2,all(ref(2.5,3.9),H("KITNA LOSS HOGA?","PATA NAHI?",RR,{at2:"loss"})),[["wrong","loss",.35]]],["hM",3,all(ref(4.3,6.3),H("LOSS AUR PROFIT","PEHLE HI PATA!",GL,{at:.05,at2:"pehle"})),[["riser",.05,.2],["magic_reveal","profit",.35]]],["hM",5,all(ref(7.4,8.9),H("WO BHI EK","FREE TOOL SE?",BL,{lt:1,at2:"free"})),[["click","free",.5]],C]],
A:[["hA",0,all(ref(26.95,29.0),H("STOP LOSS LAGATE HO","RISK : REWARD?",RR,{at:-1,at2:-1})),[["deep_whoosh",0,.4],["wrong","nahi",.35]]],["hA",2,all(ref(37.3,39.8),H("YE FREE TOOL","TURANT DIKHA DEGA",BL,{lt:1,at2:"turant"})),[["magic_reveal","turant",.35]],C]],
B:[["hB",0,all(T10([W6(),W4()]),H("10 MEIN SE 6 GALAT","PHIR BHI PROFIT?",RD,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["wrong","galat",.3],["vine_boom","profit",.35]]],["hB",2,all(ref(38.3,39.8),H("YE HAI","RISK : REWARD",BL,{lt:1,at2:"risk"})),[["magic_reveal","kamaal",.35]],C]],
C:[["hC",0,all(ref(9.0,10.6),H("LONG POSITION TOOL","3 GALTIYAN",RD,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["click","3",.45]]],["hC",2,all(ref(43.2,45.8),H("TEESRI WALI","SABSE MEHNGI",RD,{lt:1,at2:"sabse"})),[["vine_boom","sabse",.4]],C]]};
return [...HK[V],...(V=="M"||V=="A"?BM:V=="B"?BB:BC)];}
