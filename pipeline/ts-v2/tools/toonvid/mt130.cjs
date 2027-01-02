// TS 130 M: pani puri stall, 20 parts, what a share is
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,wh,X,OK,fly,rain,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,board,line,arr,fol}=require('./tkit.cjs');
const cart=(x,y,s,a,f=BL,u=0)=>g(x,y+4*sn(u*3),s,0,r(-205,-230,18,210,4,'#8A4B22',7),r(187,-230,18,210,4,'#8A4B22',7),...[0,1,2,3,4,5].map(i=>c(-130+i*52,-62,34,'#F2B765',8)),...[0,1,2,3,4].map(i=>c(-104+i*52,-104,34,'#FFCB7A',8)),r(-250,-40,500,46,14,'#C98445'),r(-225,6,450,170,16,f),...[0,1,2,3,4,5].map(i=>p(`M${-258+i*86},-310H${-172+i*86}V-236Q${-215+i*86},-186 ${-258+i*86},-236Z`,i%2?W:R,9)),c(-140,196,52,K),c(-140,196,30,'#C9D3DE',7),c(140,196,52,K),c(140,196,30,'#C9D3DE',7),t(a,0,118,Math.min(84,400/(a.length*.56)),f==Y||f==GR||f==G?K:W));
const puri=(x,y,s,q=0)=>g(x,y,s,q,c(0,0,70,'#F2B765'),p('M-44,-20C-20,-52 24,-52 44,-20C30,0 -30,0 -44,-20Z','#5A3D1A',7),p('M-30,-22C-10,-40 14,-40 30,-22','none',9,GR));
const his=(x,y,s,q,a,f)=>g(x,y,s,q,r(-100,-78,200,156,24,f),t('HISSA',0,-16,52,K),t(a,0,48,60,K));
const grid=(u,f,d)=>Array.from({length:20},(_,i)=>{const[k,a]=f(i);return pop(u,i*d-.1,170+(i%5)*130,740+Math.floor(i/5)*112,g(0,0,1,0,r(-58,-46,116,92,18,k,9),t(a,0,20,a.length>3?40:52,k==BL?W:K)))}).join('');
exports.S=[
{h:['10 SAAL KA BACHCHA','₹200 MEIN MAALIK!',Y,BG.g],d:u=>cart(300,950,1,'PANI PURI',BL,u)+emo(u+.5,800,1190,.92,'khush')+g(790,760,1,-4+3*sn(u*3),r(-130,-60,260,120,24,G),t('₹200',0,32,92,K))},
{h:['AUR TUM SIRF','PANI PURI KHA RAHE?',R,BG.r],d:u=>[[200,780],[330,900],[200,1020]].map(([x,y],i)=>pop(u,i*.15-.1,x,y+10*sn(u*4+i),puri(0,0,1.05,10*sn(u*3+i)))).join('')+emo(u,760,1190,.98,'shock')},
{h:['DOOSRA STALL?','₹1,000 CHAHIYE',Y,BG.b],d:u=>cart(250,1030,.82,'STALL 1',BL,u)+pop(u,1.2,290,690,say(0,0,.8,-3,Y,'₹1,000?',74,-1))+emo(u,790,1190,.95,'confuse',O,'#D98A17')},
{h:['BANK BOLA','KAL AANA!',R,BG.r],d:u=>wh?g(300,960,1,0,p('M-230,-100L0,-230L230,-100Z',CR),r(-220,-100,440,46,6,BL),...[-160,-55,55,160].map(x=>r(x-24,-54,48,190,6,W)),r(-240,136,480,48,8,'#C9D3DE'),t('BANK',0,-118,60,K)):'' }, 
{h:['DUKAAN KE','20 BARABAR HISSE',G,BG.g],d:u=>grid(u,i=>[Y,''+(i+1)],.05)+man(u,890,1230,.66,'happy',O,'#D98A17','point')},
{h:['10 RAKHE, 10 BECHE','₹100-₹100 MEIN',Y,BG.b],d:u=>grid(u+2,i=>i<10?[BL,'RAJU']:[Y,'₹100'],0)+man(u,890,1230,.66,'wow',O,'#D98A17')+fly(u,.5,720,1180,860,1060,5,160)},
{h:['CUSTOMER NAHI,','CHHOTA MAALIK!',G,BG.g],d:u=>[0,1].map(i=>pop(u,.1+i*.3,170+i*230,860+8*sn(u*4+i),his(0,0,1,i?6:-6,'₹100',Y))).join('')+pop(u,1.3,285,1080,pill(0,0,-3,'MAALIK!',G,72))+emo(u,790,1190,.95,'khush')},
{h:['DUKAAN KA 1 HISSA','= SHARE',Y,BG.y],d:u=>cart(280,960,.86,'DUKAAN',BL,u)+pop(u,.9,640,800,his(0,0,1.15,6+4*sn(u*4),'SHARE',Y))+emo(u,840,1210,.8,'idea')},
{h:['EK POORI FREE DO!','PEHLE PLATE DHOO!',O,BG.b],d:u=>man(u,260,1200,.8,'happy',Y,'#C98500','none')+man(u,830,1200,.86,u>2?'happy':'smile',O,'#D98A17',u>2?'point':'none',1)+pop(u,.05,300,800,say(0,0,.9,-3,W,'FREE POORI!',58,-1))+pop(u,2.1,760,780,say(0,0,.9,3,GR,'PLATE DHOO!',58,1))+pop(u,2.2,540,1130,g(0,0,1,20*sn(u*6),c(0,0,84,W),c(0,0,52,'#E6EEF7',7)))},
{h:['DOOSRA STALL CHALA!','HISSA ₹200 KA',G,BG.g],d:u=>cart(190,930,.58,'STALL 1',BL,u)+pop(u,0,520,930,cart(0,0,.58,'STALL 2',GR,u+1))+pop(u,1.5,370,1180,pill(0,0,-2,'₹100 > ₹200',Y,74))+emo(u,860,1210,.76,'lalach')},
{h:['CHINTU KE ₹200','HO GAYE ₹400!',G,BG.g],d:u=>rain(u,5,650,1250,.3)+pop(u,-.1,220,830,his(0,0,1.05,-5,'₹200',Y))+pop(u,.3,420,960,his(0,0,1.05,5,'₹200',Y))+pop(u,.9,300,1150,g(0,0,1+.05*sn(u*8),0,pill(0,0,0,'₹400!',G,120)))+emo(u,800,1190,.95,'khush')},
{h:['PET KHARAAB!','HISSA SIRF ₹50',R,BG.r],d:u=>cart(290,960,.94,'PANI PURI','#8892A6',0)+X(290,930,1.5*Math.min(1,Math.max(0.01,u/.4)))+pop(u,2.6,300,1190,pill(0,0,-3,'₹50',R,92))+emo(u,800,1190,.95,u<2.4?'shock':'dukh')},
{h:['SHARE LOTTERY NAHI','ASLI DUKAAN HAI',Y,BG.b],d:u=>pop(u,-.1,260,730,g(0,0,1,-4,r(-170,-80,340,160,20,'#FF9ACB'),t('LOTTERY',0,26,76,K)))+pop(u,.7,260,730,X(0,0,1.1))+pop(u,1.5,280,1090,cart(0,0,.62,'DUKAAN',BL,0))+emo(u,800,1190,.95,'idea')},
{h:['APNI GALI KI','KAUN SI DUKAAN?',Y,BG.b],d:u=>[['CHAI',O],['KIRANA',GR],['SALOON',B],['MEDICAL',W]].map(([a,f],i)=>pop(u,i*.16-.1,190+(i%2)*270,780+Math.floor(i/2)*230,g(0,8*sn(u*4+i),1,i%2?3:-3,r(-120,-84,240,168,26,f),t(a,0,20,a.length>5?52:64,K)))).join('')+emo(u,820,1200,.88,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'CHAI WALA','KIRANA')},
{h:['AISE HI SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
const bank=(x,y,s,a='BANK')=>g(x,y,s,0,p('M-230,-100L0,-230L230,-100Z',CR),r(-220,-100,440,46,6,BL),...[-160,-55,55,160].map(x=>r(x-24,-54,48,190,6,W)),r(-240,136,480,48,8,'#C9D3DE'),t(a,0,-118,60,K));
exports.S[3].d=u=>bank(300,960,1)+pop(u,.6,300,780,g(0,0,1,-6,r(-190,-64,380,128,22,R),t('KAL AANA!',0,26,72,W)))+emo(u,800,1190,.95,'dukh',O,'#D98A17');
