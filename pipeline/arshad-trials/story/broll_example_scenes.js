// CINEMATIC B-ROLL (version C): full-screen film clips, each used once, slow camera moves, soft dissolves, one key line at a time
const O=await(await fetch("clips.json")).json();
export const cine=1,top=.5,acc="#FFD60A",foot="Education only. Misaal ke numbers, salaah nahi.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,io,bk,mix,cl,fr,card,fit}=K,BL="#2557E8",INK="#1b2030",WH="#fff",GL="#36E27B",RR="#FF5A66",YL="#FFD60A",N=-1,C={cut:1};
const A2=(A,v)=>typeof v=="string"?A(v):v,all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
let prev=null;
// k = clip; m = camera: in, out, left, right
const DY={win:330};
const put=(k,i,z,px)=>{const y=900-900*z+(DY[k]||0);if(y>0)x.drawImage(i,0,0,1080,6,540-540*z+px,0,1080*z,y+2);x.drawImage(i,540-540*z+px,y,1080*z,1920*z);};
const paint=(k,u,d,m)=>{const[o,n]=O[k],i=fr(o+Math.min(n-1,Math.floor(u*30+.001)));if(!i)return;const p=cl(u/d),z=m=="out"?mix(1.12,1.03,p):m=="in"?mix(1.03,1.12,p):1.1,px=m=="left"?mix(40,-40,p):m=="right"?mix(-40,40,p):0;put(k,i,z,px);};
const shot=(k,m="in")=>{const q=prev;prev={k,m};return(u,d)=>{paint(k,u,d,m);if(q&&u<.2){const[o,n]=O[q.k];const f=fr(o+n-1);if(f){const z=q.m=="in"?1.12:q.m=="out"?1.03:1.1,px=q.m=="left"?-40:q.m=="right"?40:0;x.save();x.globalAlpha*=1-io(cl(u/.2));put(q.k,f,z,px);x.restore();}}
 const g=x.createLinearGradient(0,0,0,820);g.addColorStop(0,"rgba(3,6,12,.72)");g.addColorStop(.6,"rgba(3,6,12,.48)");g.addColorStop(1,"rgba(3,6,12,0)");x.fillStyle=g;x.fillRect(0,0,1080,820);};};
const H=(s,b,c,{at=N,at2=.15,max=900,z=170}={})=>(u,d,A)=>{const p=io(P(u,A2(A,at),.35)),q=io(P(u,A2(A,at2),.35));if(s&&p>0)T(s,540,356+(1-p)*14,Math.min(54,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p*.95,ls:-.02,sh:18});if(b&&q>0){const Z=Math.min(z,fit(b,max));T(b,540,388+Z*.78,Z,c,{sc:mix(1.08,1,eo(q)),a:q,sh:30});}};
const fol=(p,n,k)=>[p,n,(u,d)=>{shotF(u,d);card(540,760,900,470,bk(P(u,0,.01)),{r:50},()=>{x.save();x.beginPath();x.arc(-300,-95,78,0,7);x.clip();x.drawImage(I.av,-378,-173,156,156);x.restore();T("@arshad_76__",-195,-72,68,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-370,45,740,126,34);x.fill();T(on?"Following ✓":"Follow",0,132,60,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const SW=["swish_zoom",.02,.22];
const L=[
["hC",0,all(shot("fall","in"),H("LAGATAAR 5 BAAR","HEAD",YL,{at2:"head"})),[["deep_whoosh",0,.35]]],
["hC",1,all(shot("dice","left"),H("CHHATHI BAAR TAIL KA","CHANCE?",YL,{at2:"chance"})),[["vine_boom","chance",.3]]],
["hC",2,all(shot("window","in"),H("AADHE SE ZYADA","BOLA?",YL,{at2:"bola"})),[SW]],
["hC",3,all(shot("head","in"),H("YAHI SOCH TRADING MEIN","LOSS",RR,{at2:"loss"})),[["wrong","loss",.35]],{shake:"loss"}],
["bC",0,all(shot("wheel","right"),H("SAHI JAWAAB","50%",GL,{at2:"50%",z:230})),[SW,["right","50%",.45]]],
["bC",1,all(shot("spin","in"),H("SIKKE KO PICHLA","YAAD NAHI",YL,{at2:"yaad"})),[["click","yaad",.35]]],
["bC",2,all(shot("ball","out"),H("HAMARA DIMAAG DHOONDHTA HAI","PATTERN",YL,{at2:"pattern"})),[SW]],
["bC",3,all(shot("laptop","in"),H("TRADING MEIN","3 JAGAH",YL,{at2:"3"})),[["click","3",.4]]],
["bC",4,all(shot("red","left"),H("1. PAANCH LAAL CANDLE, TOH","AB HARI?",GL,{at2:"ab"})),[SW,["wrong","hari",.3]]],
["bC",5,all(shot("loss","in"),H("2. CHAAR TRADE HAARE, TOH","JEET PAKKI?",YL,{at2:"jeet"})),[SW,["wrong","pakki",.3]]],
["bC",6,all(shot("win","out"),H("3. CHAAR TRADE JEETE, TOH","HAAR NAHI?",YL,{at2:"haarunga"})),[SW,["wrong","nahi",.3]]],
["bC",7,all(shot("alone","in"),H("WAJAH KOI NAHI, SIRF","UMMEED",RR,{at2:"ummeed"})),[["vine_boom","ummeed",.35]]],
["bC",8,all(shot("crowd","in"),H("HAAN, MARKET","SIKKA NAHI",YL,{at2:"sikka"})),[SW]],
["bC",9,all(shot("news","right"),H("CHANCE BADALTA HAI","TREND, NEWS SE",GL,{at2:"trend"})),[["click","trend",.35]]],
["bC",10,all(shot("cards","in"),H("PAR SIRF","GINTI SE NAHI",RR,{at2:"ginti"})),[["wrong","nahi",.3]]],
["bC",11,all(shot("write","in"),H("HAR TRADE SE PEHLE LIKHO","KYUN?",YL,{at2:"kyun",z:210})),[SW,["right","kyun",.35]]],
["bC",13,all(shot("screen","in"),H("WAJAH SIRF ITNI HAI KI","BAHUT GIRA?",YL,{at2:"bahut"})),[["riser",.05,.2]]],
["bC",14,all(shot("dark","in"),H("TOH WO TRADE","MAT LO",RR,{at2:"mat"})),[["vine_boom","mat",.35]],{shake:"mat"}],
["bC",15,all(shot("night","in"),H("YE REEL US","DOST KO BHEJO",GL,{at2:"dost"})),[["magic_reveal","bhejo",.3]]]];
const s2=shot("friend","in"),shotF=shot("sun","in");
L.push(["bC",16,all(s2,H("JO HAR GIRAAVAT MEIN","BUY KARTA HAI",YL,{at2:"buy"})),[SW]],fol("bC",17));
return L;}
