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
const fol=(p,n)=>[p,n,(u,d)=>{ref(...(V=="B"||V=="C"?[18.72,18.85]:[80.6,81.6]))(u,d);card(540,640,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const grid=(v,on)=>(u,d,A)=>{const w=u-(typeof on=="string"?A(on):on);for(let i=0;i<100;i++){const q=P(w,i*.006,.1);if(q>0){x.globalAlpha=q;x.fillStyle="#f7b515";x.beginPath();x.roundRect(200+(i%10)*70,560+Math.floor(i/10)*52,60,42,8);x.fill();x.globalAlpha=1;}}};

const RR="#FF5A66",L={lt:1},A2=(A,v)=>typeof v=="string"?A(v):v;
const pill=(s,X,Y,z,b,f,at,rot=0)=>(u,d,A)=>K.pill(s,X,Y,z,b,f,P(u,A2(A,at),.24),rot);
// our own chart on a board, the reference's man stands below it
const brd=(v,o={})=>(u,d,A)=>{ref(...(o.bg||[18.72,18.85]),{z1:1})(u,d);const X0=100,Y0=455,W=880,Hh=600;x.save();x.fillStyle="#fff";x.strokeStyle="#22262e";x.lineWidth=9;x.beginPath();x.roundRect(X0,Y0,W,Hh,16);x.fill();x.stroke();x.beginPath();x.roundRect(X0+5,Y0+5,W-10,Hh-10,12);x.clip();x.strokeStyle="#e6e9f0";x.lineWidth=2;for(let i=1;i<7;i++){x.beginPath();x.moveTo(X0+i*126,Y0);x.lineTo(X0+i*126,Y0+Hh);x.stroke();if(i<5){x.beginPath();x.moveTo(X0,Y0+i*120);x.lineTo(X0+W,Y0+i*120);x.stroke();}}
 const yv=q=>Y0+Hh-50-q*(Hh-110)/100,w=k=>k===undefined?1e9:A2(A,k),pad=o.pad||60,st=(W-pad-(o.right||60))/v.length,xi=i=>X0+pad+i*st;
 (o.z||[]).forEach(q=>{const a=P(u,w(q.at??-9),.3);if(a<=0)return;if(q.h){x.globalAlpha=.22*a;x.fillStyle=q.c;x.fillRect(X0,yv(q.v+q.h/2),W*eo(a),yv(q.v-q.h/2)-yv(q.v+q.h/2));}x.globalAlpha=1;x.fillStyle=q.c;x.fillRect(X0,yv(q.v)-(q.t||4),W*eo(a),(q.t||4)*2);if(q.l)T(q.l,X0+W-24,yv(q.v)+(q.dn??-14),q.s||50,q.c,{f:"IN",w:900,al:"right",a,ls:-.03});});
 const n0=o.from||0,n=n0+(v.length-n0)*cl((u-(o.t0===undefined?.05:w(o.t0)))/(o.dur||d*.8));for(let i=1;i<v.length&&i<=n;i++){const a=v[i-1],b=v[i],X=xi(i),c=b>=a?"#1b9e55":"#d22f3a",p=Math.min(1,n-i+1),e=a+(b-a)*p;x.fillStyle=c;x.fillRect(X-2,yv(Math.max(a,e)+3),4,yv(Math.min(a,e)-3)-yv(Math.max(a,e)+3));x.fillRect(X-st*.3,yv(Math.max(a,e)),st*.6,Math.max(6,yv(Math.min(a,e))-yv(Math.max(a,e))));}
 (o.ln||[]).forEach(([i,j,c,at])=>{const q=eo(P(u,w(at),.5));if(q>0){x.strokeStyle=c;x.lineWidth=9;x.setLineDash([22,14]);x.beginPath();x.moveTo(xi(i),yv(v[i]));x.lineTo(mix(xi(i),xi(j),q),mix(yv(v[i]),yv(v[j]),q));x.stroke();x.setLineDash([]);}});
 (o.m||[]).forEach(([i,at,c,s,dy])=>{const q=bk(P(u,w(at),.25));if(q>0){x.strokeStyle=c;x.lineWidth=8;x.beginPath();x.arc(xi(i),yv(v[i]),28*q,0,7);x.stroke();if(s)K.pill(s,Math.max(X0+150,Math.min(X0+W-150,xi(i))),yv(v[i])+(dy||70),42,c,WH,q,0);}});x.restore();o.over&&o.over(u,d,A);};
const S=p=>8+(p-100)*.84,UPS=[100,112,108,125,138,132,150,165,160,178,190,200].map(S),G=p=>[...UPS,...p.map(S)];
const LV=[{v:S(162),c:BL,l:"₹162",s:42},{v:S(150),c:"#d98200",l:"₹150",s:42},{v:S(138),c:RD,l:"₹138",s:42}],R1={right:190,pad:50};
const W1=[40,48,44,52,47,22,18,30,42,38,55,66,60,74,86,92,84,72,64],DN=[90,94,84,72,76,60,48,52,36,24,14,10,18,30,38];
const BM=[
["bM",0,all(ref(5.7,8.9),H("AAJ BASIC SE","SAMAJHTE HAIN",BL,{lt:1,at2:"samajhte"})),[["deep_whoosh",0,.3],["click","samajhte",.4]]],
["bM",1,all(ref(8.6,9.6),H("FIBONACCI EK","NUMBER SERIES",BL,{lt:1,at2:"number"})),[["magic_reveal","number",.35]],C],
["bM",3,all(ref(11.7,17.3),H("0, 1, 1, 2","3, 5, 8, 13",GN,{lt:1,at2:"3,"})),[["click","0,",.45],["click","2,",.45],["click","5,",.45],["click","13",.5]]],
["bM",5,all(ref(19.2,22.4),H("HAR AGLA NUMBER =","PICHLE 2 KA TOTAL",BL,{lt:1,at2:"pichle"})),[["swish_zoom","agla",.35],["click","pichle",.45]]],
["bM",7,all(ref(22.6,24.2),H("5 + 8","= 13",GN,{lt:1,at:"5",at2:"13"})),[["click","5",.45],["click","8",.45],["cash_register","13",.4]],{cut:1,shake:"13"}],
["bM",10,all(ref(24.9,27.3),H("NATURE MEIN BHI","SUNFLOWER","#d98200",{lt:1,at:"nature",at2:"sunflower"})),[["swish_zoom","nature",.3],["magic_reveal","sunflower",.35]]],
["bM",13,all(ref(28.35,29.35),H("PAR TRADING MEIN","ISKA KYA KAAM?",BL,{lt:1,at2:"iska"})),[["riser",.1,.2],["click","kya",.4]]],
["bM",15,all(ref(31.3,34.1),H("NUMBER KO DIVIDE KARO","EK HI RATIO",GN,{lt:1,at2:"ek"})),[["click","divide",.45],["click","ratio",.45]]],
["bM",18,all(ref(34.7,36.2),H("BAAR BAAR","0.618",RD,{lt:1,at:-1,at2:0})),[["vine_boom",.05,.4]],{cut:1,shake:0}],
["bM",19,all(ref(37.4,38.6),H("INHI RATIO SE","FIBONACCI LEVEL",BL,{lt:1,at2:"fibonacci"})),[["swish_zoom",.05,.3],["click","levels",.45]]],
["bM",21,all(ref(40.2,43.0),H("MARKET SEEDHI LINE MEIN","NAHI JAATA",RD,{lt:1,at:"market",at2:"nahi"})),[["click","market",.4],["wrong","nahi",.45]]],
["bM",24,all(ref(43.1,45.5),H("UPAR, PHIR","THODA WAAPAS",GN,{lt:1,at2:"thoda"})),[["swish_zoom","upar",.35],["click","waapas",.45]],C],
["bM",27,all(ref(47.1,49.2),H("ISI WAAPAS AANE KO BOLTE HAIN","RETRACEMENT",BL,{lt:1,at2:"retracement"})),[["swish_zoom",.05,.3],["vine_boom","retracement",.35]]],
["bM",29,all(ref(49.4,52.0),H("KAHAN TAK WAAPAS","AA SAKTA HAI?",BL,{lt:1,at:"tool",at2:"kahan"})),[["click","tool",.45],["click","kahan",.4]],C],
["bM",32,all(ref(55.2,58.4),H("GOLD KA EXAMPLE","3,500 SE 3,700",YL,{at2:"3,500"})),[["cash_register","gold",.35],["click","3,700",.45]]],
["bM",34,all(ref(58.6,60.9),H("TOOL KHEENCHO","LOW SE HIGH TAK",GR,{at2:"swing"})),[["click","low",.45],["click","high",.45],["swish_zoom","tool",.35]],C],
["bM",37,all(ref(61.2,64.6),H("0.786 LEVEL KAREEB","3,543",YL,{at2:"3,543"})),[["click","0.786",.45],["cash_register","3,543",.4]],C],
["bM",40,all(ref(64.8,69.0),H("YAHAN SE WAAPAS","UPAR JA SAKTA HAI",GR,{at2:"upar"})),[["swish_zoom","upar",.35]],C],
["bM",42,all(ref(72.4,74.2),H("PAR YAAD RAKHNA","GUARANTEE NAHI HAI",RD,{lt:1,at2:"guarantee"})),[["riser",.05,.2],["wrong","nahi",.45]],{shake:"nahi"}],
["bM",44,all(ref(74.2,75.8),H("YE SIRF EK","POSSIBLE ZONE HAI",BL,{lt:1,at2:"possible"})),[["magic_reveal","possible",.35]],C],
["bM",46,all(ref(76.4,80.3),H("SUPPORT, RESISTANCE AUR","CONFIRMATION",GN,{lt:1,at:"support",at2:"confirmation"})),[["click","support",.45],["click","resistance",.45],["right","confirmation",.4]]],
["bM",49,all(ref(80.7,84.6),H("PART 2 CHAHIYE?","COMMENT KARO",BL,{lt:1,at2:"comment"})),[["swish_zoom",.05,.3],["click","comment",.6]]],
fol("bM",51)];
const BB=[
["bB",0,all(brd(W1,{ln:[[2,8,RD,"galat"]],m:[[2,"galat",RD],[8,"kheenchna",RD]]}),H("GALTI 1: GALAT JAGAH SE","KHEENCHNA",RD,{lt:1,at2:"kheenchna"})),[["click",.05,.5],["wrong","galat",.45]],{shake:"galat"}],
["bB",2,all(brd(W1,{from:19,m:[[3,.1,RD],[8,.25,RD],[11,.4,RD]],over:(u,d,A)=>K.cross(540,755,560,P(u,A("nahi"),.3))}),H("HAR CHHOTI HALCHAL","PAR NAHI",RD,{lt:1,at2:"par"})),[["wrong","nahi",.45]],C],
["bB",3,all(brd(W1,{from:19,m:[[6,"low",BL,"SWING LOW",62],[15,"high",GN,"SWING HIGH",70]],ln:[[6,15,GN,"high"]]}),H("SAAF DIKHNE WAALA","SWING LOW, HIGH",GN,{lt:1,at2:"swing"})),[["click","low",.5],["click","high",.5],["swish_zoom","chuno",.3]],C],
["bB",5,all(ref(58.6,60.9),H("UPTREND MEIN","LOW SE HIGH",GR,{at2:"low"})),[["swish_zoom","low",.35]]],
["bB",7,all(brd(DN,{dur:1,m:[[1,"high",GN,"HIGH",-2],[11,"tak",RD,"LOW",-66]],ln:[[1,11,RD,"low"]]}),H("DOWNTREND MEIN","HIGH SE LOW",RD,{lt:1,at2:"high"})),[["swish_zoom","high",.35],["click","tak",.4]]],
["bB",9,all(ref(37.4,38.9),H("GALTI 2: SAB LEVEL KO","BARABAR MAANNA",RD,{lt:1,at2:"barabar"})),[["click",.05,.5],["wrong","barabar",.4]]],
["bB",11,all(brd(W1,{z:Array.from({length:12},(_,i)=>({v:6+i*7.6,c:["#2557E8","#E5263A","#16A34A","#b06ad8","#e08a00"][i%5],at:.1+i*.07}))}),H("ITNI SAARI LINE","KAHIN TOH CHHOOEGA",BL,{lt:1,at2:"kahin"})),[["riser",.05,.2],["click","chhoo",.45]]],
["bB",14,all(ref(69.4,70.7),H("MATLAB YE NAHI KI","LEVEL NE KAAM KIYA",RR,{at2:"level"})),[["wrong","nahi",.4]]],
["bB",16,all(ref(76.9,79.2),H("DEKHO JAHAN","PURANA SUPPORT BHI HO",GN,{lt:1,at:"dekho",at2:"purana"})),[["click","dekho",.45],["right","support",.4]]],
["bB",19,all(ref(71.2,72.8),H("GALTI 3","SABSE MEHNGI!",RD,{lt:1,at2:"sabse"})),[["riser",.05,.25],["vine_boom","mehngi",.4]],{shake:"mehngi"}],
["bB",21,all(ref(65.2,67.4),H("LEVEL AAYA AUR","SEEDHE TRADE",RR,{at2:"seedhe"})),[["click","level",.45],["wrong","trade",.4]]],
["bB",23,all(ref(66.8,67.4,{z1:1}),H("BINA CONFIRMATION","BINA STOP LOSS!",RR,{at2:"stop"}),pill("CONFIRMATION ✕",540,1240,60,RD,WH,"confirmation",-.03)),[["wrong","confirmation",.4],["wrong","stop",.45]],C],
["bB",25,all(ref(72.3,73.4),H("FIBONACCI BHAVISHYA","NAHI BATATA",RD,{lt:1,at2:"nahi"})),[["vine_boom","nahi",.35]]],
["bB",26,all(ref(37.0,38.6),H("YE SIRF NAAPNE KA","SCALE HAI",BL,{lt:1,at2:"scale"})),[["magic_reveal","scale",.35]]],
["bB",28,all(brd([70,80,92,84,72,60,50,44,40,30,20],{from:6,dur:.35,z:[{v:38,c:BL,l:"LEVEL",dn:-14}],m:[[9,"toote",RD]]}),H("LEVEL TOOTE TOH","AAP GALAT THE",RD,{lt:1,at2:"aap"})),[["vine_boom","toote",.4],["click","galat",.4]],{shake:"toote"}],
["bB",31,all(brd([70,80,92,84,72,60,50,44,40,33],{from:9,dur:.5,z:[{v:38,c:BL,l:"LEVEL",dn:-14}],m:[[9,"loss",GN,"EXIT",72]]}),H("CHHOTA LOSS LEKAR","BAAHAR!",GN,{lt:1,at2:"baahar"})),[["cash_register","loss",.35],["swish_zoom","baahar",.35]]],
["bB",32,all(ref(5.8,7.8),H("AAPNE KAUN SI","GALTI KI HAI?",BL,{lt:1,at2:"galti"})),[["swish_zoom",.05,.3],["click","galti",.4]]],
["bB",34,all(ref(7.8,8.7),H("1, 2 YA 3?","COMMENT KARO",GN,{lt:1,at2:"comment"})),[["click","1,",.45],["click","comment",.6]],C],
fol("bB",36)];
const BC=[
["bC",0,all(brd(G([]),{...R1,m:[[0,"₹100",BL,"₹100",-58],[11,"₹200",GN,"₹200",62]]}),H("MAAN LO EK SHARE","₹100 → ₹200",GN,{lt:1,at2:"₹100"})),[["click","₹100",.5],["cash_register","₹200",.4]]],
["bC",3,all(brd(G([]),{...R1,from:12,ln:[[0,11,BL,.1]]}),H("POORI CHAAL","₹100",BL,{lt:1,at2:"₹100"})),[["swish_zoom",.05,.3],["click","₹100",.45]],C],
["bC",5,all(brd(G([194,186]),{...R1,from:12,dur:1}),H("AB WAAPAS AAYEGA","KAHAN TAK?",RD,{lt:1,at2:"kahan"})),[["riser",.05,.22]],C],
["bC",7,all(brd(G([194,186,174,163]),{...R1,from:14,dur:.8,z:[{...LV[0],at:"38"}]}),H("PEHLA LEVEL","38% WAAPAS",BL,{lt:1,at2:"38"})),[["click","38",.5]],C],
["bC",9,all(brd(G([194,186,174,163]),{...R1,from:16,z:[LV[0]],over:pill("200 − 38 = 162",540,1130,72,BL,WH,"200")}),H("200 − 38","= ₹162",BL,{lt:1,at:0,at2:"₹162"})),[["click","38",.5],["cash_register","₹162",.4]],C],
["bC",11,all(brd(G([194,186,174,163,151]),{...R1,from:16,dur:.6,z:[LV[0],{...LV[1],at:"aadha"}]}),H("DOOSRA: AADHA WAAPAS","= ₹150","#d98200",{lt:1,at2:"₹150"})),[["click","aadha",.5],["cash_register","₹150",.4]],C],
["bC",13,all(brd(G([194,186,174,163,151,139]),{...R1,from:17,dur:.8,z:[LV[0],LV[1],{...LV[2],at:"62"}]}),H("TEESRA: 62% WAAPAS","= ₹138",RD,{lt:1,at2:"₹138"})),[["click","62",.5],["cash_register","₹138",.4]],{cut:1,shake:"₹138"}],
["bC",16,all(ref(22.6,24.2),H("62 AAYA KAHAN SE?","USI SERIES SE!",BL,{lt:1,at:"62",at2:"usi"})),[["riser",.05,.2],["magic_reveal","usi",.35]]],
["bC",18,all(ref(33.2,36.2),H("34 ÷ 55","= 0.618",RD,{lt:1,at:"34",at2:"0.618"})),[["click","34",.45],["click","55",.45],["vine_boom","0.618",.35]]],
["bC",20,all(ref(28.35,29.35),H("AB ISKA","MATLAB SAMJHO",BL,{lt:1,at2:"matlab"})),[["swish_zoom",.05,.35]]],
["bC",21,all(brd(G([190,176,163,172,184,196]),{...R1,from:12,z:[LV[0]]}),H("₹162 SE UPAR GAYA","BUYERS MAZBOOT",GN,{lt:1,at:"₹162",at2:"mazboot"})),[["click","₹162",.45],["right","mazboot",.4]]],
["bC",24,all(brd(G([188,172,158,146,136,122,112]),{...R1,from:12,z:LV}),H("₹138 BHI TOOTA","CHAAL KAMZOR",RD,{lt:1,at:"₹138",at2:"kamzor"})),[["click","₹138",.45],["vine_boom","toot",.4]],{shake:"toot"}],
["bC",26,all(ref(72.4,74.2),H("YE SIRF ANDAAZA HAI","PAKKA NIYAM NAHI",RD,{lt:1,at2:"pakka"})),[["wrong","nahi",.4]]],
["bC",28,all(ref(5.7,8.6),H("AB AAPKI","BAARI!",BL,{lt:1,at2:"baari"})),[["magic_reveal","baari",.4]]],
["bC",29,all(brd(G([]),{...R1,m:[[0,"₹500",BL,"₹500",-58],[11,"₹600",GN,"₹600",62]],over:pill("AADHA WAAPAS = ₹ ?",540,1130,66,YL,INK,"aadha")}),H("₹500 → ₹600","KAUN SA LEVEL?",BL,{lt:1,at:"₹500",at2:"kaun"})),[["click","₹500",.45],["click","₹600",.45],["riser","kaun",.2]]],
["bC",32,all(ref(7.8,8.7),H("JAWAAB LIKHO","COMMENT MEIN",GN,{lt:1,at:"jawaab",at2:0})),[["click","comment",.6]]],
fol("bC",33)];
const HK={
M:[["hM",0,all(ref(0,2.6),H("WHAT IS","FIBONACCI?",BL,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["vine_boom","fibonacci",.3]]],["hM",1,all(ref(2.4,3.7),H("TRADERS ISKO","KYUN USE KARTE HAIN?",BL,{lt:1,at2:"use"})),[["swish_zoom",.05,.35]],C]],
A:[["hA",0,all(ref(0,3.7),H("SUNFLOWER AUR CHART MEIN","EK HI NUMBER!",RD,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["click","chart",.45],["magic_reveal","number",.35]]],["hA",3,all(ref(28.4,29.3),H("","KAUN SA?",BL,{lt:1,at2:0})),[["riser",.02,.3]]]],
B:[["hB",0,all(ref(65.2,67.4),H("FIBONACCI LAGATE HO","KAAM NAHI KARTA?",RR,{at:-1,at2:-1})),[["deep_whoosh",0,.4],["wrong","nahi",.4]]],["hB",2,all(ref(42.0,43.0),H("SHAYAD AAPKI","YE 3 GALTIYAN",RD,{lt:1,at2:"3"})),[["vine_boom","3",.4]],{shake:"3"}]],
C:[["hC",0,all(ref(37.2,38.9),H("FIBONACCI LEVEL","BINA TOOL KE",GN,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["click","bina",.45]]],["hC",2,all(brd(G([190,176,163]),{...R1,dur:.8,z:LV}),H("SIRF EK","CALCULATOR",BL,{lt:1,at2:"calculator"})),[["keyboard_typing",.05,.4]]]]};
return [...HK[V],...(V=="M"||V=="A"?BM:V=="B"?BB:BC)];}
