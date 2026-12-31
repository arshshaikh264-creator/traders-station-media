// TS 120 M: ITR after 31 December. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,cuffs,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs');
const pill=(x,y,q,a,f,z=80)=>g(x,y,1,q,r(-a.length*z*.31-30,-z*.72,a.length*z*.62+60,z*1.42,24,f),t(a,0,z*.33,z,f==R||f==BL?W:K));
const cal=(x,y,s,q,m,n)=>g(x,y,s,q,r(-150,-150,300,310,30,W),p('M-150,-60V-120Q-150,-150 -120,-150H120Q150,-150 150,-120V-60Z',R),r(-90,-180,24,60,10,'#CFD6E4',8),r(66,-180,24,60,10,'#CFD6E4',8),t(m,0,-80,62,W),t(n,0,108,170,K));
const itr=(x,y,s,q,a,f)=>g(x,y,s,q,p('M-160,-220H90L160,-150V220H-160Z',CR),t('ITR',-20,-110,110,K),...[0,1,2].map(i=>r(-110,-60+i*52,[220,170,200][i],18,9,'#CDBF98',0)),a?g(0,130,1,-9,r(-a.length*24-26,-50,a.length*48+52,96,18,f),t(a,0,30,80,f==R?W:K)):'');
const env=(x,y,s,q)=>g(x,y,s,q,r(-170,-115,340,230,24,W),p('M-165,-100L0,30L165,-100','none',13),c(150,-105,44,G),t('+',150,-80,76,K));
const card=(x,y,s,q,a,b,f)=>g(x,y,s,q,r(-210,-130,420,260,30,f),t(a,0,-46,54,f==R||f==BL?W:K),t(b,0,72,118,f==R||f==BL?W:K));
exports.S=[
{h:['31 DECEMBER','NIKAL GAYI?',R,BG.r],d:u=>cal(300,960,1.35,3*sn(u*3),'DEC','31')+pop(u,.5,300,1000,X(0,0,1.3))+emo(u+.5,790,1170,.9,'shock')},
{h:['AB 1 GALTI','₹5,000 KI!',R,BG.r],d:u=>itr(300,960,1.05,3*sn(u*3),'GALTI',R)+emo(u,790,1170,.9,'dukh')+fly(u,.1,760,1050,420,820,9,230)},
{h:['PAR ABHI BHI','2 KAAM BAAKI!',G,BG.g],d:u=>emo(u,540,1190,.86,'idea')+pop(u,.1,250,860,g(0,0,1,-5+2*sn(u*4),r(-150,-110,300,220,28,Y),t('ITR',0,42,120,K)))+pop(u,.4,830,860,g(0,0,1,5+2*sn(u*4+1),r(-150,-110,300,220,28,B),t('EMAIL',0,30,88,K)))},
{h:['KAAM NUMBER 1','ITR',Y,BG.b],d:u=>burst(540,1000,0,Y,4,300+8*sn(u*6),36)+burst(540,1000,180,Y,4,300+8*sn(u*6),36)+itr(540,1000,1.25*Math.max(.86,eo((u+.4)/.4)),2.5*sn(u*3),'',Y)+num(330,770,1.1,1,Y)},
{h:['RETURN BHAR DIYA','PAR GALTI?',Y,BG.y],d:u=>itr(300,960,1.08,3*sn(u*3),u<1.2?'BHARA':'GALTI',u<1.2?GR:R)+emo(u<1.2?u:u-1.2,790,1170,.9,u<1.2?'khush':'confuse')},
{h:['REVISED RETURN','31 MARCH TAK',G,BG.g],d:u=>cal(310,970,1.35,3*sn(u*3),'MARCH','31')+pop(u,.6,450,1130,OK(0,0,.9))+emo(u,790,1170,.9,'khush')},
{h:['LEKIN AB YE','FREE NAHI!',R,BG.r],d:u=>card(300,860,1,-3,'31 DEC TAK','₹0',GR)+pop(u,.5,300,1150,card(0,0,1,3,'1 JAN SE','FEE',R))+emo(u,790,1170,.9,'shock')},
{h:['INCOME ₹5 LAKH TAK','FEE ₹1,000',Y,BG.b],d:u=>man(u,790,1150,.96,'smile',B,'#2D93CC','none')+g(310,940,1,-4+2*sn(u*3),r(-210,-120,420,240,34,Y),t('₹1,000',0,42,120,K))+coin(200,1170,.9)+coin(330,1200,.8)},
{h:['₹5 LAKH SE UPAR','SEEDHE ₹5,000!',R,BG.r],d:u=>emo(u,790,1170,.9,'gussa')+g(310,940,1+.03*sn(u*9),-4+2*sn(u*3),r(-215,-130,430,260,34,R),t('₹5,000',0,46,128,W))+[0,1,2].map(i=>note(200+i*110,1180-i*16,.8,-10+i*10)).join('')},
{h:['RETURN BHARA','HI NAHI?',R,BG.y],d:u=>itr(300,960,1.08,3*sn(u*3),'KHAALI',R)+emo(u,790,1170,.9,'confuse')},
{h:['AB BACHA HAI SIRF','UPDATED RETURN',Y,BG.b],d:u=>burst(540,960,0,Y,4,400+8*sn(u*6),34)+burst(540,960,180,Y,4,400+8*sn(u*6),34)+g(540,960,Math.max(.86,eo((u+.4)/.4)),2*sn(u*3),r(-350,-170,700,340,44,BL),t('ITR-U',0,34,220,W),t('UPDATED RETURN',0,122,66,Y))},
{h:['EXTRA TAX','25% SE SHURU!',R,BG.r],d:u=>wh((25*eo(cl(u/.8))).toFixed(0)+'%',310,1010,250,Y,-4)+emo(u,790,1170,.9,'darr')+fly(u,.4,760,1080,320,1160,8,120)},
{h:['AUR REFUND?','WO BHI NAHI!',R,BG.r],d:u=>S2.bag(300,1010,1.15,3*sn(u*3),'₹')+pop(u,.5,300,1000,X(0,0,1.5))+emo(u,790,1170,.9,'dukh')},
{h:['KAAM NUMBER 2','EMAIL JODO',G,BG.b],d:u=>burst(540,1000,0,G,4,340+8*sn(u*6),36)+burst(540,1000,180,G,4,340+8*sn(u*6),36)+env(540,1000,1.5*Math.max(.86,eo((u+.4)/.4)),2.5*sn(u*3))+num(270,790,1.1,2,Y)},
{h:['₹500 TAK KA PAYMENT','SMS ZAROORI NAHI!',R,BG.r],d:u=>phone(310,1000,1.1,-4,r(-145,-210,290,120,20,'#DDE6F5',6),t('₹200 KATE',0,-132,54,K),r(-145,-50,290,190,20,'#fff',6),t('SMS',0,34,90,'#9AA3B5'),t('0',0,120,90,R))+emo(u,800,1170,.88,u<2?'confuse':'shock')},
{h:['EMAIL JUDA HAI TOH','HAR KHABAR AAYEGI',G,BG.g],d:u=>phone(310,1000,1.1,-4,...['₹40','₹200','₹350'].map((a,i)=>pop(u,.2+i*.45,0,-150+i*130,g(0,0,1,0,r(-145,-52,290,104,18,'#DDFBE3',6),r(-125,-26,66,48,8,BL,6),t(a,40,24,68,K)))))+emo(u,800,1170,.88,'khush')},
{h:['TUMNE ITR BHARA','YA BHOOL GAYE?',Y,BG.b],d:u=>pop(u,.1,280,880,pill(0,0,-5,'BHAR DIYA',GR,70))+pop(u,.4,800,880,pill(0,0,5,'BHOOL GAYA',R,64))+emo(u,540,1200,.84,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'BHAR DIYA!','BHOOL GAYA!')},
{h:['PAISE KI KHABAR?','FOLLOW KARO!',G,BG.g],d:u=>rain(u,6,700,1500,.2)+emo(u,540,1100,1.05,'khush')+g(540,1235+sn(u*5)*8,1+.04*sn(u*8),0,r(-250,-64,500,128,64,G),t('+ FOLLOW',0,32,94,K))}
];
