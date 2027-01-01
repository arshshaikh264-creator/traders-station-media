import re,json
P='tools/patch_sc.js'; s=open('vo121/patch_sc_before121.js').read()
E121=re.search(r"top='''(.*?)'''\nnew=r'''(.*?)'''",open('vo121/addsc.py').read(),re.S)
ch=open('/dev/shm/ch.json').read()
top=E121[1]+'''// reels 123-125
const CHz='''+ch+''';
const lnCz=(u,a,X,Y,w,h,c,d=1.1,lo=Math.min(...a),hi=Math.max(...a))=>{const n=Math.max(2,Math.ceil(a.length*eo(qi(u,0,d)))),f=i=>[X+w*i/(a.length-1),Y+h*(1-(a[i]-lo)/(hi-lo))];x.strokeStyle=c;x.lineWidth=11;x.lineCap=x.lineJoin="round";x.beginPath();for(let i=0;i<n;i++){const[p,q]=f(i);i?x.lineTo(p,q):x.moveTo(p,q);}x.stroke();const e=f(n-1);ci(e[0],e[1],15,c);return f;};
const yrCz=(u,ok,d=.12)=>{for(let i=0;i<10;i++){const X=180+(i%5)*180,Y=780+Math.floor(i/5)*210,y=2017+i;grp(X,Y,qb(u,i*.05-.1),0,()=>{rr(-80,-92,160,184,24,Q.w);rr(-80,-92,160,58,24,Q.b);rr(-80,-60,160,26,0,Q.b);A_(""+y,0,-48,44,"#fff");if(ok)chk(0,28,48,qb(u,.3+i*d),ok.includes(y)?1:0);else A_("JAN",0,46,64,Q.k,118);});}};
const rngCz=(X,Y,w,h,k)=>{grp(X,Y,k,0,()=>{x.setLineDash([22,14]);pt(`M${-w/2},${-h/2}H${w/2}`,null,8,Q.g);pt(`M${-w/2},${h/2}H${w/2}`,null,8,Q.r);x.setLineDash([]);});};
const bkCz=(X,Y,s,k,r,a)=>grp(X,Y,s*k,r,()=>{rr(-230,-145,460,290,32,Q.b);rr(-190,-70,84,64,12,Q.y);A_(a||"BANK ACCOUNT",0,-90,48,"#fff",400);N_("XXXX 2741",10,80,60,"#fff",380);});
const simCz=(X,Y,s,k)=>grp(X,Y,s*k,.08,()=>{pt("M-100,-140H40L100,-80V140H-100Z",Q.y);rr(-58,-24,116,120,14,Q.yd);pt("M-58,16H58M-58,56H58M0,-24V96",null,6,Q.k);});
const thCz=(X,Y,s,k)=>man(X,Y,s,k,{s:"#26262b",h:"#111",m:"h"});
const msgCz=(u,who,a,b,c)=>phn(540,915,.94,1,()=>{rr(-290,-240,580,90,20,Q.gd);A_(who,0,-176,64,"#fff",520);[a,b].forEach((q,i)=>q&&grp(0,-76+i*136,qb(u,.05+i*.45),0,()=>{rr(-285,-56,540,112,24,"#ECE9DE");A_(q,-15,22,62,Q.k,490);}));if(c)grp(0,200,qb(u,1),0,()=>{rr(-285,-52,570,104,24,Q.r);A_(c,0,24,70,"#fff",520);});},650,640);
const twoCz=(u,a,ca,b,cb,d=.4)=>[[a,ca],[b,cb]].forEach(([q,c],i)=>grp(300+i*480,890,qb(u,i*d-.1),0,()=>{rr(-220,-210,440,420,40,c);q.length>2?(A_(q[0],0,-90,68,ink(c),390),N_(q[1],0,70,170,ink(c),390),A_(q[2],0,160,50,ink(c),390)):(A_(q[0],0,-80,76,ink(c),390),N_(q[1],0,100,180,ink(c),390));}));
const bigCz=(u,l,n,c,tg,tc=Q.y,z=300)=>{A_(l,540,720,84,Q.w,880);N_(n,540,1010,z,c,920);if(tg)tag(tg,540,1190,58,tc,qb(u,.45));};
const listCz=(u,L,c,ok,d=.3)=>L.forEach((a,i)=>grp(540,710+i*180,qb(u,i*d-.1),0,()=>{rr(-430,-78,860,156,34,c);A_(a,ok==null?0:-50,30,84,ink(c),ok==null?780:640);if(ok!=null)chk(340,0,52,qb(u,i*d+.15),ok);}));
const comCz=(u,a)=>{grp(540,880+bob(u,12,5),qb(u,-.1),0,()=>{rr(-400,-170,800,300,60,Q.y);pt("M-120,120L-150,230L20,120Z",Q.y);A_(a,0,-30,90,Q.k,700);A_("COMMENT KARO",0,74,72,Q.k,700);});const y=1130+26*Math.abs(Math.sin(u*6));pt(`M540,${y}V${y+80}M480,${y+34}L540,${y+92}L600,${y+34}`,null,26,Q.w);};
const doCz=(u,a)=>phn(540,915,.94,1,()=>{rr(-180,-240,360,80,18,Q.b);A_("MERA DOST",0,-184,54,"#fff",330);grp(-20,-90,qb(u,.1),0,()=>{rr(-150,-44,300,88,20,"#ECE9DE");A_(a,0,20,54,Q.k,270);});grp(0,100,qb(u,.7),0,()=>{rr(-150,-80,300,160,24,Q.y);A_("YE REEL",0,24,76,Q.k,270);});});
'''
new=r'''  // reel 123: the 5 January date, tested
  qkCalH:u=>{calF(540,880,1.75,1,"5","JANUARY");grp(540,900,1,-.05,()=>{x.strokeStyle=Q.r;x.lineWidth=20;x.lineCap="round";x.beginPath();x.ellipse(0,0,330,270,0,-1.2,-1.2+6.6*eo(qi(u,.1,.6)));x.stroke();});},
  qkSigH:u=>{listCz(u,["SIGNAL 1","SIGNAL 2","SIGNAL 3"],Q.y,1,.28);},
  qkSchH:u=>{N_("?",540,1050,480,Q.y);tag("SACH MEIN?",540,1190,62,Q.r,1);},
  qk1H:u=>{N_("1",330,1040,430,Q.g,300);A_("/",520,1010,300,Q.w);N_("10",760,1020,320,Q.w,400);tag("10 SAAL KA DATA",540,1190,60,Q.y,1);},
  qkHisH:u=>{yrCz(u);tag("SAAL DAR SAAL",540,1190,58,Q.y,qb(u,.4));},
  qkSea:u=>{calF(300,880,1.3,1,"5","JANUARY");tile(785,890,450,380,Q.y,qb(u,.5),"GANN KI","seasonal date",110,46);tag("DAAVA 1",540,1190,60,Q.w,1);},
  qkHigh:u=>{const f=lnCz(u,CHz.hi,110,690,860,360,Q.b);const[p,q]=f(14);grp(p,q,qb(u,.7),0,()=>{x.strokeStyle=Q.r;x.lineWidth=12;x.beginPath();x.arc(0,0,44,0,7);x.stroke();});tag("5 JAN 2026",p+10,q-70,46,Q.r,qb(u,.9),0,420);A_("NIFTY",200,1130,56,Q.m);N_("26,373",720,1160,130,Q.y,500);},
  qk90:u=>{calF(260,880,1.25,1,"8","OCT");calF(820,880,1.25,qb(u,.6),"6","JAN");arrow(450,890,170,eo(qi(u,.3,.5)),Q.w);N_("90 DIN",540,1210,120,Q.y,700);},
  qkBig:u=>{man(290,990+bob(u,14,6),1.05,1,{s:Q.b,m:"h",up:1});tile(790,890,450,380,Q.g,1,"KUCH","BADA?",130,120);tag("YAHI LAGTA HAI NA",540,1190,58,Q.y,qb(u,.4));},
  qk10:u=>{yrCz(u);tag("2017 SE 2026",540,1190,60,Q.y,qb(u,.5));},
  qkHiLo:u=>{const f=lnCz(u,CHz.hi.slice(14),110,690,860,330,Q.c,1.4);[[0,"SABSE OOPAR",Q.g,-1],[CHz.hi.slice(14).indexOf(Math.min(...CHz.hi.slice(14))),"SABSE NEECHE",Q.r,1]].forEach(([i,a,c,d],j)=>{const[p,q]=f(i);ci(p,q,22*qi(u,.6+j*.8,.2),c);tag(a,Math.max(300,Math.min(780,p)),q+d*64,46,c,qb(u,.6+j*.8),0,420);});tag("5 YA 6 TAAREEKH KO?",540,1190,58,Q.y,qb(u,2));},
  qk1:u=>{yrCz(u,[2026],.05);tag("SIRF 2026 MEIN",540,1190,62,Q.g,qb(u,.8));},
  qkDir:u=>{grp(300,890,qb(u,-.1),0,()=>{rr(-210,-210,420,420,40,Q.gd);pt("M0,130V-110M-90,-20L0,-120L90,-20",null,44,"#fff");});grp(780,890,qb(u,.3),0,()=>{rr(-210,-210,420,420,40,Q.r);pt("M0,-130V110M-90,20L0,120L90,20",null,44,"#fff");});grp(540,890,qb(u,.7),0,()=>{ci(0,0,92,Q.y);N_("?",0,52,150,Q.k);});tag("DATE YE NAHI BATATI",540,1190,58,Q.w,qb(u,.8));},
  qkSL:u=>{grp(540,890,1,0,()=>{rr(-420,-210,840,420,44,Q.r);A_("PEHLE SOCHO",0,-70,90,"#fff",760);A_("STOP LOSS",0,110,190,"#fff",760);});tag("SIRF DATE PAR TRADE NAHI",540,1190,54,Q.y,qb(u,.5));},
  qkVs:u=>{calF(300,870,1.2,1,"5","JANUARY");grp(780,870,qb(u,.5),0,()=>{rr(-210,-210,420,420,40,Q.d2);[[60,-40],[10,-90],[-50,20],[-110,-20],[-170,-90]].forEach(([a,b],i)=>cdl(-150+i*75,a,b,26,44,b<a?Q.g:Q.r));});A_("DATE",300,1190,100,Q.y);A_("CHART",780,1190,100,Q.g,400);},
  qkCom:u=>comCz(u,"DATE YA CHART?"),
  ql4H:u=>{N_("4",330,1040,430,Q.r,300);A_("/",520,1010,300,Q.w);N_("10",760,1020,320,Q.w,400);tag("BAS ITNI BAAR CHALI",540,1190,60,Q.y,1);},
  qlCoH:u=>{const a=Math.cos(u*9);grp(540,880-60*Math.abs(Math.sin(u*4)),1,0,()=>{x.save();x.scale(Math.max(.08,Math.abs(a)),1);ci(0,0,190,Q.yd);ci(0,0,160,Q.y);T("₹",0,80,230,"#7a5600",{f:"UI",w:900,al:"center",ls:0});x.restore();});tag("SIKKA = 10 MEIN 5",540,1190,60,Q.g,1);},
  qlTeH:u=>{yrCz(u);tag("POORA TEST",540,1190,62,Q.y,1);},
  qlMark:u=>{cdl(400,1010,830,50,90,Q.g,eo(qi(u,0,.4)));cdl(680,850,960,40,90,Q.r,eo(qi(u,.3,.4)));rngCz(540,920,820,300,qb(u,.9));tag("HIGH",200,735,52,Q.g,qb(u,1));tag("LOW",200,1110,52,Q.r,qb(u,1.2));A_("5 JAN",400,1210,56,Q.w);A_("6 JAN",680,1210,56,Q.w);},
  qlBrk:u=>{rngCz(540,930,820,220,1);[[960,900],[900,970],[970,880],[890,800],[800,700]].forEach(([a,b],i)=>cdl(240+i*120,a,b,22,64,b<a?Q.g:Q.r,eo(qi(u,i*.16,.3))));tag("USI TARAF JAAYEGA?",540,1190,60,Q.y,qb(u,.9));},
  ql10:u=>{yrCz(u);tag("HAR SAAL WAHI TEST",540,1190,58,Q.g,qb(u,.5));},
  ql20:u=>{N_("20",540,960,420,Q.y);A_("TRADING DIN BAAD",540,1080,90,Q.w,860);tag("BHAAV KAHAN THA?",540,1190,60,Q.r,qb(u,.8));},
  ql21:u=>{const o=CHz[2021],f=lnCz(u,o.c,110,680,860,370,Q.g,1.4,Math.min(...o.c,o.L));tag("2021",190,640,60,Q.w,1);N_("+5%",760,1200,170,Q.g,420);A_("20 DIN BAAD",310,1180,76,Q.w,400);},
  ql22:u=>{const o=CHz[2022],f=lnCz(u,o.c,110,680,860,370,Q.r,1.4,Math.min(...o.c,o.L));tag("2022",190,640,60,Q.w,1);N_("-4%",760,1200,170,Q.r,420);A_("20 DIN BAAD",310,1180,76,Q.w,400);},
  qlRes:u=>{yrCz(u,[2017,2019,2021,2026],.1);tag("4 SAHI, 6 GALAT",540,1190,64,Q.y,qb(u,1.2));},
  qlAsk:u=>{man(290,990+bob(u,5),1.05,1,{s:Q.b,m:"h"});grp(760,860,qb(u,.2),0,()=>{rr(-250,-190,500,330,50,Q.w);pt("M-160,130L-220,230L-60,136Z",Q.w);A_("EK",0,-40,110,Q.k,440);A_("SAWAAL",0,90,140,Q.b,440);});tag("PAKKI DATE? RUKO!",540,1190,60,Q.r,qb(u,.6));},
  qlQ:u=>{bigCz(u,"PICHHLE 10 SAAL MEIN","KITNI BAAR?",Q.y,"YE ZAROOR POOCHHO",Q.g,190);},
  qlDos:u=>doCz(u,"5 JAN PAKKA!"),
  // reel 124: renting out a bank account
  qmRenH:u=>{bkCz(540,880,1.5,1,-.05);grp(760,690,qb(u,-.1),.12,()=>{rr(-170,-58,340,116,18,Q.o);A_("FOR RENT",0,32,86,Q.k,310);});tag("KIRAYE PAR DIYA?",540,1190,60,Q.y,1);},
  qmCasH:u=>{docF(540,870,.98,1,"POLICE",()=>{A_("CASE",0,-60,170,Q.r,430);lines(-190,10,380,4);});tag("SEEDHA CASE!",540,1215,66,Q.r,1);},
  qmNaH:u=>{man(290,990+bob(u,5),1.05,1,{s:Q.b,m:"sad"});tile(785,890,450,380,Q.r,1,"THAGI","tumne nahi ki!",130,48);tag("PHIR BHI PHANSOGE",540,1190,60,Q.y,1);},
  qm7H:u=>{N_("₹7",540,940,400,Q.r);A_("CRORE",540,1080,150,Q.w);tag("STUDENT KA ACCOUNT",540,1190,58,Q.y,1);},
  qmDoH:u=>{man(290,990+bob(u,5),1,1,{s:Q.b,m:"h"});man(790,990+bob(u,5,2.4,2),1,1,{s:Q.o,m:"h"});tag("BAS DOST KI MADAD",540,1190,60,Q.g,1);},
  qmTuH:u=>{bkCz(540,880,1.5,1,.04,"TUMHARA ACCOUNT?");tag("KAL TUMHARI BAARI?",540,1190,60,Q.r,1);},
  qmMul:u=>{bkCz(540,810,1.15,1,-.04);A_("MULE ACCOUNT",540,1100,170,Q.y,920);tag("KIRAYE KA KHAATA",540,1200,56,Q.r,qb(u,.5));},
  qmFlo:u=>{man(190,960,.62,1,{s:Q.o,m:"sad"});bkCz(540,880,.66,qb(u,.2),0);thCz(890,960,.62,qb(u,.5));for(let i=0;i<4;i++){const q=(u*.45+i/4)%1;nte(190+700*q,720-60*Math.sin(q*3.14),.9,Math.sin(u*3+i)*.1);}A_("LUTA HUA",190,1160,56,Q.w,300);A_("TUMHARA",540,1160,56,Q.y,300);A_("THAG",890,1160,56,Q.r,300);},
  qmSim:u=>{bkCz(310,880,.92,qb(u,-.1),-.05);simCz(790,880,1.3,qb(u,.5));A_("+",580,920,160,Q.w);tag("DOST KO DE DIYA",540,1190,60,Q.r,qb(u,1));},
  qmCal:u=>{const k=u<1.4?.05*Math.sin(u*40):0;grp(290,890,1,k,()=>phn(0,0,.9,1,()=>{A_("BANK",0,-110,110,Q.b,340);ci(0,60,76,Q.gd);A_("CALL",0,80,50,"#fff",124);}));N_("₹7",780,880,260,Q.r,420);A_("CRORE",780,1010,110,Q.w,420);tag("MAHINO BAAD",540,1230,54,Q.y,qb(u,.4));},
  qmFir:u=>{docF(540,870,.98,1,"POLICE RECORD",()=>{A_("PEHLA NAAM",0,-130,70,Q.k,430);grp(0,0,qb(u,.5),-.04,()=>{rr(-215,-70,430,140,18,Q.r);A_("ACCOUNT WALA",0,30,80,"#fff",400);});lines(-190,120,380,3);});},
  qm27:u=>bigCz(u,"SARKAR NE PAKDE","27 LAKH+",Q.r,"MULE ACCOUNT",Q.y,230),
  qmBah:u=>listCz(u,["GHAR BAITHE JOB","SCHOLARSHIP","COMMISSION"],Q.o,0,.7),
  qmNo:u=>listCz(u,["ACCOUNT","ATM CARD","SIM"],Q.w,0,.4),
  qm19:u=>bigCz(u,"BANK KO BATAO, PHIR","1930",Q.g,"AAJ HI CALL KARO",Q.y,400),
  qmOff:u=>msgCz(u,"ANJAAN NUMBER","ACCOUNT DOGE?","COMMISSION PAKKA"),
  qmCom:u=>comCz(u,"AISA OFFER AAYA?"),
  qnMsH:u=>msgCz(u+.9,"BHAI","ACCOUNT DE DE","COMMISSION MILEGA"),
  qnRuH:u=>{grp(540,880,1+.03*Math.sin(u*9),0,()=>{pt("M-110,-265H110L265,-110V110L110,265H-110L-265,110V-110Z",Q.r,14,"#fff");A_("RUKO!",0,62,180,"#fff",470);});tag("JAWAAB MAT DENA",540,1215,58,Q.y,1);},
  qnThH:u=>{thCz(540,960+bob(u,5),1.35,1);tag("SAAMNE THAG HAI",540,1215,64,Q.r,1);},
  qn3:u=>bigCz(u,"THAG KE","3 BAHANE",Q.y,"PEHCHAAN LO",Q.r,240),
  qnJob:u=>{msgCz(u,"BAHANA 1","GHAR BAITHE JOB","NAYA ACCOUNT KHOLO","THAG!");},
  qnSch:u=>{msgCz(u,"BAHANA 2","SCHOLARSHIP!","ATM CARD DE DO","THAG!");},
  qnCoy:u=>{msgCz(u,"BAHANA 3","COMPANY PAYMENT","TUMHARE ACCOUNT MEIN","THAG!");},
  qnApn:u=>{thCz(290,990+bob(u,5),1.05,1);grp(770,880,qb(u,.3),0,()=>{x.setLineDash([24,16]);x.strokeStyle=Q.y;x.lineWidth=10;x.beginPath();x.roundRect(-230,-180,460,360,32);x.stroke();x.setLineDash([]);N_("?",0,80,230,Q.y);});A_("INKA APNA ACCOUNT?",540,1210,100,Q.w,900);},
  qnPak:u=>twoCz(u,["TUM","PAKDE GAYE"],Q.r,["THAG","GAAYAB"],Q.m,.6),
  qnRok:u=>{bkCz(540,880,1.4,1,0);grp(540,900,qb(u,.5),0,()=>{rr(-100,-30,200,170,26,Q.y);pt("M-62,-30V-84C-62,-170 62,-170 62,-84V-30",null,28,"#C9D3DE");ci(0,40,22,Q.k);rr(-8,40,16,54,6,Q.k);});tag("ACCOUNT BLOCK",540,1190,62,Q.r,qb(u,.8));},
  qnSal:u=>{for(let i=0;i<6;i++)nte(300,1050-i*58,1.9,(i%2?1:-1)*.05);man(800,990+bob(u,5),1,1,{s:Q.b,m:"sad"});tag("SALARY BHI ANDAR PHANSI",540,1190,56,Q.r,qb(u,.5));},
  qnNo:u=>listCz(u,["SIM","ATM CARD","OTP"],Q.w,0,.4),
  qnGrp:u=>phn(540,915,.94,1,()=>{rr(-180,-240,360,80,18,Q.gd);A_("COLLEGE GROUP",0,-184,54,"#fff",330);grp(0,-50,qb(u,.2),0,()=>{rr(-160,-90,320,180,24,Q.y);A_("YE REEL",0,24,80,Q.k,280);});grp(-20,130,qb(u,.9),0,()=>{rr(-140,-44,280,88,20,"#ECE9DE");A_("BACH GAYE!",0,20,56,Q.k,250);});}),
  // reel 125: demat charges
  qoFreH:u=>{phn(300,890,.95,1,()=>{rr(-170,-210,340,120,20,Q.b);A_("DEMAT",0,-126,80,"#fff",310);grp(0,60,1,-.1,()=>{rr(-150,-70,300,140,20,Q.g);A_("FREE!",0,40,110,Q.k,270);});});tile(785,890,450,380,Q.y,1,"FREE MEIN","khula tha?",100,50);tag("SACH YE NAHI HAI",540,1215,58,Q.r,1);},
  qoKatH:u=>{for(let i=0;i<5;i++)nte(300,1040-i*64,2,(i%2?1:-1)*.05);pt("M560,720L900,1040M900,720L560,1040",null,34,Q.r);tag("PAISA KYUN KATTA HAI?",540,1190,58,Q.y,1);},
  qoTrH:u=>{N_("₹0",540,980,420,Q.g);tag("SAAL KA CHARGE?",540,1120,62,Q.y,1);},
  qo3H:u=>{listCz(u+.9,["CHARGE 1","CHARGE 2","CHARGE 3"],Q.r,null,.25);},
  qoDeH:u=>{docF(540,900,.84,1,"CHARGE LIST",()=>{["BROKERAGE","DP CHARGE","AMC"].forEach((a,i)=>A_(a,0,-110+i*130,84,[Q.b,Q.rd,Q.gd][i],430));});},
  qoBro:u=>{tag("CHARGE 1",540,690,60,Q.w,1);A_("BROKERAGE",540,930,210,Q.y,920);tag("ORDER LAGANE KI FEES",540,1100,60,Q.b,qb(u,.9));},
  qoZer:u=>{tile(540,700,760,130,Q.b,1,"ZERODHA",null,84);N_("₹0",540,1040,330,Q.g);tag("SHARE RAKHNE KE LIYE",540,1180,58,Q.w,qb(u,.5));},
  qoGro:u=>{tile(540,700,760,130,Q.gd,1,"GROWW",null,84);N_("₹20",270,1000,200,Q.y,370);A_("YA",535,980,70,Q.w,90);N_("0.1%",810,1000,190,Q.y,400);tag("JO KAM HO (KAM SE KAM ₹5)",540,1180,54,Q.w,qb(u,.9));},
  qoDp:u=>{tag("CHARGE 2",540,690,60,Q.w,1);A_("DP CHARGE",540,930,220,Q.r,920);tag("BECHNE PAR KATTA HAI",540,1100,60,Q.y,qb(u,.9));},
  qo100:u=>twoCz(u,["1 SHARE","₹15-20"],Q.y,["100 SHARE","₹15-20"],Q.o,.5),
  qoAmc:u=>{tag("CHARGE 3",540,690,60,Q.w,1);A_("AMC",540,990,330,Q.b,920);tag("SAAL BHAR KA KIRAYA",540,1130,60,Q.y,qb(u,.9));},
  qoAm2:u=>twoCz(u,["GROWW","₹0","HAR SAAL"],Q.g,["ZERODHA","₹300","+GST, 1 SAAL BAAD"],Q.b,1.1),
  qoTri:u=>{grp(540,890,1+.03*Math.sin(u*9),0,()=>{rr(-420,-210,840,420,44,Q.y);A_("AB TRICK",0,80,220,Q.k,760);});},
  qoBsd:u=>{A_("BSDA",540,900,300,Q.g,900);[["1 HI DEMAT",.1],["₹4 LAKH TAK",1]].forEach(([a,d],i)=>tag(a,290+i*500,1040,54,Q.w,qb(u,d),0,460));tag("APNE BROKER SE MAANGO",540,1190,58,Q.y,qb(u,2.2));},
  qoZe2:u=>{A_("AMC",540,740,120,Q.w);N_("₹0",540,1080,400,Q.g);tag("SEBI KA NIYAM",540,1200,58,Q.y,qb(u,.4));},
  qoApp:u=>{["GROWW","ZERODHA","ANGEL ONE","UPSTOX"].forEach((a,i)=>grp(300+(i%2)*480,770+Math.floor(i/2)*230,qb(u,i*.12),0,()=>{const c=[Q.gd,Q.b,Q.o,Q.p][i];rr(-220,-95,440,190,36,c);A_(a,0,34,92,ink(c),400);}));tag("TUMHARI KAUN SI?",540,1190,60,Q.y,qb(u,.5));},
  qoCom:u=>comCz(u,"APP KA NAAM?"),
  qp3H:u=>{N_("₹300",300,900,200,Q.w,400);A_("KA SHARE BECHA",320,1010,64,Q.w,460);grp(790,870,1,0,()=>{rr(-220,-210,440,420,40,Q.r);N_("5%",0,50,220,"#fff",400);A_("CHARGE",0,150,76,"#fff");});tag("SEEDHA KAT GAYA!",540,1190,60,Q.y,1);},
  qpKaH:u=>{N_("?",540,1050,480,Q.y);tag("KAISE?",540,1190,64,Q.w,1);},
  qpDp:u=>{A_("DP CHARGE",540,920,220,Q.r,920);tag("BECHNE PAR KATTA HAI",540,1090,60,Q.y,qb(u,.5));},
  qp15:u=>{tile(540,700,760,130,Q.b,1,"ZERODHA",null,84);N_("₹15.34",540,1020,270,Q.y,920);tag("GST KE SAATH",540,1170,58,Q.w,qb(u,.8));},
  qpWa:u=>twoCz(u,["1 SHARE","₹15.34"],Q.y,["1,000 SHARE","₹15.34"],Q.o,.6),
  qp5:u=>{N_("₹15 / ₹300",540,800,150,Q.w,900);N_("= 5%",540,1080,300,Q.r,900);tag("CHHOTA SHARE, BADA CHARGE",540,1200,54,Q.y,qb(u,.9));},
  qp30:u=>{N_("₹15 / ₹30,000",540,800,140,Q.w,900);N_("0.05%",540,1070,260,Q.g,900);tag("NA KE BARABAR",540,1200,58,Q.y,qb(u,.9));},
  qpGa:u=>{N_("?",300,1030,420,Q.r);man(790,990+bob(u,5),1.05,1,{s:Q.b,m:"sad"});tag("GALTI KAHAN?",540,1190,60,Q.y,1);},
  qp5d:u=>{for(let i=0;i<5;i++){calF(170+i*185,860,.56,qb(u,i*.3),""+(i+1),"DIN");tag("THODE",170+i*185,1010,34,Q.o,qb(u,i*.3+.1));}tag("EK HI COMPANY KE SHARE",540,1170,58,Q.w,qb(u,.3));},
  qp77:u=>{N_("5 x ₹15.34",540,790,150,Q.w,900);N_("₹77",540,1080,330,Q.r,900);tag("5 BAAR CHARGE",540,1200,58,Q.y,qb(u,.4));},
  qp1d:u=>{calF(290,880,1.35,1,"1","DIN");N_("₹15",780,930,230,Q.g,460);A_("BAS!",780,1060,110,Q.w);tag("SAARE EK SAATH",540,1200,58,Q.y,qb(u,.5));},
  qpJo:u=>{rr(110,660,860,420,44,Q.d2);A_("BECHNE SE PEHLE",540,780,84,Q.w,760);A_("CHARGE JODO",540,990,180,Q.y,780);tag("2 MINUTE KA KAAM",540,1190,56,Q.g,qb(u,.5));},
  qpDo:u=>doCz(u,"ROZ 1 BECHA"),
'''
names=re.findall(r'^  (q[k-p][A-Za-z0-9]+):u',new,re.M)
for n in names: assert not re.search(rf'\b{n}:',s),n
assert len(set(names))==len(names)
a='};\n\nreturn function (g, p, t, conv)'; assert s.count(a)==1; s=s.replace(a,new+a)
b='const SC = {'; assert s.count(b)==1; s=s.replace(b,top+b); open(P,'w').write(s); print(len(names))
W=(0,'quick_whoosh',.5); D={}
def f(n,*L): D[n]=list(L)
for n in names: f(n,W,(.5,'pop',.55))
f('qkCalH',(0,'deep_whoosh',.55),(.15,'tick',.6));f('qkSigH',(0,'pop',.6),(.28,'pop',.6),(.56,'pop',.6));f('qkSchH',(0,'magic_reveal',.5));f('qk1H',(0,'vine_boom',.55));f('ql4H',(0,'vine_boom',.55));f('qlCoH',(0,'coin',.0),(.1,'tick',.6)) 
f('qk1',(0,'keyboard_typing',.35),(.8,'vine_boom',.5));f('qlRes',(0,'keyboard_typing',.4),(1.2,'wrong',.5));f('qkBig',(0,'riser',.3),(.4,'pop',.5));f('qkDir',(0,'pop',.6),(.3,'pop',.6),(.7,'wrong',.5));f('qkSL',(0,'clunk',.7));f('ql21',(0,'right',.5));f('ql22',(0,'sad',.45));f('qkHigh',(0,'deep_whoosh',.5),(.9,'pop',.6))
for n in('qkCom','qmCom','qoCom'): f(n,(0,'pop',.6))
f('qmRenH',(0,'pop',.6));f('qmCasH',(0,'vine_boom',.6));f('qmNaH',(0,'sad',.4));f('qm7H',(0,'cash_register',.55));f('qmTuH',(0,'riser',.3));f('qmFlo',(0,'cash_register',.5));f('qmCal',(0,'deep_whoosh',.5),(.4,'pop',.6));f('qmFir',(0,'quick_whoosh',.5),(.5,'clunk',.8));f('qm27',(0,'vine_boom',.5));f('qm19',(0,'right',.5))
for n in('qmBah',): f(n,(0,'pop',.6),(.7,'pop',.6),(1.4,'pop',.6))
for n in('qmNo','qnNo'): f(n,(.15,'wrong',.5),(.55,'pop',.6),(.95,'pop',.6))
f('qnMsH',(0,'pop',.7));f('qnRuH',(0,'vine_boom',.6));f('qnThH',(0,'deep_whoosh',.6))
for n in('qnJob','qnSch','qnCoy'): f(n,(.05,'pop',.6),(.5,'pop',.6),(1,'wrong',.5))
f('qnRok',(0,'quick_whoosh',.5),(.5,'clunk',.9));f('qnSal',(0,'sad',.45));f('qoFreH',(0,'right',.45));f('qoKatH',(0,'cash_register',.55));f('qoTrH',(0,'magic_reveal',.5));f('qoTri',(0,'magic_reveal',.55));f('qoZe2',(0,'right',.55));f('qoZer',W,(.5,'right',.4));f('qp3H',(0,'cash_register',.55));f('qpKaH',(0,'magic_reveal',.4));f('qp77',(0,'cash_register',.5));f('qp1d',(0,'right',.5));f('qpGa',(0,'sad',.4))
D['qlCoH']=[(.1,'tick',.6)]
t=open('vo123/moresfx_before123.py').read()
open('tools/moresfx.py','w').write(t+'\n# reels 123-125\nSCFX.update('+repr(D)+')\n')
