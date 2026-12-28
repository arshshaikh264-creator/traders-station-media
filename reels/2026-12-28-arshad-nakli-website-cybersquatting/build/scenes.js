// the reference's own cartoon clips (wf/, its caption band painted out), timed to our voice; our own headings, cards and captions
export const top=.34,acc="#FFD60A",foot="Awareness only. Official helpline 1930",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,rows,fit,tick}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#16A34A",C={cut:1};
// clip a..b seconds of the reference; hold = part of the scene used; z zoom about (cx,cy)
// whole picture a little smaller, its own edge colours carried outwards, so words at the very edge are not cut
const soft=(f,z)=>(u,d,at)=>{f(u,d,at);const c=x.canvas,m=x.getTransform(),o=soft.c||(soft.c=document.createElement("canvas"));o.width=c.width;o.height=c.height;const g=o.getContext("2d");g.drawImage(c,0,0);const e=o.e||(o.e=document.createElement("canvas"));e.width=2;e.height=c.height;e.getContext("2d").drawImage(c,0,0,3,c.height,0,0,2,c.height);const W=c.width,Hh=c.height,q=g.createLinearGradient(0,0,W,0);g.globalCompositeOperation="destination-in";q.addColorStop(0,"rgba(0,0,0,0)");q.addColorStop(.006,"#000");q.addColorStop(.994,"#000");q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.fillRect(0,0,W,Hh);x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(o.e,0,0,2,Hh,0,0,W,Hh);x.drawImage(o,W*(1-z)/2,Hh*.45*(1-z),W*z,Hh*z);x.restore();};
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z,1080*z,1920*z);}after&&after(u,d,at);};
// heading in the band above the drawing: small line, big line
const H=(s,b,c,{lt=0,at=0,at2=.1,max=880}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,268,Math.min(62,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(178,fit(b,max));T(b,540,300+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const EMPTY=[38.55,38.8],GR="#36E27B",MON=[17.9,18.3];
const num=(s,X,Y,z,c,q)=>{if(q>0)T(s,X,Y,z,c,{sc:mix(1.6,1,eo(q)),a:cl(q*3)});};
const say=(l1,l2,c,t1,t2)=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v;card(640,760,780,430,P(u,w(t1),.25),{},()=>{T(l1,0,-70,Math.min(78,fit(l1,690,"IN",900)),INK,{f:"IN",w:900,ls:-.03});const q=P(u,w(t2),.22);if(q>0){const z=Math.min(230,fit(l2,680));T(l2,0,60+z*.42,z,c,{sc:mix(1.5,1,eo(q)),a:cl(q*3)});}});};
const fol=(p,n)=>[p,n,(u,d)=>{ref(60.7,61.3)(u,d);card(540,640,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const grid=(v,on)=>(u,d,A)=>{const w=u-(typeof on=="string"?A(on):on);for(let i=0;i<100;i++){const q=P(w,i*.006,.1);if(q>0){x.globalAlpha=q;x.fillStyle="#f7b515";x.beginPath();x.roundRect(200+(i%10)*70,560+Math.floor(i/10)*52,60,42,8);x.fill();x.globalAlpha=1;}}};

const RR="#FF5A66",L={lt:1};
// a clean page in the reference's own light grey, for our own examples
const page=(u,d)=>{const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,"#ced1d9");g.addColorStop(.3,"#eef0f5");g.addColorStop(.7,"#eef0f5");g.addColorStop(1,"#bfc3cd");x.fillStyle=g;x.fillRect(0,0,1080,1920);x.strokeStyle="rgba(120,130,160,.13)";x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.roundRect(-120+i*340,560+((i*173)%360),260,330,40);x.stroke();}};
const w_=(A,v)=>typeof v=="string"?A(v):v;
// address bar: parts [text, colour, box?]; lock on the left
const bar=(Y,parts,at,{z=62,ok,h=150,lock=1}={})=>(u,d,A)=>{const q=P(u,w_(A,at),.25);if(q<=0)return;card(540,Y,920,h,q,{r:h/2,b:ok===undefined?null:ok?GN:RD},()=>{x.font=`800 ${z}px IN`;const W=parts.map(p=>x.measureText(p[0]).width),tw=W.reduce((a,b)=>a+b,0),k=Math.min(1,(lock?730:800)/tw);let X=lock?-345:-tw*k/2;if(lock){x.strokeStyle="#5b6478";x.lineWidth=8;x.beginPath();x.arc(-398,-10,15,Math.PI,0);x.stroke();x.fillStyle="#5b6478";x.beginPath();x.roundRect(-421,-10,46,36,8);x.fill();}
 parts.forEach((p,i)=>{const g=p[2]===undefined?0:P(u,w_(A,p[2]),.22);if(g>0){x.globalAlpha=g;x.fillStyle=p[3]||"#ffe08a";x.beginPath();x.roundRect(X-6,-z*.62,W[i]*k+12,z*1.24,14);x.fill();x.globalAlpha=1;}T(p[0],X,z*.36,z*k,p[1]||INK,{f:"IN",w:800,al:"left"});X+=W[i]*k;});});};
const tag=(s,X,Y,z,b,f,at,rot=0)=>(u,d,A)=>K.pill(s,X,Y,z,b,f,P(u,w_(A,at),.24),rot);
// small app-like row: icon mark, two lines
const row=(Y,a,b,c,at,mk)=>(u,d,A)=>{const q=P(u,w_(A,at),.25);if(q<=0)return;card(540,Y,900,170,q,{r:36},()=>{x.fillStyle=c;x.beginPath();x.arc(-350,0,54,0,7);x.fill();T(mk,-350,24,66,WH,{f:"IN",w:900});T(a,-268,b?-8:22,58,INK,{f:"IN",w:900,al:"left",ls:-.03});if(b)T(b,-268,52,42,"#5b6478",{f:"IN",w:700,al:"left"});});};
const p1930=(a=52.45,b=53.2)=>(u,d,A)=>{ref(a,b,{z1:1})(u,d);const f=30*mix(a,b,cl(u/(d*.94)));if(f>1566){x.fillStyle="#1a0a14";x.fillRect(478,852,124,36);T("CALL",540,883,34,"#FF5A66",{f:"IN",w:900});}};
const BM=[
["bM",0,all(ref(7.3,8.0),H("JAANA PEHCHAANA","LOGO YA NAAM?",BL,{lt:1,at2:"logo"})),[["deep_whoosh",0,.3],["click","logo",.45]]],
["bM",2,all(ref(9.2,10.8),H("DEKHKAR","PAYMENT MAT KARO",RD,{lt:1,at2:"payment"})),[["wrong","mat",.45]],{cut:1,shake:"mat"}],
["bM",3,all(ref(12.1,14.8),H("NAKLI WEBSITE BHI","ASLI JAISI DIKHTI HAI",BL,{lt:1,at2:"asli"})),[["swish_zoom",.05,.3],["click","asli",.45]]],
["bM",5,all(soft(ref(15.75,16.08,{z1:1}),.95),H("ASLI JAISA","WEB ADDRESS",RR,{at:"asli",at2:"web"})),[["riser",.1,.2],["click","web",.45],["vine_boom","cybersquatting",.35]],{shake:"cybersquatting"}],
["bM",8,all(ref(17.2,18.1),H("GRAAHAK KA","PAISA KHATRE MEIN",RR,{at2:"paisa"})),[["wrong","paisa",.4]],C],
["bM",9,all(ref(19.0,20.1),H("AUR BUSINESS KA","BHAROSA BHI",YL,{at2:"bharosa"})),[["deep_whoosh",.05,.3],["vine_boom","dono",.3]]],
["bM",11,all(ref(20.9,22.3),H("PAYMENT SE PEHLE","DHYAAN SE CHECK",GR,{at2:"dhyaan"})),[["click","web",.45],["click","payment",.4],["right","check",.4]]],
["bM",14,all(ref(28.95,30.1),H("AB SARKAAR BHI","SOCH RAHI HAI",BL,{lt:1,at2:"soch"})),[["magic_reveal","sarkaar",.35]]],
["bM",16,all(ref(23.4,24.6,{fill:.7}),H("24 DEC 2026 · IT MANTRALAYA","ONLINE SAFETY",BL,{lt:1,at2:"online"})),[["camera_shutter","24",.45],["click","online",.45]]],
["bM",19,all(ref(24.2,25.0),H("JAARI KIYA","CONSULTATION PAPER",BL,{lt:1,at:"jaari",at2:"consultation"})),[["swish_zoom","consultation",.35]],C],
["bM",20,all(ref(31.5,32.9),H("JAANCH AUR ACTION","KE SUJHAAV",GN,{lt:1,at:"jaanch",at2:"sujhaav"})),[["click","jaanch",.45],["click","action",.45]]],
["bM",22,all(ref(36.2,37.5),H("DHYAAN DO!","YE KAANOON NAHI HAI",RD,{lt:1,at2:"kaanoon"})),[["vine_boom","nahi",.4]],{shake:"nahi"}],
["bM",24,all(ref(38.6,40.2),H("FAISLE SE PEHLE","LOGON KI RAAY",BL,{lt:1,at2:"logon"})),[["swish_zoom","logon",.35],["click","raay",.45]]],
["bM",26,all(ref(48.5,49.9),H("APNI RAAY BHEJO","31 JANUARY TAK",BL,{lt:1,at2:"31"})),[["click","31",.45],["click","bhej",.5]]],
["bM",29,all(p1930(),H("FRAUD HO JAAYE TOH","CALL 1930",RR,{at2:"1930"})),[["riser",.05,.2],["vine_boom","1930",.4]],{shake:"1930"}],
["bM",31,all(ref(53.85,54.65),H("YA REPORT KARO","CYBERCRIME.GOV.IN",GR,{at2:"cybercrime"})),[["keyboard_typing",.1,.35],["click","report",.5]]],
["bM",33,all(ref(12.3,14.8),H("AAPNE KABHI","NAKLI WEBSITE DEKHI?",RD,{lt:1,at2:"nakli"})),[["swish_zoom",.05,.3],["click","comment",.6]]],
["bM",35,all(ref(59.25,60.0),H("PEHLE VERIFY","PHIR PAY",GN,{lt:1,at:"verify",at2:"phir"})),[["right","verify",.45],["cash_register","pay",.4]]],
fol("bM",37)];
const BB=[
["bB",0,all(page,H("1. WEB ADDRESS KA","HAR AKSHAR PADHO",BL,{lt:1,at2:"har"}),bar(860,[["exampleshop.com"]],.15),(u,d,A)=>{const q=P(u,A("akshar"),.3);if(q>0){x.strokeStyle=BL;x.lineWidth=16;const X=mix(260,800,cl((u-A("akshar"))/1.1));x.beginPath();x.arc(X,860,95*q,0,7);x.stroke();x.beginPath();x.moveTo(X+68,928);x.lineTo(X+140,1000);x.stroke();}}),[["click",.05,.5],["swish_zoom","akshar",.35]]],
["bB",2,all(page,H("0 KO O","1 KO L",RD,{lt:1,at:0,at2:"1"}),bar(660,[["examplesh"],["0",RD,"0","#ffd0d3"],["p.com"]],.05,{ok:0}),tag("O nahi, ZERO hai",540,800,52,RD,WH,"0"),bar(980,[["examp"],["1",RD,"1","#ffd0d3"],["ebank.in"]],"1",{ok:0}),tag("L nahi, EK hai",540,1120,52,RD,WH,"L")),[["wrong","O",.45],["wrong","L",.45]],{shake:"L"}],
["bB",4,all(page,H("2. DEKHO","ASLI NAAM",GN,{lt:1,at2:"asli"}),bar(760,[["www."],["examplebank",GN,"theek","#c9f2d8"],[".com",BL,".com"]],.1,{ok:1}),tag(".com ya .in se THEEK PEHLE",540,930,54,GN,WH,"theek")),[["click",".com",.5],["right","theek",.45]]],
["bB",7,all(page,H("USSE PEHLE KUCH BHI HO","US PAR MAT JAO",RD,{lt:1,at2:"us"}),bar(720,[["examplebank.","#9aa1b3"],["offer-pay",RD,"likha","#ffd0d3"],[".xyz","#9aa1b3"]],.05,{ok:0,z:54}),(u,d,A)=>{const q=P(u,A("mat"),.3);if(q>0){x.strokeStyle=RD;x.lineWidth=12;x.beginPath();x.moveTo(195,720);x.lineTo(mix(195,560,q),720);x.stroke();}},tag("ASLI NAAM: offer-pay",540,890,58,RD,WH,"likha"),tag("BANK NAHI HAI!",540,1040,66,INK,WH,"mat",-.03)),[["click","likha",.45],["wrong","mat",.45]],C],
["bB",9,all(ref(8.9,9.5),H("3. TAALE KA","NISHAAN",BL,{lt:1,at2:"nishaan"})),[["magic_reveal","nishaan",.35]]],
["bB",10,all(ref(9.6,10.8),H("TAALA = WEBSITE ASLI?","BILKUL NAHI!",RD,{lt:1,at2:"bilkul"})),[["wrong","bilkul",.45]],{cut:1,shake:"bilkul"}],
["bB",12,all(ref(12.3,14.6),H("TAALA TOH HOTA HAI","NAKLI PAR BHI",RD,{lt:1,at2:"nakli"})),[["vine_boom","nakli",.35]]],
["bB",13,all(page,H("4. MESSAGE KE LINK PAR","CLICK MAT KARO",RD,{lt:1,at2:"click"}),(u,d,A)=>card(540,820,860,430,P(u,.1,.25),{r:46},()=>{T("Unknown number",-380,-140,46,"#5b6478",{f:"IN",w:700,al:"left"});T("Aapka account band ho",-380,-50,62,INK,{f:"IN",w:800,al:"left",ls:-.03});T("jaayega! Abhi pay karein:",-380,24,62,INK,{f:"IN",w:800,al:"left",ls:-.03});T("bank-kyc-help.xyz",-380,130,64,BL,{f:"IN",w:800,al:"left",ls:-.02});}),(u,d,A)=>K.cross(540,820,430,P(u,A("mat"),.3))),[["click","link",.5],["wrong","mat",.45]],{shake:"mat"}],
["bB",15,all(ref(53.85,54.65),H("KHUD LIKHKAR KHOLO","YA OFFICIAL APP",GR,{at:"khud",at2:"official"})),[["keyboard_typing",.05,.4],["right","official",.45]]],
["bB",17,all(ref(4.9,6.4),H("5. PAYMENT SE PEHLE","NAAM PADHO",BL,{lt:1,at2:"naam"})),[["click","payment",.45],["swish_zoom","naam",.35]]],
["bB",19,all(page,H("DIKHNA CHAHIYE","COMPANY KA NAAM",GN,{lt:1,at:"dikhna",at2:0}),row(740,"Example Shop Pvt Ltd","Paying to · company",GN,.1,"✓"),row(980,"Unknown person","Paying to · koi anjaan",RD,"kisi","✕")),[["right","company",.45],["wrong","anjaan",.45]]],
["bB",21,all(ref(17.2,18.1),H("KUCH BHI AJEEB LAGE","WAHIN RUK JAO",RR,{at2:"wahin"})),[["riser",.05,.22],["vine_boom","ruk",.4]],{shake:"ruk"}],
["bB",23,all(ref(60.7,61.3),H("OFFER CHALA JAAYEGA","PAISA BACHEGA",GN,{lt:1,at2:"paisa"})),[["swish_zoom",.05,.3],["cash_register","bachega",.4]]],
["bB",25,all(ref(41.3,41.95),H("SAVE KARO","GHAR MEIN BHEJO",BL,{lt:1,at2:"ghar"})),[["click",.05,.55],["magic_reveal","bhejo",.35]]],
fol("bB",27)];
const BC=[
["bC",0,all(p1930(),H("1. SABSE PEHLE","CALL 1930",RR,{at2:"1930"})),[["riser",.05,.2],["vine_boom","1930",.4]],{shake:"1930"}],
["bC",2,all(ref(53.85,54.65),H("SARKAAR KI","CYBER HELPLINE",YL,{at2:"cyber"})),[["click","cyber",.45]],C],
["bC",4,all(p1930(52.7,53.2),H("JITNI JALDI CALL","UTNA ZYADA CHANCE",GR,{at2:"paisa"})),[["swish_zoom","jaldi",.35],["cash_register","chance",.35]],C],
["bC",6,all(page,H("2. APNE BANK KO BATAO","BLOCK KARWAO",RD,{lt:1,at2:"block"}),row(740,"Debit / Credit card","Turant block",RD,"card","✕"),row(960,"UPI","Turant block",RD,"upi","✕")),[["click","card",.45],["click","upi",.45],["wrong","block",.4]]],
["bC",9,all(page,H("3. TURANT BADLO","PASSWORD AUR PIN",BL,{lt:1,at2:"password"}),(u,d,A)=>card(540,760,820,190,P(u,.1,.25),{r:40},()=>{for(let i=0;i<8;i++){x.fillStyle=INK;x.beginPath();x.arc(-280+i*80,0,20*P(u,A("password")+i*.05,.1),0,7);x.fill();}}),(u,d,A)=>card(540,990,560,190,P(u,A("pin"),.25),{r:40},()=>{for(let i=0;i<4;i++){x.fillStyle=BL;x.beginPath();x.arc(-150+i*100,0,24*P(u,A("pin")+.1+i*.06,.1),0,7);x.fill();}}),tag("JO WAHAN DAALA, WO SAB",540,1190,56,RD,WH,"jo")),[["keyboard_typing","password",.4],["click","pin",.45],["click","jo",.45]]],
["bC",12,all(page,H("4. SABOOT","BACHAO",GN,{lt:1,at:0,at2:"bachao"}),row(680,"Website ka screenshot","",GN,"website","1"),row(890,"Payment ka screenshot","",GN,"payment","2"),row(1100,"Transaction number","",GN,"transaction","3")),[["camera_shutter","website",.45],["camera_shutter","payment",.45],["click","transaction",.5]]],
["bC",16,all(ref(53.85,54.65),H("5. COMPLAINT LIKHO","CYBERCRIME.GOV.IN",GR,{at2:"cybercrime"})),[["keyboard_typing",.1,.35],["click","complaint",.5]]],
["bC",18,all(ref(55.95,56.35),H("SAMBHAALKAR RAKHO","COMPLAINT NUMBER",BL,{lt:1,at:"sambhaalkar",at2:0})),[["click","number",.45],["right","rakho",.4]]],
["bC",20,all(ref(17.0,18.0),H("EK AUR DHOKHE SE","BACHO!",RR,{at2:"bacho"})),[["riser",.05,.25],["vine_boom","bacho",.4]],{shake:"bacho"}],
["bC",21,all(ref(19.0,20.1),H("“PAISE DO, HUM","REFUND DILA DENGE”",YL,{at:"paise",at2:"refund"})),[["click",.05,.5],["riser","refund",.2]]],
["bC",23,all(ref(17.4,18.1),H("YE BHI","FRAUD HAI!",RR,{at2:"fraud"})),[["wrong","fraud",.5]],{cut:1,shake:"fraud"}],
["bC",24,all(ref(60.7,61.3),H("SARKAARI HELPLINE","PAISE NAHI MAANGTI",GN,{lt:1,at2:"refund"})),[["click","helpline",.4],["right","nahi",.45]]],
["bC",26,all(p1930(52.7,53.2),H("1930 NUMBER","PEHLE SE PATA THA?",YL,{at:"1930",at2:"pehle"})),[["swish_zoom",.05,.3],["click","comment",.6]]],
["bC",29,all(ref(41.3,41.95),H("ISE AAGE BHEJO","PAISA BACH SAKTA HAI",GN,{lt:1,at2:"paisa"})),[["swish_zoom","bhejo",.35],["cash_register","paisa",.35]]],
fol("bC",31)];
const HK={
M:[["hM",0,all(ref(.9,4.2),H("INVESTMENT SE PEHLE","RESEARCH KARTE HO?",BL,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["click","research",.45]]],["hM",2,all(ref(5.0,6.4),H("ONLINE PAYMENT SE PEHLE","VERIFICATION",GN,{lt:1,at2:"verification"})),[["swish_zoom",.05,.35],["right","verification",.45]]]],
A:[["hA",0,all(ref(12.1,13.2),H("LOGO ASLI, NAAM ASLI","SAB ASLI?",GN,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["right","logo",.4],["right","naam",.4]]],["hA",2,all(ref(17.0,18.1),H("BAS WEBSITE NAKLI","PAISA GAAYAB!",RR,{at:-1,at2:"paisa"})),[["wrong","nakli",.45],["vine_boom","gaayab",.4]],{cut:1,shake:"gaayab"}]],
B:[["hB",0,all(ref(13.0,14.8),H("WEBSITE ASLI HAI","YA NAKLI?",RD,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["riser","nakli",.22]]],["hB",1,all(ref(5.0,6.4),H("PAYMENT SE PEHLE","5 CHEEZEIN DEKHO",BL,{lt:1,at2:"5"})),[["vine_boom","5",.4]]]],
C:[["hC",0,all(ref(17.0,18.1),H("NAKLI WEBSITE PAR","PAISE CHALE GAYE?",RR,{at:-1,at2:-1})),[["deep_whoosh",0,.4],["wrong","gaye",.4]]],["hC",2,all(p1930(),H("GHABRAO MAT!","AGLA 1 GHANTA",YL,{at2:"agla"})),[["magic_reveal","ghabrao",.35],["vine_boom","1",.35]]]]};
return [...HK[V],...(V=="M"||V=="A"?BM:V=="B"?BB:BC)];}
