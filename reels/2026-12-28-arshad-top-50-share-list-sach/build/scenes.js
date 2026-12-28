// the reference's own full pictures (wf/), whole and full screen, its small % line replaced by our checked number; our headings, boards, real NSE chart and captions
export const top=.35,acc="#FFC93C",foot="Education only. Not advice to buy or sell.",imgs=["av.png"],blur=[];
const RC=await(await fetch("rects.json")).json();
export function scenes(V,K){const{x,I,T,P,eo,bk,mix,cl,fr,card,fit,cross,tick,pill}=K,RD="#FF4242",WH="#fff",YL="#FFC93C",GN="#3BE37F",DG="#0f9d58",INK="#15171c",BL="#2557E8",C={cut:1};
const wt=(v,A)=>typeof v=="string"?A(v):v;
// reference a..b seconds; pc = [text,colour,when] written into the white card; dk = darker behind our boards; st = step for quick montage
const ref=(a,b,{pc,dk=0,st=1,z0=1.0,z1=1.05,o0=0}={})=>(u,d,A)=>{const n0=30*mix(a,b,cl(u/d)),b0=Math.round(30*a),n=st>1?b0+Math.round((n0-b0)/st)*st:Math.round(n0),i=fr(n),z=mix(z0,z1,u/d)+.05*(1-eo(P(u,0,.35)));if(i){x.save();x.translate(540,900);x.scale(z,z);x.translate(-540,-900);x.drawImage(i,0,0,1080,1920);const r=RC[n];if(pc&&r){const q=P(u,wt(pc[2]??0,A),.22);if(q>0){const h=r[3]-r[1],s=Math.min(h*.33,fit(pc[0],(r[2]-r[0])*.86,"IN",900)),e=eo(q);x.save();x.translate(r[0]+38,r[3]-h*.07);x.scale(mix(1.35,1,e),mix(1.35,1,e));T(pc[0],0,0,s,pc[1],{f:"IN",w:900,al:"left",ls:-.04,a:cl(q*3)});x.restore();}}if(dk&&r){x.save();x.shadowColor="rgba(6,8,11,.95)";x.shadowBlur=40;x.fillStyle="#0b0e12";x.beginPath();x.roundRect(r[0]-10,r[1]-10,r[2]-r[0]+20,r[3]-r[1]+20,30);x.fill();x.restore();}x.restore();}if(dk){x.fillStyle=`rgba(4,6,9,${dk})`;x.fillRect(-300,-100,1680,2120);}};
const H=(s,b,c,{at=0,at2=.1,max=940}={})=>(u,d,A)=>{const p=P(u,wt(at,A),.18),q=P(u,wt(at2,A),.2);if(p>0||q>0){const g=x.createLinearGradient(0,-40,0,640);g.addColorStop(0,"rgba(3,5,8,0)");g.addColorStop(.18,"rgba(3,5,8,.16)");g.addColorStop(.4,"rgba(3,5,8,.48)");g.addColorStop(.75,"rgba(3,5,8,.34)");g.addColorStop(1,"rgba(3,5,8,0)");x.save();x.globalAlpha=eo(Math.max(p,q));x.fillStyle=g;x.fillRect(-300,-40,1680,680);x.restore();}if(s&&p>0)T(s,540,278,Math.min(66,fit(s,max,"IN",900)),WH,{f:"IN",w:900,a:p,ls:-.03,sh:18});if(b&&q>0){const z=Math.min(186,fit(b,max));T(b,540,308+z*.78,z,c,{sc:mix(1.45,1,eo(q)),a:cl(q*3),sh:30});}};
const all=(...f)=>(u,d,A)=>f.forEach(g=>g(u,d,A));
const board=(X,Y,w,h,q,fn,rim="#8a6a35")=>{if(q<=0)return;const k=bk(q);x.save();x.translate(X,Y);x.scale(k,k);x.shadowColor="rgba(0,0,0,.7)";x.shadowBlur=70;x.shadowOffsetY=24;const g=x.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#2b2417");g.addColorStop(.35,"#100e0b");g.addColorStop(1,"#1d170d");x.fillStyle=g;x.beginPath();x.roundRect(-w/2,-h/2,w,h,44);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;x.strokeStyle=rim;x.lineWidth=5;x.stroke();const s=x.createLinearGradient(0,-h/2,0,-h/2+120);s.addColorStop(0,"rgba(255,255,255,.12)");s.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=s;x.fill();fn(k);x.restore();};
const num=(l1,l2,c,t2,{l3,t3=99,rim,cnt}={})=>(u,d,A)=>board(540,920,930,l3?640:540,P(u,.02,.25),()=>{T(l1,0,l3?-190:-130,Math.min(76,fit(l1,810,"IN",900)),WH,{f:"IN",w:900,ls:-.03,a:.95});const q=P(u,wt(t2,A),.22);if(q>0){const z=Math.min(270,fit(l2,830)),s=cnt?cnt(eo(P(u,wt(t2,A),.8))):l2;T(s,0,(l3?0:70)+z*.42,z,c,{sc:mix(1.4,1,eo(q)),a:cl(q*3),sh:24});}const r=P(u,wt(t3,A),.22);if(l3&&r>0)T(l3,0,250,Math.min(72,fit(l3,810,"IN",900)),YL,{f:"IN",w:900,ls:-.03,a:cl(r*2)});},rim);
// Sterlite Technologies, NSE closing prices (month ends and turning points); p0..p1 = part of the year drawn
const ST=[[0,101.9],[30,86.2],[61,159],[93,176],[123,295],[152,536],[215,557],[246,728],[274,825],[282,1017],[290,963],[293,866],[303,911],[309,783],[324,641],[330,591],[338,675],[352,523],[360,577]];
const chart=(p0,p1,c,{dots=[],h=760}={})=>(u,d,A)=>{{const q=eo(P(u,-.12,.2));x.save();x.globalAlpha=q;x.shadowColor="rgba(0,0,0,.7)";x.shadowBlur=60;const bg=x.createLinearGradient(0,540,0,1390);bg.addColorStop(0,"rgba(24,29,36,.96)");bg.addColorStop(1,"rgba(9,12,16,.97)");x.fillStyle=bg;x.beginPath();x.roundRect(40,540,1000,850,44);x.fill();x.shadowBlur=0;x.strokeStyle="rgba(255,255,255,.22)";x.lineWidth=3;x.stroke();x.restore();}const X0=110,X1=970,Yb=1330,pt=([a,b])=>[X0+(X1-X0)*a/360,Yb-h*b/1100];x.save();x.strokeStyle="rgba(255,255,255,.10)";x.lineWidth=2;for(let i=0;i<6;i++){x.beginPath();x.moveTo(70,Yb-i*h/5);x.lineTo(1010,Yb-i*h/5);x.stroke();}const m=mix(p0,p1,eo(P(u,.05,Math.min(1.1,d*.8))))*360,Q=[];for(let i=0;i<ST.length;i++){if(ST[i][0]<=m)Q.push(pt(ST[i]));else{const a=ST[i-1],b=ST[i],k=(m-a[0])/(b[0]-a[0]);if(k>0)Q.push(pt([m,mix(a[1],b[1],k)]));break;}}const g=x.createLinearGradient(0,Yb-h,0,Yb);g.addColorStop(0,c+"88");g.addColorStop(1,c+"00");x.fillStyle=g;x.beginPath();x.moveTo(Q[0][0],Yb);Q.forEach(q=>x.lineTo(...q));x.lineTo(Q.at(-1)[0],Yb);x.fill();x.lineJoin=x.lineCap="round";x.strokeStyle=c;x.lineWidth=13;x.shadowColor=c;x.shadowBlur=34;x.beginPath();Q.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke();const e=Q.at(-1);x.fillStyle=WH;x.beginPath();x.arc(e[0],e[1],18+3*Math.sin(u*9),0,7);x.fill();x.restore();dots.forEach(([i,s,col,w,dx=0,dy=-46])=>{const q=P(u,wt(w,A),.2);if(q>0){const e=pt(ST[i]);x.save();x.globalAlpha=cl(q*2);x.fillStyle=col;x.beginPath();x.arc(e[0],e[1],15,0,7);x.fill();x.restore();pill(s,e[0]+dx,e[1]+dy,58,col,"#0b0d10",q);}});};
const inr=n=>Math.round(n).toLocaleString("en-IN");
// 100 shares as small tiles, n of them light up
const grid=(n,t0,c=GN,off="#8d939c")=>(u,d,A)=>{const w=wt(t0,A);for(let i=0;i<100;i++){const X=135+(i%10)*90,Y=580+Math.floor(i/10)*80,on=[44,57].slice(0,n).includes(i)&&u>w,q=P(u,.02+(i%10+Math.floor(i/10))*.012,.2);if(q<=0)continue;const s=on?1.25+.05*Math.sin(u*8):1;x.save();x.translate(X,Y);x.scale(s*bk(q),s*bk(q));if(on){x.shadowColor=c;x.shadowBlur=44;}const g=x.createLinearGradient(0,-32,0,32);g.addColorStop(0,on?"#b8ffd3":"#5d646e");g.addColorStop(1,on?c:"#2a2f36");x.fillStyle=g;x.beginPath();x.roundRect(-37,-31,74,62,15);x.fill();x.shadowBlur=0;x.strokeStyle=on?"#08371c":off;x.globalAlpha=on?1:.55;x.lineWidth=6;x.lineCap=x.lineJoin="round";x.beginPath();x.moveTo(-21,on?13:-9);x.lineTo(-6,on?0:5);x.lineTo(5,on?7:-1);x.lineTo(22,on?-14:14);x.stroke();x.restore();}};
const list=(t,L,ts,{Y=930,n0=1}={})=>(u,d,A)=>{const h=190+L.length*165;board(540,Y,940,h,P(u,0,.25),()=>{T(t,0,-h/2+110,Math.min(70,fit(t,820,"IN",900)),YL,{f:"IN",w:900,ls:-.03});L.forEach((r,i)=>{const q=P(u,ts[i]===undefined?99:wt(ts[i],A),.22);if(q<=0)return;const y=-h/2+235+i*165;x.save();x.globalAlpha*=cl(q*2);x.translate((1-eo(q))*60,0);x.fillStyle="rgba(255,255,255,.09)";x.beginPath();x.roundRect(-430,y-72,860,140,28);x.fill();x.fillStyle=YL;x.beginPath();x.arc(-360,y-2,44,0,7);x.fill();T(String(n0+i),-360,y+20,62,INK,{f:"IN",w:900});T(r,-290,y+21,Math.min(62,fit(r,690,"IN",900)),WH,{f:"IN",w:900,al:"left",ls:-.03});x.restore();});});};
const fol=(p,n)=>[p,n,(u,d,A)=>{ref(3585/30,3650/30,{dk:.45})(u,d,A);card(540,880,920,480,bk(P(u,0,.3)),{r:50},()=>{x.save();x.beginPath();x.arc(-320,-95,86,0,7);x.clip();x.drawImage(I.av,-406,-181,172,172);x.restore();T("@arshad_76__",-205,-72,76,INK,{f:"IN",w:900,al:"left",ls:-.03});const on=u>.75;x.fillStyle=on?"#dfe7ff":BL;x.beginPath();x.roundRect(-400,55,800,134,34);x.fill();T(on?"Following ✓":"Follow",0,146,66,on?BL:WH,{f:"IN",w:900,ls:-.03});});},[["magic_reveal",.1,.3],["click",.75,.6]]];
// clips of the reference (seconds)
const SH=[.05,1.75],RA=[2.05,3.35],RD2=[3.55,4.65],MA=[5.05,6.35],TW=[6.5,7.03],RM=[25.8,27.5],HF=[49.25,51],MT=[76.75,78.65],CU=[115.05,116.7],SL=[119.55,121.8],MAP=[36.1,37.1],RED=[37.3,38.4],ROC=[39.7,40.8],RDM=[42.3,42.95],WK=[45.3,46.7],WK2=[46.8,48.9],Q1=[8,22],Q2=[22.2,35],Q3=[56,76],Q4=[76.2,96],Q5=[96.2,103];
const fast=(r,o={})=>ref(r[0],r[1],{st:6,z1:1.03,...o});
const BM=[
["bM",0,all(ref(...RED,{dk:.42}),H("NIFTY 50","1 SAAL MEIN",WH,{at:-1,at2:"ek"}),num("Nifty 50 ka 1 saal","-3%",RD,"mein",{rim:"#a3323f"})),[["deep_whoosh",.05,.35]]],
["bM",1,all(ref(38.4,38.9,{dk:.42}),H("NIFTY 50","NEECHE!",RD,{at:-1,at2:"neeche"}),num("Nifty 50 ka 1 saal","-3%",RD,-1,{rim:"#a3323f"})),[["wrong","neeche",.4]],{cut:1,shake:"neeche"}],
["bM",2,all(fast(Q2),H("PAR","YE DEKHO!",YL,{at2:"dekho"})),[["riser",0,.25]]],
["bM",3,all(ref(...RM,{pc:["+162%",DG,99]}),H("COMPANY 1","RAYMOND",WH,{at2:0})),[["click",.05,.5]]],
["bM",4,all(ref(26.0,27.1,{pc:["+162%",DG,"162"]}),H("RAYMOND, 1 SAAL","+162%",GN,{at:-1,at2:"162"})),[["cash_register","162",.5]],C],
["bM",5,all(ref(...HF,{pc:["+168%",DG,99]}),H("COMPANY 2","HFCL",WH,{at2:0})),[["click",.05,.5]]],
["bM",6,all(ref(49.8,51,{pc:["+168%",DG,0]}),H("HFCL, 1 SAAL","+168%",GN,{at:-1,at2:0})),[["cash_register",.05,.5]],C],
["bM",7,all(ref(...MT,{pc:["+208%",DG,99]}),H("COMPANY 3","MTAR TECH",WH,{at2:0})),[["click",.05,.5]]],
["bM",8,all(ref(77.4,78.65,{pc:["+208%",DG,0]}),H("MTAR, 1 SAAL","+208%",GN,{at:-1,at2:0})),[["cash_register",.05,.55]],{cut:1,shake:0}],
["bM",9,all(ref(...CU,{pc:["+316%",DG,99]}),H("COMPANY 4","CUPID",WH,{at2:0})),[["click",.05,.5]]],
["bM",10,all(ref(115.3,116.7,{pc:["+316%",DG,99]}),H("BONUS SHARE","JODKAR",YL,{at2:"jodkar"})),[["click","share",.45]],C],
["bM",11,all(ref(115.4,116.75,{pc:["+316%",DG,"316"]}),H("CUPID, 1 SAAL","+316%",GN,{at:-1,at2:"316"})),[["cash_register","316",.55]],{cut:1,shake:"316"}],
["bM",12,all(fast(Q5),H("AUR","SABSE UPAR",YL,{at2:"sabse"})),[["riser",.05,.3]]],
["bM",13,all(ref(...SL,{pc:["+467%",DG,99]}),H("NUMBER 1","STERLITE TECH",WH,{at2:0})),[["magic_reveal",.05,.4]]],
["bM",14,all(ref(120.2,121.8,{pc:["+467%",DG,"467"]}),H("1 SAAL MEIN","+467%",GN,{at:-1,at2:"467"})),[["vine_boom","467",.5],["cash_register","467",.45]],{cut:1,shake:"467"}],
["bM",15,all(ref(...MAP,{dk:.45}),H("SAMJHO","1 SAAL PEHLE",WH,{at2:"ek"}),num("Tab lagaye","₹1 LAKH",WH,99)),[["swish_zoom",.05,.3]]],
["bM",16,all(ref(...MAP,{dk:.45}),H("SAMJHO","1 SAAL PEHLE",WH,{at:-1,at2:-1}),num("Tab lagaye","₹1 LAKH",WH,0)),[["click",.05,.5]],C],
["bM",17,all(ref(36.5,37.2,{dk:.45}),H("STERLITE TECH","AAJ KITNE?",YL,{at2:0}),num("₹1 lakh ban jaate","₹5.67 LAKH",GN,"₹5",{cnt:p=>"₹"+(1+4.67*p).toFixed(2)+" LAKH"})),[["cash_register","₹5",.55]],{shake:"lakh"}],
["bM",18,all(ref(...WK),H("KAASH","PEHLE",WH,{at2:"pehle"})),[["deep_whoosh",.05,.3]]],
["bM",19,all(ref(46.0,47.4),H("KAASH PEHLE","PATA HOTA",YL,{at:-1,at2:0})),[["click",.1,.4]],C],
["bM",20,all(ref(...RDM),H("PAR","RUKO!",RD,{at2:"ruko"})),[["vine_boom","ruko",.55]],{shake:"ruko"}],
["bM",21,all(ref(...ROC),H("YAHIN SAB","PHANSTE HAIN",RD,{at2:"phans"})),[["wrong","phans",.4]]],
["bM",22,all(fast(Q3),H("YE LIST","KAB BANI?",WH,{at2:"list"})),[["swish_zoom",.05,.3]]],
["bM",23,all(fast(Q4),H("SAAL KHATAM","HONE KE BAAD",RD,{at2:"hone"})),[["click","baad",.45]],C],
["bM",24,all(ref(...WK2),H("EK SAAL","PEHLE?",WH,{at2:"pehle"})),[["deep_whoosh",.05,.3]]],
["bM",25,all(ref(...RA,{pc:["?",RD,.1]}),H("KOI NAHI","JAANTA THA",RD,{at2:"jaanta"})),[["wrong","nahi",.35]],C],
["bM",26,all(fast(Q1),H("KAUN SA SHARE","BHAAGEGA?",YL,{at2:"bhaagega"})),[["riser",.05,.25]]],
["bM",27,all(ref(...SL,{dk:.6}),H("JO SHARE","CHAL CHUKA",WH,{at2:"chal"}),chart(0,.78,GN)),[["riser",.05,.22]]],
["bM",28,all(ref(...SL,{dk:.6}),H("KYA WO AAGE","BHI CHALEGA?",YL,{at2:"bhi"}),chart(.78,.9,"#FFC93C")),[["click","chalega",.4]],C],
["bM",29,all(ref(...SL,{dk:.6}),H("KOI","GUARANTEE NAHI",RD,{at2:"guarantee"}),chart(.9,1,RD)),[["wrong","nahi",.45]],{cut:1,shake:"nahi"}],
["bM",30,all(fast(Q2),H("LIST","DEKHKAR",WH,{at2:"dekhkar"})),[["swish_zoom",.05,.3]]],
["bM",31,all(ref(...RED),H("KHAREEDNA NAHI","SEEKHNA HAI",GN,{at2:"seekhna"})),[["wrong","nahi",.3],["right","seekhna",.45]]],
["bM",32,all(ref(...WK2,{dk:.62}),H("KHUD SE POOCHO","3 SAWAAL",YL,{at2:.1}),list("Share kyun badha?",["Kamaai kyun badhi?","Naye order aaye?","Karz ghata?"],["kyun"])),[["click","kyun",.5]]],
["bM",33,all(ref(...WK2,{dk:.62}),H("KHUD SE POOCHO","3 SAWAAL",YL,{at:-1,at2:-1}),(u,d,A)=>list("Share kyun badha?",["Kamaai kyun badhi?","Naye order aaye?","Karz ghata?"],[-9,"order"])(u+9,d,w=>A(w)+9)),[["click","order",.5]],C],
["bM",34,all(ref(...WK2,{dk:.62}),H("KHUD SE POOCHO","3 SAWAAL",YL,{at:-1,at2:-1}),(u,d,A)=>list("Share kyun badha?",["Kamaai kyun badhi?","Naye order aaye?","Karz ghata?"],[-9,-9,0])(u+(u>=0?9:0),d,A)),[["click",.05,.5],["right","sawaal",.4]],C],
["bM",36,all(ref(...MAP),H("YE SIRF","EDUCATION HAI",GN,{at2:"education"})),[["swish_zoom",.05,.3]]],
["bM",37,all(ref(36.4,37.2),H("KISI SHARE KI","SALAAH NAHI",RD,{at2:"salaah"})),[["click","nahi",.4]],C],
["bM",38,all(fast(Q5),H("REEL KO","SAVE KAR LO",YL,{at2:0})),[["click",.1,.6]]],
fol("bM",39)];
if(V=="M")return[
["hM",0,all(ref(...SH,{pc:["TOP 50 LIST",DG,-1]}),H("TOP 50 LIST","SHALIMAR",WH,{at:-1,at2:-1})),[["vine_boom",.05,.45]]],
["hM",1,all(ref(...RA,{pc:["TOP 50 LIST",DG,0]}),H("TOP 50 LIST","RATNAVEER",WH,{at:-1,at2:0})),[["deep_whoosh",.02,.35]]],
["hM",2,all(ref(...MA,{pc:["TOP 50 LIST",DG,0]}),H("TOP 50 LIST","MANAKSIA STEELS",WH,{at:-1,at2:0})),[["click",.05,.5]]],
["hM",3,all(fast(Q1),H("YE UN","50 COMPANIES",YL,{at2:"50"})),[["riser",.02,.3],["click","50",.5]]],
["hM",4,all(ref(...TW),H("SIRF","1 SAAL MEIN",WH,{at2:"ek"})),[["swish_zoom",.05,.3]]],
["hM",5,all(ref(...ROC),H("POORE","MARKET KO",YL,{at2:"market"})),[["riser",.02,.25]]],
["hM",6,all(ref(...RDM),H("PEECHE","CHHOD DIYA!",GN,{at2:"chhod"})),[["vine_boom","chhod",.5]],{cut:1,shake:"chhod"}],...BM];
if(V=="A")return[
["hA",0,all(ref(...MAP,{dk:.42}),H("1 SAAL MEIN","NIFTY 50",WH,{at:-1,at2:-1}),num("Nifty 50 ka 1 saal","-3%",RD,-1,{rim:"#a3323f"})),[["vine_boom",.05,.45]]],
["hA",1,all(ref(36.6,37.2,{dk:.42}),H("NIFTY 50","3% NEECHE",RD,{at:-1,at2:"3"}),num("Nifty 50 ka 1 saal","-3%",RD,-1,{rim:"#a3323f"})),[["wrong","neeche",.4]],{cut:1,shake:"3"}],
["hA",2,all(ref(...SL,{dk:.6}),H("AUR","EK SHARE...",WH,{at2:"ek"}),chart(0,.35,GN)),[["riser",.05,.25]]],
["hA",3,all(ref(...SL,{dk:.6}),H("1 SAAL MEIN","5 GUNA+",GN,{at2:0}),chart(.35,.78,GN)),[["cash_register",.1,.5]],{cut:1,shake:"upar"}],
["hA",4,all(ref(...ROC),H("YE HUA","KAISE?",YL,{at2:"kaise"})),[["deep_whoosh",.02,.35]]],...BM];
if(V=="B")return[
["hB",0,all(ref(...SL,{pc:["+467%",DG,-1]}),H("1 SAAL MEIN","+467%",GN,{at:-1,at2:-1})),[["vine_boom",.05,.45],["cash_register",.1,.4]]],
["hB",1,all(ref(120.4,121.8,{pc:["+467%",DG,-1]}),H("ISI","SHARE MEIN",WH,{at2:0})),[["swish_zoom",.05,.3]],C],
["hB",2,all(ref(...RDM,{dk:.42}),H("KISI KA","AADHA PAISA",RD,{at2:"aadha"}),num("₹1 lakh lagaye the","₹55,000",RD,"aadha",{rim:"#a3323f",cnt:p=>"₹"+inr(100000-45000*p)})),[["deep_whoosh","aadha",.4]]],
["hB",3,all(ref(...RED),H("AADHA PAISA","DOOB GAYA!",RD,{at:-1,at2:0})),[["wrong",.05,.4]],{cut:1,shake:0}],
["hB",4,all(ref(...ROC),H("YE HUA","KAISE?",YL,{at:-1,at2:0})),[["riser",0,.3]]],
["bB",0,all(fast(Q5),H("NAAM HAI","...",WH,{at2:"hai"})),[["swish_zoom",.05,.25]]],
["bB",1,all(ref(...SL,{pc:["1 SAAL KI KAHANI",INK,.3]}),H("SHARE KA NAAM","STERLITE TECH",YL,{at2:0})),[["magic_reveal",.05,.4]]],
["bB",2,all(ref(...SL,{dk:.62}),H("STERLITE TECH","JANUARY 2026",WH,{at2:0}),chart(0,.085,GN)),[["click",.05,.4]]],
["bB",3,all(ref(...SL,{dk:.62}),H("JANUARY 2026","KAREEB ₹85",WH,{at:-1,at2:"₹85"}),chart(.085,.087,GN,{dots:[[1,"₹85",YL,"₹85",90,-70]]})),[["click","₹85",.5]],C],
["bB",4,all(ref(...SL,{dk:.62}),H("STERLITE TECH","OCTOBER MEIN?",YL,{at2:0}),chart(.087,.6,GN)),[["riser",.02,.3]],C],
["bB",5,all(ref(...SL,{dk:.62}),H("OCTOBER 2026","₹1,051!",GN,{at:-1,at2:0}),chart(.6,.784,GN,{dots:[[9,"₹1,051",GN,.55,-150,-56]]})),[["cash_register",.1,.55]],{cut:1,shake:0}],
["bB",6,all(ref(...MAP),H("HAR JAGAH","ISI KI BAAT",WH,{at2:"jagah"})),[["swish_zoom",.05,.3]]],
["bB",8,all(ref(...WK),H("AUR BAHUT LOG","YAHIN",YL,{at2:"yahin"})),[["click","yahin",.4]]],
["bB",9,all(ref(...SL,{dk:.62}),H("TOP PAR","KHAREED LETE",RD,{at2:"khareed"}),chart(.7,.784,GN,{dots:[[9,"BUY?",YL,"khareed",-120,-56]]})),[["click","khareed",.6]]],
["bB",10,all(ref(...SL,{dk:.62}),H("AUR AB","DAAM?",WH,{at2:0}),chart(.784,.95,RD)),[["deep_whoosh",.02,.4]],C],
["bB",11,all(ref(...SL,{dk:.62}),H("24 DEC 2026","KAREEB ₹577",RD,{at2:"₹577"}),chart(.95,1,RD,{dots:[[9,"₹1,051",GN,-1,-150,-56],[18,"₹577",RD,"₹577",-60,-80]]})),[["click","₹577",.5]],C],
["bB",12,all(ref(...RED,{dk:.42}),H("TOP SE","KITNA NEECHE?",WH,{at2:"top"}),num("₹1,051 se ₹577","-45%",RD,99,{rim:"#a3323f"})),[["swish_zoom",.05,.3]]],
["bB",13,all(ref(38.4,39,{dk:.42}),H("TOP SE","45% NEECHE",RD,{at:-1,at2:"45"}),num("₹1,051 se ₹577","-45%",RD,"45",{rim:"#a3323f"})),[["vine_boom","45",.5]],{cut:1,shake:"45"}],
["bB",14,all(ref(...WK2,{dk:.55}),H("TOP PAR LAGAYE","₹1 LAKH",WH,{at2:0}),num("Top par lagaye","₹1,00,000",WH,.1)),[["click",.1,.5]]],
["bB",15,all(ref(47.8,48.9,{dk:.55}),H("AB BACHE","₹55,000",RD,{at2:"₹55"}),num("Ab bache kareeb","₹55,000",RD,-1,{rim:"#a3323f",cnt:p=>"₹55,000"})),[["wrong","₹55",.45]],{cut:1,shake:"₹55"}],
["bB",16,all(fast(Q4),H("AB","MATHS DEKHO",YL,{at2:"maths"})),[["riser",.05,.28]]],
["bB",17,all(ref(...MT,{dk:.6}),H("GIRNA","45%",RD,{at2:"45"}),num("₹100 gira 45%","₹55",RD,"45",{rim:"#a3323f"})),[["deep_whoosh","45",.4]]],
["bB",18,all(ref(...MT,{dk:.6}),H("WAPAS","BARABAR",WH,{at2:"barabar"}),num("₹55 se wapas","₹100",WH,"barabar")),[["click","barabar",.45]],C],
["bB",19,all(ref(...ROC),H("KITNA BADHNA","CHAHIYE?",YL,{at2:"chahiye"})),[["riser",.02,.28]]],
["bB",20,all(ref(...RDM),H("45%?","NAHI!",RD,{at2:"nahi"})),[["wrong","nahi",.4]]],
["bB",21,all(ref(77.4,78.65,{dk:.6}),H("WAPAS AANE KO","+82%",GN,{at2:"82"}),num("₹55 se ₹100 =","+82%",GN,"82",{cnt:p=>"+"+Math.round(82*p)+"%"})),[["cash_register","82",.55]],{cut:1,shake:"82"}],
["bB",22,all(ref(...ROC),H("YAHI HAI","FOMO",RD,{at2:"fomo"})),[["vine_boom","fomo",.45]]],
["bB",23,all(ref(...RED),H("FOMO KA","ASLI DAAM",RD,{at:-1,at2:"asli"})),[["click","daam",.4]],C],
["bB",24,all(ref(...RA),H("TOH","KYA KAREIN?",YL,{at2:"kya"})),[["riser",.05,.28]]],
["bB",25,all(ref(...WK2,{dk:.62}),H("TOP LIST DEKHO TOH","YE 3 KAAM",YL,{at2:0}),list("Khareedne se pehle",["Kamaai bhi badhi?","1 share mein sab nahi","Exit pehle likho"],[.15])),[["click",.15,.5]]],
["bB",28,all(ref(...WK2,{dk:.62}),H("TOP LIST DEKHO TOH","YE 3 KAAM",YL,{at:-1,at2:-1}),(u,d,A)=>list("Khareedne se pehle",["Kamaai bhi badhi?","1 share mein sab nahi","Exit pehle likho"],[-9,9.1])(u+9,d,A)),[["click",.1,.5],["wrong","mat",.3]],C],
["bB",31,all(ref(...WK2,{dk:.62}),H("TOP LIST DEKHO TOH","YE 3 KAAM",YL,{at:-1,at2:-1}),(u,d,A)=>list("Khareedne se pehle",["Kamaai bhi badhi?","1 share mein sab nahi","Exit pehle likho"],[-9,-9,9.1])(u+9,d,A)),[["click",.1,.5]],C],
["bB",33,all(ref(...RD2),H("GALAT HUE TOH","KAHAN NIKLOGE?",RD,{at2:"kahan"})),[["deep_whoosh",.05,.3],["click","kahan",.45]]],
["bB",35,all(ref(...MAP),H("SIRF SEEKHNE KE LIYE","SALAAH NAHI",GN,{at2:"salaah"})),[["swish_zoom",.05,.3]]],
["bB",37,all(fast(Q2),H("YE REEL","DOST KO BHEJO",YL,{at2:"dost"})),[["click","bhejo",.5]]],
["bB",38,all(fast(Q3),H("JO TOP LIST DEKHKAR","SHARE LETA HAI",WH,{at2:"dekhkar"})),[["magic_reveal","share",.3]],C],
fol("bB",40)];
return[
["hC",0,all(fast(Q1),H("TOP 50 SHARE KI","LIST DEKHI?",YL,{at:-1,at2:-1})),[["vine_boom",.05,.45]]],
["hC",2,all(fast(Q2),H("AB POOCHO","WO SAWAAL",WH,{at2:"wo"})),[["riser",.05,.28]]],
["hC",3,all(ref(...ROC),H("JO KOI","NAHI POOCHHTA",RD,{at2:"nahi"})),[["vine_boom","nahi",.45]],{shake:"nahi"}],
["bC",0,all(ref(...RED),H("BAAKI SHARE KA","KYA HUA?",YL,{at2:"kya"})),[["deep_whoosh",.05,.35]]],
["bC",2,all(ref(...MAP,{dk:.42}),H("NSE PAR","KITNI COMPANY?",WH,{at2:"par"}),num("NSE par companies","2,000+",YL,99)),[["swish_zoom",.05,.3]]],
["bC",3,all(ref(36.4,37.2,{dk:.42}),H("NSE PAR","2,000 SE ZYADA",YL,{at:-1,at2:"2,000"}),num("NSE par companies","2,000+",YL,"2,000",{cnt:p=>inr(2000*p)+"+"})),[["cash_register","2,000",.5]],C],
["bC",4,all(fast(Q3),H("AUR","LIST MEIN?",WH,{at2:"list"})),[["riser",.05,.25]]],
["bC",5,all(ref(...RDM,{dk:.42}),H("LIST MEIN","SIRF 50",RD,{at2:0}),num("List mein","50",RD,"50",{rim:"#a3323f"})),[["vine_boom","50",.5]],{cut:1,shake:"50"}],
["bC",6,all(ref(...MT,{dk:.7}),H("HAR","100 MEIN SE",WH,{at2:"100"}),grid(0,99)),[["swish_zoom",.05,.3]]],
["bC",7,all(ref(...MT,{dk:.7}),H("SIRF 2","YA USSE KAM",GN,{at:0,at2:"ya"}),grid(2,"2")),[["magic_reveal","2",.45]],C],
["bC",8,all(ref(...WK),H("ISKA","NAAM HAI",WH,{at2:"kehte"})),[["riser",.05,.25]]],
["bC",9,all(ref(...RA),H("YAAD RAKHO","SURVIVORSHIP BIAS",YL,{at:-1,at2:"survivorship"})),[["vine_boom","survivorship",.45]],{shake:"survivorship"}],
["bC",10,all(ref(...CU,{pc:["JEET GAYA",DG,.1]}),H("JO JEETE","WAHI DIKHTE",GN,{at2:"jeete"})),[["cash_register","jeete",.4]]],
["bC",11,all(ref(...SL,{pc:["JEET GAYA",DG,0]}),H("SIRF JEETNE WALE","DIKHTE HAIN",GN,{at:-1,at2:"dikhte"})),[["click","wahi",.4]],C],
["bC",12,all(ref(...MT,{dk:.7}),H("AUR","JO HAARE?",RD,{at2:"haare"}),grid(0,99)),[["deep_whoosh",.05,.4]]],
["bC",13,all(ref(...MT,{dk:.7}),H("UNKI REEL","KOI NAHI BANATA",RD,{at2:"koi"}),grid(0,99)),[["wrong","nahi",.4]],C],
["bC",14,all(fast(Q4),H("AUR EK","BAAT",YL,{at2:"baat"})),[["riser",.05,.25]]],
["bC",15,all(ref(...ROC),H("RETURN","TAREEKH SE",WH,{at2:"tareekh"})),[["swish_zoom",.05,.3]]],
["bC",16,all(ref(...RED),H("TAREEKH SE RETURN","BADAL JAATA HAI",YL,{at:-1,at2:"badalta"})),[["click","badalta",.45]],C],
["bC",17,all(ref(...HF,{pc:["1Y vs 3M",INK,.2]}),H("EXAMPLE","HFCL",WH,{at2:"hfcl"})),[["click",.05,.5]]],
["bC",18,all(ref(49.6,51,{pc:["+168%",DG,99]}),H("HFCL","1 SAAL MEIN",WH,{at:-1,at2:0})),[["swish_zoom",.05,.25]],C],
["bC",19,all(ref(49.8,51,{pc:["+168%",DG,"168"]}),H("HFCL, 1 SAAL","+168%",GN,{at:-1,at2:"168"})),[["cash_register","168",.5]],C],
["bC",20,all(ref(49.3,51,{pc:["-20%",RD,99]}),H("PAR PICHHLE","3 MAHINE?",YL,{at2:"3"})),[["riser",.05,.28]]],
["bC",21,all(ref(49.8,51,{pc:["-20%",RD,"20"]}),H("HFCL, 3 MAHINE","-20%",RD,{at:-1,at2:"20"})),[["vine_boom","20",.5]],{cut:1,shake:"20"}],
["bC",22,all(ref(...HF,{dk:.6}),H("DONO NUMBER","SACH HAIN",YL,{at2:"sach"}),(u,d,A)=>{board(290,930,440,520,P(u,.05,.22),()=>{T("1 SAAL",0,-110,76,WH,{f:"IN",w:900});T("+168%",0,100,88,GN,{sh:20});});board(790,930,440,520,P(u,.25,.22),()=>{T("3 MAHINE",0,-110,76,WH,{f:"IN",w:900});T("-20%",0,100,104,RD,{sh:20});},"#a3323f");}),[["click",.05,.45],["click",.25,.45],["right","sach",.35]]],
["bC",23,all(fast(Q2),H("AGLI BAAR","TOP LIST DIKHE",WH,{at2:"baar"})),[["swish_zoom",.05,.3]]],
["bC",25,all(ref(...RD2),H("TOH POOCHO","3 SAWAAL",YL,{at2:"3"})),[["riser",.05,.28]]],
["bC",26,all(ref(...WK2,{dk:.62}),H("TOP LIST SE","3 SAWAAL",YL,{at:-1,at2:-1}),list("Ye zaroor poocho",["Kis tareekh se kab tak?","Tab Nifty kitna chala?","Baaki kitne gire?"],[.1])),[["click",.1,.5]]],
["bC",28,all(ref(...WK2,{dk:.62}),H("TOP LIST SE","3 SAWAAL",YL,{at:-1,at2:-1}),(u,d,A)=>list("Ye zaroor poocho",["Kis tareekh se kab tak?","Tab Nifty kitna chala?","Baaki kitne gire?"],[-9,9.1])(u+9,d,A)),[["click",.1,.5]],C],
["bC",30,all(ref(...WK2,{dk:.62}),H("TOP LIST SE","3 SAWAAL",YL,{at:-1,at2:-1}),(u,d,A)=>list("Ye zaroor poocho",["Kis tareekh se kab tak?","Tab Nifty kitna chala?","Baaki kitne gire?"],[-9,-9,9.1])(u+9,d,A)),[["click",.1,.5]],C],
["bC",33,all(ref(...MAP),H("JAWAB MILE","TABHI BHAROSA",GN,{at2:"bharosa"},)),[["right",.2,.45]]].map((v,i)=>i==2?all(ref(...MAP),H("JAWAB MILE","TABHI BHAROSA",GN,{at2:"tabhi"})):v),
["bC",35,all(ref(36.4,37.2),H("SALAAH NAHI","SIRF SEEKH",YL,{at2:"sirf"})),[["swish_zoom",.05,.3]],C],
["bC",37,all(ref(...SH),H("TUMNE KABHI","LIST SE LIYA?",WH,{at2:"list"})),[["click","share",.45]]],
["bC",39,all(ref(...MA),H("COMMENT MEIN","SACH BATAO",YL,{at2:"sach"})),[["click","sach",.5]]],
fol("bC",40)];}
