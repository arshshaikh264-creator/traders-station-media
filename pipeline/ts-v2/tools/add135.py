import re
s=open('tools/patch_sc.js').read(); assert 'jhWrH' not in s
H=r'''
// TS 135-138: train, rocket, truck, tortoise, rabbit, jar, form
const trC=(X,Y,s,u=0,a="NEFT")=>grp(X,Y+Math.sin(u*14)*3,s,0,()=>{rr(-330,-110,560,210,30,Q.gd);pt("M230,-110H270Q350,-60 350,40V100H230Z",Q.gd);for(let i=0;i<4;i++)rr(-295+i*128,-76,98,76,12,Q.w);rr(252,-70,62,70,12,Q.c);rr(-330,40,680,22,0,Q.y);for(const a of[-250,-110,90,240]){ci(a,112,38,"#8C8C84");ci(a,112,16,Q.d2);}A_(a,-50,-132,90,Q.w,400);rr(-460,150,920,12,4,Q.m);});
const rkC=(X,Y,s,r,u=0,a="IMPS")=>grp(X,Y,s,r,()=>{pt(`M-40,150Q0,${260+40*Math.sin(u*30)} 40,150Z`,Q.o);pt(`M-22,150Q0,${210+30*Math.sin(u*26)} 22,150Z`,Q.y);pt("M-80,60L-150,170L-60,140ZM80,60L150,170L60,140Z",Q.r);pt("M0,-230C90,-150 100,-30 74,150H-74C-100,-30 -90,-150 0,-230Z",Q.w);pt("M0,-230C46,-190 66,-150 76,-108H-76C-66,-150 -46,-190 0,-230Z",Q.r);ci(0,-40,38,Q.b);A_(a,0,92,54,Q.k,132);});
const tkC=(X,Y,s,u=0,a="RTGS",c=Q.b)=>grp(X,Y+Math.sin(u*12)*4,s,0,()=>{rr(-330,-150,430,260,18,c);A_(a,-115,24,120,"#fff",380);pt("M120,-70H220L300,20V110H120Z",Q.r);pt("M146,-46H208L262,16H146Z",Q.w);for(const a of[-230,-60,210]){ci(a,118,50,"#26261f");ci(a,118,24,"#8C8C84");}});
const ktC=(X,Y,s,u=0)=>grp(X,Y+Math.sin(u*2)*4,s,0,()=>{for(const a of[-130,80])rr(a,70,70,70+6*Math.sin(u*3+a),24,"#5FA83A");pt("M170,40Q290,40 290,-60Q290,-130 230,-130Q170,-130 176,-40Z","#7CC452");ci(246,-84,13,Q.k);pt("M232,-46Q252,-30 274,-46",null,8,Q.k);pt("M-210,80Q-200,-150 0,-150Q200,-150 210,80Z","#2F7D32");pt("M-90,80L-50,-60H50L90,80M-50,-60L-96,-120M50,-60L96,-120",null,10,"#1d5220");rr(-226,66,452,28,14,"#C9A45C");});
const khC=(X,Y,s,u=0)=>grp(X,Y-Math.abs(Math.sin(u*7))*22,s,0,()=>{pt("M130,-120C90,-300 130,-340 160,-330C190,-310 180,-220 176,-120Z",Q.w);pt("M180,-116C180,-290 230,-320 252,-300C272,-270 240,-190 216,-104Z",Q.w);pt("M150,-150C130,-270 146,-300 158,-296C168,-280 166,-220 164,-150Z","#FFB3C6");ci(-210,40,44,Q.w);pt("M-200,110C-230,-40 -60,-80 40,-50C90,-130 260,-130 262,-30C262,50 180,60 150,60C170,120 60,130 -200,110Z",Q.w);ci(196,-46,14,Q.k);ci(262,-24,12,"#FF7BA0");pt("M-130,104L-210,150M90,104L170,150",null,34,Q.w);});
const jrC=(X,Y,s,k,a,c,f,lk)=>grp(X,Y,s*k,0,()=>{rr(-120,-150,240,330,40,"#3a4038");const h=300*f;rr(-106,166-h,212,h,26,c);rr(-134,-190,268,56,16,lk?"#8C8C84":Q.w);rr(-104,-30,208,86,14,Q.w);A_(a,0,30,56,Q.k,190);if(lk){rr(-44,-262,88,76,14,Q.y);pt("M-26,-262V-290Q-26,-322 0,-322Q26,-322 26,-290V-262",null,14,Q.w);}});
const fmC=(X,Y,s,k,a,b,c=Q.b,r=0)=>grp(X,Y,s*k,r,()=>{rr(-180,-220,360,440,22,Q.w);rr(-180,-220,360,92,22,c);rr(-180,-160,360,32,0,c);A_(a,0,-154,60,ink(c),320);N_(b,0,40,170,Q.k,320);rr(-130,90,260,18,8,"#C9C5B8");rr(-130,130,200,18,8,"#C9C5B8");});
'''
i=s.index('const SC = {'); s=s[:i]+H.strip('\n')+'\n'+s[i:]
N=r'''
  jhWrH:u=>{twoCz(u+.3,["SAHI","TURANT"],Q.gd,["GALAT","GHANTON"],Q.r,.3);tag("KAUN SA METHOD CHUNA?",540,1186,56,Q.y,qb(u,.5));},
  jhAkH:u=>{for(let i=0;i<3;i++)nte(330+i*200,780+((u*220+i*90)%300),1.2,.2*(i-1));bigCz(u+.2,"APNE AAP","PAISA KATA",Q.r,"AAKHIRI WAALA",Q.y,190);},
  jh3LH:u=>{N_("₹3 LAKH",540,860,240,Q.y,900);grp(540,1030,1+.04*Math.sin(u*8),0,()=>{rr(-300,-80,600,160,50,Q.r);A_("NEFT",0,38,110,"#fff",500);});chk(820,960,56,qb(u,.9),0);},
  jhSaH:u=>{["NEFT","IMPS","RTGS","UPI"].forEach((a,i)=>grp(300+(i%2)*480,790+Math.floor(i/2)*210,qb(u,i*.12-.1),0,()=>{rr(-210,-88,420,176,40,[Q.gd,Q.b,Q.p,Q.o][i]);A_(a,0,36,100,ink([Q.gd,Q.b,Q.p,Q.o][i]),360);}));tag("SAHI BUTTON?",540,1186,58,Q.y,1);},
  jhNef:u=>{trC(540+Math.max(0,500-900*u),880,1.05,u);tag("HAR AADHE GHANTE MEIN",540,1140,58,Q.y,qb(u,1));},
  jhTur:u=>{clkC(540,810,.85,1,(u%1<.5?"00:30":"00 30"),Q.o,280);chk(300,1100,60,qb(u,.5),0);A_("HAMESHA TURANT NAHI",660,1124,84,Q.w,600);},
  jhImp:u=>{rkC(300,900-Math.min(1,u)*20,1,.12,u);A_("TURANT!",740,800,150,Q.g,520);N_("₹5 LAKH",740,980,150,Q.y,520);tag("TAK HI",740,1080,54,Q.w,qb(u,1));},
  jhRtg:u=>{tkC(540,850,1.15,u);N_("₹2 LAKH SE OOPAR",540,1150,130,Q.y,900);},
  jhBad:u=>{for(let i=0;i<9;i++)nte(260+(i%3)*280,1010-Math.floor(i/3)*100-20*Math.sin(u*3+i),1.15,.08*((i%3)-1));tag("BADI RAQAM, TURANT",540,1180,62,Q.g,1);},
  jhUpi:u=>{phn(300,900,.86,1,()=>{rr(-180,-200,360,90,20,Q.b);A_("UPI",0,-132,64,"#fff",300);ci(0,40,104,Q.gd);chk(0,40,84,qb(u,.4),1);});A_("ROZ KA SAATHI",760,820,100,Q.w,500);N_("₹1 LAKH",760,980,150,Q.y,500);tag("AAM LIMIT, 1 DIN",760,1080,44,Q.m,qb(u,.7));},
  jhDd:u=>{grp(540,820,1,-.03,()=>{rr(-400,-170,800,340,22,"#E8F1DC");rr(-400,-170,800,76,22,Q.gd);A_("DEMAND DRAFT",0,-112,60,"#fff",600);rr(-350,-50,430,20,8,"#9DB78C");rr(-350,4,330,20,8,"#9DB78C");N_("₹50,000",220,70,92,Q.k,320);});tag("BANK PEHLE PAISA LEGA",540,1090,60,Q.y,qb(u,.4));tag("TABHI BHAROSA",540,1196,48,Q.w,qb(u,1.6));},
  jhNac:u=>{["EMI","SIP"].forEach((a,i)=>grp(300+i*480,870,qb(u,i*.5),0,()=>{rr(-200,-180,400,340,36,i?Q.gd:Q.r);A_(a,0,-60,110,"#fff",340);N_("KATI",0,90,110,"#fff",340);}));tag("NACH: APNE AAP",540,1160,62,Q.y,qb(u,1));},
  jhBal:u=>{A_("BALANCE",540,730,100,Q.m,900);N_("₹0",540,990,300,Q.r,900);tag("CHARGE LAG SAKTA HAI",540,1160,60,Q.r,qb(u,1.2));},
  jhEkd:u=>{calF(300,880,1.25,1,"4","PEHLE");calF(780,880,1.25,1,"5","EMI DIN");arrow(480,880,120,1);tag("BALANCE DEKH LO",540,1160,62,Q.g,qb(u,.5));},
  jhAtk:u=>bigCz(u+.2,"TUMHARA PAISA","ATKA?",Q.y,"KABHI HUA HAI?",Q.w,300),
  jhCom:u=>comCz(u,"HAAN YA NAHI?"),
  ji1CH:u=>{twoCz(u+.3,["CALCULATOR","HAAN"],Q.gd,["ZINDAGI","NAHI"],Q.r,.9);N_("₹1 CRORE?",540,1190,110,Q.y,900);},
  jiWaH:u=>{bigCz(u+.2,"WAJAH","RETURNS",Q.r,null,null,230);chk(540,1130,70,qb(u,.5),0);},
  ji25H:u=>{[["25 SAAL","SIP SHURU",Q.gd],["30 SAAL","SAB NIKLA",Q.r]].forEach(([a,b,c],i)=>grp(300+i*480,890,qb(u,i*1.3-.1),0,()=>{rr(-220,-200,440,400,40,c);N_(a,0,-30,110,"#fff",380);A_(b,0,110,80,"#fff",380);}));},
  jiKaH:u=>{N_("?",300,1100,480,Q.y,300);A_("PAISA GAYA",780,880,120,Q.w,440);A_("KAHAN?",780,1030,150,Q.r,440);},
  jiCal:u=>{grp(300,900,1,0,()=>{rr(-180,-240,360,490,34,Q.d2);rr(-150,-210,300,110,14,"#BFE3B4");N_("1 CR",0,-126,86,Q.k,270);for(let i=0;i<12;i++)rr(-150+(i%3)*104,-70+Math.floor(i/3)*76,92,62,12,i==11?Q.o:Q.w);});A_("KABHI NAHI",770,860,120,Q.w,480);A_("NIKAALOGE?",770,1010,120,Q.y,480);},
  jiSha:u=>{for(let i=0;i<14;i++)ci(90+i*70,690+40*Math.sin(i/13*Math.PI),20,i%2?Q.o:Q.y);N_("SHAADI!",540,960,230,Q.p,900);tag("SIP SE PAISA NIKLA",540,1140,58,Q.r,qb(u,.7));},
  jiGaa:u=>{tkC(300,860,.66,u,"GAADI",Q.p);grp(790,900,1,0,()=>{pt("M-190,-20L0,-180L190,-20Z",Q.r);rr(-150,-24,300,190,10,Q.w);rr(-36,50,72,116,6,Q.o);rr(-116,20,60,60,6,Q.b);rr(56,20,60,60,6,Q.b);});A_("GAADI",300,1150,100,Q.w,400);A_("GHAR",790,1150,100,Q.w,400);},
  jiToo:u=>{const f=lnCz(u+.2,[1,2.6,.8,3,.9,3.4,1],110,720,860,330,Q.r,1.2);tag("HAR BAAR SIP TOOTI",540,1170,62,Q.r,1);},
  ji3B:u=>{["LAMBA","BEECH","JALDI"].forEach((a,i)=>jrC(210+i*330,930,1,qb(u,i*.2-.1),a,[Q.gd,Q.b,Q.o][i],.5+.1*i,i==0));},
  ji18:u=>{N_("₹18,000",540,880,260,Q.y,900);["6,000","6,000","6,000"].forEach((a,i)=>grp(220+i*320,1080,qb(u,.5+i*.15),0,()=>{rr(-145,-60,290,120,26,[Q.gd,Q.b,Q.o][i]);N_(a,0,34,92,ink([Q.gd,Q.b,Q.o][i]),250);}));},
  jiRet:u=>{jrC(290,930,1.15,1,"LAMBA",Q.gd,.62+.05*Math.sin(u*3),1);N_("₹6,000",760,850,160,Q.w,500);A_("RETIREMENT",760,980,100,Q.g,500);tag("CHHOONA NAHI!",760,1100,56,Q.r,qb(u,1.3));},
  jiBee:u=>{jrC(290,930,1.15,1,"BEECH",Q.b,.55,0);N_("₹6,000",760,850,160,Q.w,500);A_("SHAADI",760,990,100,Q.y,500);A_("YA GHAR",760,1110,100,Q.y,500);},
  jiJal:u=>{jrC(290,930,1.15,1,"JALDI",Q.o,.42,0);N_("₹6,000",760,850,160,Q.w,500);A_("FD YA SAVING",760,980,90,Q.o,500);tag("JALDI WAALA KHARCH",760,1090,44,Q.w,qb(u,1.5));},
  jiGoa:u=>{ci(810,760,90,Q.y);seaC(960,u);pt("M250,1040C240,900 260,800 300,720",null,30,"#8a5427");for(const[a,b]of[[-170,-20],[-120,-110],[130,-110],[170,0]])pt(`M300,720Q${300+a*.6},${700+b} ${300+a},${740+b*.4}`,null,30,Q.gd);N_("GOA",620,900,170,Q.w,360);tag("RETIREMENT SAFE",540,1180,60,Q.g,qb(u,1.3));},
  jiGol:u=>bigCz(u+.2,"TUMHARA PEHLA","GOAL?",Q.y,"GHAR, SHAADI, GOA...",Q.w,300),
  jiCom:u=>comCz(u,"PEHLA GOAL?"),
  jj4BH:u=>{fmC(290,900,1,1,"ITR","?",Q.b);N_("4",760,960,330,Q.r,300);A_("CHEEZEIN BADLI",760,1090,84,Q.w,520);},
  jjPuH:u=>{fmC(300,900,1,1,"PURAANA","ITR",Q.m);chk(300,900,110,qb(u,.5),0);A_("GALTI",780,880,160,Q.r,460);A_("PAKKI",780,1040,160,Q.r,460);},
  jjGaH:u=>{twoCz(u+.3,["GALTI","HO GAYI"],Q.r,["AB BHI","THEEK"],Q.gd,1.2);tag("ITR SUDHAAR SAKTE HO",540,1186,56,Q.y,qb(u,1.8));},
  jjFeH:u=>{calF(300,890,1.35,1,"1","JAN");A_("SUDHAARNE KI",780,870,90,Q.w,460);N_("FEES",780,1030,190,Q.r,460);},
  jj1Ti:u=>bigCz(u+.2,"1. GALTI SUDHAARNE KA","TIME BADHA",Q.g,null,null,190),
  jjMar:u=>{calF(300,870,1.25,1,"31","DEC");calF(780,870,1.25,qb(u,1.4),"31","MARCH");arrow(480,870,120,eo(qi(u,1,.4)));tag("PEHLE",300,1140,54,Q.m,1);tag("AB",780,1140,60,Q.g,qb(u,1.5));},
  jjJaM:u=>{["JAN","FEB","MAR"].forEach((a,i)=>grp(220+i*320,860,qb(u,i*.25),0,()=>{rr(-140,-130,280,260,34,Q.r);A_(a,0,0,110,"#fff",240);A_("FEES",0,90,64,Q.y,240);}));tag("FEES LAGEGI",540,1110,64,Q.y,qb(u,1));},
  jjFee:u=>{twoCz(u+.3,["₹5 LAKH TAK","₹1,000"],Q.o,["USSE OOPAR","₹5,000"],Q.r,2);tag("INCOME KE HISAAB SE",540,1186,54,Q.w,1);},
  jj121:u=>{fmC(190,880,.72,1,"15G","15G",Q.m,-.05);fmC(450,880,.72,1,"15H","15H",Q.m,.05);chk(190,880,70,qb(u,.9),0);chk(450,880,70,qb(u,1.2),0);fmC(820,880,1,qb(u,2.4),"FORM","121",Q.gd);tag("AB EK HI FORM",540,1186,58,Q.g,qb(u,2.5));},
  jjTds:u=>{A_("TAX BANTA HI NAHI?",540,760,110,Q.w,900);grp(540,940,qb(u,1),0,()=>{rr(-380,-100,760,200,40,Q.gd);A_("TDS RUKTA HAI",-50,36,100,"#fff",580);chk(300,0,54,1,1);});tag("FORM 121 SE",540,1140,58,Q.y,qb(u,1.4));},
  jjHra:u=>{man(260,1010+bob(u,5),.95,1,{});man(820,1010+bob(u,5,2,1),.95,1,{s:"#8a5427",h:"#C9C5B8"});nte(430+((u*130)%240),860,1.1,.1);tag("BETA",260,1190,46,Q.w,1);tag("PAPA",820,1190,46,Q.w,1);A_("HRA",540,760,130,Q.y,400);},
  jjRis:u=>{rr(110,690,860,410,30,Q.w);rr(110,690,860,100,30,Q.b);A_("HRA FORM",540,764,66,"#fff",700);rr(160,830,760,90,16,"#E9E6DB");A_("KIRAAYA: ₹15,000",540,892,58,Q.k,700);rr(160,950,760,110,16,Q.y);A_("RISHTA: "+(u>.9?"PITA":"____"),540,1026,70,Q.k,700);tag("YE BHI LIKHNA PADEGA",540,1180,54,Q.r,qb(u,1.5));},
  jj168:u=>{fmC(290,890,.95,1,"PEHLE","AIS",Q.m);arrow(490,890,110,eo(qi(u,.8,.4)));fmC(790,890,.95,qb(u,1.1),"AB FORM","168",Q.gd);tag("ITR SE PEHLE MILAO",540,1180,58,Q.y,qb(u,1.6));},
  jjLas:u=>{calF(300,900,1.35,1,"31","JULY");A_("LAST DATE",780,860,110,Q.w,460);N_("WAHI",780,1030,190,Q.g,460);tag("ITR-1 AUR ITR-2",540,1196,50,Q.y,qb(u,1.4));},
  jjKau:u=>{twoCz(u+.3,["ITR","KHUD"],Q.b,["ITR","CA SE"],Q.o,.9);tag("TUM KAISE BHARTE HO?",540,1186,56,Q.w,qb(u,1.1));},
  jjCom:u=>comCz(u,"KHUD YA CA?"),
  jkTrH:u=>{khC(290,930,.95,u);ktC(790,970,.85,u);A_("TRADING?",290,1140,84,Q.r,440);A_("INVESTING?",790,1140,84,Q.g,440);},
  jk91H:u=>{N_("91",540,990,380,Q.r,800);A_("100 MEIN SE",540,720,90,Q.w,900);tag("KHARGOSH HAARE",540,1150,64,Q.r,1);},
  jkFoH:u=>{N_("91 / 100",540,960,260,Q.r,900);A_("F&O TRADERS",540,730,100,Q.w,900);tag("LOG HAARE",540,1120,66,Q.r,qb(u,.6));},
  jkSeH:u=>{npC(300,900,1,1,["SEBI STUDY"]);A_("YE MAIN NAHI",780,870,90,Q.w,460);A_("SEBI KEHTI HAI",780,1010,90,Q.y,460);},
  jkKha:u=>{khC(300,920,1,u);["MINUTE","GHANTE","DIN"].forEach((a,i)=>grp(790,760+i*130,qb(u,.5+i*.3),0,()=>{rr(-190,-52,380,104,26,Q.r);A_(a,0,28,74,"#fff",340);}));tag("TRADER: FATAFAT",540,1186,58,Q.r,1);},
  jkKac:u=>{ktC(310,940,1,u);A_("SAAL",800,840,130,Q.w,420);A_("10 SAAL",800,1000,130,Q.g,420);tag("INVESTOR: AARAAM SE",540,1186,58,Q.g,1);},
  jkChK:u=>listCz(u,["TIME","SCREEN","PLAN"],Q.r,1,.45),
  jkSab:u=>{ktC(300,930,1,u);A_("BAS",790,830,100,Q.w,420);N_("SABAR",790,1000,190,Q.g,440);},
  jkSeb:u=>bigCz(u+.2,"AB SUNO","SEBI KA",Q.y,"ASLI NUMBER",Q.w,230),
  jk91:u=>{for(let i=0;i<100;i++){const k=qb(u,i*.012);ci(150+(i%20)*41,700+Math.floor(i/20)*62,17*Math.min(1,k),i<91?Q.r:Q.g);}N_("91% GHAATE MEIN",540,1130,120,Q.r,900);},
  jkGha:u=>{A_("KUL GHAATA",540,740,110,Q.w,900);N_("₹1 LAKH",540,920,210,Q.r,900);N_("CRORE+",540,1090,180,Q.r,900);tag("FY25, SEBI",540,1190,44,Q.m,1);},
  jkBur:u=>{A_("TRADING BURI?",540,780,140,Q.w,900);chk(540,980,110,qb(u,.9),0);tag("AISA NAHI HAI",540,1170,60,Q.g,qb(u,1.1));},
  jkBin:u=>{grp(540,900,1,.02*Math.sin(u*6),()=>{pt("M0,-230L250,190H-250Z",Q.y);N_("!",0,140,270,Q.k,200);});tag("BINA SEEKHE MAT KOODO",540,1170,60,Q.r,1);},
  jkPeh:u=>{[["1. INVESTING",Q.gd],["2. TRADING SEEKHO",Q.b]].forEach(([a,c],i)=>grp(540,800+i*210,qb(u,i*1.3-.1),0,()=>{rr(-430,-88,860,176,36,c);A_(a,0,34,96,"#fff",780);}));tag("DONO SAATH MEIN",540,1180,54,Q.y,qb(u,2));},
  jkKau:u=>{khC(290,930,.85,u);ktC(790,960,.78,u);A_("YA",540,960,90,Q.y,120);tag("TUM KAUN HO?",540,1180,64,Q.y,1);},
  jkCom:u=>comCz(u,"KACHHUA / KHARGOSH?"),
'''
j=s.index('\n};\n\nreturn function'); s=s[:j]+'\n'+N.strip('\n')+s[j:]; open('tools/patch_sc.js','w').write(s)
m=open('tools/moresfx.py').read().rstrip(); assert m.endswith('})')
n=re.findall(r'^  (j[hijk]\w+):',N,re.M); D={}; W=[(0,'quick_whoosh',.5),(.5,'pop',.55)]
for k in n: D[k]=[(0,'pop',.6)] if k.endswith('Com') else ([(0,'deep_whoosh',.5),(.3,'pop',.5)] if k.endswith('H') else W)
D.update({'jhNef':[(0,'deep_whoosh',.6),(1,'pop',.5)],'jhImp':[(0,'riser',.4),(1,'pop',.5)],'jhRtg':[(0,'deep_whoosh',.6)],'jhUpi':[(0,'click',.6),(.4,'right',.45)],'jhBal':[(0,'sad',.4)],'jhNac':[(0,'click',.5),(.5,'cash_register',.5)],'jh3LH':[(0,'cash_register',.5),(.9,'click',.5)],'jiSha':[(0,'magic_reveal',.45)],'jiToo':[(0,'sad',.4)],'ji18':[(0,'cash_register',.5)],'jiGoa':[(0,'swish_zoom',.5),(1.3,'right',.4)],'ji25H':[(0,'pop',.5),(1.3,'sad',.4)],'jjFee':[(0,'quick_whoosh',.5),(2,'cash_register',.5)],'jj121':[(0,'quick_whoosh',.5),(.9,'click',.5),(1.2,'click',.5),(2.4,'magic_reveal',.45)],'jjTds':[(0,'quick_whoosh',.5),(1,'right',.45)],'jk91':[(0,'riser',.35),(1.2,'sad',.35)],'jkGha':[(0,'deep_whoosh',.5),(.5,'sad',.35)],'jkKha':[(0,'swish_zoom',.5)]})
open('tools/moresfx.py','w').write(m[:-2]+', '+repr(D)[1:-1]+'})\n'); print(len(n),'scenes')
