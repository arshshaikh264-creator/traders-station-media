// the reference's own cartoon clips (wf/, its caption band painted out), timed to our voice; our own headings, cards and captions
export const top=.34,acc="#FFD60A",foot="Education only. Not advice to buy or sell.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,rows,fit,tick}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#16A34A",C={cut:1};
// clip a..b seconds of the reference; hold = part of the scene used; z zoom about (cx,cy)
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z,1080*z,1920*z);}after&&after(u,d,at);};
// heading in the band above the drawing: small line, big line
const H=(s,b,c,{lt=0,at=0,at2=.1,max=880}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,268,Math.min(62,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(178,fit(b,max));T(b,540,300+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const EMPTY=[38.55,38.8],GR="#36E27B",MON=[17.9,18.3];
const num=(s,X,Y,z,c,q)=>{if(q>0)T(s,X,Y,z,c,{sc:mix(1.6,1,eo(q)),a:cl(q*3)});};
const say=(l1,l2,c,t1,t2)=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v;card(640,760,780,430,P(u,w(t1),.25),{},()=>{T(l1,0,-70,Math.min(78,fit(l1,690,"IN",900)),INK,{f:"IN",w:900,ls:-.03});const q=P(u,w(t2),.22);if(q>0){const z=Math.min(230,fit(l2,680));T(l2,0,60+z*.42,z,c,{sc:mix(1.5,1,eo(q)),a:cl(q*3)});}});};
const fol=(p,n)=>[p,n,(u,d)=>{ref(42.4,43.5)(u,d);x.fillStyle='rgba(210,222,246,.0)';card(540,640,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const grid=(v,on)=>(u,d,A)=>{const w=u-(typeof on=="string"?A(on):on);for(let i=0;i<100;i++){const q=P(w,i*.006,.1);if(q>0){x.globalAlpha=q;x.fillStyle="#f7b515";x.beginPath();x.roundRect(200+(i%10)*70,560+Math.floor(i/10)*52,60,42,8);x.fill();x.globalAlpha=1;}}};

// our own chart drawn on the reference's white board (same place, same look)
const V1=[78,70,74,60,52,40,34,46,58,66,60,48,38,33,44,57,63,52,41,35];
const brd=(v,o={})=>(u,d,A)=>{ref(2.4,3.2,{z1:1})(u,d);const X0=118,Y0=430,W=846,Hh=682;x.save();x.fillStyle="#fff";x.strokeStyle="#22262e";x.lineWidth=9;x.beginPath();x.roundRect(X0,Y0,W,Hh,16);x.fill();x.stroke();x.beginPath();x.roundRect(X0+5,Y0+5,W-10,Hh-10,12);x.clip();x.strokeStyle="#e6e9f0";x.lineWidth=2;for(let i=1;i<7;i++){x.beginPath();x.moveTo(X0+i*121,Y0);x.lineTo(X0+i*121,Y0+Hh);x.stroke();if(i<6){x.beginPath();x.moveTo(X0,Y0+i*114);x.lineTo(X0+W,Y0+i*114);x.stroke();}}
 const yv=q=>Y0+Hh-40-q*(Hh-90)/100,w=k=>k===undefined?1e9:A2(A,k);
 (o.z||[]).forEach(q=>{const a=P(u,w(q.at??-9),.3);if(a<=0)return;const f=q.to!==undefined&&u>w(q.to),c=f?q.c2:q.c;x.globalAlpha=.24*a;x.fillStyle=c;const h=q.h??9;if(h){x.fillRect(X0,yv(q.v+h/2),W*eo(a),yv(q.v-h/2)-yv(q.v+h/2));}x.globalAlpha=1;x.fillStyle=c;x.fillRect(X0,yv(q.v)-5,W*eo(a),10);if(q.l){const e=f?bk(P(u,w(q.to),.25)):1;T(f?q.l2:q.l,q.right?X0+W-30:X0+30,yv(q.v)+(q.dn??62),52*e,c,{f:"IN",w:900,al:q.right?"right":"left",a,ls:-.03});}});
 const n0=o.from||0,n=n0+(v.length-n0)*cl((u-(o.t0===undefined?.05:w(o.t0)))/(o.dur||d*.8)),st=(W-90)/v.length;for(let i=1;i<v.length&&i<=n;i++){const a=v[i-1],b=v[i],X=X0+50+i*st,up=b>=a,c=up?"#1b9e55":"#d22f3a",p=Math.min(1,n-i+1),e=a+(b-a)*p;x.fillStyle=c;x.fillRect(X-2,yv(Math.max(a,e)+3),4,yv(Math.min(a,e)-3)-yv(Math.max(a,e)+3));x.fillRect(X-st*.3,yv(Math.max(a,e)),st*.6,Math.max(6,yv(Math.min(a,e))-yv(Math.max(a,e))));}
 (o.m||[]).forEach(([i,at,c])=>{const q=bk(P(u,w(at),.25));if(q>0){x.strokeStyle=c||BL;x.lineWidth=8;x.beginPath();x.arc(X0+50+i*st,yv(v[i]),34*q,0,7);x.stroke();}});x.restore();o.over&&o.over(u,d,A);};
const A2=(A,v)=>typeof v=="string"?A(v):v;
const pill=(s,X,Y,z,b,f,at,rot=0)=>(u,d,A)=>K.pill(s,X,Y,z,b,f,P(u,A2(A,at),.24),rot);
const BK=[80,70,74,58,46,36,44,56,62,50,38,34,45,55,48,37,30,20,12],BK2=[...BK,16,22,30,35],RJ=[...BK2,30,22,16,9];
const RV=BK.map(v=>100-v),FK=[80,70,58,46,36,44,56,50,38,34,45,52,42,34,27,24,33,45,56,66];
const S36={v:35,c:GN,l:"3,600 SUPPORT"};
const BM=[
["bM",0,all(ref(2.2,2.9),H("AASAAN BHASHA MEIN","SAMJHO",BL,{lt:1,at2:0})),[["deep_whoosh",0,.3]]],
["bM",1,all(ref(3.0,4.25),H("SUPPORT YAANI","EK LEVEL",GN,{lt:1,at:0,at2:"level"})),[["magic_reveal","support",.35],["click","level",.45]],C],
["bM",3,all(ref(4.4,6.2),H("PRICE","NEECHE AATA HAI",RD,{lt:1,at2:"neeche"})),[["riser",.1,.18],["click","neeche",.4]],C],
["bM",4,all(ref(6.25,7.2),H("PHIR WAHAN SE","UPAR JAATA HAI",GN,{lt:1,at2:"upar"})),[["swish_zoom","upar",.4]],C],
["bM",5,all(ref(7.8,8.35),H("","KYUN?",INK,{lt:1,at2:0})),[["magic_reveal",0,.35]]],
["bM",6,all(ref(8.4,9.6),H("WAHAN BUYERS","ACTIVE HAIN",GN,{lt:1,at2:"active"})),[["click","buyers",.45],["cash_register","active",.35]],C],
["bM",8,all(ref(11.2,11.7),H("AUR RESISTANCE","ISKA ULTA",RD,{lt:1,at2:"iska"})),[["click","resistance",.45]]],
["bM",10,all(ref(11.7,13.2),H("PRICE","UPAR JAATA HAI",GN,{lt:1,at2:"upar"})),[["riser",.1,.18]],C],
["bM",11,all(ref(13.2,13.95),H("PHIR WAHAN SE","NEECHE AATA HAI",RD,{lt:1,at2:"neeche"})),[["swish_zoom","neeche",.4]],C],
["bM",12,all(ref(14.45,16.0),H("WAHAN SELLERS","ACTIVE HAIN",RD,{lt:1,at2:"active"})),[["click","sellers",.45],["wrong","active",.35]]],
["bM",14,all(ref(16.8,17.4),H("AB LO","GOLD KA EXAMPLE",YL,{at2:"gold"})),[["cash_register","gold",.35]]],
["bM",15,all(ref(17.4,20.3),H("GOLD BAAR BAAR","3,600 SE UPAR",GR,{at2:"3,600"})),[["click","baar",.45],["swish_zoom","upar",.3]],C],
["bM",17,all(ref(20.3,21.4),H("TOH 3,600 HAI","SUPPORT",GR,{at2:"support"})),[["vine_boom","support",.35]],C],
["bM",18,all(ref(21.95,24.0),H("3,700 SE BAAR BAAR","NEECHE","#FF5A66",{at2:"neeche"})),[["click","3,700",.45],["swish_zoom","neeche",.3]]],
["bM",20,all(ref(24.0,24.85),H("TOH 3,700 HAI","RESISTANCE","#FF5A66",{at2:"resistance"})),[["vine_boom","resistance",.35]],C],
["bM",21,all(ref(26.2,27.0),H("PAR EK BAAT","YAAD RAKHNA",BL,{lt:1,at2:"yaad"})),[["riser",.05,.22]]],
["bM",22,all(ref(27.95,28.6),H("EK EXACT NUMBER","NAHI HOTA",RD,{lt:1,at:"exact",at2:"nahi"})),[["wrong","nahi",.45]],{cut:1,shake:"nahi"}],
["bM",24,all(ref(29.8,31.0),H("HAMESHA EK","ZONE HOTA HAI",GN,{lt:1,at2:"zone"})),[["magic_reveal","zone",.35]],C],
["bM",26,all(ref(31.8,33.9),H("PRICE THODA UPAR","YA THODA NEECHE",BL,{lt:1,at:"thoda",at2:"ya"})),[["click","upar",.4],["click","neeche",.4]]],
["bM",28,all(ref(33.9,34.75),H("DONO SE","PALAT SAKTA HAI",GN,{lt:1,at2:"palat"})),[["swish_zoom","palat",.4]],C],
["bM",29,all(ref(35.5,37.0),H("SUPPORT AAYA MATLAB","SEEDHE BUY?",YL,{at2:"seedhe"})),[["click","support",.45],["riser","seedhe",.2]]],
["bM",31,all(ref(37.3,38.2),H("","BILKUL NAHI!","#FF5A66",{at2:0})),[["wrong",.02,.5]],{cut:1,shake:0}],
["bM",32,all(ref(38.5,39.25),H("KYUNKI LEVEL","TOOT SAKTA HAI","#FF5A66",{at2:"toot"})),[["vine_boom","toot",.45]],{cut:1,shake:"toot"}],
["bM",34,all(ref(40.0,41.7),H("PEHLE DEKHO","CONFIRMATION",GR,{at2:"confirmation"})),[["magic_reveal","confirmation",.35],["click","phir",.4]]],
["bM",36,all(ref(42.4,43.55),H("AAP LEVELS","KIS TIME FRAME PE?",BL,{lt:1,at:"levels",at2:"time"}),pill("15 MIN",250,900,54,WH,BL,"levels",-.05),pill("1 HOUR",540,960,54,WH,BL,"kaun",.03),pill("1 DAY",830,900,54,WH,BL,"time",.05)),[["click","levels",.45],["click","kaun",.45],["click","time",.45]]],
["bM",39,all(ref(43.0,43.55),H("NEECHE","COMMENT KARO",GN,{lt:1,at2:0})),[["click",.05,.6]],C],
fol("bM",40)];
const BB=[
["bB",0,all(brd(BK.slice(0,14),{z:[S36]}),H("3,600 THA","SUPPORT",GN,{lt:1,at2:"support"})),[["deep_whoosh",0,.3],["click","support",.45]]],
["bB",2,all(ref(8.5,9.6),H("WAHAN BAHUT LOGON NE","KHAREEDA THA",GN,{lt:1,at2:"khareeda"})),[["cash_register","khareeda",.4]]],
["bB",3,all(brd(BK,{z:[S36],from:13,dur:.8,m:[[17,.8,RD]]}),H("PRICE NEECHE","TOOT GAYA!",RD,{lt:1,at2:"toot"})),[["vine_boom","toot",.45]],{shake:"toot"}],
["bB",4,all(ref(38.55,39.2),H("WO SAARE LOG","LOSS MEIN PHANSE","#FF5A66",{at2:"loss"})),[["wrong","loss",.45]]],
["bB",6,all(brd(BK2,{z:[S36],from:18,m:[[22,"par",BL]]}),H("PRICE WAAPAS","3,600 PAR AAYA",BL,{lt:1,at2:"3,600"})),[["swish_zoom","waapas",.35],["click","3,600",.45]]],
["bB",8,all(ref(26.2,27.05),H("AB YE LOG","KYA KARTE HAIN?",BL,{lt:1,at2:"kya"})),[["riser",.05,.22]]],
["bB",9,all(ref(14.9,16.1),H("","BECH DETE HAIN!",RD,{lt:1,at2:0})),[["cash_register",.05,.4],["vine_boom",.05,.35]],{cut:1,shake:0}],
["bB",10,all(brd(RJ,{z:[S36],from:22,m:[[22,-9,BL]]}),H("TAAKI BINA LOSS KE","NIKAL JAAYEIN",BL,{lt:1,at2:"nikal"})),[["swish_zoom","nikal",.35]]],
["bB",12,all(brd(RJ,{z:[{...S36,to:"resistance",c2:RD,l2:"AB RESISTANCE"}],from:26,m:[[22,-9,BL]]}),H("PURANA SUPPORT","BANA RESISTANCE",RD,{lt:1,at2:"resistance"})),[["click","purana",.4],["magic_reveal","resistance",.4]],C],
["bB",14,all(ref(29.8,31.0),H("ISE KEHTE HAIN","ROLE REVERSAL",BL,{lt:1,at2:"role"})),[["vine_boom","role",.35]]],
["bB",16,all(ref(11.7,13.6),H("ISKA ULTA BHI","HOTA HAI",INK,{lt:1,at2:"hota"})),[["swish_zoom",.05,.3]]],
["bB",17,all(brd([...RV,84,78,70,66,72,80,90,96],{z:[{v:65,c:RD,l:"RESISTANCE",dn:70,to:"support",c2:GN,l2:"AB SUPPORT"}],from:14,m:[[22,"support",BL]]}),H("RESISTANCE TOOTA","WAHI BANA SUPPORT",GN,{lt:1,at2:"wahi"})),[["vine_boom","toota",.35],["magic_reveal","support",.35]]],
["bB",20,all(ref(26.4,27.05),H("HAR BAAR","AISA NAHI HOTA",RD,{lt:1,at:"har",at2:"aisa"})),[["riser",.05,.22],["wrong","nahi",.4]]],
["bB",22,all(brd(FK,{z:[S36],from:11}),H("THODA SA TOOTKAR","WAAPAS AA GAYA",BL,{lt:1,at:"thoda",at2:"waapas"})),[["click","thoda",.45],["swish_zoom","waapas",.4]]],
["bB",25,all(brd(FK,{z:[S36],from:20,m:[[15,-9,RD]]}),H("ISE KEHTE HAIN","FAKE BREAKOUT",RD,{lt:1,at2:"fake"})),[["wrong","fake",.4],["vine_boom","fake",.3]],{cut:1,shake:"fake"}],
["bB",27,all(ref(40.05,40.55),H("CANDLE KO LEVEL KE PAAR","BAND HONE DO",YL,{at:"candle",at2:"band"})),[["click","candle",.45],["click","band",.45]]],
["bB",29,all(ref(33.1,34.4),H("SIRF CHHOONA","TOOTNA NAHI HAI",RD,{lt:1,at:0,at2:"tootna"})),[["click","chhoo",.45],["wrong","nahi",.4]]],
["bB",31,all(ref(42.4,43.2),H("AAGE KAAM AAYEGA","SAVE KAR LO",GN,{lt:1,at:"chart",at2:0})),[["magic_reveal",.05,.35],["click","kaam",.4]]],
fol("bB",33)];
const Z2=[70,60,48,36,46,58,66,52,40,34,47,60,68,56,43,37,50];
const BC=[
["bC",0,all(ref(20.95,21.6),H("STEP 1","BADA TIME FRAME",YL,{at2:"bada"})),[["click",.05,.5],["magic_reveal","bada",.35]]],
["bC",2,all(ref(21.0,21.55),H("JAISE","DAILY YA 4 GHANTE",GR,{at:-1,at2:0}),pill("1 DAY",330,1180,70,YL,INK,"daily",-.04),pill("4 HOUR",740,1180,70,YL,INK,"4",.04)),[["click","daily",.5],["click","4",.5]],C],
["bC",4,all(brd(Z2,{dur:2.6}),H("STEP 2","WO JAGAH DHOONDHO",BL,{lt:1,at2:"dhoondho"})),[["click",.05,.5],["riser",.4,.18]]],
["bC",6,all(brd(Z2,{from:17,m:[[3,"kam",BL],[9,"2",BL],[15,"palta",BL]]}),H("JAHAN SE PRICE","2 BAAR PALTA HO",GN,{lt:1,at2:"2"})),[["click","kam",.5],["click","2",.5],["click","palta",.5]],C],
["bC",7,all(ref(26.3,27.05),H("EK BAAR PALATNA","KAAFI NAHI HAI",RD,{lt:1,at:0,at2:"kaafi"})),[["wrong","nahi",.45]]],
["bC",9,all(brd(Z2,{from:17,m:[[3,-9],[9,-9],[15,-9]],z:[{v:35.5,h:0,c:RD,at:"line"}],over:(u,d,A)=>K.cross(540,900,840,P(u,A("mat"),.3))}),H("STEP 3","LINE MAT KHEENCHO",RD,{lt:1,at2:"line"})),[["click",.05,.5],["wrong","mat",.45]]],
["bC",10,all(ref(29.8,31.0),H("USKI JAGAH","ZONE BANAO",GN,{lt:1,at2:"zone"})),[["magic_reveal","zone",.4]]],
["bC",11,all(brd(Z2,{from:17,m:[[3,"jahan"],[9,"price"],[15,"palta"]],z:[{v:35.5,h:13,c:GN,at:.1,l:"ZONE",dn:92}]}),H("YAANI EK","PATLA DIBBA",GN,{lt:1,at2:"patla"})),[["swish_zoom","patla",.4],["click","palta",.45]]],
["bC",13,all(brd(Z2,{from:17,z:Array.from({length:18},(_,i)=>({v:6+i*5.2,h:0,c:["#2557E8","#E5263A","#16A34A","#b06ad8","#e08a00"][i%5],at:.15+i*.05}))}),H("STEP 4","CHART SAAF RAKHO",BL,{lt:1,at:-1,at2:"chart"}),pill("20 LINE? NAHI!",540,1200,64,RD,WH,"20",-.03)),[["click",.05,.5],["wrong","nahi",.45]]],
["bC",15,all(brd(Z2,{from:17,z:[{v:35.5,h:12,c:GN,at:"2",l:"SUPPORT ZONE",dn:92},{v:66,h:12,c:RD,at:"3",l:"RESISTANCE ZONE",dn:-52}]}),H("BAS 2-3","SABSE SAAF LEVEL",GN,{lt:1,at:-1,at2:"sabse"})),[["click","2",.5],["click","3",.5],["magic_reveal","sabse",.3]],C],
["bC",17,all(ref(0,1.6),H("","SABSE BADI GALTI","#FF5A66",{at2:"sabse"})),[["riser",.05,.25],["vine_boom","galti",.35]]],
["bC",18,all(ref(35.5,36.9),H("LEVEL AAYA AUR","AANKH BAND, BUY","#FF5A66",{at:"level",at2:"aankh"})),[["click","level",.45],["wrong","trade",.45]]],
["bC",21,all(ref(3.6,6.1),H("LEVEL KAHTA HAI","YAHAN DHYAAN DO",BL,{lt:1,at2:"yahan"})),[["click","level",.45],["magic_reveal","dhyaan",.35]]],
["bC",23,all(ref(37.2,38.2),H("YE NAHI KEHTA KI","KHAREED LO","#FF5A66",{at:0,at2:"khareed"})),[["wrong","khareed",.45]]],
["bC",25,all(ref(40.0,41.7),H("PEHLE DEKHO PRICE","RUK RAHA HAI?",YL,{at2:"ruk"})),[["click","ruk",.45]]],
["bC",28,all(brd([70,58,46,37,42,50,56],{from:6,dur:1,z:[{v:36,h:12,c:GN,l:"SUPPORT ZONE",dn:-58},{v:16,h:0,c:RD,at:"stop",l:"STOP LOSS",dn:62}]}),H("AUR PEHLE SE","STOP LOSS TAY",RD,{lt:1,at:-1,at2:"stop"})),[["click","stop",.45],["click","tay",.45]]],
["bC",30,all(ref(42.4,43.2),H("AAP CHART PAR","KITNI LINE?",BL,{lt:1,at2:"kitni"})),[["swish_zoom",.05,.3],["click","kitni",.45]]],
["bC",32,all(ref(42.6,43.2),H("SACH SACH","COMMENT KARO",GN,{lt:1,at2:"comment"})),[["click","comment",.6]],C],
fol("bC",33)];
const HK={
M:[["hM",0,all(ref(0,1.75),H("SUPPORT AUR RESISTANCE","KYA HOTA HAI?",YL,{at:-1,at2:-1})),[["deep_whoosh",0,.4],["vine_boom","kya",.35]],{shake:"kya"}]],
A:[["hA",0,all(ref(17.4,20.3),H("PRICE HAR BAAR","YAHIN SE PALTA?",YL,{at:-1,at2:-1})),[["deep_whoosh",0,.4],["click","ek",.45],["riser","kyun",.22]]],["hA",3,all(ref(21.95,24.8),H("YE","ITTEFAQ NAHI HAI!","#FF5A66",{at2:"ittefaq"})),[["vine_boom","nahi",.4]],{shake:"nahi"}]],
B:[["hB",0,all(ref(38.2,39.25),H("SUPPORT","TOOT GAYA!","#FF5A66",{at:-1,at2:-1})),[["vine_boom",.05,.5]],{shake:.1}],["hB",1,all(ref(26.2,27.05),H("TOH KYA WO LEVEL","BEKAAR HO GAYA?",BL,{lt:1,at2:"bekaar"})),[["riser",.05,.22]]],["hB",3,all(ref(0,1.75),H("NAHI!","ASLI KHEL AB SHURU",YL,{at:0,at2:"asli"})),[["wrong",.02,.4],["magic_reveal","ab",.4]]]],
C:[["hC",0,all(ref(3.0,4.25),H("SUPPORT-RESISTANCE","KHUD BANAO",GN,{lt:1,at:-1,at2:-1})),[["deep_whoosh",0,.4],["click","khud",.45]]],["hC",2,all(ref(4.6,6.1),H("","SIRF 4 STEP",BL,{lt:1,at2:0})),[["vine_boom","4",.4]],{cut:1,shake:"4"}]]};
return [...HK[V],...(V=="M"||V=="A"?BM:V=="B"?BB:BC)];}
