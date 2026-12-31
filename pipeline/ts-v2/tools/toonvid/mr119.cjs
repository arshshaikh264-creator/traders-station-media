// arshad r119 M: 7 big IPOs of 2027, who gets the money. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,dada,dadi,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,scale,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,card,shop,pipe,chart,candle,plane,engine,smoke,fire,waves,shotp,slip,priceTag}=require('./h3.cjs');
const fol=u=>rain(u,6,700,1500,.2)+dada(u,200,1080,.86,'happy',1)+dadi(u,880,1080,.86,'happy',2)+emo(u,540,1100,.9,'khush')+g(540,1290+sn(u*5)*8,1+.04*sn(u*8),0,r(-250,-66,500,132,66,G),t('+ FOLLOW',0,32,96,K));
const L=[['NAVI','#19B36B'],['ZEPTO','#6A1FC2'],['RAZORPAY','#1F5FD8'],['QUEST','#4A1540'],['COLA','#E02020'],['PERNOD','#1C3F7A'],['PHONEPE','#5F259F']];
const nb=(n,a,f,q,tag,tg,tf=W)=>u=>burst(540,1000,0,f,4,372+8*sn(u*6),36)+burst(540,1000,180,f,4,372+8*sn(u*6),36)+card(540,1000,1.3*Math.max(.86,eo((u+.4)/.4)),2*sn(u*3),a,f,tf,tag,tg)+num(200,800,1,n,Y)+(q?q(u):'');
const gate=(u,ok)=>shop(800,1010,.82,'COMPANY',Y)+man(u,240,1180,.78,ok?'happy':'smile','#4FC3FF','#2D93CC','none');
exports.S=[
{h:['2027 MEIN AA SAKTE HAIN','7 BADE IPO',Y,BG.b],d:u=>L.map(([a,f],i)=>{const row=i<4?0:1,x=row?250+(i-4)*290:160+i*253;return card(x,row?915:755,.46,sn(u*3+i)*2.5,a,f,W)}).join('')+emo(u+.4,540,1235,.6,'lalach')},
{h:['KUCH MEIN COMPANY KO','MILEGA ₹0',R,BG.r],d:u=>shop(790,980,.95,'COMPANY',Y)+pop(u,.2,790,1190,pill(0,0,-4,'₹0',R,120))+emo(u,280,1170,.86,'shock')},
{h:['TOH PAISA JAAYEGA','KISKE PAAS?',Y,BG.y],d:u=>S2.bag(270,1080,1.25,5*sn(u*4),'₹')+emo(u,760,1170,.92,'confuse')},
{h:['1. NAVI','₹3,000 CRORE',G,BG.g],d:nb(1,'NAVI','#19B36B',0,'IPO')},
{h:['SAARE NAYE SHARE','PAISA COMPANY KO',G,BG.g],d:u=>gate(u,1)+pipe(u,320,1010,800,860)+pop(u,.5,800,1200,OK(0,0,1.1))},
{h:['2. ZEPTO, NAYE SHARE','₹8,000 CRORE',Y,BG.b],d:nb(2,'ZEPTO','#6A1FC2',0,'IPO')},
{h:['PAR YE IPO ABHI','RUKA HUA HAI',R,BG.r],d:u=>card(320,900,.86,-4,'ZEPTO','#6A1FC2',W)+g(330,1170,1,0,r(-14,-40,28,160,6,'#8A4B22',8),p('M-60,-130H60L110,-80V20L60,70H-60L-110,20V-80Z',R),t('RUKO',0,-6,76,W))+emo(u,790,1170,.9,'dukh')},
{h:['3. RAZORPAY, NAYE SHARE','₹2,700 CRORE',Y,BG.b],d:nb(3,'RAZORPAY','#1F5FD8',0,'IPO')},
{h:['BAAKI SHARE BECHENGE','PURANE MAALIK',Y,BG.y],d:u=>dada(u,760,1130,1,'happy',1)+pop(u,-.1,330,900,S2.paper(0,0,.9,-6,'SHARE',BL,t('BECHNA',0,-10,72,K),t('HAI',0,70,72,K)))+S2.bag(330,1240,.6,4*sn(u*4),'₹')},
{h:['4. QUEST GLOBAL','AADHE SE ZYADA',Y,BG.b],d:nb(4,'QUEST','#4A1540',u=>g(540,1246,1,0,r(-330,-40,660,80,20,GR),r(-330,-40,660*.45,80,20,Y),t('COMPANY',-182,18,50,K),t('PURANE MAALIK',148,16,43,K)),'','',Y)},
{h:['AB WO 3, JINMEIN','COMPANY KO ZERO',R,BG.r],d:u=>emo(u,540,1170,.95,'shock')+pop(u,-.1,200,840,num(0,0,1.15,3,Y))+pop(u,.2,860,840,pill(0,0,5,'₹0',R,120))},
{h:['5. COCA-COLA KI','BOTTLING COMPANY',Y,BG.r],d:u=>[0,1,2,3].map(i=>{const x=((i*290+u*150)%1240)-80;return g(x,1010,1.1,0,p('M-22,-190H22V-130C24,-90 58,-70 58,-10V130Q58,150 38,150H-38Q-58,150 -58,130V-10C-58,-70 -24,-90 -22,-130Z','#4A1F14'),r(-28,-214,56,34,8,R,8),r(-58,-10,116,76,2,R,8),t('COLA',0,44,46,W))}).join('')+r(-20,1175,1120,54,8,'#8892A6')+[0,1,2,3,4,5].map(i=>c(80+i*190,1202,20,'#C9D6EA',7)).join('')+num(190,770,.9,5,Y)},
{h:['6. KHABRON KE MUTABIK','PERNOD RICARD',Y,BG.b],d:nb(6,'PERNOD','#1C3F7A',0,'KHABAR',Y)},
{h:['7. PHONEPE','₹12,000 CRORE',G,BG.g],d:u=>phone(300,1010,1.12,-4+2*sn(u*3),c(0,-70,96,'#5F259F'),t('पे',0,-32,110,W),t('PhonePe',0,110,62,'#5F259F'))+num(150,770,.8,7,Y)+emo(u,790,1170,.9,'lalach')},
{h:['IN TEENO MEIN POORA PAISA','BECHNE WALON KO',R,BG.r],d:u=>gate(u,0)+pipe(u,320,1010,640,1000,4)+dada(u,560,1200,.62,'happy',1)+S2.bag(470,1310,.42,0,'₹')+pop(u,.5,850,1180,pill(0,0,4,'₹0',R,90))},
{h:['YE GALAT NAHI HAI','BAS PATA HO',G,BG.g],d:u=>emo(u,540,1180,.95,'idea')},
{h:['PAKKI NAHI HAI','KISI KI DATE',Y,BG.y],d:u=>S2.cal(310,960,1.05,3*sn(u*3),'2027','?',220)+emo(u,790,1170,.9,'confuse')},
{h:['INTEZAAR HAI','KIS IPO KA?',Y,BG.b],d:u=>[['NAVI','#19B36B',200,830],['ZEPTO','#6A1FC2',880,830],['PHONEPE','#5F259F',540,760]].map(([a,f,x,y],i)=>card(x,y+6*sn(u*4+i),.52,sn(u*3+i)*3,a,f,W)).join('')+emo(u,540,1220,.82,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'NAVI!','ZEPTO!')},
{h:['PAISE KI SAMAJH KE LIYE','FOLLOW KARO!',G,BG.g],d:fol}];
