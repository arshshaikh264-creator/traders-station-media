// the reference's own cartoon clips (wf/, its caption band painted out), timed to our voice; our own headings, cards and captions
export const top=.34,acc="#FFD60A",foot="Education only. Not advice to buy or sell.",imgs=["av.png"],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,rows,fit,tick}=K,RD="#E5263A",BL="#2557E8",INK="#1b2030",WH="#fff",YL="#FFD60A",GN="#16A34A",C={cut:1};
// clip a..b seconds of the reference; hold = part of the scene used; z zoom about (cx,cy)
const ref=(a,b,{fill=.94,z0=1,z1=1.03,cx=540,cy=900}={},after)=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){const z=mix(z0,z1,u/d);x.drawImage(i,cx-cx*z,cy-cy*z,1080*z,1920*z);}after&&after(u,d,at);};
// heading in the band above the drawing: small line, big line
const H=(s,b,c,{lt=0,at=0,at2=.1,max=880}={})=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v,p=P(u,w(at),.18),q=P(u,w(at2),.2);if(s&&p>0)T(s,540,268,Math.min(62,fit(s,max,"IN",900)),lt?INK:WH,{f:"IN",w:900,a:p,ls:-.03,sh:lt?0:14});if(b&&q>0){const z=Math.min(178,fit(b,max));T(b,540,300+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:lt?0:22});}};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const EMPTY=[38.5,38.7],GR="#36E27B",MON=[17.9,18.3];
const num=(s,X,Y,z,c,q)=>{if(q>0)T(s,X,Y,z,c,{sc:mix(1.6,1,eo(q)),a:cl(q*3)});};
const say=(l1,l2,c,t1,t2)=>(u,d,A)=>{const w=v=>typeof v=="string"?A(v):v;card(640,760,780,430,P(u,w(t1),.25),{},()=>{T(l1,0,-70,Math.min(78,fit(l1,690,"IN",900)),INK,{f:"IN",w:900,ls:-.03});const q=P(u,w(t2),.22);if(q>0){const z=Math.min(230,fit(l2,680));T(l2,0,60+z*.42,z,c,{sc:mix(1.5,1,eo(q)),a:cl(q*3)});}});};
const fol=(p,n)=>[p,n,(u,d)=>{ref(41.3,42.4)(u,d);card(540,640,900,470,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,82,0,7);x.clip();x.drawImage(I.av,-402,-177,164,164);x.restore();T("@arshad_76__",-205,-75,74,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-390,50,780,130,34);x.fill();T(on?"Following ✓":"Follow",0,140,64,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
const grid=(v,on)=>(u,d,A)=>{const w=u-(typeof on=="string"?A(on):on);for(let i=0;i<100;i++){const q=P(w,i*.006,.1);if(q>0){x.globalAlpha=q;x.fillStyle="#f7b515";x.beginPath();x.roundRect(200+(i%10)*70,560+Math.floor(i/10)*52,60,42,8);x.fill();x.globalAlpha=1;}}};
// the rupee versions (B, C) put our own labels on the reference's tags, buckets and "pips" text
const w2=(A,v)=>typeof v=="string"?A(v):v;
const stick=(t,X,Y,w,h,{fill="#fff",c="#1b2030",r=26,b=1}={})=>{x.fillStyle=fill;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,r);x.fill();if(b){x.lineWidth=6;x.strokeStyle="#14181f";x.stroke();}T(t,X,Y+Math.min(h*.62,fit(t,w-26,"IN",900))*.36,Math.min(h*.62,fit(t,w-26,"IN",900)),c,{f:"IN",w:900,ls:-.03});};
const inz=(u,d,f)=>{const z=mix(1,1.03,u/d);x.save();x.translate(540-540*z,900-900*z);x.scale(z,z);f();x.restore();};
const BB3="#2a5cf0",val=(u,A,v,o)=>v[1]!==undefined&&u<w2(A,v[1])?(o||"?"):v[0];
const tri=(a,b,tags,{pips="₹100 MOVE",c="#15803d",lab=["10 g","100 g","1 KG"]}={})=>all(ref(a,b),(u,d,A)=>inz(u,d,()=>{stick(pips,790,654,350,104);[[172,972,170,100],[423,916,190,110],[768,786,310,140]].forEach((q,i)=>tags&&stick(val(u,A,tags[i]),...q,{c}));lab.forEach((t,i)=>stick(t,[172,423,769][i],[1132,1120,1088][i],[112,166,300][i],[92,112,112][i],{fill:BB3,c:"#fff",b:0,r:14}));}));
const one=(k,tag,lab,{pips="₹100 MOVE",c="#15803d"}={})=>all(ref(...[[25.33,25.4],[27.75,27.95],[29.85,30.2]][k]),(u,d,A)=>inz(u,d,()=>{stick(pips,[676,650,652][k],606,340,104);const q=[[648,956,360,250],[628,1064,420,250],[652,926,540,250]][k];stick(val(u,A,tag),...q,{c,r:44});stick(lab,[638,638,646][k],[1184,1376,1336][k],[150,250,390][k],[116,180,170][k],{fill:BB3,c:"#fff",b:0,r:20});}));
// price card: from the entry line to the second line; up or down; optional break beyond the stop
const gap=(t,{up=0,brk=0,l1="ENTRY",l2="STOP LOSS",at=.5}={})=>(u,d,A)=>card(540,955,960,870,P(u,.02,.25),{r:46,fill:"#101a33"},()=>{T("MCX GOLD",-410,-330,50,"#f7b515",{f:"IN",w:900,al:"left",ls:-.03});T("example",410,-330,34,"#8fa0c4",{f:"IN",w:700,al:"right"});const y1=up?240:-180,y2=up?-180:240,w=w2(A,at),p=cl((u-.1)/Math.max(.5,w-.1)),n=11;[[y1,"#7aa2ff",l1],[y2,up?"#2BE86A":"#ff5a66",l2]].forEach(([Y,c,s])=>{x.setLineDash([20,14]);x.strokeStyle=c;x.lineWidth=5;x.beginPath();x.moveTo(-410,Y);x.lineTo(410,Y);x.stroke();x.setLineDash([]);T(s,-405,Y+(Y>0?52:-22),40,c,{f:"IN",w:900,al:"left",ls:-.02});});
 let o=y1;for(let i=0;i<n;i++){const v=mix(y1,brk?y2+110:y2,Math.min(1,(i+1)/n+[0,.05,-.04,.06,-.03,.02,-.05,.04,-.02,0,0][i]));if(p<i/n)break;const g=v<o;x.fillStyle=g?"#2BE86A":"#ff4a4a";x.beginPath();x.roundRect(-330+i*46,Math.min(o,v)-4,30,Math.abs(v-o)+8,5);x.fill();o=v;}
 const q=P(u,w,.22);if(q>0&&t){x.strokeStyle="#fff";x.lineWidth=8;x.beginPath();x.moveTo(300,y1+(up?-10:10));x.lineTo(300,y2+(up?10:-10));x.stroke();[[y1,up?-1:1],[y2,up?1:-1]].forEach(([Y,s])=>{x.beginPath();x.moveTo(276,Y+s*36);x.lineTo(300,Y+s*8);x.lineTo(324,Y+s*36);x.stroke();});x.save();x.translate(300,30);x.scale(bk(q),bk(q));stick(t,0,0,250,120);x.restore();}});
const BM=[
["bM",0,all(ref(3.75,4.6),H("DEKHO,","SIRF PIPS NAHI",RD,{lt:1,at2:"nahi"})),[["click","sirf",.4],["wrong","nahi",.4]]],
["bM",2,all(ref(6.05,6.95),H("JAWAAB HAI","LOT SIZE MEIN",BL,{lt:1,at2:"lot"})),[["deep_whoosh",0,.3],["cash_register","lot",.45]],{cut:1,shake:"lot"}],
["bM",3,all(ref(7.1,7.5),H("","KYUN?",BL,{lt:1,at2:0})),[["magic_reveal",0,.35]]],
["bM",4,all(ref(7.6,10.05),H("PIPS BATATE HAIN","PRICE KITNA HILA",BL,{lt:1,at2:"price"})),[["swish_zoom",.05,.3],["riser","price",.18]],C],
["bM",6,all(ref(10.6,13.1),H("LOT SIZE BATATA HAI","KITNA PAISA",GN,{lt:1,at2:"kitna"})),[["click","lot",.45],["cash_register","paisa",.45]]],
["bM",9,all(ref(13.6,14.5),H("GOLD KA","EXAMPLE",YL,{at2:"example"})),[["click","gold",.45]]],
["bM",10,all(ref(15.9,18.0),H("GOLD GAYA","3,600 SE 3,605",YL,{at2:"3,605"})),[["swish_zoom",.05,.3],["riser","3,605",.2]],C],
["bM",12,all(ref(19.4,20.4),H("YAANI","$5 KA MOVE",GR,{at2:"$5"})),[["click","$5",.5]],C],
["bM",13,all(ref(20.75,21.3),H("YE HUE","50 PIPS",YL,{at2:"50"})),[["vine_boom","50",.4]],{cut:1,shake:"50"}],
["bM",15,all(ref(22.0,24.8),H("AB ISI MOVE PAR","0.01 LOT",BL,{lt:1,at2:"0.01"})),[["click","0.01",.5]]],
["bM",17,all(ref(24.95,25.5),H("0.01 LOT WAALE KE","$5",GN,{lt:1,at2:0})),[["cash_register",.05,.4]],C],
["bM",18,all(ref(26.2,27.0),H("AUR","0.1 LOT",BL,{lt:1,at2:0})),[["click",.05,.5]]],
["bM",19,all(ref(27.6,28.15),H("0.1 LOT WAALE KE","$50",GN,{lt:1,at2:0})),[["cash_register",.05,.45]],C],
["bM",20,all(ref(28.5,29.1),H("AUR","1 LOT?",BL,{lt:1,at2:"1"})),[["click","1",.5],["riser",.2,.2]]],
["bM",21,all(ref(29.4,30.2),H("1 LOT WAALE KE","$500!",GN,{lt:1,at2:0})),[["cash_register",.05,.5],["vine_boom","$500",.45]],{cut:1,shake:"$500"}],
["bM",22,all(ref(31.3,32.9),H("MARKET SAME","PIPS SAME",WH,{at2:"pips"})),[["click","market",.45],["click","pips",.45]]],
["bM",24,all(ref(33.2,34.3),H("SIRF","LOT SIZE ALAG!",YL,{at2:"lot"})),[["magic_reveal","lot",.4]],C],
["bM",25,all(ref(34.6,35.3),H("PAR","RUKO!",RD,{at2:"ruko"})),[["wrong","ruko",.45]]],
["bM",26,all(ref(35.5,37.4),H("MARKET ULTA?","LOSS BHI UTNA",RD,{at2:"loss"})),[["deep_whoosh",.05,.35],["vine_boom","loss",.4]],{cut:1,shake:"loss"}],
["bM",28,all(ref(37.0,37.6),H("1 LOT WAALE KE","-$500",RD,{at2:"poore"})),[["wrong","poore",.45]],C],
["bM",30,all(ref(38.5,40.95),H("PEHLE RISK","PHIR LOT SIZE",BL,{lt:1,at2:"phir"})),[["right","risk",.45],["right","size",.45]]],
["bM",32,all(ref(...EMPTY),H("FOREX APP SE PEHLE","RBI ALERT LIST",RD,{lt:1,at2:"rbi"}),(u,d,A)=>rows([["App ka naam","LIST MEIN?",58,INK],["Naam mila?","IJAAZAT NAHI",58,RD],["Kahan?","RBI WEBSITE",58,BL]],640,190,[P(u,A("alert"),.22),P(u,A("wahan"),.22),P(u,A("naam")+.2,.22)])),[["click","forex",.45],["vine_boom","rbi",.35],["wrong","jinhe",.4]]],
["bM",38,all(ref(42.7,44.35),H("AB BATAO","0.5 LOT = ?",BL,{lt:1,at2:"0.5"})),[["click","comment",.5],["magic_reveal","0.5",.35]]],
fol("bM",41)];
if(V=="M")return[
["hM",0,all(ref(0,1.6),H("MARKET 50 PIPS","MOVE KARE",GR,{at:-1,at2:-1})),[["vine_boom",.05,.4],["swish_zoom",.5,.3]]],
["hM",2,all(ref(1.6,3.6,{z1:1.05}),H("AAPKO","KITNA PAISA?",YL,{at2:"kitna"})),[["cash_register","kitna",.45]],{cut:1,shake:"kitna"}],...BM];
if(V=="A")return[
["hA",0,all(ref(31.0,32.4),H("SAME GOLD","SAME MOVE",WH,{at:-1,at2:-1})),[["vine_boom",.05,.4]]],
["hA",1,all(ref(24.95,25.5),H("EK KO MILE","$5",GN,{lt:1,at2:"$5"})),[["click","$5",.5]]],
["hA",2,all(ref(29.4,30.2),H("DOOSRE KO","$500!",GN,{lt:1,at2:"$500"})),[["cash_register","$500",.5]],{shake:"$500"}],
["hA",3,all(ref(3.0,3.6),H("AISA","KAISE?",YL,{at2:"kaise"})),[["riser",0,.2]]],...BM];
const T3=(a)=>rows([["Gold (1 kg)","₹10,000",72,GN],["Gold Mini (100 g)","₹1,000",72,GN],["Gold Ten (10 g)","₹100",72,GN]],640,195,a);
if(V=="B")return[
["hB",0,all(ref(...MON),gap("+₹100",{up:1,l1:"BHAAV",l2:"₹100 UPAR",at:.55}),H("MCX PAR GOLD HILA","SIRF ₹100",YL,{at:-1,at2:-1})),[["vine_boom",.05,.4]]],
["hB",2,all(tri(33.0,33.5,[["₹100","₹100"],["₹1,000","₹100"],["₹10,000","₹10,000"]]),H("KISI KO ₹10,000","KISI KO ₹100!",GR,{at2:"₹100"})),[["cash_register","₹10,000",.5],["click","₹100",.4]]],
["hB",4,all(ref(7.1,7.5),H("","KYUN?",BL,{lt:1,at2:0})),[["riser",0,.2]]],
["bB",0,all(ref(10.6,12.0),H("FARQ HAI","CONTRACT SIZE",BL,{lt:1,at2:"contract"})),[["click","farq",.4],["magic_reveal","contract",.4]]],
["bB",2,all(ref(13.6,14.5),(u,d,A)=>inz(u,d,()=>{const q=bk(P(u,A("10g"),.22));if(q>0){x.save();x.translate(680,920);x.scale(q,q);stick("₹ / 10 g",0,0,420,170);x.restore();}}),H("MCX PAR BHAAV","10 GRAM KA",YL,{at2:"10g"})),[["click","10g",.5]]],
["bB",4,all(ref(7.6,9.0),H("MAAN LO, BHAAV","₹100 BADHA",GN,{lt:1,at2:"₹100"})),[["riser","₹100",.22]]],
["bB",6,all(one(2,["₹?"],"1 KG"),H("BADA GOLD CONTRACT","1 KILO",BL,{lt:1,at2:"1kg"})),[["deep_whoosh",.05,.3],["click","1kg",.45]]],
["bB",8,all(ref(...EMPTY),H("1 KG YAANI","10g KE 100 TUKDE",BL,{lt:1,at2:"10g"}),grid(1,"10g")),[["cash_register","100",.4]],C],
["bB",10,all(one(2,["₹10,000","₹10,000"],"1 KG"),H("100 × ₹100","₹10,000!",GN,{lt:1,at2:"₹10,000"})),[["click","100×100",.45],["cash_register","₹10,000",.5]],{shake:"₹10,000"}],
["bB",12,all(one(1,["₹1,000","₹1,000"],"100 g"),H("GOLD MINI, 100 G","₹1,000",GN,{lt:1,at2:"₹1,000"})),[["click","mini",.4],["cash_register","₹1,000",.4]]],
["bB",15,all(one(0,["₹100","₹100"],"10 g"),H("GOLD TEN, 10 G","SIRF ₹100",GN,{lt:1,at2:"ismein"})),[["click","ten",.4],["click","₹100",.5]],C],
["bB",18,all(tri(32.0,33.6,[["₹100"],["₹1,000"],["₹10,000"]]),H("BHAAV WAHI, MOVE WAHI","SIZE ALAG!",YL,{at2:"sirf"})),[["click","bhaav",.45],["click","move",.45],["magic_reveal","sirf",.4]]],
["bB",21,all(tri(34.0,34.6,[["₹100"],["₹1,000"],["₹10,000"]]),H("AB","ULTA SOCHO",RD,{at2:"ulta"})),[["deep_whoosh",0,.35]],C],
["bB",22,all(tri(36.7,37.5,[["-₹100"],["-₹1,000"],["-₹10,000","₹10,000"]],{c:"#d42222",pips:"₹100 GIRA"}),H("BHAAV ₹100 GIRA","-₹10,000",RD,{at2:"₹10,000"})),[["swish_zoom","gira",.3],["vine_boom","₹10,000",.45]],{cut:1,shake:"₹10,000"}],
["bB",25,all(ref(...MON),gap("₹100",{up:1,l1:"BHAAV",l2:"₹100 UPAR",at:"chhota"}),H("GOLD MEIN ₹100","CHHOTA MOVE HAI",YL,{at2:"chhota"})),[["riser","chhota",.2]]],
["bB",27,all(ref(...EMPTY),H("ORDER SE PEHLE","NAAM 2 BAAR PADHO",RD,{lt:1,at2:"naam"}),(u,d,A)=>rows([["GOLD","1 KG",72,RD],["GOLD MINI","100 G",72,BL],["GOLD TEN","10 G",72,GN]],640,195,[P(u,A("contract"),.22),P(u,A("contract")+.35,.22),P(u,A("contract")+.7,.22)])),[["click","order",.45],["vine_boom","2",.35],["right","ten",.4]]],
["bB",31,all(ref(38.5,39.4),H("LOT SIZE KAHAN DEKHEIN?","MCX WEBSITE",BL,{lt:1,at2:"mcx"})),[["click","mcx",.5]],C],
["bB",33,all(ref(5.3,5.95),H("EK GALAT NAAM","RISK 10 GUNA!",RD,{lt:1,at2:"risk"})),[["wrong","galat",.45],["vine_boom","10",.45]],{shake:"10"}],
["bB",35,all(ref(41.3,42.1),H("AAP KAUN SA","CONTRACT?",BL,{lt:1,at2:"contract"})),[["click","comment",.5]]],
fol("bB",37)];
return[
["hC",0,all(ref(13.6,14.5),H("TRADE SE PEHLE","LOT SIZE KAISE?",YL,{at:-1,at2:-1})),[["vine_boom",.05,.4]]],
["hC",2,all(ref(0.3,1.2),H("","ANDAAZE SE?",YL,{at2:0})),[["riser",0,.2]]],
["hC",3,all(ref(5.3,5.95),H("YAHI SABSE BADI","GALTI HAI!",RD,{lt:1,at2:"galti"})),[["wrong","galti",.45],["vine_boom","galti",.4]],{shake:"galti"}],
["bC",0,all(ref(38.9,40.95),H("SAHI TAREEKA","SIRF 3 STEP",BL,{lt:1,at2:"3"})),[["magic_reveal","3",.4]]],
["bC",2,all(ref(38.5,39.4),H("STEP 1","MAX LOSS TAY KARO",RD,{lt:1,at2:"loss"})),[["click",.05,.5],["click","tay",.4]],C],
["bC",5,all(ref(...EMPTY),H("EXAMPLE","1% RISK",BL,{lt:1,at2:"1%"}),(u,d,A)=>rows([["Account","₹2,00,000",72,INK],["1% risk","₹2,000",80,RD]],690,210,[P(u,A("₹2 lakh"),.22),P(u,A("₹2,000"),.22)])),[["click","₹2 lakh",.5],["cash_register","₹2,000",.45]]],
["bC",10,all(ref(...MON),gap("?",{at:"door"}),H("STEP 2","STOP LOSS KI DOORI",YL,{at2:"stop"})),[["click",.05,.5],["swish_zoom","stop",.3]]],
["bC",12,all(ref(...MON),gap("₹200",{at:"₹200"}),H("MAAN LO, GOLD MEIN","₹200 DOOR",YL,{at2:"₹200"})),[["click","₹200",.5]],C],
["bC",14,all(one(1,["LOSS ?"],"1 LOT",{pips:"₹200 SL",c:"#d42222"}),H("STEP 3","1 LOT PAR LOSS?",RD,{lt:1,at2:"1"})),[["click",.05,.5],["riser","loss",.2]]],
["bC",16,all(ref(...EMPTY),H("GOLD MINI","₹1 = ₹10",BL,{lt:1,at2:"₹1"}),(u,d,A)=>rows([["₹1 ka move","₹10",80,INK],["₹200 move","₹2,000",80,RD]],690,210,[P(u,A("₹10"),.22),P(u,A("₹2,000"),.22)])),[["click","₹10",.5],["cash_register","₹2,000",.45]]],
["bC",21,all(ref(38.9,40.95),H("YAANI","SIRF 1 LOT!",GN,{lt:1,at2:"sirf"})),[["right","1",.5]],{shake:"1"}],
["bC",22,all(ref(...MON),gap("₹400",{at:"₹400"}),H("AB STOP LOSS","₹400 DOOR?",YL,{at2:"₹400"})),[["deep_whoosh",0,.35],["click","₹400",.5]]],
["bC",24,all(ref(...MON),(u,d,A)=>rows([["₹1 ka move","₹10",80,INK],["₹400 move","₹4,000",80,RD]],760,210,[P(u,.02,.2),P(u,A("₹4,000"),.22)]),H("1 LOT PAR RISK","₹4,000!",RD,{at2:"₹4,000"})),[["vine_boom","₹4,000",.45]],{cut:1,shake:"₹4,000"}],
["bC",26,all(one(2,["₹4,000"],"1 LOT",{pips:"₹400 SL",c:"#d42222"}),H("GOLD MINI","AAPKE LIYE BADA",RD,{lt:1,at2:"aapke"})),[["wrong","bada",.45]]],
["bC",28,all(one(0,["CHHOTA"],"10 g",{pips:"KAM RISK"}),H("CHHOTA CONTRACT","YA TRADE CHHODO",GN,{lt:1,at2:"ya"})),[["right","chhota",.45],["click","chhod",.45]],C],
["bC",30,all(ref(...EMPTY),H("YAAD RAKHO","LOT SIZE FORMULA",BL,{lt:1,at2:"formula"}),(u,d,A)=>card(540,900,900,470,P(u,A("aapka"),.25),{r:50},()=>{T("AAPKA RISK",0,-85,104,RD,{f:"IN",w:900,ls:-.03});const q=P(u,A("÷"),.2);if(q>0){x.globalAlpha=q;x.fillStyle=INK;x.beginPath();x.roundRect(-370,-22,740*q,14,7);x.fill();x.globalAlpha=1;}num("1 LOT KA LOSS",0,125,104,BL,P(u,A("lot"),.22));})),[["magic_reveal","formula",.35],["click","aapka",.5],["click","lot",.5]]],
["bC",34,all(ref(13.6,14.5),(u,d)=>inz(u,d,()=>stick("SACH ?",680,920,420,170)),H("AUR","EK SACH",YL,{at2:"ek"})),[["deep_whoosh",0,.35]]],
["bC",35,all(ref(...MON),gap("",{brk:1,at:1}),H("TEZ MARKET MEIN","SL AAGE BHI KATEGA",RD,{at2:"stop"})),[["vine_boom","kat",.4],["wrong","zyada",.35]],C],
["bC",40,all(ref(41.5,42.1),H("YE SIRF","EXAMPLE HAI",BL,{lt:1,at2:"example"})),[["click","example",.45]]],
["bC",41,all(ref(6.05,6.95),H("SAVE KARO","AGLE TRADE KE LIYE",BL,{lt:1,at2:"agle"})),[["right","save",.45]],C],
fol("bC",43)];}
