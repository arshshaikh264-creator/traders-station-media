export const top=.45,acc="#FFD60A",foot=(/v=[MA]/.test(location.search)?"Tax numbers: Lok Sabha, 28 Dec 2026. ":"")+"Education only, tax salaah nahi.",imgs=["av.png",...["ltwall","ltloss","lttime","ltset"].map(k=>"c_"+k+".png")],blur=[];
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
const fol=(p,n)=>[p,n,(u,d)=>{bg("b")(u,d);card(540,860,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const count=(a,b,y,c,at,{dur=.9,z=280,f=v=>v}={})=>(u,d,A)=>{const w=A2(A,at),q=P(u,w-.12,.15);if(q>0){const s=f(mix(a,b,eo(P(u,w,dur)))),m=fit(f(b),940);T(s,540,y,Math.min(z,m),c,{a:q,sh:40});}};
// verdict stamp for the claim check
const VE=(k,s,c)=>all(bg(k),(u,d)=>{const q=P(u,.02,.22);x.save();x.translate(540,960);const e=mix(1.8,1,eo(q));x.scale(e,e);x.rotate(-.07);x.globalAlpha=cl(q*3);const z=Math.min(230,fit(s,800));x.strokeStyle=c;x.lineWidth=18;x.shadowColor=c;x.shadowBlur=40;x.beginPath();x.roundRect(-460,-190,920,380,50);x.stroke();T(s,0,z*.36,z,c,{sh:20});x.restore();});
const box=(t,s,c)=>(u,d,A)=>card(540,960,900,440,P(u,.02,.25),{r:46},()=>{T(t[0],0,-50,Math.min(120,fit(t[0],800,"IN",900)),INK,{f:"IN",w:900,ls:-.04});t[1]&&T(t[1],0,70,Math.min(96,fit(t[1],800,"IN",900)),c||BL,{f:"IN",w:900,ls:-.04});s&&T(s,0,160,42,"#5b6478",{f:"IN",w:800,ls:-.02});});
const N=-1,SW=["swish_zoom",.05,.35];

// the reference's own pictures and clips (never its creator), whole and full width; the blurred side parts are baked in by bake.py
const pic=(k,dir=1)=>(u,d)=>{const z=1.0+.045*u/d+.1*(1-eo(P(u,0,.35))),W=1080*z,H1=1920*z;x.drawImage(I["p_"+k],540-W/2-dir*10*u/d,930-930*z,W,H1);};
const fillc=FX((u,d)=>{const q=P(u,.25,.3);x.save();x.globalAlpha=q;x.strokeStyle="#2df5c0";x.lineWidth=13;x.lineCap=x.lineJoin="round";x.shadowColor="#2df5c0";x.shadowBlur=18;const z=1+.03*u/d;x.translate(540-540*z,930-930*z);x.scale(z,z);x.beginPath();x.moveTo(220,962);x.lineTo(268,905);x.lineTo(302,934);x.lineTo(362,858);x.moveTo(322,858);x.lineTo(362,858);x.lineTo(362,898);x.stroke();x.fillStyle="#2df5c0";x.beginPath();x.roundRect(172,1020,240,62,12);x.fill();x.shadowBlur=0;T("TAX",292,1066,42,"#062019",{f:"IN",w:900,ls:.04});x.restore();});
// the reference's "today" level, given its date and the official close
const nif=FX((u,d)=>{const z=1+.03*u/d+.1*(1-eo(P(u,0,.35)));x.save();x.translate(540-540*z,930-930*z);x.scale(z,z);x.fillStyle="#04150f";x.strokeStyle="#2df5c0";x.lineWidth=3;for(const[X,w]of[[80,400],[728,272]]){x.beginPath();x.roundRect(X,1088,w,74,14);x.fill();x.stroke();}T("NIFTY · 29 DEC 2026",280,1138,34,"#2df5c0",{f:"IN",w:900});T("25,275",864,1143,56,WH,{f:"IN",w:900,ls:-.02});x.restore();});
const VD={note:[0,60],parl:[100,80],ltcg:[200,140],stt:[340,120],chart:[480,150],bud:[640,40],rep:[700,60]};
const vid=(k,s=0,sp=1)=>FX((u,d)=>{const[o,n]=VD[k];let i=Math.floor((s+u)*30*sp);const m=n*2-2;i=i%m;if(i>=n)i=m-i;const f=K.fr(o+i),z=1+.03*u/d+.1*(1-eo(P(u,0,.35)));if(f){x.drawImage(f,0,0,1080,1920);x.drawImage(f,540-540*z,930-930*z-(k=="parl"?46:0),1080*z,1920*z);}else{x.fillStyle="#0b0f18";x.fillRect(0,0,1080,1920);}});
// bars to scale: [x, share of the tallest, colour, name, value, when]
const bars=L=>(u,d,A)=>{const F=1240,h=560;x.fillStyle="#ffffff55";x.fillRect(110,F,860,5);for(const[X,v,c,n,t,at]of L){const k=eo(P(u,A2(A,at),.55));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.save();x.shadowColor=c;x.shadowBlur=36;const g=x.createLinearGradient(0,F-H1,0,F);g.addColorStop(0,c);g.addColorStop(1,c+"99");x.fillStyle=g;x.beginPath();x.roundRect(X-125,F-H1,250,H1,[Math.min(22,H1),Math.min(22,H1),0,0]);x.fill();x.restore();T(t,X,F-H1-30,Math.min(72,fit(t,430,"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(54,fit(n,430,"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}};
const pg=n=>u=>{for(let i=0;i<4;i++){const X=300+i*160,on=i+1==n;x.fillStyle=on?YL:i+1<n?GN:"rgba(255,255,255,.28)";x.beginPath();x.roundRect(X-66,512,132,16,8);x.fill();}};
const five=(u,d,A)=>{for(let i=0;i<5;i++){const q=P(u,A("5")+i*.28,.24),X=156+i*192;card(X,930,172,300,q,{r:28,fill:"#fff"},()=>{T("SAAL",0,-84,38,"#5b6478",{f:"IN",w:900});T(String(i+1),0,18,110,BL,{f:"IN",w:900});T("₹",0,112,72,DG,{f:"IN",w:900});});}};
const BB1="#2B8CFF",OR="#FF8A1F";

// the reference's bar charts, played once and held
const vh=(k,sp=1)=>FX((u,d)=>{const[o,n]=VD[k],f=K.fr(o+Math.min(n-1,Math.floor(u*30*sp))),z=1+.02*u/d;x.fillStyle="#04060c";x.fillRect(0,0,1080,1920);if(f)x.drawImage(f,540-540*z,812-930*z,1080*z,1920*z);else{x.fillStyle="#0b0f18";x.fillRect(0,0,1080,1920);}});
const RS="₹",GY="#8fa0c0";
const HM=[
["hM",0,all(vid("note"),fillc,H("LONG TERM PROFIT","KA TAX",YL,{at:N,at2:"tax"})),[["deep_whoosh",0,.35]]],
["hM",1,all(vid("parl"),H("SARKAR KO EK SAAL MEIN","₹1.81 LAKH CR",YL,{at:N,at2:"₹1,81,000"})) ,[["cash_register","₹1,81,000",.5]],{shake:"₹1,81,000"}],
["hM",3,all(bg("b"),H("8 SAAL PEHLE","SIRF ₹21,000 CR",YL,{at:N,at2:"₹21,000"}),bars([[310,.119,GY,"2017-18","₹21,624 CR",N],[770,1,GN,"2025-26","₹1.81 LAKH CR",N]])),[["vine_boom","₹21,000",.35]]],
["hM",5,all(vid("chart"),nif,H("TOH KYA AB YE TAX","KAM HOGA?",RD,{at:N,at2:"kam"})),[["riser",.05,.22],["click","kam",.4]]]];
const BM=[
["bM",0,all(vid("note",.4),fillc,H("IS TAX KA NAAM","LTCG",YL,{at:N,at2:"ltcg"})),[SW,["click","ltcg",.45]]],
["bM",1,all(bg("p"),H("LTCG KAB LAGTA HAI?","LAMBE SAMAY BAAD",YL,{at:N,at2:"lambe"}),chips([["Lambe samay tak rakha","rakhi",0,1],["Munaafe mein becha",[1.9],0,1],["Us munaafe par tax",[3.2],0,0]],800,215)),[["click","rakhi",.4]]],
["bM",4,all(vid("parl"),H("28 DECEMBER","LOKSABHA MEIN",YL,{at:N,at2:"loksabha"})),[SW,["click","loksabha",.45]]],
["bM",6,all(vh("ltcg",1.9),H("LONG TERM TAX","₹1.81 LAKH CRORE",GN,{at:N,at2:"₹1,81,000"})),[SW,["cash_register","₹1,81,000",.5]]],
["bM",8,all(bg("g"),H("PICHHLE SAAL SE","THODA ZYADA",GN,{at:N,at2:"thoda"}),bars([[310,.972,GY,"2024-25","₹1.76 LAKH CR",N],[770,1,GN,"2025-26","₹1.81 LAKH CR",N]])),[["click","thoda",.45]]],
["bM",9,all(bg("r"),H("SHORT TERM TAX","GHAT GAYA",RD,{at:N,at2:"ghatkar"}),bars([[310,1,GY,"2024-25","₹34,500 CR",N],[770,.682,RD,"2025-26","₹23,500 CR","₹23,500"]])),[SW,["vine_boom","₹23,500",.35]]],
["bM",12,all(bg("p"),H("TEESRA TAX","STT",YL,{at:N,at2:"stt"}),chips([["Share ke sauda par","share",0,0],["F&O ke sauda par","f&o",0,0]],900,215)),[SW,["click","stt",.45]]],
["bM",14,all(bg("r"),H("PROFIT HO YA LOSS","STT KATEGA",RD,{at:N,at2:"profit"}),O("ltloss",980,820,0)),[["wrong","loss",.4]]],
["bM",15,all(vh("stt",2.6),H("STT SE AAYE","₹55,000 CR+",YL,{at:N,at2:"₹55,000"})),[SW,["cash_register","₹55,000",.5]]],
["bM",16,all(bg("b"),H("AB SAWAAL YE HAI","TAX KAM HOGA?",YL,{at:N,at2:"sawaal"}),big("?",1180,YL,.05,{z:620})),[["riser",.05,.22]]],
["bM",18,all(vid("rep"),H("INDUSTRY BODIES NE","SUJHAAV BHEJE",YL,{at:N,at2:"sarkar"})),[SW,["click","sarkar",.45]]],
["bM",20,VE("r","FAISLA NAHI HUA",RD),[["wrong",.05,.4]]],
["bM",21,all(vid("bud"),H("AB SABKI NAZAR","1 FEBRUARY PAR",YL,{at:N,at2:"nazar"})),[["deep_whoosh",.05,.3]]],
["bM",23,all(bg("b"),H("AAPKO KYA LAGTA HAI?","TAX KAM HOGA?",YL,{at:N,at2:"lagta"}),chips([["Haan, kam hoga",[1.2],0,1],["Nahi, wahi rahega",[1.6],0,0]],900,215)),[SW]],
fol("bM",25)];
const HA=[
["hA",0,all(vid("chart"),nif,H("SHARE MARKET MEIN","LOSS HO JAYE",RD,{at:N,at2:"loss"})),[["deep_whoosh",0,.35],["wrong","loss",.35]]],
["hA",1,all(bg("r"),H("TAB BHI SARKAR KO","TAX MILTA HAI!",YL,{at:N,at2:"tax"}),O("ltloss",980,820,0)),[["vine_boom","tax",.4]],{shake:"tax"}],
["hA",2,all(vh("stt",2.2),H("ISI EK TAX SE","₹55,000 CRORE",YL,{at:N,at2:"₹55,000"})),[SW,["cash_register","₹55,000",.5]]]];
const HB=[
["hB",0,all(vid("note"),fillc,H("SHARE SE PROFIT","₹2 LAKH",GN,{at:N,at2:"₹2"})),[["deep_whoosh",0,.35],["cash_register","₹2",.45]]],
["hB",1,all(bg("b"),H("DONO KA PROFIT","₹2 LAKH",YL,{at:N,at2:N}),bars([[310,1,RD,"PEHLE KA TAX","₹40,000","₹40,000"],[770,.235,GN,"DOOSRE KA TAX","₹9,400",[2.3]]])),[["vine_boom","₹40,000",.35]]],
["hB",3,all(bg("p"),H("PROFIT BARABAR,","PHIR FARK KAHAN?",YL,{at:N,at2:"barabar"}),O("lttime",980,820,0)),[["riser",.05,.22]]]];
const BB=[
["bB",0,all(bg("b"),H("FARK HAI","TIME KA",YL,{at:N,at2:"time"}),O("lttime",980,840,.02)),[["click","time",.45]]],
["bB",1,all(bg("p"),H("12 MAHINE KE ANDAR","BECH DIYA",RD,{at:N,at2:"bech"}),chips([["12 mahine ke andar becha",N,0,0],["Short term profit",[.8],0,0]],900,215)),[SW,["click","bech",.4]]],
["bB",2,all(bg("r"),H("₹2 LAKH KA 20%","₹40,000 TAX",RD,{at:N,at2:"₹40,000"}),big("20%",1080,WH,"20",{z:360})),[["vine_boom","20",.35],["cash_register","₹40,000",.4]]],
["bB",4,all(vid("note",.3),fillc,H("12 MAHINE SE ZYADA","SHARE RAKHA",GN,{at:N,at2:"wahi"})),[SW]],
["bB",6,all(bg("g"),H("SAAL KA ITNA PROFIT","TAX FREE",GN,{at:N,at2:"profit"}),big("₹1.25 LAKH",1040,WH,"₹1.25",{z:240}),line("tak tax free",1170,YL,[1.6],84)),[["right","₹1.25",.4]]],
["bB",8,all(bg("b"),H("BAAKI BACHE","₹75,000",YL,{at:N,at2:"₹75,000"}),chips([["Profit ₹2,00,000",N,0,1],["Tax free ₹1,25,000",[.3],0,1],["Tax 12.5% lagega",[1.9],0,0]],800,215)),[SW,["click","₹75,000",.4]]],
["bB",10,all(bg("g"),H("TAX SIRF","₹9,400",GN,{at:N,at2:"₹9,400"}),bars([[310,1,RD,"12 MAHINE SE PEHLE","₹40,000",N],[770,.235,GN,"12 MAHINE BAAD","₹9,400","₹9,400"]])),[["cash_register","₹9,400",.45]]],
["bB",11,all(bg("b"),H("SIRF TIME BADLA","₹30,000 KA FARK",YL,{at:N,at2:[1.4]}),bars([[310,1,RD,"PEHLA AADMI","₹40,000",N],[770,.235,GN,"DOOSRA AADMI","₹9,400",N]])),[SW,["vine_boom",1.4,.35]]],
["bB",13,all(bg("r"),H("PAR GIRTA HUA SHARE","MAT PAKDO",RD,{at:N,at2:"matlab"}),O("ltloss",980,820,.05)),[["wrong","nahi",.4]]],
["bB",16,all(bg("r"),H("SHARE 20% GIRA","BACHA TAX BHI GAYA",RD,{at:N,at2:"gir"}),big("-20%",1080,RD,"20",{z:360})),[["vine_boom","20",.4]],{shake:"20"}],
["bB",18,all(bg("g"),H("PEHLE COMPANY,","PHIR TAX",GN,{at:N,at2:"company"}),chips([["1. Company dekho","company",0,1],["2. Phir tax dekho",[1.5],0,1]],900,215)),[["right","company",.4]]],
["bB",20,all(bg("p"),H("AAP SHARE","KITNE SAMAY RAKHTE HO?",YL,{at:N,at2:"kitne"}),O("lttime",980,820,0)),[SW]],
fol("bB",21)];
const HC=[
["hC",0,all(bg("r"),O("ltloss",980,820,0),H("SHARE MARKET MEIN","LOSS HUA?",RD,{at:N,at2:"loss"})),[["deep_whoosh",0,.35],["wrong","loss",.35]]],
["hC",1,all(bg("g"),H("WAHI LOSS","TAX BACHAYEGA",GN,{at:N,at2:"tax"}),O("ltset",980,840,0)),[["magic_reveal","tax",.35]],{shake:"tax"}],
["hC",2,all(bg("p"),H("BAS EK KAAM","TIME PAR",YL,{at:N,at2:"time"}),O("lttime",980,820,0)),[["riser",.05,.22],["click","time",.4]]]];
const BC=[
["bC",0,all(bg("b"),H("MISAAL DEKHO","PROFIT AUR LOSS",YL,{at:N,at2:N}),bars([[310,1,GN,"PROFIT","₹1,00,000","₹1"],[770,.4,RD,"LOSS","₹40,000",[3.6]]])),[SW,["cash_register","₹1",.4]]],
["bC",3,all(bg("g"),H("TAX GINA JAYEGA","SIRF ₹60,000 PAR",GN,{at:N,at2:"₹60,000"}),chips([["Profit ₹1,00,000",N,0,1],["Loss − ₹40,000",[.5],0,0],["Tax ₹60,000 par","₹60,000","#12833a",1]],800,215)),[SW,["right","₹60,000",.4]]],
["bC",5,all(vid("note"),fillc,H("ISE KEHTE HAIN","SET OFF",YL,{at:N,at2:"set"})),[["magic_reveal","set",.35]]],
["bC",6,all(bg("p"),H("SET OFF KE","2 RULE",YL,{at:N,at2:"2"}),big("2",1220,YL,"2",{z:560})),[["click","2",.45]]],
["bC",7,all(bg("b"),H("SHORT TERM LOSS","DONO SE GHATEGA",GN,{at:N,at2:"dono"}),chips([["Short term profit se","dono",0,1],["Long term profit se",[2.4],0,1]],860,240)),[SW,["right","dono",.35]]],
["bC",9,all(bg("r"),H("LONG TERM LOSS","SIRF LONG TERM SE",RD,{at:N,at2:"sirf"}),chips([["Short term profit se","sirf",0,0],["Long term profit se",[1.9],0,1]],860,240)),[SW,["wrong","sirf",.35]]],
["bC",11,all(bg("b"),H("POORA LOSS NAHI GHATA?","8 SAAL TAK AAGE",YL,{at:N,at2:"8"}),big("8 SAAL",1090,WH,"8",{z:300})),[SW,["click","8",.45]]],
["bC",14,all(bg("p"),H("YAHI WO KAAM HAI","TIME PAR KARO",YL,{at:N,at2:"time"}),O("lttime",980,820,.02)),[["riser",.05,.22]]],
["bC",16,all(bg("b"),H("INCOME TAX RETURN","TIME SE PEHLE",YL,{at:N,at2:"aakhiri"}),chips([["Return bharo",N,0,1],["Aakhri tareekh se pehle","aakhiri","#12833a",1]],900,215)),[SW,["click","aakhiri",.45]]],
["bC",17,VE("r","LOSS AAGE NAHI JAYEGA",RD),[["wrong",.05,.4]]],
["bC",18,all(bg("g"),H("LOSS HUA, PHIR BHI","RETURN BHARO",GN,{at:N,at2:"return"}),chips([["Loss hua",N,0,0],["Return bhara","return",0,1],["Loss aage jayega",[1.6],"#12833a",1]],800,215)),[["right","return",.4]]],
["bC",20,all(bg("g"),H("US DOST KO","BHEJO",GN,{at:N,at2:"bhejo"}),O("ltset",960,820,.02)),[["magic_reveal","bhejo",.35]]],
fol("bC",22)];

return{M:[...HM,...BM],A:[...HA,...BM],B:[...HB,...BB],C:[...HC,...BC]}[V];}
