// the reference's own audience shots (wf/, never the creator), full screen; our headings, journal page and trade board on top
export const top=.3,acc="#FFD60A",foot="Education only. Not advice to buy or sell.",imgs=["av.png","c_journal.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,fit,tick,obj}=K,RD="#FF3B3B",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#2BE86A",DG="#12833a",DR="#d42222",C={cut:1};
const A2=(A,v)=>typeof v=="string"?A(v):v;
const SEG=[[983,1055],[1118,1187]];
// plays the shot from frame a; at the end of a short shot it runs back again
const ref=(a,{z0=1.03,z1=1.08,cx=540,cy=850,dim=0}={})=>{const g=SEG.find(s=>a<=s[1]),n=g[1]-g[0];return(u,d)=>{let k=(a-g[0]+30*u)%(2*n);if(k>n)k=2*n-k;const i=fr(g[0]+k);if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z,1080*z,1920*z);}if(dim){x.fillStyle=`rgba(6,8,14,${dim})`;x.fillRect(0,0,1080,1920);}};};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const H=(s,b,c,{at=0,at2=.1,max=940}={})=>(u,d,A)=>{const g=x.createLinearGradient(0,0,0,760);g.addColorStop(0,"rgba(0,0,0,.55)");g.addColorStop(.6,"rgba(0,0,0,.42)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,1080,760);const p=P(u,A2(A,at),.18),q=P(u,A2(A,at2),.2);if(s&&p>0)T(s,540,278,Math.min(66,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p,ls:-.03,sh:18});if(b&&q>0){const z=Math.min(210,fit(b,max));T(b,540,312+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:34});}};
// journal page: rows [text,at,color]; already written rows have at<0
const page=(ttl,R,{y=600,h=720,z=58,rot=-.012,pen=1}={})=>(u,d,A)=>card(540,y+h/2,940,h,1,{fill:"#fbf6e6",r:30,rot},()=>{const t=-h/2;for(let i=0;i<9;i++){x.fillStyle="#22262e";x.beginPath();x.roundRect(-400+i*98,t-24,18,56,9);x.fill();}
 T(ttl,-410,t+104,58,INK,{f:"IN",w:900,al:"left",ls:-.03});x.fillStyle="#d8483f";x.fillRect(-410,t+126,820,5);const st=(h-150)/Math.max(R.length,4);
 R.forEach((r,i)=>{const Y=t+140+st*(i+.68);x.fillStyle="#b9cbe6";x.fillRect(-410,Y+20,820,3);const w=A2(A,r[1]);if(w>u)return;const p=w<0?1:cl((u-w)/.5),s=r[0],zz=Math.min(z,fit(s,800,"PP",800));x.save();x.beginPath();x.rect(-420,Y-90,860*p,130);x.clip();T(s,-404,Y,zz,r[2]||"#1d3fae",{f:"PP",w:800,al:"left"});x.restore();
  if(pen&&p<1){x.save();x.translate(-404+800*p*.8,Y-6);x.rotate(.6);x.fillStyle="#f2b705";x.fillRect(-9,-150,18,130);x.fillStyle="#e9c9a0";x.beginPath();x.moveTo(-9,-20);x.lineTo(9,-20);x.lineTo(0,4);x.fill();x.restore();}});});
// 20 trades: first 10 profit, then 10 loss; gone = first 6 losses fall out
const board=(o={})=>(u,d,A)=>{const w=o.w===undefined?-9:A2(A,o.w),l=o.l===undefined?-9:A2(A,o.l),g=o.g===undefined?1e9:A2(A,o.g),m=o.m===undefined?1e9:A2(A,o.m);for(let i=0;i<20;i++){const c=i%5,r=Math.floor(i/5),X=172+c*184,Y=(o.y||690)+r*172,L=i>=10,j=i-10,on=L?u>l+j*.05:u>w+i*.05,bad=L&&j<6,gq=bad?cl((u-g-j*.07)/.45):0;if(gq>=1)continue;const ap=o.pop?bk(P(u,i*.025,.2)):1;if(ap<=0)continue;x.save();x.globalAlpha=1-gq;x.translate(X,Y+gq*gq*520);x.rotate(gq*(j%2?1:-1)*.8);x.scale(ap,ap);x.shadowColor="rgba(0,0,0,.5)";x.shadowBlur=24;x.shadowOffsetY=8;x.fillStyle=!on?"#e9edf5":L?RD:"#1fbf55";x.beginPath();x.roundRect(-82,-74,164,148,26);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;
 T(on?(L?"LOSS":"PROFIT"):"TRADE",0,-18,30,on?WH:"#68738a",{f:"IN",w:900,ls:-.02});T(on?(o.amt?(L?"−₹1,000":"+₹1,000"):(L?"✕":"✓")):String(i+1),0,on&&o.amt?36:44,on&&o.amt?35:62,on?WH:INK,{f:"IN",w:900,ls:-.04});
 if(bad&&u>m+j*.06){x.strokeStyle=YL;x.lineWidth=9;x.beginPath();x.roundRect(-86,-78,172,156,28);x.stroke();}x.restore();}};
const big=(s,y,c,at,{max=960,z=330}={})=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,max)),c,{sc:mix(1.5,1,eo(q)),a:cl(q*3),sh:34});};
const line=(s,y,c,at,z=64)=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,940,"IN",900)),c,{f:"IN",w:900,a:q,ls:-.03,sh:18});};
const cnt=(a,b,y,c,at,dur=.7)=>(u,d,A)=>{const w=A2(A,at),q=P(u,w-.1,.15);if(q>0)T(Math.round(mix(a,b,eo(P(u,w,dur))))+"%",540,y,330,c,{a:q,sh:40});};
const chips=(L,y0,dy=200)=>(u,d,A)=>L.forEach((r,i)=>card(540,y0+i*dy,900,164,P(u,A2(A,r[1]),.24),{r:36,fill:r[2]||"#fff"},()=>{tick(-360,0,46,!!r[3]);T(r[0],-280,24,Math.min(68,fit(r[0],660,"IN",900)),r[2]?WH:INK,{f:"IN",w:900,al:"left",ls:-.03});}));
const weeks=n=>(u,d)=>{for(let i=0;i<4;i++){const X=168+i*248,on=i+1==n,dn=i+1<n;x.save();x.translate(X,640);const k=on?1+.05*Math.sin(u*5):1;x.scale(k,k);x.shadowColor="rgba(0,0,0,.5)";x.shadowBlur=26;x.fillStyle=on?YL:dn?"#1fbf55":"#e9edf5";x.beginPath();x.roundRect(-112,-90,224,180,30);x.fill();x.shadowBlur=0;T("HAFTA",0,-28,38,dn?WH:INK,{f:"IN",w:900,ls:-.02});T(dn?"✓":String(i+1),0,62,92,dn?WH:INK,{f:"IN",w:900});x.restore();}};
const bars=(hl,at=0)=>(u,d,A)=>[["Bina setup",6],["Jaldi entry",3],["SL hataya",1]].forEach((r,i)=>{const w=A2(A,at),q=eo(P(u,w+i*.12,.6)),Y=850+i*175,on=!hl||i==0;card(540,Y,920,150,1,{r:32,fill:on?"#fff":"rgba(255,255,255,.35)"},()=>{T(r[0],-425,20,52,INK,{f:"IN",w:900,al:"left",ls:-.03});for(let j=0;j<r[1];j++)if(q>j/6){x.fillStyle=i==0?DR:"#8a93a6";x.beginPath();x.roundRect(-70+j*62,-36,50,72,12);x.fill();}T(String(r[1]),425,24,72,i==0?DR:INK,{f:"IN",w:900,al:"right"});});});
const fol=(p,n)=>[p,n,(u,d)=>{ref(1118)(u,d);card(540,860,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75,BL="#2557E8";x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const J=(X,Y,w,at=0)=>(u,d,A)=>obj("c_journal",X,Y,w,u,P(u,A2(A,at),.35));
const D=.74,D2=.8;
const BM=[
["bM",0,all(ref(1118,{z0:1.02,z1:1.07,cx:540}),H("BAAT HAI","WIN RATE KI",YL,{at2:"win"})),[["deep_whoosh",0,.3],["vine_boom","win",.35]],{shake:"win"}],
["bM",1,all(ref(990),H("ISKE LIYE","NAYI STRATEGY",WH,{at2:.2}),(u,d,A)=>K.cross(540,430,980,P(u,A("nahi"),.3))),[["swish_zoom",.05,.3],["wrong","nahi",.45]]],
["bM",3,all(ref(1140,{dim:.55}),H("BAS","EK AADAT",YL,{at2:"ek"}),J(540,960,860,"ek")),[["click","ek",.45]]],
["bM",4,all(ref(1155,{dim:.55}),H("NAAM HAI","TRADING JOURNAL",GN,{at2:0}),J(540,960,980,-1)),[["magic_reveal",0,.4]],{cut:1}],
["bM",5,all(ref(1125,{dim:D}),H("YAANI","HAR TRADE LIKHO",YL,{at2:"har"}),page("TRADE JOURNAL",[["Trade 1: setup tha, +₹1,000",.05,DG],["Trade 2: jaldi entry, −₹1,000",.45,DR],["Trade 3: setup tha, +₹1,000",.85,DG]])),[["click",.1,.4],["click",.5,.4],["click",.9,.4]]],
["bM",6,all(ref(1135,{z0:1.16,z1:1.24,cx:300}),H("EK TRADER NE","KHUD BATAYA",YL,{at2:"bataya"})),[["swish_zoom",.05,.3]]],
["bM",7,all(ref(1122,{z0:1.1,z1:1.03,cx:540}),H("PEHLE KIYA","VIDEOS + SETUPS",WH,{at2:"videos"})),[["click","videos",.45],["click",["setups"],.45]],C],
["bM",9,all(ref(1140,{z0:1.2,z1:1.13,cx:800}),H("PHIR BHI","LOSS PE LOSS",RD,{at2:"loss"})),[["wrong","loss",.5]],{cut:1,shake:"loss"}],
["bM",10,all(ref(1128,{z0:1.12,z1:1.2,cx:540}),H("BAAKI SAB CHHODA","SIRF JOURNALING",GN,{at2:"sirf"})),[["click","baaki",.4],["cash_register","sirf",.4]]],
["bM",12,all(ref(1118,{z0:1.24,z1:1.16,cx:420}),H("TAB PATA CHALA","EK HI GALTI",YL,{at2:"ek"})),[["riser",.05,.2],["vine_boom","ek",.45]]],
["bM",14,all(ref(1145,{z0:1.05,z1:1.12,cx:640}),H("AUR WO BHI","BAAR BAAR!",RD,{at2:0})),[["click",.05,.5],["click",.35,.5]],{cut:1,shake:0}],
["bM",15,all(ref(985,{dim:D}),H("AB DEKHO","EK EXAMPLE",YL,{at2:"example"}),board({pop:1,w:99,l:99,y:720})),[["quick_whoosh",.05,.3],["click","20",.5]]],
["bM",17,all(ref(985,{dim:D}),H("20 TRADE","10 PROFIT · 10 LOSS",WH,{at:-1,at2:"10"}),board({w:"10",l:"loss",y:720})),[["cash_register","profit",.4],["wrong","loss",.4]],C],
["bM",19,all(ref(1010,{dim:D}),H("YAANI WIN RATE","50%",YL,{at2:"50%"}),board({y:720})),[["vine_boom","50%",.4]],C],
["bM",20,all(ref(1010,{dim:D}),H("HAR TRADE MEIN","₹1,000",WH,{at2:"₹1,000"}),board({y:720,amt:1})),[["cash_register","₹1,000",.4]],C],
["bM",22,all(ref(1118,{dim:D}),H("+₹10,000 − ₹10,000","",WH,{at:"charges"}),big("₹0",980,RD,"₹0",{z:560}),line("charges alag se",1180,WH,"₹0")),[["riser",.1,.2],["deep_whoosh","₹0",.3],["vine_boom","₹0",.45]],{shake:"₹0"}],
["bM",24,all(ref(1140,{dim:D}),H("AB","JOURNAL KHOLA",YL,{at2:"journal"}),J(540,960,900,0)),[["quick_whoosh","journal",.4]]],
["bM",25,all(ref(1000,{dim:D}),H("10 LOSS MEIN SE","6 BINA SETUP",YL,{at2:"6"}),board({y:720,m:"6"})),[["wrong","6",.45],["click",["bina"],.45]]],
["bM",27,all(ref(1000,{dim:D}),H("YE 6 HATAO","BACHE 14",GN,{at2:"14"}),board({y:720,m:-9,g:"hatao"})),[["swish_zoom","hatao",.45],["click","14",.5]],C],
["bM",29,all(ref(1020,{dim:D}),H("14 TRADE MEIN","10 PROFIT · 4 LOSS",WH,{at2:"10"}),board({y:720,g:-9})),[["cash_register","profit",.4],["click","4",.5]],C],
["bM",31,all(ref(1118,{dim:D}),H("NAYA WIN RATE","",WH),cnt(50,71,960,GN,"71%"),line("14 mein se 10 trade profit mein",1130,WH,"71%",56)),[["riser",.05,.25],["cash_register","71%",.5]],{shake:"71%"}],
["bM",33,all(ref(1130,{dim:D}),H("₹0 KI JAGAH","",WH),big("+₹6,000",950,GN,"₹6,000",{z:330}),line("₹10,000 profit − ₹4,000 loss",1110,WH,"₹6,000",56)),[["cash_register","₹6,000",.55]]],
["bM",35,all(ref(1118,{z0:1.02,z1:1.07,cx:540}),H("STRATEGY WAHI","GALTI HATI!",GN,{at:"wahi",at2:"galti"})),[["click","wahi",.4],["magic_reveal","galti",.4]]],
["bM",37,all(ref(1035),H("80% KI GUARANTEE?","KOI NAHI DETA",RD,{at:"80%",at2:"nahi"})),[["riser",.05,.2],["wrong","nahi",.45]]],
["bM",39,all(ref(1135,{z0:1.16,z1:1.24,cx:300}),H("GALTI DIKHEGI","TABHI SUDHREGI",YL,{at:"galti",at2:"sudhregi"})),[["click","galti",.45],["magic_reveal","sudhregi",.35]]],
["bM",41,all(ref(1125,{dim:D}),H("AAJ SE","HAR TRADE LIKHO",YL,{at2:"apna"}),page("AAJ KA TRADE",[["Kyun liya?",.2],["Entry, SL, target?",.6],["Plan follow kiya?",1.0]])),[["click",.25,.4],["click",.65,.4],["click",1.05,.4]]],
["bM",42,all(ref(1118),H("AAP JOURNAL BANATE HO?","HAAN YA NA?",YL,{at2:"haan"})),[["swish_zoom",.05,.3]]],
fol("bM",44)];
const R5=n=>{const t=["1. Kyun: support par bounce","2. Entry, SL, target","3. Risk: ₹500","4. Mood: darr ya laalach?","5. Plan follow: haan / nahi"];return i=>t.slice(0,n+1).map((s,j)=>[s,j<n?-1:i]);};
const BB=[
["bB",0,all(ref(985,{dim:D}),H("PEHLI CHEEZ","TRADE KYUN?",YL,{at2:.35}),page("TRADE JOURNAL",R5(0)("trade"))),[["click",.05,.5],["click","trade",.4]]],
["bB",3,all(ref(1000,{dim:D}),H("BAS","1 LINE KAAFI",GN,{at2:"1"}),page("TRADE JOURNAL",R5(0)(-1))),[["magic_reveal","1",.35]],C],
["bB",4,all(ref(1015,{dim:D}),H("DOOSRI CHEEZ","ENTRY, SL, TARGET",YL,{at2:"entry"}),page("TRADE JOURNAL",R5(1)("entry"))),[["click",.05,.5],["click","entry",.4]]],
["bB",6,all(ref(1118),H("KAB LIKHNA HAI?","ORDER SE PEHLE!",RD,{at2:"order"})),[["vine_boom","pehle",.4]],{shake:"pehle"}],
["bB",7,all(ref(1010,{dim:D}),H("TEESRI CHEEZ","KITNA RISK?",YL,{at2:"kitna"}),page("TRADE JOURNAL",R5(2)("risk"))),[["click",.05,.5],["cash_register","risk",.35]]],
["bB",9,all(ref(1130,{dim:D}),H("RISK LIKHO","RUPAYE MEIN",GN,{at2:"rupaye"}),chips([["₹500 risk","rupaye",0,1],["\"Thoda sa risk\"","andaaze",0,0]],830,220)),[["cash_register","rupaye",.4],["wrong","andaaze",.45]]],
["bB",11,all(ref(1000,{dim:D}),H("CHAUTHI CHEEZ","DIMAAG MEIN KYA THA?",YL,{at2:"dimaag"}),page("TRADE JOURNAL",R5(3)("dimaag"))),[["click",.05,.5],["riser","dimaag",.2]]],
["bB",13,all(ref(1122,{z0:1.1,z1:1.03,cx:540,dim:.45}),H("SACH SACH LIKHO","",WH),chips([["Darr","darr","#7b3ff2",0],["Laalach","laalach","#e08a00",0],["Loss waapas laana","pichla",DR,0]],760)),[["click","darr",.5],["click","laalach",.5],["wrong","pichla",.45]]],
["bB",15,all(ref(1020,{dim:D}),H("PAANCHVI","SABSE ZAROORI!",RD,{at2:"sabse"}),page("TRADE JOURNAL",R5(3)(-1))),[["deep_whoosh",.05,.35],["vine_boom","sabse",.4]],{shake:"sabse"}],
["bB",17,all(ref(1000,{dim:D}),H("TRADE BAND HONE PAR","PLAN FOLLOW KIYA?",YL,{at2:"plan"}),page("TRADE JOURNAL",R5(4)("plan"))),[["click","plan",.45]],C],
["bB",19,all(ref(1118,{dim:.4}),H("DHYAAN DO!","",WH),chips([["Profit ya loss?","profit",0,0],["Plan follow kiya?","nahi","#1fbf55",1]],800,230)),[["riser",.05,.2],["wrong","profit",.35],["cash_register","nahi",.35]]],
["bB",22,all(ref(1125,{dim:.55}),H("GALAT TRADE MEIN BHI","KABHI PROFIT",GN,{at2:"profit"}),big("+₹2,000",980,GN,"profit",{z:260})),[["cash_register","profit",.45]]],
["bB",24,all(ref(1140,{dim:.6}),H("PAR WAHI AADAT","BADA LOSS",RD,{at2:"bada"}),big("−₹20,000",980,RD,"loss",{z:260})),[["deep_whoosh","bada",.3],["vine_boom","loss",.4]],{shake:"loss"}],
["bB",26,all(ref(985,{dim:D}),H("SAATH MEIN","CHART SCREENSHOT",YL,{at2:"screenshot"}),(u,d,A)=>card(540,960,860,640,P(u,A("chart"),.25),{fill:"#101623",rot:-.02},()=>{let p=0;for(let i=0;i<13;i++){const o=p,c=[60,95,40,120,150,110,170,205,180,240,215,270,300][i];p=c;if(u<A("chart")+.1+i*.05)break;const X=-360+i*60,up=c>=o;x.fillStyle=up?"#2BE86A":RD;x.fillRect(X+14,170-Math.max(o,c)-26,4,Math.abs(c-o)+52);x.fillRect(X,170-Math.max(o,c),32,Math.max(8,Math.abs(c-o)));}T("Entry",-300,240,46,YL,{f:"PP",w:800});T("Exit",330,-190,46,YL,{f:"PP",w:800});}),(u,d,A)=>{const w=A("screenshot"),q=u-w;if(q>0&&q<.25){x.fillStyle=`rgba(255,255,255,${.8*(1-q/.25)})`;x.fillRect(0,0,1080,1920);}}),[["click","chart",.45],["camera_shutter","screenshot",.5]]],
["bB",28,all(ref(1000,{dim:D}),H("APP NAHI CHAHIYE","COPY YA NOTES",GN,{at2:"copy"}),J(540,960,900,"copy")),[["wrong",.1,.3],["magic_reveal","copy",.35]]],
["bB",31,all(ref(1118),H("HAR SUNDAY","SIRF 10 MINUTE",YL,{at2:"sirf"})),[["click","sunday",.5],["vine_boom","10",.35]]],
["bB",32,all(ref(1010,{dim:D}),H("HAFTE MEIN PLAN","KITNI BAAR TOOTA?",RD,{at2:"kitni"}),(u,d,A)=>["Mon","Tue","Wed","Thu","Fri"].forEach((s,i)=>card(172+i*184,900,160,300,P(u,.1+i*.09,.2),{r:28},()=>{T(s,0,-70,50,INK,{f:"IN",w:900});if(u>A("plan")+i*.12)tick(0,50,52,i!=1&&i!=3);}))),[["click","plan",.45],["wrong","toota",.4]]],
["bB",34,all(ref(990),H("AGLE TRADE SE PEHLE","SAVE KAR LO",YL,{at:"agla",at2:"save"}),(u,d,A)=>card(540,1010,220,300,P(u,A("save"),.3),{fill:YL,r:30},()=>{x.fillStyle=INK;x.beginPath();x.moveTo(-56,-90);x.lineTo(56,-90);x.lineTo(56,90);x.lineTo(0,40);x.lineTo(-56,90);x.fill();})),[["magic_reveal","save",.35],["click","khol",.45]]],
fol("bB",37)];
const BC=[
["bC",0,all(ref(985),H("SIRF","4 HAFTE KA PLAN",YL,{at2:"4"}),weeks(0)),[["deep_whoosh",.02,.35],["click","plan",.45]]],
["bC",1,all(ref(1118,{dim:.55}),H("HAFTA 1","KUCH MAT BADLO",WH,{at2:"kuch"}),weeks(1)),[["click",.05,.5],["wrong","mat",.35]]],
["bC",3,all(ref(1125,{dim:D}),H("HAFTA 1","BAS LIKHO",GN,{at:-1,at2:"har"}),page("HAFTA 1",[["Mon: 2 trade, 1 profit",.1],["Tue: 1 trade, loss",.4,DR],["Wed: koi trade nahi",.7],["Thu: 1 trade, profit",1.0,DG]],{y:590,h:740})),[["click",.1,.4],["click",.4,.4],["click",.7,.4]],C],
["bC",4,all(ref(1000,{dim:D}),H("HAFTA 2","SAARE LOSS NIKALO",RD,{at2:"apne"}),board({y:720,g:99,w:99})),[["click",.05,.5],["wrong","loss",.4]]],
["bC",6,all(ref(1015,{dim:D}),H("HAR LOSS KE AAGE","WAJAH LIKHO",YL,{at2:"wajah"}),page("MERE LOSS",[["Loss 1:",-1,DR],["Loss 2:",-1,DR],["Loss 3:",-1,DR]])),[["click","wajah",.5]],C],
["bC",8,all(ref(1015,{dim:D}),H("KYA THI","WAJAH?",YL,{at:-1,at2:-1}),page("MERE LOSS",[["Loss 1: jaldi entry","jaldi",DR],["Loss 2: stop loss hataya","stop",DR],["Loss 3: bina setup trade","bina",DR]])),[["click","jaldi",.5],["click","stop",.5],["wrong","bina",.4]],C],
["bC",11,all(ref(1118,{dim:.5}),H("HAFTA 3","GINO!",YL,{at2:"gino"}),weeks(3)),[["click",.05,.5],["vine_boom","gino",.4]],{shake:"gino"}],
["bC",12,all(ref(1000,{dim:D}),H("KAUN SI GALTI","SABSE ZYADA BAAR?",WH,{at2:"sabse"}),bars(0,"galti")),[["riser","galti",.2],["wrong","zyada",.4]]],
["bC",14,all(ref(1000,{dim:D}),H("AB SIRF","ISI EK KO THEEK",GN,{at:"sirf",at2:"ek"}),bars(1,-9)),[["click","ek",.5],["magic_reveal","theek",.35]],C],
["bC",16,all(ref(1035),H("BAAKI SAB","ABHI CHHOD DO",WH,{at2:"abhi"})),[["swish_zoom","abhi",.4]]],
["bC",17,all(ref(1118,{dim:.5}),H("HAFTA 4","PHIR SE GINO",YL,{at2:"phir"}),weeks(4)),[["click",.05,.5],["click","gino",.4]]],
["bC",18,all(ref(1125,{dim:.45}),H("KAM HUI?","AGLI PAKDO!",GN,{at:"kam",at2:"agli"}),big("6 → 2",990,GN,"kam",{z:360})),[["cash_register","kam",.4],["click","agli",.45]]],
["bC",20,all(ref(1140,{dim:.45}),H("NAHI HUI?","QUANTITY AADHI",RD,{at2:"quantity"}),big("100 → 50",990,YL,"aadhi",{z:300}),line("jab tak sudhar na jaaye",1150,WH,"sudhar",60)),[["wrong",.05,.4],["click","aadhi",.45]]],
["bC",23,all(ref(985),H("AUR","EK SACH SUNO",YL,{at2:"ek"})),[["riser",.05,.25]]],
["bC",24,all(ref(1140,{z0:1.2,z1:1.13,cx:800}),H("BREAKEVEN PAR AANA","BURI BAAT NAHI",GN,{at2:"buri"})),[["click","breakeven",.45],["magic_reveal","buri",.35]]],
["bC",26,all(ref(1130,{dim:.5}),H("MATLAB AAPNE","PAISE BAHANA ROKA",GN,{at2:"paise"}),chips([["Pehle: −₹10,000","aapne",0,0],["Ab: ₹0","rok",0,1]],830,220)),[["wrong","aapne",.3],["cash_register","rok",.4]]],
["bC",28,all(ref(1020),H("MARKET MEIN","TIKE RAHOGE",YL,{at2:"tike"}),line("TABHI SEEKHOGE",610,WH,"seekhoge",74)),[["click","tike",.45],["click","seekhoge",.45]]],
["bC",30,all(ref(1118,{dim:.6}),H("4 HAFTE BAAD BHI","LOSS HI LOSS?",RD,{at2:"loss"}),(u,d,A)=>K.line([[0,1],[.12,.9],[.2,.95],[.35,.7],[.45,.76],[.6,.45],[.7,.5],[.85,.2],[1,.06]],P(u,.2,1.6),130,1290,820,560,RD)),[["deep_whoosh",.1,.3],["wrong","loss",.4]]],
["bC",32,all(ref(1135,{dim:.6}),H("TOH RUK JAO","PAPER TRADING",GN,{at2:"asli"}),chips([["Asli paisa","asli",0,0],["Bina paise practice","practice",0,1]],830,220)),[["vine_boom","ruk",.35],["wrong","asli",.35],["cash_register","practice",.35]],{shake:"ruk"}],
["bC",35,all(ref(990),H("AAPKI SABSE BADI","GALTI KAUN SI?",YL,{at2:"galti"})),[["swish_zoom",.05,.3],["click","galti",.45]]],
["bC",37,all(ref(1118),H("NEECHE COMMENT KARO","PEHLA KADAM YAHI",GN,{at2:"pehla"})),[["magic_reveal","pehla",.35]],C],
fol("bC",39)];
const HK={
M:[["hM",0,all(ref(1128,{z0:1.12,z1:1.2,cx:540}),H("WIN RATE","50% → 80%",YL,{at:-1,at2:-1})),[["deep_whoosh",0,.4],["riser",.2,.2]]],["hM",1,all(ref(1118,{z0:1.24,z1:1.16,cx:420}),H("50% → 80%","KAISE?",GN,{at:-1,at2:"kaise"})),[["vine_boom","kaise",.4]],{cut:1,shake:"kaise"}]],
A:[["hA",0,all(ref(985,{dim:.7}),H("10 JEETE · 10 HAARE","10 vs 10",YL,{at:-1,at2:-1}),board({y:720,w:-9,l:"haare"})),[["cash_register",.1,.4],["wrong","haare",.45]]],["hA",2,all(ref(1118,{dim:.6}),H("JEB MEIN AAYA","",WH,{at:-1}),big("₹0!",980,RD,"₹0",{z:560})),[["vine_boom","₹0",.5]],{shake:"₹0"}],["hA",3,all(ref(1145,{z0:1.05,z1:1.12,cx:640}),H("GALTI","KAHAN HAI?",YL,{at:-1,at2:"kahan"})),[["riser",.05,.25]]]],
B:[["hB",0,all(ref(1118),H("TRADE TOH ROZ","LIKHTE HO KYA?",YL,{at:-1,at2:-1})),[["deep_whoosh",0,.4],["click","likhte",.45]]],["hB",2,all(ref(990),H("","NAHI?",RD,{at2:0})),[["wrong",.02,.5]],{shake:0}],["hB",3,all(ref(1125,{dim:D}),H("AAJ SE LIKHO","YE 5 CHEEZEIN",GN,{at:-1,at2:"5"}),page("TRADE JOURNAL",[["1.",.1],["2.",.25],["3.",.4],["4.",.55],["5.",.7]],{pen:0})),[["magic_reveal","5",.4]]]],
C:[["hC",0,all(ref(1000),H("2 LOSS HUE,","STRATEGY BADAL DI?",RD,{at:-1,at2:-1})),[["wrong",.1,.5],["swish_zoom","strategy",.4]]],["hC",2,all(ref(1118,{z0:1.02,z1:1.07,cx:540}),H("","RUKO!",YL,{at2:0})),[["vine_boom",.02,.5]],{shake:0}],["hC",3,all(ref(1130),H("DIKKAT STRATEGY MEIN NAHI","KAHIN AUR HAI",GN,{at2:"kahin"})),[["wrong","nahi",.4],["riser","kahin",.25]],C]]};
return [...HK[V],...(V=="M"||V=="A"?BM:V=="B"?BB:BC)];}
