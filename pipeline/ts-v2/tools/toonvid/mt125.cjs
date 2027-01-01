// TS 125 M: what a free demat account costs
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,cuffs,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{ink,tile,pill,cal,card,sim,cdl,board,line,arr,fol,list,CHD}=require('./tkit.cjs');
const app=(x,y,s,q,a,f)=>g(x,y,s,q,r(-190,-110,380,220,50,f),t(a,0,28,Math.min(90,340/(a.length*.6)),ink(f)));
exports.S=[
{h:['FREE MEIN KHULA THA?','DEMAT ACCOUNT',Y,BG.g],d:u=>phone(310,1000,1.15,-4,r(-146,-250,292,90,14,BL),t('DEMAT',0,-184,76,W),g(0,10,1+.05*sn(u*6),-10,r(-140,-76,280,152,26,G),t('FREE!',0,40,110,K)),note(0,180,.9,4))+emo(u+.3,800,1170,.95,'khush')},
{h:['PHIR HAR BAAR','PAISA KYUN KATA?',R,BG.r],d:u=>emo(u,790,1170,.95,'shock')+phone(310,1000,1.1,sn(u*26)*2,t('₹15',0,-130,110,R),t('₹300',0,0,110,R),t('₹20',0,130,110,R))+fly(u,.2,330,1000,90,720,6,140)},
{h:['AAKHIR MEIN TRICK','CHARGE ZERO!',G,BG.y],d:u=>burst(300,980,0,G,14,250+10*sn(u*8),36)+wh('₹0',300,1060,280,G,0)+emo(u,790,1170,.95,'lalach')},
{h:['CHARGE NUMBER 1','BROKERAGE',Y,BG.b],d:u=>phone(360,1010,1,3,app(0,-120,.72,0,'BUY',GR),app(0,60,.72,0,'SELL',R))+num(150,790,1,1,Y)+man(u,760,1170,.76,'smile',B,'#2D93CC','point')+pop(u,1,360,1260,pill(0,0,-2,'ORDER KI FEES',W,54))},
{h:['ZERODHA: SHARE RAKHO','TOH ₹0',G,BG.g],d:u=>app(310,840,1.1,-3,'ZERODHA',BL)+pop(u,.9,310,1120,wh('₹0',0,50,230,G,0))+emo(u,800,1170,.9,'khush')},
{h:['GROWW: JO KAM HO','₹20 YA 0.1%',Y,BG.b],d:u=>app(540,770,.95,0,'GROWW',GR)+tile(280,1030,1.05,-4+2*sn(u*3),'EK ORDER','₹20',Y)+tile(800,1030,1.05,4+2*sn(u*3+1),'YA','0.1%',O)},
{h:['CHARGE 2: BECHNE PAR','DP CHARGE',R,BG.r],d:u=>num(200,790,1.1,2,Y)+g(380,1020,1,-4,r(-200,-120,400,240,34,CR),t('SHARE',0,-20,90,K),t('BECHA',0,76,90,R))+pop(u,1.3,470,800,g(0,0,1,8,r(-130,-60,260,120,20,R),t('-₹15',0,34,92,W)))+emo(u,830,1180,.88,'dukh')},
{h:['1 BECHO YA 100','₹15 SE ₹20',Y,BG.y],d:u=>tile(260,830,1.05,-4,'1 SHARE','₹15-20',Y)+pop(u,.7,260,1125,tile(0,0,1.05,3,'100 SHARE','₹15-20',O))+emo(u,790,1170,.95,'confuse')},
{h:['CHARGE 3: SAAL KA KIRAYA','AMC',Y,BG.b],d:u=>num(200,790,1.1,3,Y)+g(390,1020,1.05,0,r(-170,-60,340,250,10,'#F2B765'),p('M-220,-40L0,-210L220,-40Z',R),r(-44,50,88,140,8,'#8A4B22'),r(-140,-6,70,70,6,'#FFE97A',7),r(70,-6,70,70,6,'#FFE97A',7))+pop(u,.9,390,1235,pill(0,0,-2,'KIRAYA HAR SAAL',R,52))+man(u,830,1170,.88,'worried',O,'#D98A17','none')},
{h:['GROWW ZERO, ZERODHA','₹300 + GST',Y,BG.b],d:u=>app(280,830,.95,-3,'GROWW',GR)+pop(u,.5,280,1070,wh('₹0',0,40,190,G,0))+app(800,830,.95,3,'ZERODHA',BL)+pop(u,1.6,800,1020,pill(0,0,2,'1 SAAL FREE',GR,56))+pop(u,2.7,800,1170,pill(0,0,-2,'PHIR ₹300',R,70))},
{h:['DHYAAN SE','AB TRICK SUNO!',G,BG.g],d:u=>emo(u,540,1180,1.02,'idea')},
{h:['BROKER SE MAANGO','BSDA ACCOUNT',G,BG.g],d:u=>list(u,['1 HI DEMAT','₹4 LAKH TAK'],320,810,W,true,1.1,540)+pop(u,2.4,320,1150,pill(0,0,-3,'BSDA MAANGO',G,76))+man(u,790,1170,.76,'happy',B,'#2D93CC','point')},
{h:['SAAL KA CHARGE','AMC ZERO!',G,BG.g],d:u=>burst(300,980,0,Y,14,250+10*sn(u*8),36)+wh('₹0',300,1060,280,G,0)+emo(u,790,1190,.95,'khush')},
{h:['TUM CHALATE HO','KAUN SI APP?',Y,BG.b],d:u=>[['GROWW',GR],['ZERODHA',BL],['ANGEL ONE',O],['UPSTOX','#B48CFF']].map(([a,f],i)=>pop(u,i*.12-.1,270+(i%2)*540,810+Math.floor(i/2)*400,app(0,5*sn(u*4+i),.95,i%2?3:-3,a,f))).join('')+emo(u,540,1150,.5,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'GROWW!','ZERODHA!')},
{h:['PAISA BACHANA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}
];
