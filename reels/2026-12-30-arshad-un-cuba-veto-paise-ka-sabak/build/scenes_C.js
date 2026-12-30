// CINEMATIC B-ROLL (version C): full-screen film clips, each used once, slow camera moves, soft dissolves, one key line at a time
const O=await(await fetch("clips.json")).json();
export const cine=1,top=.5,acc="#FFD60A",foot="Khabar 29 Dec 2026 tak. Kisi party ka support nahi. Education only.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,io,bk,mix,cl,fr,card,fit}=K,BL="#2557E8",INK="#1b2030",WH="#fff",GL="#36E27B",RR="#FF5A66",YL="#FFD60A",N=-1,C={cut:1};
const A2=(A,v)=>typeof v=="string"?A(v):v,all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
let prev=null;
// k = clip; m = camera: in, out, left, right
const DY={};
const put=(k,i,z,px)=>{const y=900-900*z+(DY[k]||0);if(y>0)x.drawImage(i,0,0,1080,6,540-540*z+px,0,1080*z,y+2);x.drawImage(i,540-540*z+px,y,1080*z,1920*z);};
const paint=(k,u,d,m)=>{const[o,n]=O[k],i=fr(o+Math.min(n-1,Math.floor(u*30+.001)));if(!i)return;const p=cl(u/d),z=m=="out"?mix(1.12,1.03,p):m=="in"?mix(1.03,1.12,p):1.1,px=m=="left"?mix(40,-40,p):m=="right"?mix(-40,40,p):0;put(k,i,z,px);};
const shot=(k,m="in")=>{const q=prev;prev={k,m};return(u,d)=>{paint(k,u,d,m);if(q&&u<.2){const[o,n]=O[q.k];const f=fr(o+n-1);if(f){const z=q.m=="in"?1.12:q.m=="out"?1.03:1.1,px=q.m=="left"?-40:q.m=="right"?40:0;x.save();x.globalAlpha*=1-io(cl(u/.2));put(q.k,f,z,px);x.restore();}}
 const g=x.createLinearGradient(0,0,0,820);g.addColorStop(0,"rgba(3,6,12,.72)");g.addColorStop(.6,"rgba(3,6,12,.48)");g.addColorStop(1,"rgba(3,6,12,0)");x.fillStyle=g;x.fillRect(0,0,1080,820);};};
