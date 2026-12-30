// CINEMATIC B-ROLL (version C): full-screen film clips, each used once, slow camera moves, soft dissolves, one key line at a time
const O=await(await fetch("clips.json")).json();
export const cine=1,top=.5,acc="#35F01A",foot="Data: NSE closing prices. Education only. Not financial advice.",imgs=["logo.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,io,bk,mix,cl,fr,card,fit}=K,BL="#2557E8",INK="#1b2030",WH="#fff",GL="#35F01A",RR="#FF4B4B",YL="#FFD028",N=-1,C={cut:1};
const A2=(A,v)=>typeof v=="string"?A(v):v,all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
let prev=null;
// k = clip; m = camera: in, out, left, right
const DY={};
const put=(k,i,z,px)=>{const y=900-900*z+(DY[k]||0);if(y>0)x.drawImage(i,0,0,1080,6,540-540*z+px,0,1080*z,y+2);x.drawImage(i,540-540*z+px,y,1080*z,1920*z);};
const paint=(k,u,d,m)=>{const[o,n]=O[k],i=fr(o+Math.min(n-1,Math.floor(u*30+.001)));if(!i)return;const p=cl(u/d),z=m=="out"?mix(1.12,1.03,p):m=="in"?mix(1.03,1.12,p):1.1,px=m=="left"?mix(40,-40,p):m=="right"?mix(-40,40,p):0;put(k,i,z,px);};
const shot=(k,m="in")=>{const q=prev;prev={k,m};return(u,d)=>{paint(k,u,d,m);if(q&&u<.2){const[o,n]=O[q.k];const f=fr(o+n-1);if(f){const z=q.m=="in"?1.12:q.m=="out"?1.03:1.1,px=q.m=="left"?-40:q.m=="right"?40:0;x.save();x.globalAlpha*=1-io(cl(u/.2));put(q.k,f,z,px);x.restore();}}
 const g=x.createLinearGradient(0,0,0,820);g.addColorStop(0,"rgba(3,6,12,.72)");g.addColorStop(.6,"rgba(3,6,12,.48)");g.addColorStop(1,"rgba(3,6,12,0)");x.fillStyle=g;x.fillRect(0,0,1080,820);};};
const H=(s,b,c,{at=N,at2=.15,max=900,z=170}={})=>(u,d,A)=>{const p=io(P(u,A2(A,at),.35)),q=io(P(u,A2(A,at2),.35));if(s&&p>0)T(s,540,356+(1-p)*14,Math.min(54,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p*.95,ls:-.02,sh:18});if(b&&q>0){const Z=Math.min(z,fit(b,max));T(b,540,388+Z*.78,Z,c,{sc:mix(1.08,1,eo(q)),a:q,sh:30});}};
const fol=(p,n)=>[p,n,(u,d)=>{shotF(u,d);card(540,760,900,470,bk(P(u,0,.01)),{r:50,fill:"#0c1410"},()=>{x.drawImage(I.logo,-400,-172,226,156);T("TRADERS STATION",-150,-92,52,WH,{f:"IN",w:900,al:"left",ls:-.03});T("@traders_station____",-150,-38,38,"#A9B8B0",{f:"IN",w:700,al:"left",ls:-.02});const on=u>.75;x.fillStyle=on?"#24402b":GL;x.beginPath();x.roundRect(-370,45,740,126,34);x.fill();T(on?"Following ✓":"+ Follow",0,132,60,on?GL:"#07130a",{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const SW=["swish_zoom",.02,.22];
// small note under the key line: which close is compared
const N2=s=>(u,d)=>{const a=io(P(u,.5,.35));if(a<=0)return;x.save();x.font="700 40px IN";const w=Math.min(960,x.measureText(s).width+56);x.globalAlpha*=a*.72;x.fillStyle="#05090c";x.beginPath();x.roundRect(540-w/2,598,w,64,20);x.fill();x.restore();T(s,540,644,Math.min(40,fit(s,900,"IN",700)),"#fff",{f:"IN",w:700,a});};
const L=[
["hC",0,all(shot("sarkaar","in"),H("PICHHLA BUDGET","SARKAAR KA AILAAN",YL,{at2:.4})),[["deep_whoosh",0,.35]]],
["hC",1,all(shot("notes","in"),H("KHARCH","₹12 LAKH CRORE+",GL,{at2:"₹12"})),[["cash_register","₹12",.35]]],
["hC",2,all(shot("chart","in"),H("USI DIN NIFTY","-495 POINT",RR,{at2:"kareeb"}),N2("30 Jan 2026 ki closing se")),[SW,["vine_boom","500",.35]],{shake:"500"}],
["hC",4,all(shot("phone","in"),H("","AISA KYUN HUA?",YL,{at2:.1})),[["riser",.05,.2]]],
["bC",0,all(shot("gate","out"),H("BUDGET KA DIN","1 FEB 2026",YL,{at2:"February"})),[SW]],
["bC",1,all(shot("jcb","right"),H("SADAK, RAIL, DEFENCE","BADA KHARCH",GL,{at2:"bada"})),[["click","bada",.35]]],
["bC",2,all(shot("train","left"),H("SABKO LAGA YAHI","SHARE BHAAGENGE",GL,{at2:"share"})),[SW,["swish_zoom","bhaagenge",.3]]],
["bC",3,all(shot("station","in"),H("RVNL, USI DIN","-4.9%",RR,{at2:"5%",z:200}),N2("₹343.40 se ₹326.55")),[["vine_boom","5%",.35]],{shake:"5%"}],
["bC",5,all(shot("weld","in"),H("BEL, USI DIN","-5.3%",RR,{at2:"5%",z:200}),N2("₹449.00 se ₹425.35")),[["wrong","5%",.35]]],
["bC",6,all(shot("road","left"),H("L&T, USI DIN","-3.0%",RR,{at2:"3%",z:200}),N2("₹3,932.30 se ₹3,814")),[["wrong","3%",.35]]],
["bC",7,all(shot("tax","in"),H("PEHLI WAJAH","TAX",YL,{at2:.3,z:210})),[SW,["click","TAX",.4]]],
["bC",8,all(shot("calc","right"),H("BUDGET MEIN BADHA","F&O PAR TAX",RR,{at2:"F&O"}),N2("Futures STT 0.02% se 0.05%")),[["click","F&O",.35]]],
["bC",9,all(shot("hope","in"),H("DOOSRI WAJAH","ACHHI UMMEED",YL,{at2:.5})),[SW]],
["bC",11,all(shot("screen","in"),H("KHABAR PEHLE SE HI","DAAM MEIN",YL,{at2:"daam"})),[["click","daam",.35]]],
["bC",12,all(shot("plant","in"),H("AB ASLI BAAT","1 MAHINE BAAD",GL,{at2:.5})),[["magic_reveal",.4,.3]]],
["bC",14,all(shot("port","left"),H("L&T, 27 FEB TAK","+8.8%",GL,{at2:"9%",z:200}),N2("Budget se pehle ₹3,932.30, phir ₹4,278.30")),[SW,["right","9%",.3]]],
["bC",16,all(shot("clock","in"),H("BEL, 27 FEB TAK","WAHIN KA WAHIN",YL,{at2:.8}),N2("₹449.00 se ₹444.70, yaani -1%")),[["click",.8,.35]]],
["bC",17,all(shot("coach","in"),H("RVNL, 27 FEB TAK","-7.9%",RR,{at2:"8%",z:200}),N2("₹343.40 se ₹316.35")),[["wrong","8%",.35]]],
["bC",18,all(shot("dome","in"),H("BUDGET EK HI THA,","NATEEJA ALAG",YL,{at2:"teeno"})),[SW,["vine_boom","alag",.35]]],
["bC",20,all(shot("doors","in"),H("IS BAAR BUDGET WALE DIN","JALDI MAT KARNA",RR,{at2:"jaldi"})),[["riser",.05,.2],["wrong","jaldi",.3]]],
["bC",22,all(shot("ship","right"),H("PEHLE DEKHO, 1","ORDERS HAIN?",GL,{at2:"ORDERS"})),[SW,["click","ORDERS",.35]]],
["bC",24,all(shot("profit","in"),H("PEHLE DEKHO, 2","MUNAFA BADHA?",GL,{at2:"MUNAFA"})),[["cash_register","MUNAFA",.35]]],
["bC",25,all(shot("trader","in"),H("BUDGET WALE DIN","TRADE KAROGE?",YL,{at2:.9})),[SW]]];
const s2=shot("family","in"),shotF=shot("diwali","in");
L.push(["bC",27,all(s2,H("YA PHIR","RUK KAR DEKHOGE?",YL,{at2:.3})),[["click",.3,.3]]],fol("bC",29));
return L;}
