// the reference's own cartoon clips (wf/, its title band painted out), timed to our voice; our own headings, boards and captions
export const top=.34,ho=1,acc="#FFD60A",foot="Education only. Examples, not a tip.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,fit}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",GN="#16A34A",OR="#D97706",SK="#8FA8FF",GL="#36E27B",RR="#FF5A66",YL="#FFD60A",C={cut:1};
// SAFE ZONE: dy slides a clip up so its labels end above the caption; dark() fades what lies under the caption
const LFT=a=>a==48.9?-90:a>39&&a<43?-100:a==27.2?-80:0,dark=()=>{const g=x.createLinearGradient(0,1286,0,1920);g.addColorStop(0,"rgba(12,15,24,0)");g.addColorStop(.1,"rgba(12,15,24,.84)");g.addColorStop(.3,"rgba(12,15,24,.93)");g.addColorStop(1,"rgba(8,10,16,.97)");x.fillStyle=g;x.fillRect(0,1286,1080,634);};
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900,dy=LFT(a)}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z+dy,1080*z,1920*z);}after&&after(u,d,at);};
const H=(s,b,c,{lt=0,at=0,at2=.1,max=900}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,324,Math.min(54,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(100,fit(b,max));T(b,540,342+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach((g,i)=>{g(u,d,A);i||dark();}),A2=(A,v)=>typeof v=="string"?A(v):v,s1=(w,n="click",v=.45)=>[n,w,v],SW=["swish_zoom",.05,.35];
const fol=(p,n)=>[p,n,(u,d)=>{ref(53.6,53.6+.02,{z1:1})(u,d);dark();card(540,640,960,496,bk(P(u,0,.01)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
// the reference's blank white board, cleaned, for our own text and charts
const X0=346,X1=942,Y0=500,Y1=1285,paper=(u,d)=>{ref(36.0,36.0+.02,{z1:1})(u,d);x.fillStyle="#fff";x.beginPath();x.roundRect(X0,Y0,X1-X0,Y1-Y0,10);x.fill();};
// rows: [small text, big text, colour, when]
const bd=(R,o={})=>(u,d,A)=>{paper(u,d);const h=(Y1-Y0)/R.length,M=(X0+X1)/2,W=X1-X0-50;R.forEach(([s,b,c,at],i)=>{const q=P(u,A2(A,at),.24);if(i){x.fillStyle="#e3e7ef";x.fillRect(X0+30,Y0+h*i-2,W-10,4);}if(q<=0)return;const y=Y0+h*(i+.5),z=Math.min(o.z||118,h*.42,fit(b,W));if(s)T(s,M,y-z*.42,Math.min(50,h*.2,fit(s,W,"IN",900)),"#5a6478",{f:"IN",w:900,a:cl(q*2)});T(b,M,y+z*(s?.62:.36),z,c,{sc:mix(1.35,1,eo(q)),a:cl(q*3)});});};
// our own candle chart: key points -> candles; zone, labels at a candle
const pth=k=>{const v=[];for(let j=1;j<k.length;j++)for(let i=k[j-1][0];i<k[j][0];i++){const t=(i-k[j-1][0])/(k[j][0]-k[j-1][0]);v.push(mix(k[j-1][1],k[j][1],t)+(i==k[j-1][0]?0:(k[j][2]??1.6)*Math.sin(i*2.3+j)));}v.push(k[k.length-1][1]);return v;};
const pc=(c,lo,hi,n0,n1,o={})=>(u,d,A)=>{paper(u,d);const n=n0+(n1-n0)*P(u,A2(A,o.at??.05),o.dur||1.2),W=(X1-X0-110)/(o.N||c.length),px=i=>X0+24+(i+.5)*W,py=v=>mix(Y1-90,Y0+100,(v-lo)/(hi-lo));
x.save();x.beginPath();x.rect(X0,Y0,X1-X0,Y1-Y0);x.clip();x.strokeStyle="#eceff4";x.lineWidth=2;for(let g=1;g<6;g++){const y=mix(Y0,Y1,g/6);x.beginPath();x.moveTo(X0,y);x.lineTo(X1,y);x.stroke();}
if(o.zone){const q=P(u,A2(A,o.zat??-1),.3);x.globalAlpha=q;x.fillStyle="rgba(37,87,232,.28)";x.fillRect(X0,py(o.zone[1]),(X1-X0)*q,py(o.zone[0])-py(o.zone[1]));x.strokeStyle=BL;x.lineWidth=5;for(const v of o.zone){x.beginPath();x.moveTo(X0,py(v));x.lineTo(X0+(X1-X0)*q,py(v));x.stroke();}x.globalAlpha=1;}
if(o.lines)o.lines.forEach(([v,t,col],i)=>{const q=P(u,A2(A,o.lat??.1)+i*.12,.25);if(q<=0)return;x.strokeStyle=col||BL;x.lineWidth=5;x.beginPath();x.moveTo(X0,py(v));x.lineTo(X0+(X1-X0)*q,py(v));x.stroke();if(t)T(t,X1-14,py(v)-10,34,col||BL,{f:"IN",w:900,al:"right"});});
for(let i=0;i<Math.min(n,c.length);i++){const a=cl(n-i),p=i?c[i-1]:c[0]-1,v=mix(p,c[i],a),up=v>=p,y1=py(Math.max(p,v)),y2=py(Math.min(p,v)),k=o.wk||10;x.fillStyle=x.strokeStyle=up?"#0f8a66":"#e0263f";x.lineWidth=4;x.beginPath();x.moveTo(px(i),y1-k);x.lineTo(px(i),y2+k);x.stroke();x.fillRect(px(i)-W*.36,y1,W*.72,Math.max(7,y2-y1));}
T("EXAMPLE CHART",X0+18,Y0+44,32,"#8a94a6",{f:"IN",w:900,al:"left"});
(o.marks||[]).forEach(([i,t,col,dy,at])=>{const q=P(u,A2(A,at??0),.25);if(q<=0||n<i)return;x.save();x.font="900 46px IN";const w=x.measureText(t).width+34,bx=Math.min(Math.max(px(i),X0+w/2+10),X1-w/2-10);x.translate(bx,py(c[i])+dy);const k=bk(q);x.scale(k,k);x.fillStyle=col;x.beginPath();x.roundRect(-w/2,-36,w,72,14);x.fill();T(t,0,16,46,WH,{f:"IN",w:900});x.restore();});
(o.arrows||[]).forEach(([i,v0,v1,col,at])=>{const q=eo(P(u,A2(A,at),.4));if(q<=0)return;const xa=px(i),ya=py(v0),xb=X1-50,yb=mix(ya,py(v1),q),xe=mix(xa,xb,q),g=Math.atan2(yb-ya,xe-xa);x.strokeStyle=x.fillStyle=col;x.lineWidth=14;x.lineCap="round";x.setLineDash([26,22]);x.beginPath();x.moveTo(xa,ya);x.lineTo(xe,yb);x.stroke();x.setLineDash([]);x.save();x.translate(xe,yb);x.rotate(g);x.beginPath();x.moveTo(30,0);x.lineTo(-18,-28);x.lineTo(-18,28);x.fill();x.restore();});x.restore();};
const L=o=>({lt:1,...o});
const pill=(t,X,Y,c,at)=>(u,d,A)=>{const q=P(u,A2(A,at),.25);if(q<=0)return;x.save();x.translate(X,Y);const k=bk(q);x.scale(k,k);x.font="900 60px IN";const w=x.measureText(t).width+44;x.fillStyle=WH;x.beginPath();x.roundRect(-w/2,-46,w,92,18);x.fill();T(t,0,21,60,c,{f:"IN",w:900});x.restore();};
const BM=[
["bM",0,all(ref(22.0,23),H("MAAN LO","EK COMPANY HAI",SK,{at2:"company"})),[SW,s1("company")],C],
["bM",1,all(ref(23.05,24.6),H("COMPANY KI KEEMAT","₹10 LAKH",GL,{at2:"₹10"})),[["cash_register","₹10",.45]]],
["bM",2,all(ref(24.9,26.5),H("BARABAR HISSE","10,000",SK,{at2:"10,000"})),[["magic_reveal","10,000",.35]]],
["bM",3,all(ref(27.2,28.9),H("EK HISSA","₹100 KA",GL,{at2:"₹100"})),[["cash_register","₹100",.4]]],
["bM",4,all(ref(20.2,21.65),H("ISI HISSE KO KEHTE HAIN","SHARE",BL,L({at2:"share"}))),[SW,["vine_boom","share",.35]],C],
["bM",5,all(ref(30.1,32.2),H("AAPNE LIYE","100 SHARE",BL,L({at2:"100"}))),[["riser",.05,.2],s1("100")],C],
["bM",7,all(ref(32.6,34.6),H("COMPANY KA","1% AAPKA",GN,L({at2:"1"}))),[["magic_reveal","1",.4]]],
["bM",8,all(ref(35.0,35.9),H("FAAYDA","2 TAREEKE SE",BL,L({at2:"2"}))),[SW,s1("2")],C],
["bM",9,all(ref(36.1,38.9),H("KAAM BADHA, TOH","₹100 SE ₹150",GN,L({at2:"₹150"}))),[["cash_register","₹150",.45]],C],
["bM",11,all(ref(39.3,41.9),H("COMPANY KE","PROFIT MEIN SE",GN,L({at2:"profit"}))),[SW,s1("profit")],C],
["bM",13,all(ref(42.2,43.8),H("ISE KEHTE HAIN","DIVIDEND",BL,L({at2:"dividend"}))),[["magic_reveal","dividend",.4]]],
["bM",14,all(ref(44.1,44.8),H("AB WO","RISK SUNO",RR,{at2:"risk"})),[["deep_whoosh",0,.35],["vine_boom","risk",.35]],C],
["bM",15,all(ref(44.8,45.5),H("KAAM KHARAAB HUA, TOH","₹100 SE ₹50",RR,{at2:"₹50"}),pill("₹50",900,1190,RD,"₹50")),[["wrong","₹50",.4]]],
["bM",17,all(ref(47.2,48.7),H("KOI PAISA WAPAS","NAHI DEGA",RD,L({at2:"nahi"}))),[["wrong","nahi",.45]],{cut:1,shake:"nahi"}],
["bM",18,all(ref(48.9,49.6),H("SHARE LENE SE PEHLE","3 CHEEZEIN",BL,L({at2:"3"}))),[SW,s1("3")],C],
["bM",19,all(bd([["1. KAAM","KARTI KYA HAI?",BL,0],["2. PROFIT","KAMATI HAI?",GN,"profit"],["3. KARZ","KITNA HAI?",RD,"karz"]]),H("PEHLE","YE 3 DEKHO",BL,L({at:-1,at2:-1}))),[s1(.1),s1("profit"),s1("karz")],C],
["bM",22,all(ref(14.2,16.9),H("ASLI COMPANIES MEIN","KARODON SHARE",SK,{at:"asli",at2:"karodon"})),[SW,s1("karodon")],C],
["bM",24,all(ref(20.2,21.65),H("100 SHARE LEKAR","CHHOTE SE MAALIK",BL,L({at2:"chhote"}))),[s1("chhote")],C],
["bM",26,all(ref(.4,2.6),H("AAPKA PEHLA SHARE","KAUN SA THA?",BL,L({at2:"kaun"}))),[SW,["magic_reveal","kaun",.35]],C],
["bM",27,all(ref(2.6,2.85),H("SHARE KA NAAM","COMMENT KARO",GN,L({at2:"comment"}))),[],C],
fol("bM",28)];
const BB=[
["bB",0,all(bd([["COMPANY A · EK SHARE","₹10",BL,"₹10"],["KUL SHARE","100 CRORE",INK,"100"],["POORI COMPANY","₹1,000 CR",GN,"₹1,000"]]),H("SASTA SHARE?","COMPANY A",BL,L({at2:.1}))),[["deep_whoosh",0,.3],s1("₹10"),s1("100"),["cash_register","₹1,000",.45]]],
["bB",4,all(bd([["COMPANY B · EK SHARE","₹10,000",RD,"₹10,000"],["KUL SHARE","1 LAKH",INK,"1"],["POORI COMPANY","₹100 CR",OR,"₹100"]]),H("MEHNGA SHARE?","COMPANY B",RD,L({at2:.1}))),[SW,s1("₹10,000"),s1("1"),["cash_register","₹100",.45]],C],
["bB",7,all(ref(9.1,10.9),H("₹10 WALI COMPANY","10 GUNA BADI",GN,L({at2:"10"}))),[["vine_boom","10",.35]],C],
["bB",9,all(bd([["EK SHARE KA BHAAV","₹10",BL,0],["× KUL SHARE","100 CRORE",INK,.35],["= MARKET CAP","₹1,000 CR",GN,"market"]]),H("POORI COMPANY KI KEEMAT","MARKET CAP",GN,L({at2:"market"}))),[SW,["magic_reveal","market",.35]],C],
["bB",10,all(ref(19.1,19.9),H("SASTA YA MEHNGA?","KAISE PATA CHALE",BL,L({at2:"kaise"}))),[["riser",.05,.2]],C],
["bB",11,all(ref(39.9,41.9),H("EK SHARE PAR","KITNA KAMATI HAI?",GN,L({at2:"kitna"}))),[SW,s1("kitna")],C],
["bB",13,all(bd([["SHARE KA BHAAV","₹10",BL,"₹10"],["SAAL KI KAMAAI","10 PAISE",RD,"10"],["₹1 KI KAMAAI KE LIYE","₹100",RD,"₹100"]]),H("COMPANY A","₹10 KA SHARE",BL,L({at2:.1}))),[SW,s1("10"),["wrong","₹100",.4]],C],
["bB",17,all(bd([["SHARE KA BHAAV","₹10,000",BL,"₹10,000"],["SAAL KI KAMAAI","₹500",GN,"₹500"],["₹1 KI KAMAAI KE LIYE","SIRF ₹20",GN,"₹20"]]),H("COMPANY B","₹10,000 KA SHARE",OR,L({at2:.1}))),[SW,s1("₹500"),["cash_register","₹20",.45]],C],
["bB",21,all(bd([["COMPANY A","PE 100",RD,0],["COMPANY B","PE 20",GN,.3]]),H("BHAAV ÷ KAMAAI","PE RATIO",BL,L({at2:"pe"}))),[["magic_reveal","pe",.4]],C],
["bB",22,all(ref(47.2,48.7),H("KAM PE HAMESHA","ACHHA NAHI",RD,L({at2:"achha"}))),[["wrong","achha",.4]],C],
["bB",24,all(ref(44.1,45.5),H("KAI BAAR COMPANY MEIN","HI DIKKAT",RR,{at2:"dikkat"})),[["deep_whoosh",.05,.3]],C],
["bB",25,all(ref(48.9,49.9),H("SIRF BHAAV NAHI","POORI COMPANY DEKHO",BL,L({at2:"poori"}))),[SW,["right","poori",.4]],C],
["bB",27,all(ref(.4,2.6),H("SIRF SASTA DEKHKAR","SHARE LIYA HAI?",BL,L({at2:"share"}))),[SW],C],
["bB",29,all(ref(2.6,2.85),H("HAAN YA NAHI","COMMENT KARO",GN,L({at2:"comment"}))),[],C],
fol("bB",30)];
const BC=[
["bC",0,all(ref(19.1,19.9),H("SHARE KE LIYE","3 ACCOUNT",BL,L({at2:"3"}))),[["deep_whoosh",0,.3],s1("3")]],
["bC",1,all(bd([["1. BANK","AAPKA PAISA",GN,"bank"],["2. TRADING","ORDER JAATA HAI",BL,"trading"],["3. DEMAT","SHARE YAHAN",OR,"demat"]]),H("TEEN","ALAG ACCOUNT",BL,L({at:-1,at2:-1}))),[s1("bank"),s1("trading"),["magic_reveal","demat",.35]],C],
["bC",4,all(ref(17.1,18.35),H("DEMAT DIKHTA HAI","BROKER APP MEIN",SK,{at2:"broker"})),[SW,s1("broker")],C],
["bC",5,all(ref(20.2,21.65),H("PAR SHARE HOTE HAIN","DEPOSITORY KE PAAS",BL,L({at2:"depository"}))),[["riser",.05,.2],["vine_boom","depository",.35]],C],
["bC",6,all(bd([["DEPOSITORY 1","NSDL",BL,"nsdl"],["DEPOSITORY 2","CDSL",GN,"cdsl"]]),H("BHARAT MEIN","SIRF 2 HAIN",BL,L({at2:"2"}))),[s1("nsdl"),s1("cdsl")],C],
["bC",8,all(ref(20.2,21.65),H("BROKER APP BAND?","SHARE AAPKE HI",GN,L({at2:[1.6]}))),[["wrong","band",.35],["right",1.6,.4]],C],
["bC",10,all(ref(14.2,16.9),H("LE JA SAKTE HO","DOOSRE BROKER PAR",SK,{at2:"doosre"})),[SW,s1("doosre")],C],
["bC",11,all(bd([["KAAM 1","SHARE MILAO",BL,.1],["KAAM 2","NOMINEE JODO",OR,.5]]),H("AAJ HI KARO","2 KAAM",BL,L({at2:"2"}))),[["vine_boom","2",.35]],C],
["bC",12,all(bd([["EMAIL PAR AATA HAI","STATEMENT",BL,"statement"],["APP AUR STATEMENT","MATCH KARO",GN,[3]]]),H("KAAM 1","SHARE MATCH KARO",GN,L({at2:.1}))),[SW,s1("statement"),["right",3,.4]],C],
["bC",16,all(bd([["DEMAT ACCOUNT MEIN","NOMINEE",OR,"nominee"],["GHAR WAALON KO","AASAANI",GN,"ghar"]]),H("KAAM 2","NOMINEE JODO",OR,L({at2:"nominee"}))),[SW,["right","nominee",.4]],C],
["bC",18,all(bd([["OTP","MAT BATAO",RD,"otp"],["PASSWORD","MAT BATAO",RD,"password"]]),H("OTP AUR PASSWORD","KISI KO NAHI",RD,L({at2:"mat"}))),[["wrong","mat",.45]],{cut:1,shake:"mat"}],
["bC",21,all(ref(12.1,13.5),H("NAYA DEMAT KHOLA HAI?","US DOST KO BHEJO",BL,L({at2:"dost"}))),[["magic_reveal","bhejo",.35]],C],
fol("bC",23)];
const HK={
M:[["hM",0,all(ref(3.35,4.8),H("SUBAH SE","RAAT TAK",BL,L({at:-1,at2:"raat"}))),[["deep_whoosh",0,.35]]],["hM",1,all(ref(5.0,7.8),H("JIN COMPANIES KA","SAAMAAN LETE HO",BL,L({at2:"saamaan"}))),[s1("saamaan")],C],["hM",2,all(ref(11.0,11.8),H("KYA AAP UNKE","MAALIK BAN SAKTE HO?",BL,L({at2:"maalik"}))),[["riser",.05,.22]],C],["hM",3,all(ref(12.0,13.5),H("HAAN!","BAN SAKTE HO",GN,L({at2:.25}))),[["magic_reveal",.25,.4]],{shake:.25}],["hM",4,all(ref(17.1,18.35),H("LAAKHON RUPAYE","NAHI CHAHIYE",GL,{at2:"nahi"})),[SW,["cash_register","nahi",.4]],C],["hM",5,all(ref(44.1,45.5),H("PAR ISMEIN","EK RISK HAI",RR,{at2:"risk"})),[["vine_boom","risk",.4]],{cut:1,shake:"risk"}]],
A:[["hA",0,all(ref(5.0,7.4),H("TOOTHPASTE, SAABUN","SAB UNKA",BL,L({at:-1,at2:"saabun"}))),[["deep_whoosh",0,.35],s1("saabun")]],["hA",1,all(ref(39.9,41.9),H("AUR HAR BAAR","PAISA AAPKA!",RD,L({at2:"paisa"}))),[["cash_register","paisa",.45]],C],["hA",2,all(ref(11.0,11.8),H("USI COMPANY KE","MAALIK?",BL,L({at:"pata",at2:"pata"}))),[["riser",.05,.22]],C],["hA",3,all(ref(12.0,13.5),H("CHHOTE SE MAALIK","AAP BHI!",GN,L({at2:"maalik"}))),[["magic_reveal","maalik",.4]],{shake:"maalik"}]],
B:[["hB",0,all(bd([["SASTA?","₹10",GN,-1],["MEHNGA?","₹10,000",RD,"₹10,000"]],{z:170}),H("KAUN SA SHARE","SASTA HAI?",BL,L({at:-1,at2:-1}))),[["deep_whoosh",0,.35],s1("₹10,000")]],["hB",2,all(ref(19.1,19.9),H("AGAR YAHI SOCHTE HO","TOH RUKO!",RD,L({at2:[1.2]}))),[["wrong",1.2,.35]],C],["hB",4,all(ref(9.1,10.9),H("YE HISAAB","ULTA HO SAKTA HAI",RD,L({at2:"ulta"}))),[["vine_boom","ulta",.4]],{cut:1,shake:"ulta"}]],
C:[["hC",0,all(ref(47.2,48.7),H("KAL BROKER APP","BAND HO GAYA?",RD,L({at:-1,at2:"band"}))),[["deep_whoosh",0,.35],["wrong","band",.35]]],["hC",1,all(ref(30.1,32.2),H("TOH KYA SAARE SHARE BHI","CHALE JAYENGE?",RD,L({at2:"chale"}))),[["vine_boom","chale",.4]],{cut:1,shake:"chale"}],["hC",2,all(ref(20.2,21.65),H("PEHLE SAMJHO","SHARE KAHAN RAKHE HAIN",BL,L({at2:[1.2]}))),[["riser",.05,.22]],C]]};
return [...HK[V],...(V=="M"||V=="A"?BM:V=="B"?BB:BC)];}
