// UN, Cuba and money: the reference's own photos (never its creator) whole, over a blurred copy, plus our own cards and numbers
export const top=.45,acc="#FFD60A",foot="Khabar 29 Dec 2026 tak. Kisi party ka support nahi. Education only.",imgs=["av.png",...["council","unhq","drones","p5","veto","putin","indo","waltz","nie","inv","ga","harbour","money"].map(k=>"p_"+k+".jpg")],blur=[];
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
const fol=(p,n)=>[p,n,(u,d)=>{bg("b")(u,d);card(540,820,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const count=(a,b,y,c,at,{dur=.9,z=280,f=v=>v}={})=>(u,d,A)=>{const w=A2(A,at),q=P(u,w-.12,.15);if(q>0){const s=f(mix(a,b,eo(P(u,w,dur)))),m=fit(f(b),940);T(s,540,y,Math.min(z,m),c,{a:q,sh:40});}};
// verdict stamp for the claim check
const VE=(k,s,c)=>all(bg(k),(u,d)=>{const q=P(u,.02,.22);x.save();x.translate(540,960);const e=mix(1.8,1,eo(q));x.scale(e,e);x.rotate(-.07);x.globalAlpha=cl(q*3);const z=Math.min(230,fit(s,800));x.strokeStyle=c;x.lineWidth=18;x.shadowColor=c;x.shadowBlur=40;x.beginPath();x.roundRect(-460,-190,920,380,50);x.stroke();T(s,0,z*.36,z,c,{sh:20});x.restore();});
const box=(t,s,c)=>(u,d,A)=>card(540,960,900,440,P(u,.02,.25),{r:46},()=>{T(t[0],0,-50,Math.min(120,fit(t[0],800,"IN",900)),INK,{f:"IN",w:900,ls:-.04});t[1]&&T(t[1],0,70,Math.min(96,fit(t[1],800,"IN",900)),c||BL,{f:"IN",w:900,ls:-.04});s&&T(s,0,160,42,"#5b6478",{f:"IN",w:800,ls:-.02});});
const N=-1,SW=["swish_zoom",.05,.35];

const PB={},PF={};const prep=k=>{if(PB[k])return;const i=I["p_"+k],b=document.createElement("canvas");b.width=1180;b.height=2020;const g=b.getContext("2d");g.filter="blur(46px) brightness(.6) saturate(1.2)";const s=Math.max(1180/i.width,2020/i.height)*1.15;g.drawImage(i,590-i.width*s/2,1010-i.height*s/2,i.width*s,i.height*s);PB[k]=b;
 const f=document.createElement("canvas");f.width=1296;f.height=Math.round(1296*i.height/i.width);const h=f.getContext("2d");h.drawImage(i,0,0,f.width,f.height);h.globalCompositeOperation="destination-in";const q=h.createLinearGradient(0,0,0,f.height),e=.15;q.addColorStop(0,"rgba(0,0,0,0)");q.addColorStop(e,"#000");q.addColorStop(1-e,"#000");q.addColorStop(1,"rgba(0,0,0,0)");h.fillStyle=q;h.fillRect(0,0,f.width,f.height);PF[k]=f;};
const pic=(k,{y=905,w=1080}={})=>FX((u,d)=>{prep(k);x.drawImage(PB[k],-50-8*u,-50);const z=1.0+.035*u/d+.12*(1-eo(P(u,0,.35))),W=w*z,h=W*PF[k].height/PF[k].width;x.drawImage(PF[k],540-W/2,y-h/2,W,h);});
// a board or a headline from the reference, whole, as a white-edged card
const brd=(k,w,{y=905,mark}={})=>FX((u,d,A)=>{prep(k);x.drawImage(PB[k],-50-8*u,-50);x.fillStyle="rgba(4,8,18,.45)";x.fillRect(0,0,1080,1920);const i=I["p_"+k],h=w*i.height/i.width,z=(1+.02*u/d)*mix(.9,1,bk(P(u,0,.3)));x.save();x.translate(540,y);x.scale(z,z);x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=50;x.shadowOffsetY=16;x.fillStyle="#fff";x.beginPath();x.roundRect(-w/2-10,-h/2-10,w+20,h+20,34);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;x.save();x.beginPath();x.roundRect(-w/2,-h/2,w,h,26);x.clip();x.drawImage(i,-w/2,-h/2,w,h);x.restore();if(mark){const p=eo(P(u,A2(A,mark[4]),.5));if(p>0){x.strokeStyle=RD;x.lineWidth=12;x.lineCap="round";x.shadowColor="rgba(255,40,40,.7)";x.shadowBlur=24;x.beginPath();x.ellipse((mark[0]-.5)*w,(mark[1]-.5)*h,mark[2]*w,mark[3]*h,-.1,-1.6,-1.6+6.6*p);x.stroke();}}x.restore();});
const shade=FX(()=>{const g=x.createLinearGradient(0,0,0,640);g.addColorStop(0,"rgba(3,6,14,.8)");g.addColorStop(.75,"rgba(3,6,14,.55)");g.addColorStop(1,"rgba(3,6,14,0)");x.fillStyle=g;x.fillRect(0,0,1080,640);});
// bars to scale: [x, share of the tallest, colour, name, value, when]
const bars=L=>(u,d,A)=>{const F=1240,h=560;x.fillStyle="#ffffff55";x.fillRect(110,F,860,5);for(const[X,v,c,n,t,at]of L){const k=eo(P(u,A2(A,at),.55));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.save();x.shadowColor=c;x.shadowBlur=36;const g=x.createLinearGradient(0,F-H1,0,F);g.addColorStop(0,c);g.addColorStop(1,c+"99");x.fillStyle=g;x.beginPath();x.roundRect(X-125,F-H1,250,H1,[Math.min(22,H1),Math.min(22,H1),0,0]);x.fill();x.restore();T(t,X,F-H1-30,Math.min(72,fit(t,430,"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(54,fit(n,430,"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}};
const ring=(pc,name,sub,c,at=.1)=>(u,d,A)=>{const p=eo(P(u,A2(A,at),.8));x.save();x.lineCap="round";x.lineWidth=74;x.strokeStyle="rgba(255,255,255,.14)";x.beginPath();x.arc(540,970,280,0,7);x.stroke();x.strokeStyle=c;x.shadowColor=c;x.shadowBlur=40;x.beginPath();x.arc(540,970,280,-Math.PI/2,-Math.PI/2+6.283*pc/100*p+.001);x.stroke();x.restore();T(Math.round(pc*p)+"%+",540,1005,146,WH,{sh:30});T(name,540,900-30,62,c,{f:"IN",w:900,sh:14});T(sub,540,1080,46,WH,{f:"IN",w:800,sh:14});};
const pg=n=>FX(u=>{for(let i=0;i<3;i++){const X=360+i*180,on=i+1==n;x.fillStyle=on?YL:i+1<n?GN:"rgba(255,255,255,.28)";x.beginPath();x.roundRect(X-76,528,152,16,8);x.fill();}});

// six months of expenses, one card after the other
const six=(at)=>(u,d,A)=>{for(let i=0;i<6;i++){const q=P(u,A2(A,at)+i*.16,.22),X=250+(i%3)*290,Y=760+(i>2?290:0);card(X,Y,250,250,q,{r:32,fill:"#fff"},()=>{T("MAHINA",0,-68,40,"#5b6478",{f:"IN",w:900});T(String(i+1),0,40,120,BL,{f:"IN",w:900});tick(80,82,30,true);});}};
const PS=(k,s,b,c,o,w)=>[pic(k,w),shade,H(s,b,c,o)];
const HM=[
["hM",0,all(...PS("council","UN KI IS","MEETING MEIN",YL,{at:N,at2:N})),[["deep_whoosh",0,.35]]],
["hM",1,all(...PS("money","TUMHARE PAISE KA","BADA SABAK",GN,{at:N,at2:"bada"})),[["cash_register","sabak",.45]]],
["hM",2,all(brd("nie",880),H("CUBA PAR","US KA HAMLA",RD,{at:N,at2:"us"})),[["vine_boom","hamle",.4]],{shake:"hamle"}],
["hM",3,all(...PS("council","SECURITY COUNCIL BAITHA","3 GHANTE SE ZYADA",YL,{at:N,at2:"3"},{y:925})),[["click","3",.45]]],
["hM",4,all(bg("r"),H("VOTE","KITNE HUE?",YL,{at:N,at2:"kitne"}),big("0",1190,RD,"zero",{z:620})),[["riser",.05,.22],["vine_boom","zero",.5]],{shake:"zero"}]];
const BM=[
["bM",0,all(...PS("waltz","US NE KAHA","APNE BACHAAV MEIN",YL,{at:N,at2:"apne"})),[SW]],
["bM",1,all(brd("unhq",730),H("UN CHIEF NE KAHA","KANOON KE KHILAAF",RD,{at:N,at2:"international"})),[["click","khilaaf",.45]]],
["bM",3,all(bg("p"),H("TOH FAISLA","KYA HUA?",YL,{at:N,at2:"kya"}),big("KUCH NAHI",1000,RD,"kuch",{z:260})),[["riser",.05,.22],["wrong","nahi",.4]]],
["bM",5,all(brd("p5",730),H("5 DESHON KE PAAS HAI","VETO",YL,{at:N,at2:"5"})),[["vine_boom","veto",.4]]],
["bM",6,all(brd("p5",730,{mark:[.86,.66,.13,.3,"khud"]}),H("UNMEIN SE EK","KHUD US",RD,{at:N,at2:"khud"})),[["click","khud",.5]],C],
["bM",7,all(...PS("veto","KOI BHI PRASTAAV","AKELA ROK SAKTA HAI",YL,{at:N,at2:"akela"})),[["deep_whoosh",.05,.3],["vine_boom","rok",.35]]],
["bM",8,all(brd("inv",900),H("UKRAINE WALE MAAMLE MEIN","RUSSIA NE BHI",YL,{at:N,at2:N})),[SW,["click","yahi",.4]]],
["bM",9,all(...PS("ga","AB","DOOSRI TARAF DEKHO",GN,{at:N,at2:"doosri"})),[["magic_reveal","doosri",.3]]],
["bM",10,all(bg("b"),H("JAB US KHUD LAGATA HAI","SANCTIONS",YL,{at:N,at2:"sanctions"}),chips([["US ka apna faisla","lagata",0,1],["UN ka vote: zaroori nahi","vote",0,0]],850,240)),[["click","lagata",.45],["wrong","nahi",.4]]],
["bM",12,all(...PS("harbour","2019: IRAN KE TEL PAR","CHHOOT KHATM",RD,{at:N,at2:"chhoot"})),[SW,["wrong","khatm",.4]]],
["bM",13,all(...PS("indo","AUR INDIA NE IRAN SE","TEL LENA BAND",YL,{at:N,at2:"tel"})),[["vine_boom","band",.35]]],
["bM",14,all(bg("g"),H("IRAN SE KITNA TEL AAYA","2.36 CRORE TON",GN,{at:N,at2:"2.36"}),bars([[310,1,GN,"2018-19","2.36 CRORE TON","2.36"],[770,.004,RD,"MAY 2019 KE BAAD","BAND",[.6]]])),[["cash_register","2.36",.45]]],
["bM",16,all(bg("p"),H("TOH","SABAK KYA HAI?",YL,{at:N,at2:"sabak"}),big("?",1200,YL,"kya",{z:520})),[["riser",.05,.22]]],
["bM",17,all(...PS("money","JISKE PAAS HAI","PAISE KI TAAKAT",GN,{at:N,at2:"paise"})),[["cash_register","paise",.45]]],
["bM",18,VE("r","NAA!",RD),[["vine_boom",.05,.45]],{shake:.1}],
["bM",19,all(bg("b"),H("YAHI BAAT","TUMHARI ZINDAGI MEIN",YL,{at:N,at2:"tumhari"}),box(["Tumhara ghar","Tumhari kamaai"],"Tumhare faisle",DG)),[SW]],
["bM",20,all(bg("g"),H("JISKE PAAS BACHA HAI","6 MAHINE KA KHARCHA",GN,{at:N,at2:"6"}),six("6")),[["click","6",.45],["right","bacha",.35]]],
["bM",21,all(bg("r"),H("WO BOL SAKTA HAI","NAA",RD,{at:N,at2:"naa"}),chips([["Galat naukri: NAA","naukri",0,0],["Galat deal: NAA","deal",0,0]],850,240)),[["click","naukri",.45],["click","deal",.45]]],
["bM",23,all(...PS("veto","EMERGENCY FUND HI","TUMHARA VETO",GN,{at:N,at2:"tumhara"})),[["magic_reveal","veto",.4],["vine_boom","veto",.3]]],
["bM",24,all(bg("b"),H("SABSE PEHLE","WAHI BANAO",YL,{at:N,at2:"wahi"}),box(["Emergency fund","6 mahine ka kharcha"],"Phir baaki sab",DG)),[["right","banao",.4]]],
["bM",25,all(bg("p"),H("TUMHARE PAAS","KITNE MAHINE KA?",YL,{at:N,at2:"kitne"}),big("?",1200,YL,"kitne",{z:520})),[SW]],
fol("bM",27)];
const HA=[
["hA",0,all(brd("p5",730),H("DUNIYA MEIN","SIRF 5 DESH",YL,{at:N,at2:"sirf"})),[["deep_whoosh",0,.35],["click","5",.45]]],
["hA",1,all(...PS("veto","EK NAA, AUR","POORA FAISLA RUKA",RD,{at:N,at2:"poora"})),[["vine_boom","rok",.4]],{shake:"rok"}],
["hA",3,all(bg("g"),H("WAISI HI TAAKAT","TUMHARE BANK MEIN",GN,{at:N,at2:"tumhare"}),box(["Bank account","Emergency fund"],"Aur usse milne wali taakat",DG)),[SW,["cash_register","bank",.4]]],
["hA",5,all(brd("nie",880),H("SAMJHO IS","MEETING SE",YL,{at:N,at2:"meeting"})),[["click","meeting",.4]]]];
const RS=(a,b,c)=>[["1. Tel",a,0,1],["2. Dollar",b,0,1],["3. Tariff",c,0,1]];
const HB=[
["hB",0,all(bg("b"),H("TUMNE INSE KABHI","KUCH NAHI KHAREEDA",YL,{at:N,at2:"kuch"}),chips([["Iran se khareeda?",N,0,0],["Russia se khareeda?","russia",0,0]],850,240)),[["deep_whoosh",0,.35],["wrong","nahi",.35]]],
["hB",1,all(...PS("money","PHIR BHI UNKE SANCTIONS","TUMHARI JEB TAK",RD,{at:N,at2:"tumhari"})),[["vine_boom","jeb",.45]],{shake:"jeb"}],
["hB",3,all(bg("p"),H("KAISE?","3 RAASTE",YL,{at:N,at2:"3"}),chips(RS("3",[.9],[1.1]),800,215)),[["riser",.05,.22],["click","3",.45]]]];
const BB=[
["bB",0,all(bg("b"),H("SANCTIONS KA MATLAB","ROK",RD,{at:N,at2:"rok"}),box(["Paisa aur vyapaar","par rok"],"Ek desh ka doosre desh par faisla",DR)),[SW,["wrong","rok",.35]]],
["bB",1,all(...PS("harbour","RAASTA 1","TEL",YL,{at:N,at2:"tel"}),pg(1)),[["deep_whoosh",.05,.3],["vine_boom","tel",.35]]],
["bB",2,all(bg("b"),H("INDIA KA KACHCHA TEL","BAHAR SE AATA HAI",YL,{at:N,at2:"bahar"}),ring(80,"BAHAR SE","kachcha tel",YL,"80%")),[["click","80%",.5]]],
["bB",3,all(bg("r"),H("SASTE WALE PAR ROK, TOH","MEHNGA TEL?",RD,{at:N,at2:"rok"}),chips([["Sasta bechne wala","saste",0,0],["Mehnga bechne wala",[3.0],0,1]],850,240)),[["wrong","rok",.4],["click",3.0,.4]]],
["bB",5,all(...PS("money","RAASTA 2","DOLLAR",GN,{at:N,at2:"dollar"}),pg(2)),[["deep_whoosh",.05,.3],["cash_register","dollar",.45]]],
["bB",7,all(bg("g"),H("29 DECEMBER KO","1 DOLLAR",YL,{at:N,at2:"dollar"}),count(85,93.5,1080,WH,"kareeb",{z:300,f:v=>"₹"+v.toFixed(2)})),[["cash_register","₹93.50",.45]]],
["bB",9,all(bg("r"),H("RUPAYA JITNA GIREGA","TEL UTNA MEHNGA",RD,{at:N,at2:"tel"}),chips([["Rupaya gira",N,0,0],["Wahi tel mehnga","mehnga",0,0]],850,240)),[["wrong","girega",.35],["click","mehnga",.45]]],
["bB",11,all(bg("p"),H("RAASTA 3","TARIFF",YL,{at:N,at2:"tariff"}),box(["Tariff = tax","saamaan par"],"Bahar bheje saamaan par lagta hai",DR),pg(3)),[["deep_whoosh",.05,.3],["vine_boom","tariff",.35]]],
["bB",12,all(...PS("putin","AUGUST 2025: WAJAH","RUSSIA KA TEL",YL,{at:N,at2:"russia"})),[SW,["click","russia",.4]]],
["bB",14,all(bg("r"),H("INDIA KE SAAMAAN PAR","EXTRA TARIFF",RD,{at:N,at2:"extra"}),count(0,25,1140,WH,"25%",{dur:.6,z:420,f:v=>Math.round(v)+"%"})),[["vine_boom","25%",.45]],{shake:"25%"}],
["bB",16,all(bg("g"),H("WO HATA","FEBRUARY 2026 MEIN",GN,{at:N,at2:"february"}),chips([["Aug 2025: laga",N,0,0],["Feb 2026: hata","february",0,1]],850,240)),[["right","hata",.4]]],
["bB",17,all(brd("nie",880),H("AB","CUBA KO DEKHO",YL,{at:N,at2:"cuba"})),[SW]],
["bB",18,all(bg("b"),H("HAMLE WALE DIN BRENT TEL","THODA GIRKAR BAND",GN,{at:N,at2:"thoda"}),count(91.5,90.15,1080,WH,"$90",{dur:.7,z:300,f:v=>"$"+v.toFixed(2)}),line("28 Dec 2026, −0.7%",1200,YL,"$90",70)),[["riser",.05,.2],["click","$90",.5]]],
["bB",21,all(...PS("drones","CUBA NAHI HAI","TEL KA BADA SELLER",YL,{at:N,at2:"tel"},{w:800,y:910})),[SW,["click","nahi",.35]]],
["bB",22,all(bg("g"),H("HAR BADI KHABAR SE","BAZAAR NAHI HILTA",GN,{at:N,at2:"bazaar"}),chips([["Badi headline",N,0,1],["Bada asar? Har baar nahi","nahi",0,0]],850,240)),[["vine_boom","nahi",.35]]],
["bB",23,all(bg("p"),H("AGLI BAAR AISI","HEADLINE AAYE, TOH",YL,{at:N,at2:"headline"}),big("RUKO",1040,RD,"headline",{z:360})),[["riser",.05,.22]]],
["bB",24,VE("r","MAT BECHO",RD),[["wrong","mat",.4],["vine_boom","mat",.35]],{shake:"mat"}],
["bB",25,all(bg("b"),H("BAS YE POOCHHO","KYA BADLEGA?",YL,{at:N,at2:"poochho"}),chips(RS("tel","dollar","tariff"),800,215)),[["click","tel",.45],["click","dollar",.45],["click","tariff",.45]]],
["bB",27,all(bg("g"),H("YE REEL US","DOST KO BHEJO",GN,{at:N,at2:"dost"}),box(["Har khabar par","share bechta hai?"],"Usko bhejo",DR)),[["magic_reveal","bhejo",.35]]],
fol("bB",29)];

return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB]}[V];}