const H=(s,b,c,{at=N,at2=.15,max=900,z=170}={})=>(u,d,A)=>{const p=io(P(u,A2(A,at),.35)),q=io(P(u,A2(A,at2),.35));if(s&&p>0)T(s,540,356+(1-p)*14,Math.min(54,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p*.95,ls:-.02,sh:18});if(b&&q>0){const Z=Math.min(z,fit(b,max));T(b,540,388+Z*.78,Z,c,{sc:mix(1.08,1,eo(q)),a:q,sh:30});}};
const fol=(p,n,k)=>[p,n,(u,d)=>{shotF(u,d);card(540,760,900,470,bk(P(u,0,.01)),{r:50},()=>{x.save();x.beginPath();x.arc(-300,-95,78,0,7);x.clip();x.drawImage(I.av,-378,-173,156,156);x.restore();T("@arshad_76__",-195,-72,68,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-370,45,740,126,34);x.fill();T(on?"Following ✓":"Follow",0,132,60,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const SW=["swish_zoom",.02,.22];
const L=[
["hC",0,all(shot("flags","in"),H("130 DESH BOLE,","ROK HATAO",YL,{at2:.75})),[["deep_whoosh",0,.35],["vine_boom","hatao",.3]]],
["hC",2,all(shot("flags2","left"),H("MANA KIYA","SIRF 17 NE",YL,{at2:"17"})),[SW,["click","17",.4]]],
["hC",3,all(shot("chess","in"),H("PHIR BHI ROK","NAHI HATI",RR,{at2:.3})),[["wrong","nahi",.35]]],
["hC",4,all(shot("clock","out"),H("AUR AISA CHAL RAHA HAI","34 SAAL SE",YL,{at2:"34"})),[["vine_boom","34",.35]],{shake:"34"}],
["bC",0,all(shot("clap","in"),H("OCTOBER 2026, UN MEIN","VOTE HUA",YL,{at2:"vote"})),[SW]],
["bC",2,all(shot("pencil","in"),H("MAANNA ZAROORI NAHI","SIRF EK RAAY",YL,{at2:"sirf"})),[["click","raay",.35]]],
["bC",4,all(shot("watch","in"),H("US KI YE ROK","1962 SE",RR,{at2:"1962",z:200})),[SW,["vine_boom","1962",.35]]],
["bC",5,all(shot("sea","right"),H("ITNE SAAL MEIN","DESH KAISA DIKHTA HAI?",YL,{at2:"desh"})),[["riser",.05,.2]]],
["bC",6,all(shot("car","left"),H("AAJ BHI SADAK PAR","PURANI GAADIYAN",YL,{at2:.3})),[SW]],
["bC",7,all(shot("shelf","right"),H("DUKAANON MEIN","SAAMAAN KAM",RR,{at2:"saamaan"})),[["click","saamaan",.35]]],
["bC",8,all(shot("candle","in"),H("AUR GHANTON","BIJLI GUL",RR,{at2:.3})),[["deep_whoosh",.05,.3]]],
["bC",9,all(shot("bulb","in"),H("PAR WAJAH SIRF","SANCTIONS NAHI",YL,{at2:"sanctions"})),[["click","sanctions",.35]]],
["bC",10,all(shot("tower","out"),H("SARKAAR KE FAISLON PAR BHI","SAWAAL",YL,{at2:"sawaal"})),[SW]],
["bC",11,all(shot("people","in"),H("PAR SAAF HAI","EK SABAK",GL,{at2:"sabak"})),[["magic_reveal","sabak",.3]]],
["bC",12,all(shot("ship","left"),H("TEL, SAAMAAN, KAMAAI","KISI AUR KE HAATH",RR,{at2:"kisi"})),[SW,["wrong","haath",.3]]],
["bC",14,all(shot("move","in"),H("TOH ZINDAGI BADAL DEGA","USKA 1 FAISLA",YL,{at2:.3})),[["vine_boom","badal",.35]],{shake:"badal"}],
["bC",15,all(shot("home","in"),H("AB DEKHO","APNA GHAR",GL,{at2:"apne"})),[["magic_reveal","ghar",.3]]],
["bC",16,all(shot("job","in"),H("POORI KAMAAI KE LIYE","1 HI NAUKRI?",YL,{at2:"1"})),[SW,["click","naukri",.35]]],
["bC",17,all(shot("nums","in"),H("SAARA PAISA","1 HI SHARE MEIN?",YL,{at2:"1"})),[["click","share",.35]]],
["bC",18,all(shot("alone","in"),H("TOH TUM BHI TIKE HO","1 FAISLE PAR",RR,{at2:"1"})),[["vine_boom","faisle",.35]]],
["bC",19,all(shot("side","right"),H("DHEERE DHEERE BANAO","DOOSRI KAMAAI",GL,{at2:"doosri"})),[SW,["right","kamaai",.3]]],
["bC",20,all(shot("jar","in"),H("PAISA RAKHO","ALAG ALAG JAGAH",GL,{at2:.3})),[["click","jagah",.35]]],
["bC",21,all(shot("notes","left"),H("AUR ALAG RAKHO","MAHINE KA KHARCHA",GL,{at2:"mahine"})),[["cash_register","kharcha",.35]]]];
const s2=shot("station","in"),shotF=shot("dusk","in");
L.push(["bC",22,all(s2,H("TUMHARI KAMAAI KE","KITNE RAASTE?",YL,{at2:"kitne"})),[SW]],fol("bC",24));
return L;}
