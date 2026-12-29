// the reference's own cartoon clips (wf/, its caption band painted out), timed to our voice; our own headings, cards and captions
export const top=.34,acc="#FFD60A",foot="Education only. Not advice to buy or sell.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,rows,fit,tick}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#16A34A",C={cut:1};
// clip a..b seconds of the reference; hold = part of the scene used; z zoom about (cx,cy)
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z,1080*z,1920*z);}after&&after(u,d,at);};
// heading in the band above the drawing: small line, big line
const H=(s,b,c,{lt=0,at=0,at2=.1,max=880}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,268,Math.min(62,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(148,fit(b,max));T(b,540,300+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const GR="#36E27B";
const num=(s,X,Y,z,c,q)=>{if(q>0)T(s,X,Y,z,c,{sc:mix(1.6,1,eo(q)),a:cl(q*3)});};
const fol=(p,n)=>[p,n,(u,d)=>{ref(32.55,32.57,{z1:1})(u,d);card(540,640,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];


const RR="#FF5A66",L={lt:1},A2=(A,v)=>typeof v=="string"?A(v):v,SK="#8FA8FF",GL="#36E27B",OR="#D97706";
const s1=(w,n="click",v=.45)=>[n,w,v];
// our own chart on the reference's white board; every line is worked out from the candles drawn
const ema=(c,n)=>{const k=2/(n+1);let e=c[0];return c.map((v,i)=>e=i?e+k*(v-e):v);},sma=(c,n)=>c.map((v,i)=>{let s=0;for(let j=0;j<n;j++)s+=c[Math.max(0,i-j)];return s/n;});
const STEP=[...Array(20).fill(100),...Array(5).fill(110)],wob=(i,a)=>a*(Math.sin(i*1.9)+.6*Math.sin(i*3.1+1));
const SIDE=[...Array(44)].map((_,i)=>100+3.6*Math.sin(i*.78)+wob(i,.9)),FALL=[...Array(40)].map((_,i)=>i<24?92+i*.75+wob(i,.9):110-(i-23)*1.25+wob(i,.7)),TRD=[...Array(80)].map((_,i)=>80+i*.42+5*Math.sin(i*.16)+wob(i,.8));
const board=(c,lo,hi,lines,n0,n1,o={})=>(u,d,A)=>{ref(5,5.02,{z1:1})(u,d);const X0=284,X1=914,Y0=502,Y1=1276,XR=o.xr||X1-24,N=c.length-(o.skip||0),K0=o.skip||0,q=P(u,A2(A,o.at??.05),o.dur||1),n=K0+mix(n0,n1,q),W=(XR-X0-24)/N,px=i=>X0+24+(i-K0+.5)*W,py=v=>mix(Y1-70,Y0+70,(v-lo)/(hi-lo));
x.save();x.beginPath();x.roundRect(X0,Y0,X1-X0,Y1-Y0,8);x.clip();x.fillStyle="#fff";x.fillRect(X0,Y0,X1-X0,Y1-Y0);x.strokeStyle="#eceff4";x.lineWidth=2;for(let g=1;g<6;g++){const y=mix(Y0,Y1,g/6);x.beginPath();x.moveTo(X0,y);x.lineTo(X1,y);x.stroke();}
T("EXAMPLE CHART",X0+18,Y0+46,34,INK,{f:"IN",w:900,al:"left"});if(o.grid)o.grid.forEach(v=>{x.strokeStyle="#c9cfdb";x.setLineDash([10,8]);x.beginPath();x.moveTo(X0,py(v));x.lineTo(X1,py(v));x.stroke();x.setLineDash([]);T(String(v),X0+16,py(v)-14,36,"#7b8497",{f:"IN",w:900,al:"left"});});
for(let i=K0;i<Math.min(n,c.length);i++){const a=cl(n-i),op=i?c[i-1]:c[i]-.3,v=mix(op,c[i],a),up=v>=op,y1=py(Math.max(op,v)),y2=py(Math.min(op,v)),t=o.wick??.9;x.fillStyle=x.strokeStyle=up?"#0f8a66":"#e0263f";x.lineWidth=3;x.beginPath();x.moveTo(px(i),y1-t*(y2-y1<9&&o.wick===undefined?6:12));x.lineTo(px(i),y2+t*(y2-y1<9&&o.wick===undefined?6:12));x.stroke();x.fillRect(px(i)-W*.34,y1,W*.68,Math.max(o.mb||7,y2-y1));}
for(const[f,col,lab,at,dy]of lines){const e=f(c),a=P(u,A2(A,at??0),.35);if(a<=0)continue;x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=10;x.lineJoin=x.lineCap="round";x.beginPath();let lx,ly;for(let i=K0;i<Math.min(n,c.length);i++){const t=cl(n-i),v=i?mix(e[i-1],e[i],t):e[i];lx=px(i);ly=py(v);i==K0?x.moveTo(lx,ly):x.lineTo(lx,ly);}x.stroke();x.fillStyle=col;x.beginPath();x.arc(lx,ly,13,0,7);x.fill();x.globalAlpha=1;if(lab){x.save();x.font="900 44px IN";const w=x.measureText(lab).width+30,bx=Math.min(lx+22,X1-w-10),k=bk(a);x.translate(bx+w/2,ly+(dy||0));x.scale(k,k);x.fillStyle=col;x.beginPath();x.roundRect(-w/2,-32,w,64,12);x.fill();T(lab,0,16,44,WH,{f:"IN",w:900});x.restore();}}
o.fx&&o.fx(u,A,px,py,n);x.restore();};
const E=n=>c=>ema(c,n),M=n=>c=>sma(c,n);
const cross=(u,A,px,py,n)=>{const e=ema(SIDE,20);let k=0;for(let i=9;i<Math.min(n,44);i++)if((SIDE[i-1]-e[i-1])*(SIDE[i]-e[i])<0&&i-k>2){k=i;T("✕",px(i),py(e[i])+22,64,"#E5263A",{f:"IN",w:900});}};
const B1=(n0,n1,l,o)=>board(STEP,97,112,l,n0,n1,{xr:640,mb:14,grid:[100,110],...o});
const LM=at=>[M(20),OR,"MA 102.5",at,34],LE=at=>[E(20),BL,"EMA 103.9",at,-34];
const BM=[
["bM",0,all(ref(2.5,3.95),H("EXPONENTIAL","MOVING AVERAGE",BL,{lt:1,at:"matlab",at2:.7})),[["swish_zoom",.05,.35],["magic_reveal",.7,.35]]],
["bM",2,all(ref(4.5,6.2),H("SIMPLE BHASHA MEIN","CHART PAR EK LINE",BL,{lt:1,at2:"chart"})),[["swish_zoom",.05,.35],s1("chart")],C],
["bM",4,all(ref(6.3,8.45),H("PRICE KA","AVERAGE",BL,{lt:1,at:"price",at2:"average"})),[["magic_reveal","average",.35]]],
["bM",5,all(ref(9.2,11.0),H("NORMAL MA BHI","AVERAGE DIKHATA HAI",OR,{lt:1,at:"average",at2:"toh"})),[["swish_zoom",.05,.35],s1("toh")],C],
["bM",7,all(ref(11.6,12.45),H("TOH EMA MEIN","ALAG KYA HAI?",BL,{lt:1,at2:"alag"})),[["riser",.05,.2],["vine_boom","alag",.35]],C],
["bM",8,all(ref(13.05,15.1),H("NAYI CANDLES KO","ZYADA IMPORTANCE",BL,{lt:1,at:"nayi",at2:1.3})),[["deep_whoosh",.05,.3],["magic_reveal",1.3,.35]],C],
["bM",10,all(ref(15.85,17.2),H("JAB PRICE","MOVE KARTA HAI",SK,{at2:"move"})),[["swish_zoom",.05,.35],s1("move")],C],
["bM",11,all(ref(17.35,19.0),H("TOH EMA","JALDI FOLLOW",GL,{at2:"jaldi"})),[["riser",.05,.2],["magic_reveal","jaldi",.4]]],
["bM",12,all(ref(19.75,20.6),H("ISKO SAMJHO","MAGNET",BL,{lt:1,at2:"magnet"})),[["swish_zoom",.05,.35],["vine_boom","magnet",.35]],C],
["bM",13,all(ref(20.6,22.2),H("PRICE EMA SE","DOOR JAATA HAI",RD,{lt:1,at2:"door"})),[["deep_whoosh","door",.35]]],
["bM",14,all(ref(22.2,23.45),H("PHIR AKSAR","WAPAS PAAS",GN,{lt:1,at2:"wapas"})),[["magic_reveal","wapas",.35]]],
["bM",15,all(ref(24.35,26.9),H("PRICE EMA KE UPAR","TREND MOSTLY UP",GN,{lt:1,at2:1.6})),[["swish_zoom",.05,.35],["right",1.6,.4]],C],
["bM",17,all(ref(27.5,28.9),H("NEECHE HAI TOH","MOSTLY DOWN",RD,{lt:1,at2:1})),[["wrong",1,.35]],C],
["bM",19,all(ref(29.75,30.6),H("PAR","YAAD RAKHNA!",BL,{lt:1,at2:"yaad"})),[["vine_boom","yaad",.4]],{cut:1,shake:"yaad"}],
["bM",20,all(ref(30.6,32.5),H("BUY YA SELL","NAHI BATATA",RD,{lt:1,at:"buy",at2:"nahi"})),[s1("buy"),["wrong","nahi",.45]]],
["bM",21,all(ref(32.95,34.2),H("SIRF TREND","SAMAJHNE MEIN HELP",BL,{lt:1,at:"trend",at2:"samajhne"})),[["magic_reveal","trend",.35]]],
["bM",23,all(board(TRD,70,120,[[E(9),"#16A34A","9",.2,-52],[E(20),BL,"20",.4,0],[E(50),OR,"50",.6,40]],60,80,{at:0,dur:2.5,xr:800,skip:30}),H("AAP KAUN SA EMA","9, 20 YA 50?",BL,{lt:1,at:.05,at2:1.6})),[["swish_zoom",.05,.35],["magic_reveal",1.6,.35]],C],
["bM",25,all(ref(33.4,34.2),H("APNA EMA","COMMENT KARO",GN,{lt:1,at2:"comment"})),[],C],
fol("bM",26)];
const BB=[
["bB",0,all(B1(1,20,[],{dur:2.2}),H("20 CANDLE TAK","PRICE 100",BL,{lt:1,at2:1.4})),[["deep_whoosh",0,.3],s1(1.4)]],
["bB",2,all(B1(20,21,[],{at:"110",dur:.3}),H("PHIR SEEDHA","110!",GN,{lt:1,at2:"110"})),[["riser",.05,.2],["vine_boom","110",.4]],{shake:"110"}],
["bB",3,all(B1(21,25,[],{at:.1,dur:.9}),H("AB DEKHO","5 CANDLE BAAD",BL,{lt:1,at:"dekho",at2:.1})),[s1(.2),s1(.6)]],
["bB",4,all(B1(25,25,[LM(1.2)]),H("NORMAL MA","102.5",OR,{lt:1,at2:"102.5"})),[["click","102.5",.5]]],
["bB",6,all(B1(25,25,[LM(-1),LE("104")]),H("AUR EMA","LAGBHAG 104",BL,{lt:1,at2:"104"})),[["riser",.05,.2],["magic_reveal","104",.45]],{shake:"104"}],
["bB",8,all(ref(11.75,12.45),H("EMA AAGE","KYUN?",BL,{lt:1,at2:"kyun"})),[["vine_boom","kyun",.35]],C],
["bB",9,all(ref(13.05,13.5),H("MA: HAR CANDLE KO","BARABAR 5%",OR,{lt:1,at2:"barabar"})),[["swish_zoom",.05,.35],["click","barabar",.45]],C],
["bB",12,all(ref(13.5,15.1),H("EMA: NAYI CANDLE KO","LAGBHAG 9.5%",BL,{lt:1,at2:"9.5%"})),[["riser",.05,.2],["magic_reveal","9.5%",.4]]],
["bB",14,all(ref(17.35,19.0),H("ISLIYE EMA","JALDI MUDTA HAI",GL,{at2:"jaldi"})),[["swish_zoom",.05,.35],s1("jaldi")],C],
["bB",15,all(board(SIDE,93.5,106.5,[[E(20),BL,"",0]],6,18,{at:0,dur:2.2}),H("PAR ISKA","NUKSAAN BHI HAI",RD,{lt:1,at2:"nuksaan"})),[["deep_whoosh",.05,.3],["wrong","nuksaan",.35]],C],
["bB",16,all(board(SIDE,93.5,106.5,[[E(20),BL,"",-1]],18,44,{at:0,dur:3,fx:cross}),H("SIDEWAYS MARKET MEIN","JHOOTHE SIGNAL",RD,{lt:1,at2:"jhoothe"})),[["wrong","jhoothe",.4]]],
["bB",18,all(ref(11.6,12.45),H("BEHTAR KAUN?","KAAM ALAG HAI",BL,{lt:1,at:"behtar",at2:"kaam"})),[["swish_zoom",.05,.35],s1("kaam")],C],
["bB",20,all(ref(6.3,8.45),H("JALDI TREND DEKHNA HAI","EMA",BL,{lt:1,at2:"ema"})),[["right","ema",.4]],C],
["bB",21,all(ref(9.6,11.0),H("SHAANT LINE CHAHIYE","MA",OR,{lt:1,at2:"moving"})),[["right","moving",.4]],C],
["bB",22,all(ref(30.4,32.5),H("BUY YA SELL","DONO NAHI BATATE",RD,{lt:1,at:"buy",at2:"nahi"})),[["wrong","nahi",.45]],C],
["bB",24,all(ref(15.85,17.2),H("AAP KAUN SI LINE","LAGATE HO?",SK,{at2:"lagate"})),[["magic_reveal","line",.35]],C],
["bB",25,all(ref(33.4,34.2),H("MA YA EMA","COMMENT KARO",GN,{lt:1,at2:"comment"})),[],C],
fol("bB",26)];
const BC=[
["bC",0,all(ref(22.2,23.45),H("GALTI 1","CHHUA AUR BUY",RD,{lt:1,at2:1.6})),[["deep_whoosh",0,.3],["wrong",1.6,.35]]],
["bC",3,all(board(FALL,86,116,[[E(20),BL,"",0]],12,28,{at:0,dur:2.4}),H("EMA SIRF AVERAGE HAI","DEEWAR NAHI",BL,{lt:1,at2:"deewar"})),[["swish_zoom",.05,.35],["click","deewar",.45]],C],
["bC",5,all(board(FALL,86,116,[[E(20),BL,"",-1]],28,40,{at:.3,dur:1.6}),H("PRICE SEEDHA","PAAR JA SAKTA HAI",RD,{lt:1,at2:"paar"})),[["vine_boom","paar",.4]],{shake:"paar"}],
["bC",6,all(board(SIDE,93.5,106.5,[[E(20),BL,"",0]],6,20,{at:0,dur:2.6}),H("GALTI 2","SIDEWAYS MEIN EMA",RD,{lt:1,at2:"sideways"})),[["deep_whoosh",0,.35],s1("sideways")],C],
["bC",8,all(board(SIDE,93.5,106.5,[[E(20),BL,"",-1]],20,36,{at:0,dur:2.4,fx:cross}),H("PRICE BAAR BAAR","LINE KAATTA HAI",RD,{lt:1,at2:"line"})),[s1("line"),["click","kaatta",.4]]],
["bC",10,all(board(SIDE,93.5,106.5,[[E(20),BL,"",-1]],36,44,{at:0,dur:1.2,fx:cross}),H("HAR BAAR","JHOOTHA SIGNAL",RD,{lt:1,at2:"jhootha"})),[["wrong","jhootha",.45]],{shake:"jhootha"}],
["bC",11,all(ref(24.35,26.9),H("EMA KAAM AATA HAI","TREND WALE MARKET MEIN",GN,{lt:1,at2:"trend"})),[["right","trend",.4]],C],
["bC",13,all(ref(29.75,30.8),H("GALTI 3","EMA = BHAVISHYA?",RD,{lt:1,at2:"bhavishya"})),[["deep_whoosh",0,.35],["wrong","bhavishya",.35]],C],
["bC",15,all(ref(13.05,15.1),H("EMA BANTA HAI","PURANE PRICE SE",BL,{lt:1,at2:"purane"})),[["swish_zoom",.05,.35],s1("purane")],C],
["bC",16,all(ref(15.85,17.2),H("KAL KYA HOGA?","NAHI BATATA",RR,{at2:"nahi"})),[["wrong","nahi",.4]],C],
["bC",18,all(ref(33.0,34.2),H("TOH","SAHI TAREEKA?",GN,{lt:1,at2:"sahi"})),[["magic_reveal","sahi",.35]],C],
["bC",19,all(ref(27.5,28.9),H("1. PRICE EMA KE","UPAR YA NEECHE?",BL,{lt:1,at:"price",at2:"upar"})),[["swish_zoom",.05,.35],s1("upar")],C],
["bC",21,all(ref(6.3,8.45),H("2. LINE CHADH RAHI","YA GIR RAHI?",BL,{lt:1,at:"line",at2:"gir"})),[s1("chadh"),s1("gir")],C],
["bC",23,all(ref(1.3,2.5),H("3. HAMESHA","STOP LOSS",RD,{lt:1,at2:"stop"})),[["vine_boom","stop",.35]],C],
["bC",24,all(ref(22.4,23.45),H("TRADING SEEKHNE WALE","DOST KO BHEJO",BL,{lt:1,at:.05,at2:"dost"})),[["swish_zoom","dost",.35]],C],
fol("bC",25)];
const HK={
M:[["hM",0,all(ref(0,1.2),H("","EMA KYA HAI?",BL,{lt:1,at2:-1})),[["deep_whoosh",0,.4],["vine_boom","ema",.3]]],["hM",1,all(ref(1.2,2.5),H("CHART DEKH KAR","TREND SAMAJH NAHI?",RD,{lt:1,at:.05,at2:"trend"})),[["wrong","nahi",.35]]],["hM",3,all(ref(6.3,8.45),H("YE EK LINE","EMA",BL,{lt:1,at:.05,at2:"line"})),[["riser",.05,.2],["click","line",.45]],C],["hM",4,all(ref(13.05,15.1),H("NAYI CANDLE KO LAGBHAG","DOUBLE WEIGHT",BL,{lt:1,at:.05,at2:"double"})),[["magic_reveal","double",.4]],{cut:1,shake:"double"}]],
A:[["hA",0,all(ref(9.3,11.0),H("MOVING AVERAGE TOH","LAGATE HO",OR,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],s1("lagate")]],["hA",1,all(ref(11.6,12.45),H("PAR EMA SE","FARAK NAHI PATA?",RD,{lt:1,at2:"farak"})),[["wrong","nahi",.35]]],["hA",2,all(ref(15.85,17.2),H("EK HI CHART MEIN","SAMJHO!",GL,{at2:"samjho"})),[["riser",.05,.2],["magic_reveal","samjho",.35]],C]],
B:[["hB",0,all(ref(17.35,19.0),H("EK HI PRICE, DO LINE","EK PEHLE MUDTI HAI",SK,{at:-1,at2:"mudti"})),[["deep_whoosh",0,.4],["magic_reveal","mudti",.35]]],["hB",2,all(ref(11.75,12.45),H("EK PEHLE MUDTI HAI","KYUN?",BL,{lt:1,at2:"kyun"})),[["vine_boom","kyun",.4]],C]],
C:[["hC",0,all(ref(6.3,8.45),H("EMA LAGATE HO?","3 GALTIYAN",RD,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["click","3",.45]]],["hC",2,all(ref(29.75,30.8),H("TEESRI WALI","DHYAN SE SUNNA",RD,{lt:1,at2:"dhyan"})),[["vine_boom","dhyan",.4]],C]]};
return [...HK[V],...(V=="M"||V=="A"?BM:V=="B"?BB:BC)];}
