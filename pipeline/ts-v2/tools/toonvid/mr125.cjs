// arshad r125 M: gold, ten years of zero return? Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,K,sn,eo,pop,man,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill}=require('./h3.cjs'),{fol}=require('./mrkit.cjs'),{board,line,arr,tile}=require('./tkit.cjs');
const bar=(x,y,s,q=0,a='GOLD')=>g(x,y,s,q,p('M-170,-50L-130,-100H170L130,-50Z','#FFE58A'),p('M130,-50L170,-100V10L130,60Z','#C98500'),r(-170,-50,300,110,8,Y),t(a,-20,24,66,'#7A5600'));
const clock=(u,x,y,s)=>g(x,y,s,0,c(0,0,190,W,14),...Array.from({length:12},(_,i)=>g(0,0,1,i*30,r(-7,-172,14,34,6,K,0))),g(0,0,1,u*160,r(-9,-120,18,130,9,R,6)),g(0,0,1,u*20+60,r(-11,-84,22,94,9,BL,6)),c(0,0,18,K,0));
const A80=[850,600,500,380,420,330,300,255],A11=[1000,1920,1700,1250,1180,1046],A26=[2600,3900,5586,4600,3425,3597];
const ch=(u,a,f,d=1.2)=>board(368,920,1.02,0,line(u,a,-250,-140,500,280,f,d));
const flag=(x,y,s)=>g(x,y,s,0,r(-170,-170,20,420,8,'#C9D3DE'),r(-150,-165,330,75,4,'#FF9933'),r(-150,-90,330,75,4,W),r(-150,-15,330,75,4,'#138808'),c(15,-52,30,'none',5,'#1a3fa0'));
exports.S=[
{h:['GOLD: AGLE 10 SAAL','ZERO RETURN?',R,BG.r],d:u=>bar(300,880,1.25,-4)+g(300,1130,1,-3,r(-200,-110,400,220,34,R),t('0%',0,62,180,W))+emo(u+.5,800,1180,.95,'shock')},
{h:['YE MAIN NAHI, EK','CHART KEH RAHA HAI',Y,BG.b],d:u=>ch(u,[255,500,1900,1100,2000,5586,3597],Y,1)+man(u,800,1210,.8,'smile',B,'#2D93CC','point')},
{h:['PAR CHHOOT GAYI','INDIA WALI BAAT',G,BG.g],d:u=>flag(300,980,1.15)+emo(u,800,1190,.92,'idea')},
{h:['1980 MEIN GOLD','$850',Y,BG.y],d:u=>bar(310,900,1.3,-4)+pop(u,.3,310,1140,pill(0,0,-3,'$850',W,110))+emo(u,800,1190,.92,'khush')},
{h:['PHIR 21 SAAL MEIN','70% GIR GAYA',R,BG.r],d:u=>ch(u,A80,R)+pop(u,1,330,1220,pill(0,0,-3,'-70%',R,96))+emo(u,820,1210,.82,'shock')},
{h:['USI BHAAV PAR AANE MEIN','28 SAAL!',R,BG.r],d:u=>clock(u,300,980,1.15)+g(800,1190,.9,0,Z.dada(u,0,0,1,'worried'))},
{h:['PHIR 2011 KA TOP','$1,920',Y,BG.b],d:u=>bar(310,900,1.3,-4)+pop(u,.3,310,1140,pill(0,0,-3,'$1,920',W,96))+emo(u,800,1190,.92,'lalach')},
{h:['4 SAAL MEIN','45% NEECHE',R,BG.r],d:u=>ch(u,A11,R)+pop(u,.9,330,1220,pill(0,0,-3,'-45%',R,96))+emo(u,820,1210,.82,'darr')},
{h:['WAPSI MEIN','KAREEB 9 SAAL',Y,BG.b],d:u=>clock(u,300,980,1.15)+emo(u,800,1190,.92,'dukh')},
{h:['AB 2026 KA TOP','$5,500 KE PAAR',G,BG.g],d:u=>burst(300,960,0,Y,14,240+10*sn(u*8),36)+bar(310,960,1.25,-4)+emo(u,800,1190,.92,'lalach')},
{h:['SAAL KHATAM HOTE HOTE','36% NEECHE',R,BG.r],d:u=>ch(u,A26,R)+pop(u,1,330,1220,pill(0,0,-3,'-36%',R,96))+emo(u,820,1210,.82,'shock')},
{h:['PAR RUKO! INDIA MEIN','RUPAYA BHI GIRTA HAI',Y,BG.y],d:u=>tile(290,830,1,-4,'$1 (1980)','₹8',GR)+arr(290,1010,.6,Y,90)+tile(290,1180,1,4,'$1 (AB)','ZYADA ₹',R)+emo(u,800,1190,.9,'confuse')},
{h:['1980 MEIN 10 GRAM','₹1,330',Y,BG.b],d:u=>bar(310,900,1.3,-4,'10 GRAM')+pop(u,.3,310,1140,pill(0,0,-3,'₹1,330',W,96))+g(810,1190,.9,0,Z.dadi(u,0,0,1,'smile'))},
{h:['2000 MEIN','₹4,400',G,BG.g],d:u=>bar(310,900,1.3,-4,'10 GRAM')+pop(u,.3,310,1140,pill(0,0,-3,'₹4,400',GR,96))+g(810,1190,.9,0,Z.dadi(u,0,0,1,'happy'))},
{h:['DOLLAR MEIN GHAATA','₹ MEIN 3 GUNA+',G,BG.g],d:u=>tile(290,850,1.05,-4,'DOLLAR','-66%',R)+pop(u,.9,290,1150,tile(0,0,1.05,4,'RUPAYA','3X +',GR))+emo(u,800,1190,.92,'khush')},
{h:['TOH ZERO RETURN','PAKKA NAHI HAI',G,BG.g],d:u=>emo(u,540,1140,1.02,'khush')},
{h:['TOP PAR KHAREEDA TOH','INTEZAAR LAMBA',R,BG.r],d:u=>clock(u,300,980,1.15)+emo(u,800,1190,.92,'darr')},
{h:['TUMNE GOLD','KIS BHAAV PAR LIYA?',Y,BG.y],d:u=>bar(290,1000,1.2,-4)+emo(u,790,1190,.92,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'₹50K PAR','₹1.2 LAKH')},
{h:['AISA HISAAB SAMJHO','FOLLOW KARO!',G,BG.g],d:fol}];
