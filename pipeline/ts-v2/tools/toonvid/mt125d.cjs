// TS 125 M, DEMAT keyword ending: what a free demat account costs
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
{h:['POORI CHECKLIST','FREE MEIN?',G,BG.g],d:u=>g(320,965,1,-4+sn(u*3),r(-190,-260,380,520,22,W),r(-190,-260,380,110,22,G),t('3 CHARGE',0,-186,62,K),...[0,1,2,3].map(i=>r(-155,-118+i*90,54,54,10,'#fff',8)+r(-76,-104+i*90,210,26,10,'#B9C4D8',0)+pop(u,.25+i*.28,-128,-91+i*90,OK(0,0,.42))))+pop(u,1.3,320,1235,pill(0,0,-3,'FREE PDF',Y,70))+emo(u,800,1170,.95,'lalach')},
{h:['COMMENT MEIN LIKHO','DEMAT',Y,BG.b],d:u=>g(540,830,1+.04*sn(u*7),-2,r(-400,-125,800,250,60,W),p('M-250,118L-300,205L-150,118Z',W),r(-262,84,130,44,0,W,0),t('DEMAT'.slice(0,Math.max(1,Math.ceil((u+.12)/.11))),0,66,190,K))+man(u,540,1200,.9,'happy',O,'#D98A17','point')},
{h:['PDF AAYEGI','SEEDHE DM MEIN!',G,BG.g],d:u=>phone(320,1000,1.15,-4,r(-146,-250,292,90,14,BL),t('DM',0,-184,76,W),pop(u,.1,40,-90,g(0,0,1,0,r(-100,-42,200,84,26,G),t('DEMAT',0,18,50,K))),pop(u,.5,-20,80,g(0,0,1,0,r(-118,-95,236,190,20,W),r(-50,-72,100,104,10,R),t('PDF',0,-4,46,W),t('CHECKLIST',0,76,36,K))))+emo(u,800,1170,.95,'khush')},
{h:['PAISA BACHANA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}
];
