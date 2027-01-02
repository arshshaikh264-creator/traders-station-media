s=open('tools/patch_sc.js').read(); assert 'jfWhH' not in s
H=r'''
// TS 133, 134
const shC=(X,Y,s,k=1,u=0)=>grp(X,Y+Math.sin(u*2.4)*6,s*k,Math.sin(u*1.8)*.02,()=>{pt("M-330,40H330L270,170H-280Z",Q.r);rr(-330,20,660,34,8,Q.w);for(let i=0;i<4;i++)rr(-250+i*104,-50,90,72,20,[Q.y,Q.w,Q.y,Q.w][i]);rr(180,-150,110,172,10,Q.w);rr(196,-128,78,34,6,Q.b);rr(212,-196,40,48,6,Q.o);});
const seaC=(Y,u)=>{for(let i=0;i<3;i++){let d="M60,"+(Y+i*44);for(let j=0;j<12;j++)d+=`q40,${(j%2?24:-24)*(1+.2*Math.sin(u*2+i))} 80,0`;pt(d,null,14,i?Q.bd:Q.b);}};
const bmC=(X,Y,s,r)=>grp(X,Y,s,r,()=>{pt("M0,210C-70,150 -80,40 -70,-90H70C80,40 70,150 0,210Z","#5E6B3A");pt("M-70,-90L-120,-200H120L70,-90Z","#4A5530");rr(-74,-20,148,26,0,Q.y);A_("MOAB",0,70,58,"#fff",130);});
const mtC=(X,Y,s)=>grp(X,Y,s,0,()=>{pt("M-420,200L-170,-180L-60,-40L90,-240L420,200Z","#6B6456");pt("M90,-240L30,-160L96,-120L140,-176Z",Q.w);pt("M-170,-180L-212,-116L-150,-96L-116,-112Z",Q.w);pt("M-90,200V110Q0,30 90,110V200Z","#1a1713");});
const blC=(X,Y,s,c=Q.w)=>grp(X,Y,s,0,()=>{rr(-170,-220,340,440,10,c);for(let i=0;i<12;i++)rr(-136+(i%3)*100,-184+Math.floor(i/3)*84,70,54,6,i%4==1?Q.y:"#33415e");rr(-40,150,80,70,6,Q.k);});
const aimC=(X,Y,r,u)=>{const z=r*(1+.05*Math.sin(u*6));arc(X,Y,z,14,0,7,Q.r);pt(`M${X-z-40},${Y}H${X-z+50}M${X+z-50},${Y}H${X+z+40}M${X},${Y-z-40}V${Y-z+50}M${X},${Y+z-50}V${Y+z+40}`,null,14,Q.r);};
const clkC=(X,Y,s,k,a,c=Q.y,z=300)=>grp(X,Y,s*k,0,()=>{rr(-420,-170,840,340,50,"#26261f");rr(-396,-146,792,292,36,"#0d0d0a");N_(a,0,z*.34,z,c,720);});
const drC=(X,Y,s,k,a="$90")=>grp(X,Y,s*k,0,()=>{rr(-140,-190,280,380,30,Q.b);for(const y of[-190,-70,56,166])rr(-152,y,304,26,10,Q.bd);A_(a,0,50,120,"#fff",250);});
'''
i=s.index('const SC = {'); s=s[:i]+H.strip('\n')+'\n'+s[i:]
N=r'''
  jfWhH:u=>{man(300,1000+bob(u,5),1,1,{s:"#3c4257",h:"#4a4a45",sk:1,m:"sad"});grp(300,870,1,0,()=>{rr(-130,-150,260,250,30,"#26261f");N_("?",0,70,230,Q.y);});A_("PAKKA",790,830,150,Q.w,440);A_("NAHI PATA",790,980,130,Q.r,440);tag("KHABAR 2 JAN 2027 TAK",540,1186,52,Q.y,1);},
  jfMoH:u=>{calF(300,900,1.35,1,"4","MONDAY");A_("ASLI",790,830,150,Q.w,440);A_("JHATKA",790,980,150,Q.r,440);tag("SUBAH 9:15 BAJE",540,1186,58,Q.y,1);},
  jfOfH:u=>{calF(300,880,1.25,1,"2","SAT");calF(780,880,1.25,1,"3","SUN");tag("MARKET BAND",300,1120,50,Q.r,1);tag("JUNG CHAALU",780,1120,50,Q.o,qb(u,1.2));},
  jfRaa:u=>{ci(840,760,90,Q.y);ci(880,735,80,"#121210");N_("3",300,1080,520,Q.r,360);A_("BADE",760,960,150,Q.w,440);A_("NISHAANE",760,1090,120,Q.y,460);tag("EK HI RAAT MEIN",540,1196,54,Q.w,qb(u,.3));},
  jfFar:u=>{seaC(1040,u);grp(540,1030,1,0,()=>{pt("M-300,40Q-200,-70 0,-60Q220,-70 300,40Z","#C9A45C");});const f=eo(qi(u,.1,1.3));if(f<1)bmC(540,640+300*f,.8,Math.PI*0);else for(const[a,r,c]of[[0,150,Q.r],[0,104,Q.o],[0,58,Q.y]])ci(540,920,r*(1+.05*Math.sin(u*14)),c);tag("FARSI ISLAND",540,1190,60,Q.y,1);},
  jfFor:u=>{mtC(540,960,1.05);tag("NUCLEAR SITE",540,1080,42,Q.y,qb(u,1.2));tag("FORDOW: PAHAAD KE NEECHE",540,1190,54,Q.w,qb(u,-.1));},
  jfMas:u=>{blC(540,910,1.02);aimC(540,900,190-40*eo(qi(u,0,.8)),u);tag("MASHHAD",540,1190,62,Q.r,1);},
  jfBac:u=>{twoCz(u+.3,["BACHE?","? ?"],Q.gd,["NAHI?","? ?"],Q.r,.5);tag("PAKKI KHABAR NAHI",540,1186,58,Q.y,qb(u,.9));},
  jfPai:u=>bigCz(u+.2,"AB","PAISE",Q.g,"KI BAAT",Q.y,330),
  jfTel:u=>{drC(280,900,1,1);const f=lnCz(u+.2,[3,3.4,3,2.6,2.2,6.2,8.6],480,690,520,360,Q.g,1.5);N_("+7%",760,1170,150,Q.y,400);tag("THURSDAY",280,1180,46,Q.w,1);},
  jfBaa:u=>{[["31 DEC","TEL BAND HUA",Q.b],["1-2 JAN","HAMLA",Q.r]].forEach(([a,b,c],i)=>grp(540,780+i*230,qb(u,i*.7-.1),0,()=>{rr(-420,-96,840,192,34,c);A_(a,-400+40,30,84,"#fff",320,"left");A_(b,390,30,84,"#fff",400,"right");}));arrow(540,880,1,0);},
  jfAbh:u=>{A_("BHAAV MEIN ASAR",540,740,110,Q.w,900);rr(100,830,880,150,40,Q.d2);rr(100,830,880*(.12+.03*Math.sin(u*5)),150,40,Q.r);N_("ABHI NAHI AAYA",540,1110,130,Q.y,900);},
  jf90:u=>{for(let i=0;i<10;i++)grp(170+(i%5)*185,780+Math.floor(i/5)*220,qb(u,i*.07-.1),0,()=>{rr(-62,-86,124,172,18,i<9?Q.r:Q.gd);rr(-68,-30,136,14,6,"#00000044");rr(-68,30,136,14,6,"#00000044");});tag("10 MEIN SE 9 BAAHAR SE",540,1186,56,Q.y,qb(u,.8));},
  jfDar:u=>{["KHABAR 1","KHABAR 2"].forEach((a,i)=>grp(300+i*480,830,qb(u,i*.5+.2),i?.04:-.04,()=>{rr(-200,-140,400,280,28,Q.w);A_(a,0,-60,70,Q.k,350);rr(-160,-20,320,22,8,"#CFCBBC");rr(-160,24,260,22,8,"#CFCBBC");chk(150,100,44,1);}));tag("PEHLE CHECK, PHIR FAISLA",540,1120,58,Q.g,qb(u,1.2));},
  jfKai:u=>{calF(540,840,1.1,1,"4","MONDAY");tag("OOPAR?",280,1110,70,Q.gd,qb(u,.2));tag("YA NEECHE?",760,1110,70,Q.r,qb(u,.6));},
  jfCom:u=>comCz(u,"OOPAR YA NEECHE?"),
  jg4H:u=>{clkC(540,830,1,1,"4 GHANTE",Q.y,190);A_("PEHLE ISHAARA",540,1100,130,Q.w,900);tag("MONDAY, 4 JAN",540,1196,50,Q.g,1);},
  jgKaH:u=>{N_("?",300,1100,480,Q.y,300);A_("DEKHNA",780,880,150,Q.w,440);A_("KAHAN HAI",780,1030,130,Q.g,440);},
  jgAlH:u=>{clkC(540,880+Math.sin(u*40)*5,1,1,"4:30",Q.y,300);tag("SUBAH KA ALARM",540,1160,64,Q.r,1);},
  jgNiH:u=>{const f=lnCz(u+.3,[6,7,6.4,5,5.6,3.8,4.4],110,700,860,330,Q.y,1.2);tag("NIFTY KA PEHLA ISHAARA",540,1180,58,Q.g,1);},
  jgAak:u=>{["4:30","5:15","9:00","? ? ?"].forEach((a,i)=>grp(300+(i%2)*480,770+Math.floor(i/2)*230,qb(u,i*.1-.1),0,()=>{rr(-215,-98,430,196,34,i==3?Q.r:Q.d2);N_(a,0,44,130,i==3?"#fff":Q.y,390);}));tag("4 ISHAARE",540,1186,58,Q.w,qb(u,.5));},
  jgTel:u=>{clkC(540,800,.86,1,"4:30",Q.y,300);drC(300,1080,.52,1,"TEL");A_("KACHCHA TEL",700,1120,120,Q.w,520);},
  jgNin:u=>{N_("$90",540,980,360,Q.g,900);tag("THURSDAY KA BAND BHAAV",540,1130,58,Q.w,qb(u,.3));},
  jgDab:u=>{drC(280,890,1,1,"TEL");arrow(450,890,110,eo(qi(u,.8,.4)),Q.w);const f=lnCz(Math.max(.05,u-.9),[8,7.6,7.8,6,5,3.4,2],600,720,390,330,Q.r,1.2);tag("MARKET PAR DABAAV",540,1180,60,Q.r,qb(u,1.4));},
  jgGif:u=>{clkC(540,830,.92,1,"5:15",Q.c,300);A_("GIFT NIFTY",540,1130,160,Q.w,900);},
  jgBat:u=>{A_("NIFTY",250,760,120,Q.w,330);x.setLineDash([26,18]);pt("M90,900H990",null,8,Q.m);x.setLineDash([]);tag("KAL KA BAND",250,960,44,Q.m,1);const q=.5+.5*Math.sin(u*2.6);ci(760,1090-330*q,46,q>.58?Q.g:Q.r);N_("?",760,1120-330*q,70,Q.k);tag("KAHAN KHULEGA?",540,1186,58,Q.y,qb(u,.4));},
  jgGua:u=>{["ISHAARA","GUARANTEE"].forEach((a,i)=>grp(540,790+i*210,qb(u,i*.9),0,()=>{rr(-410,-88,820,176,34,i?Q.r:Q.gd);A_(a,-60,40,120,"#fff",600);chk(330,0,56,1,!i);}));},
  jgPre:u=>{clkC(540,800,.9,1,"9:00",Q.o,300);A_("PRE-OPEN",540,1080,150,Q.w,900);tag("BHAAV BANTA HAI",540,1190,52,Q.y,qb(u,.9));},
  jgOpe:u=>{clkC(540,830,1,1,"9:15",Q.g,300);A_("MARKET KHULA!",540,1130,150,Q.w,900);},
  jgBho:u=>bigCz(u+.2,"ISHAARA NO.","4",Q.r,"JO LOG BHOOL JAATE HAIN",Q.y,360),
  jg15:u=>{arc(300,890,180,34,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,u/3.6),Q.y);N_("15",300,960,210,Q.w,300);A_("MINUTE",780,800,130,Q.w,440);A_("SIRF",780,940,130,Q.y,440);A_("DEKHO",780,1080,150,Q.g,440);tag("BHAAV TEZ UCHHALTA HAI",540,1196,50,Q.r,qb(u,1.4));},
  jg4Q:u=>{[["1. TEL","4:30"],["2. GIFT NIFTY","5:15"],["3. PRE-OPEN","9:00"],["4. PEHLE 15 MIN","9:15"]].forEach(([a,b],i)=>grp(540,700+i*122,qb(u,i*.13-.1),0,()=>{const c=[Q.o,Q.b,Q.p,Q.gd][i];rr(-430,-52,860,104,26,c);A_(a,-395,28,74,ink(c),500,"left");A_(b,395,28,74,ink(c),220,"right");}));tag("KAUN SA DEKHTE HO?",540,1196,52,Q.y,qb(u,.6));},
  jgCom:u=>comCz(u,"1, 2, 3 YA 4?"),
'''
j=s.index('\n};\n\nreturn function'); s=s[:j]+'\n'+N.strip('\n')+s[j:]; open('tools/patch_sc.js','w').write(s)
m=open('tools/moresfx.py').read().rstrip(); assert m.endswith('})')
import re
n=re.findall(r'^  (j[fg]\w+):',N,re.M); D={}
W=[(0,'quick_whoosh',.5),(.5,'pop',.55)]
for k in n: D[k]=[(0,'pop',.6)] if k.endswith('Com') else ([(0,'deep_whoosh',.5),(.3,'pop',.5)] if k.endswith('H') else W)
D.update({'jfFar':[(0,'swish_zoom',.5),(1.3,'deep_whoosh',.7)],'jfMas':[(0,'riser',.35)],'jfTel':[(0,'quick_whoosh',.5),(1.2,'cash_register',.5)],'jgTel':[(0,'click',.6)],'jgGif':[(0,'click',.6),(.4,'pop',.5)],'jgPre':[(0,'click',.6),(.4,'pop',.5)],'jgOpe':[(0,'magic_reveal',.45)],'jgGua':[(0,'right',.4),(.9,'deep_whoosh',.5)],'jfDar':[(.2,'pop',.5),(.7,'pop',.5),(1.2,'right',.4)],'jgDab':[(0,'quick_whoosh',.5),(1,'sad',.35)]})
m=m[:-2]+', '+repr(D)[1:-1]+'})\n'; open('tools/moresfx.py','w').write(m); print(len(n),'scenes')
