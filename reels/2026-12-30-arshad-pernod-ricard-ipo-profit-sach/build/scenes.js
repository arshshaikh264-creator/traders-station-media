// Pernod Ricard India IPO: the reference's own cards (never its creator) whole, plus our own cards and numbers
export const top=.45,acc="#FFD60A",foot="Khabar 30 Dec 2026 tak. IPO ki salah nahi. Education only.",imgs=["av.png",...["snap","logo","pres","rev","sold","prof","ipo"].map(k=>"p_"+k+".jpg")],blur=[];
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
const cr=v=>"₹"+Math.round(v).toLocaleString("en-IN")+" CR";
const PR=(a,b)=>bars([[310,1735/4552,"#8FA3BF","FY25","₹1,735 CR",a],[770,1,GN,"FY26","₹4,552 CR",b]]);
const HM=[
["hM",0,all(bg("b"),H("CARLSBERG INDIA KE IPO SE","2.5 GUNA BADA?",YL,{at:N,at2:"2.5"}),bars([[310,.4,"#8FA3BF","CARLSBERG INDIA","₹3,673 CR",N],[770,1,GN,"NAYA IPO","₹9,000 CR+","2.5"]])),[["deep_whoosh",0,.35],["vine_boom","2.5",.45]],{shake:"2.5"}],
["hM",1,all(bg("g"),H("1 HI SAAL MEIN PROFIT","2.5 GUNA SE ZYADA",GN,{at:N,at2:"2.5"}),PR("profit","2.5")),[["cash_register","2.5",.45]]],
["hM",3,all(bg("r"),H("PAR ISKE PEECHE","1 BAAT CHHUPI HAI",RD,{at:N,at2:"1"}),big("?",1210,YL,"1",{z:560})),[["riser",.05,.22],["vine_boom","1",.4]]]];
const BM=[
["bM",0,all(brd("ipo",940),H("COMPANY HAI","PERNOD RICARD INDIA",YL,{at:N,at2:"pernod"})),[SW]],
["bM",1,all(brd("logo",930),H("ISKE PAAS HAIN","BADE BRAND",YL,{at:N,at2:"brand"})),[["click","royal",.4]]],
["bM",2,all(brd("snap",760),H("DECEMBER 2026, KHABAR","SEBI KO KAAGAZ DIYE",GN,{at:N,at2:"sebi"})),[SW,["click","sebi",.45]]],
["bM",3,all(bg("b"),H("SIZE HO SAKTA HAI","$1 BILLION TAK",YL,{at:N,at2:"$1"}),count(0,9000,1080,WH,"₹9,000",{z:270,f:v=>"₹"+Math.round(v).toLocaleString("en-IN")}),line("CRORE SE ZYADA",1210,GN,"crore",90)),[["click","$1",.45],["cash_register","₹9,000",.45]]],
["bM",5,all(brd("rev",900,{mark:[.17,.71,.17,.1,"14%"]}),H("PICHHLE SAAL BIKRI","14% GHATI",RD,{at:N,at2:"14%"})),[SW,["wrong","14%",.4]]],
["bM",7,all(bg("g"),H("PAR PROFIT","₹4,552 CRORE",GN,{at:N,at2:"₹4,552"}),PR("₹1,735","₹4,552")),[["click","₹1,735",.4],["cash_register","₹4,552",.45]]],
["bM",9,all(bg("p"),H("BIKRI GHATI, PROFIT BADHA","KAISE?",YL,{at:N,at2:"kaise"}),big("?",1210,YL,"kaise",{z:560})),[["riser",.02,.2]]],
["bM",10,all(brd("sold",940),H("COMPANY NE BECH DIYA","IMPERIAL BLUE",RD,{at:N,at2:"imperial"})),[["vine_boom","bech",.4]]],
["bM",11,all(brd("prof",860,{mark:[.86,.86,.13,.09,"₹3,223"]}),H("SIRF 1 BAAR KA FAYDA","₹3,223 CRORE",YL,{at:N,at2:"₹3,223"})),[["cash_register","₹3,223",.45],["click","1",.4]]],
["bM",13,all(bg("r"),H("ISE HATAAKAR, TAX SE PEHLE","SIRF 6% BADHA",RD,{at:N,at2:"6%"}),bars([[310,.946,"#8FA3BF","FY25","₹2,342 CR","tax"],[770,1,YL,"FY26","₹2,475 CR","6%"]])),[SW,["vine_boom","6%",.45]],{shake:"6%"}],
["bM",15,all(bg("b"),H("KHABAR HAI, POORA HOGA","OFFER FOR SALE",YL,{at:N,at2:"offer"}),chips([["Paisa company ko","company",0,0],["Paisa puraane maalik ko","maalik",0,1]],850,240)),[["click","offer",.4],["wrong","company",.35],["right","maalik",.4]]],
["bM",17,all(bg("p"),H("ABHI TAY NAHI","BHAAV AUR TAAREEKH",YL,{at:N,at2:"bhaav"}),slip([["Bhaav","?","bhaav",DR],["Taareekh","?","taareekh",DR]],850,220)),[["click","bhaav",.4],["click","taareekh",.4]]],
["bM",18,all(bg("g"),H("KOI BHI IPO, PEHLE POOCHHO","PROFIT AAYA KAHAN SE?",GN,{at:N,at2:"pehle"}),chips([["Roz ke kaam se","roz",0,1],["Kuch bechkar","bechkar",0,0]],850,240)),[["right","roz",.4],["wrong","bechkar",.4]]],
["bM",20,all(bg("b"),H("IPO MEIN SABSE PEHLE","KYA DEKHTE HO?",YL,{at:N,at2:"kya"}),chips([["Profit","sabse",0,1],["GMP","pehle",0,1],["Company ka kaam","kya",0,1]],790,205)),[["click","kya",.4]]],
fol("bM",22)];
const HA=[
["hA",0,all(bg("g"),H("PROFIT","2.5 GUNA SE ZYADA",GN,{at:N,at2:"2.5"}),PR(N,"2.5")),[["deep_whoosh",0,.35],["cash_register","2.5",.45]]],
["hA",1,all(bg("r"),H("PAR ASLI KAAM KA PROFIT","SIRF 6%",RD,{at:N,at2:"6%"}),count(0,6,1140,WH,"6%",{dur:.5,z:460,f:v=>"+"+Math.round(v)+"%"})),[["vine_boom","6%",.45]],{shake:"6%"}],
["hA",2,all(bg("p"),H("YE KAISE","HO SAKTA HAI?",YL,{at:N,at2:"kaise"}),big("?",1210,YL,"kaise",{z:560})),[["riser",.05,.22]]],
["hA",3,all(brd("ipo",940),H("SAMJHO 1 AANE WALE","IPO SE",GN,{at:N,at2:"ipo"})),[["click","ipo",.4]]]];
const HB=[
["hB",0,all(bg("b"),H("TUMNE APNI PURAANI","BIKE BECH DI",YL,{at:N,at2:"bike"}),slip([["Bike bechi","+ ₹40,000","bech",DG],["Salary badhi?","₹0","badh",DR]],850,220)),[["deep_whoosh",0,.35],["cash_register","bech",.45],["wrong","badh",.4]]],
["hB",2,VE("r","NAHI NA!",RD),[["vine_boom",.05,.45]],{shake:.1}],
["hB",3,all(bg("p"),H("COMPANY KE PROFIT MEIN","YAHI GALTI",RD,{at:N,at2:"yahi"}),box(["Profit badha","par kaise?"],"Kaam se ya kuch bechkar",DR)),[["wrong","galti",.4]]]];
const BB=[
["bB",0,all(bg("b"),H("MAHINE KI KAMAAI","₹50,000",YL,{at:N,at2:"₹50,000"}),slip([["Salary","₹50,000","₹50,000",DG],["Bike bechi","+ ₹40,000","₹40,000",BL]],850,220)),[SW,["cash_register","₹50,000",.4],["click","₹40,000",.45]]],
["bB",2,all(bg("g"),H("ACCOUNT MEIN AAYE","₹90,000!",GN,{at:N,at2:"₹90,000"}),count(50000,90000,1100,WH,"₹90,000",{dur:.4,z:300,f:v=>"₹"+Math.round(v).toLocaleString("en-IN")})),[["cash_register","₹90,000",.5]]],
["bB",3,all(bg("r"),H("AGLE MAHINE PHIR","₹50,000",RD,{at:N,at2:"₹50,000"}),bars([[310,1,GN,"IS MAHINE","₹90,000",N],[770,5/9,RD,"AGLE MAHINE","₹50,000","₹50,000"]])),[["wrong","₹50,000",.4]]],
["bB",4,all(bg("p"),H("COMPANY MEIN NAAM HAI","EXCEPTIONAL ITEM",YL,{at:N,at2:"exceptional"}),box(["1 baar ka","fayda ya nuksaan"],"Har saal nahi aata",DR)),[["vine_boom","exceptional",.4]]],
["bB",6,all(brd("ipo",940),H("EXAMPLE","PERNOD RICARD INDIA",YL,{at:N,at2:"pernod"})),[SW]],
["bB",7,all(brd("prof",860,{mark:[.86,.7,.13,.09,"₹4,552"]}),H("PICHHLE SAAL KA PROFIT","₹4,552 CRORE",GN,{at:N,at2:"₹4,552"})),[["cash_register","₹4,552",.45]]],
["bB",8,all(brd("sold",940),H("USMEIN JUDA THA","BRAND BECHNE KA FAYDA",RD,{at:N,at2:"brand"})),[["click","brand",.45]]],
["bB",9,all(bg("b"),H("RESULT MEIN DHOONDHO","3 CHEEZEIN",YL,{at:N,at2:"3"}),chips([["1. Exceptional items","pehli",0,1],["2. Usse pehle ka profit","doosri",0,1],["3. Pichhle 3 saal","teesri",0,1]],790,205)),[["click","pehli",.45],["click","doosri",.45],["click","teesri",.45]]],
["bB",13,all(bg("r"),H("WARNA AGLE SAAL PROFIT","GIRA HUA DIKHEGA",RD,{at:N,at2:"gira"}),bars([[310,1,GN,"IS SAAL","1 baar ka fayda juda",N],[770,.42,RD,"AGLE SAAL","wahi kaam","gira"]])),[["wrong","gira",.4],["click","ghabra",.35]]],
["bB",15,all(bg("g"),H("JABKI KAAM","WAISA HI CHAL RAHA",GN,{at:N,at2:"waisa"}),box(["Profit gira?","Pehle wajah dekho"],"Ghabrao mat",DG)),[["right","waisa",.4]]],
["bB",16,all(bg("p"),H("YE REEL US","DOST KO BHEJO",GN,{at:N,at2:"dost"}),box(["Sirf profit dekhkar","share khareedta hai?"],"Usko bhejo",DR)),[["magic_reveal","bhejo",.35]]],
fol("bB",18)];
return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB]}[V];}
