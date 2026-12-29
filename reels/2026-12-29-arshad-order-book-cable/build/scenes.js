export const top=.45,acc="#FFD60A",foot="Numbers: March 2026. Education only, share lene ki salaah nahi.",imgs=["av.png",...["obmain","obtwo","obcable","obfour"].map(k=>"c_"+k+".png"),...["ai","bolt","coil","dc","flash","mast","storm","strip","wind","work","plant","fridge"].map(k=>"p_"+k+".jpg")],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,card,fit,tick,obj}=K,RD="#FF3B3B",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#2BE86A",DG="#12833a",DR="#d42222",BL="#2557E8",C={cut:1};
const A2=(A,v)=>typeof v=="string"?A(v):Array.isArray(v)?A(...v):v,all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
// smoky studio backdrop, one per mood; two layers drift slowly
const MK=(a,b)=>{const c=document.createElement("canvas");c.width=1300;c.height=2150;const g=c.getContext("2d");g.fillStyle="#070b16";g.fillRect(0,0,1300,2150);let s=77;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const X=r()*1300,Y=250+r()*1500,R=180+r()*420,q=g.createRadialGradient(X,Y,0,X,Y,R),k=i%3?a:b;q.addColorStop(0,`rgba(${k},${.05+r()*.09})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(0,0,1300,2150);}
 const q=g.createRadialGradient(650,980,80,650,980,820);q.addColorStop(0,`rgba(${a},.42)`);q.addColorStop(1,`rgba(${a},0)`);g.fillStyle=q;g.fillRect(0,0,1300,2150);g.strokeStyle="rgba(255,255,255,.035)";g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(i*100,0);g.lineTo(i*100,2150);g.stroke();}for(let i=0;i<22;i++){g.beginPath();g.moveTo(0,i*100);g.lineTo(1300,i*100);g.stroke();}return c;};
const BGS={b:MK("40,90,220","20,170,200"),r:MK("210,40,50","120,30,140"),g:MK("20,160,90","20,110,190"),y:MK("210,150,30","170,60,40"),p:MK("120,60,220","40,90,220")};
const DU=[];{let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<34;i++)DU.push([r()*1080,r()*1920,1.5+r()*3.5,.3+r()*.9]);}
const bg=k=>(u,d)=>{const z=1.02+.05*u/d;x.drawImage(BGS[k],-110-10*u,-115-6*u,1300*z,2150*z);x.fillStyle="#fff";for(const[X,Y,r,v]of DU){x.globalAlpha=.12+.18*v*Math.abs(Math.sin(u*1.3+X));x.beginPath();x.arc(X+Math.sin(u+Y)*14,(Y-u*46*v+1920)%1920,r,0,7);x.fill();}x.globalAlpha=1;};
const H=(s,b,c,{at=0,at2=.1,max=940}={})=>(u,d,A)=>{const p=P(u,A2(A,at),.18),q=P(u,A2(A,at2),.2);if(s&&p>0)T(s,540,278,Math.min(66,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p,ls:-.03,sh:18});if(b&&q>0){const z=Math.min(200,fit(b,max));T(b,540,312+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:34});}};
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
const VD={mach:[0,80],wire:[132,44],pole:[201,23]};
const vid=(k,s=0,sp=1)=>(u,d)=>{const[o,n]=VD[k];let i=Math.floor((s+u)*30*sp);const m=n*2-2;i=i%m;if(i>=n)i=m-i;const f=K.fr(o+i),z=1+.03*u/d+.1*(1-eo(P(u,0,.35)));if(f)x.drawImage(f,540-540*z,930-930*z,1080*z,1920*z);else{x.fillStyle="#0b0f18";x.fillRect(0,0,1080,1920);}};
// bars to scale: [x, share of the tallest, colour, name, value, when]
const bars=L=>(u,d,A)=>{const F=1240,h=560;x.fillStyle="#ffffff55";x.fillRect(110,F,860,5);for(const[X,v,c,n,t,at]of L){const k=eo(P(u,A2(A,at),.55));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.save();x.shadowColor=c;x.shadowBlur=36;const g=x.createLinearGradient(0,F-H1,0,F);g.addColorStop(0,c);g.addColorStop(1,c+"99");x.fillStyle=g;x.beginPath();x.roundRect(X-125,F-H1,250,H1,[Math.min(22,H1),Math.min(22,H1),0,0]);x.fill();x.restore();T(t,X,F-H1-30,Math.min(72,fit(t,430,"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(54,fit(n,430,"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}};
const pg=n=>u=>{for(let i=0;i<4;i++){const X=300+i*160,on=i+1==n;x.fillStyle=on?YL:i+1<n?GN:"rgba(255,255,255,.28)";x.beginPath();x.roundRect(X-66,512,132,16,8);x.fill();}};
const five=(u,d,A)=>{for(let i=0;i<5;i++){const q=P(u,A("5")+i*.28,.24),X=156+i*192;card(X,930,172,300,q,{r:28,fill:"#fff"},()=>{T("SAAL",0,-84,38,"#5b6478",{f:"IN",w:900});T(String(i+1),0,18,110,BL,{f:"IN",w:900});T("₹",0,112,72,DG,{f:"IN",w:900});});}};
const BB1="#2B8CFF",OR="#FF8A1F";

const HM=[
["hM",0,all(vid("pole"),H("CABLE COMPANIES","HAZAARON CRORE",YL,{at:N,at2:"hazaaron"})),[["deep_whoosh",0,.35],["cash_register","hazaaron",.45]]],
["hM",2,all(bg("b"),H("POLYCAB KE ORDER","₹11,000 CR+",YL,{at:N,at2:"11"}),O("obmain",960,820,0)),[["vine_boom","11",.4]],{shake:"11"}],
["hM",4,all(pic("coil"),H("SIRF ORDER DEKHKAR","SHARE LE LIYA?",RD,{at:N,at2:"share"})),[["riser",.05,.22],["click","share",.4]]],
["hM",5,all(bg("r"),H("AAP BHOOL GAYE","ZAROORI NUMBER",RD,{at:N,at2:"zaroori"}),big("?",1180,YL,.05,{z:620})),[["wrong","bhool",.4]],{shake:"zaroori"}]];
const BM=[
["bM",0,all(pic("work"),H("ORDER BOOK","MATLAB KYA?",YL,{at:N,at2:"matlab"})),[SW]],
["bM",1,all(vid("mach"),H("KAAM JO","MIL CHUKA HAI",GN,{at:N,at2:"mil"})),[["right","mil",.4]]],
["bM",2,all(vid("wire"),H("PAR ABHI","POORA NAHI HUA",YL,{at:N,at2:"poora"})),[["click","poora",.45]]],
["bM",3,all(bg("r"),H("ORDER BOOK","YE NAHI HAI",RD,{at:N,at2:N}),chips([["Sales","sales",0,0],["Profit","profit",0,0]],860,240)),[["wrong","sales",.35],["wrong","profit",.35]]],
["bM",5,all(pic("wind"),H("AB DEKHO","MARCH 2026",YL,{at:N,at2:"march"})),[SW,["click","march",.4]]],
["bM",6,all(vid("pole"),H("POLYCAB KE ORDER","₹11,300 CRORE",YL,{at:N,at2:"₹11,300"})),[["cash_register","₹11,300",.5]]],
["bM",8,all(bg("b"),H("POLYCAB","SALES KAHIN ZYADA",YL,{at:N,at2:"28"}),bars([[310,.391,BB1,"ORDER","₹11,300 CR",N],[770,1,GN,"SAAL KI SALES","₹28,000 CR+","28"]])),[SW,["vine_boom","28",.35]]],
["bM",10,all(bg("b"),H("KITNA KAAM HAI?","SAAL KA BHI NAHI",YL,{at:N,at2:"bhi"}),big("5 MAHINE",990,WH,"5"),line("se bhi kam",1130,YL,"mahine",84)),[["click","5",.45]]],
["bM",11,all(pic("plant"),H("DIAMOND POWER","₹3,500 CRORE",YL,{at:N,at2:"₹3,500"})),[SW,["cash_register","₹3,500",.45]]],
["bM",13,all(bg("g"),H("DIAMOND POWER","SALES SIRF ₹1,900 CR",GN,{at:N,at2:"₹1,900"}),bars([[310,1,BB1,"ORDER","₹3,500 CR",N],[770,.546,GN,"SAAL KI SALES","₹1,900 CR","₹1,900"]])),[SW,["click","₹1,900",.45]]],
["bM",15,all(bg("g"),H("CHHOTA NUMBER, PAR","ZYADA KAAM",GN,{at:N,at2:"kaam"}),big("2 SAAL",1000,WH,"2"),line("ka kaam",1140,YL,"saal",84)),[["vine_boom","2",.4],["right","kaam",.35]],{shake:"2"}],
["bM",16,all(pic("strip"),H("TEESRI CHEEZ","PROFIT",YL,{at:N,at2:"profit"})),[["riser",.05,.22],["click","profit",.45]]],
["bM",17,all(pic("flash"),H("STL KE ORDER","₹7,300 CRORE",YL,{at:N,at2:"₹7,300"})),[SW,["cash_register","₹7,300",.5]]],
["bM",19,all(bg("r"),H("POORE SAAL KA PROFIT","SIRF ₹56 CRORE",RD,{at:N,at2:"₹56"}),bars([[310,1,BB1,"ORDER","₹7,300 CR",N],[770,.008,RD,"PROFIT","₹56 CR","₹56"]])),[SW,["vine_boom","₹56",.4]],{shake:"₹56"}],
["bM",21,all(bg("p"),H("ORDER KO MILAO","SALES + PROFIT SE",GN,{at:N,at2:"sales"}),O("obmain",960,820,.02)),[["magic_reveal","sales",.35]]],
["bM",23,all(bg("b"),H("YE SEEKHNE KE LIYE","SALAAH NAHI",YL,{at:N,at2:"salaah"}),box(["Education only","Tip ya call nahi"],"share lene ya bechne ki salaah nahi")),[SW]],
["bM",25,all(pic("storm"),H("SABSE PEHLE AAP","KYA DEKHTE HO?",YL,{at:N,at2:"kya"})),[SW]],
fol("bM",27)];
const HA=[
["hA",0,all(vid("pole"),H("COMPANY 1","₹11,000 CR+",YL,{at:N,at2:"11"})),[["deep_whoosh",0,.35],["cash_register","11",.45]]],
["hA",2,all(pic("plant"),H("COMPANY 2","SIRF ₹3,500 CR",YL,{at:N,at2:"₹3,500"})),[SW,["click","₹3,500",.45]]],
["hA",4,all(bg("b"),H("ZYADA KAAM","KISKE PAAS?",YL,{at:N,at2:"kiske"}),O("obtwo",960,840,0)),[["riser",.05,.22]]],
["hA",5,all(bg("r"),big("ULTA!",1030,RD,"ulta",{z:360}),H("JAWAAB","",RD,{at:N})),[["vine_boom","ulta",.45]],{shake:"ulta"}]];
const HB=[
["hB",0,all(pic("ai"),H("AI CHALTA HAI","KIS SE?",YL,{at:N,at2:"chalane"})),[["deep_whoosh",0,.35]]],
["hB",1,all(bg("b"),H("CHIP NAHI, ","CABLE BHI!",YL,{at:N,at2:"cable"}),O("obcable",960,840,0)),[["vine_boom","cable",.4]],{shake:"cable"}],
["hB",2,all(pic("coil"),H("HAR CABLE COMPANY KO","FAAYDA HOGA?",RD,{at:N,at2:"company"})),[["riser",.05,.22],["click","faayda",.4]]]];
const BB=[
["bB",0,all(pic("dc"),H("CABLE KAHAN LAGTI?","DATA CENTRE",YL,{at:N,at2:"data"})),[SW,["click","data",.45]]],
["bB",1,all(pic("wind"),H("CABLE KAHAN LAGTI?","SOLAR AUR WIND",YL,{at:N,at2:"solar"})),[["click","solar",.45]]],
["bB",2,all(pic("fridge"),H("CABLE KAHAN LAGTI?","AAPKA GHAR",YL,{at:N,at2:"naya"})),[["click","naya",.45]]],
["bB",3,all(vid("pole"),H("BIJLI KE LIYE","HAR JAGAH CABLE",YL,{at:N,at2:"cable"})),[SW]],
["bB",5,all(pic("bolt"),H("SARKAR KI YOJANA","2032 TAK",YL,{at:N,at2:"2032"})),[["deep_whoosh",.05,.3],["click","2032",.45]]],
["bB",7,all(bg("g"),H("BIJLI KI LINES PAR","KHARCHA",GN,{at:N,at2:"lines"}),big("₹9 LAKH",960,WH,"9",{z:250}),line("CRORE SE ZYADA",1090,YL,"crore",84)),[["cash_register","9",.5]],{shake:"9"}],
["bB",9,all(vid("mach"),H("ASAR","DIKH RAHA HAI",YL,{at:N,at2:"dikh"})),[SW]],
["bB",10,all(bg("g"),H("PICHHLE SAAL","SALES BADHI",GN,{at:N,at2:"sales"}),bars([[310,1,GN,"POLYCAB","+29%","29%"],[770,.724,BB1,"KEI","+21%","kei"]])),[["cash_register","29%",.45],["cash_register","21%",.45]]],
["bB",13,all(pic("storm"),H("AB DEKHO","DOOSRI SIDE",RD,{at:N,at2:"doosri"})),[["vine_boom","doosri",.35]]],
["bB",14,all(vid("wire"),H("CABLE BANTI HAI","COPPER SE",OR,{at:N,at2:"copper"})),[SW,["click","copper",.45]]],
["bB",16,all(pic("strip"),H("DAAM BADHA TOH","KHARCHA BADHA",RD,{at:N,at2:"kharcha"})),[["riser",.05,.22],["wrong","kharcha",.4]],{shake:"kharcha"}],
["bB",18,all(pic("mast"),H("AUR AB","BADE GROUP BHI",YL,{at:N,at2:"bade"})),[SW,["click","bade",.4]]],
["bB",20,all(pic("coil"),H("TOH BADHEGA","COMPETITION",RD,{at:N,at2:"competition"})),[["click","competition",.45]]],
["bB",21,all(bg("p"),H("DEMAND BADHI, PAR","SABKO BARABAR NAHI",YL,{at:N,at2:"sabko"}),chips([["Demand badhna: achha","achhi",0,1],["Sabko barabar faayda","faayda",0,0]],860,240)),[["right","achhi",.4],["wrong","barabar",.4]]],
["bB",23,all(bg("b"),H("SHARE KI KAHANI SUNO","YE BHI DEKHO",YL,{at:N,at2:N}),chips([["Kharcha","kharcha",0,1],["Profit","profit",0,1]],860,240)),[SW,["click","kharcha",.5],["click","profit",.5]]],
["bB",25,all(vid("wire",1),H("AGLE SAAL COPPER","MEHNGA YA SASTA?",YL,{at:N,at2:"mehnga"})),[SW]],
fol("bB",27)];
const HC=[
["hC",0,all(vid("mach"),H("BREAKING","₹1,000 CR KA ORDER",YL,{at:N,at2:"hazaar"})),[["deep_whoosh",0,.35],["cash_register","hazaar",.45]]],
["hC",1,all(pic("coil"),H("KHABAR SUNTE HI","SHARE KHAREEDA?",RD,{at:N,at2:"share"})),[["wrong","share",.4]],{shake:"share"}],
["hC",3,all(bg("p"),H("PEHLE POOCHHO","4 SAWAAL",YL,{at:N,at2:"4"}),O("obfour",960,820,0)),[["vine_boom","4",.35]]]];
const BC=[
["bC",0,all(vid("pole"),pg(1),H("SAWAAL 1","SALES SE KITNA BADA?",YL,{at:N,at2:"sales"})),[SW,["click","kitna",.4]]],
["bC",3,all(bg("b"),pg(1),H("₹1,000 CRORE KA ORDER","KISKE LIYE BADA?",YL,{at:N,at2:"chhoti"}),chips([["Chhoti company: bahut bada","chhoti",0,1],["Badi company: kuch din","badi",0,0]],860,240)),[["right","chhoti",.4],["click","badi",.45]]],
["bC",7,all(pic("work"),pg(2),H("SAWAAL 2","PAKKA HAI?",YL,{at:N,at2:"pakka"})),[SW,["click","pakka",.45]]],
["bC",9,all(bg("r"),pg(2),H("MoU KA MATLAB","SIRF IRAADA",RD,{at:N,at2:"iraada"}),box(["MoU","Pakka order nahi"],"sirf baatcheet aur iraada",RD)),[["wrong","pakka",.4]]],
["bC",11,all(vid("mach",1),pg(3),H("SAWAAL 3","KITNA SAMAY?",YL,{at:N,at2:"samay"})),[SW,["click","samay",.45]]],
["bC",13,all(bg("b"),pg(3),H("AGAR 5 SAAL LAGE","PAISA DHEERE AAYEGA",YL,{at:N,at2:"paisa"}),five),[["click","dheere",.4]]],
["bC",15,all(pic("strip"),pg(4),H("SAWAAL 4","PROFIT KITNA?",YL,{at:N,at2:"zaroori"})),[["vine_boom","chautha",.35]]],
["bC",17,all(bg("r"),pg(4),H("BADA ORDER","KAM MARGIN",RD,{at:"bada",at2:"kam"}),bars([[310,1,BB1,"ORDER","BADA",N],[770,.08,RD,"PROFIT","CHHOTA","zyada"]])),[SW,["wrong","zyada",.35]]],
["bC",19,all(bg("g"),H("JAWAAB YAHAN HAIN","DO JAGAH",GN,{at:N,at2:"jawaab"}),chips([["Exchange filing","exchange",0,1],["Company ka result","result",0,1]],860,240)),[SW,["click","exchange",.5],["click","result",.5]]],
["bC",22,all(pic("flash"),H("AGLI BAAR KHABAR AAYE","PEHLE SAWAAL",YL,{at:N,at2:"sawaal"})),[["deep_whoosh",.05,.3],["right","faisla",.35]]],
["bC",24,all(bg("p"),H("US DOST KO","BHEJO",GN,{at:N,at2:"bhejo"}),O("obfour",960,820,.02)),[["magic_reveal","bhejo",.35]]],
fol("bC",26)];

return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB],C:[...HC,...BC]}[V];}