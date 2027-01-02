// TS 139 M: 100 buyers, one mango, the last trade sets the price
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,Y,R,G,GR,B,BL,O,W,BG,X,OK,phone,fly}=Z;
const {bubbles,say}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,arr,fol,board,line}=require('./tkit.cjs'),{mango,stall,crowd,price}=require('./akit.cjs');
const sell=(u,x,y,s,k='smile')=>man(u,x,y,s,k,'#FFF0C9','#D9C48F','none',3);
exports.S=[
{h:['100 KHAREEDAR AA GAYE','PRICE NAHI BADHA!',R,BG.r],d:u=>price(300,860,.95,'₹100',Y)+crowd(u,330,1270,7,480)+emo(u+.5,840,1190,.86,'shock')},
{h:['BHEED NAHI, PRICE','AAKHIRI SAUDA BANATA',Y,BG.b],d:u=>mango(300,880,1.15,4*sn(u*3))+pop(u,1.2,300,1120,pill(0,0,-3,'AAKHIRI SAUDA',Y,54))+emo(u,840,1190,.86,'idea')},
{h:['EK AAM BIKA','₹100 MEIN',G,BG.g],d:u=>stall(320,950,.92,u)+pop(u,1,320,1230,pill(0,0,-3,'PRICE = ₹100',Y,62))+emo(u,860,1200,.78,'khush')},
{h:['100 LOG AUR AAYE','SAB BOLE: ₹90',R,BG.y],d:u=>crowd(u,350,1260,8,560,.42)+[[150,870,.1],[340,790,.5],[520,880,.9]].map(([x,y,a],i)=>pop(u,1.3+a,x,y,say(0,0,.62,i%2?3:-3,W,'₹90',84,i%2?1:-1))).join('')+emo(u,880,1210,.7,'confuse')},
{h:['BECHNE WAALA BOLA','₹110 SE KAM NAHI!',R,BG.r],d:u=>mango(190,1080,.85,6*sn(u*4))+pop(u,.7,290,840,say(0,0,.95,-3,Y,'₹110!',96,1))+emo(u,790,1190,.98,'gussa')},
{h:['SAUDA HUA HI NAHI','PRICE WAHIN KA WAHIN',Y,BG.b],d:u=>price(300,880,1,'₹100',Y)+X(300,1150,1)+emo(u,840,1190,.86,'confuse')},
{h:['TABHI EK BHAI AAYA','₹110 DE DIYE!',G,BG.g],d:u=>fly(u,1.8,760,1000,300,1000,7,160)+mango(230,1040,.95,5*sn(u*4))+pop(u,2.4,270,820,pill(0,0,-3,'₹110',G,120))+emo(u,830,1190,.9,'lalach')},
{h:['BAS EK SAUDA','PRICE ₹110!',G,BG.g],d:u=>price(300,900,1.02,u<.9?'₹100':'₹110',u<.9?Y:GR)+pop(u,1,300,1160,arr(0,0,.9,G,-90))+emo(u,840,1190,.86,'khush')},
{h:['AB WAHI AAM','TURANT BECHNA HAI',R,BG.y],d:u=>mango(190,830,.7,6*sn(u*5))+crowd(u,330,1270,6,460,.42,'flat')+pop(u,2,420,850,say(0,0,.72,3,W,'₹90',90,-1))+emo(u,850,1200,.82,'darr')},
{h:['₹90 MEIN BECHA','PRICE SEEDHA ₹90!',R,BG.r],d:u=>price(300,900,1.02,u<1.1?'₹110':'₹90',u<1.1?GR:R)+pop(u,1.2,300,1160,arr(0,0,.9,R,90))+emo(u,840,1190,.86,'dukh')},
{h:['SHARE MEIN BHI YAHI','AAKHIRI SAUDA = LTP',Y,BG.b],d:u=>phone(290,960,1,-4,t('LTP',0,-70,110,BL),t('₹90',0,50,120,R),line(u,[3,4,3.4,5,4,2.6],-90,80,180,80,K,1.4))+emo(u,830,1190,.88,'idea')},
{h:['KAM KHAREEDAR WAALA','SHARE? LIMIT LAGAO',G,BG.g],d:u=>g(300,960,1,-2,r(-230,-220,460,440,30,W),t('ORDER',0,-140,70,K),r(-190,-90,380,110,24,'#D5DBE6'),t('MARKET',0,-14,74,'#7C889C'),r(-190,50,380,120,24,G),t('LIMIT',-30,136,92,K),pop(u,1.5,140,110,OK(0,0,.5)))+emo(u,850,1200,.8,'khush')},
{h:['TUM KAUN SA','ORDER LAGATE HO?',Y,BG.y],d:u=>pop(u,.3,290,860,pill(0,0,-4,'MARKET',O,96))+t('YA',290,1020,80,W)+pop(u,1,290,1160,pill(0,0,4,'LIMIT',G,110))+emo(u,820,1190,.92,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'MARKET','LIMIT')},
{h:['ROZ AISE SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
