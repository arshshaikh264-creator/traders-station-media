export const acc="#FFC63D",foot="Education only. Not advice to buy or sell.";
const P0=["win","win2","sad","think","think2","shock","lap","laugh","palm","couple2"];
export const imgs=[...P0.flatMap(k=>[k+".jpg",k+"_c.png"]),"rsky.jpg","rarr.jpg","rgrn.jpg","rcrash.jpg","rmap.jpg","rnifty.jpg","oil.jpg","mumbai.jpg","chart.jpg","tick.jpg","compass.jpg","bse.jpg","f1.jpg","f2.jpg","av.png","c_nfred.png","c_nfq.png","c_nfstk.png","c_nf4.png"];
export const blur=["rcrash","rsky","sad","think","laugh","palm","lap","win","chart","tick"];
const d0={y:400,cy:900,py:160,edge:1,g:"#ff5030",dark:.12,z0:1,z1:1.07};
export const place={win:{...d0,g:"#ffb040",dark:.15},win2:{...d0,py:120,g:"#ffb040"},sad:{...d0,py:300,g:"#c02040"},think:{...d0,py:160,g:"#ff9030",dark:.05},think2:{...d0,py:200,dark:0},shock:{...d0,py:200,g:"#ff7030"},lap:{...d0,py:200,g:"#20a060"},laugh:{...d0,py:200,g:"#20a060"},palm:{...d0,py:200,g:"#c02040",dark:.05},couple2:{...d0,py:160,g:"#20a060"}};
const YR=[["2015",-4.1],["2016",3],["2017",28.7],["2018",3.2],["2019",12],["2020",14.9],["2021",24.1],["2022",4.3],["2023",20],["2024",8.8],["2025",10.5],["2026",-3.25]];
const WL=[1];YR.slice(1).forEach(r=>WL.push(WL.at(-1)*(1+r[1]/100)));
export function scenes(V,K){const{x,I,BL,T,P,eo,io,bk,mix,cl,grade,pill,bg,big,card,pic,obj,line,cross,tick,rows,ph,Y,R,G,WH,ACC}=K,DK="#1a0d08";
const dark=(a="#4a1c2a",b="#0c0609")=>{const g=x.createRadialGradient(540,700,80,540,800,1200);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,1080,1920);};
const src=(s,y=1240)=>T(s,540,y,27,"#d8c4c0",{f:"IN",w:700});
const full=(k,u,d,fx=.5,g,a=.35)=>{const i=I[k],h=1920*(1.02+.08*u/d),w=h*i.width/i.height;x.drawImage(i,540-w*fx,960-h/2,w,h);x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(0,0,1080,1920);if(g)grade(g,.5);};
const comp=(u,y=520)=>{x.fillStyle="#08080c";x.fillRect(0,0,1080,1920);const s=1+.04*u,w=1240*s;x.drawImage(I.compass,540-w/2,y-(w*.722-895)/2,w,w*.722);const g=x.createLinearGradient(0,y,0,y+160);g.addColorStop(0,"#08080c");g.addColorStop(1,"rgba(8,8,12,0)");x.fillStyle=g;x.fillRect(0,y-60,1080,220);};
// a wide picture of the reference reel, soft top and bottom edge
const plate=(k,u,d,{y=520,c="#0b080c",z=1.2,cx=.5,a=0}={})=>{x.fillStyle=c;x.fillRect(0,0,1080,1920);const i=I[k],W=1080*(z+.07*u/d),h=W*i.height/i.width,X=Math.min(0,Math.max(1080-W,540-W*cx)),Z=y-(h-1080*z*i.height/i.width)/2;x.drawImage(i,X,Z,W,h);const c0=c+"00";let g=x.createLinearGradient(0,Z-2,0,Z+170);g.addColorStop(0,c);g.addColorStop(1,c0);x.fillStyle=g;x.fillRect(0,Z-4,1080,176);g=x.createLinearGradient(0,Z+h-200,0,Z+h+2);g.addColorStop(0,c0);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,Z+h-200,1080,206);if(a){x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(0,0,1080,1920);}};
// year bars: n = how many years are up (can be a fraction), hl = the year that glows
const bars=(n,{y=1040,k=15,hl=-1,a=0}={})=>{x.strokeStyle="rgba(255,255,255,.5)";x.lineWidth=4;x.beginPath();x.moveTo(50,y);x.lineTo(1030,y);x.stroke();for(let i=a;i<YR.length;i++){const q=bk(cl(n-i));if(q<=0)continue;const W=980/(YR.length-a),X=50+(i-a+.5)*W,h=YR[i][1]*k*q,on=hl<0||hl==i;x.save();x.globalAlpha=on?1:.38;x.fillStyle=h>0?G:R;if(hl==i){x.shadowColor=h>0?G:R;x.shadowBlur=40;}x.beginPath();x.roundRect(X-W*.36,Math.min(y,y-h),W*.72,Math.abs(h),8);x.fill();x.shadowBlur=0;T("'"+YR[i][0].slice(2),X,h>0?y+44:y-18,36,WH,{f:"IN",w:700});x.restore();}};
const yearScene=(u,a,i,v)=>{dark(i==11?"#5a1420":"#12402c");big(YR[i][0],360,560,WH,P(u,0,.2),200);big(v,640,860,YR[i][1]>0?G:R,P(u,a,.2),300);bars(Math.min(i+1,i+P(u,a,.35)),{y:1170,k:13,hl:i,a:1});};
const steps=(n,q,s="GALTI ")=>pill(s+n,540,300,88,R,WH,q,-.03);
const fol=(p,n)=>[p,n,(u,d)=>{plate("rgrn",u,d,{y:440,z:1.35,cx:.5,c:"#07100c"});big("FOLLOW",420,960,ACC,P(u,.05,.2));pill("+ Follow @arshad_76__",540,1260,64,WH,"#111",P(u,.25,.25));},[["magic_reveal",.1,.3],["click",.3,.6]]];
const nov=[[0,.32],[.12,.4],[.22,.36],[.34,.58],[.42,.55],[.54,.93],[.62,.76],[.7,.79],[.82,.46],[.9,.42],[1,.2]],dens=L=>{const r=[];for(let i=0;i<L.length-1;i++)for(let j=0;j<8;j++)r.push([mix(L[i][0],L[i+1][0],j/8),mix(L[i][1],L[i+1][1],j/8)]);r.push(L.at(-1));return r;},ND=dens(nov);
const HM=[
["hM",0,(u,d,at)=>{plate("rsky",u,d,{y:440,z:1.25});const a=at("11");pic("rnifty",540,470,760,1,-.02);big(u<a?"SAAL MINUS?":"11 SAAL",830,960,u<a?WH:ACC,P(u,u<a?-.3:a,.2),270);},[["vine_boom",0,.35],["click","11",.5]]],
["hM",2,(u,d,at)=>{plate("rarr",u,d,{y:330,z:1.7,cx:.8});pill("MINUS!",540,430,200,R,WH,P(u,at("minus"),.2),-.04);},[["wrong","minus",.45],["vine_boom","minus",.35]],{shake:"minus"}],
["hM",3,(u,d,at)=>{comp(u);big("KYUN?",430,900,ACC,P(u,at("dekho"),.2));pill("LAST TAK DEKHO",540,1250,84,WH,"#111",P(u,at("last"),.2),-.03);},[["click","last",.5]]]];
const BM=[
["bM",0,(u,d,at)=>{plate("rgrn",u,d,{y:440,z:1.35,cx:.5,c:"#07100c"});big("+13%",430,980,G,P(u,at("13%"),.2));pill("NOVEMBER 2026",540,1250,76,WH,"#111",P(u,0,.2),-.03);},[["click",0,.5],["cash_register","13%",.45]]],
["bM",2,(u,d,at)=>{dark("#12402c");big("GREEN!",430,960,G,P(u,at("green"),.2));pic("f1",540,870,1000,P(u,-.1,.25),-.03);},[["magic_reveal","green",.3]]],
["bM",3,(u,d,at)=>{plate("rarr",u,d,{y:420,z:1.5,cx:.62,a:.35});big("DECEMBER",380,960,R,P(u,at("December"),.2));pic("bse",540,690,620,P(u,0,.25),-.03);const p=.55+.45*io(P(u,at("sab"),.8));line(ND,.55,90,1210,900,300,G,{dot:0});line(ND,p,90,1210,900,300,R,{p0:.54});},[["wrong","sab",.4],["deep_whoosh","sab",.3]],{shake:"sab"}],
["bM",5,(u,d,at)=>{plate("rsky",u,d,{y:420,z:1.4,a:.15});big("−3.25%",440,980,R,P(u,at("3%"),.2));obj("c_nfred",540,840,840,u,P(u,0,.25));src("Nifty 50, 2025 ke close se 24 December 2026 tak",1310);},[["vine_boom","3%",.4]],{shake:"3%"}],
["bM",7,(u,d,at)=>{plate("rcrash",u,d,{y:400,z:1.6,cx:.6});big("KAB?",440,900,WH,P(u,at("kab"),.2));},[["riser",0,.2],["click","kab",.5]]],
["bM",8,(u,d)=>{plate("rcrash",u,d,{y:560,z:1.45,cx:.5});big("2015",460,1000,ACC,P(u,0,.2),400);pill("−4%",800,600,110,R,WH,P(u,.4,.2),-.04);},[["vine_boom",0,.45],["wrong",.4,.35]],{shake:0,cut:1}],
["bM",9,(u,d,at)=>{plate("rcrash",u,d,{y:420,z:1.6,cx:.5,a:.45});pill("2015 MEIN KYA HUA",540,330,70,ACC,DK,P(u,0,.2),-.02);rows([["America","byaaj ka darr",66,"#c4182c"],["China","slowdown",66,"#c4182c"],["Black Monday","24 Aug",66,"#c4182c"]],580,230,[P(u,at("America"),.2),P(u,at("China"),.2),P(u,at("Black"),.2)]);},[["click","America",.55],["click","China",.55],["vine_boom","Black",.4]],{shake:"Black"}],
["bM",13,(u,d,at)=>{const a=at("West");plate("rmap",u,d,{y:480,z:1.5,cx:.62,c:"#090a14"});pill("AUR 2026?",540,320,96,ACC,DK,P(u,0,.2),-.03);big("WEST ASIA",560,980,WH,P(u,a,.2),240);pill("CONFLICT",540,1230,100,R,WH,P(u,at("conflict"),.2),-.03);},[["click",0,.5],["vine_boom","West",.35]]],
["bM",15,(u,d,at)=>{full("oil",u,d,.52,"#ff8020",.12);big("MEHENGA TEL",420,980,ACC,P(u,at("mehenga"),.2));},[["cash_register","mehenga",.4]]],
["bM",16,(u,d,at)=>{dark();big("BOND YIELDS",430,960,WH,P(u,at("bond"),.2));const D=[...Array(50)].map((_,i)=>[i/49,.1+.75*(i/49)**1.4+.05*Math.sin(i*.9)]);line(D,.05+.95*eo(P(u,.05,1)),90,1130,900,560,ACC);src("Example",1200);},[["riser",0,.22]]],
["bM",17,(u,d,at)=>{comp(u);big("SUNO!",430,940,ACC,P(u,at("suno"),.2));},[["magic_reveal","suno",.35]]],
["bM",18,(u,d,at)=>{dark("#12402c");const a=at("10");big("10 SAAL GREEN",370,960,G,P(u,a,.2));bars(1+10*io(P(u,.1,1.5))+P(u,at("har")+.7,.3),{y:1110,k:19});src("Nifty 50, har saal ka return, dividend ke bina",1230);},[["click",.2,.4],["click",.5,.4],["click",.8,.4],["cash_register","har",.4]]],
["bM",20,(u,d,at)=>{comp(u);big("GUARANTEE",430,980,WH,P(u,at("guarantee"),.2));cross(540,380,960,P(u,at("nahi"),.25),R,34);},[["wrong","nahi",.45]]],
["bM",22,(u,d,at)=>{comp(u+1.5);big("UNCERTAINTY",430,1000,ACC,P(u,at("uncertainty"),.2));pill("SIRF EK CHEEZ PAKKI",540,1330-80,66,WH,"#111",P(u,at("sirf"),.2),-.02);},[["click","sirf",.45],["vine_boom","uncertainty",.4]],{shake:"uncertainty"}],
["bM",24,(u,d,at)=>{dark("#2a2440");big("BHEJO!",430,960,ACC,P(u,at("bhejo"),.2));pic("f1",540,870,1000,P(u,0,.25),-.03);},[["swish_zoom","bhejo",.35]]],
["bM",25,(u,d,at)=>{dark();const a=at("aajkal");pic("f1",540,540,900,P(u,0,.25),-.03);pill("NOVEMBER",330,320,70,G,"#0c0f12",P(u,.1,.2),-.05);pic("f2",540,1010,900,P(u,a,.25),.03);pill("AAJKAL",760,800,70,R,WH,P(u,a+.1,.2),.04);},[["cash_register",.1,.35],["wrong","aajkal",.45]]],
fol("bM",28)];
const HA=[
["hA",0,(u,d)=>{dark("#12402c");big("10 SAAL",410,940,G,1,260);bars(1+10*eo(P(u,-.35,1.7)),{y:1120,k:19,a:1});},[["vine_boom",0,.3],["cash_register",.3,.4]]],
["hA",1,(u,d,at)=>{plate("rarr",u,d,{y:330,z:1.7,cx:.8});pill("LAAL!",540,440,220,R,WH,P(u,at("laal"),.2),-.04);},[["wrong","laal",.45],["vine_boom","laal",.35]],{shake:"laal"}],
["hA",2,(u,d,at)=>{dark();big("KYA HUA?",410,940,WH,P(u,at("aakhir"),.2));obj("c_nfq",540,850,960,u,P(u,0,.25));},[["click","aakhir",.5]]]];
if(V=="M")return[...HM,...BM];if(V=="A")return[...HA,...BM];
if(V=="B")return[
["hB",0,(u,d,at)=>{plate("rcrash",u,d,{y:480,z:1.5,cx:.5});big("2015",440,1000,ACC,1,400);pill("SAB DARE HUE THE",540,1250,80,WH,"#111",P(u,at("sab"),.2),-.03);},[["vine_boom",0,.4],["click","sab",.45]]],
["hB",2,(u,d,at)=>{ph("lap",u,d,"₹1 LAKH",ACC,{at:at("₹1"),y:380});},[["cash_register","₹1",.45]]],
["hB",3,(u,d,at)=>{ph("think",u,d,"AAJ?",WH,{at:0,y:390});pill("KITNE HAIN?",540,1240,90,ACC,DK,P(u,at("kitne"),.2),-.03);},[["riser",0,.25],["click","kitne",.5]]],
["bB",0,(u,d,at)=>{dark("#12402c");big("₹3 LAKH+",400,980,G,P(u,0,.2));obj("c_nfstk",540,825,780,u,P(u,0,.25));src("₹1 lakh se lagbhag ₹3.18 lakh. 2015 ke ant se 24 December 2026,",1290);src("Nifty 50 ke hisaab se, dividend aur kharche ke bina",1328);},[["cash_register",0,.5],["magic_reveal",.1,.3]],{shake:0}],
["bB",1,(u,d,at)=>{dark();big("SEEDHA NAHI",400,980,WH,P(u,at("seedha"),.2));const D=dens([[0,.05],[.1,.2],[.16,.14],[.3,.42],[.38,.2],[.5,.6],[.6,.5],[.72,.78],[.8,.66],[.92,.95],[1,.86]]);line(D,.05+.95*io(P(u,.05,1.1)),90,1130,900,560,ACC);src("Example",1200);},[["swish_zoom","seedha",.35]]],
["bB",2,(u,d,at)=>{const a=at("2016");if(u<a){full("mumbai",u,d,.55,"#ff7030",.3);big("SAAL DAR SAAL",420,980,ACC,P(u,0,.2));}else yearScene(u-a,at("3%")-a,1,"+3%");},[["click",0,.5],["click","2016",.5],["click","3%",.45]]],
["bB",4,(u,d,at)=>{plate("rgrn",u,d,{y:440,z:1.35,cx:.5,c:"#07100c"});big("BORING?",430,960,WH,P(u,at("kuchh"),.2));},[["click","kuchh",.5]]],
["bB",5,(u,d,at)=>yearScene(u,at("28%"),2,"+28%"),[["vine_boom","28%",.35],["cash_register","28%",.45]],{shake:"28%"}],
["bB",6,(u,d,at)=>yearScene(u,at("sirf"),3,"+3%"),[["wrong","sirf",.35]]],
["bB",7,(u,d,at)=>{plate("rsky",u,d,{y:420,z:1.5,a:.1});big("2020",420,700,WH,P(u,0,.2),260);const g=at("market");big("COVID",760,960,ACC,P(u,at("Covid"),.2),320);pill("MARKET GIRA",540,960,100,R,WH,P(u,g,.2),-.04);},[["click",0,.5],["vine_boom","Covid",.35],["wrong","market",.45]],{shake:"market"}],
["bB",9,(u,d,at)=>yearScene(u,at("15%"),5,"+15%"),[["riser",0,.25],["cash_register","15%",.45]]],
["bB",11,(u,d,at)=>yearScene(u,at("24%"),6,"+24%"),[["cash_register","24%",.45]]],
["bB",12,(u,d,at)=>{const h=at("3%");dark("#5a1420");big("2026",360,560,WH,P(u,at("2026"),.2),200);big("−3.25%",640,900,R,P(u,h,.2),300);bars(7+4*P(u,.2,.7)+P(u,h,.3),{y:1130,k:13,hl:u>h?11:-1,a:1});src("24 December 2026 tak",1240);},[["click","2026",.5],["wrong","3%",.45],["vine_boom","3%",.35]],{shake:"3%"}],
["bB",14,(u,d,at)=>{comp(u);big("SEEKH?",430,940,ACC,P(u,at("seekh"),.2));},[["click","seekh",.5]]],
["bB",15,(u,d,at)=>{dark();big("SEEDHI LINE?",400,980,WH,P(u,at("seedhi"),.2));line([[0,.05],[.5,.5],[1,.95]].flatMap((p,i,A)=>i<2?[...Array(10)].map((_,j)=>[mix(p[0],A[i+1][0],j/10),mix(p[1],A[i+1][1],j/10)]):[p]),.1+.9*eo(P(u,.1,.9)),90,1130,900,560,G);const q=P(u,at("nahi"),.2);if(q>0)tick(540,850,190*bk(q),0);},[["riser",.1,.2],["wrong","nahi",.45]],{shake:"nahi"}],
["bB",16,(u,d,at)=>{bg("tick","#ff5030",.4);pill("10 SAAL MEIN",540,330,76,ACC,DK,P(u,0,.2),-.02);rows([["Kuchh saal","sust",80,"#8a5a00"],["Kuchh saal","tez",80,"#0a8a44"],["Kuchh saal","laal",80,"#c4182c"]],580,230,[P(u,0,.2),P(u,at("tez")-.4,.2),P(u,at("laal")-.4,.2)]);},[["click",0,.55],["click","tez",.5],["wrong","laal",.35]]],
["bB",19,(u,d,at)=>{comp(u);big("GUARANTEE",430,980,WH,P(u,at("guarantee"),.2));cross(540,380,960,P(u,at("nahi"),.25),R,34);pill("PICHHLA RETURN",540,1250,72,ACC,DK,P(u,at("pichhla"),.2),-.02);},[["click","pichhla",.45],["wrong","nahi",.45]]],
["bB",21,(u,d,at)=>{dark("#5a1420");big("1-2 SAAL?",430,980,ACC,P(u,at("ek"),.2));pic("f2",540,850,1000,P(u,0,.25),.03);pill("JHATKA BHAARI",540,1250,92,R,WH,P(u,at("jhatke"),.2),-.03);},[["click","ek",.5],["wrong","jhatke",.4]]],
["bB",23,(u,d,at)=>{dark();pill("SAVE KARO",540,360,96,ACC,DK,P(u,at("save"),.2),-.03);bars(12,{y:1080,k:19,a:0});src("Nifty 50, har saal ka return, dividend ke bina",1210);},[["camera_shutter","save",.5]]],
fol("bB",24)];
const months=(q,y=780)=>{for(let i=0;i<6;i++){const k=bk(cl(q*4-i*.5));if(k<=0)continue;const X=540+(i%3-1)*290,Z=y+((i/3|0)-.5)*290;x.save();x.translate(X,Z);x.scale(k,k);x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=30;x.fillStyle="#fff";x.beginPath();x.roundRect(-120,-120,240,240,34);x.fill();x.shadowBlur=0;x.fillStyle=G;x.beginPath();x.roundRect(-120,-120,240,70,[34,34,0,0]);x.fill();T("MAHINA",0,-70,38,"#0c0f12",{f:"IN",w:900});T(i+1,0,84,140,"#111",{f:"IN",w:900});x.restore();}};
return[
["hC",0,(u,d)=>{ph("sad",u,d,"",WH);pill("LAAL?",540,420,220,R,WH,P(u,-.2,.2),-.04);},[["vine_boom",0,.35]]],
["hC",1,(u,d)=>{ph("shock",u,d,"RUKO!",ACC,{at:0,y:390});},[["wrong",0,.4],["vine_boom",0,.4]],{shake:0}],
["hC",2,(u,d,at)=>{dark();obj("c_nf4",540,810,960,u,P(u,0,.25));pill("4 GALTIYAAN",540,340,92,ACC,DK,P(u,at("4"),.2),-.03);pill("MAT KARNA",540,1230,92,R,WH,P(u,at("mat"),.2),-.03);},[["magic_reveal","4",.3],["wrong","mat",.35]]],
["bC",0,(u,d,at)=>{ph("laugh",u,d,"",WH,{dark:.2,g:"#ff3030"});steps(1,P(u,.02,.2));pill("20 BAAR CHECK",540,490,88,WH,"#111",P(u,at("20"),.2),.015);},[["click",.05,.55],["click","20",.5],["click","baar",.4]]],
["bC",2,(u,d,at)=>{ph("palm",u,d,"",WH);pill("DARR ×20",540,460,160,R,WH,P(u,at("darr"),.2),-.04);},[["riser",0,.25],["vine_boom","darr",.4]],{shake:"darr"}],
["bC",3,(u,d,at)=>{ph("think2",u,d,"",WH,{dark:0});steps(2,P(u,.02,.2));pill("DARR SE SIP BAND",540,490,82,WH,"#111",P(u,at("SIP"),.2),.015);},[["click",.05,.55],["click","SIP",.5]]],
["bC",5,(u,d,at)=>{bg("think","#ff6030",.4);pill("KHUD SE POOCHHO",540,330,76,ACC,DK,P(u,0,.2),-.02);const a=at("mera"),b=at("ya");card(540,650,940,280,P(u,a,.22),{},()=>T("Goal badla hai?",0,36,108,"#0a8a44",{f:"IN",w:900,ls:-.04}));card(540,1000,940,280,P(u,b,.22),{},()=>T("Ya bas mood?",0,36,112,"#c4182c",{f:"IN",w:900,ls:-.04}));},[["click",0,.45],["right","mera",.4],["wrong","ya",.35]]],
["bC",8,(u,d,at)=>{ph("palm",u,d,"",WH,{dark:.15});steps(3,P(u,.02,.2));pill("LOAN LEKAR PAISA",540,490,82,WH,"#111",P(u,at("loan"),.2),.015);},[["click",.05,.55],["cash_register","loan",.45]]],
["bC",11,(u,d,at)=>{dark();const D=[...Array(60)].map((_,i)=>[i/59,.5+.38*Math.sin(i*.33)]);line(D,.05+.95*io(P(u,0,1.3)),90,820,900,420,ACC);pill("GIRE YA CHADHE",540,330,76,WH,"#111",P(u,.1,.2),-.02);card(540,1050,860,280,P(u,at("EMI"),.22),{fill:R,rot:-.02},()=>T("EMI PAKKI",0,48,140,WH,{f:"IN",w:900,ls:-.04}));},[["swish_zoom",0,.3],["vine_boom","EMI",.4]],{shake:"EMI"}],
["bC",13,(u,d,at)=>{ph("shock",u,d,"",WH,{dark:.15,g:"#ff2020"});steps(4,P(u,.02,.2));pill("SABSE KHATARNAAK",540,490,78,WH,"#111",P(u,at("sabse"),.2),.015);},[["click",.05,.55],["wrong","sabse",.45]],{shake:"sabse"}],
["bC",15,(u,d,at)=>{bg("tick","#3090ff",.5);pill("NAYA MESSAGE",540,340,70,"#2AABEE",WH,P(u,0,.2),-.02);card(540,740,920,520,P(u,at("message"),.22),{rot:-.02},()=>{T("Recovery Expert",-400,-160,56,"#2A8FD0",{f:"IN",w:900,al:"left",ls:-.02});T("100% recovery",-400,-20,108,"#111",{f:"IN",w:900,al:"left",ls:-.04});T("guaranteed!",-400,110,108,"#111",{f:"IN",w:900,al:"left",ls:-.04});T("Example",400,215,36,"#7a858f",{f:"IN",w:700,al:"right"});});pill("DHOKHA!",540,1130,120,R,WH,P(u,at("guaranteed"),.2),-.06);},[["click","message",.6],["wrong","guaranteed",.45]],{shake:"guaranteed"}],
["bC",17,(u,d,at)=>{bg("sad","#ff2030",.5);const a=at("aapka"),b=at("aapka",1);pill("GUARANTEE WALA KYA BECHTA HAI",540,330,48,WH,"#111",P(u,.1,.2),-.02);card(540,640,900,270,P(u,a,.22),{},()=>T("Aapka paisa?",0,36,108,"#69727d",{f:"IN",w:900,ls:-.04}));cross(540,640,820,P(u,a+.7,.25));card(540,980,900,300,P(u,b,.22),{fill:R},()=>T("Aapka DARR",0,46,128,WH,{f:"IN",w:900,ls:-.04}));},[["click","aapka",.45],["vine_boom",["aapka",1],.45]]],
["bC",20,(u,d,at)=>{ph("think",u,d,"KYA KAREIN?",ACC,{at:at("karna"),y:360});},[["click","karna",.5]]],
["bC",21,(u,d,at)=>{dark("#12402c");pill("1. EMERGENCY FUND",540,340,78,ACC,DK,P(u,at("emergency"),.2),-.02);months(P(u,at("6")-.1,.9),790);},[["click","6",.45],["right","emergency",.45]]],
["bC",22,(u,d,at)=>{dark("#12402c");pill("2. PAISA KAB CHAHIYE?",540,330,70,ACC,DK,P(u,at("kaun"),.2),-.02);rows([["Fees, rent","jaldi",60,"#c4182c"],["Ghar, shaadi","kuchh saal",60,"#8a5a00"],["Retirement","bahut baad",60,"#0a8a44"]],580,230,[P(u,.4,.2),P(u,.75,.2),P(u,1.1,.2)]);},[["click",.4,.5],["click",.75,.5],["click",1.1,.5]]],
["bC",23,(u,d,at)=>{ph("lap",u,d,"SHAANT RAHO",ACC,{at:at("faisla"),y:360});pill("GUSSE YA DARR MEIN NAHI",540,1240,60,WH,"#111",P(u,at("gusse"),.2),-.02);},[["magic_reveal","faisla",.3],["click","gusse",.45]]],
["bC",24,(u,d,at)=>{ph("laugh",u,d,"BHEJO!",ACC,{at:at("bhejo"),y:380});pill("Jo har ghante app kholta hai",540,1250,54,WH,"#111",P(u,at("har"),.2));},[["swish_zoom","bhejo",.35],["click","har",.45]]],
fol("bC",26)];
}
