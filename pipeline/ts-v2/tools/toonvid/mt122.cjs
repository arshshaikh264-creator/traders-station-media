// TS 122 M: why the IPO lottery misses you. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,cuffs,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs');
const ink=f=>f==R||f==BL?W:K;
const app=(x,y,s,q,a='IPO',b='',f=Y)=>g(x,y,s,q,p('M-150,-200H86L150,-136V200H-150Z',CR),t(a,-16,-90,96,K),...[0,1,2].map(i=>r(-104,-50+i*44,[208,160,190][i],16,8,'#CDBF98',0)),b?g(0,130,1,-9,r(-b.length*21-26,-44,b.length*42+52,88,16,f),t(b,0,28,68,ink(f))):'');
const tile=(x,y,s,q,a,b,f,w=360)=>g(x,y,s,q,r(-w/2,-130,w,260,34,f),t(a,0,-34,Math.min(56,w/(a.length*.58)),ink(f)),t(b,0,82,Math.min(130,w/(b.length*.62)),ink(f)));
const pile=(u,x,y,n,s=.5)=>Array.from({length:n},(_,i)=>app(x+(i%2?14:-12)+6*sn(i*7),y-i*34,s,(i%3-1)*7+sn(u*2+i)*1.5)).join('');
const crowd=(u,y,n,hi)=>Array.from({length:n},(_,i)=>{const row=Math.floor(i/9),x=90+(i%9)*107+(row%2?44:0),yy=y+row*92,h=i==hi;return g(x,yy+(h?-26*Math.abs(sn(u*5)):4*sn(u*3+i)),h?.62:.5,0,p('M-70,110C-70,20 70,20 70,110Z',h?G:['#4B5A72','#5A4B72','#3F6A66'][i%3]),c(0,-10,46,h?SK:'#C98F63'),p('M-46,-20C-50,-76 50,-76 46,-20C20,-40 -20,-40 -46,-20Z','#2A1B18',7))}).join('');
const comp=(x,y,s,u)=>g(x,y,s,0,r(-230,-190,460,310,28,'#C9D3DE'),r(-196,-158,392,246,14,'#0F2A3D',9),r(-60,120,120,50,8,'#A9B6CA',9),r(-130,164,260,36,14,'#A9B6CA',9),...[0,1,2].map(i=>{const v=String(Math.floor(Math.abs(sn(u*7+i*2.1))*9.99));return g(-116+i*116,-34,1,0,r(-48,-74,96,148,16,Y,9),t(v,0,42,112,K))}));
const lot=(x,y,s,q)=>g(x,y,s,q,r(-150,-95,300,190,20,'#E8A050'),p('M-150,-30H150M0,-95V95','none',8,'#A86A28'),r(-70,-38,140,76,14,W,8),t('1 LOT',0,20,52,K));
exports.S=[
{h:['IPO SE LAAKHON KA','PROFIT KA SAPNA?',Y,BG.g],d:u=>emo(u+.3,540,1150,1,'lalach')},
{h:['LAGTA HAI','SAPNA HI RAHEGA!',R,BG.r],d:u=>app(290,980,1.15,-5+2*sn(u*3),'IPO','SAPNA',Y)+pop(u,.4,290,980,X(0,0,1.3))+emo(u,790,1170,.9,'dukh')},
{h:['ARZI 3 LAKH','NUMBER 271 KA!',R,BG.b],d:u=>crowd(u,860,27,13)+pop(u,1.2,540,770,g(0,0,1,0,r(-190,-56,380,112,56,G),t('SIRF 271',0,30,84,K)))},
{h:['EK CHHOTI COMPANY','KA IPO',Y,BG.b],d:u=>g(300,1000,1,0,r(-190,-150,380,330,18,'#E8D3B0'),p('M-220,-150L-180,-240H180L220,-150Z',R),...[0,1,2].map(i=>r(-150+i*110,-90,80,80,8,'#8FD0FF',8)),r(-44,50,88,130,8,'#8A4B22',9),r(-150,-300,300,70,16,W),t('CONCEPTIA',0,-248,52,K))+man(u,730,1160,.94,'happy',O,'#D98A17','point')},
{h:['RETAIL KE LIYE','8.67 LAKH SHARES',Y,BG.b],d:u=>[0,1,2,3,4,5].map(i=>g(190+(i%3)*150,1130-Math.floor(i/3)*110+4*sn(u*3+i),.62,(i%2?3:-3),r(-110,-80,220,160,18,Y),t('SHARES',0,18,54,K))).join('')+man(u,800,1160,.94,'smile',B,'#2D93CC','none')},
{h:['1 ARZI MATLAB','KAM SE KAM 2 LOT',Y,BG.y],d:u=>lot(310,850,1.1,-4+2*sn(u*3))+pop(u,.9,310,1090,lot(0,0,1.1,4))+emo(u,790,1170,.9,'confuse')},
{h:['YAHAN 2 LOT =','3,200 SHARES',G,BG.g],d:u=>lot(250,900,.95,-5)+lot(250,1110,.95,4)+pop(u,.7,740,1000,g(0,0,1.15,3+2*sn(u*3),tile(0,0,1,0,'SHARES','3,200',G,420)))},
{h:['BHAAG DO, TOH','SIRF 271 HISSE',R,BG.r],d:u=>g(540,850,1,0,r(-420,-80,840,160,30,'#101820'),t('8,67,200 ÷ 3,200',0,36,98,W))+pop(u,.8,300,1090,g(0,0,1+.03*sn(u*8),-3,wh('271',0,60,230,Y)))+emo(u,800,1190,.78,'shock')},
{h:['1,077 ARZI MEIN SE','SIRF EK!',R,BG.b],d:u=>crowd(u,820,36,13)+pop(u,1,540,740,g(0,0,1,0,r(-190,-50,380,100,50,G),t('BAS YE 1',0,28,76,K)))},
{h:['AAKHIR','CHUNTA KAUN HAI?',Y,BG.y],d:u=>emo(u,540,1160,1,'confuse')},
{h:['COMPUTER SE','LOTTERY!',G,BG.b],d:u=>comp(310,980,1.02,u)+emo(u,800,1170,.88,'shock')},
{h:['SABSE PEHLE BHARA?','CHANCE WAHI!',R,BG.r],d:u=>g(300,960,1.1,0,c(0,0,170,W),c(0,0,146,CR,5),p(`M0,0L${100*sn(u*3)},${-100*Math.cos(u*3)}`,'none',16,R),p('M0,0V-80','none',18),c(0,0,16,K,0),r(-26,-216,52,50,10,Y,9))+pop(u,.9,420,1110,X(0,0,.9))+emo(u,790,1170,.9,'dukh')},
{h:['1 PAN SE 2 BAAR?','ARZI REJECT!',R,BG.r],d:u=>app(230,900,.86,-8,'IPO','1',Y)+app(390,1020,.86,6,'IPO','2',Y)+pop(u,1.3,310,970,g(0,0,1.1,-12,r(-190,-60,380,120,16,'none',14,R),t('REJECT',0,34,100,R,`stroke="${K}" stroke-width="10" paint-order="stroke"`)))+emo(u,790,1170,.9,'darr')},
{h:['AAJ TAK TUMHEIN','KITNE IPO MILE?',Y,BG.b],d:u=>pile(u,280,1130,7,.62)+emo(u,760,1170,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'EK NAHI!','2 MILE!')},
{h:['AISE HI SAMJHO','FOLLOW KARO!',G,BG.g],d:u=>rain(u,6,700,1500,.2)+emo(u,540,1100,1.05,'khush')+g(540,1268+sn(u*5)*8,1+.04*sn(u*8),0,r(-250,-64,500,128,64,G),t('+ FOLLOW',0,32,94,K))}
];
