// arshad r122 M: the first-hour room with two doors. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,K,cl,eo,sn,pop,man,X,OK,Y,R,G,GR,B,BL,O,W,BG}=Z;
const {say,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,candle}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs');
const door=(x,y,o,f,up)=>g(x,y,1,0,g(-90,0,1,(up?-1:1)*o*62,r(0,-16,88,32,6,f),c(66,0,7,Y,4)),g(90,0,1,(up?1:-1)*o*62,r(-88,-16,88,32,6,f),c(-66,0,7,Y,4)));
const room=(x,y,s,q,o1,o2,...k)=>g(x,y,s,q,r(-300,-230,600,460,10,'#FFF6DF'),...[1,2,3].map(i=>p(`M-290,${-230+i*115}H290`,'none',4,'#E5D9B8')),r(-330,-262,340,40,8,GR),r(230,-262,100,40,8,GR),r(-330,222,340,40,8,R),r(230,222,100,40,8,R),door(120,-242,o1,'#C98445',1),door(120,242,o2,'#C98445',0),...k);
const cs=L=>L.map(([x,y,h,up])=>candle(x,y,h,44,up)).join('');
const L0=[[-240,60,90,1],[-180,0,80,1],[-120,40,70,0],[-60,-40,110,1],[0,-120,90,1],[60,-60,100,0],[120,20,110,0],[180,110,110,0]];
const clock=(x,y,s,u,a)=>g(x,y,s,0,c(0,0,130,W,12),...[0,1,2,3].map(i=>{const q=i*Math.PI/2;return p(`M${100*Math.cos(q)},${100*sn(q)}L${114*Math.cos(q)},${114*sn(q)}`,'none',10)}),g(0,0,1,u*120,p('M0,0V-88','none',12,R)),p('M0,0L44,30','none',14),c(0,0,13,K,0),t(a,0,216,72,W));
exports.S=[
{h:['ROZ SUBAH BANTA HAI','PRICE KA KAMRA!',Y,BG.b],d:u=>room(480,950,1.05,0,.9,.9,cs(L0.slice(0,4+Math.floor(u*4))))+emo(u+.5,850,1260,.66,'idea')},
{h:['TRICK YE HAI','DARWAZA KHULA KAB?',Y,BG.g],d:u=>room(400,930,.86,0,0,.5+.5*sn(u*4))+emo(u,830,1200,.8,'confuse')},
{h:['KABHI SIRF','KHULA DIKHTA HAI!',R,BG.r],d:u=>emo(u,540,1180,.98,'darr')+pop(u,.15,230,860,pill(0,0,-8,'DHOKHA',R,68))},
{h:['SUBAH KA PEHLA','1 GHANTA DEKHO',Y,BG.b],d:u=>clock(290,920,1.15,u*3,'1 GHANTA')+man(u,735,1180,.94,'smile','#7A5BD0','#5A3FA8','point')},
{h:['SABSE OOPAR KA PRICE','KAMRE KI CHHAT',G,BG.g],d:u=>room(540,970,1.1,0,0,0,cs(L0),pop(u,.3,0,-160,g(0,0,1+.05*sn(u*8),0,c(0,10,62,'none',14,Y))),pop(u,.5,-170,-176,pill(0,0,-3,'CHHAT',GR,56)))},
{h:['SABSE NEECHE KA PRICE','KAMRE KA FARSH',R,BG.r],d:u=>room(540,970,1.1,0,0,0,cs(L0),pop(u,.3,180,160,g(0,0,1+.05*sn(u*8),0,c(0,0,62,'none',14,Y))),pop(u,.5,-150,176,pill(0,0,3,'FARSH',R,56)))},
{h:['DONO PAR LINE KHEENCHO','YAHI 2 DARWAZE',Y,BG.y],d:u=>room(540,970,1.1,0,.9*cl((u-1.6)*2),.9*cl((u-1.8)*2),cs(L0),p(`M-300,-196H${-299+600*cl((u-.2)/.7)}`,'none',14,'#1E9E46'),p(`M-300,196H${-299+600*cl((u-.6)/.7)}`,'none',14,R))},
{h:['PRICE NIKLA BAAHAR','DARWAZA TODKAR!',R,BG.r],d:u=>room(400,870,.8,0,0,1,cs(L0.slice(0,7)))+g(497,1060+60*cl(u/.6),1,0,candle(0,0,210,46,0))+burst(497,1120,90,Y,5,150+8*sn(u*9),44)+emo(u,830,1200,.8,'shock')},
{h:['TOH DARWAZA','KHUL GAYA NA?',Y,BG.b],d:u=>emo(u,540,1160,1,'confuse')+pop(u,.1,220,880,say(0,0,.8,-6,W,'HAAN?',80,-1))},
{h:['RUKO!','ABHI NAHI!',R,BG.r],d:u=>burst(540,980,0,R,4,360+8*sn(u*8),40)+burst(540,980,180,R,4,360+8*sn(u*8),40)+stop(540,980,1.35*Math.max(.86,eo((u+.4)/.3)),3*sn(u*6),'RUKO!')},
{h:['POORI HONE DO','30 MINUTE KI CANDLE',Y,BG.y],d:u=>clock(270,920,1.05,u*2.4,'30 MIN')+g(545,960,1,0,candle(0,0,60+220*cl(u/1.6),80,0))+emo(u,830,1200,.8,'confuse')},
{h:['CANDLE ANDAR BAND HUI','DARWAZA BAND',R,BG.r],d:u=>room(410,930,.9,0,0,0,cs(L0.slice(0,7)),candle(200,120,130,46,0))+pop(u,.7,410,1250,pill(0,0,-3,'BAND HAI',R,70))+emo(u,860,1190,.74,'dukh')},
{h:['CANDLE BAAHAR BAND HUI','DARWAZA KHULA!',G,BG.g],d:u=>room(410,860,.8,0,0,1,cs(L0.slice(0,7)))+g(507,1110,1,0,candle(0,0,150,46,0))+pop(u,.7,240,1240,pill(0,0,-3,'KHULA!',G,74))+emo(u,830,1190,.82,'khush')},
{h:['YE KAAM NAHI KARTA','HAR BAAR',R,BG.r],d:u=>emo(u,740,1180,.95,'dukh')+[1,0,1,0].map((a,i)=>pop(u,.1+i*.14,190+(i%2)*170,850+Math.floor(i/2)*190,a?OK(0,0,.9):X(0,0,.9))).join('')},
{h:['PEHLE SE TAY RAKHO','STOP LOSS',G,BG.g],d:u=>stop(320,960,1.1*Math.max(.86,eo((u+.4)/.4)),2*sn(u*3),'STOP','LOSS')+emo(u,810,1190,.86,'khush')},
{h:['TUM KYA KARTE HO?','TURANT YA INTEZAAR',Y,BG.b],d:u=>pop(u,.1,250,850,pill(0,0,-6,'TURANT',R,74))+pop(u,.7,790,850,pill(0,0,6,'INTEZAAR',GR,70))+emo(u,540,1200,.9,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'TURANT!','INTEZAAR!')},
{h:['AISI SEEKH KE LIYE','FOLLOW KARO!',G,BG.g],d:fol}];
