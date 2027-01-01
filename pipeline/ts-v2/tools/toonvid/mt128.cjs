// TS 128 M: a 10 year old learns trading with one shoe
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,wh,phone,fly,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,board,line,arr,fol}=require('./tkit.cjs');
const shoe=(x,y,s,q=0,f=R)=>g(x,y,s,q,p('M-180,70V100Q-180,122 -156,122H196Q222,122 220,94L216,70Z',W),p('M-180,70C-190,-10 -176,-70 -160,-110Q-120,-76 -70,-110C-40,-60 0,-20 70,-2C150,14 214,20 216,70Z',f),p('M-160,-110Q-120,-76 -70,-110L-78,-128H-154Z',W,7),p('M150,26Q214,30 216,70H130Q126,40 150,26Z',W,7),p('M-100,50Q-20,70 60,20','none',16,W),...[0,1,2].map(i=>p(`M${-52+i*36},${-66+i*24}l34,-26`,'none',11,W)));
exports.shoe=shoe;
const tag=(x,y,q,a,f,z=84)=>pill(x,y,q,a,f,z);
const kid=(u,x,y,s,k,sh='#FFC21A',sd='#D99A00',ps)=>emo(u,x,y,s,k,sh,sd,ps);
const bag=(x,y,s)=>'';
exports.S=[
{h:['10 SAAL KA BACHCHA','1 JOOTE SE TRADING!',Y,BG.b],d:u=>burst(300,960,0,Y,14,290+10*sn(u*6),34)+shoe(300,960,1.15,-8+2*sn(u*3))+kid(u+.5,800,1190,.92,'idea')},
{h:['PEHLA SAUDA: +₹500','DOOSRA: -₹500!',R,BG.r],d:u=>kid(u,270,1190,.86,'khush')+pop(u,-.1,270,800,pill(0,0,-4,'+₹500',G,92))+pop(u,1.5,810,800,pill(0,0,4,'-₹500',R,92))+(u>1.5?kid(u-1.5,810,1190,.86,'dukh'):man(u,810,1190,.86,'smile',Y,'#D99A00','none'))},
{h:['DOOSRI WALI GALTI','TUM BHI KARTE HO?',Y,BG.y],d:u=>shoe(200,880,.72,-10)+shoe(880,880,.72,10)+kid(u,540,1180,1,'confuse',B,'#2D93CC')},
{h:['YE HAI CHINTU','JEB MEIN ₹1,000',Y,BG.b],d:u=>[0,1].map(i=>pop(u,.3+i*.25,270,850+i*150,note(0,0,1.7,-6+i*10+2*sn(u*3+i)))).join('')+kid(u,790,1180,.95,'khush')},
{h:['₹1,000 MEIN LIYA','YAHI HAI BUY!',G,BG.g],d:u=>shoe(300,880,1.05,-6)+pop(u,1,300,1130,pill(0,0,-3,'₹1,000',W,92))+man(u,800,1190,.95,'happy',Y,'#D99A00','point')},
{h:['DUKAAN KHAALI','SABKO WAHI JOOTA!',R,BG.r],d:u=>shoe(540,800,.95,4*sn(u*5))+[0,1,2,3].map(i=>man(u,170+i*247,1210-(i%2)*30+14*sn(u*7+i*2),.6,'happy',[BL,O,'#7A5BD0',GR][i],['#1F55C0','#D98A17','#5A3FA8','#2E9B3B'][i],'none',i)).join('')},
{h:['₹1,500 MEIN BECHA','YAHI HAI SELL!',G,BG.g],d:u=>fly(u%2.2,0,300,1120,720,1130,4,150)+shoe(250,830,.72,-8)+pop(u,.3,290,1050,pill(0,0,-3,'₹1,500',G,92))+kid(u,800,1190,.95,'lalach')},
{h:['JOOTE KAM','MAANG ZYADA',Y,BG.b],d:u=>tile(280,830,1.05,-4,'JOOTE','KAM',W)+pop(u,1,800,830,tile(0,0,.98,4,'MAANG','ZYADA',O,430))+pop(u,2.2,540,1130,g(0,0,1.15+.04*sn(u*7),0,tag(0,0,-2,'DEMAND AUR SUPPLY',G,64)))},
{h:['CHINTU KO LAGA','MAIN TOH GENIUS!',Y,BG.y],d:u=>burst(540,1120,0,Y,16,330+12*sn(u*8),44)+kid(u,540,1170,1.12,'khush')+g(540,820-46*Math.abs(sn(u*5.2)),1,4*sn(u*5.2),p('M-120,40L-140,-70L-60,-10L0,-100L60,-10L140,-70L120,40Z',Y),c(0,-100,14,R,7),c(-140,-70,14,R,7),c(140,-70,14,R,7))},
{h:['SALE MEIN ₹750 KA','2 JOOTE LE LIYE',O,BG.b],d:u=>shoe(270,830,.8,-8)+pop(u,2.4,270,1060,shoe(0,0,.8,8))+pop(u,.9,800,800,pill(0,0,4,'₹750',W,96))+kid(u,800,1200,.88,'lalach')},
{h:['NAYA JOOTA AA GAYA','PURANA ₹500 KA',R,BG.r],d:u=>board(350,900,1,0,line(u,[9,10,8.4,7,4.5,3,2],-240,-140,480,280,R,1.6))+shoe(330,1150,.55,-6,'#9AA4B5')+kid(u,820,1200,.9,'shock')},
{h:['₹1,500 KE BACHE','SIRF ₹1,000',R,BG.r],d:u=>fly(u%1.8,0,560,1120,160,1240,5,110)+wh('-₹500',310,880,140,R,-5)+kid(u,790,1190,.95,'dukh')},
{h:['GALTI: SAARA PAISA','EK HI JAGAH!',R,BG.r],d:u=>[0,1,2,3].map(i=>{const q=eo((u-i*.35)/.6);return note(120+i*20+(310-120-i*20)*q,720+(930-i*26-720)*q,1.05,(i-1.5)*7)}).join('')+g(310,1090,1,0,r(-170,-90,340,200,24,'#8A4B22'),r(-196,-116,392,60,18,'#A8602E'),t('1 JAGAH',0,48,62,W))+kid(u,810,1190,.92,'darr')},
{h:['HAR TRADE SE PEHLE','KITNA JAAYEGA?',G,BG.g],d:u=>g(300,960,1.1,-3+sn(u*2),r(-210,-250,420,500,26,CR),t('GALAT HUA',0,-140,66,K),t('TOH?',0,-64,66,K),r(-160,0,320,130,20,W),pop(u,.9,0,92,wh('₹ ?',0,0,110,R,0)),p('M-130,190H130','none',8))+kid(u,800,1190,.92,'idea',B,'#2D93CC')},
{h:['SACH BATAO, TUMNE BHI','ZYADA LAGAYA HAI?',Y,BG.y],d:u=>tile(210,820,.82,-5,'JEET KE BAAD','HAAN',GR)+tile(870,820,.82,5,'JEET KE BAAD','NAHI',R)+kid(u,540,1190,.98,'confuse',B,'#2D93CC')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','KABHI NAHI')},
{h:['AISE HI SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
