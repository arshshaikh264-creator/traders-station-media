// the reference's own glossy animation clips (wf/, its captions and big titles painted out), timed to our voice; our own headings, number cards and captions
export const top=.3,acc="#FFC93C",foot="Education only. Not advice to buy or sell.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,rows,fit,cross}=K,RD="#FF4242",DR="#D3172E",BL="#2557E8",INK="#15171c",WH="#fff",YL="#FFC93C",GN="#3BE37F",DG="#12873f",C={cut:1};
// clip a..b seconds of the reference; fill = share of the scene used; z about (540,470); dy moves the picture
const ref=(a,b,{fill=.94,z0=1.1,z1=1.15,dy=0,cy=470}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);if(dy)x.drawImage(i,0,1908,1080,6,-200,1700,1480,240);x.drawImage(i,540-540*z,cy-cy*z+dy,1080*z,1920*z);}after&&after(u,d,at);};
const dark=(g="255,190,60")=>(u)=>{x.fillStyle="#070809";x.fillRect(-300,-100,1680,2120);const r=x.createRadialGradient(540,860,20,540,860,760+20*Math.sin(u*2));r.addColorStop(0,`rgba(${g},.26)`);r.addColorStop(1,`rgba(${g},0)`);x.fillStyle=r;x.fillRect(-300,-100,1680,2120);};
const H=(s,b,c,{lt=0,at=0,at2=.1,max=900}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,268,Math.min(62,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(178,fit(b,max));T(b,540,300+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const LAP=[.05,2.2],L={dy:-130,z0:1.1,z1:1.16},E={dy:-90,z0:1.08,z1:1.13};
// glossy dark number panel, same look as the reference's boards
const board=(X,Y,w,h,q,fn,rim="#8a6a35")=>{if(q<=0)return;const k=bk(q);x.save();x.translate(X,Y);x.scale(k,k);x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=60;x.shadowOffsetY=20;const g=x.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#2b2417");g.addColorStop(.35,"#100e0b");g.addColorStop(1,"#1d170d");x.fillStyle=g;x.beginPath();x.roundRect(-w/2,-h/2,w,h,44);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;x.strokeStyle=rim;x.lineWidth=5;x.stroke();fn(k);x.restore();};
const num=(l1,l2,c,t2,{l3,t3=99,rim,cnt}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v;board(540,900,920,l3?640:540,P(u,.02,.25),()=>{T(l1,0,l3?-190:-130,Math.min(74,fit(l1,800,"IN",900)),WH,{f:"IN",w:900,ls:-.03,a:.95});const q=P(u,w(t2),.22);if(q>0){const z=Math.min(270,fit(l2,810)),p=eo(P(u,w(t2),.7)),s=cnt?cnt(p):l2;T(s,0,(l3?0:70)+z*.42,z,c,{sc:mix(1.4,1,eo(q)),a:cl(q*3),sh:24});}const r=P(u,w(t3),.22);if(l3&&r>0)T(l3,0,250,Math.min(70,fit(l3,800,"IN",900)),YL,{f:"IN",w:900,ls:-.03,a:r});},rim);};
const inr=n=>Math.round(n).toLocaleString("en-IN");
// 100 little traders, `n` of them turn red
const crowd=(n,t0,dur=.9)=>(u,d,A)=>{const w=typeof t0=="string"?A(t0):t0;for(let i=0;i<100;i++){const X=135+(i%10)*90,Y=545+Math.floor(i/10)*84,on=i<n&&u>w+dur*i/100,q=P(u,.02+(i%10+Math.floor(i/10))*.012,.2);if(q<=0)continue;x.save();x.globalAlpha=q;const c=on?["#ff6b6b","#b00d1f"]:["#ffffff","#9aa0a8"];let g=x.createLinearGradient(X,Y+10,X,Y+48);g.addColorStop(0,c[1]);g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.beginPath();x.ellipse(X,Y+52,36,28,0,Math.PI,0);x.fill();g=x.createRadialGradient(X-6,Y-8,2,X,Y,22);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;x.beginPath();x.arc(X,Y,23,0,7);x.fill();x.strokeStyle="#d9a850";x.lineWidth=5;x.beginPath();x.arc(X,Y,27,Math.PI*1.08,-.25);x.stroke();x.fillStyle="#111";x.beginPath();x.arc(X-8,Y+2,3.4,0,7);x.arc(X+8,Y+2,3.4,0,7);x.fill();x.restore();}};
// paper plan list in the reference's clipboard look
const plan=(L,ts,{Y=900,t="Mera trade plan"}={})=>(u,d,A)=>{const h=250+L.length*150;card(540,Y,900,h,P(u,0,.25),{fill:"#a8783a",r:40},()=>{x.fillStyle="#f6f4ef";x.beginPath();x.roundRect(-424,-h/2+26,848,h-52,26);x.fill();const g=x.createLinearGradient(0,-h/2-34,0,-h/2+44);g.addColorStop(0,"#f2f2f2");g.addColorStop(1,"#8b8b8e");x.fillStyle=g;x.beginPath();x.roundRect(-120,-h/2-34,240,78,18);x.fill();T(t,0,-h/2+130,66,INK,{f:"IN",w:900,ls:-.03});L.forEach((r,i)=>{const w=typeof ts[i]=="string"?A(ts[i]):Array.isArray(ts[i])?A(...ts[i]):ts[i],q=P(u,w,.2),y=-h/2+250+i*150;x.fillStyle="#d9d2c4";x.fillRect(-370,y+48,740,3);x.strokeStyle="#a8783a";x.lineWidth=6;x.beginPath();x.roundRect(-376,y-42,56,56,12);x.stroke();T(r[0],-290,y+8,Math.min(62,fit(r[0],r[1]?400:660,"IN",900)),INK,{f:"IN",w:900,al:"left",ls:-.03});if(q>0){x.fillStyle="#a8783a";x.globalAlpha=q;x.beginPath();x.roundRect(-376,y-42,56,56,12);x.fill();x.strokeStyle="#fff";x.lineWidth=9;x.lineCap="round";x.beginPath();x.moveTo(-363,y-13);x.lineTo(-352,y);x.lineTo(-333,y-26);x.stroke();if(r[1])T(r[1],376,y+12,78,r[2]||DG,{f:"IN",w:900,al:"right",ls:-.03,sc:mix(1.3,1,eo(q))});x.globalAlpha=1;}});});};
const fol=(p,n)=>[p,n,(u,d)=>{dark()(u);card(540,860,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const BM=[
["bM",0,all(ref(5.4,6.2,{z0:1.02,z1:1.06}),H("DEKHO","MARKET",DR,{lt:1,at2:"market"})),[["magic_reveal",.05,.3]]],
["bM",1,all(ref(6.2,6.95,{z0:1.02,z1:1.06}),H("MARKET CHALTA HAI","FEAR",DR,{lt:1,at2:"fear"})),[["click","fear",.6]],{cut:1,dt:.35}],
["bM",2,all(ref(6.95,7.95,{z0:1.02,z1:1.06}),H("FEAR AUR","GREED PE",  "#8a5a12",{lt:1,at2:"greed"})),[["click","greed",.6],["cash_register","chalta",.3]],C],
["bM",3,all(ref(8.0,9.3),H("PRICE","UPAR",GN,{at2:"upar"})),[["riser",.05,.2]]],
["bM",4,all(ref(9.3,10.4),H("SAB","EXCITED!",YL,{at2:"excited"})),[["magic_reveal","excited",.35]],C],
["bM",5,all(ref(10.4,11.3,{z1:1.2}),H("AUR SAB","BUY!",GN,{at2:0})),[["click",.05,.5],["click",.2,.45],["cash_register",.35,.4]],C],
["bM",6,all(ref(11.4,12.4),H("PRICE","NEECHE",RD,{at2:"neeche"})),[["deep_whoosh",.1,.4]]],
["bM",7,all(ref(12.5,13.35),H("SAB","PANIC MEIN",RD,{at2:"panic"})),[["wrong","panic",.4]],{cut:1,shake:"panic"}],
["bM",8,all(ref(13.35,13.85,{z1:1.2}),H("AUR SAB","SELL!",RD,{at2:0})),[["click",.05,.5],["vine_boom",.2,.4]],C],
["bM",9,all(ref(14.35,14.85),H("MATLAB","KYA HUA?",INK,{lt:1,at2:"kya"})),[["riser",0,.18]]],
["bM",10,all(ref(14.85,15.7),H("TOP PE","BUY",DG,{lt:1,at2:"buy"})),[["click","buy",.6]],C],
["bM",11,all(ref(15.8,17.15),H("BOTTOM PE","SELL",DR,{lt:1,at2:"sell"})),[["deep_whoosh",.05,.3],["vine_boom","sell",.45]],{cut:1,shake:"sell"}],
["bM",12,all(ref(17.35,18.45),H("ISKO THEEK","KAISE KAREIN?",YL,{at2:"kaise"})),[["riser",.05,.22]]],
["bM",13,all(ref(18.9,19.6,{dy:-40}),H("TRADE SE","PEHLE",WH,{at2:"pehle"})),[["swish_zoom",.05,.3]]],
["bM",14,all(ref(19.5,20.25,{dy:-40}),H("TRADE SE PEHLE","PLAN BANAO",YL,{at:-1,at2:0})),[["right",.3,.45]],C],
["bM",15,all(ref(20.4,21.3,{z0:1,z1:1.02}),H("SAWAAL 1","ENTRY KAHAN?",WH,{at2:0})),[["click",.15,.55]]],
["bM",16,all(ref(21.35,22.3,{z0:1,z1:1.02}),H("SAWAAL 2","STOP LOSS?",RD,{at2:0})),[["click",.15,.55]],C],
["bM",17,all(ref(22.4,23.25,{z0:1,z1:1.02}),H("SAWAAL 3","TARGET?",GN,{at2:"target"})),[["click","target",.55],["right","kahan",.35]],C],
["bM",18,all(ref(23.75,24.85,{z0:1.02,z1:1.06}),H("MARKET","KUCH BHI KARE",DR,{lt:1,at2:"kuch"})),[["swish_zoom",.05,.3],["wrong","kuch",.25]]],
["bM",19,all(ref(25.0,26.25),H("AAP SIRF","PLAN FOLLOW",DG,{lt:1,at2:"apna"})),[["click","apna",.5],["click","plan",.5],["right","follow",.45]],C],
["bM",20,all(ref(26.9,27.4,{dy:-60}),H("KYUNKI","EMOTIONS",RD,{at2:"emotions"})),[["wrong","emotions",.3]]],
["bM",21,all(ref(27.4,28.5,{dy:-60}),H("EMOTIONS","CONTROL MEIN",YL,{at:-1,at2:"control"})),[["magic_reveal","control",.45]],C],
["bM",22,all(ref(28.6,29.7,{dy:-60}),H("TABHI STRATEGY","KAAM KAREGI",GN,{at2:"kaam"})),[["riser",.05,.18],["cash_register","kaam",.45]],C],
["bM",23,all(ref(25.3,25.9,{z0:1,z1:1.04}),H("PROFIT KI GUARANTEE?","KOI NAHI DETA",DR,{lt:1,at2:"koi"})),[["click",.05,.4],["wrong","nahi",.45]]],
["bM",25,all(ref(30.05,31.2,{z0:1,z1:1.03}),H("IS REEL KO","SAVE KAR LO","#8a5a12",{lt:1,at2:"save"})),[["click","save",.6],["magic_reveal","kar",.3]]],
["bM",26,all(ref(31.4,33.45,{z0:1.05,z1:1.1}),H("AGLE TRADE SE PEHLE","DEKHNA",DR,{lt:1,at2:"dekhna"})),[["swish_zoom","agla",.3],["click","zaroor",.45]],C],
fol("bM",28)];
if(V=="M")return[
["hM",0,all(ref(.05,1.1,L),H("ZYADATAR","TRADERS",WH,{at:-1,at2:-1})),[["vine_boom",.05,.45]]],
["hM",1,all(ref(1.1,2.25,L),H("ZYADATAR TRADERS","PAISA LOSE",RD,{at:-1,at2:0})),[["wrong",.1,.4],["deep_whoosh",.4,.3]],{cut:1,shake:0}],
["hM",2,all(ref(2.45,3.0,E),H("BECAUSE","WO...",WH,{at2:"wo"})),[["riser",0,.2]]],
["hM",3,all(ref(3.0,3.9,E),H("EK CHEEZ","NAHI SAMAJHTE",YL,{at2:"nahi"})),[["click","ek",.45],["vine_boom","nahi",.35]],C],
["hM",4,all(ref(3.95,5.25,E),H("APNE KHUD KE","EMOTIONS!",RD,{at2:"emotions"})),[["deep_whoosh",0,.3],["vine_boom","emotions",.5]],{cut:1,shake:"emotions"}],...BM];
if(V=="A")return[
["hA",0,all(ref(8.6,9.9),H("AAP","BUY KARTE HO",GN,{at:-1,at2:-1})),[["click",.05,.55],["cash_register",.35,.4]]],
["hA",1,all(ref(11.5,13.5),H("TOH MARKET","GIR JAATA HAI?",RD,{at2:"gir"})),[["deep_whoosh",0,.35],["vine_boom","gir",.45]],{cut:1,shake:"gir"}],
["hA",2,all(ref(15.9,17.1),H("AUR","BECHTE HI",DR,{lt:1,at2:"bechte"})),[["click","bechte",.5]]],
["hA",3,all(ref(28.9,29.75,{dy:-60}),H("MARKET","UPAR BHAAGA?",GN,{at2:0})),[["riser",0,.25],["cash_register","bhaag",.4]],C],
["hA",4,all(ref(3.95,5.25,E),H("YE","ITTEFAQ NAHI",RD,{at2:"ittefaq"})),[["vine_boom","ittefaq",.5]],{shake:"ittefaq"}],...BM];
if(V=="B")return[
["hB",0,all(dark("255,60,60"),crowd(88,"kareeb",1.1),H("100 MEIN SE","88 TRADERS",RD,{at:-1,at2:-1})),[["vine_boom",.05,.45],["deep_whoosh","kareeb",.35]]],
["hB",2,all(ref(.3,2.25,L),H("88 TRADERS","LOSS MEIN GAYE!",RD,{at:-1,at2:0})),[["wrong",.05,.45]],{cut:1,shake:0}],
["hB",3,all(dark(),H("YE MAIN NAHI","SEBI KA DATA",YL,{at2:"sebi"}),num("SEBI study, F&O traders","FY 2025-26",YL,"sebi")),[["swish_zoom",.05,.3],["magic_reveal","sebi",.4]]],
["bB",0,all(dark(),H("SEBI KI","NAYI STUDY",YL,{at2:"august"}),num("SEBI study","AUGUST 2026",WH,"august",{l3:"Individual F&O traders ka hisaab",t3:"nayi"})),[["click","august",.5],["click","nayi",.4]]],
["bB",2,all(ref(20.3,20.9,{z0:1,z1:1.02}),H("FINANCIAL YEAR","2025-26",WH,{at2:"26"})),[["click","26",.45]]],
["bB",3,all(dark("255,60,60"),crowd(88,.1,.8),H("NET LOSS MEIN","87.7%",RD,{at2:0})),[["vine_boom",.05,.5],["wrong","net",.35]],{cut:1,shake:0}],
["bB",6,all(ref(1.0,2.2,L),H("KUL LOSS","KITNA?",YL,{at2:"kitna"})),[["riser",0,.25]]],
["bB",7,all(dark("255,60,60"),H("SABKA MILAKAR","KUL LOSS",WH,{at:-1,at2:-1}),num("Ek saal ka net loss","₹91,685 Cr",RD,"₹91",{cnt:p=>"₹"+inr(91685*p)+" Cr"})),[["cash_register","₹91",.4],["vine_boom","crore",.5]],{cut:1,shake:"crore"}],
["bB",8,all(dark("255,60,60"),H("EK TRADER KA","AVERAGE LOSS",WH,{at2:"average"}),num("Kareeb","₹1.17 LAKH",RD,"₹1.17")),[["swish_zoom",0,.3],["vine_boom","₹1.17",.45]]],
["bB",11,all(ref(2.45,3.8,E),H("RUKO,","EK AUR BAAT",YL,{at2:"ek"})),[["deep_whoosh",0,.35]]],
["bB",12,all(dark(),H("SIRF","CHARGES + TAX",YL,{at2:"charges"}),num("Brokerage, STT, GST...","₹24,800 Cr",YL,"₹24",{cnt:p=>"₹"+inr(24800*p)+" Cr"})),[["click","charges",.4],["click","tax",.4],["cash_register","₹24",.5]]],
["bB",14,all(ref(17.35,18.3),H("TOH KYA F&O","BAND KAREIN?",RD,{at2:"band"})),[["riser",0,.22],["click","band",.45]]],
["bB",16,all(ref(27.9,28.6,{dy:-60}),H("FAISLA","AAPKA HAI",YL,{at2:"aapka"})),[["magic_reveal","aapka",.35]]],
["bB",17,all(ref(18.95,20.2,{dy:-40}),H("PAR PEHLE","3 KAAM KARO",YL,{at2:"3"})),[["click","3",.5]]],
["bB",18,all(ref(.6,2.2,L),H("KAAM 1: UDHAAR KA PAISA","KABHI NAHI",RD,{at2:"kabhi"})),[["click",.05,.5],["wrong","kabhi",.45]],{shake:"kabhi"}],
["bB",21,all(ref(20.45,23.25,{z0:1,z1:1.02}),H("KAAM 2: TRADE SE PEHLE","PLAN LIKHO",GN,{at2:"entry"})),[["click",.05,.5],["click","entry",.45],["click","stop",.45],["right","target",.45]]],
["bB",24,all(ref(26.42,26.62,{z0:1,z1:1}),H("KAAM 3","SAAL KA HISAAB",DR,{lt:1,at2:"apna"}),plan([["Total profit","₹ ?"],["Total loss","₹ ?",DR],["Charges, tax","₹ ?",DR]],["apna","hisaab","charges"],{t:"Poore saal ka hisaab"})),[["click",.05,.5],["click","apna",.4],["click","hisaab",.4],["right","charges",.45]]],
["bB",27,all(dark("255,60,60"),crowd(88,0,.5),H("AAP 88 MEIN HO,","YA 12 MEIN?",YL,{at2:"ya"})),[["wrong","88",.35],["magic_reveal","12",.4]]],
["bB",29,all(ref(26.95,28.4,{dy:-60}),H("KHUD SE","SACH BOLO",YL,{at2:"sach"})),[["deep_whoosh","sach",.35]]],
["bB",30,all(ref(30.05,31.1,{z0:1,z1:1.03}),H("REEL KO","SAVE KAR LO","#8a5a12",{lt:1,at2:0})),[["click",.1,.6]]],
fol("bB",31)];
const EL=ref(26.42,26.62,{z0:1,z1:1});
return[
["hC",0,all(ref(20.5,21.3,{z0:1,z1:1.02}),H("ENTRY","PATA HAI?",GN,{at:-1,at2:-1})),[["click",.05,.55]]],
["hC",1,all(ref(12.4,13.8),H("PAR","EXIT NAHI?",RD,{at2:"exit"})),[["wrong","nahi",.45]],{cut:1,shake:"nahi"}],
["hC",2,all(ref(2.5,3.9,E),H("YE TRADING NAHI,","TUKKA HAI!",YL,{at2:"tukka"})),[["deep_whoosh",0,.3],["vine_boom","tukka",.5]],{shake:"tukka"}],
["bC",0,all(ref(18.9,20.25,{dy:-40}),H("1 MINUTE MEIN","TRADE PLAN",YL,{at2:"trade"})),[["magic_reveal",.05,.35],["right","banana",.4]]],
["bC",2,all(dark(),H("EXAMPLE","MAAN LO",WH,{at2:0}),num("Account mein","₹50,000",YL,"₹50",{cnt:p=>"₹"+inr(50000*p)})),[["cash_register","₹50",.45]]],
["bC",4,all(ref(1.0,2.2,L),H("SAWAAL 1: EK TRADE MEIN","KITNA LOSS?",RD,{at2:"kitna"})),[["click",.05,.5],["riser","kitna",.2]]],
["bC",7,all(dark("255,60,60"),H("₹50,000 KA","1%",YL,{at2:"1"}),num("Ek trade ka max loss","₹500",RD,"₹500")),[["click","1",.45],["vine_boom","₹500",.45]]],
["bC",9,all(ref(20.4,21.2,{z0:1,z1:1.02}),H("SAWAAL 2: ENTRY?","₹100",WH,{at2:"₹100"})),[["click",.05,.5],["cash_register","₹100",.4]]],
["bC",12,all(ref(21.4,22.35,{z0:1,z1:1.02}),H("SAWAAL 3: GALAT HUE TOH?","₹98 PAR EXIT",RD,{at2:"98"})),[["click",.05,.5],["wrong","galat",.3],["click","98",.5]]],
["bC",16,all(ref(22.0,22.4,{z0:1,z1:1.02}),H("YAHI HAI","STOP LOSS",RD,{at2:"stop"})),[["vine_boom","stop",.4]],C],
["bC",17,all(dark("255,60,60"),H("HAR SHARE PAR","RISK",WH,{at2:"risk"}),num("₹100 - ₹98","₹2",RD,"₹2")),[["click","risk",.4],["cash_register","₹2",.45]]],
["bC",19,all(dark(),H("KITNE SHARE?","₹500 ÷ ₹2",YL,{at2:"2"}),num("₹500 ÷ ₹2 =","250",GN,"250",{l3:"share, isse zyada nahi",t3:"isse"})),[["click","₹500",.4],["click","2",.45],["cash_register","250",.5],["right","isse",.4]]],
["bC",23,all(ref(22.45,23.25,{z0:1,z1:1.02}),H("SAWAAL 4: TARGET?","₹104",GN,{at2:"104"})),[["click",.05,.5],["cash_register","104",.45]]],
["bC",26,all(dark(),H("RISK : REWARD","1 : 2",YL,{at2:"reward"}),(u,d,A)=>{board(300,900,430,520,P(u,A("risk"),.22),()=>{T("RISK",0,-110,78,WH,{f:"IN",w:900});T("₹2",0,130,230,RD,{sh:20});},"#a3323f");board(780,900,430,520,P(u,A("reward"),.22),()=>{T("REWARD",0,-110,78,WH,{f:"IN",w:900});T("₹4",0,130,230,GN,{sh:20});},"#2c8a52");}),[["click","risk",.45],["cash_register","reward",.45]]],
["bC",28,all(EL,H("MARKET SE PEHLE","4 LINE LIKHO",DR,{lt:1,at2:"4"}),plan([["Max loss","₹500",DR],["Entry","₹100",INK],["Stop loss","₹98",DR],["Target","₹104",DG]],["4",["market"],["khulne"],["pehle"]])),[["click","4",.45],["click","market",.45],["click","khulne",.45],["right","pehle",.5]]],
["bC",30,all(ref(11.5,13.7),H("DHYAAN: GAP DOWN MEIN","LOSS ZYADA BHI",RD,{at2:"loss"})),[["deep_whoosh","gap",.35],["wrong","zyada",.4]]],
["bC",33,all(ref(25.1,26.1),H("SIRF EXAMPLE HAI,","SALAH NAHI",DR,{lt:1,at2:"stock"})),[["click",.05,.45]]],
["bC",35,all(ref(30.05,31.1,{z0:1,z1:1.03}),H("REEL KO","SAVE KAR LO","#8a5a12",{lt:1,at2:0})),[["click",.1,.6]]],
fol("bC",36)];}
