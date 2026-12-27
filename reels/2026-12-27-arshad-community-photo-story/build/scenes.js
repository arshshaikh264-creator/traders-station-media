const O=await(await fetch("clips.json")).json();
export const acc="#FFB81F",foot="Education only. No tips, no guarantee of profit.";
const P0=["crowd","trio","duo","couple","sad","write","bulb","win","callf","texts","dark","loss","studs","phone2","stress"];
export const imgs=[...P0.flatMap(k=>[k+".jpg",k+"_c.png"]),"girls.jpg","av.png","c_crew.png","c_joinb.png","c_journal.png","c_notips.png"];
export const blur=["crowd","trio","write","dark","loss","studs","couple"];
const D={y:400,cy:900,z0:1,z1:1.07,dark:.15};
export const place=Object.fromEntries(P0.map(k=>[k,{...D}]));
const S=(k,o)=>Object.assign(place[k],o);
S("crowd",{g:"#ff9a30"});S("trio",{g:"#ff9a30"});S("duo",{g:"#20a080"});S("couple",{py:140,edge:1,g:"#20a080"});S("sad",{g:"#c02030",dark:.2});S("write",{py:270,edge:1,g:"#3080ff"});S("bulb",{g:"#ff9020",dark:.05});S("win",{g:"#ff9020"});S("callf",{g:"#20a080"});S("texts",{py:330,edge:1,g:"#20a080"});S("dark",{py:260,edge:1,g:"#c03020",dark:.05});S("loss",{py:280,edge:0,g:"#c02030"});S("studs",{py:330,edge:1,g:"#ff9a30"});S("phone2",{py:470,edge:1,g:"#3080ff"});S("stress",{py:230,edge:1,g:"#c02030"});
export function scenes(V,K){const{x,I,T,P,eo,io,bk,mix,cl,grade,pill,bg,big,card,pic,obj,line,cross,tick,rows,ph,fr,Y,R,G,WH,ACC,fit}=K;
const INK="#1a1206";
// stock video as the full-screen picture, big word on top
const vid=(k,u,d,w,col,{at=.05,y=400,dark=.18,g="#ff9a30",s=0,z=400,top=.35,ga=.3,sp=1}={})=>{const[o,n]=O[k],f=fr(o+Math.min(n-1,s+Math.floor(u*30*sp+.001))),q=1+.05*u/d+.1*(1-eo(P(u,0,.3)));x.fillStyle="#0b0b0d";x.fillRect(0,0,1080,1920);if(f)x.drawImage(f,540-540*q,900-900*q,1080*q,1920*q);x.fillStyle=`rgba(0,0,0,${dark})`;x.fillRect(0,0,1080,1920);grade(g,ga);const t=x.createLinearGradient(0,0,0,760);t.addColorStop(0,`rgba(0,0,0,${top+.25})`);t.addColorStop(.6,`rgba(0,0,0,${top})`);t.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=t;x.fillRect(0,0,1080,760);if(w)big(w,y,1000,col,P(u,at,.2),z);};
const dark=(a="#4a3008",b="#0c0803")=>{const g=x.createRadialGradient(540,760,80,540,820,1200);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,1080,1920);};
const bub=(s,X,Yy,q,{me=0,z=60,fill}={})=>{if(q<=0)return;x.save();x.font=`700 ${z}px IN`;x.letterSpacing=-.02*z+"px";const L=s.split("|"),w=Math.max(...L.map(t=>x.measureText(t).width))+90,h=L.length*z*1.2+56,k=bk(q);x.translate(X,Yy);x.scale(k,k);x.translate(me?-w:0,0);x.shadowColor="rgba(0,0,0,.55)";x.shadowBlur=40;x.shadowOffsetY=12;x.fillStyle=fill||(me?"#D9FDD3":"#fff");x.beginPath();x.roundRect(0,-h/2,w,h,me?[36,6,36,36]:[6,36,36,36]);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;x.fillStyle="#111";x.textAlign="left";L.forEach((t,i)=>x.fillText(t,45,-h/2+28+z*.92+i*z*1.2));x.letterSpacing="0px";x.restore();};
const ico=(t,X,Yy,q)=>card(X,Yy,270,270,q,{fill:"#17171d",r:60},()=>{x.strokeStyle="#ff8a2e";x.lineWidth=5;x.stroke();x.scale(1.25,1.25);if(t=="heart"){x.fillStyle="#ff3040";x.beginPath();x.moveTo(0,62);x.bezierCurveTo(-120,-16,-66,-92,0,-36);x.bezierCurveTo(66,-92,120,-16,0,62);x.fill();}if(t=="chat"){x.fillStyle="#ff8a2e";x.beginPath();x.roundRect(-68,-54,136,92,26);x.fill();x.beginPath();x.moveTo(-34,30);x.lineTo(-34,70);x.lineTo(8,34);x.fill();x.fillStyle="#fff";for(const i of[-1,0,1]){x.beginPath();x.arc(i*32,-8,9,0,7);x.fill();}}if(t=="star"){x.fillStyle="#ffc93c";x.beginPath();for(let i=0;i<10;i++){const r=i%2?30:70,a=-Math.PI/2+i*Math.PI/5;x.lineTo(Math.cos(a)*r,Math.sin(a)*r+4);}x.fill();}});
const comment=(u,a,q,y=1130)=>card(540,y,920,170,q,{r:85},()=>{const s="JOIN".slice(0,Math.max(0,Math.floor((u-a)/.09)+1));T(u<a?"Comment likho...":s,-390,u<a?18:28,u<a?54:92,u<a?"#8a8f96":"#111",{f:"IN",w:u<a?700:900,al:"left",ls:-.02});x.fillStyle=u>a+.4?"#ff8a2e":"#c9cdd2";x.beginPath();x.arc(370,0,62,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.moveTo(340,-26);x.lineTo(404,0);x.lineTo(340,26);x.lineTo(352,0);x.fill();});
const follow=(u,q,y=525)=>pill("+ Follow @arshad_76__",540,y,64,WH,"#111",q);
const stru=(s,y,q,p,z=100)=>{card(540,y,860,190,q,{r:40},()=>T(s,0,z*.34,z,"#111",{f:"IN",w:900,ls:-.03}));cross(540,y,800,p,R,14);};
const eq=(n)=>[...Array(n)].map((_,i)=>[i/(n-1),.12+.75*(i/(n-1))**1.15+.045*Math.sin(i*1.9)]);
const fall=[...Array(46)].map((_,i)=>[i/45,i<16?.72+.05*Math.sin(i*1.4)+i*.008:Math.max(.06,.86-.72*Math.min(1,(i-15)/26)+.03*Math.sin(i*1.8))]);
const HM=[
["hM",0,(u,d,at)=>{ph("crowd",u,d,"HUM SABHI",WH,{at:-.3,y:410});},[["vine_boom",0,.3]]],
["hM",1,(u,d,at)=>{vid("lap",u,d,"CHHOTE TRADERS",ACC,{at:.02,y:380,g:"#2060ff",top:.5});},[["click",.05,.5]]],
["hM",2,(u,d,at)=>{ph("trio",u,d,"COMMUNITY",ACC,{at:at("community"),y:470});pill("EK AISI",540,290,70,WH,"#111",P(u,at("ek"),.2),-.03);},[["magic_reveal","community",.35]],{shake:"community"}],
["hM",3,(u,d,at)=>{vid("street",u,d,"HAZAARON",WH,{at:at("hazaaron"),y:400,top:.45,g:"#ff7a20"});pill("TRADERS",540,560,92,ACC,INK,P(u,at("traders"),.2),-.03);},[["vine_boom","hazaaron",.35]]],
["hM",4,(u,d,at)=>{vid("hands",u,d,"SUPPORT",ACC,{at:at("support"),y:420,top:.35});},[["magic_reveal","support",.4],["swish_zoom","ek",.3]],{shake:"support"}]];
const BM=[
["bM",0,(u,d,at)=>{ph("studs",u,d,"EK GROUP",ACC,{at:at("group"),y:400});},[["click","group",.5]]],
["bM",1,(u,d,at)=>{ph("duo",u,d,"SHARE KARO",WH,{at:at("share"),y:380});bub("Aaj ka trade:|entry, galti, seekh",80,1180,P(u,at("trading"),.22),{z:62});},[["click","trading",.55],["cash_register","share",.2]]],
["bM",2,(u,d,at)=>{vid("fr2",u,d,"",WH,{dark:.12,g:"#ff9a30",top:.25});ico("heart",240,1130,P(u,at("like"),.22));ico("chat",540,1160,P(u,at("comment"),.22));ico("star",840,1130,P(u,at("karein"),.22));},[["click","like",.6],["click","comment",.6],["right","karein",.3]]],
["bM",4,(u,d,at)=>{ph("couple",u,d,"FEEDBACK",G,{at:at("feedback"),y:380});bub("Bhai, entry jaldi thi",70,1050,P(u,at("doosre"),.22),{z:62});bub("Sahi pakda!",1010,1210,P(u,at("sachcha"),.22),{me:1,z:62});},[["click","doosre",.55],["click","sachcha",.55],["magic_reveal","feedback",.3]]],
["bM",6,(u,d,at)=>{ph("stress",u,d,"",WH,{dark:.35});[["JALAN","jalan",0],["COMPETITION","competition",1],["EGO","ego",2]].forEach(([s,w,i])=>stru(s,560+i*245,P(u,Math.max(0,at(w)-.2),.2),P(u,at(w)+.1,.2)));pill("YAHAN NAHI",540,330,96,R,WH,P(u,.05,.2),-.03);},[["wrong","jalan",.4],["wrong","competition",.4],["wrong","ego",.45]],{shake:"ego"}],
["bM",9,(u,d,at)=>{vid("five",u,d,"AAGE BADHAO",ACC,{at:at("aage"),y:390,g:"#ff9a30",s:20,top:.5});},[["right",.6,.4],["magic_reveal","aage",.3]]],
["bM",11,(u,d,at)=>{vid("alone",u,d,"AKELE",R,{at:at("akele"),y:430,g:"#2050a0",top:.15});pill("MUSHKIL HAI",540,1220,96,WH,"#111",P(u,at("mushkil"),.2),-.03);},[["vine_boom","akele",.35],["wrong","mushkil",.35]]],
["bM",12,(u,d,at)=>{vid("sun",u,d,"HAZAARON",WH,{at:at("hazaaron"),y:400,g:"#ff8a20",dark:0,top:.2,s:15});const q=P(u,at("ek"),.2);pill("EK SAATH",540,570,110,ACC,INK,q,-.03);},[["riser",0,.25],["vine_boom","ek",.35]],{shake:"ek"}],
["bM",14,(u,d,at)=>{ph("write",u,d,"SEEKHO",WH,{at:at("seekhne"),y:400});line(eq(40),eo(P(u,at("mauke"),.9)),90,1330,900,420,G,{lw:16});pill("MAUKE",250,820,76,G,INK,P(u,at("badh"),.2),-.04);},[["click","seekhne",.5],["cash_register","badh",.4]]],
["bM",15,(u,d,at)=>{ph("bulb",u,d,"ACHHI BAAT?",ACC,{at:at("sabse"),y:390});},[["magic_reveal","sabse",.4]]],
["bM",16,(u,d,at)=>{vid("fr3",u,d,"",WH,{g:"#ff9a30",dark:.2,top:.4});card(540,1130,900,230,P(u,at("himmat"),.2),{rot:-.02},()=>T("Sirf himmat",0,42,128,"#111",{f:"IN",w:900,ls:-.04}));cross(540,1130,820,P(u,at("nahi"),.2),R,16);},[["click","himmat",.5],["wrong","nahi",.4]]],
["bM",17,(u,d,at)=>{vid("lamp",u,d,"GALTI PAKDO",ACC,{at:at("galtiyan"),y:400,g:"#30a060",dark:0,top:.2,ga:.15});obj("c_journal",270,1130,470,u,P(u,at("apni"),.25));},[["click","apni",.5],["vine_boom","galtiyan",.35]]],
["bM",19,(u,d,at)=>{vid("red",u,d,"RISK",R,{at:at("risk"),y:470,g:"#a02020",dark:.05,top:0,ga:.4});pill("SAMBHALNA SEEKHO",540,1200,84,WH,"#111",P(u,at("sambhalna"),.2),-.02);},[["wrong","risk",.35],["click","sambhalna",.5]]],
["bM",20,(u,d,at)=>{dark("#5a1512","#0d0404");big("TIP NAHI",420,980,WH,P(u,at("tip"),.2));obj("c_notips",540,880,880,u,P(u,0,.25));},[["wrong","tip",.45]],{shake:"tip"}],
["bM",21,(u,d,at)=>{ph("win",u,d,"",WH,{dark:.25});card(540,420,940,240,P(u,at("profit"),.2),{rot:-.02},()=>T("Profit guarantee",0,38,108,"#111",{f:"IN",w:900,ls:-.04}));cross(540,420,860,P(u,at("nahi"),.2),R,16);},[["click","profit",.5],["wrong","nahi",.45]]],
["bM",22,(u,d,at)=>{ph("crowd",u,d,"HISSA BANO",ACC,{at:at("hissa"),y:400});},[["magic_reveal","hissa",.35]]],
["bM",24,(u,d,at)=>{ph("callf",u,d,"FOLLOW",ACC,{at:at("follow"),y:380});follow(u,P(u,at("follow")+.2,.2));},[["click","follow",.6]]],
["bM",25,(u,d,at)=>{bg("crowd","#ff9a30",.4);obj("c_joinb",540,560,720,u,P(u,0,.25));comment(u,at("JOIN"),P(u,.02,.2),1160);},[["keyboard_typing","JOIN",.4],["right","likho",.4]]],
["bM",26,(u,d,at)=>{ph("texts",u,d,"LINK",ACC,{at:at("link"),y:400});bub("Ye raha joining link",90,1200,P(u,at("bhej"),.2),{z:66});},[["click","link",.45],["right","bhej",.45]]],
["bM",27,(u,d,at)=>{vid("solo",u,d,"AKELE",WH,{at:at("akele"),y:420,g:"#2050a0",dark:0,top:.1});cross(540,300,900,P(u,at("nahi"),.2));},[["click","akele",.4],["wrong","nahi",.4]]],
["bM",28,(u,d,at)=>{ph("trio",u,d,"SAATH!",ACC,{at:.05,y:420});follow(u,P(u,.45,.2),1230);},[["magic_reveal",.05,.45],["click",.5,.5]],{shake:.05}]];
const HA=[
["hA",0,(u,d,at)=>{vid("worry",u,d,"LOSS",R,{at:-.3,y:430,g:"#a02020",top:.4,dark:.05});},[["vine_boom",0,.35],["wrong","loss",.35]]],
["hA",1,(u,d,at)=>{ph("dark",u,d,"CHUP...",WH,{at:at("kisi"),y:400});},[["swish_zoom",0,.3]]],
["hA",2,(u,d,at)=>{ph("loss",u,d,"WAHI GALTI",R,{at:at("wahi"),y:400});},[["vine_boom","wahi",.4]],{shake:"wahi"}],
["hA",3,(u,d,at)=>{ph("stress",u,d,"",WH,{dark:.4});["REPEAT","REPEAT","REPEAT"].forEach((s,i)=>big(s,430+i*270,980,i==2?R:WH,P(u,at("repeat")-.35+i*.35,.18),300));},[["click",.2,.5],["click","repeat",.55],["vine_boom","hoti",.35]]]];
if(V=="M")return[...HM,...BM];if(V=="A")return[...HA,...BM];
const chart=(p,stop,y=1130)=>{x.strokeStyle="rgba(255,255,255,.18)";x.lineWidth=3;x.beginPath();x.moveTo(80,y);x.lineTo(1000,y);x.stroke();if(stop){x.save();x.setLineDash([22,16]);x.strokeStyle=G;x.lineWidth=8;x.beginPath();x.moveTo(90,y-.58*560);x.lineTo(90+900*eo(P(stop,0,.4)),y-.58*560);x.stroke();x.restore();pill("STOP LOSS",830,y-.58*560+75,50,G,INK,P(stop,.2,.2));}const c=stop?Math.min(p,.56):p;line(fall,c,90,y,900,560,stop?ACC:R,{lw:16});T("Example",540,y+60,30,"#c9b89a",{f:"IN",w:700});};
if(V=="B")return[
["hB",0,(u,d,at)=>{vid("lap",u,d,"2 TRADER",ACC,{at:-.3,y:410,g:"#2060ff",top:.5});},[["vine_boom",0,.35]]],
["hB",1,(u,d,at)=>{vid("alone",u,d,"AKELA",R,{at:at("akela"),y:430,g:"#2050a0",top:.15});},[["wrong","akela",.3]]],
["hB",2,(u,d,at)=>{ph("studs",u,d,"GROUP",G,{at:at("group"),y:400});},[["right","group",.4]]],
["hB",3,(u,d,at)=>{bg("write","#ff9020",.5);card(540,760,760,820,P(u,0,.22),{rot:-.03,r:60},()=>{x.save();x.beginPath();x.roundRect(-380,-410,760,820,60);x.clip();x.fillStyle=ACC;x.fillRect(-380,-410,760,210);x.restore();T("BAAD",0,-266,110,INK,{f:"IN",w:900,ls:-.03});T(String(Math.max(1,Math.min(6,Math.ceil(P(u,.05,.6)*6)))),0,190,440,"#111",{f:"IN",w:900});T("MAHINE",0,330,96,"#6b7178",{f:"IN",w:900});});},[["click",.05,.5],["click",.3,.5],["click",.55,.5]]],
["hB",4,(u,d,at)=>{const h=(k,Yy,col)=>{x.save();x.beginPath();x.rect(0,Yy,1080,960);x.clip();if(k=="solo"){const f=fr(O.solo[0]+Math.min(149,Math.floor(u*30)));if(f)x.drawImage(f,-160,-560,1400,2489);}else x.drawImage(I[k],-60,Yy-520,1200,2133);grade(col,.4);x.restore();};h("solo",0,"#2050a0");h("trio",960,"#ff9a30");x.fillStyle=ACC;x.fillRect(0,950,1080*eo(P(u,0,.3)),16);pill("AKELA",250,360,76,WH,"#111",P(u,0,.2),-.04);pill("GROUP WALA",770,1250,76,WH,"#111",P(u,.1,.2),.03);pill("FARAK?",540,958,150,ACC,INK,P(u,at("farak"),.2),-.02);},[["swish_zoom",0,.35],["vine_boom","farak",.4]],{shake:"farak"}],
["bB",0,(u,d,at)=>{vid("worry2",u,d,"1 HI GALTI",R,{at:at("ek"),y:420,g:"#a02020",top:.4,dark:.05});},[["vine_boom","ek",.35]]],
["bB",2,(u,d,at)=>{dark("#5a1512","#0d0404");big("NO STOP LOSS",400,980,WH,P(u,at("stop"),.2));chart(eo(P(u,.1,.95)));},[["wrong","nahi",.45]],{shake:"nahi"}],
["bB",3,(u,d,at)=>{vid("solo",u,d,"AKELE WALA",WH,{at:.05,y:420,g:"#2050a0",dark:0,top:.1});},[["swish_zoom",0,.3]]],
["bB",4,(u,d,at)=>{ph("stress",u,d,"MARKET?",R,{at:at("market"),y:400});bub("Market hi kharaab hai!",90,1190,P(u,at("dosh"),.2),{z:66});},[["click","market",.5],["wrong","dosh",.35]]],
["bB",5,(u,d,at)=>{ph("phone2",u,d,"NAYI TIP",ACC,{at:at("tip"),y:400});},[["click","tip",.55]]],
["bB",6,(u,d,at)=>{ph("loss",u,d,"DOBARA!",R,{at:at("dobara"),y:400});},[["vine_boom","dobara",.45]],{shake:"dobara"}],
["bB",7,(u,d,at)=>{ph("duo",u,d,"SHARE KIYA",G,{at:at("share"),y:380});bub("Mera trade dekho",80,1200,P(u,at("apna"),.2),{z:66});},[["click","apna",.55],["right","share",.35]]],
["bB",9,(u,d,at)=>{vid("fr2",u,d,"",WH,{dark:.15,top:.45});bub("Bhai, tumhara|stop loss kahan tha?",90,480,P(u,at("bhai"),.22),{z:80});},[["click","bhai",.6],["magic_reveal","kahan",.25]]],
["bB",11,(u,d,at)=>{ph("bulb",u,d,"1 SAWAAL",ACC,{at:at("ek"),y:400});},[["magic_reveal","ek",.4]]],
["bB",12,(u,d,at)=>{dark("#124a2a","#030d07");big("PEHLE STOP LOSS",400,980,WH,P(u,at("pehle"),.2));chart(eo(P(u,.1,1)),Math.max(.001,u-at("pehle")));},[["click","pehle",.5],["right","laga",.45]]],
["bB",14,(u,d,at)=>{ph("write",u,d,"",WH,{dark:.2});card(540,430,860,240,P(u,at("dimaag"),.2),{rot:-.02},()=>T("Dimaag ka farak",0,38,104,"#111",{f:"IN",w:900,ls:-.04}));cross(540,430,780,P(u,at("nahi"),.2),R,16);},[["click","dimaag",.5],["wrong","nahi",.4]]],
["bB",15,(u,d,at)=>{vid("five",u,d,"FEEDBACK!",ACC,{at:at("feedback"),y:400,s:20,top:.5});},[["right","feedback",.45],["vine_boom","feedback",.3]],{shake:"feedback"}],
["bB",16,(u,d,at)=>{ph("dark",u,d,"EK SACH",WH,{at:at("sach"),y:400});},[["swish_zoom","sach",.35]]],
["bB",17,(u,d,at)=>{ph("win",u,d,"",WH,{dark:.25});card(540,420,940,240,P(u,at("profit"),.2),{rot:-.02},()=>T("Profit guarantee",0,38,108,"#111",{f:"IN",w:900,ls:-.04}));cross(540,420,860,P(u,at("nahi"),.2),R,16);},[["click","profit",.5],["wrong","nahi",.45]]],
["bB",18,(u,d,at)=>{vid("lamp",u,d,"",WH,{g:"#30a060",dark:.25,top:.3,ga:.15});pill("SAB TUMHARA",540,330,90,ACC,INK,P(u,0,.2),-.03);[["Trade","trade",WH],["Faisla","faisla",WH],["Risk","risk",R]].forEach(([s,w,c],i)=>card(540,570+i*225,820,185,P(u,at(w),.2),{fill:c,r:40},()=>T(s,0,40,118,c==R?WH:"#111",{f:"IN",w:900,ls:-.03})));},[["click","trade",.55],["click","faisla",.55],["vine_boom","risk",.35]]],
["bB",21,(u,d,at)=>{ph("couple",u,d,"AAINA",WH,{at:at("aaina"),y:390});pill("APNI GALTI DIKHEGI",540,1220,72,ACC,INK,P(u,at("dikhata"),.2),-.02);},[["magic_reveal","aaina",.4]]],
["bB",22,(u,d,at)=>{ph("crowd",u,d,"AANA HAI?",ACC,{at:at("community"),y:400});},[["riser",0,.2],["click","community",.5]]],
["bB",23,(u,d,at)=>{bg("studs","#ff9a30",.4);obj("c_joinb",540,560,720,u,P(u,0,.25));comment(u,at("JOIN"),P(u,.02,.2),1160);},[["keyboard_typing","JOIN",.4]]],
["bB",24,(u,d,at)=>{ph("callf",u,d,"FOLLOW",ACC,{at:.03,y:380});follow(u,P(u,.2,.2));},[["click",.2,.6],["magic_reveal",.05,.3]]]];
const num=(n,s,u,q2,bad=1)=>{pill(String(n),200,330,130,bad?R:G,bad?WH:INK,P(u,.02,.2),-.06);if(s)pill(s,600,330,Math.min(84,fit(s,560,"IN",900)),WH,"#111",P(u,q2,.2),.01);};
return[
["hC",0,(u,d,at)=>{ph("crowd",u,d,"TRADING GROUP",WH,{at:-.3,y:390});},[["vine_boom",0,.3]]],
["hC",1,(u,d,at)=>{vid("red",u,d,"5",ACC,{at:0,y:900,z:900,g:"#a02020",dark:.2,top:0});pill("CHEEZEIN",540,1130,120,WH,"#111",P(u,at("cheezein"),.2),-.03);},[["vine_boom",0,.4]],{shake:0}],
["hC",2,(u,d,at)=>{dark("#5a1512","#0d0404");big("KABHI NAHI",420,980,R,P(u,at("nahi"),.2));obj("c_notips",540,880,880,u,P(u,0,.25));},[["wrong","nahi",.45]]],
["hC",3,(u,d,at)=>{ph("phone2",u,d,"KITNI HAIN?",ACC,{at:at("kitni"),y:400});},[["click","kitni",.5]]],
["bC",0,(u,d,at)=>{vid("fr3",u,d,"",WH,{g:"#a02020",dark:.3,top:.4});num(1,"BUY / SELL TIPS",u,at("buy"));bub("BUY karo! Jaldi!",80,800,P(u,at("buy"),.2),{z:84});bub("SELL karo! Abhi!",1000,1010,P(u,at("sell"),.2),{me:1,z:84,fill:"#ffd9d6"});},[["click",.05,.55],["click","buy",.55],["click","sell",.55],["wrong","tips",.35]]],
["bC",2,(u,d,at)=>{ph("write",u,d,"SEEKHNA",G,{at:at("seekhne"),y:400});},[["right","seekhne",.4]]],
["bC",3,(u,d,at)=>{ph("phone2",u,d,"COPY",WH,{at:at("copy"),y:420});cross(540,290,760,P(u,at("nahi"),.2));},[["click","copy",.45],["wrong","nahi",.4]]],
["bC",4,(u,d,at)=>{ph("win",u,d,"",WH,{dark:.15});num(2,"SIRF PROFIT",u,at("sirf"));bub("Aaj phir PROFIT!",90,1180,P(u,at("profit"),.2),{z:80});},[["click",.05,.55],["cash_register","profit",.45]]],
["bC",6,(u,d,at)=>{vid("worry",u,d,"LOSS KAUN?",R,{at:at("loss"),y:430,g:"#a02020",top:.4,dark:.05});},[["vine_boom","loss",.35]]],
["bC",7,(u,d,at)=>{ph("sad",u,d,"",WH,{dark:.2});num(3,"MAZAAK UDAANA",u,at("mazaak"));bub("Itna bhi nahi pata?",80,1190,P(u,at("trader"),.2),{z:76});},[["click",.05,.55],["wrong","mazaak",.35]]],
["bC",9,(u,d,at)=>{ph("studs",u,d,"POOCHO!",G,{at:at("poochna"),y:400});},[["right","poochna",.45]]],
["bC",10,(u,d,at)=>{ph("stress",u,d,"",WH,{dark:.2});num(4,"UDHAAR SE TRADE",u,at("udhaar"));bub("Loan lekar daal do",80,1190,P(u,at("trade"),.2),{z:76,fill:"#ffd9d6"});},[["click",.05,.55],["click","trade",.5]]],
["bC",12,(u,d,at)=>{vid("red",u,d,"KHATARNAAK",R,{at:at("khatarnaak"),y:520,g:"#a02020",s:40,dark:.05,top:0,ga:.5});},[["vine_boom","khatarnaak",.45]],{shake:"khatarnaak"}],
["bC",13,(u,d,at)=>{ph("bulb",u,d,"",WH,{dark:.15});num(5,"PAISA DOUBLE?",u,at("double"));card(540,1130,900,220,P(u,at("jaldi"),.2),{rot:-.02},()=>T("7 din mein 2x",0,42,124,"#111",{f:"IN",w:900,ls:-.04}));cross(540,1130,820,P(u,at("sapna"),.2),R,16);},[["click",.05,.55],["cash_register","double",.35],["wrong","sapna",.45]]],
["bC",15,(u,d,at)=>{ph("trio",u,d,"KYA HO?",G,{at:at("kya"),y:420});},[["magic_reveal","kya",.35]]],
["bC",16,(u,d,at)=>{vid("lamp",u,d,"",WH,{g:"#30a060",dark:.25,top:.3,ga:.15});pill("BAS YE 3",540,330,96,G,INK,P(u,0,.2),-.03);[["Apna journal","apna"],["Khule sawaal","khule"],["Sachcha feedback","sachcha"]].forEach(([s,w],i)=>card(540,570+i*225,900,185,P(u,at(w),.2),{r:40},()=>{tick(-355,0,56,1);T(s,-265,28,76,"#111",{f:"IN",w:900,al:"left",ls:-.04});}));},[["right","apna",.4],["right","khule",.4],["right","sachcha",.4]]],
["bC",19,(u,d,at)=>{vid("hands",u,d,"BAS ITNA!",ACC,{at:at("itna"),y:420,top:.35});},[["magic_reveal","itna",.35]]],
["bC",20,(u,d,at)=>{ph("texts",u,d,"6?",ACC,{at:at("chhathi"),y:460});pill("COMMENT KARO",540,1220,92,WH,"#111",P(u,at("honi"),.2),-.03);},[["click","chhathi",.5],["keyboard_typing","honi",.25]]],
["bC",22,(u,d,at)=>{ph("crowd",u,d,"AANA HAI?",ACC,{at:at("community"),y:400});},[["riser",0,.2],["click","community",.5]]],
["bC",23,(u,d,at)=>{bg("crowd","#ff9a30",.4);obj("c_joinb",540,560,720,u,P(u,0,.25));comment(u,at("JOIN"),P(u,.02,.2),1160);},[["keyboard_typing","JOIN",.4]]],
["bC",24,(u,d,at)=>{ph("callf",u,d,"FOLLOW",ACC,{at:.03,y:380});follow(u,P(u,.2,.2));},[["click",.2,.6],["magic_reveal",.05,.3]]]];
}
