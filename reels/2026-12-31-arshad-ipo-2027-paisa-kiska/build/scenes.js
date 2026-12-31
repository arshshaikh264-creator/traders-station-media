// billionaires' bunkers, claim and proof: the reference's own pictures (never its creator) whole, plus our own cards
export const top=.45,acc="#FFD60A",foot="Khabar 31 Dec 2026 tak. Size aur date badal sakte hain. Education only.",imgs=["av.png",...["list", "zep", "raz", "navi", "coke", "ppe", "per", "quest"].map(k=>"p_"+k+".jpg")],blur=[];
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
["hM",0,all(brd("list",760,{y:930}),H("2027 MEIN AA SAKTE HAIN","7 BADE IPO",YL,{at:N,at2:N,hit:"7"})),[["deep_whoosh",0,0.35],["vine_boom","7",0.45]]],
["hM",1,all(bg("r"),H("KUCH MEIN COMPANY KO","MILEGA ₹0",RD,{at:N,at2:N,hit:"nahi!"}),calp("₹0","COMPANY KO",DR,N,960)),[["wrong","nahi!",0.4]]],
["hM",2,all(bg("p"),H("TOH PAISA JAAYEGA","KISKE PAAS?",YL,{at:N,at2:N,hit:"kiske"}),slip([["Company?","ya",0,WH,BL],["Purane maalik?","kaun","kiske",WH,DR]],850,230)),[["riser",0.02,0.25]]]];
const P_hA=[
["hA",0,all(brd("list",760,{y:930}),H("IPO SE PEHLE POOCHHO","1 SAWAAL",YL,{at:N,at2:N,hit:"1"})),[["deep_whoosh",0,0.35],["vine_boom","1",0.45]]],
["hA",1,all(bg("b"),H("MERA PAISA KISKO","MILEGA?",YL,{at:N,at2:N,hit:"paisa"}),slip([["Naye share","COMPANY KO","company",WH,DG],["Purane share","MAALIK KO","maalik",WH,DR]],850,230)),[["right","company",0.4],["wrong","maalik",0.4]]],
["hA",2,all(brd("raz",960,{y:930}),H("7 BADE NAAMON KA","JAWAAB",GN,{at:N,at2:N,hit:"jawaab"})),[["magic_reveal","jawaab",0.4]]]];
const P_bM=[
["bM",0,all(brd("navi",960,{y:930}),H("1. NAVI","₹3,000 CRORE",GN,{at:N,at2:.12})),[["click","navi!",0.4],["cash_register","3,000",0.4]]],
["bM",1,all(bg("g"),H("SAARE NAYE SHARE","PAISA COMPANY KO",GN,{at:N,at2:.12}),slip([["Company ko","100%","naye",WH,DG],["Purane maalik","0%","company",WH,DR]],850,230)),[["right","company",0.4]]],
["bM",2,all(brd("zep",960,{y:930}),H("2. ZEPTO, NAYE SHARE","₹8,000 CRORE",YL,{at:N,at2:.12})),[["click","zepto!",0.4],["cash_register","8,000",0.4]]],
["bM",3,all(bg("r"),H("PAR YE IPO ABHI","RUKA HUA HAI",RD,{at:N,at2:.12}),stamp("RUKA HUA",DR,"ruka",960)),[["wrong","ruka",0.4]]],
["bM",4,all(brd("raz",960,{y:930}),H("3. RAZORPAY, NAYE SHARE","₹2,700 CRORE",YL,{at:N,at2:.12})),[["click","razorpay!",0.4],["cash_register","2,700",0.4]]],
["bM",5,all(bg("b"),H("BAAKI SHARE BECHENGE","PURANE MAALIK",YL,{at:N,at2:.12}),slip([["Naye share","COMPANY KO",0,WH,DG],["Purane share","MAALIK KO","purane",WH,DR]],850,230)),[["click","purane",0.4]]],
["bM",6,all(brd("quest",960,{y:930}),H("4. QUEST GLOBAL","AADHE SE ZYADA",YL,{at:N,at2:.12})),[["click","quest",0.4],["magic_reveal","aadhe",0.35]]],
["bM",7,all(bg("r"),H("AB WO 3, JINMEIN","COMPANY KO ZERO",RD,{at:N,at2:.12}),calp("₹0","COMPANY KO",DR,.12,960)),[["vine_boom","zero!",0.4]]],
["bM",8,all(brd("coke",960,{y:930}),H("5. COCA-COLA KI","BOTTLING COMPANY",YL,{at:N,at2:.12})),[["click","bottling",0.4]]],
["bM",9,all(brd("per",820,{y:930}),H("6. KHABRON KE MUTABIK","PERNOD RICARD",YL,{at:N,at2:.12})),[["click","pernod",0.4]]],
["bM",10,all(brd("ppe",960,{y:930}),H("7. PHONEPE","₹12,000 CRORE",GN,{at:N,at2:.12})),[["magic_reveal","phonepe!",0.4],["cash_register","12,000",0.4]]],
["bM",11,all(bg("p"),H("IN TEENO MEIN POORA PAISA","BECHNE WALON KO",RD,{at:N,at2:.12}),slip([["Company ko","₹0","teeno",WH,DR],["Bechne wale","POORA","bechne",WH,DG]],850,230)),[["vine_boom","bechne",0.4]]],
["bM",12,all(bg("g"),H("YE GALAT NAHI HAI","BAS PATA HO",GN,{at:N,at2:.12}),stamp("PATA HO",DG,"pata",960)),[["right","pata",0.4]]],
["bM",13,all(bg("b"),H("PAKKI NAHI HAI","KISI KI DATE",YL,{at:N,at2:.12}),calp("?","IPO DATE",DR,.12,960)),[["click","date,",0.4]]],
["bM",14,all(brd("list",760,{y:930}),H("INTEZAAR HAI","KIS IPO KA?",YL,{at:N,at2:.12})),[["click","kis",0.4]]],
["bM",15,all(bg("p"),H("","COMMENT KARO",GN,{at:N,at2:.12}),box(["Kis IPO ka","intezaar hai?"],"Neeche likho",BL)),[]],
fol("bM",16)];
const P_hB=[
["hB",0,all(bg("b"),H("RAMESH KI DUKAAN KA","AADHA HISSA BIKA",YL,{at:N,at2:N,hit:"aadha"}),slip([["Ramesh","50%",0,WH,DG],["Bik gaya","50%",0,WH,DR]],850,230)),[["deep_whoosh",0,0.35],["cash_register","aadha",0.4]]],
["hB",1,all(bg("r"),H("PAR DUKAAN KO MILA","₹0",RD,{at:N,at2:N,hit:"1"}),calp("₹0","DUKAAN KO",DR,N,960)),[["wrong","nahi",0.4]]],
["hB",2,all(brd("coke",960,{y:930}),H("THEEK YAHI HOTA HAI","KAI IPO MEIN",YL,{at:N,at2:N,hit:"kai"})),[["magic_reveal","yahi,",0.35]]]];
const P_bB=[
["bB",0,all(bg("b"),H("RAMESH KA BHAI","AADHA MAALIK",YL,{at:N,at2:.12}),slip([["Ramesh","50%",0.05,WH,DG],["Bhai","50%","bhai,",WH,BL]],850,230)),[["click","bhai,",0.4]]],
["bB",1,all(bg("y"),H("BHAI KA HISSA","TUMHEIN BECHA",YL,{at:N,at2:.12}),slip([["Ramesh","50%",0.05,WH,DG],["Tum","50%","tumhein",WH,BL]],850,230)),[["click","tumhein",0.4]]],
["bB",2,all(bg("r"),H("PAISA GAYA","BHAI KI JEB MEIN",RD,{at:N,at2:.12}),slip([["Bhai ko","POORA","bhai",WH,DG],["Dukaan ko","₹0","dukaan",WH,DR]],850,230)),[["cash_register","jeb",0.4],["wrong","waisi",0.4]]],
["bB",3,all(bg("p"),H("IPO KI BHASHA MEIN","OFFER FOR SALE",YL,{at:N,at2:.12}),box(["OFS","Offer for Sale"],"Paisa bechne wale ko",DR)),[["magic_reveal","offer",0.4]]],
["bB",4,all(bg("b"),H("AB DEKHO","DOOSRA TAREEKA",GN,{at:N,at2:.12}),big("2",1130,YL,"doosra",{z:480})),[["click","doosra",0.4]]],
["bB",5,all(bg("g"),H("DUKAAN NE BECHE","NAYE HISSE",GN,{at:N,at2:.12}),slip([["Purane hisse","wahi",0.05,WH,BL],["Naye hisse","+ JUDE","naye",WH,DG]],850,230)),[["click","naye",0.4]]],
["bB",6,all(bg("g"),H("IS BAAR PAISA AAYA","DUKAAN MEIN",GN,{at:N,at2:.12}),slip([["Bhai ko","₹0",0.05,WH,DR],["Dukaan ko","POORA","dukaan",WH,DG]],850,230)),[["cash_register","dukaan",0.4]]],
["bB",7,all(bg("b"),H("DUKAAN BADHI","US PAISE SE",YL,{at:N,at2:.12}),chips([["Naya fridge","fridge",0,1],["Purana karz utra","karz",0,1]],870,230)),[["click","fridge",0.4],["right","karz",0.4]]],
["bB",8,all(bg("g"),H("ISE KEHTE HAIN","FRESH ISSUE",GN,{at:N,at2:.12}),box(["Fresh","Issue"],"Paisa company ko",DG)),[["magic_reveal","fresh",0.4]]],
["bB",9,all(brd("raz",960,{y:930}),H("IPO KE PAPERS MEIN","3 CHEEZEIN",YL,{at:N,at2:.12})),[["click","3",0.4]]],
["bB",10,all(bg("b"),pg(1),H("1. DEKHO DONO KA","HISSA KITNA?",YL,{at:N,at2:.12}),slip([["Fresh issue","? crore","fresh",WH,DG],["Offer for sale","? crore","offer",WH,DR]],850,230)),[["click","fresh",0.4],["click","offer",0.4]]],
["bB",11,all(bg("y"),pg(2),H("2. SHARE","KAUN BECH RAHA?",YL,{at:N,at2:.12}),chips([["Founder?",0.05,0,1],["Bade investor?","bech",0,1],["Parent company?","raha",0,1]],790,195)),[["click","kaun",0.4]]],
["bB",12,all(bg("g"),pg(3),H("3. COMPANY PAISE KA","KAREGI KYA?",GN,{at:N,at2:.12}),chips([["Naya kaam","us",0,1],["Karz chukaana","paise",0,1],["Ya kuch aur","karegi",0,1]],790,195)),[["click","karegi",0.4]]],
["bB",13,all(brd("list",760,{y:930}),H("AGLE IPO SE PEHLE","SAVE KAR LO",GN,{at:N,at2:.12})),[["magic_reveal","save",0.4]]],
fol("bB",14)];
return{M:[...P_hM,...P_bM],A:[...P_hA,...P_bM],B:[...P_hB,...P_bB]}[V];}