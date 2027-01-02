// TS 137 M: four ITR changes
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,dada,X,OK,phone,fly,rain,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,num,scale}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,cal,arr,fol,board,line,list,ink}=require('./tkit.cjs'),{train,rocket,truck,kachhua,khargosh,jar,form}=require('./pkit.cjs');
exports.S=[
{h:['ITR BHARTE HO?','4 CHEEZEIN BADLI!',R,BG.r],d:u=>form(290,960,1.15,-4,'ITR','2027',R)+emo(u+.5,820,1190,.92,'shock')},
{h:['PURAANA TAREEKA?','GALTI PAKKI!',R,BG.r],d:u=>form(290,960,1.15,3,'PURAANA','ITR','#8FA0B5')+pop(u,.5,290,960,X(0,0,1.7))+emo(u,820,1190,.92,'darr')},
{h:['1. GALTI SUDHAARNE KA','TIME BADH GAYA',G,BG.g],d:u=>g(290,960,1.1,0,c(0,0,180,W),...Array.from({length:12},(_,i)=>g(0,0,1,i*30,p('M0,-162V-136','none',i%3?8:14))),g(0,0,1,-u*160,p('M0,20V-120','none',16,R)),g(0,0,1,-u*20,p('M0,16V-76','none',22)),c(0,0,15,K))+emo(u,820,1190,.92,'khush')},
{h:['PEHLE 31 DECEMBER','AB 31 MARCH!',G,BG.b],d:u=>cal(190,870,.85,-4,'DEC','31','#8FA0B5')+arr(370,930,.8,Y,45)+pop(u,1.7,420,1120,cal(0,0,.95,4,'MARCH','31','#1FA34A'))+emo(u,840,1200,.84,'idea')},
{h:['JANUARY SE MARCH','FEES LAGEGI!',R,BG.r],d:u=>list(u,['JANUARY','FEBRUARY','MARCH'],300,830,Y,null,.3,440)+emo(u,820,1190,.92,'dukh')},
{h:['FEES KITNI?','₹1,000 YA ₹5,000',Y,BG.y],d:u=>pop(u+.1,0,310,850,tile(0,0,1.05,-3,'₹5 LAKH TAK','₹1,000',O,440))+pop(u,2.4,310,1160,tile(0,0,1.05,3,'USSE OOPAR','₹5,000',R,440))+emo(u,840,1200,.84,'darr')},
{h:['2. 15G, 15H GAYE','AB FORM 121',G,BG.g],d:u=>form(170,860,.72,-6,'FORM','15G','#8FA0B5')+form(430,860,.72,6,'FORM','15H','#8FA0B5')+pop(u,1,170,860,X(0,0,.9))+pop(u,1.3,430,860,X(0,0,.9))+pop(u,2.6,300,1150,form(0,0,.85,-2,'FORM','121','#1FA34A'))+emo(u,850,1200,.8,u<2.6?'confuse':'idea')},
{h:['TAX BANTA HI NAHI?','TDS RUK JAAYEGA',G,BG.g],d:u=>g(300,960,1.1,0,c(0,0,190,R),p('M-76,-188H76L188,-76V76L76,188H-76L-188,76V-76Z',R),t('TDS',0,-10,110,W),t('STOP',0,90,90,W))+emo(u,820,1190,.92,'khush')},
{h:['3. HRA LETE HO?','KIRAAYA PAPA KO?',Y,BG.b],d:u=>dada(u,260,1130,.8,'smile',1)+note(540,930+20*sn(u*4),1,8*sn(u*3))+emo(u,830,1190,.88,'khush')},
{h:['AB FORM MEIN','RISHTA BHI LIKHO',R,BG.r],d:u=>g(300,960,1,-3,r(-240,-230,480,460,24,W),p('M-240,-140V-206Q-240,-230 -216,-230H216Q240,-230 240,-206V-140Z',BL),t('HRA FORM',0,-164,64,W),t('KIRAAYA: ₹15,000',0,-60,50,K),r(-206,0,412,110,16,Y,8),t(u>.9?'RISHTA: PITA':'RISHTA: ____',0,74,60,K))+emo(u,840,1190,.86,'confuse')},
{h:['4. AIS KI JAGAH','FORM 168',G,BG.g],d:u=>form(180,870,.8,-5,'PEHLE','AIS','#8FA0B5')+pop(u,1.1,410,1090,form(0,0,1,4,'AB','168','#1FA34A'))+emo(u,840,1200,.84,'idea')},
{h:['JO NAHI BADLI','LAST DATE: 31 JULY',Y,BG.y],d:u=>cal(290,960,1.3,-4,'JULY','31',BL)+OK(450,1150,.8)+emo(u,820,1190,.92,'khush')},
{h:['ITR KHUD BHARTE HO','YA CA SE?',Y,BG.b],d:u=>form(200,870,.82,-5,'ITR','KHUD',BL)+pop(u,.8,400,1100,form(0,0,.82,5,'ITR','CA',O))+emo(u,830,1190,.9,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'KHUD','CA SE')},
{h:['SAHI JAANKARI CHAHIYE?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
