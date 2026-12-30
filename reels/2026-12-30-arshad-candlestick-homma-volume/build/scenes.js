// the reference's own cartoon clips (wf/, its title band painted out), timed to our voice; our own headings, boards and captions
export const top=.34,acc="#FFD60A",foot="Education only. Misaal ke chart, salaah nahi.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,fit,tick}=K,RD="#E5263A",DG="#12833a",DR="#d42222",BL="#2557E8",INK="#1b2030",WH="#fff",GN="#16A34A",OR="#D97706",SK="#8FA8FF",GL="#36E27B",RR="#FF5A66",YL="#FFD60A",C={cut:1};
const tsh=()=>{const g=x.createLinearGradient(0,0,0,760);g.addColorStop(0,"rgba(4,7,14,.86)");g.addColorStop(.62,"rgba(4,7,14,.74)");g.addColorStop(1,"rgba(4,7,14,0)");x.fillStyle=g;x.fillRect(0,0,1080,760);};
// SAFE ZONE: UP lifts our own boards above the caption; dark() fades what lies under the caption
const UP=(f,v=60)=>(u,d,A)=>{x.save();x.translate(0,-v);f(u,d,A);x.restore();},LFT=a=>0,dark=()=>{const g=x.createLinearGradient(0,1286,0,1920);g.addColorStop(0,"rgba(6,9,18,0)");g.addColorStop(.1,"rgba(6,9,18,.8)");g.addColorStop(1,"rgba(6,9,18,.95)");x.fillStyle=g;x.fillRect(0,1286,1080,634);};
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900,dy=LFT(a)}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z+dy,1080*z,1920*z);}tsh();after&&after(u,d,at);};
const H=(s,b,c,{lt=0,at=0,at2=.1,max=900}={})=>(u,d,A)=>{const w=v=>A2(A,v),p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,324,Math.min(56,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(112,fit(b,max));T(b,540,342+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach((g,i)=>{g(u,d,A);i||dark();}),A2=(A,v)=>typeof v=="string"?A(v):Array.isArray(v)?v[0]:v,s1=(w,n="click",v=.45)=>[n,w,v],SW=["swish_zoom",.05,.35];
const fol=(p,n)=>[p,n,(u,d)=>{ref(68.5,68.5+.02,{z1:1})(u,d);dark();card(540,640,960,496,bk(P(u,0,.01)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const L=o=>({lt:1,...o}),N=-1;
// a still of the reference, darkened, as the ground for our own numbers
const dim=(t,a=.62)=>(u,d)=>{ref(t,t+.02,{z1:1.05})(u,d);x.fillStyle=`rgba(6,9,18,${a})`;x.fillRect(0,0,1080,1920);};
const big=(s,y,c,at,{max=940,z=330}={})=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,max)),c,{sc:mix(1.5,1,eo(q)),a:cl(q*3),sh:34});};
const chips=(R,y0,dy=200)=>(u,d,A)=>R.forEach((r,i)=>card(540,y0+i*dy,920,164,P(u,A2(A,r[1]),.24),{r:36,fill:r[2]||"#fff"},()=>{tick(-370,0,46,!!r[3]);T(r[0],-290,24,Math.min(66,fit(r[0],690,"IN",900)),r[2]?WH:INK,{f:"IN",w:900,al:"left",ls:-.03});}));
const bars=(R,F=1240,h=560,w=250)=>UP((u,d,A)=>{x.fillStyle="#ffffff66";x.fillRect(90,F,900,5);for(const[X,v,c,n,t,at]of R){const k=eo(P(u,A2(A,at),.5));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.fillStyle=c;x.beginPath();x.roundRect(X-w/2,F-H1,w,H1,[16,16,0,0]);x.fill();T(t,X,F-H1-26,Math.min(72,fit(t,w+(w<200?14:180),"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(54,fit(n,w+(w<200?14:180),"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}});

const PAN=()=>{x.fillStyle="#FBF6EA";x.strokeStyle="#0b0f18";x.lineWidth=10;x.beginPath();x.roundRect(60,560,960,760,44);x.fill();x.stroke();};
const mark=(s,X,Y,c,p,z=54)=>{if(p<=0)return;x.save();x.globalAlpha=cl(p*2);x.font="900 "+z+"px Inter, sans-serif";const w=x.measureText(s).width+44;x.fillStyle=c;x.beginPath();x.roundRect(X-w/2,Y-z*.8,w,z*1.35,18);x.fill();x.restore();T(s,X,Y+z*.18,z,"#fff",{f:"IN",w:900,ls:-.02,a:cl(p*2)});};
// one big candle on a cream panel: o,c,h,l = heights 0..1, show = which labels (word or seconds) and what glows
const can=(X,o,c,h,l,k,w=190)=>{const Y=v=>1240-600*v,up=c>=o,col=up?DG:DR,a=Y(Math.max(o,c)),b=Y(Math.min(o,c));x.fillStyle=col;x.globalAlpha=k;x.fillRect(X-9,Y(h),18,Y(l)-Y(h));x.beginPath();x.roundRect(X-w/2,a,w,Math.max(16,b-a),12);x.fill();x.globalAlpha=1;return Y;};
const one=(o,c,h,l,labs,X=430)=>UP((u,d,A)=>{PAN();const Y=can(X,o,c,h,l,eo(P(u,.02,.3)));for(const[s,v,at,cc]of labs){const p=eo(P(u,A2(A,at),.25));if(p<=0)continue;x.save();x.globalAlpha=p;x.strokeStyle="#0b0f18";x.lineWidth=5;x.setLineDash([14,12]);x.beginPath();x.moveTo(X+110,Y(v));x.lineTo(700,Y(v));x.stroke();x.restore();mark(s,820,Y(v)+6,cc||BL,p,58);}});
const two=(A1,B1,at)=>UP((u,d,A)=>{PAN();can(320,...A1,eo(P(u,.02,.3)),170);can(760,...B1,eo(P(u,A2(A,at),.3)),170);});
// falling candles with volume bars; V = volume heights, cs = [o,c,h,l]
const vol=(CS,V,{at,sup,tag}={})=>UP((u,d,A)=>{PAN();const n=CS.length,W=860/n;if(sup){x.strokeStyle=BL;x.lineWidth=7;x.setLineDash([22,14]);x.beginPath();x.moveTo(90,1010-390*sup);x.lineTo(990,1010-390*sup);x.stroke();x.setLineDash([]);T("SUPPORT",190,1010-390*sup+50,38,BL,{f:"IN",w:900,ls:-.02});}
CS.forEach(([o,c,h,l],i)=>{const t=at?A2(A,at[i]):.05+i*.12,k=eo(P(u,t,.25));if(k<=0)return;const X=110+W*(i+.5),Y=v=>1010-390*v,col=c>=o?DG:DR,w=Math.min(110,W*.6);x.globalAlpha=k;x.fillStyle=col;x.fillRect(X-5,Y(h),10,Y(l)-Y(h));x.beginPath();x.roundRect(X-w/2,Y(Math.max(o,c)),w,Math.max(12,Math.abs(Y(o)-Y(c))),8);x.fill();x.fillStyle=col+"99";const vh=190*V[i]*k;x.fillRect(X-w/2,1270-vh,w,vh);x.globalAlpha=1;});T("VOLUME",170,1306,32,"#5b6472",{f:"IN",w:800});});
const DN=[[.98,.86,1,.83],[.86,.72,.89,.69],[.72,.55,.75,.52],[.55,.36,.58,.33],[.36,.14,.4,.1]];
const S3=[[.8,.6,.84,.57],[.6,.42,.63,.39],[.42,.28,.45,.23]];

const HM=[
["hM",0,all(ref(0,2.9),H("ROZ TRADE KARTE HO","CANDLESTICK CHART",YL,{at:N,at2:"candlestick"})),[["deep_whoosh",0,.35]]],
["hM",1,all(ref(3.0,4.6),H("USKA CREATOR","JISE KAHA JAATA HAI",WH,{at2:"creator"})),[SW],C],
["hM",2,all(ref(5.0,6.9),H("1 CANDLE BHI","NAHI DEKHI?",RR,{at2:"nahi"})),[["vine_boom","nahi",.4]],{cut:1,shake:"nahi"}],
["hM",3,all(ref(7.0,8.9),H("PHIR WO","TRADE KAISE KARTA THA?",YL,{at2:"trade"})),[["riser",.05,.22]],C]];
const HA=[
["hA",0,all(ref(9.0,12.0),H("300 SAAL PURANA","CHAWAL KA TRADER",YL,{at:N,at2:"chawal"})),[["deep_whoosh",0,.35]]],
["hA",1,all(ref(0,2.9),H("AAPKE CHART KE","PEECHHE KHADA HAI",WH,{at2:"peechhe"})),[["vine_boom","peechhe",.35]],C],
["hA",2,all(ref(20.0,22.9),H("USKA RAAZ","CANDLE NAHI THA",RR,{at2:"nahi"})),[["wrong","nahi",.4]],{cut:1,shake:"nahi"}]];
const BM=[
["bM",0,all(ref(9.0,10.9),H("USKA NAAM THA","HOMMA",YL,{at2:"homma"})),[["click","homma",.4]],C],
["bM",1,all(ref(11.0,12.9),H("JAPAN KA EK","RICE TRADER",WH,{at2:"rice"})),[SW],C],
["bM",2,all(ref(13.0,14.9),H("PAIDA HUA THA","1724 MEIN",YL,{at2:"1724"})),[["click","1724",.45]],C],
["bM",3,all(ref(15.0,17.2),H("OSAKA KA","CHAWAL BAAZAAR",YL,{at2:"chawal"})),[SW],C],
["bM",4,all(ref(17.5,19.9),H("MAANA JAATA HAI","PEHLI FUTURES MARKET",YL,{at2:"pehli"})),[["cash_register","futures",.3]],C],
["bM",5,all(ref(20.0,20.95),H("SIRF BHAAV","NAHI DEKHTA THA",RR,{at2:"nahi"})),[["wrong","nahi",.35]],C],
["bM",6,all(ref(21.0,22.9),H("WO DEKHTA THA","LOG KYA SOCH RAHE",YL,{at2:"log"})),[["click","log",.4]],C],
["bM",7,all(ref(23.0,23.95),H("USKI","SOCH YE THI",YL,{at2:"soch"})),[["riser",.05,.2]],C],
["bM",8,all(ref(24.0,25.9),H("JAB SAB LOG DARKAR","BECH CHUKE HON",RR,{at2:"bech"})),[["wrong","bech",.35]],C],
["bM",9,all(ref(26.0,28.9),H("TAB WAJAH BANTI HAI","UPAR JAANE KI",GL,{at2:"upar"})),[["right","upar",.4]],C],
["bM",10,all(ref(29.5,33.5),H("AISE SAMJHO","100 TRADER, SAB BECHE",YL,{at2:"100"})),[SW,["click","100",.4]],C],
["bM",12,all(ref(34.0,35.9),H("BECHNE WAALA","BACHA HI NAHI",RR,{at2:"bacha"})),[["vine_boom","bacha",.35]],C],
["bM",13,all(ref(36.0,38.9),H("EK BADA KHAREEDAR","AUR BHAAV UPAR!",GL,{at2:"bhaav"})),[["cash_register","bhaav",.4]],{cut:1,shake:"upar"}],
["bM",14,all(ref(39.0,41.9),H("APNE CHART PAR","VOLUME SE DEKHO",YL,{at2:"volume"})),[SW,["click","volume",.4]],C],
["bM",15,all(ref(42.0,44.9),H("SUPPORT PAR","3 LAAL CANDLE",RR,{at2:"3"})),[["click","3",.45]],C],
["bM",16,all(ref(45.0,46.9),H("PEHLI PAR","VOLUME ZYADA",YL,{at2:"volume"})),[["click","volume",.4]],C],
["bM",17,all(ref(47.0,48.9),H("DOOSRI, TEESRI PAR","AUR KAM",GL,{at2:"kam"})),[["click","kam",.4]],C],
["bM",18,all(ref(49.0,52.9),H("BECHNE WAALE","THAK RAHE HAIN",GL,{at2:"thak"})),[["right","thak",.35]],C],
["bM",19,all(ref(57.0,58.9),H("PAR SEEDHA","BUY MAT KARNA",RR,{at2:"buy"})),[["wrong","mat",.4]],{cut:1,shake:"mat"}],
["bM",20,all(ref(59.0,60.9),H("TEESRI CANDLE KE","UPAR CLOSE KA INTEZAAR",YL,{at2:"upar"})),[SW,["click","close",.35]],C],
["bM",21,all(ref(53.0,53.95),H("ZAROOR LAGAO","STOP LOSS",YL,{at2:.05})),[["right",.1,.4]],C],
["bM",22,all(ref(54.0,54.95),H("SUPPORT","TOOT BHI SAKTA HAI",RR,{at2:"toot"})),[["vine_boom","toot",.35]],C],
["bM",23,all(ref(67.5,70.9),H("SUPPORT PAR 3 LAAL CANDLE","AAP KYA KARTE HO?",YL,{at2:"aap"})),[["riser",.05,.2]],C],
fol("bM",25)];
const HB=[
["hB",0,all(ref(42.0,44.9),H("LAGATAAR","3 LAAL CANDLE",RR,{at:N,at2:"3"})),[["deep_whoosh",0,.35]]],
["hB",1,all(ref(24.0,25.9),H("AUR AAPNE","DARKAR BECH DIYA?",YL,{at2:"bech"})),[["wrong","bech",.4]],C],
["hB",2,all(ref(39.0,41.9),H("CANDLE KE NEECHE","EK CHEEZ AUR DEKHNA",GL,{at2:"neeche"})),[["riser",.05,.22]],C],
["hB",3,all(ref(45.0,46.4),H("CANDLE KE NEECHE","EK CHEEZ AUR DEKHNA",GL,{at:N,at2:N})),[["click",.2,.4]],C]];
const BB=[
["bB",0,all(ref(45.0,46.4),H("WO CHEEZ HAI","VOLUME",YL,{at2:"volume"})),[["vine_boom","volume",.35]],C],
["bB",1,all(ref(29.8,31.9),H("VOLUME YAANI","KITNE SHARE BIKE",YL,{at2:"kitne"})),[SW],C],
["bB",2,all(ref(39.0,41.9),H("AB DEKHO","2 CHART",YL,{at2:"2"})),[["click","2",.45]],C],
["bB",3,all(dim(47.5),H("PEHLA CHART","VOLUME BADH RAHA",RR,{at:N,at2:"laal"}),vol(DN,[.25,.4,.58,.78,1])),[SW],C],
["bB",5,all(ref(31.9,33.9),H("BECHNE WAALE","ABHI ZOR MEIN HAIN",RR,{at2:"zor"})),[["wrong","zor",.35]],C],
["bB",7,all(dim(47.5),H("DOOSRA CHART","VOLUME GHAT RAHA",GL,{at:N,at2:"ghat"}),vol(DN,[1,.78,.56,.36,.2])),[SW,["click","ghat",.4]],C],
["bB",9,all(ref(49.0,52.9),H("BECHNE WAALE","KAM HO RAHE HAIN",GL,{at2:"kam"})),[["right","kam",.35]],C],
["bB",10,all(ref(57.0,58.9),H("SIRF ITNA DEKHKAR","BUY MAT KARNA",RR,{at2:"buy"})),[["wrong","mat",.4]],{cut:1,shake:"mat"}],
["bB",11,all(dim(57.5),H("ISKE SAATH MILAO","3 CHEEZEIN",YL,{at2:"3"}),chips([["1. Purana support paas",.3,0,1],["2. Candle upar close",.6,0,1],["3. Hari candle par volume",.9,0,1]],760)),[["click",.3,.4],["click",.6,.4],["click",.9,.4]],C],
["bB",12,all(ref(42.0,44.9),H("1. BHAAV HO","SUPPORT KE PAAS",YL,{at2:"support"})),[["click","support",.4]],C],
["bB",13,all(ref(59.0,60.5),H("2. AGLI CANDLE","UPAR CLOSE HO",GL,{at2:"upar"})),[["click","close",.4]],C],
["bB",14,all(ref(60.5,61.6),H("3. HARI CANDLE PAR","VOLUME BADHE",GL,{at2:"volume"})),[["click","volume",.4]],C],
["bB",15,all(ref(53.0,54.0),H("PHIR BHI","HAR BAAR KAAM NAHI",RR,{at2:"har"})),[["vine_boom","nahi",.35]],C],
["bB",16,all(ref(67.5,68.9),H("ISLIYE ZAROORI HAI","STOP LOSS, CHHOTA RISK",YL,{at2:"stop"})),[["right","stop",.35]],C],
["bB",17,all(ref(61.9,65.8),H("AAP DEKHTE HO","VOLUME YA CANDLE?",YL,{at2:"volume"})),[["riser",.05,.2]],C],
fol("bB",19)];
const g4=[.3,.75,.95,.08];
const HC=[
["hC",0,all(dim(43.5),H("HAR CANDLE MEIN CHHUPE","4 NUMBER",YL,{at:N,at2:"4"}),one(...g4,[["?",.95,"4"],["?",.75,"4"],["?",.3,"4"],["?",.08,"4"]])),[["deep_whoosh",0,.35],["click","4",.45]]],
["hC",1,all(dim(43.5),H("ZYADATAR LOG DEKHTE HAIN","SIRF RANG",RR,{at2:"sirf"}),two([.25,.8,.92,.14],[.8,.25,.92,.14],"sirf")),[["wrong","rang",.4]],C],
["hC",2,all(ref(0,2.9),H("AAJ SEEKHO","CANDLE PADHNA",YL,{at2:"candle"})),[["riser",.05,.22]],C]];
const O4=["OPEN",.3,N,DG],C4=["CLOSE",.75,N,DG],H4=["HIGH",.95,N,BL],L4=["LOW",.08,N,DR];
const BC=[
["bC",0,all(dim(43.5),H("PEHLA: SHURU KAHAN","OPEN",YL,{at2:"open"}),one(...g4,[["OPEN",.3,"open",DG]])),[["click","open",.45]],C],
["bC",1,all(dim(43.5),H("DOOSRA: KHATAM KAHAN","CLOSE",YL,{at:N,at2:"close"}),one(...g4,[O4,["CLOSE",.75,"close",DG]])),[["click","close",.45]]],
["bC",2,all(dim(43.5),H("TEESRA: SABSE UPAR","HIGH",YL,{at:N,at2:"high"}),one(...g4,[O4,C4,["HIGH",.95,"high",BL]])),[["click","high",.45]]],
["bC",3,all(dim(43.5),H("CHAUTHA: SABSE NEECHE","LOW",YL,{at:N,at2:"low"}),one(...g4,[O4,C4,H4,["LOW",.08,"low",DR]])),[["click","low",.45]]],
["bC",4,all(dim(43.5),H("CLOSE OPEN SE UPAR","CANDLE HARI",GL,{at2:"hari"}),one(...g4,[O4,C4])),[["right","hari",.4]],C],
["bC",5,all(dim(43.5),H("CLOSE OPEN SE NEECHE","CANDLE LAAL",RR,{at2:"laal"}),one(.75,.3,.95,.08,[["OPEN",.75,N,DR],["CLOSE",.3,N,DR]])),[["wrong","laal",.35]],C],
["bC",6,all(dim(43.5),H("BEECH KA MOTA HISSA","BODY",YL,{at2:"body"}),one(...g4,[["BODY",.52,"body",DG]])),[["click","body",.45]],C],
["bC",7,all(dim(43.5),H("UPAR NEECHE KI LAKEER","WICK",YL,{at:N,at2:"wick"}),one(...g4,[["BODY",.52,N,DG],["WICK",.86,"wick",BL],["WICK",.18,"wick",BL]])),[["click","wick",.45]]],
["bC",8,all(dim(43.5),H("NEECHE LAMBI WICK","KHAREEDAR WAPAS LAAYE",GL,{at2:"khareedar"}),one(.72,.88,.95,.06,[["BUYERS",.3,"khareedar",DG]])),[SW,["right","khareedar",.4]],C],
["bC",10,all(dim(43.5),H("UPAR LAMBI WICK","BECHNE WAALON NE GIRAYA",RR,{at2:"bechne"}),one(.28,.12,.94,.05,[["SELLERS",.66,"bechne",DR]],360)),[SW,["wrong","bechne",.35]],C],
["bC",12,all(dim(43.5),H("BADI BODY MATLAB","EK TARAF KA ZOR",YL,{at2:"ek"}),one(.08,.92,.97,.04,[["ZOR",.5,"zor",DG]])),[["vine_boom","zor",.35]],C],
["bC",13,all(dim(43.5),H("BAHUT CHHOTI BODY","DONO BARABAR",YL,{at2:"dono"}),one(.5,.53,.9,.12,[["BARABAR",.515,"barabar",BL]])),[["click","barabar",.4]],C],
["bC",14,all(ref(53.0,54.9),H("1 CANDLE DEKHKAR","TRADE MAT LO",RR,{at2:"trade"})),[["wrong","mat",.4]],{cut:1,shake:"mat"}],
["bC",15,all(ref(42.0,44.9),H("DEKHO WO CHART MEIN","KAHAN BANI HAI",YL,{at2:"kahan"})),[["click","kahan",.4]],C],
["bC",16,all(ref(39.0,41.9),H("CHART SEEKHNE WALE","DOST KO BHEJO",GL,{at2:"dost"})),[["magic_reveal","bhejo",.35]],C],
fol("bC",18)];
return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB],C:[...HC,...BC]}[V];}
