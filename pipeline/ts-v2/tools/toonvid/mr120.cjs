// arshad r120 M: market order or limit order. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,dada,dadi,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,scale,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,card,shop,pipe,chart,candle,plane,engine,smoke,fire,waves,shotp,slip,priceTag}=require('./h3.cjs');
const fol=u=>rain(u,6,700,1500,.2)+dada(u,200,1080,.86,'happy',1)+dadi(u,880,1080,.86,'happy',2)+emo(u,540,1100,.9,'khush')+g(540,1290+sn(u*5)*8,1+.04*sn(u*8),0,r(-250,-66,500,132,66,G),t('+ FOLLOW',0,32,96,K));
const app=(x,y,s,q,a,f,...k)=>phone(x,y,s,q,t(a,0,-150,72,K),r(-140,60,280,110,28,f),t('BUY',0,140,92,f==R||f==BL?W:K),...k);
const stall=(x,y,s,a,sold,u)=>g(x,y,s,0,r(-140,-110,280,280,12,'#F2B765'),...[0,1,2,3].map(i=>p(`M${-160+i*80},-150H${-80+i*80}V-90Q${-120+i*80},-46 ${-160+i*80},-90Z`,i%2?W:BL,9)),t(a,0,28,96,K),sold?g(0,105,1,-8,r(-120,-50,240,100,14,R),t('KHATAM',0,24,64,W)):'');
const ch=(x,y,s,q,...k)=>chart(x,y,s,q,1,...k);
exports.S=[
{h:['2 DOST, EK HI SECOND','DONO NE BUY',Y,BG.b],d:u=>app(400,860,.66,-4,'₹100',GR)+app(680,860,.66,4,'₹100',GR)+man(u+.4,230,1200,.62,'happy','#4FC3FF','#2D93CC','none')+man(u+.4,850,1200,.62,'happy',O,'#D98A17','none',1)},
{h:['1 KO SHARE MILA','₹100 MEIN',G,BG.g],d:u=>emo(u,760,1180,.9,'khush')+pop(u,-.1,300,940,priceTag(0,0,1,-6+3*sn(u*3),'₹100',GR))},
{h:['DOOSRE KO MILA','₹102 MEIN!',R,BG.r],d:u=>emo(u,760,1180,.9,'shock',O,'#D98A17')+pop(u,-.1,300,940,priceTag(0,0,1,6+3*sn(u*3),'₹102',R))},
{h:['DOOSRE DOST KA','MARKET ORDER',Y,BG.y],d:u=>man(u,800,1190,.88,'smile',O,'#D98A17','none',1)+slip(320,980,1.1,-3,'ORDER',t('LIMIT',0,-60,66,'#9aa3b5'),g(0,50,1,0,r(-160,-54,320,108,20,Y),t('MARKET',0,26,76,K)))},
{h:['JIS BHAAV MILE','ABHI CHAHIYE!',R,BG.r],d:u=>emo(u,540,1190,.86,'lalach',O,'#D98A17')+pop(u,-.1,250,820,say(0,0,.84,-5,W,'ABHI!',84,-1))+pop(u,.4,840,810,say(0,0,.84,5,Y,'JALDI!',76,1))},
{h:['₹100 WALE SHARE','KHATAM!',R,BG.r],d:u=>stall(290,880,1,'₹100',1,u)+stall(720,880,1,'₹101',1,u)+emo(u,540,1235,.62,'dukh',O,'#D98A17')},
{h:['AGLA BECHNE WALA','₹102 PAR',Y,BG.b],d:u=>stall(320,960,1.35,'₹102',0,u)+man(u,820,1190,.86,'happy','#7A5BD0','#5A3FA8','none')+coin(560,1180,1,20*sn(u*4))},
{h:['₹2 KA YE FARK','SLIPPAGE',Y,BG.y],d:u=>pop(u,-.2,280,840,priceTag(0,0,.8,-4,'₹100',GR))+pop(u,0,800,840,priceTag(0,0,.8,4,'₹102',R))+t('+ ₹2',540,1010+4*sn(u*5),120,W)+emo(u,540,1240,.62,'shock',O,'#D98A17')},
{h:['PEHLE DOST KA','LIMIT ORDER',G,BG.g],d:u=>man(u,800,1190,.88,'happy','#4FC3FF','#2D93CC','none',1)+slip(320,980,1.1,-3,'ORDER',g(0,-50,1,0,r(-160,-54,320,108,20,GR),t('LIMIT',0,26,80,K)),t('₹100 TAK',0,90,70,K))},
{h:['₹100 SE UPAR','1 PAISA NAHI',G,BG.g],d:u=>emo(u,790,1180,.9,'gussa')+pop(u,-.1,310,900,priceTag(0,0,.95,-4,'₹100',GR))+pop(u,.35,310,1130,g(0,0,1,0,priceTag(0,0,.8,4,'₹101','#C9CED8'),X(0,0,.9)))},
{h:['PAR ISMEIN BHI HAI','1 PECH',Y,BG.y],d:u=>emo(u,540,1180,1,'confuse')},
{h:['BHAAV AAYA HI NAHI, TOH','SHARE NAHI!',R,BG.r],d:u=>ch(330,930,1.15,-2,p('M-210,140H210','none',10,'#1E9E46','stroke-dasharray="26 18"'),t('₹100',150,122,48,'#1E9E46'))+emo(u,800,1190,.82,'dukh')},
{h:['BAS ITNA','YAAD RAKHO',G,BG.g],d:u=>emo(u,540,1180,.95,'idea')},
{h:['MARKET ORDER','SHARE PAKKA',Y,BG.b],d:u=>scale(540,980,1.3,-9+2*sn(u*2.4),'SHARE','BHAAV')+pop(u,.1,230,1240,g(0,0,1,0,pill(0,0,0,'SHARE',GR,62)))+pop(u,.7,850,1240,g(0,0,1,0,pill(0,0,0,'BHAAV ?',R,58)))},
{h:['LIMIT ORDER','BHAAV PAKKA',G,BG.g],d:u=>scale(540,980,1.3,9+2*sn(u*2.4),'SHARE','BHAAV')+pop(u,.1,850,1240,pill(0,0,0,'BHAAV',GR,62))+pop(u,.7,230,1240,pill(0,0,0,'SHARE ?',R,58))},
{h:['TUM LAGAATE HO','KAUN SA?',Y,BG.y],d:u=>pop(u,-.1,270,840,pill(0,6*sn(u*4),-4,'MARKET',O,84))+pop(u,.15,810,840,pill(0,6*sn(u*4+1),4,'LIMIT',GR,92))+emo(u,540,1210,.85,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'MARKET','LIMIT!')},
{h:['ORDER KI SAMAJH KE LIYE','FOLLOW KARO!',G,BG.g],d:fol}];
