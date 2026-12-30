// the reference's own cartoon clips (wf/, its title band painted out), timed to our voice; our own headings, boards and captions
export const top=.34,ho=1,acc="#FFD60A",foot="Education only. Misaal ke numbers, salaah nahi.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,fit,tick}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",GN="#16A34A",OR="#D97706",SK="#8FA8FF",GL="#36E27B",RR="#FF5A66",YL="#FFD60A",C={cut:1};
// SAFE ZONE: UP lifts our own boards above the caption; dark() fades what lies under the caption
const UP=(f,v=60)=>(u,d,A)=>{x.save();x.translate(0,-v);f(u,d,A);x.restore();},LFT=a=>0,dark=()=>{const g=x.createLinearGradient(0,1286,0,1920);g.addColorStop(0,"rgba(6,9,18,0)");g.addColorStop(.1,"rgba(6,9,18,.8)");g.addColorStop(1,"rgba(6,9,18,.95)");x.fillStyle=g;x.fillRect(0,1286,1080,634);};
// a light shade behind the heading, on every scene
const shade=()=>{const g=x.createLinearGradient(0,0,0,600);g.addColorStop(0,"rgba(4,7,14,.55)");g.addColorStop(.72,"rgba(4,7,14,.6)");g.addColorStop(1,"rgba(4,7,14,0)");x.fillStyle=g;x.fillRect(0,0,1080,600);};
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900,dy=LFT(a)}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z+dy,1080*z,1920*z);}after&&after(u,d,at);};
const tsh=()=>{const g=x.createLinearGradient(0,0,0,760);g.addColorStop(0,"rgba(4,7,14,.86)");g.addColorStop(.62,"rgba(4,7,14,.74)");g.addColorStop(1,"rgba(4,7,14,0)");x.fillStyle=g;x.fillRect(0,0,1080,760);};
const H=(s,b,c,{lt=0,at=0,at2=.1,max=900}={})=>(u,d,A)=>{const w=v=>A2(A,v),p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,324,Math.min(56,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(112,fit(b,max));T(b,540,342+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach((g,i)=>{g(u,d,A);if(!i){dark();shade();}}),A2=(A,v)=>typeof v=="string"?A(v):Array.isArray(v)?v[0]:v,s1=(w,n="click",v=.45)=>[n,w,v],SW=["swish_zoom",.05,.35];
const fol=(p,n)=>[p,n,(u,d)=>{ref(33.5,33.5+.02,{z1:1})(u,d);dark();card(540,640,960,496,bk(P(u,0,.01)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const L=o=>({lt:1,...o}),N=-1;
// a still of the reference, darkened, as the ground for our own numbers
const dim=(t,a=.62)=>(u,d)=>{ref(t,t+.02,{z1:1.05})(u,d);x.fillStyle=`rgba(6,9,18,${a})`;x.fillRect(0,0,1080,1920);};
const big=(s,y,c,at,{max=940,z=330}={})=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,max)),c,{sc:mix(1.5,1,eo(q)),a:cl(q*3),sh:34});};
const chips=(R,y0,dy=200)=>(u,d,A)=>R.forEach((r,i)=>card(540,y0+i*dy,920,164,P(u,A2(A,r[1]),.24),{r:36,fill:r[2]||"#fff"},()=>{tick(-370,0,46,!!r[3]);T(r[0],-290,24,Math.min(66,fit(r[0],690,"IN",900)),r[2]?WH:INK,{f:"IN",w:900,al:"left",ls:-.03});}));
const bars=(R,F=1240,h=560,w=250)=>UP((u,d,A)=>{x.fillStyle="#ffffff66";x.fillRect(90,F,900,5);for(const[X,v,c,n,t,at]of R){const k=eo(P(u,A2(A,at),.5));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.fillStyle=c;x.beginPath();x.roundRect(X-w/2,F-H1,w,H1,[16,16,0,0]);x.fill();T(t,X,F-H1-26,Math.min(72,fit(t,w+(w<200?14:180),"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(54,fit(n,w+(w<200?14:180),"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}});

// gold coins with H and T, and the sixth one with ?
const coins=(R,y=900,r=88)=>UP((u,d,A)=>R.forEach(([t,at],i)=>{const n=R.length,q=P(u,A2(A,at),.22);if(q<=0)return;const k=bk(q),X=540+(i-(n-1)/2)*(n>1?Math.min(Math.max(172,r*2.08),940/n):0);x.save();x.translate(X,y);x.scale(k,k);x.fillStyle="#8a5a00";x.beginPath();x.arc(0,10,r,0,7);x.fill();const g=x.createLinearGradient(-r,-r,r,r);g.addColorStop(0,"#FFE68A");g.addColorStop(.5,"#FFC52E");g.addColorStop(1,"#C98500");x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.strokeStyle="#A86E00";x.lineWidth=r*.07;x.beginPath();x.arc(0,0,r*.76,0,7);x.stroke();T(t,0,r*.36,r*1.05,"#5b3a00",{f:"IN",w:900});x.restore();}));
const HM=[
["hM",0,all(ref(0,2.2),H("SAAL 1913","MONTE CARLO",YL,{at:N,at2:"monte"})),[["deep_whoosh",0,.35]]],
["hM",1,all(ref(3.75,4.9),tsh,H("BALL AAYI","BLACK PAR",WH,{at2:"black"})),[SW,["click","black",.5]],C],
["hM",2,all(ref(6.0,6.9),H("PHIR","BLACK, BLACK",WH,{at2:"black"})),[["click","black",.45]],C],
["hM",3,all(ref(7.0,7.9),H("LAGATAAR","15 BAAR BLACK",YL,{at2:"15"})),[["vine_boom","15",.4]],{cut:1,shake:"15"}],
["hM",4,all(ref(8.0,8.9),H("SABKO LAGA, AB TOH","RED PAKKA!",RR,{at2:"red"})),[SW,["riser",.05,.2]],C],
["hM",5,all(ref(40.0,43.2),H("YAHI GALTI AAP","CHART PAR KARTE HO",YL,{at2:"chart"})),[["vine_boom","chart",.4]],{shake:"chart"}]];
const HA=[
["hA",0,all(ref(40.0,43.2),H("ITNA GIR GAYA","AB TOH UPAR JAYEGA!",GL,{at:N,at2:"ab"})),[["deep_whoosh",0,.35]]],
["hA",1,all(ref(44.3,46.4),H("YE SOCHKAR","BUY KIYA HAI?",YL,{at2:"buy"})),[["click","buy",.5]],C],
["hA",2,all(ref(0,2.2),H("TOH SUNO","1913 KI EK RAAT",YL,{at2:"1913"})),[SW,["riser",.05,.2]],C],
["hA",3,all(ref(6.0,7.9),H("CASINO MEIN","15 BAAR BLACK",WH,{at2:"15"})),[["vine_boom","15",.4]],{cut:1,shake:"15"}]];
const BM=[
["bM",0,all(ref(13.0,14.9),H("SABNE LAGAYA PAISA","RED PAR",RR,{at2:"red"})),[["cash_register","paisa",.4]],C],
["bM",1,all(ref(14.75,15.9),tsh,H("AUR AAYA","PHIR BLACK",WH,{at2:"black"})),[["click","black",.5]],C],
["bM",2,all(ref(16.0,17.8),H("UNHONE LAGAYA AUR","BADA PAISA",YL,{at2:"bada"})),[["cash_register","bada",.4]],C],
["bM",3,all(ref(21.7,22.7),H("AUR AAYA","PHIR BLACK!",WH,{at2:"black"})),[["vine_boom","black",.4]],{cut:1,shake:"black"}],
["bM",4,all(ref(23.0,24.9),H("US RAAT LAGATAAR","26 BAAR BLACK",YL,{at2:"26"})),[SW,["click","26",.5]],C],
["bM",5,all(ref(25.0,27.9),H("LOG GANWA CHUKE THE","LAAKHON",RR,{at2:"laakhon"})),[["wrong","laakhon",.4]],C],
["bM",6,all(ref(28.0,28.9),H("DIKKAT","KYA THI?",YL,{at2:.15})),[["riser",.05,.2]],C],
["bM",7,all(ref(29.0,31.9),tsh,H("BALL KO PICHLA","YAAD NAHI REHTA",YL,{at2:"yaad"})),[SW,["click","yaad",.4]],C],
["bM",9,all(ref(32.0,33.9),H("HAR BAAR CHANCE","WAHI REHTA HAI",GL,{at2:"wahi"})),[["right","wahi",.4]],C],
["bM",10,all(ref(37.0,38.9),H("AAP BOLOGE, MAIN TOH","CASINO JAATA HI NAHI",YL,{at2:"casino"})),[SW],C],
["bM",11,all(ref(39.0,39.9),H("","SACH MEIN?",RR,{at2:.05})),[["vine_boom",.1,.4]],{cut:1,shake:.1}],
["bM",12,all(ref(40.0,42.4),H("3 DIN SE GIR RAHA HAI","GOLD",YL,{at2:"gold"})),[SW,["click","3",.4]],C],
["bM",13,all(ref(42.5,43.9),H("ITNA GIR GAYA","AB TOH UPAR JAYEGA",GL,{at2:"itna"})),[["riser",.05,.2]],C],
["bM",15,all(ref(44.0,45.8),H("AUR AAP","BUY KAR LETE HO",YL,{at2:"buy"})),[["click","buy",.5]],C],
["bM",16,all(ref(46.0,47.4),H("PHIR GIRA TOH","AUR BADA LOT",YL,{at2:"bada"})),[["cash_register","bada",.35]],C],
["bM",17,all(ref(47.5,48.9),H("PHIR GIRA TOH","USSE BHI BADA",RR,{at2:"usse"})),[["wrong","usse",.4]],C],
["bM",18,all(ref(49.0,51.9),H("TABLE KI JAGAH CHART","WAHI CASINO HAI",YL,{at2:"casino"})),[["vine_boom","casino",.4]],{cut:1,shake:"casino"}],
["bM",20,all(ref(52.0,55.5),H("BAHUT GIR CHUKA, ISLIYE","UPAR NAHI JAATA",RR,{at2:"upar"})),[SW,["wrong","nahi",.35]],C],
["bM",22,all(ref(60.0,60.9),H("AGLI BUY SE PEHLE","KHUD SE POOCHHO",YL,{at2:"khud"})),[["click","khud",.4]],C],
["bM",23,all(ref(61.6,62.6),H("MERE PAAS","SETUP HAI?",GL,{at2:"setup"})),[["right","setup",.4]],C],
["bM",24,all(ref(63.8,65.7),H("YA MAIN BHI","RED KE INTEZAAR MEIN?",RR,{at2:"red"})),[["riser",.05,.2]],C],
fol("bM",26)];
const HB=[
["hB",0,all(ref(46.0,46.9),H("LOSS HUA TOH","LOT DOUBLE",YL,{at:N,at2:"lot"})),[["deep_whoosh",0,.35],["click","lot",.5]]],
["hB",1,all(ref(47.0,48.9),H("PHIR LOSS, TOH","PHIR DOUBLE!",RR,{at2:"double"})),[["wrong","loss",.4],["click","double",.5]],C],
["hB",2,all(ref(34.0,36.9),H("EK JEET MEIN","SAB WAPAS?",GL,{at2:"sab"})),[["cash_register","sab",.4]],C],
["hB",3,all(ref(28.0,28.9),H("PAR ZARA","YE HISAAB DEKHO",YL,{at2:"hisaab"})),[["vine_boom","hisaab",.35]],C]];
const BR=[[180,.09,"₹1,000","1"],[360,.18,"₹2,000","2"],[540,.32,"₹4,000","3"],[720,.6,"₹8,000","4"],[900,1,"₹16,000","5"]],lad=at=>bars(BR.map(([X,v,t,n],i)=>[X,v,RD,"HAAR "+n,t,at[i]]),1250,520,160);
const BB=[
["bB",0,all(ref(13.0,14.9),H("PEHLA LOSS","₹1,000",YL,{at2:"₹1,000"})),[["click","₹1,000",.45]],C],
["bB",1,all(ref(16.0,17.9),H("PHIR LAGAYE","₹2,000 BHI GAYE",RR,{at2:"₹2,000"})),[["wrong","gaye",.4]],C],
["bB",2,all(dim(26.5),H("HAR BAAR","DOUBLE",YL,{at2:.1}),lad([N,N,"₹4,000","₹8,000","₹16,000"])),[SW,["click","₹4,000",.45],["click","₹8,000",.45],["click","₹16,000",.5]],C],
["bB",4,all(ref(25.0,27.9),H("SIRF 5 HAAR MEIN","₹31,000 GAYE",RR,{at2:"₹31,000"})),[["vine_boom","₹31,000",.4]],{cut:1,shake:"₹31,000"}],
["bB",5,all(dim(17.5),H("CHHATHI BAAR LAGANE HAIN","₹32,000",YL,{at2:"₹32,000"}),bars([[310,1,RD,"LAGAYE","₹32,000","₹32,000"],[770,.06,GN,"KAMAANA","₹1,000",[2.4]]])),[SW,["click","₹32,000",.45],["wrong",2.5,.35]],C],
["bB",7,all(ref(37.0,38.9),H("AAP BOLOGE, 5 HAAR","LAGATAAR KAHAN?",YL,{at2:"lagataar"})),[SW],C],
["bB",8,all(ref(32.0,33.9),H("MAAN LO JEET KA CHANCE","AADHA HAI",YL,{at2:"aadha"})),[["click","aadha",.4]],C],
["bB",9,all(ref(29.0,31.9),tsh,H("100 TRADE MEIN CHANCE","KAREEB 80%",RR,{at2:"80%"})),[["riser",.05,.2],["vine_boom","80%",.4]],{cut:1,shake:"80%"}],
["bB",11,all(ref(60.0,60.9),H("LOSS KE BAAD","LOT MAT BADHAO",RR,{at2:"lot"})),[["wrong","mat",.4]],C],
["bB",12,all(ref(61.6,62.6),H("HAR TRADE MEIN","RISK EK JAISA",GL,{at2:"risk"})),[["right","risk",.4]],C],
["bB",13,all(dim(26.5),H("WAHI 5 HAAR","SIRF ₹5,000",GL,{at2:"₹5,000"}),bars([[310,1,RD,"HAR BAAR DOUBLE","₹31,000",.1],[770,.16,GN,"RISK EK JAISA","₹5,000","₹5,000"]])),[SW,["cash_register","₹5,000",.4]],C],
["bB",15,all(ref(37.9,38.9),H("EK DIN MEIN 2 HAAR","TOH RUK JAO",YL,{at2:"ruk"})),[["click","2",.4],["wrong","ruk",.35]],C],
["bB",16,all(ref(46.0,48.9),H("AAPNE KABHI","LOT DOUBLE KIYA?",YL,{at2:"lot"})),[["riser",.05,.2]],C],
fol("bB",18)];
const H5=[["H",.05],["H",.25],["H",.45],["H",.65],["H",.85]];
const HC=[
["hC",0,all(dim(33.5,.55),H("LAGATAAR 5 BAAR","HEAD AAYA",YL,{at:N,at2:"head"}),coins(H5)),[["deep_whoosh",0,.35],["click",.3,.4],["click",.7,.4]]],
["hC",1,all(dim(33.5,.55),H("CHHATHI BAAR TAIL KA","CHANCE KITNA?",YL,{at2:"chance"}),coins([["?",.05]],950,210)),[["vine_boom","chance",.35]],C],
["hC",2,all(ref(28.0,28.9),H("AADHE SE ZYADA","BOLA?",YL,{at2:"zyada"})),[SW],C],
["hC",3,all(ref(62.0,65.5),H("YAHI SOCH TRADING MEIN","LOSS KARAATI HAI",RR,{at2:"loss"})),[["wrong","loss",.4]],{cut:1,shake:"loss"}]];
const BC=[
["bC",0,all(dim(33.5,.55),H("SAHI JAWAAB","50%",GL,{at2:"50%"}),coins([["H",.05],["T",.2]],1000,170)),[SW,["right","50%",.45]],C],
["bC",1,all(ref(29.0,31.9),tsh,H("SIKKE KO PICHLA","YAAD NAHI REHTA",YL,{at2:"yaad"})),[["click","yaad",.4]],C],
["bC",2,all(ref(10.0,11.9),H("HAMARA DIMAAG DHOONDHTA HAI","PATTERN",YL,{at2:"pattern"})),[SW],C],
["bC",3,all(ref(40.0,41.0),H("TRADING MEIN","3 JAGAH",YL,{at2:"3"})),[["click","3",.45]],C],
["bC",4,all(ref(52.0,55.5),H("5 LAAL CANDLE, TOH","AB HARI AAYEGI?",GL,{at2:"ab"})),[["wrong","hari",.35]],C],
["bC",5,all(ref(25.0,27.9),H("4 TRADE HAARE, TOH","JEET PAKKI HAI?",YL,{at2:"jeet"})),[SW,["wrong","pakki",.35]],C],
["bC",6,all(ref(16.0,17.9),H("4 TRADE JEETE, TOH","HAARUNGA HI NAHI?",YL,{at2:"haarunga"})),[["wrong","nahi",.35]],C],
["bC",7,all(ref(34.0,36.9),H("WAJAH KOI NAHI","SIRF UMMEED",RR,{at2:"sirf"})),[["vine_boom","ummeed",.4]],{cut:1,shake:"ummeed"}],
["bC",8,all(ref(32.0,33.9),H("HAAN, MARKET","SIKKA NAHI HAI",YL,{at2:"sikka"})),[SW],C],
["bC",9,all(ref(49.0,51.9),H("CHANCE BADALTA HAI","TREND AUR NEWS SE",GL,{at2:"trend"})),[["click","trend",.4]],C],
["bC",10,all(ref(22.0,24.5),H("SIRF GINTI SE","NAHI BADALTA",RR,{at2:"nahi"})),[["wrong","nahi",.35]],C],
["bC",11,all(ref(61.6,63.0),H("HAR TRADE SE PEHLE LIKHO","KYUN LE RAHA HOON?",YL,{at2:"kyun"})),[SW,["right","kyun",.35]],C],
["bC",13,all(ref(42.5,43.9),H("WAJAH SIRF ITNI HAI KI","BAHUT GIR GAYA?",YL,{at2:"bahut"})),[["riser",.05,.2]],C],
["bC",14,all(ref(37.0,38.9),H("TOH WO TRADE","MAT LO",RR,{at2:"mat"})),[["vine_boom","mat",.4]],{cut:1,shake:"mat"}],
["bC",15,all(ref(63.8,65.7),H("HAR GIRAAVAT MEIN BUY WALE","DOST KO BHEJO",GL,{at2:"dost"})),[["magic_reveal","bhejo",.35]],C],
fol("bC",17)];
return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB],C:[...HC,...BC]}[V];}
