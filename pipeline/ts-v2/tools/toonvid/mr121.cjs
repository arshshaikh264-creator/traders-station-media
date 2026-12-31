// arshad r121 M: the plane that came back, and stop loss. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,dada,dadi,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,scale,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,card,shop,pipe,chart,candle,plane,engine,smoke,fire,waves,shotp,slip,priceTag}=require('./h3.cjs');
const fol=u=>rain(u,6,700,1500,.2)+dada(u,200,1080,.86,'happy',1)+dadi(u,880,1080,.86,'happy',2)+emo(u,540,1100,.9,'khush')+g(540,1290+sn(u*5)*8,1+.04*sn(u*8),0,r(-250,-66,500,132,66,G),t('+ FOLLOW',0,32,96,K));
const fauji=(u,x,y,s,m,ph=0)=>man(u,x,y,s,m,'#6E8B4A','#54703A','none',ph)+g(x,y-128*s+7*sn(u*2.6+ph),s,0,p('M-128,-20C-140,-110 140,-110 128,-20Z','#54703A'),r(-134,-34,268,34,14,'#3A4F28'),c(0,-58,22,Y,7));
const sky=(y,u)=>[0,1,2].map(i=>{const x=((i*430+u*50)%1300)-100;return g(x,y+i*70,.8,0,p('M-90,30C-130,30 -130,-20 -84,-20C-70,-70 0,-70 14,-30C60,-50 100,-10 76,30Z','#ffffff33',0))}).join('');
const insta=(x,y,s,q,...k)=>phone(x,y,s,q,...k);
exports.S=[
{h:['JANG SE LAUTA PLANE','GOLIYON SE CHHALNI',Y,BG.b],d:u=>sky(720,u)+plane(520,1010+10*sn(u*3),1.42,-4+2*sn(u*2),u,1)},
{h:['ARMY BOLI, JAHAN CHHED','WAHIN MAZBOOT KARO',Y,BG.g],d:u=>plane(560,850,1.12,-3,u,2)+fauji(u,280,1210,.78,'smile')+pop(u,.2,750,1150,say(0,0,.84,4,W,'YAHAN!',84,-1))},
{h:['AUR YAHI HOTI SABSE','BADI GALTI!',R,BG.r],d:u=>emo(u,540,1180,.96,'shock','#6E8B4A','#54703A')+pop(u,.1,190,830,X(0,0,1.2))+pop(u,.25,890,830,X(0,0,1.2))},
{h:['GANITAGYA ABRAHAM WALD NE','ULTA SOCHA',Y,BG.b],d:u=>g(300,960,1,-2,r(-220,-190,440,380,18,'#1F5B3A'),r(-220,-190,440,380,18,'none',14,'#8A4B22'),plane(-10,0,.6,0,u,1),t('?',160,-90,120,Y))+emo(u,800,1190,.86,'idea','#7A5BD0','#5A3FA8')},
{h:['ENGINE PAR CHHED','KYUN NAHI?',Y,BG.y],d:u=>engine(310,1000,1.2,u*30)+emo(u,800,1190,.86,'confuse','#7A5BD0','#5A3FA8')},
{h:['JINKE ENGINE PAR','GOLI LAGI',R,BG.r],d:u=>smoke(800,900,1.4,u)+plane(500,980+30*u,1.3,8,u,0,1)+fire(870,930+30*u,1.4,u)+fire(800,960+30*u,1.1,u,2)},
{h:['WO PLANE WAPAS','AAYE HI NAHI',R,BG.b],d:u=>plane(540,1010+60*Math.min(1,u/2),1.15,38,u,0,1)+waves(1160,u)+[0,1,2].map(i=>{const q=(u*.7+i/3)%1;return `<g opacity="${1-q}">`+c(330+i*190,1130-240*q,16+10*q,'#CFE3F5',7)+'</g>'}).join('')},
{h:['AB APNA KHOLO','INSTAGRAM',Y,BG.r],d:u=>insta(310,1000,1.15,-4+2*sn(u*3),g(0,-20,1,0,r(-110,-110,220,220,60,'#E1306C'),c(0,0,52,'none',18,W),c(66,-66,14,W,0),r(-84,-84,168,168,46,'none',16,W)))+man(u,790,1180,.94,'smile','#4FC3FF','#2D93CC','none')},
{h:['PROFIT KE SCREENSHOT','LAUTE HUE PLANE',G,BG.g],d:u=>shotp(200,860,.8,-6)+pop(u,.15,430,830,shotp(0,0,.8,3,'+₹80,000'))+pop(u,1.4,780,850,plane(0,0,.72,-4,u,1))+emo(u,760,1230,.8,'lalach')},
{h:['JINKA PAISA DOOBA','WO POST NAHI KARTE',R,BG.r],d:u=>emo(u,770,1180,.92,'dukh')+insta(300,1000,1.05,-4,t('POST',0,-90,80,'#9aa3b5'),X(0,20,.9))},
{h:['SEBI KA HISAAB','F&O, PICHHLA SAAL',Y,BG.b],d:u=>S2.paper(320,970,1.15,-3,'SEBI',BL,t('F&O',0,-40,96,K),t('PICHHLA SAAL',0,50,46,K),r(-140,80,280,16,8,'#B9C4D8',0))+man(u,800,1190,.86,'smile',O,'#D98A17','none')},
{h:['100 MEIN SE LOSS MEIN','87 LOG',R,BG.r],d:u=>Array.from({length:100},(_,i)=>{const x=130+(i%20)*43,y=770+Math.floor(i/20)*72,l=i<87&&u>i*.012;return c(x,y-20,13,i<87?(l?R:'#C9CED8'):G,5)+r(x-15,y-6,30,34,10,i<87?(l?R:'#C9CED8'):G,5)}).join('')},
{h:['TOH TRADING KA','ENGINE KYA HAI?',Y,BG.y],d:u=>engine(300,990,1.15,u*40,Y)+emo(u,800,1190,.86,'confuse')},
{h:['TRADING KA ENGINE','STOP LOSS!',G,BG.g],d:u=>burst(540,1000,0,G,4,380+8*sn(u*6),36)+burst(540,1000,180,G,4,380+8*sn(u*6),36)+g(540,1000,1.4*Math.max(.86,eo((u+.4)/.4)),2*sn(u*3),p('M-80,-190H80L190,-80V80L80,190H-80L-190,80V-80Z',R),p('M-70,-166H70L166,-70V70L70,166H-70L-166,70V-70Z','none',10,W),t('STOP',0,-6,122,W),t('LOSS',0,96,104,W))},
{h:['LOSS KI HADD','PEHLE SE TAY',G,BG.g],d:u=>chart(340,930,1.2,-2,0,p('M-210,120H210','none',12,R,'stroke-dasharray="26 18"'),t('HADD',-120,106,46,R))+emo(u,810,1200,.82,'khush')},
{h:['TUMHARA SABSE BADA LOSS','KIS GALTI SE?',Y,BG.b],d:u=>emo(u,540,1190,.95,'confuse')+pop(u,.2,200,860,pill(0,0,-6,'TIP',O,72))+pop(u,.5,880,860,pill(0,0,6,'LALACH',R,62))},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'TIP!','LALACH')},
{h:['AISI SEEKH KE LIYE','FOLLOW KARO!',G,BG.g],d:fol}];
