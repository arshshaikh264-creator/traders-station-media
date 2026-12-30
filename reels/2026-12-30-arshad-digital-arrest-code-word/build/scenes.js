// Digital arrest scam: the reference's own pictures (never its creator) whole, plus our own cards and numbers
export const top=.45,acc="#FFD60A",foot="Khabar 30 Dec 2026 tak. Sirf jaankari ke liye. Education only.",imgs=["av.png",...["jud","ndps","cbi","hin","vs","cop","cpl","wa","n1","n2","n3"].map(k=>"p_"+k+".jpg")],blur=[];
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
const bars=L=>(u,d,A)=>{const F=1240,h=560;x.fillStyle="#ffffff55";x.fillRect(110,F,860,5);for(const[X,v,c,n,t,at]of L){const k=eo(P(u,A2(A,at),.55));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.save();x.shadowColor=c;x.shadowBlur=36;const g=x.createLinearGradient(0,F-H1,0,F);g.addColorStop(0,c);g.addColorStop(1,c+"99");x.fillStyle=g;x.beginPath();x.roundRect(X-125,F-H1,250,H1,[Math.min(22,H1),Math.min(22,H1),0,0]);x.fill();x.restore();T(t,X,F-H1-30,Math.min(72,fit(t,430,"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(54,fit(n,430,"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}};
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
const HM=[
["hM",0,all(bg("r"),H("1 PHONE CALL, AUR","PAISA GAAYAB!",RD,{at:N,at2:N,hit:"gaayab"}),(u,d,A)=>{T("₹4,000",540,1010,Math.min(330,fit("₹4,000",900)),WH,{sc:1+.05*(1-eo(cl(u/.5)))+.06*Math.sin(Math.PI*P(u,A2(A,"₹4,000"),.35)),sh:40});T("CRORE SE ZYADA",540,1150,84,YL,{sh:20});T("2022 se May 2026, sarkari aankde",540,1240,46,WH,{f:"IN",w:800,ls:-.02,sh:14});}),[["deep_whoosh",0,.35],["cash_register","₹4,000",.4],["vine_boom","gaayab",.35]]],
["hM",2,all(brd("cpl",940),H("YE KAL HO SAKTA HAI","MUMMY PAPA KE SAATH",YL,{at:N,at2:N,hit:"mummy"})),[["click","mummy",.45]]],
["hM",3,all(bg("p"),H("BACHANE WALA 1 WORD","AAKHIR MEIN HAI",GN,{at:N,at2:N,hit:"aakhir"}),box(["1 WORD","★ ★ ★ ★ ★"],"Aakhir tak dekho",BL,1)),[["magic_reveal","word",.4]]]];
const HA=[
["hA",0,all(bg("r"),(u,d,A)=>callp("Police?","Video call...")(u+.35,d,A),stamp("CHOR HAI!","#d42222","chor",1130),H("VIDEO CALL PAR","POLICE NAHI, CHOR!",RD,{at:N,at2:N,hit:"chor"})),[["deep_whoosh",0,.35],["vine_boom","chor",.45]]],
["hA",2,all(bg("y"),H("POL KHOLNE WALA 1 SAWAAL","AAKHIR MEIN HAI",YL,{at:N,at2:N,hit:"aakhir"}),big("?",1130,WH,N,{z:430})),[["click","sawaal",.4]]]];
const BM=[
["bM",0,all(bg("b"),H("PAPA AKELE HAIN, AUR AAYI","ANJAAN CALL",YL,{at:N,at2:"anjaan"}),callp("Anjaan Number","Incoming call...")),[SW,["click","anjaan",.45]]],
["bM",1,all(sw("phir",brd("cop",690,{y:905}),brd("jud",740,{y:905})),stamp("NAKLI","#d42222","judge",1185),H("PEHLE POLICE WALA","PHIR JUDGE!",YL,{at:N,at2:"judge"})),[["click","police",.4],["vine_boom","judge",.35]]],
["bM",2,all(brd("cbi",940),H("DARANE KE LIYE LETE HAIN","KANOON KA NAAM",RD,{at:N,at2:"kanoon"})),[["click","kanoon",.4]]],
["bM",3,all(brd("vs",740,{y:905}),stamp("NAKLI","#d42222","kuch",1185),H("PHIR KEHTA HAI","ABHI KUCH NAHI BIGDA",YL,{at:N,at2:"abhi"})),[["click","kuch",.4]]],
["bM",4,all(bg("p"),H("PHIR WO KEHTA HAI","BAS 2 KAAM KARO",YL,{at:N,at2:"bas"}),chips([["Kamre mein band ho jaao","kamre",DR],["Kisi ko mat bataana","kisi",DR]],860,230)),[["click","kamre",.45],["click","kisi",.45]]],
["bM",5,VE("r","ASLI JAAL",RD),[["vine_boom","jaal",.45]]],
["bM",6,all(brd("hin",940),H("AKELA AUR DARA HUA INSAAN","PAISE BHEJ DETA HAI",RD,{at:N,at2:"paise"})),[["cash_register","paise",.4]]],
["bM",7,all(brd("n3",940),H("ISE KEHTE HAIN","DIGITAL ARREST",YL,{at:N,at2:"digital"})),[["click","digital",.4]]],
["bM",8,all(bg("g"),H("SACH YE HAI, KANOON MEIN","AISA KUCH NAHI!",GN,{at:N,at2:"koi"}),box(["Digital arrest","Hota hi nahi!"],"Kanoon mein ye shabd hi nahi hai",DR)),[["magic_reveal","sach",.35],["vine_boom","nahi",.35]]],
["bM",9,all(bg("r"),H("VIDEO CALL PAR GIRAFTAARI","KOI NAHI KARTA",RD,{at:N,at2:"video"}),chips([["Asli police","police",0,0],["Asli judge","judge",0,0],["Asli bank wala","bank",0,0]],790,205)),[["click","police",.4],["click","judge",.4],["click","bank",.4]]],
["bM",10,all(brd("wa",860,{y:905}),H("AISI CALL AAYE, TOH","PHONE KAAT DO",GN,{at:N,at2:"kaat"})),[["click","kaat",.45]]],
["bM",11,all(bg("g"),H("GHAR WALON KO BATAAO, AUR","TURANT CALL KARO",GN,{at:N,at2:"turant"}),big("1930",1080,YL,"1930",{z:400}),line("cybercrime.gov.in",1210,WH,"1930",72)),[["cash_register","1930",.4]]],
["bM",12,all(bg("p"),H("AAJ HI TAY KARO, 1 SECRET","CODE WORD",YL,{at:N,at2:"code"}),box(["Ghar ka code word","★ ★ ★ ★ ★"],"Sirf ghar walon ko pata ho",BL)),[["magic_reveal","code",.4]]],
["bM",13,all(bg("b"),H("MUSEEBAT WALI CALL? PEHLE","WO WORD POOCHHO",YL,{at:N,at2:"wo"}),chips([["Word bata diya","koi",0,1],["Word nahi pata: thag hai","pehle",0,0]],860,230)),[["click","koi",.4],["wrong","pehle",.35]]],
["bM",14,all(brd("n1",940),H("TUMHARE GHAR MEIN KABHI","AISI CALL AAYI?",YL,{at:N,at2:"aisi"})),[["click","aisi",.4]]],
["bM",15,all(bg("p"),H("","COMMENT KARO",GN,{at:N,at2:.02}),box(["Aisi call aayi hai?","Haan ya nahi"],"Neeche likho",BL)),[]],
fol("bM",16)];
const HB=[
["hB",0,all(bg("g"),H("1 JAN SE, THAGI KI CHHOTI RAKAM","85% TAK WAAPAS",GN,{at:N,at2:N,hit:"waapas"}),(u,d,A)=>T("85%",540,1080,400,WH,{sc:1+.05*(1-eo(cl(u/.5))),sh:40}),(u,d,A)=>T("1 January 2027 se, RBI ka niyam",540,1210,50,WH,{f:"IN",w:800,ls:-.02,sh:14})),[["deep_whoosh",0,.35],["cash_register","85%",.45]]],
["hB",3,all(bg("r"),H("PAR 1 SHART HAI, JO","AAKHIR MEIN HAI",RD,{at:N,at2:N,hit:"aakhir"}),big("?",1130,WH,N,{z:430})),[["vine_boom","shart",.4]]]];
const BB=[
["bB",0,all(bg("p"),H("THAGI HOTI HAI","2 TARAH SE",YL,{at:N,at2:"2"}),chips([["1. Jaankaari churakar",.5,0,0],["2. Tumhein darakar","darakar",0,0]],860,230)),[SW,["click","jaankaari",.45],["click","darakar",.45]]],
["bB",3,all(bg("g"),H("RBI KE NAYE NIYAM MEIN","DONO FRAUD HAIN",GN,{at:N,at2:"dono"}),box(["Churakar ya darakar","Dono fraud hain"],"RBI ka 24 June 2026 ka aadesh",DG)),[["right","dono",.4]]],
["bB",4,all(bg("g"),H("NUKSAAN ₹50,000 TAK, TOH","85% TAK WAAPAS",GN,{at:N,at2:.2}),ring(85,"WAAPAS","nuksaan ka hissa",GN,.3)),[["click","₹50,000",.4],["cash_register","85%",.45]]],
["bB",6,all(bg("y"),H("PAR ZYADA SE ZYADA","₹25,000",YL,{at:N,at2:.15}),count(0,25000,1100,WH,.2,{dur:.6,z:300,f:v=>"₹"+Math.round(v).toLocaleString("en-IN")})),[["cash_register","₹25,000",.45]]],
["bB",7,VE("r","SIRF 1 BAAR",RD),[["vine_boom","1",.4]]],
["bB",8,all(bg("r"),H("BADI RAKAM KE LIYE","YE NIYAM NAHI",RD,{at:N,at2:"niyam"}),box(["₹50,000 se upar?","Ye niyam nahi"],"Bade nuksaan par alag baat",DR)),[["click","niyam",.4]]],
["bB",9,all(bg("p"),H("SUPREME COURT NE KAHA","BHARPAAI HO",GN,{at:N,at2:.3}),box(["Bank ki laaparvahi?","Toh bharpaai ho"],"Supreme Court, 29 October 2026",DG)),[["vine_boom","supreme",.35],["right","bharpaai",.4]]],
["bB",11,all(bg("b"),H("SAMBHAALKAR RAKHO","3 SABOOT",YL,{at:N,at2:.1}),chips([["Screenshot","screenshot",0,1],["Phone number","phone",0,1],["Transaction ki jaankaari","transaction",0,1]],790,205)),[["click","screenshot",.45],["click","phone",.45],["click","transaction",.45]]],
["bB",12,all(bg("b"),H("SHART: SHIKAYAT KARO","5 DIN KE ANDAR",YL,{at:N,at2:.1}),big("5 DIN",780,WH,.15,{z:230}),chips([["Apne bank mein","bank",0,1],["1930 par bhi","1930",0,1]],930,196)),[["click","5",.4],["click","bank",.45],["click","1930",.45]]],
["bB",14,all(brd("cpl",940),H("SHARM KE MAARE LOG","DER KAR DETE HAIN",RD,{at:N,at2:"der"})),[["wrong","der",.35]]],
["bB",15,all(brd("hin",940),H("YE REEL BHEJO APNE","FAMILY GROUP MEIN",GN,{at:N,at2:"family"})),[["magic_reveal","family",.35]]],
fol("bB",16)];
return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB]}[V];}
