// the reference's own cartoon clips (wf/, its title band painted out), timed to our voice; our own headings, boards and captions
export const top=.34,ho=1,acc="#FFD60A",foot="Past example. Education only, not a tip.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,fit}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",GN="#16A34A",OR="#D97706",SK="#8FA8FF",GL="#36E27B",RR="#FF5A66",YL="#FFD60A",C={cut:1};
// SAFE ZONE: dy slides a clip up so its labels end above the caption; dark() fades what lies under the caption
const LFT=a=>a>19&&a<27.8?-80:a>47&&a<47.9?-40:0,dark=()=>{const g=x.createLinearGradient(0,1286,0,1920);g.addColorStop(0,"rgba(12,15,24,0)");g.addColorStop(.1,"rgba(12,15,24,.84)");g.addColorStop(.3,"rgba(12,15,24,.93)");g.addColorStop(1,"rgba(8,10,16,.97)");x.fillStyle=g;x.fillRect(0,1286,1080,634);};
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900,dy=LFT(a)}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z+dy,1080*z,1920*z);}after&&after(u,d,at);};
const H=(s,b,c,{lt=0,at=0,at2=.1,max=900}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,324,Math.min(54,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(100,fit(b,max));T(b,540,342+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach((g,i)=>{g(u,d,A);i||dark();}),A2=(A,v)=>typeof v=="string"?A(v):v,s1=(w,n="click",v=.45)=>[n,w,v],SW=["swish_zoom",.05,.35];
const fol=(p,n)=>[p,n,(u,d)=>{ref(51.6,51.6+.02,{z1:1})(u,d);dark();card(540,640,960,496,bk(P(u,0,.01)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
// the reference's blank white board, cleaned, for our own text and charts
const X0=374,X1=974,Y0=500,Y1=1285,paper=(u,d)=>{ref(43.4667,43.4667,{z1:1})(u,d);x.fillStyle="#fff";x.beginPath();x.roundRect(X0,Y0,X1-X0,Y1-Y0,10);x.fill();};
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
const DN=pth([[0,100],[4,96],[14,50],[22,75]]),TH=pth([[0,100],[12,55],[20,80],[30,112]]),ZG=pth([[0,70,4],[4,84,4],[8,72,4],[12,95,3],[17,78,4],[20,86,3],[26,52,3],[29,60,3]]),FV=pth([[0,92],[12,70],[16,76],[26,60]]),DY=pth([[0,58],[9,74],[13,67],[24,90],[27,84],[34,104]]),LV=[[0,100,"1"],[1,89.3,"0.786"],[2,80.9,"0.618"],[3,75,"0.5"],[4,69.1,"0.382"],[5,50,"0"]].map(a=>[a[1],a[2]]);
const cmt=(p,n,h,b)=>[p,n,all(ref(47.05,47.8),H(h,b,GN,L({at2:"comment"}))),[],C];
const BM=[
["bM",0,all(ref(8.2,10.2),H("FIBONACCI","PART 2",BL,L({at2:"doosra",max:400}))),[["swish_zoom",.05,.35],["magic_reveal","doosra",.35]],C],
["bM",1,all(ref(11.4,12.6),H("GOLD KA CHART","29 JANUARY",BL,L({at2:"january"}))),[SW,s1("january")],C],
["bM",2,all(ref(12.6,15.4),H("TOP BANA KAREEB","$5,600",GN,L({at2:"$5,600"}))),[["cash_register","$5,600",.45]]],
["bM",3,all(ref(16.0,18.8),H("2 FEBRUARY TAK","$4,400",RD,L({at2:"$4,400"}))),[["deep_whoosh",.05,.3],["vine_boom","$4,400",.35]],C],
["bM",5,all(ref(19.1,19.8),H("CHART PAR LO","FIBONACCI TOOL",SK,{at2:"tool"})),[SW,s1("tool")],C],
["bM",6,all(ref(19.8,21.0),H("UPAR SE NEECHE","KHEENCHO",SK,{at2:"kheencho"})),[s1("upar"),s1("neeche")]],
["bM",8,all(ref(21.0,21.8),H("0.7 AUR 0.786 KE BEECH","EK ZONE",GL,{at:"0.7",at2:"zone"})),[["magic_reveal","zone",.4]],{shake:"zone"}],
["bM",10,all(ref(22.0,24.4),H("2 MARCH, WAPAS ZONE MEIN","$5,300",GL,{at2:"$5,300"})),[SW,["cash_register","$5,300",.4]],C],
["bM",12,all(ref(24.4,25.6),H("AUR WAHIN SE","PALAT GAYA",RR,{at2:"palat"})),[["vine_boom","palat",.4]],{shake:"palat"}],
["bM",13,all(ref(25.6,27.7),H("23 MARCH TAK","$4,100",RR,{at2:"$4,100"})),[["deep_whoosh",.05,.3],["wrong","$4,100",.35]]],
["bM",15,all(ref(28.1,29.7),H("LOG ISE AISE DEKHTE HAIN","BHAAV WAPAS AATA HAI",BL,L({at2:"wapas"}))),[SW,s1("wapas"),["click","ruk",.45]],C],
["bM",18,all(ref(5.1,7.5),H("DHYAAN RAKHO, YE SIRF","EK EXAMPLE HAI",RD,L({at2:.35}))),[["vine_boom","example",.35]],C],
["bM",21,all(pc(TH,45,118,8,31,{zone:[81.5,86],dur:1.8,at:.1,marks:[[30,"ZONE TOOT GAYA",RD,-62,"seedha"]]}),H("KAI BAAR ZONE TODKAR","SEEDHA UPAR",RD,L({at2:.5}))),[["riser",.05,.2],["wrong","seedha",.4]],C],
["bM",23,all(ref(36.1,37.9),H("ISKE BINA MAT LENA","STOP LOSS",RD,L({at2:"stop"}))),[["vine_boom","stop",.35]],C],
["bM",25,all(ref(8.6,10.2),H("AAP CHART PAR","FIBONACCI LAGATE HO?",BL,L({at2:.3}))),[SW],C],
cmt("bM",27,"HAAN YA NAHI","COMMENT KARO"),fol("bM",28)];
const BB=[
["bB",0,all(pc(ZG,45,102,0,30,{dur:1.4,at:0}),H("GALTI 1","GALAT POINT",RD,L({at2:"galat"}))),[["deep_whoosh",0,.3],["wrong","galat",.35]]],
["bB",1,all(pc(ZG,45,102,30,30,{marks:[[4,"TOP?",OR,-60,"top"],[12,"TOP?",OR,-60,"top"],[8,"BOTTOM?",BL,70,"bottom"],[17,"BOTTOM?",BL,70,"bottom"]]}),H("CHHOTE CHHOTE","TOP AUR BOTTOM",OR,L({at2:"top"}))),[s1("top"),s1("bottom")]],
["bB",3,all(pc(ZG,45,102,30,30,{lines:[[84,"",RD],[79,"",RD],[74,"",RD]],lat:"level"}),H("LEVEL APNI","PASAND KA?",RD,L({at2:"pasand"}))),[["wrong","pasand",.4]]],
["bB",5,all(ref(19.8,21.2),H("JO SAAF DIKHTA HO","BADA TOP, BOTTOM",GL,{at:"saaf",at2:"bada"})),[SW,["right","bada",.4]],C],
["bB",7,all(ref(28.1,29.7),H("GALTI 2: SIRF","LEVEL DEKHKAR TRADE",RD,L({at2:"level"}))),[["deep_whoosh",0,.35],["wrong","trade",.35]],C],
["bB",9,all(ref(5.1,7.5),H("LEVEL KA MATLAB","YAHAN DHYAAN DO",BL,L({at2:"yahan"}))),[SW,s1("yahan")],C],
["bB",11,all(ref(36.1,37.9),H("ISKE BAAD","CANDLE KA INTEZAAR",GN,L({at2:"candle"}))),[["right","candle",.4]],C],
["bB",13,all(ref(2.4,4.7),H("GALTI 3","BADA CHART NA DEKHNA",RD,L({at2:"bada"}))),[["deep_whoosh",0,.35],["wrong","bada",.35]],C],
["bB",14,all(pc(FV,52,98,0,27,{dur:1.6}),H("5 MINUTE KA CHART","GIRAAVAT",RD,L({at2:"giraavat"}))),[s1("5"),["click","giraavat",.4]],C],
["bB",15,all(pc(DY,48,110,0,35,{dur:1.8}),H("ROZ WALA CHART","TEZI",GN,L({at2:"tezi"}))),[SW,["right","tezi",.35]],C],
["bB",16,all(pc(TH,45,118,14,31,{zone:[81.5,86],dur:1.2,marks:[[30,"TOOT GAYA",RD,-62,"toot"]]}),H("CHHOTA LEVEL","TOOT JAATA HAI",RD,L({at2:"toot"}))),[["wrong","toot",.4]],{cut:1,shake:"toot"}],
["bB",17,all(ref(34.1,35.9),H("GALTI 4","STOP LOSS NA LAGANA",RD,L({at2:"stop"}))),[["deep_whoosh",0,.35],["vine_boom","stop",.35]],C],
["bB",18,all(ref(8.6,10.2),H("FIBONACCI EK NAAP HAI","BHAVISHYAVAANI NAHI",BL,L({at2:"bhavishyavaani"}))),[["magic_reveal","naap",.35]],C],
["bB",20,all(pc(pth([[0,60,3],[7,80,3],[13,66,3],[20,90,3],[26,74,3],[33,98,3]]),50,104,0,34,{dur:2,lines:[[74,"LEVEL",BL],[85,"LEVEL",BL]],lat:"level"}),H("PURAANE CHART PAR","20 LEVEL DEKHO",BL,L({at2:"20"}))),[SW,s1("20")],C],
["bB",22,all(bd([["LEVEL PAR","RUKA?",GN,"ruka"],["YA PHIR","NAHI RUKA?",RD,"nahi"]]),H("GINO","KITNI BAAR",BL,L({at2:"kitni"}))),[s1("ruka"),["click","nahi",.45]],C],
["bB",24,all(bd([["1","GALAT POINT",RD,0],["2","SIRF LEVEL",OR,.15],["3","CHHOTA CHART",BL,.3],["4","NO STOP LOSS",RD,.45]]),H("AAP KAUN SI","GALTI KARTE HO?",RD,L({at2:"galti"}))),[SW,s1(.45)],C],
cmt("bB",26,"1, 2, 3 YA 4","COMMENT KARO"),fol("bB",27)];
const M100=[0,"₹100",GN,-60,-1],M50=[14,"₹50",RD,64,-1],M75=[22,"₹75",BL,-60,-1],full={N:31,dur:.1};
const BC=[
["bC",0,all(pc(DN,30,118,14,23,{N:31,dur:1.3,marks:[M100,M50]}),H("WAPAS AANE KO KEHTE HAIN","RETRACEMENT",BL,L({at:"wapas",at2:"retracement"}))),[["deep_whoosh",0,.3],["magic_reveal","retracement",.4]]],
["bC",2,all(pc(DN,30,118,0,23,{N:31,dur:3.2,marks:[M100,[14,"₹50 GIRA",RD,64,"gira"],[22,"₹25 WAPAS",BL,-60,"₹25"]]}),H("₹50 GIRA, ₹25 WAPAS","50%",BL,L({at2:"50"}))),[s1("₹50"),s1("₹25"),["magic_reveal","50",.4]],C],
["bC",5,all(pc(DN,30,118,23,23,{...full,marks:[M100,M50],arrows:[[22,75,110,GN,.1],[22,75,38,RD,.3]]}),H("AB YAHAN SE","2 RAASTE",BL,L({at2:"2"}))),[SW,["vine_boom","2",.35]],C],
["bC",6,all(pc(DN,30,118,23,23,{...full,marks:[M100,M50],lines:[[100,"",GN]],lat:.1,arrows:[[22,75,112,GN,"upar"]]}),H("RAASTA 1","₹100 KE UPAR",GN,L({at2:"₹100"}))),[["riser",.05,.2],["right","upar",.4]],C],
["bC",8,all(pc(DN,30,118,23,23,{...full,marks:[M100],lines:[[50,"",RD]],lat:.1,arrows:[[22,75,36,RD,"₹50"]]}),H("RAASTA 2","₹50 KE NEECHE",RD,L({at2:"₹50"}))),[["deep_whoosh",.05,.3],["wrong","₹50",.4]],C],
["bC",10,all(pc(DN,30,118,23,23,{...full,marks:[M100,M50],arrows:[[22,75,110,GN,.1],[22,75,38,RD,.3]]}),H("KAUN SA HOGA?","KOI PAKKA NAHI BATA SAKTA",RD,L({at:"beech",at2:"koi"}))),[["wrong","koi",.4]],C],
["bC",14,all(ref(28.1,29.7),H("ISLIYE DEKHO","3 CHEEZEIN",BL,L({at2:"3"}))),[SW,s1("3")],C],
["bC",15,all(bd([["1. PICHHLE BOTTOM SE","UPAR RUKA?",GN,"pehli"],["2. UPAR JAATE SAMAY","VOLUME BADHA?",BL,"doosri"],["3. GALAT NIKLE TOH","BAHAR KAHAN?",RD,"teesri"]]),H("YE 3","CHECK KARO",BL,L({at:-1,at2:-1}))),[s1("pehli"),s1("doosri"),s1("teesri")],C],
["bC",20,all(ref(36.1,37.9),H("PEHLE SE TAY KARO","KAHAN NIKLOGE",RD,L({at:.05,at2:.2}))),[["vine_boom",.2,.35]],C],
["bC",22,all(pc(DN,30,118,23,23,{...full,marks:[M100,M75]}),H("SIRF SASTA DEKHKAR","MAT KHAREEDO",RD,L({at:"mat",at2:"mat"}))),[["wrong","mat",.45]],{cut:1,shake:"mat"}],
["bC",24,all(pc(DN,30,118,0,23,{N:31,dur:1.6,marks:[M100,M50]}),H("GIRAAVAT = SASTA?","US DOST KO BHEJO",BL,L({at2:"dost"}))),[["magic_reveal","bhejo",.35]],C],
fol("bC",26)];
const HK={
M:[["hM",0,all(ref(.1,2.2),H("MARCH MEIN GOLD","KAHAN SE GIRA?",RD,L({at:-1,at2:"march"}))),[["deep_whoosh",0,.35],s1("march")]],["hM",3,all(ref(5.1,7.5),H("CHART PAR YE","CHHOTA SA ZONE",BL,L({at2:"zone"}))),[["magic_reveal","zone",.35]],C],["hM",4,all(ref(2.4,4.8),H("WAHIN SE GOLD TOOTA","$1,000 SE ZYADA",RD,L({at2:"$1,000"}))),[["vine_boom","$1,000",.4]],{cut:1,shake:"$1,000"}]],
A:[["hA",0,all(ref(22.3,24.4),H("GOLD THA","$5,300",GL,{at:-1,at2:"$5,300"})),[["deep_whoosh",0,.35],["cash_register","$5,300",.4]]],["hA",1,all(ref(25.6,27.7),H("SIRF 3 HAFTE BAAD","$4,100",RR,{at2:"$4,100"})),[["vine_boom","$4,100",.4]],{cut:1,shake:"$4,100"}],["hA",3,all(ref(5.1,7.5),H("LOG JIS ZONE KO DEKHTE HAIN","WAHIN SE PALTA",BL,L({at2:"wahin"}))),[["magic_reveal","wahin",.35]],C]],
B:[["hB",0,all(pc(DN,42,108,23,23,{N:26,dur:.1,lines:LV,lat:.5}),H("FIBONACCI LAGAYA","ITNE SAARE LEVEL!",BL,L({at:-1,at2:"itne"}))),[["deep_whoosh",0,.35],s1("itne")]],["hB",2,all(pc(TH,45,118,8,31,{zone:[81.5,86],dur:1.6}),H("PAR BHAAV","RUKTA KYUN NAHI?",RD,L({at2:"rukta"}))),[["wrong","nahi",.35]],C],["hB",4,all(bd([["","4",RD,0],["","GALTIYAN",RD,"galtiyan"]],{z:330}),H("ZYADATAR LOG","KARTE HAIN",RD,L({at2:"karte"}))),[["vine_boom","4",.4]],{cut:1,shake:"4"}]],
C:[["hC",0,all(pc(DN,30,118,0,15,{N:31,dur:2.2,at:0,marks:[M100,[14,"₹50",RD,64,"₹50"]]}),H("₹100 KA SHARE","₹50 HUA",RD,L({at:-1,at2:"₹50"}))),[["deep_whoosh",0,.35],["wrong","₹50",.35]]],["hC",2,all(pc(DN,30,118,15,23,{N:31,dur:.9,marks:[M100,M50,[22,"₹75",BL,-60,"₹75"]]}),H("PHIR WAPAS","₹75 PAR",BL,L({at2:"₹75"}))),[["cash_register","₹75",.4]]],["hC",3,all(pc(DN,30,118,23,23,{...full,marks:[M100,M50],arrows:[[22,75,110,GN,"upar"],[22,75,38,RD,[2]]]}),H("YAHIN LOG PHANSTE HAIN","AB UPAR JAYEGA?",RD,L({at:"yahin",at2:.2}))),[["riser",.05,.22],["vine_boom","phans",.35]],{shake:"phans"}]]};
return [...HK[V],...(V=="M"||V=="A"?BM:V=="B"?BB:BC)];}
