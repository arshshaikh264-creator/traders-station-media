// NITI Aayog jobs: the reference's own cards and portal pages (never its creator) whole, plus our own cards
export const top=.45,acc="#FFD60A",foot="Jaankari 30 Dec 2026 tak. Official portal par check karo. Education only.",imgs=["av.png",...["logo","sal","portal","step1","step2"].map(k=>"p_"+k+".jpg")],blur=[];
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

// a calendar page, a salary slip, a doc with a marked line
const calp=(big1,small,c,at,y=930)=>(u,d,A)=>card(540,y,560,520,P(u,A2(A,at),.28),{r:44},()=>{x.fillStyle=c;x.beginPath();x.roundRect(-280,-260,560,130,[44,44,0,0]);x.fill();for(const a of[-150,150]){x.fillStyle="#c9cedb";x.beginPath();x.roundRect(a-14,-300,28,90,14);x.fill();}T(small,0,-172,64,WH,{f:"IN",w:900,ls:-.02});T(big1,0,150,Math.min(300,fit(big1,480,"IN",900)),INK,{f:"IN",w:900,ls:-.05});});
const slip=(L,y0=760,dy=190)=>(u,d,A)=>L.forEach((r,i)=>card(540,y0+i*dy,920,158,P(u,A2(A,r[2]),.24),{r:32,fill:r[4]||"#fff"},()=>{const w=r[4]?WH:INK;T(r[0],-410,22,Math.min(58,fit(r[0],400,"IN",900)),r[4]?WH:"#5b6478",{f:"IN",w:800,al:"left",ls:-.03});T(r[1],410,28,Math.min(80,fit(r[1],430,"IN",900)),r[4]?WH:r[3]||w,{f:"IN",w:900,al:"right",ls:-.04});}));
const paper=(ti,rows,at)=>(u,d,A)=>card(540,960,860,640,P(u,.02,.26),{r:36},()=>{x.fillStyle=BL;x.beginPath();x.roundRect(-430,-320,860,120,[36,36,0,0]);x.fill();T(ti,0,-236,Math.min(62,fit(ti,780,"IN",900)),WH,{f:"IN",w:900,ls:-.03});rows.forEach((r,i)=>{const y=-130+i*110,on=r[1]&&eo(P(u,A2(A,r[1]),.4));if(on){x.fillStyle="#FFE14A";x.beginPath();x.roundRect(-400,y-34,800*on,90,16);x.fill();}if(r[0])T(r[0],-370,y+30,Math.min(52,fit(r[0],740,"IN",900)),INK,{f:"IN",w:900,al:"left",ls:-.03});else{x.fillStyle="#d4d9e4";x.beginPath();x.roundRect(-370,y-2,i%2?520:700,22,11);x.fill();}});});
const POR=(k)=>brd(k,365,{y:905});
const HM=[
["hM",0,all(brd("logo",900),H("NITI AAYOG MEIN","NAUKRI",YL,{at:N,at2:"naukri"})),[["deep_whoosh",0,.35],["click","naukri",.45]]],
["hM",1,all(bg("g"),H("SALARY HAR MAHINE","₹70,000 SE",YL,{at:N,at2:"₹70,000"}),count(70000,145000,1040,WH,"₹1.45",{dur:.6,z:260,f:v=>"₹"+Math.round(v/1000)*1000/100000+" LAKH"}),line("TAK",1190,YL,"tak",90)),[["cash_register","₹70,000",.45],["cash_register","₹1.45",.4]],{shake:"₹1.45"}],
["hM",2,all(bg("r"),H("FORM BHARNE SE PEHLE","1 BAAT JAAN LO",RD,{at:N,at2:"1"}),paper("APPLICATION FORM",[["Naam"],[""],["Naukri ka type?","1"],[""]])),[["riser",.05,.22],["vine_boom","1",.45]]]];
const BM=[
["bM",0,VE("r","PAKKI NAHI!",RD),[["vine_boom","nahi",.45]],{shake:"nahi"}],
["bM",1,all(bg("b"),H("YE HAI","CONTRACT NAUKRI",YL,{at:N,at2:"contract"}),slip([["Aamtaur par","2 SAAL","aamtaur",DG],["Kaam achha raha","AAGE BADHEGI?","kaam",BL]],850,220)),[SW,["click","2",.45],["click","badh",.4]]],
["bM",4,all(brd("sal",930),H("AB","POST SAMJHO",YL,{at:N,at2:"post"})),[SW]],
["bM",5,all(bg("b"),H("POST 1","YOUNG PROFESSIONAL",YL,{at:N,at2:"young"}),slip([["Anubhav","1 SAAL+","1",BL],["Umar","32 TAK","umar",DR],["Salary","₹70,000/MAHINA","₹70,000",WH,DG]],760,200)),[["deep_whoosh",.05,.3],["click","1",.45],["click","umar",.45],["cash_register","₹70,000",.45]]],
["bM",9,all(bg("p"),H("POST 2","CONSULTANT",YL,{at:N,at2:"consultant"}),slip([["Anubhav","3 SE 8 SAAL","3",BL],["Umar","45 TAK","umar",DR],["Salary","₹1.45 LAKH TAK","₹1.45",WH,DG]],760,200)),[["deep_whoosh",.05,.3],["click","3",.45],["click","umar",.45],["cash_register","₹1.45",.45]]],
["bM",13,all(bg("g"),H("PADHAAI MEIN CHAHIYE","IN MEIN SE EK",GN,{at:N,at2:.3}),chips([["Master's degree","master",0,1],["B.Tech ya MBBS","b.tech",0,1],["LLB ya CA","llb",0,1]],790,205)),[["click","master",.4],["click","b.tech",.4],["click","llb",.4]]],
["bM",14,all(POR("portal"),H("KISI 1 POST PAR","APPLY NAHI HOTA",RD,{at:N,at2:"apply"})),[SW,["wrong","nahi",.4]]],
["bM",15,all(POR("step2"),H("PEHLE BANAO APNI","PROFILE",YL,{at:N,at2:"profile"})),[["click","profile",.5]]],
["bM",16,all(POR("step1"),H("WEBSITE KA NAAM","WORK FOR VIKSIT BHARAT",GN,{at:N,at2:"work"})),[SW,["right","work",.35]]],
["bM",17,all(bg("p"),H("KHABRON KE MUTAABIK","ISI MAHINE KI LIST",YL,{at:N,at2:"isi"}),calp("5","JANUARY",DR,"5")),[["click","5",.5]]],
["bM",19,all(brd("logo",900),H("TAAREEKH KHUD BHI","WEBSITE PAR DEKHO",GN,{at:N,at2:"website"})),[["magic_reveal","website",.35]]],
["bM",20,all(bg("b"),H("CONTRACT WALI NAUKRI","KAROGE?",YL,{at:N,at2:"karoge"}),chips([["Haan, karunga","contract",0,1],["Nahi, pakki chahiye","naukri",0,0]],850,240)),[["click","contract",.4],["click","naukri",.4]]],
fol("bM",22)];
const HA=[
["hA",0,all(bg("r"),H("UMAR HO GAYI","30 PAAR",RD,{at:N,at2:"30"}),big("30+",1160,WH,"30",{z:480})),[["deep_whoosh",0,.35],["vine_boom","30",.45]],{shake:"30"}],
["hA",1,all(bg("p"),H("SARKAAR KE SAATH","MAUKA GAYA?",YL,{at:N,at2:"mauka"}),box(["Umar ki limit","nikal gayi?"],"Ruko, pehle ye dekho",DR)),[["riser",.05,.22]]],
["hA",2,all(brd("sal",930,{mark:[.74,.44,.12,.1,"45"]}),H("1 POST MEIN MAUKA","45 SAAL TAK",GN,{at:N,at2:"45"})),[["magic_reveal","45",.4],["click","45",.45]]]];
const HB=[
["hB",0,all(bg("b"),H("KAUN SI","NAUKRI?",YL,{at:N,at2:.1}),slip([["Contract","₹70,000","₹70,000",DG],["Pakki","₹50,000",[2.2],BL]],850,220)),[["deep_whoosh",0,.35],["cash_register","₹70,000",.45]]],
["hB",2,all(bg("r"),H("ZYADA SALARY DEKHKAR","TURANT HAAN MAT BOLO",RD,{at:N,at2:"turant"}),big("RUKO!",1080,RD,"mat",{z:380})),[["vine_boom","mat",.45]],{shake:"mat"}]];
const BB=[
["bB",0,all(bg("g"),H("CONTRACT MEIN","SALARY BADI",GN,{at:N,at2:"badi"}),count(0,70000,1040,WH,"salary",{z:260,f:v=>"₹"+Math.round(v).toLocaleString("en-IN")})),[["cash_register","badi",.45]]],
["bB",1,all(bg("r"),H("PAR AKSAR","YE NAHI MILTA",RD,{at:N,at2:"nahi"}),chips([["PF","pf",0,0],["Gratuity","gratuity",0,0],["Pension","pension",0,0]],790,205)),[["click","pf",.45],["click","gratuity",.45],["click","pension",.45]]],
["bB",2,all(bg("b"),H("KHUD LENA PAD SAKTA HAI","HEALTH INSURANCE",YL,{at:N,at2:"health"}),box(["Hospital ka bill","apni jeb se?"],"Company ka cover na ho, toh",DR)),[SW]],
["bB",3,all(bg("r"),H("CONTRACT KHATAM, TOH","SALARY KHATAM",RD,{at:N,at2:"salary"}),big("₹0",1140,RD,"salary",{z:460})),[["vine_boom","salary",.45]],{shake:"salary"}],
["bB",4,all(bg("p"),H("AISI NAUKRI LO, TOH","3 KAAM KARO",YL,{at:N,at2:"3"}),chips([["1. Emergency fund","3",0,1],["2. Insurance",[1.9],0,1],["3. Apna PF",[2.1],0,1]],790,205)),[["click","3",.45]]],
["bB",5,all(bg("g"),H("KAAM 1: ALAG RAKHO","6 MAHINE KA KHARCHA",GN,{at:N,at2:"6"}),six("6"),pg(1)),[["click","6",.45]]],
["bB",6,all(bg("b"),H("HISAAB DEKHO","EMERGENCY FUND",YL,{at:N,at2:"₹30,000"}),slip([["Mahine ka kharcha","₹30,000","₹30,000",BL],["Mahine","× 6",[1.9],INK],["Fund","₹1.8 LAKH","₹1.8",WH,DG]],760,200)),[["click","₹30,000",.45],["cash_register","₹1.8",.45]]],
["bB",8,all(bg("p"),H("KAAM 2: APNA","INSURANCE",YL,{at:N,at2:"insurance"}),chips([["Health insurance","health",0,1],["Term insurance","term",0,1]],850,240),pg(2)),[["deep_whoosh",.05,.3],["right","health",.35],["right","term",.35]]],
["bB",9,all(bg("g"),H("KAAM 3: KHUD BANAO","APNA PF",GN,{at:N,at2:"pf"}),chips([["PPF","ppf",0,1],["NPS","nps",0,1]],850,240),pg(3)),[["deep_whoosh",.05,.3],["click","ppf",.4],["click","nps",.4]]],
["bB",11,all(bg("b"),H("HAR MAHINE DAALO","₹10,000",YL,{at:N,at2:"₹10,000"}),count(10000,120000,1040,GN,"₹1.2",{z:270,f:v=>"₹"+Math.round(v).toLocaleString("en-IN")}),line("12 mahine mein, byaj alag",1190,WH,"₹1.2",60)),[["click","₹10,000",.45],["cash_register","₹1.2",.45]]],
["bB",13,all(brd("logo",900),H("HAAN, FAYDE BHI HAIN","BADA NAAM, ANUBHAV",GN,{at:N,at2:"anubhav"})),[SW,["right","anubhav",.4]]],
["bB",15,all(bg("r"),H("SIRF SALARY MAT DEKHO","BAAD KA PLAN?",YL,{at:N,at2:"plan"}),paper("NAUKRI SE PEHLE LIKHO",[["Salary kitni?","salary"],["Contract kitne saal?","contract"],["Uske baad kya?","plan"],[""]])),[["click","contract",.4],["click","plan",.45]]],
["bB",17,all(bg("g"),H("YE REEL US","DOST KO BHEJO",GN,{at:N,at2:"dost"}),box(["Jo naukri","dhoondh raha hai"],"Usko bhejo",DG)),[["magic_reveal","bhejo",.35]]],
fol("bB",18)];
return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB]}[V];}
