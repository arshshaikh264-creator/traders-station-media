// TS 126 M: trading explained with a 5 rupee kite
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,K,sn,eo,pop,man,wh,phone,fly,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,cal,board,line,arr,fol,cdl}=require('./tkit.cjs');
const kite=(x,y,s,q,a,b,tx='')=>g(x,y,s,q,p('M0,170C-50,230 60,270 0,330S40,400 0,440','none',8,'#fff'),...[230,300,370].map((h,i)=>p(`M-34,${h}L34,${h+30}V${h}L-34,${h+30}Z`,[Y,R,G][i],6)),p('M0,-190L150,0L0,170L-150,0Z',a),p('M0,-190L150,0L0,0Z',b,7),p('M0,170L-150,0L0,0Z',b,7),p('M0,-190V170M-150,0Q0,-120 150,0','none',8),tx?g(0,10,1,-q,r(-104,-58,208,112,26,W),t(tx,0,30,92,K)):'');
const fl=(u,i=0)=>[16*sn(u*1.9+i),6*sn(u*1.5+i)];
const K2=(u,x,y,s,a,b,tx,i=0)=>{const [d,q]=fl(u,i);return kite(x,y+d,s,q,a,b,tx)};
const clock=(u,x,y,s)=>g(x,y,s,0,c(0,0,190,W,14),...Array.from({length:12},(_,i)=>g(0,0,1,i*30,r(-7,-172,14,34,6,K,0))),g(0,0,1,u*50,r(-9,-120,18,130,9,R,6)),g(0,0,1,u*8+60,r(-11,-84,22,94,9,BL,6)),c(0,0,18,K,0));
exports.S=[
{h:['IS SAAL TIP MAT MAANGO','₹5 KI PATANG!',Y,BG.b],d:u=>K2(u,300,900,1.2,R,Y,'₹5')+emo(u+.5,800,1180,.92,'idea')},
{h:['₹5 KI PATANG SE','TRADING SEEKHO',G,BG.g],d:u=>board(350,900,1,-3+sn(u*2),[[-210,60,-10],[-130,-10,-70],[-50,-70,-20],[30,-20,-110],[110,-110,-60],[190,-60,-150]].map(([x,a,b],i)=>u<i*.1-.05?'':cdl(x,a,b,b<a?G:R)).join(''))+K2(u,860,780,.55,R,Y,'₹5')+emo(u,800,1230,.72,'khush')},
{h:['EK NE KAMAAYA','EK DOOBA!',R,BG.r],d:u=>K2(u,540,800,.62,R,Y,'₹5')+emo(u,270,1190,.86,'khush')+emo(u,810,1190,.86,'dukh',O,'#D98A17')},
{h:['RAJU: 1 MAHINA PEHLE','100 PATANG, ₹5 WALI',Y,BG.b],d:u=>[0,1,2].map(i=>pop(u,i*.25-.1,200+i*120,1000-i*60,kite(0,0,.72,-14+i*12,[R,BL,GR][i],[Y,O,W][i]))).join('')+pop(u,1,300,1225,pill(0,0,-3,'100 x ₹5',W,74))+man(u,810,1180,.9,'happy',B,'#2D93CC','none')},
{h:['MAANG BADHI, BHAAV','₹5 SE ₹12',G,BG.g],d:u=>tile(270,830,1,-4,'PEHLE','₹5',W)+pop(u,.5,540,830,arr(0,0,1,Y))+pop(u,1,810,830,tile(0,0,1.1,4+2*sn(u*4),'AB','₹12',G))+[0,1,2].map(i=>man(u,220+i*320,1230,.55,'happy',[BL,O,'#7A5BD0'][i],['#1F55C0','#D98A17','#5A3FA8'][i],'none',i)).join('')},
{h:['₹500 LAGAYE THE','₹1,200 MILE',G,BG.g],d:u=>tile(290,880,1.05,-4,'LAGAYE','₹500',W)+pop(u,1.1,290,1170,tile(0,0,1.1,3+2*sn(u*4),'MILE','₹1,200',G))+emo(u,800,1180,.92,'lalach')},
{h:['YAHI TRADING HAI','₹700 FAAYDA',G,BG.g],d:u=>burst(290,960,0,Y,14,250+10*sn(u*8),36)+wh('+₹700',290,1015,170,G,0)+emo(u,800,1190,.95,'khush')},
{h:['SONU: TYOHAAR KI SUBAH','₹12 MEIN LI',R,BG.y],d:u=>cal(270,870,1.05,-4,'JAN','14')+pop(u,1.2,300,1190,pill(0,0,-3,'100 x ₹12',W,66))+K2(u,560,760,.42,BL,O,'')+man(u,800,1180,.95,'smile',O,'#D98A17','none')},
{h:['AGLE DIN BHAAV','SIRF ₹2!',R,BG.r],d:u=>g(290,820+190*eo(u/1),1,0,kite(0,0,.95,24+10*sn(u*3),'#9AA4B5','#C9D3DE','₹2'))+emo(u,800,1190,.95,'shock',O,'#D98A17')},
{h:['SONU KA NUKSAAN','₹1,000 GAYE',R,BG.r],d:u=>fly(u%1.8,0,560,1120,160,1240,5,110)+wh('-₹1,000',320,850,112,R,-5)+emo(u,790,1190,.95,'dukh',O,'#D98A17')},
{h:['PATANG WAHI, BAAZAR WAHI','FARK TIMING KA',Y,BG.b],d:u=>clock(u,300,980,1.15)+pop(u,.2,800,830,kite(0,0,.6,8*sn(u*2),R,Y))+man(u,800,1230,.75,'smile',B,'#2D93CC','point')},
{h:['SAB KHAREED RAHE HAIN?','BHAAV MEHENGA',R,BG.r],d:u=>board(370,880,1.05,0,line(u,[2,2.4,2.1,3,2.8,4.2,5.5,8],-260,-150,520,300,G,1.2))+[0,1,2].map(i=>pop(u,1+i*.25,170+i*200,1235,man(u,0,0,.46,'happy',[BL,GR,'#7A5BD0'][i],['#1F55C0','#2E9B3B','#5A3FA8'][i],'none',i))).join('')+emo(u,850,1210,.78,'lalach',O,'#D98A17')},
{h:['TIMING HAR BAAR SAHI NAHI','STOP LOSS PEHLE',G,BG.g],d:u=>g(300,960,1.25+.04*sn(u*7),0,p('M-80,-190H80L190,-80V80L80,190H-80L-190,80V-80Z',R),p('M-70,-166H70L166,-70V70L70,166H-70L-166,70V-70Z','none',10,W),t('STOP',0,-6,122,W),t('LOSS',0,96,110,W))+emo(u,800,1190,.92,u<2?'darr':'idea')},
{h:['SACH BATAO, TUM KAUN?','RAJU YA SONU?',Y,BG.y],d:u=>pop(u,-.1,230,800,pill(0,0,-4,'RAJU',B,86))+pop(u,.5,850,800,pill(0,0,4,'SONU',O,86))+emo(u,540,1190,1.02,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'RAJU!','SONU!')},
{h:['AISE HI SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
