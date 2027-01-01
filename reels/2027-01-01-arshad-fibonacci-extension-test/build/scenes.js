// billionaires' bunkers, claim and proof: the reference's own pictures (never its creator) whole, plus our own cards
export const top=.45,acc="#FFD60A",foot="Ye sirf padhai ke liye hai. Level par entry ki salah nahi. Education only.",imgs=["av.png",...["f1", "f2", "n1", "n2", "n3"].map(k=>"p_"+k+".jpg")],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,card,fit,tick,obj}=K,RD="#FF3B3B",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#2BE86A",DG="#12833a",DR="#d42222",BL="#2557E8",C={cut:1};
const FX=f=>(f.fix=1,f),ZN=.87;// fix: draws where it is told; everything else in a scene is fitted between title and caption
const A2=(A,v)=>typeof v=="string"?A(v):Array.isArray(v)?(typeof v[0]=="number"?v[0]:A(...v)):v,all=(...f)=>(u,d,A)=>f.forEach(g=>{if(g.fix)return g(u,d,A);x.save();x.translate(540,562-500*ZN);x.scale(ZN,ZN);x.translate(-540,0);g(u,d,A);x.restore();});
// smoky studio backdrop, one per mood; two layers drift slowly
const MK=(a,b)=>{const c=document.createElement("canvas");c.width=1300;c.height=2150;const g=c.getContext("2d");g.fillStyle="#070b16";g.fillRect(0,0,1300,2150);let s=77;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const X=r()*1300,Y=250+r()*1500,R=180+r()*420,q=g.createRadialGradient(X,Y,0,X,Y,R),k=i%3?a:b;q.addColorStop(0,`rgba(${k},${.05+r()*.09})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(0,0,1300,2150);}
 const q=g.createRadialGradient(650,980,80,650,980,820);q.addColorStop(0,`rgba(${a},.42)`);q.addColorStop(1,`rgba(${a},0)`);g.fillStyle=q;g.fillRect(0,0,1300,2150);g.strokeStyle="rgba(255,255,255,.035)";g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(i*100,0);g.lineTo(i*100,2150);g.stroke();}for(let i=0;i<22;i++){g.beginPath();g.moveTo(0,i*100);g.lineTo(1300,i*100);g.stroke();}return c;};
const BGS={b:MK("40,90,220","20,170,200"),r:MK("210,40,50","120,30,140"),g:MK("20,160,90","20,110,190"),y:MK("210,150,30","170,60,40"),p:MK("120,60,220","40,90,220")};
const DU=[];{let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<34;i++)DU.push([r()*1080,r()*1920,1.5+r()*3.5,.3+r()*.9]);}
const bg=k=>FX((u,d)=>{const z=1.02+.05*u/d;x.drawImage(BGS[k],-110-10*u,-115-6*u,1300*z,2150*z);x.fillStyle="#fff";for(const[X,Y,r,v]of DU){x.globalAlpha=.12+.18*v*Math.abs(Math.sin(u*1.3+X));x.beginPath();x.arc(X+Math.sin(u+Y)*14,(Y-u*46*v+1920)%1920,r,0,7);x.fill();}x.globalAlpha=1;});
const H=(s,b,c,{at=0,at2=.1,max=940,hit=null}={})=>FX((u,d,A)=>{const p=P(u,A2(A,at),.18),q=P(u,A2(A,at2),.2);if(s&&p>0)T(s,540,345,Math.min(66,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p,ls:-.03,sh:18});if(b&&q>0){const z=Math.min(160,fit(b,max));T(b,540,372+z*.78,z,c,{sc:mix(1.45,1,eo(q))*(1+(hit?.05*Math.sin(Math.PI*P(u,A2(A,hit),.3)):0)),a:cl(q*3),sh:34});}});
const big=(s,y,c,at,{max=940,z=330}={})=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,max)),c,{sc:mix(1.5,1,eo(q)),a:cl(q*3),sh:34});};
const line=(s,y,c,at,z=64)=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,940,"IN",900)),c,{f:"IN",w:900,a:q,ls:-.03,sh:18});};
const O=(k,Y,w,at=0,X=540)=>(u,d,A)=>obj("c_"+k,X,Y,w,u,P(u,A2(A,at),.35));
const chips=(L,y0,dy=200)=>(u,d,A)=>L.forEach((r,i)=>card(540,y0+i*dy,920,164,P(u,A2(A,r[1]),.24),{r:36,fill:r[2]||"#fff"},()=>{tick(-370,0,46,!!r[3]);T(r[0],-290,24,Math.min(66,fit(r[0],690,"IN",900)),r[2]?WH:INK,{f:"IN",w:900,al:"left",ls:-.03});}));
const fol=(p,n)=>[p,n,(u,d)=>{bg("b")(u,d);card(540,820,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const count=(a,b,y,c,at,{dur=.9,z=280,f=v=>Math.round(v)}={})=>(u,d,A)=>{const w=A2(A,at),q=P(u,w-.12,.15);if(q>0){const s=f(mix(a,b,eo(P(u,w,dur)))),m=fit(f(b),940);T(s,540,y,Math.min(z,m),c,{a:q,sh:40});}};
// verdict stamp for the claim check
const VE=(k,s,c)=>all(bg(k),(u,d)=>{const q=P(u,.02,.22);x.save();x.translate(540,960);const e=mix(1.8,1,eo(q));x.scale(e,e);x.rotate(-.07);x.globalAlpha=cl(q*3);const z=Math.min(230,fit(s,800));x.strokeStyle=c;x.lineWidth=18;x.shadowColor=c;x.shadowBlur=40;x.beginPath();x.roundRect(-460,-190,920,380,50);x.stroke();T(s,0,z*.36,z,c,{sh:20});x.restore();});
const box=(t,s,c,now)=>(u,d,A)=>card(540,960,900,440,P(u,now?-1:.02,.25),{r:46},()=>{T(t[0],0,-50,Math.min(120,fit(t[0],800,"IN",900)),INK,{f:"IN",w:900,ls:-.04});t[1]&&T(t[1],0,70,Math.min(96,fit(t[1],800,"IN",900)),c||BL,{f:"IN",w:900,ls:-.04});s&&T(s,0,160,42,"#5b6478",{f:"IN",w:800,ls:-.02});});
const N=-1,SW=["swish_zoom",.05,.35];

const PB={},PF={};const prep=k=>{if(PB[k])return;const i=I["p_"+k],b=document.createElement("canvas");b.width=1180;b.height=2020;const g=b.getContext("2d");g.filter="blur(46px) brightness(.6) saturate(1.2)";const s=Math.max(1180/i.width,2020/i.height)*1.15;g.drawImage(i,590-i.width*s/2,1010-i.height*s/2,i.width*s,i.height*s);PB[k]=b;
 const f=document.createElement("canvas");f.width=1296;f.height=Math.round(1296*i.height/i.width);const h=f.getContext("2d");h.drawImage(i,0,0,f.width,f.height);h.globalCompositeOperation="destination-in";const q=h.createLinearGradient(0,0,0,f.height),e=.15;q.addColorStop(0,"rgba(0,0,0,0)");q.addColorStop(e,"#000");q.addColorStop(1-e,"#000");q.addColorStop(1,"rgba(0,0,0,0)");h.fillStyle=q;h.fillRect(0,0,f.width,f.height);PF[k]=f;};
const pic=(k,{y=905,w=1080}={})=>FX((u,d)=>{prep(k);x.drawImage(PB[k],-50-8*u,-50);const z=1.0+.035*u/d+.12*(1-eo(P(u,0,.35))),W=w*z,h=W*PF[k].height/PF[k].width;x.drawImage(PF[k],540-W/2,y-h/2,W,h);});
// a board or a headline from the reference, whole, as a white-edged card
const brd=(k,w,{y=905,mark}={})=>FX((u,d,A)=>{prep(k);x.drawImage(PB[k],-50-8*u,-50);x.fillStyle="rgba(4,8,18,.45)";x.fillRect(0,0,1080,1920);const i=I["p_"+k],h=w*i.height/i.width,z=(1+.02*u/d)*mix(.9,1,bk(P(u,0,.3)));x.save();x.translate(540,y);x.scale(z,z);x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=50;x.shadowOffsetY=16;x.fillStyle="#fff";x.beginPath();x.roundRect(-w/2-10,-h/2-10,w+20,h+20,34);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;x.save();x.beginPath();x.roundRect(-w/2,-h/2,w,h,26);x.clip();x.drawImage(i,-w/2,-h/2,w,h);x.restore();if(mark){const p=eo(P(u,A2(A,mark[4]),.5));if(p>0){x.strokeStyle=RD;x.lineWidth=12;x.lineCap="round";x.shadowColor="rgba(255,40,40,.7)";x.shadowBlur=24;x.beginPath();x.ellipse((mark[0]-.5)*w,(mark[1]-.5)*h,mark[2]*w,mark[3]*h,-.1,-1.6,-1.6+6.6*p);x.stroke();}}x.restore();});
const shade=FX(()=>{const g=x.createLinearGradient(0,0,0,640);g.addColorStop(0,"rgba(3,6,14,.8)");g.addColorStop(.75,"rgba(3,6,14,.55)");g.addColorStop(1,"rgba(3,6,14,0)");x.fillStyle=g;x.fillRect(0,0,1080,640);});
// bars to scale: [x, share of the tallest, colour, name, value, when]
const bars=L=>(u,d,A)=>{const F=1240,h=560;x.fillStyle="#ffffff55";x.fillRect(110,F,860,5);for(const[X,v,c,n,t,at]of L){const k=eo(P(u,A2(A,at),.55));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.save();x.shadowColor=c;x.shadowBlur=36;const g=x.createLinearGradient(0,F-H1,0,F);g.addColorStop(0,c);g.addColorStop(1,c+"99");x.fillStyle=g;x.beginPath();x.roundRect(X-125,F-H1,250,H1,[Math.min(22,H1),Math.min(22,H1),0,0]);x.fill();x.restore();T(t,X,F-H1-30,Math.min(72,fit(t,430,"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(46,fit(n,430,"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}};
const ring=(pc,name,sub,c,at=.1)=>(u,d,A)=>{const p=eo(P(u,A2(A,at),.8));x.save();x.lineCap="round";x.lineWidth=74;x.strokeStyle="rgba(255,255,255,.14)";x.beginPath();x.arc(540,970,280,0,7);x.stroke();x.strokeStyle=c;x.shadowColor=c;x.shadowBlur=40;x.beginPath();x.arc(540,970,280,-Math.PI/2,-Math.PI/2+6.283*pc/100*p+.001);x.stroke();x.restore();T(Math.round(pc*p)+"%",540,1005,146,WH,{sh:30});T(name,540,900-30,62,c,{f:"IN",w:900,sh:14});T(sub,540,1080,46,WH,{f:"IN",w:800,sh:14});};
const pg=n=>FX(u=>{for(let i=0;i<3;i++){const X=360+i*180,on=i+1==n;x.fillStyle=on?YL:i+1<n?GN:"rgba(255,255,255,.28)";x.beginPath();x.roundRect(X-76,528,152,16,8);x.fill();}});

// six months of expenses, one card after the other
const six=(at)=>(u,d,A)=>{for(let i=0;i<6;i++){const q=P(u,A2(A,at)+i*.16,.22),X=250+(i%3)*290,Y=760+(i>2?290:0);card(X,Y,250,250,q,{r:32,fill:"#fff"},()=>{T("MAHINA",0,-68,40,"#5b6478",{f:"IN",w:900});T(String(i+1),0,40,120,BL,{f:"IN",w:900});tick(80,82,30,true);});}};

// a calendar page, a salary slip, a doc with a marked line
const calp=(big1,small,c,at,y=930)=>(u,d,A)=>card(540,y,560,520,P(u,A2(A,at),.28),{r:44},()=>{x.fillStyle=c;x.beginPath();x.roundRect(-280,-260,560,130,[44,44,0,0]);x.fill();for(const a of[-150,150]){x.fillStyle="#c9cedb";x.beginPath();x.roundRect(a-14,-300,28,90,14);x.fill();}T(small,0,-172,64,WH,{f:"IN",w:900,ls:-.02});T(big1,0,150,Math.min(300,fit(big1,480,"IN",900)),INK,{f:"IN",w:900,ls:-.05});});
const slip=(L,y0=760,dy=190)=>(u,d,A)=>L.forEach((r,i)=>card(540,y0+i*dy,920,158,P(u,A2(A,r[2]),.24),{r:32,fill:r[4]||"#fff"},()=>{const w=r[4]?WH:INK;T(r[0],-410,22,Math.min(58,fit(r[0],400,"IN",900)),r[4]?WH:"#5b6478",{f:"IN",w:800,al:"left",ls:-.03});T(r[1],410,28,Math.min(80,fit(r[1],430,"IN",900)),r[4]?WH:r[3]||w,{f:"IN",w:900,al:"right",ls:-.04});}));
const paper=(ti,rows,at)=>(u,d,A)=>card(540,960,860,640,P(u,.02,.26),{r:36},()=>{x.fillStyle=BL;x.beginPath();x.roundRect(-430,-320,860,120,[36,36,0,0]);x.fill();T(ti,0,-236,Math.min(62,fit(ti,780,"IN",900)),WH,{f:"IN",w:900,ls:-.03});rows.forEach((r,i)=>{const y=-130+i*110,on=r[1]&&eo(P(u,A2(A,r[1]),.4));if(on){x.fillStyle="#FFE14A";x.beginPath();x.roundRect(-400,y-34,800*on,90,16);x.fill();}if(r[0])T(r[0],-370,y+30,Math.min(52,fit(r[0],740,"IN",900)),INK,{f:"IN",w:900,al:"left",ls:-.03});else{x.fillStyle="#d4d9e4";x.beginPath();x.roundRect(-370,y-2,i%2?520:700,22,11);x.fill();}});});
const cr=v=>"₹"+Math.round(v).toLocaleString("en-IN")+" CR";
const PR=(a,b)=>bars([[310,1735/4552,"#8FA3BF","FY25","₹1,735 CR",a],[770,1,GN,"FY26","₹4,552 CR",b]]);

// a picture for the first part of the line, another from a word on
const sw=(w,f,g)=>FX((u,d,A)=>{const a=A2(A,w);u<a?f(u,d,A):g(u-a,d-a,A);});
const stamp=(s,c,at,y=1190)=>FX((u,d,A)=>{const q=P(u,A2(A,at),.2);if(q<=0)return;x.save();x.translate(540,y);const e=mix(1.7,1,eo(q));x.scale(e,e);x.rotate(-.08);x.globalAlpha=cl(q*3);const z=130,w=fit(s,700);const Z=Math.min(z,w);x.fillStyle=c;x.beginPath();x.roundRect(-370,-Z*.62,740,Z*1.24,26);x.fill();T(s,0,Z*.36,Z,WH,{});x.restore();});
// our own incoming-call phone
const callp=(name,sub)=>(u,d)=>{const k=bk(P(u,.02,.3)),w=.02*Math.sin(u*34)*(Math.sin(u*3)>0?1:0);x.save();x.translate(540,955);x.scale(k*.84,k*.84);x.rotate(w);x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=60;x.fillStyle="#0c1120";x.beginPath();x.roundRect(-290,-430,580,860,70);x.fill();x.shadowBlur=0;x.strokeStyle="#d8dfee";x.lineWidth=12;x.stroke();x.fillStyle="#6b7690";x.beginPath();x.arc(0,-250,92,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(0,-280,34,0,7);x.fill();x.beginPath();x.arc(0,-190,56,Math.PI,0);x.fill();T(name,0,-60,Math.min(64,fit(name,500,"IN",900)),WH,{f:"IN",w:900,ls:-.03});T(sub,0,10,42,"#aab4cc",{f:"IN",w:800});for(const[X,c,r]of[[-140,"#ff3b3b",2.36],[140,"#22c55e",0]]){const R=78+(X>0?8*Math.abs(Math.sin(u*5)):0);x.fillStyle=c;x.beginPath();x.arc(X,240,R,0,7);x.fill();x.save();x.translate(X,240);x.rotate(r);x.strokeStyle="#fff";x.lineWidth=20;x.lineCap="round";x.beginPath();x.arc(14,-14,40,1.4,3.4);x.stroke();x.restore();}x.restore();};

const P_hM=[
["hM",0,all(brd("f2",960,{y:930}),H("BULL RUN","KAHAN KHATAM?",YL,{at:N,at2:N,hit:"kahan"})),[["deep_whoosh",0,0.35],["vine_boom","kahan",0.45]]],
["hM",1,all(bg("b"),H("FIBONACCI KA EK LEVEL","TOP BATATA HAI?",YL,{at:N,at2:.12}),stamp("TOP?",DR,"top",960)),[["click","fibonacci",0.4],["pop","top",0.4]]],
["hM",2,all(brd("f1",960,{y:930}),H("50 SAAL KE GOLD PAR","MAINE TEST KIYA",GN,{at:N,at2:.12})),[["magic_reveal","test",0.4]]]];
const P_hA=[
["hA",0,all(brd("f1",960,{y:930}),H("EK LINE NE GOLD KA TOP","LAGBHAG SAHI BATAYA!",GN,{at:N,at2:N,hit:"lagbhag"})),[["deep_whoosh",0,0.35],["magic_reveal","top,",0.4]]],
["hA",1,all(brd("f2",960,{y:930}),H("AGLI BAAR WAHI LINE","TOOT GAYI!",RD,{at:N,at2:.12})),[["vine_boom","toot",0.45]]]];
const P_bM=[
["bM",0,all(bg("r"),H("RETRACEMENT: KAHAN TAK","GIR SAKTA HAI",RD,{at:N,at2:.12}),slip([["Retracement","GIRNA",0.05,WH,DR],["Extension","?","gir",WH,BL]],850,230)),[["swish_zoom","gir",0.4]]],
["bM",1,all(bg("g"),H("EXTENSION: KAHAN TAK","CHADH SAKTA HAI",GN,{at:N,at2:.12}),slip([["Retracement","GIRNA",0.05,WH,DR],["Extension","CHADHNA","chadh",WH,DG]],850,230)),[["magic_reveal","chadh",0.35]]],
["bM",2,all(brd("f1",960,{y:930}),H("PURANE TOP SE LOW TAK","LINE KHEENCHO",YL,{at:N,at2:.12})),[["swish_zoom","kheencho,",0.4],["click","level",0.4]]],
["bM",3,all(bg("y"),H("DO KHAAS LEVEL","2.6 AUR 4.2",YL,{at:N,at2:.12}),slip([["Pehla","2.6",0.05,WH,DG],["Doosra","4.2","4.2",WH,BL]],850,230)),[["click","2.6",0.4],["click","4.2",0.4]]],
["bM",4,all(bg("b"),H("TEST 1: GOLD","1980 TOP, PHIR LOW",YL,{at:N,at2:.12}),slip([["1980 top","$850",0.05,WH,DG],["2001 low","$255","low.",WH,DR]],850,230)),[["click","1980",0.4],["click","low.",0.4]]],
["bM",5,all(brd("f1",960,{y:930}),H("2.6 WALA LEVEL","$1,800 KE PAAS",YL,{at:N,at2:.12})),[["cash_register","$1,800",0.4]]],
["bM",6,all(brd("f1",960,{y:930}),H("2011 MEIN GOLD RUKA","$1,920 PAR!",GN,{at:N,at2:.12})),[["right","$1,920",0.4]]],
["bM",7,all(brd("f2",960,{y:930}),H("TEST 2: 4.2 KA LEVEL","$4,700 PAR",YL,{at:N,at2:.12})),[["pop","$4,700",0.4]]],
["bM",8,all(bg("r"),H("AUR GOLD PAHUNCHA","$5,500 KE PAAR!",RD,{at:N,at2:.12}),count(4700,5586,1130,RD,"$5,500",{z:340,f:v=>"$"+Math.round(v).toLocaleString("en-US")})),[["vine_boom","$5,500",0.4]]],
["bM",9,all(bg("r"),H("LEVEL","TOOT GAYA!",RD,{at:N,at2:.12}),stamp("TOOT GAYA",DR,"toot",960)),[["wrong","toot",0.4]]],
["bM",10,all(bg("b"),H("YE DEEWAR NAHI","BAS EK ANDAAZA HAI",YL,{at:N,at2:.12}),slip([["Deewar","NAHI",0.05,WH,DR],["Andaaza","HAAN","andaaza",WH,DG]],850,230)),[["click","andaaza",0.4]]],
["bM",11,all(bg("r"),H("LEVEL AAYE TOH BHI","TOP MAT MAAN LO",RD,{at:N,at2:.12}),stamp("RUKO",DR,"mat",960)),[["wrong","mat",0.35]]],
["bM",12,all(bg("g"),H("PEHLE CANDLE DEKHO","BHAAV RUKA YA NAHI?",GN,{at:N,at2:.12}),chips([["Candle dekho","candle",0,1],["Bhaav ruka?","ruk",0,1],["Stop loss rakho","nahi.",0,1]],790,195)),[["click","candle",0.4],["click","ruk",0.4]]],
["bM",13,all(bg("y"),H("TUM FIBONACCI","LAGATE HO?",YL,{at:N,at2:.12}),slip([["Fibonacci","HAAN",0.05,WH,DG],["Fibonacci","NAHI","nahi?",WH,DR]],850,230)),[["click","fibonacci",0.4]]],
["bM",14,all(bg("p"),H("","COMMENT KARO",GN,{at:N,at2:.12}),box(["Haan","Nahi"],"Neeche likho",BL)),[]],
fol("bM",15)];
const P_hB=[
["hB",0,all(brd("n1",960,{y:930}),H("COVID MEIN NIFTY","JAB GIRA",RD,{at:N,at2:N,hit:"nifty"})),[["deep_whoosh",0,0.35],["vine_boom","gira,",0.45]]],
["hB",1,all(bg("b"),H("USI GIRAWAT NE","TOP BATA DIYE THE?",YL,{at:N,at2:.12}),big("?",1130,YL,0.12,{z:560})),[["riser",0.02,0.2]]],
["hB",2,all(brd("n2",960,{y:930}),H("2 BAAR TOH SACH MEIN","WAHIN RUKA!",GN,{at:N,at2:.12})),[["pop","2",0.4],["magic_reveal","sach",0.4]]]];
const P_bB=[
["bB",0,all(bg("b"),H("JANUARY 2020 KA TOP","12,430",YL,{at:N,at2:.12}),calp("12,430","JAN 2020",BL,.12,960)),[["click","12,430",0.4]]],
["bB",1,all(bg("r"),H("MARCH KA LOW","7,500",RD,{at:N,at2:.12}),slip([["Top","12,430",0.05,WH,DG],["Low","7,511","7,500",WH,DR]],850,230)),[["wrong","7,500",0.35]]],
["bB",2,all(brd("n1",960,{y:930}),H("DONO PAR LAGAO","FIBONACCI EXTENSION",YL,{at:N,at2:.12})),[["swish_zoom","extension",0.4]]],
["bB",3,all(bg("g"),H("PEHLA LEVEL","15,470",GN,{at:N,at2:.12}),count(7511,15470,1130,GN,"15,470",{z:340,f:v=>Math.round(v).toLocaleString("en-IN")})),[["cash_register","15,470",0.4]]],
["bB",4,all(brd("n1",960,{y:930}),H("FEB 2021: WAHIN RUKA","PHIR 8% GIRA",GN,{at:N,at2:.12})),[["right","wahin",0.4],["click","8%",0.4]]],
["bB",5,all(bg("g"),H("DOOSRA LEVEL","20,390",GN,{at:N,at2:.12}),count(15470,20390,1130,GN,"20,390",{z:340,f:v=>Math.round(v).toLocaleString("en-IN")})),[["cash_register","20,390",0.4]]],
["bB",6,all(brd("n2",960,{y:930}),H("SEPTEMBER 2023 MEIN","PHIR WAHIN RUKA!",GN,{at:N,at2:.12})),[["right","ruka!",0.4]]],
["bB",7,all(bg("r"),H("AB","BURI KHABAR!",RD,{at:N,at2:.12}),stamp("BURI KHABAR",DR,"buri",960)),[["vine_boom","buri",0.4]]],
["bB",8,all(brd("n3",960,{y:930}),H("18,600 WALA BADA TOP","KISI LEVEL PAR NAHI",RD,{at:N,at2:.12})),[["click","18,600",0.4],["wrong","nahi",0.35]]],
["bB",9,all(bg("r"),H("WAHAN SE NIFTY","18% GIRA",RD,{at:N,at2:.12}),slip([["Oct 2021","18,604",0.05,WH,DG],["June 2022","15,183","18%",WH,DR]],850,230)),[["sad","18%",0.4]]],
["bB",10,all(bg("p"),H("JO BHAROSE BAITHA","WO PHANS GAYA!",RD,{at:N,at2:.12}),stamp("PHANS GAYA",DR,"phans",960)),[["click","phans",0.4]]],
["bB",11,all(bg("b"),H("TOOL JAGAH DIKHATA HAI","GUARANTEE NAHI",YL,{at:N,at2:.12}),slip([["Jagah","HAAN",0.05,WH,DG],["Guarantee","NAHI","guarantee",WH,DR]],850,230)),[["click","guarantee",0.4]]],
["bB",12,all(bg("g"),H("PHIR BHI CHAHIYE","STOP LOSS",GN,{at:N,at2:.12}),stamp("STOP LOSS",DG,"stop",960)),[["magic_reveal","stop",0.4]]],
["bB",13,all(brd("n3",960,{y:930}),H("HAR JAGAH LINE KHEENCHNE","WALE DOST KO BHEJO",YL,{at:N,at2:.12})),[["click","bhejo,",0.4]]],
fol("bB",14)];
return{M:[...P_hM,...P_bM],A:[...P_hA,...P_bM],B:[...P_hB,...P_bB]}[V];}