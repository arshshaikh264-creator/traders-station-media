export const top=.45,acc="#FFD60A",foot="Misaal ke numbers. Education only, salaah nahi.",imgs=["av.png",...["stzero","stcoin","strule","stratio","stangry"].map(k=>"c_"+k+".png")],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,card,fit,tick,obj}=K,RD="#FF3B3B",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#2BE86A",DG="#12833a",DR="#d42222",BL="#2557E8",C={cut:1};
const FX=f=>(f.fix=1,f),ZN=.87;// fix: draws where it is told; everything else in a scene is fitted between title and caption
const A2=(A,v)=>typeof v=="string"?A(v):Array.isArray(v)?(typeof v[0]=="number"?v[0]:A(...v)):v,all=(...f)=>(u,d,A)=>f.forEach(g=>{if(g.fix)return g(u,d,A);x.save();x.translate(540,562-500*ZN);x.scale(ZN,ZN);x.translate(-540,0);g(u,d,A);x.restore();});
// smoky studio backdrop, one per mood; two layers drift slowly
const MK=(a,b)=>{const c=document.createElement("canvas");c.width=1300;c.height=2150;const g=c.getContext("2d");g.fillStyle="#070b16";g.fillRect(0,0,1300,2150);let s=77;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const X=r()*1300,Y=250+r()*1500,R=180+r()*420,q=g.createRadialGradient(X,Y,0,X,Y,R),k=i%3?a:b;q.addColorStop(0,`rgba(${k},${.05+r()*.09})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(0,0,1300,2150);}
 const q=g.createRadialGradient(650,980,80,650,980,820);q.addColorStop(0,`rgba(${a},.42)`);q.addColorStop(1,`rgba(${a},0)`);g.fillStyle=q;g.fillRect(0,0,1300,2150);g.strokeStyle="rgba(255,255,255,.035)";g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(i*100,0);g.lineTo(i*100,2150);g.stroke();}for(let i=0;i<22;i++){g.beginPath();g.moveTo(0,i*100);g.lineTo(1300,i*100);g.stroke();}return c;};
const BGS={b:MK("40,90,220","20,170,200"),r:MK("210,40,50","120,30,140"),g:MK("20,160,90","20,110,190"),y:MK("210,150,30","170,60,40"),p:MK("120,60,220","40,90,220")};
const DU=[];{let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<34;i++)DU.push([r()*1080,r()*1920,1.5+r()*3.5,.3+r()*.9]);}
const bg=k=>FX((u,d)=>{const z=1.02+.05*u/d;x.drawImage(BGS[k],-110-10*u,-115-6*u,1300*z,2150*z);x.fillStyle="#fff";for(const[X,Y,r,v]of DU){x.globalAlpha=.12+.18*v*Math.abs(Math.sin(u*1.3+X));x.beginPath();x.arc(X+Math.sin(u+Y)*14,(Y-u*46*v+1920)%1920,r,0,7);x.fill();}x.globalAlpha=1;});
const H=(s,b,c,{at=0,at2=.1,max=940}={})=>FX((u,d,A)=>{const p=P(u,A2(A,at),.18),q=P(u,A2(A,at2),.2);if(s&&p>0)T(s,540,345,Math.min(66,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p,ls:-.03,sh:18});if(b&&q>0){const z=Math.min(160,fit(b,max));T(b,540,372+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:34});}});
const big=(s,y,c,at,{max=940,z=330}={})=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,max)),c,{sc:mix(1.5,1,eo(q)),a:cl(q*3),sh:34});};
const line=(s,y,c,at,z=64)=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,940,"IN",900)),c,{f:"IN",w:900,a:q,ls:-.03,sh:18});};
const O=(k,Y,w,at=0,X=540)=>(u,d,A)=>obj("c_"+k,X,Y,w,u,P(u,A2(A,at),.35));
const chips=(L,y0,dy=200)=>(u,d,A)=>L.forEach((r,i)=>card(540,y0+i*dy,920,164,P(u,A2(A,r[1]),.24),{r:36,fill:r[2]||"#fff"},()=>{tick(-370,0,46,!!r[3]);T(r[0],-290,24,Math.min(66,fit(r[0],690,"IN",900)),r[2]?WH:INK,{f:"IN",w:900,al:"left",ls:-.03});}));
const fol=(p,n)=>[p,n,(u,d)=>{bg("b")(u,d);card(540,860,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const count=(a,b,y,c,at,{dur=.9,z=280,f=v=>v}={})=>(u,d,A)=>{const w=A2(A,at),q=P(u,w-.12,.15);if(q>0){const s=f(mix(a,b,eo(P(u,w,dur)))),m=fit(f(b),940);T(s,540,y,Math.min(z,m),c,{a:q,sh:40});}};
// verdict stamp for the claim check
const VE=(k,s,c)=>all(bg(k),(u,d)=>{const q=P(u,.02,.22);x.save();x.translate(540,960);const e=mix(1.8,1,eo(q));x.scale(e,e);x.rotate(-.07);x.globalAlpha=cl(q*3);const z=Math.min(230,fit(s,800));x.strokeStyle=c;x.lineWidth=18;x.shadowColor=c;x.shadowBlur=40;x.beginPath();x.roundRect(-460,-190,920,380,50);x.stroke();T(s,0,z*.36,z,c,{sh:20});x.restore();});
const box=(t,s,c)=>(u,d,A)=>card(540,960,900,440,P(u,.02,.25),{r:46},()=>{T(t[0],0,-50,Math.min(120,fit(t[0],800,"IN",900)),INK,{f:"IN",w:900,ls:-.04});t[1]&&T(t[1],0,70,Math.min(96,fit(t[1],800,"IN",900)),c||BL,{f:"IN",w:900,ls:-.04});s&&T(s,0,160,42,"#5b6478",{f:"IN",w:800,ls:-.02});});
const N=-1,SW=["swish_zoom",.05,.35];

// the reference's own pictures and clips (never its creator), whole and full width; the blurred side parts are baked in by bake.py
const pic=(k,dir=1)=>(u,d)=>{const z=1.0+.045*u/d+.1*(1-eo(P(u,0,.35))),W=1080*z,H1=1920*z;x.drawImage(I["p_"+k],540-W/2-dir*10*u/d,930-930*z,W,H1);};
const VD={desk:[0,42]};
const vid=(k,s=0,sp=1)=>(u,d)=>{const[o,n]=VD[k];let i=Math.floor((s+u)*30*sp);const m=n*2-2;i=i%m;if(i>=n)i=m-i;const f=K.fr(o+i),z=1+.03*u/d+.1*(1-eo(P(u,0,.35)));if(f)x.drawImage(f,540-540*z,930-930*z,1080*z,1920*z);else{x.fillStyle="#0b0f18";x.fillRect(0,0,1080,1920);}};
// bars to scale: [x, share of the tallest, colour, name, value, when]
const bars=L=>(u,d,A)=>{const F=1240,h=560;x.fillStyle="#ffffff55";x.fillRect(110,F,860,5);for(const[X,v,c,n,t,at]of L){const k=eo(P(u,A2(A,at),.55));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.save();x.shadowColor=c;x.shadowBlur=36;const g=x.createLinearGradient(0,F-H1,0,F);g.addColorStop(0,c);g.addColorStop(1,c+"99");x.fillStyle=g;x.beginPath();x.roundRect(X-125,F-H1,250,H1,[Math.min(22,H1),Math.min(22,H1),0,0]);x.fill();x.restore();T(t,X,F-H1-30,Math.min(72,fit(t,430,"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(54,fit(n,430,"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}};
const pg=n=>u=>{for(let i=0;i<4;i++){const X=300+i*160,on=i+1==n;x.fillStyle=on?YL:i+1<n?GN:"rgba(255,255,255,.28)";x.beginPath();x.roundRect(X-66,512,132,16,8);x.fill();}};
const five=(u,d,A)=>{for(let i=0;i<5;i++){const q=P(u,A("5")+i*.28,.24),X=156+i*192;card(X,930,172,300,q,{r:28,fill:"#fff"},()=>{T("SAAL",0,-84,38,"#5b6478",{f:"IN",w:900});T(String(i+1),0,18,110,BL,{f:"IN",w:900});T("₹",0,112,72,DG,{f:"IN",w:900});});}};
const BB1="#2B8CFF",OR="#FF8A1F";

// the desk clip, closer on one side each time
const dk=(cx=540,cy=930,z0=1)=>FX((u,d)=>{const m=62;let i=Math.floor(u*24)%m;if(i>=32)i=m-i;const f=K.fr(6+i),z=z0+.05*u/d;if(f)x.drawImage(f,cx-cx*z,cy-cy*z,1080*z,1920*z);else{x.fillStyle="#0b0f18";x.fillRect(0,0,1080,1920);}});
// trade dots: r right, w wrong
const dots=(n,at)=>(u,d,A)=>{for(let i=0;i<10;i++){const q=P(u,A2(A,at)+i*.07,.2),ok=i<n;if(q<=0)continue;const X=180+(i%5)*180,Y=640+(i>4?170:0),k=bk(q);x.save();x.translate(X,Y);x.scale(k,k);x.fillStyle=ok?"#12a84a":RD;x.shadowColor=x.fillStyle;x.shadowBlur=26;x.beginPath();x.arc(0,0,66,0,7);x.fill();x.shadowBlur=0;x.strokeStyle="#fff";x.lineWidth=13;x.lineCap="round";x.beginPath();if(ok){x.moveTo(-26,2);x.lineTo(-7,22);x.lineTo(28,-20);}else{x.moveTo(-22,-22);x.lineTo(22,22);x.moveTo(22,-22);x.lineTo(-22,22);}x.stroke();x.restore();}};
const HM=[
["hM",0,all(dk(),H("JITNI BAAR STRATEGY","BADALTE HO",YL,{at:N,at2:"badalte"})),[["deep_whoosh",0,.35]]],
["hM",1,all(bg("r"),H("UTNI BAAR SHURU","ZERO SE",RD,{at:N,at2:"zero"}),O("stzero",1000,820,0)),[["vine_boom","zero",.4]],{shake:"zero"}],
["hM",2,all(bg("p"),H("BAAR BAAR BADLI","5 STRATEGY",YL,{at:N,at2:"5"}),big("5",1180,YL,"5",{z:520}),line("phir bhi loss",1310,WH,[1.5],84)),[SW,["click","5",.45],["wrong","loss",.35]]],
["hM",4,all(dk(860,900,1.25),H("DIKKAT STRATEGY MEIN","HAI HI NAHI?",RD,{at:N,at2:.7})),[["riser",.05,.22],["vine_boom","nahi",.35]]]];
const BM=[
["bM",0,all(bg("b"),H("HOTA YE HAI","NAYI STRATEGY",YL,{at:N,at2:"nayi"}),chips([["1. Nayi strategy seekhi","nayi",0,1],["2. 3 trade liye",[2],0,1],["3. Teenon mein loss",[3.1],0,0]],800,215)),[SW,["click","nayi",.45]]],
["bM",4,all(dk(300,1000,1.2),H("PHIR KEHTE HO","KAAM NAHI KARTI",RD,{at:N,at2:"kaam"})),[["wrong","nahi",.35]]],
["bM",5,all(bg("r"),H("AUR PHIR SE","DOOSRI DHOONDHO",RD,{at:N,at2:"doosri"}),O("stzero",980,820,.02)),[["deep_whoosh",.05,.3]]],
["bM",6,all(bg("p"),H("3 TRADE SE","PATA NAHI CHALTA",YL,{at:N,at2:"pata"}),big("3",1200,YL,"3",{z:520})),[["click","3",.45],["wrong","nahi",.35]]],
["bM",8,all(bg("b"),H("SIKKA UCHHAALO, TOH BHI","3 BAAR TAIL",YL,{at:N,at2:"3"}),O("stcoin",1000,820,.02)),[["magic_reveal","tail",.35]]],
["bM",10,all(dk(),H("TOH","KARNA KYA HAI?",YL,{at:N,at2:"karna"})),[["riser",.05,.22]]],
["bM",11,all(bg("g"),H("SIRF EK STRATEGY,","RULE LIKHO",GN,{at:N,at2:"rule"}),O("strule",980,840,.02)),[SW,["right","rule",.4]]],
["bM",13,all(bg("b"),H("KAAGAZ PAR LIKHO","3 RULE",YL,{at:N,at2:N}),chips([["Entry kab leni hai","entry",0,1],["Stop loss kahan hai","stop",0,1],["Trade kab nahi lena","bilkul",0,0]],800,215)),[["click","entry",.45],["click","stop",.45],["click","bilkul",.45]]],
["bM",16,all(dk(860,900,1.2),H("BINA ASLI PAISE KE","PAPER TRADING",GN,{at:N,at2:"paper"})),[SW,["magic_reveal","paper",.35]]],
["bM",18,all(bg("g"),H("USI RULE SE","50 TRADE",GN,{at:N,at2:"50"}),count(0,50,1140,WH,"50",{dur:.45,z:420,f:v=>String(Math.round(v))})),[["riser",.05,.2],["vine_boom","50",.35]]],
["bM",19,all(bg("b"),H("HAR TRADE","LIKHO",YL,{at:N,at2:"likho"}),O("strule",960,840,0)),[["click","likho",.45]]],
["bM",20,all(bg("p"),H("AB DIKHEGA","GALTI KAHAN HAI",YL,{at:N,at2:"galti"}),chips([["Strategy mein?",[1.8],0,1],["Rule todne mein?",[2.6],0,0]],880,240)),[SW,["click",1.8,.45],["click",2.6,.45]]],
["bM",22,all(bg("g"),H("EK BAAR MEIN SIRF","1 CHEEZ BADLO",GN,{at:N,at2:"cheez"}),big("1",1200,GN,"ek",{z:520})),[["vine_boom","cheez",.35]]],
["bM",24,all(dk(300,1000,1.2),H("PROFIT KI KOI","GUARANTEE NAHI",RD,{at:N,at2:"guarantee"})),[["wrong","nahi",.4]]],
["bM",27,all(bg("b"),H("AAPNE AB TAK","KITNI BADLI?",YL,{at:N,at2:"kitni"}),O("stzero",960,820,.02)),[SW]],
fol("bM",28)];
const HA=[
["hA",0,all(bg("r"),H("3 TRADE MEIN","LOSS HUA",RD,{at:N,at2:"loss"}),O("stcoin",1000,820,0)),[["deep_whoosh",0,.35],["wrong","loss",.35]]],
["hA",1,all(dk(),H("AUR AAPNE","STRATEGY BADAL DI?",YL,{at:N,at2:"strategy"})),[["vine_boom","badal",.4]]],
["hA",2,all(bg("p"),H("YAHI WO GALTI HAI","PHIR ZERO PAR",RD,{at:N,at2:"galti"}),O("stzero",1000,820,.02)),[SW,["vine_boom","galti",.35]],{shake:"galti"}]];
const HB=[
["hB",0,all(bg("r"),H("10 MEIN SE 7 SAHI","PHIR BHI LOSS",RD,{at:N,at2:1}),dots(7,.05),big("LOSS",1180,RD,1.1,{z:230})),[["deep_whoosh",0,.35],["wrong","loss",.4]]],
["hB",2,all(bg("g"),H("10 MEIN SE 4 SAHI","PHIR BHI PROFIT",GN,{at:N,at2:1}),dots(4,.05),big("PROFIT",1180,GN,1.1,{z:230})),[SW,["cash_register","profit",.45]]],
["hB",4,all(bg("p"),H("YE KAISE","HO SAKTA HAI?",YL,{at:N,at2:.2}),O("stratio",1000,820,0)),[["riser",.05,.22],["vine_boom",.2,.35]]]];
const BB=[
["bB",0,all(bg("g"),H("TRADER 1","10 MEIN SE 4 SAHI",GN,{at:N,at2:"4"}),dots(4,.4)),[SW,["click","4",.45]]],
["bB",2,all(bg("g"),H("HAR TRADE MEIN","RISK ₹500",YL,{at:N,at2:"₹500"}),bars([[310,.5,RD,"GALAT HUA","− ₹500","₹500"],[770,1,GN,"SAHI HUA","+ ₹1,000","₹1,000"]])),[["click","₹500",.4],["cash_register","₹1,000",.45]]],
["bB",4,all(bg("g"),H("TRADER 1 KA HISAAB","₹1,000 BACHE",GN,{at:N,at2:[4.2]}),chips([["4 sahi: + ₹4,000","₹4,000",0,1],["6 galat: − ₹3,000",[2.6],0,0],["Bache: + ₹1,000",[4.2],"#12833a",1]],800,215)),[["click","₹4,000",.4],["cash_register",4.2,.45]]],
["bB",7,all(bg("r"),H("TRADER 2","10 MEIN SE 7 SAHI",YL,{at:N,at2:"doosra"}),dots(7,.5)),[SW,["click","doosra",.45]]],
["bB",9,all(dk(860,900,1.2),H("PAR HAR BAAR SIRF","₹300 LEKAR GAYA",YL,{at:N,at2:"₹300"})),[["click","₹300",.45]]],
["bB",11,all(bg("b"),H("7 SAHI TRADE SE","₹2,100 AAYE",YL,{at:N,at2:"₹2,100"}),big("₹2,100",1100,WH,"₹2,100",{z:260})),[["cash_register","₹2,100",.4]]],
["bB",12,all(bg("r"),H("GALAT HUA, TOH","UMMEED MEIN BAITHA",RD,{at:N,at2:"ummeed"}),bars([[310,.3,GN,"SAHI HUA","+ ₹300",N],[770,1,RD,"GALAT HUA","− ₹1,000","₹1,000"]])),[SW,["wrong","₹1,000",.4]]],
["bB",16,all(bg("r"),H("7 BAAR SAHI, PHIR BHI","₹900 KA LOSS",RD,{at:N,at2:"₹900"}),chips([["7 sahi: + ₹2,100",N,0,1],["3 galat: − ₹3,000",[.3],0,0],["Loss: − ₹900","₹900","#b51d1d",0]],800,215)),[["vine_boom","₹900",.4]],{shake:"₹900"}],
["bB",18,all(bg("p"),H("BAAT SIRF YE NAHI","KITNI BAAR SAHI",YL,{at:N,at2:"kitni"}),O("stratio",980,820,.02)),[SW]],
["bB",20,all(bg("g"),H("ASLI SAWAAL","AATA VS JAATA",GN,{at:N,at2:"kitna"}),chips([["Sahi hone par kitna aata",[.6],0,1],["Galat hone par kitna jaata",[2.6],0,0]],880,240)),[["click",.6,.45],["click",2.6,.45]]],
["bB",22,all(dk(300,1000,1.2),H("ISMEIN SE GHATAO","BROKERAGE AUR TAX",RD,{at:N,at2:"brokerage"})),[["click","brokerage",.45]]],
["bB",24,all(bg("b"),H("STRATEGY SE PEHLE","20 TRADE KA HISAAB",YL,{at:N,at2:"20"}),O("strule",960,840,.02)),[SW,["right","hisaab",.4]]],
["bB",27,all(bg("p"),H("10 MEIN SE","KITNE SAHI?",YL,{at:N,at2:"kitni"}),dots(10,0),big("?",1230,YL,"kitni",{z:380})),[["riser",.05,.2]]],
fol("bB",28)];
const HC=[
["hC",0,all(dk(),H("TRADING MEIN","LOSS HAR BAAR",RD,{at:N,at2:"loss"})),[["deep_whoosh",0,.35]]],
["hC",1,all(dk(860,900,1.25),H("STRATEGY KI WAJAH SE","NAHI HOTA",YL,{at:N,at2:"nahi"})),[["wrong","nahi",.35]]],
["hC",2,all(bg("r"),H("KAI BAAR TRADE LETA HAI","AAPKA GUSSA!",RD,{at:N,at2:"nahi"}),O("stangry",1000,840,0)),[["vine_boom","gussa",.4]],{shake:"gussa"}]];
const BC=[
["bC",0,all(bg("r"),H("SUBAH EK TRADE","LOSS HUA",RD,{at:N,at2:"loss"}),O("stangry",980,840,.02)),[["wrong","loss",.4]]],
["bC",2,all(dk(300,1000,1.2),H("PAISA WAPAS LAANE KO","TURANT DOOSRA TRADE",YL,{at:N,at2:"turant"})),[SW,["click","turant",.45]]],
["bC",4,all(bg("r"),H("AUR WO BHI","DOGUNI QUANTITY",RD,{at:N,at2:"doguni"}),bars([[310,.5,"#8fa0c0","PEHLA TRADE","1x",N],[770,1,RD,"DOOSRA TRADE","2x","doguni"]])),[["vine_boom","doguni",.4]]],
["bC",5,all(bg("p"),H("ISE KEHTE HAIN","REVENGE TRADING",RD,{at:N,at2:"revenge"}),O("stangry",980,840,0)),[["deep_whoosh",.05,.3],["vine_boom","revenge",.35]],{shake:"revenge"}],
["bC",6,all(bg("r"),H("CHHOTA LOSS","POORE HAFTE KA LOSS",RD,{at:N,at2:"poore"}),bars([[310,.18,"#FF8A1F","EK TRADE","CHHOTA",N],[770,1,RD,"POORA HAFTA","BADA","poore"]])),[["wrong","poore",.4]]],
["bC",8,all(bg("g"),H("BACHNE KE LIYE","3 RULE",GN,{at:N,at2:"3"}),O("strule",980,840,.02)),[SW,["magic_reveal","3",.35]]],
["bC",9,all(bg("b"),H("RULE 1: DIN MEIN","SIRF 2 TRADE",YL,{at:N,at2:.35}),big("2",1200,YL,.35,{z:520})),[["click","2",.5]]],
["bC",10,all(bg("b"),H("RULE 2: DIN KA LOSS","PEHLE SE TAY",YL,{at:N,at2:"loss"}),chips([["Capital ka 1%","1",0,1],["Pahunche toh screen band",[4.2],0,0]],880,240)),[SW,["click","1",.45],["wrong",4.2,.35]]],
["bC",13,all(bg("p"),H("RULE 3: LOSS KE BAAD","15 MINUTE BREAK",GN,{at:N,at2:"15"}),count(0,15,1140,WH,"15",{z:420,f:v=>String(Math.round(v))})),[SW,["click","15",.45]]],
["bC",15,all(bg("r"),H("AUR QUANTITY","KABHI MAT BADHAO",RD,{at:N,at2:"kabhi"}),big("2x",1160,RD,"mat",{z:420})),[["wrong","mat",.4]]],
["bC",16,all(bg("g"),H("DIMAAG MEIN NAHI","LIKHKAR LAGAO",GN,{at:N,at2:"likhkar"}),O("strule",980,840,.02)),[["right","likhkar",.4]]],
["bC",18,all(dk(860,900,1.2),H("GUSSE MEIN HUM","MANN KI KARTE HAIN",RD,{at:N,at2:"mann"})),[["deep_whoosh",.05,.3]]],
["bC",20,all(bg("p"),H("US DOST KO","BHEJO",GN,{at:N,at2:"bhejo"}),O("stangry",960,840,.02)),[["magic_reveal","bhejo",.35]]],
fol("bC",22)];

return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB],C:[...HC,...BC]}[V];}
