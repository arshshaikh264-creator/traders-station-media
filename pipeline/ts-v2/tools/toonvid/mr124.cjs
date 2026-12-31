// arshad r124 M: Fed minutes and the home loan EMI. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,coin,K,sn,pop,man,fly,S2,Y,R,G,GR,BL,W,CR,BG}=Z;
const {bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,slip}=require('./h3.cjs'),{fol}=require('./mrkit.cjs');
const bank=(x,y,s,a,f=CR)=>g(x,y,s,0,p('M-230,-80L0,-210L230,-80Z',f),r(-230,-84,460,50,6,f),...[-170,-70,30,130].map(q=>r(q,-34,42,180,6,W)),r(-250,146,500,44,8,f),t(a,0,-106,76,K));
const house=(x,y,s)=>g(x,y,s,0,r(-150,-60,300,260,10,'#F2B765'),p('M-200,-40L0,-220L200,-40Z',R),r(-40,70,80,130,8,'#8A4B22'),r(-118,-10,64,64,6,'#FFE97A',7),r(54,-10,64,64,6,'#FFE97A',7));
const emi=(x,y,s,q,a,b,f)=>g(x,y,s,q,r(-220,-150,440,300,34,f),t(a,0,-50,72,W),t(b,0,82,Math.min(118,400/(b.length*.6)),W));
exports.S=[
{h:['MEHENGAI KAABU MEIN?','2029 MEIN!',Y,BG.b],d:u=>g(280,930,1.15,-5,r(-190,-170,380,340,30,CR),r(-190,-170,380,100,30,R),t('KAB?',0,-98,64,W),t('2029',0,80,150,K))+emo(u+.5,790,1180,.95,'shock')},
{h:['YE ANDAAZA HAI','AMERICA KE BANK KA',Y,BG.b],d:u=>bank(310,990,1.05,'FED')+man(u,800,1180,.9,'smile','#4B5263','#363C4A','none')},
{h:['ASAR AA SAKTA HAI','TUMHARI EMI PAR',R,BG.r],d:u=>house(290,920,1.05)+pop(u,.4,290,1200,pill(0,0,-4,'EMI ?',R,80))+emo(u,790,1190,.92,'darr')},
{h:['DECEMBER MEETING KA','RECORD AAYA',Y,BG.b],d:u=>slip(330,960,1.12,-4+2*sn(u*2),'FED',t('DECEMBER',0,-50,52,K),r(-140,-6,280,16,8,'#B9C4D8',0),r(-140,34,220,16,8,'#B9C4D8',0),r(-140,74,260,16,8,'#B9C4D8',0))+emo(u,810,1190,.86,'idea')},
{h:['LAGBHAG SABNE MAANA','RATE AUR BADH SAKTE',R,BG.r],d:u=>[0,1,2].map(i=>man(u,220+i*320,1210,.62,'smile',['#4B5263','#7A5BD0',BL][i],['#363C4A','#5A3FA8','#1F55C0'][i],'none',i)+pop(u,.1+i*.15,220+i*320,850,g(0,sn(u*4+i)*8,1,0,p('M0,-90L80,10H34V80H-34V10H-80Z',R)))).join('')},
{h:['WAHAN RATE BADHE TOH','DOLLAR MAZBOOT',G,BG.g],d:u=>g(320,970,1.3+.03*sn(u*6),-4,r(-190,-100,380,200,16,'#7BE07A'),r(-168,-78,336,156,8,'none',5,'#2E9B3B'),c(0,0,62,'#B9F2A8',5,'#2E9B3B'),t('$',0,36,110,'#0d4d1c'))+emo(u,820,1200,.82,'lalach')},
{h:['AUR DABAAV AATA HAI','RUPAYE PAR',R,BG.r],d:u=>g(290,830+10*sn(u*9),1,0,r(-190,-90,380,130,20,'#5b6475'),t('$',0,16,110,W))+g(290,1090,1.9,0,`<g transform="scale(1.12,${.8+.05*sn(u*9)})">`+coin(0,0,1.2)+'</g>')+emo(u,800,1190,.9,'dukh')},
{h:['RBI KA REPO RATE','AB 6%',Y,BG.y],d:u=>bank(310,1000,1.05,'RBI')+pop(u,.9,800,1000,g(0,0,1+.05*sn(u*7),5,c(0,0,170,Y),t('6%',0,60,180,K)))},
{h:['LOAN LO ₹50 LAKH','20 SAAL KA',Y,BG.b],d:u=>house(290,920,1.05)+pop(u,.2,290,1200,pill(0,0,-3,'₹50 LAKH',GR,74))+emo(u,800,1190,.9,'khush')},
{h:['8% PAR EMI','₹41,800',G,BG.g],d:u=>emi(540,980,1.45,-3+1.5*sn(u*3),'8% PAR','₹41,800',GR)},
{h:['9.25% PAR EMI','₹45,800',R,BG.r],d:u=>emi(280,860,.9,-4,'8% PAR','₹41,800',GR)+pop(u,.3,740,1110,emi(0,0,1.15,4+1.5*sn(u*3),'9.25% PAR','₹45,800',R))},
{h:['YAANI HAR MAHINE','₹4,000 ZYADA',R,BG.r],d:u=>fly(u%1.6,0,760,1100,220,860,5,160)+emo(u,740,1190,.95,'dukh')+g(250,960,1,-6,r(-180,-110,360,220,34,R),t('+₹4,000',0,30,84,W))},
{h:['PAR YE ABHI','PAKKA NAHI HAI',G,BG.g],d:u=>emo(u,540,1140,1.02,'khush')},
{h:['RBI KA AGLA FAISLA','5 FEBRUARY',Y,BG.b],d:u=>S2.cal(310,980,1.4,-4+2*sn(u*3),'FEB','5')+emo(u,820,1200,.82,'idea')},
{h:['TUMHARA LOAN','KITNE % PAR?',Y,BG.y],d:u=>house(290,990,1.1)+emo(u,790,1190,.92,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'8.5% PAR','9% PAR')},
{h:['AISA HISAAB SAMJHO','FOLLOW KARO!',G,BG.g],d:fol}];
