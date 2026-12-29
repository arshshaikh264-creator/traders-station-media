// Cuba and cobalt reel: the reference's own photos (never its creator) whole and full width over a blurred copy, plus our own 3D objects, flags and charts
export const top=.45,acc="#FFD60A",foot="Khabar 28 Dec 2026 tak. Kisi party ka support nahi. Education only.",imgs=["av.png","c_cbdrone.png","c_cbmetal.png","c_cbphone.png","c_cbfive.png",...["duo","money","ai","rock","trump","chip","xi","fab"].map(k=>"p_"+k+".jpg")],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,card,fit,tick,obj}=K,RD="#FF3B3B",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#2BE86A",DG="#12833a",DR="#d42222",BL="#2557E8",C={cut:1};
const A2=(A,v)=>typeof v=="string"?A(v):Array.isArray(v)?A(...v):v,all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
// smoky studio backdrop, one per mood; two layers drift slowly
const MK=(a,b)=>{const c=document.createElement("canvas");c.width=1300;c.height=2150;const g=c.getContext("2d");g.fillStyle="#070b16";g.fillRect(0,0,1300,2150);let s=77;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const X=r()*1300,Y=250+r()*1500,R=180+r()*420,q=g.createRadialGradient(X,Y,0,X,Y,R),k=i%3?a:b;q.addColorStop(0,`rgba(${k},${.05+r()*.09})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(0,0,1300,2150);}
 const q=g.createRadialGradient(650,980,80,650,980,820);q.addColorStop(0,`rgba(${a},.42)`);q.addColorStop(1,`rgba(${a},0)`);g.fillStyle=q;g.fillRect(0,0,1300,2150);g.strokeStyle="rgba(255,255,255,.035)";g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(i*100,0);g.lineTo(i*100,2150);g.stroke();}for(let i=0;i<22;i++){g.beginPath();g.moveTo(0,i*100);g.lineTo(1300,i*100);g.stroke();}return c;};
const BGS={b:MK("40,90,220","20,170,200"),r:MK("210,40,50","120,30,140"),g:MK("20,160,90","20,110,190"),y:MK("210,150,30","170,60,40"),p:MK("120,60,220","40,90,220")};
const DU=[];{let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<34;i++)DU.push([r()*1080,r()*1920,1.5+r()*3.5,.3+r()*.9]);}
const bg=k=>(u,d)=>{const z=1.02+.05*u/d;x.drawImage(BGS[k],-110-10*u,-115-6*u,1300*z,2150*z);x.fillStyle="#fff";for(const[X,Y,r,v]of DU){x.globalAlpha=.12+.18*v*Math.abs(Math.sin(u*1.3+X));x.beginPath();x.arc(X+Math.sin(u+Y)*14,(Y-u*46*v+1920)%1920,r,0,7);x.fill();}x.globalAlpha=1;};
const H=(s,b,c,{at=0,at2=.1,max=940}={})=>(u,d,A)=>{const p=P(u,A2(A,at),.18),q=P(u,A2(A,at2),.2);if(s&&p>0)T(s,540,278,Math.min(66,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p,ls:-.03,sh:18});if(b&&q>0){const z=Math.min(200,fit(b,max));T(b,540,312+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:34});}};
const big=(s,y,c,at,{max=940,z=330}={})=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,max)),c,{sc:mix(1.5,1,eo(q)),a:cl(q*3),sh:34});};
const line=(s,y,c,at,z=64)=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,940,"IN",900)),c,{f:"IN",w:900,a:q,ls:-.03,sh:18});};
const O=(k,Y,w,at=0,X=540)=>(u,d,A)=>obj("c_"+k,X,Y,w,u,P(u,A2(A,at),.35));
const chips=(L,y0,dy=200)=>(u,d,A)=>L.forEach((r,i)=>card(540,y0+i*dy,920,164,P(u,A2(A,r[1]),.24),{r:36,fill:r[2]||"#fff"},()=>{tick(-370,0,46,!!r[3]);T(r[0],-290,24,Math.min(66,fit(r[0],690,"IN",900)),r[2]?WH:INK,{f:"IN",w:900,al:"left",ls:-.03});}));
const fol=(p,n)=>[p,n,(u,d)=>{bg("b")(u,d);card(540,860,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const count=(a,b,y,c,at,{dur=.9,z=280,f=v=>v}={})=>(u,d,A)=>{const w=A2(A,at),q=P(u,w-.12,.15);if(q>0){const s=f(mix(a,b,eo(P(u,w,dur)))),m=fit(f(b),940);T(s,540,y,Math.min(z,m),c,{a:q,sh:40});}};
// reference photo: a blurred, darker copy fills the screen, the whole photo sits across the full width with soft edges
const PB={},PF={};const prep=k=>{if(PB[k])return;const i=I["p_"+k],b=document.createElement("canvas");b.width=1180;b.height=2020;const g=b.getContext("2d");g.filter="blur(46px) brightness(.6) saturate(1.2)";const s=Math.max(1180/i.width,2020/i.height)*1.15;g.drawImage(i,590-i.width*s/2,1010-i.height*s/2,i.width*s,i.height*s);PB[k]=b;
 const f=document.createElement("canvas");f.width=1296;f.height=Math.round(1296*i.height/i.width);const h=f.getContext("2d");h.drawImage(i,0,0,f.width,f.height);h.globalCompositeOperation="destination-in";const q=h.createLinearGradient(0,0,0,f.height),e=.15;q.addColorStop(0,"rgba(0,0,0,0)");q.addColorStop(e,"#000");q.addColorStop(1-e,"#000");q.addColorStop(1,"rgba(0,0,0,0)");h.fillStyle=q;h.fillRect(0,0,f.width,f.height);PF[k]=f;};
const pic=(k,{y=930,w=1080}={})=>(u,d)=>{prep(k);x.drawImage(PB[k],-50-8*u,-50);const z=1.0+.035*u/d+.12*(1-eo(P(u,0,.35))),W=w*z,h=W*PF[k].height/PF[k].width;x.drawImage(PF[k],540-W/2,y-h/2,W,h);};
// waving flags drawn by us
const flag=(kind,Y=940)=>{const c=document.createElement("canvas");c.width=900;c.height=560;const g=c.getContext("2d");if(kind=="cu"){for(let i=0;i<5;i++){g.fillStyle=i%2?"#fff":"#0b3a9c";g.fillRect(0,i*112,900,112);}g.fillStyle="#d3122a";g.beginPath();g.moveTo(0,0);g.lineTo(485,280);g.lineTo(0,560);g.fill();g.fillStyle="#fff";g.beginPath();for(let i=0;i<10;i++){const r=i%2?34:88,a=-Math.PI/2+i*Math.PI/5;g.lineTo(162+r*Math.cos(a),285+r*Math.sin(a));}g.fill();}else{["#FF9933","#fff","#138808"].forEach((k,i)=>{g.fillStyle=k;g.fillRect(0,i*187,900,188);});g.strokeStyle="#000080";g.lineWidth=7;g.beginPath();g.arc(450,280,78,0,7);g.stroke();g.lineWidth=3;for(let i=0;i<24;i++){g.beginPath();g.moveTo(450,280);g.lineTo(450+78*Math.cos(i*Math.PI/12),280+78*Math.sin(i*Math.PI/12));g.stroke();}}
 return (u,d)=>{const e=bk(P(u,0,.3));x.save();x.translate(540,Y);x.scale(e,e);for(let i=0;i<900;i+=6){const a=i/900,dy=Math.sin(a*7-u*5)*26*(.25+a),s=Math.cos(a*7-u*5);x.drawImage(c,i,0,6,560,i-450,-280+dy,6.6,560);x.fillStyle=s>0?`rgba(255,255,255,${s*.13})`:`rgba(0,0,0,${-s*.28})`;x.fillRect(i-450,-280+dy,6.6,560);}x.fillStyle="#cfd6e4";x.beginPath();x.roundRect(-474,-330,22,820,11);x.fill();x.restore();};};
const CU=flag("cu"),IN=flag("in");
// reserves: 5 lakh ton against 70 thousand ton, bars to scale
const cmp=(a,b,seven)=>(u,d,A)=>{const p=eo(P(u,A2(A,a),.6)),q=eo(P(u,A2(A,b),.5)),F=1262,h=590;x.fillStyle="#ffffff55";x.fillRect(110,F,860,5);for(const[X,v,c,n,t,k]of[[310,1,"#2B8CFF","CUBA","5 LAKH TON",p],[770,.14,"#FF5A66","AMERICA","70 HAZAAR TON",q]]){if(k<=0)continue;const H1=h*v*k;x.save();x.shadowColor=c;x.shadowBlur=36;const g=x.createLinearGradient(0,F-H1,0,F);g.addColorStop(0,c);g.addColorStop(1,c+"99");x.fillStyle=g;x.beginPath();x.roundRect(X-120,F-H1,240,H1,[22,22,0,0]);x.fill();x.restore();T(t,X,F-H1-28,Math.min(66,fit(t,430,"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+62,52,WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}if(seven){const s=P(u,A2(A,seven),.25);if(s>0)T("7X",770,930,250,YL,{sc:mix(1.6,1,eo(s)),a:cl(s*3),sh:40});}};
// 100 cubes of world cobalt, 4 light up
const dots=at=>(u,d,A)=>{const w=A2(A,at);for(let i=0;i<100;i++){const X=165+(i%10)*83,Y=600+Math.floor(i/10)*76,q=bk(P(u,.02+i*.004,.2)),on=i<4&&u>w+i*.07;if(q<=0)continue;x.save();x.translate(X,Y);x.scale(q*(on?1.12:1),q*(on?1.12:1));if(on){x.shadowColor=YL;x.shadowBlur=30;}x.fillStyle=on?YL:"rgba(170,190,235,.32)";x.beginPath();x.roundRect(-33,-30,66,60,13);x.fill();x.restore();}};
const ring=(pc,name,sub,c,at=.1)=>(u,d,A)=>{const p=eo(P(u,A2(A,at),.8));x.save();x.lineCap="round";x.lineWidth=74;x.strokeStyle="rgba(255,255,255,.14)";x.beginPath();x.arc(540,970,280,0,7);x.stroke();x.strokeStyle=c;x.shadowColor=c;x.shadowBlur=40;x.beginPath();x.arc(540,970,280,-Math.PI/2,-Math.PI/2+6.283*pc/100*p+.001);x.stroke();x.restore();T(Math.round(pc*p)+"%+",540,1005,146,WH,{sh:30});T(name,540,900-30,62,c,{f:"IN",w:900,sh:14});T(sub,540,1080,46,WH,{f:"IN",w:800,sh:14});};
const mine=at=>(u,d,A)=>{card(540,960,900,560,P(u,.02,.25),{r:44},()=>{x.fillStyle="#3b4256";x.beginPath();x.roundRect(-450,-280,900,130,[44,44,0,0]);x.fill();T("MOA KHADAAN, CUBA",0,-192,62,WH,{f:"IN",w:900,ls:-.03});T("nickel aur cobalt",0,-70,56,INK,{f:"IN",w:900,ls:-.03});T("June 2026 ke ant se kaam ruka",0,10,44,"#5b6478",{f:"IN",w:800,ls:-.03});});const q=P(u,A2(A,at),.22);if(q>0)card(540,1112,600,180,q,{r:30,fill:DR,rot:-.06},()=>T("BAND",0,46,130,WH));};
// verdict stamp for the claim check
const VE=(k,s,c)=>all(bg(k),(u,d)=>{const q=P(u,.02,.22);x.save();x.translate(540,960);const e=mix(1.8,1,eo(q));x.scale(e,e);x.rotate(-.07);x.globalAlpha=cl(q*3);const z=Math.min(230,fit(s,800));x.strokeStyle=c;x.lineWidth=18;x.shadowColor=c;x.shadowBlur=40;x.beginPath();x.roundRect(-460,-190,920,380,50);x.stroke();T(s,0,z*.36,z,c,{sh:20});x.restore();});
const pg=n=>u=>{for(let i=0;i<5;i++){const X=220+i*160,on=i+1==n;x.fillStyle=on?YL:i+1<n?GN:"rgba(255,255,255,.28)";x.beginPath();x.roundRect(X-66,548,132,16,8);x.fill();}};
const box=(t,s,c)=>(u,d,A)=>card(540,960,900,440,P(u,.02,.25),{r:46},()=>{T(t[0],0,-50,Math.min(120,fit(t[0],800,"IN",900)),INK,{f:"IN",w:900,ls:-.04});t[1]&&T(t[1],0,70,Math.min(96,fit(t[1],800,"IN",900)),c||BL,{f:"IN",w:900,ls:-.04});s&&T(s,0,160,42,"#5b6478",{f:"IN",w:800,ls:-.02});});
const N=-1,SW=["swish_zoom",.05,.35];

const HM=(p)=>[
["hM",0,all(pic("trump",{y:1010}),H("ABHI 2027","SHURU BHI NAHI",YL,{at:N,at2:"shuru"})),[["deep_whoosh",0,.3],["click","shuru",.4]]],
["hM",1,all(bg("r"),H("CUBA PAR","HAMLA!",RD,{at:"cuba",at2:"hamla"}),O("cbdrone",1000,900,0)),[["vine_boom","hamla",.4]],{shake:"hamla"}],
["hM",3,all(pic("rock"),H("WAJAH","EK METAL HAI?",YL,{at:0,at2:"ek"})),[["riser",.05,.22],["click","metal",.45]]],
["hM",4,all(bg("b"),H("CUBA MEIN COBALT","7 GUNA ZYADA",YL,{at:N,at2:"7"}),cmp(.05,"america","7")),[["cash_register","7",.5]]]];
const BM=[
["bM",0,all(pic("trump",{y:1010}),H("PEHLE","SARKARI WAJAH",YL,{at:N,at2:"sarkari"})),[SW]],
["bM",1,all(bg("b"),H("AMERICA KA KEHNA","DRONE, MISSILE",RD,{at:N,at2:"drone"}),O("cbdrone",1000,900,.02)),[["deep_whoosh",.05,.3],["click","drone",.45]]],
["bM",3,all(bg("b"),H("CUBA KA JAWAAB","YE GALAT HAI",YL,{at:N,at2:"galat"}),CU),[SW,["wrong","galat",.4]]],
["bM",4,all(pic("ai"),H("INTERNET PAR","EK AUR THEORY",YL,{at:N,at2:"ek"})),[["riser",.05,.22],["swish_zoom","theory",.3]]],
["bM",6,all(pic("rock"),H("NAAM HAI","COBALT",YL,{at:N,at2:0})),[["vine_boom",.02,.4]],{shake:0}],
["bM",7,all(bg("g"),H("SABSE ZYADA","BATTERY MEIN",GN,{at:"sabse",at2:"battery"}),O("cbphone",1000,900,.05)),[SW,["click","battery",.45]]],
["bM",9,all(pic("chip"),H("COBALT LAGTA HAI","AI CHIPS MEIN BHI",YL,{at:N,at2:"ai"})),[SW,["click","chips",.45]]],
["bM",10,all(pic("fab"),H("CHIP MEIN PAR","BAHUT THODA",YL,{at:N,at2:"bahut"})),[["click","thoda",.45]]],
["bM",11,all(bg("b"),H("COBALT KA BHANDAR","NUMBER DEKHO",YL,{at:N,at2:"number"}),cmp("cuba","america")),[["cash_register","5",.45],["click","70",.5]]],
["bM",16,all(bg("p"),O("cbmetal",1000,900,.02),H("COBALT REFINE","SABSE AAGE KAUN?",YL,{at:N,at2:"sabse"})),[["riser",.05,.22]]],
["bM",18,all(pic("xi"),H("CHINA","80% SE ZYADA",RD,{at:N,at2:"80%"})),[["vine_boom",.05,.35],["cash_register","80%",.45]]],
["bM",20,all(pic("money"),H("ISILIYE LOG BOLTE HAIN","FOLLOW THE MONEY",GN,{at:N,at2:"follow"})),[SW,["cash_register","money",.5]]],
["bM",22,all(bg("r"),big("RUKO!",1010,RD,"ruko",{z:330})),[["vine_boom","ruko",.45]],{shake:"ruko"}],
["bM",23,all(bg("p"),H("DUNIYA MEIN","CUBA SIRF 4%",YL,{at:N,at2:"sirf"}),dots("4%")),[SW,["click","4%",.5]]],
["bM",25,all(bg("r"),H("WAHAN KI MOA KHADAAN","JUNE SE BAND",RD,{at:N,at2:"june"}),mine("band")),[SW,["wrong","band",.45]],{shake:"band"}],
["bM",27,all(pic("duo"),H("WAJAH COBALT?","SABOOT NAHI",RD,{at:"wajah",at2:"saboot"})),[["riser",.05,.2],["wrong","saboot",.45]],{shake:"saboot"}],
["bM",29,all(bg("p"),H("TOH","SACH KYA HAI?",YL,{at:N,at2:"sach"}),O("cbmetal",1000,900,.02)),[["magic_reveal","sach",.35]]],
["bM",30,all(bg("b"),H("AB TAK KA","SACH",GN,{at:N,at2:N}),chips([["Cobalt ke number: sahi","number",0,1],["Asli wajah cobalt: daava","asli",0,0]],860,240)),[["right","sahi",.4],["wrong","daava",.4]]],
["bM",33,all(pic("ai"),H("AAPKO KYA","LAGTA HAI?",YL,{at:N,at2:"lagta"})),[SW]],
fol("bM",34)];
const HA=[
["hA",0,all(bg("b"),H("KHABAR","CUBA PAR HAMLA",RD,{at:N,at2:"cuba"}),CU),[["deep_whoosh",0,.35],["vine_boom","hamla",.35]]],
["hA",1,all(bg("r"),H("BAAT THI","DRONE KI",RD,{at:N,at2:"drone"}),O("cbdrone",1000,900,.02)),[SW,["click","drone",.45]]],
["hA",2,all(pic("rock"),H("EK METAL KA NAAM","KYUN AAYA?",YL,{at:"ek",at2:"kyun"})),[["riser",.05,.22],["vine_boom","kyun",.35]]]];
const HB=[
["hB",0,all(pic("rock"),H("CUBA KI KHABAR","KA METAL",YL,{at:N,at2:"metal"})),[["deep_whoosh",0,.35],["click","metal",.45]]],
["hB",1,all(bg("g"),H("AAPKE","PHONE MEIN BHI",GN,{at:"aapke",at2:"phone"}),O("cbphone",1000,900,.02)),[["vine_boom","phone",.4]],{shake:"phone"}],
["hB",2,all(bg("b"),H("INDIA PAR","ASAR HOGA?",YL,{at:N,at2:"asar"}),IN),[["riser",.05,.22],["swish_zoom","asar",.35]]]];
const BB=[
["bB",0,all(pic("rock"),H("NAAM HAI","COBALT",YL,{at:N,at2:"cobalt"})),[SW,["click","cobalt",.5]]],
["bB",1,all(bg("g"),H("LAGTA HAI","BATTERY MEIN",GN,{at:N,at2:"battery"}),O("cbphone",1000,900,.02)),[["swish_zoom","battery",.35]]],
["bB",2,all(bg("b"),H("KAHAN KAHAN?","ROZ KI CHEEZEIN",YL,{at:N,at2:N}),chips([["Phone","phone",0,1],["Laptop","laptop",0,1],["Kai electric gaadiyan","kai",0,1]],760)),[["click","phone",.5],["click","laptop",.5],["click","kai",.5]]],
["bB",4,all(bg("p"),H("YE NIKALTA","KAHAN HAI?",YL,{at:N,at2:"kahan"}),O("cbmetal",1000,900,.02)),[["riser",.05,.22]]],
["bB",5,all(bg("g"),H("SABSE ZYADA","CONGO MEIN",GN,{at:N,at2:"congo"}),ring(70,"CONGO","khudaai mein hissa",GN,"congo")),[["vine_boom","congo",.35],["cash_register","70%",.45]]],
["bB",7,all(pic("ai"),H("AUR REFINE","KAHAN HOTA HAI?",YL,{at:N,at2:"kahan"})),[["riser",.05,.22]]],
["bB",8,all(bg("r"),H("REFINE KARNE MEIN","CHINA",RD,{at:N,at2:0}),ring(80,"CHINA","refining mein hissa",RD,.1)),[["vine_boom",.05,.35],["cash_register","80%",.45]]],
["bB",10,all(bg("b"),H("AUR INDIA?","POORA BAHAR SE",YL,{at:N,at2:"poora"}),IN),[SW,["vine_boom","bahar",.35]]],
["bB",13,all(bg("g"),H("2025 MEIN","NAYA MISSION",GN,{at:N,at2:"sarkar"}),box(["National Critical","Mineral Mission"],"sarkar ki manzoori: January 2025",DG)),[SW,["magic_reveal","mission",.35]]],
["bB",15,all(bg("g"),H("COBALT POWDER PAR","DUTY HATAYI",GN,{at:N,at2:"duty"}),box(["Customs duty"],"Budget 2025-26 mein poori chhoot"),(u,d,A)=>K.cross(540,925,760,P(u,A("hatayi"),.3))),[SW,["right","hatayi",.45]]],
["bB",17,all(bg("p"),H("TOH KYA PHONE","MEHNGA HOGA?",YL,{at:N,at2:"mehnga"}),O("cbphone",1000,900,.02)),[["riser",.05,.22]]],
["bB",18,VE("b","SABOOT NAHI",YL),[["wrong",.05,.4]],{shake:0}],
["bB",19,all(bg("p"),H("DUNIYA KE COBALT MEIN","CUBA SIRF 4%",YL,{at:N,at2:"cuba"}),dots("4%")),[SW,["click","4%",.5]]],
["bB",21,all(bg("r"),H("AUR MOA KHADAAN","JUNE SE HI BAND",RD,{at:N,at2:"june"}),mine("band")),[SW,["wrong","band",.45]],{shake:"band"}],
["bB",23,all(bg("b"),H("NAZAR KIS PAR?","IN DONO PAR",YL,{at:N,at2:"congo"}),chips([["Congo: khudaai 70%+","congo",0,1],["China: refining 80%+","china",0,1]],860,240)),[["click","congo",.5],["click","china",.5]]],
["bB",25,all(pic("ai"),H("SUPPLY WAHAN RUKI","TOH ASAR BADA",RD,{at:N,at2:"toh"})),[["deep_whoosh",.05,.35],["vine_boom","bada",.35]]],
["bB",27,all(bg("r"),H("KHABAR SUNKAR","SHARE MAT KHARIDO",RD,{at:N,at2:"share"}),box(["ABHI KHARIDO!"],"sirf khabar dekh kar"),(u,d,A)=>K.cross(540,925,800,P(u,A("mat"),.3))),[SW,["wrong","mat",.45]],{shake:"mat"}],
["bB",30,all(bg("b"),H("PEHLE","NUMBER DEKHO",GN,{at:N,at2:"number"}),cmp(N,N)),[["cash_register","number",.4]]],
["bB",31,all(bg("p"),H("AGLA VIDEO","KIS METAL PAR?",YL,{at:N,at2:"kis"}),O("cbmetal",1000,900,.02)),[SW]],
fol("bB",32)];
const HC=[
["hC",0,all(pic("rock"),H("CUBA AUR","COBALT",YL,{at:N,at2:"cobalt"})),[["deep_whoosh",0,.35],["click","cobalt",.45]]],
["hC",1,all(bg("g"),H("5 BAATEIN","VIRAL HAIN",YL,{at:N,at2:"viral"}),O("cbfive",1000,900,0)),[["cash_register","5",.4]]],
["hC",2,all(pic("duo"),H("EK KA TOH","SABOOT HI NAHI",RD,{at:N,at2:"saboot"})),[["vine_boom","saboot",.4]],{shake:"saboot"}]];
const q1=(n,p,f,s,b,w,sx=[])=>["bC",p,all(f,pg(n),H(s,b,YL,{at:N,at2:w})),[SW,["click",w,.4],...sx]];
const BC=[
q1(1,0,pic("rock"),"BAAT 1: CUBA MEIN","7 GUNA COBALT","7"),
["bC",2,all(bg("g"),pg(1),H("BAAT 1","SAHI!",GN,{at:N,at2:0}),cmp("5","70")),[["right",.05,.45],["cash_register","5",.4],["click","70",.5]]],
q1(2,4,pic("xi"),"BAAT 2: REFINE MEIN","CHINA SABSE AAGE","china"),
["bC",6,all(VE("g","SAHI!",GN),pg(2)),[["right",.05,.5]],{shake:0}],
q1(3,7,pic("chip"),"BAAT 3: AI CHIPS","COBALT BINA ADHOORI","cobalt"),
["bC",9,all(VE("y","AADHA SACH",YL),pg(3)),[["vine_boom",.05,.35]],{shake:0}],
["bC",10,all(pic("fab"),pg(3),H("CHIP MEIN","BAHUT THODA",YL,{at:N,at2:"bahut"})),[SW,["click","thoda",.45]]],
["bC",11,all(bg("g"),pg(3),H("SABSE ZYADA","BATTERY MEIN",GN,{at:N,at2:"battery"}),O("cbphone",1010,860,.02)),[["cash_register","battery",.45]]],
q1(4,12,pic("ai"),"BAAT 4: CUBA KA COBALT","KHEL BADAL DEGA","khel"),
["bC",14,all(VE("r","MUSHKIL",RD),pg(4)),[["wrong",.05,.4]],{shake:0}],
["bC",15,all(bg("p"),H("DUNIYA MEIN HISSA","SIRF 4%",YL,{at:N,at2:"sirf"}),dots("4%")),[SW,["click","4%",.5]]],
["bC",16,all(bg("r"),H("MOA KHADAAN","JUNE SE BAND",RD,{at:N,at2:"june"}),mine("band")),[["wrong","band",.45]],{shake:"band"}],
q1(5,17,pic("duo"),"BAAT 5: ASLI WAJAH","COBALT HAI?","cobalt"),
["bC",19,all(VE("r","SABOOT NAHI",RD),pg(5)),[["vine_boom",.05,.45]],{shake:0}],
["bC",20,all(bg("b"),H("AMERICA NE KAHA","DRONE, MISSILE",YL,{at:N,at2:"drone"}),O("cbdrone",1000,900,.02)),[SW,["click","drone",.45]]],
["bC",22,all(bg("b"),H("CUBA NE KAHA","HAMLA GALAT",YL,{at:N,at2:"galat"}),CU),[SW,["click","galat",.45]]],
["bC",24,all(bg("p"),H("AGLI BAAR POOCHHO","3 SAWAAL",YL,{at:N,at2:"3"}),chips([["Number kahan se aaya?","number",0,1],["Kisne kaha?","kisne",0,1],["Saboot kya hai?","saboot",0,1]],760)),[["click","number",.5],["click","kisne",.5],["click","saboot",.5]]],
["bC",29,all(bg("g"),H("US DOST KO BHEJO","HAR FORWARD WALE",GN,{at:N,at2:"jo"}),O("cbfive",1000,900,.02)),[SW,["magic_reveal","jo",.3]]],
fol("bC",31)];
return{M:[...HM(),...BM],A:[...HA,...BM],B:[...HB,...BB],C:[...HC,...BC]}[V];}
