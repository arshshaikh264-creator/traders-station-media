// TS 119 M: six scams of 2026. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,dada,dadi,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,cuffs,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs');
const pill=(x,y,q,a,f,z=80)=>g(x,y,1,q,r(-a.length*z*.31-30,-z*.72,a.length*z*.62+60,z*1.42,24,f),t(a,0,z*.33,z,f==R||f==BL?W:K));
const folder=(x,y,s,q,n,a,f)=>g(x,y,s,q,p('M-330,-200V-250Q-330,-272 -306,-272H-90L-50,-222H306Q330,-222 330,-198V-160Z','#C98445'),r(-330,-200,660,440,26,'#F2B765'),r(-230,-90,460,220,14,CR),t(a,0,30,Math.min(96,430/(a.length*.58)),f==Y?'#C98500':f),t('CASE FILE',0,96,44,K),num(-250,-210,.86,n,Y));
const file=(u,n,a,f)=>burst(540,1000,0,f,4,392+8*sn(u*6),36)+burst(540,1000,180,f,4,392+8*sn(u*6),36)+g(540,1000,1.06*Math.max(.86,eo((u+.4)/.4)),2.5*sn(u*3),folder(0,0,1,0,n,a,f));
const tower=(x,y,s,u)=>g(x,y,s,0,p('M-70,220L0,-120L70,220M-46,100H46M-26,0H26M-60,170L46,100L-26,0','none',18),p('M-70,220L0,-120L70,220M-46,100H46M-26,0H26M-60,170L46,100L-26,0','none',8,R),c(0,-130,20,Y),...[0,1,2].map(i=>{const q=(u*1.1+i/3)%1;return `<circle cx="0" cy="-130" r="${34+130*q}" fill="none" stroke="${R}" stroke-width="10" opacity="${1-q}"/>`}));
const sim=(x,y,s,q,f=Y)=>g(x,y,s,q,p('M-100,-140H40L100,-80V140H-100Z',f),r(-56,-30,112,110,14,'#C98500',7),p('M-56,6H56M-56,44H56M0,-30V80','none',5));
const bars=(x,y,s,on)=>g(x,y,s,0,...[0,1,2,3].map(i=>r(-92+i*50,60-34*(i+1),36,34*(i+1),6,on?GR:'#6b7285',6)),on?'':X(0,0,.75));
const police=(u,x,y,s)=>thief(u,x,y,s,'smile','none')+g(x,y-128*s+7*sn(u*2.6),s,0,p('M-128,-20C-140,-120 140,-120 128,-20Z','#B98A4A'),r(-134,-34,268,34,14,'#5A3A1A'),c(0,-58,22,Y,7));
const apk=(x,y,s,q)=>g(x,y,s,q,p('M-110,-140H50L110,-80V140H-110Z',W),r(-130,-20,260,96,18,R),t('APK',0,54,84,W));
exports.S=[
{h:['2026 KE YE','6 SCAM',R,BG.r],d:u=>[1,2,3,4,5,6].map(i=>g(200+((i-1)%3)*340,790+Math.floor((i-1)/3)*250+6*sn(u*4+i),1,sn(u*3+i)*2,p('M-140,-84V-104Q-140,-116 -128,-116H-46L-28,-92H128Q140,-92 140,-78V-60Z','#C98445',9),r(-140,-84,280,180,16,'#F2B765'),t(''+i,0,60,150,i%2?R:BL))).join('')+emo(u+.5,540,1225,.5,'darr')},
{h:['CHAUTHE NE UDAYE','₹14 CRORE!',Y,BG.r],d:u=>thief(u,790,1130,1,'smile','none')+S2.bag(560,1130,.95,4*sn(u*4),'₹')+emo(u,250,1190,.8,'dukh')+fly(u,.1,250,1050,720,1050,10,230)},
{h:['AUR CHHATHA','SABSE ASLI!',Y,BG.y],d:u=>phone(540,1030,1.06,2*sn(u*3),c(0,-60,96,'#CFE3F5'),t('?',0,0,190,BL),r(-130,80,260,70,16,R),t('LIVE',0,132,60,W))+emo(u,200,1200,.6,'confuse')+pop(u,.7,870,1150,num(0,0,1.25,6,Y))},
{h:['SCAM NUMBER 1','WALLET APP',Y,BG.b],d:u=>file(u,1,'WALLET APP',R)},
{h:['DOST JODO,','PAISA KAMAO?',G,BG.g],d:u=>emo(u,300,1170,.86,'lalach')+phone(790,1000,1.06,4,t('REFER',0,-150,72,K),t('& EARN',0,-80,72,K),t('₹₹₹',0,40,110,'#1E9E46'),r(-130,100,260,90,24,GR),t('JODO',0,165,66,K))},
{h:['POLICE KE MUTABIK','6.5 LAKH LOG',R,BG.r],d:u=>{const n=[[540,730,1],[380,900,2],[700,900,2],[220,1080,3],[430,1080,3],[650,1080,3],[860,1080,3]];return p('M540,780L380,860M540,780L700,860M380,950L220,1030M380,950L430,1030M700,950L650,1030M700,950L860,1030','none',14,W)+n.map(([x,y,k],i)=>{const q=u>.5+k*.22&&i;return g(x,y+(q?10*sn(u*9+i):0),1,0,c(0,-26,44,i?SK:'#1C2130'),p('M-66,70C-60,6 60,6 66,70Z',i?(q?'#8FA0B5':B):R),q?X(0,10,.62):'')}).join('')+pop(u,1,540,1240,pill(0,0,0,'PAISA PHANSA',R,60))}},
{h:['SCAM NUMBER 2','NAKLI SMS',Y,BG.b],d:u=>file(u,2,'NAKLI SMS',BL)},
{h:['NAAM BANK KA','BHEJA THUG NE!',R,BG.r],d:u=>phone(320,1000,1.12,-4,r(-146,-250,292,80,14,BL),t('AAPKA BANK',0,-194,46,W),r(-140,-140,280,190,24,'#DDE6F5',6),t('KYC karo',0,-76,54,K),t('LINK DABAO',0,10,48,R))+pop(u,.3,320,1200,X(0,0,.8))+tower(760,870,1,u)+thief(u,820,1200,.68,'smile','none')},
{h:['SCAM NUMBER 3','SIM SWAP',Y,BG.b],d:u=>file(u,3,'SIM SWAP',R)},
{h:['NETWORK GAYAB?','BANK KO CALL!',G,BG.r],d:u=>u<1.35?emo(u,300,1170,.88,'shock')+phone(790,1000,1.08,sn(u*30)*2,bars(0,-90,1.1,false),t('NO',0,70,90,R),t('SERVICE',0,150,64,R)):emo(u-1.35,300,1170,.88,'gussa')+phone(790,1000,1.08,sn(u*28)*2.5,t('BANK',0,-130,90,BL),c(0,10,84,GR),t('CALL',0,34,66,K),t('ABHI!',0,190,84,K))},
{h:['SCAM NUMBER 4','DIGITAL ARREST',Y,BG.b],d:u=>file(u,4,'DIGITAL ARREST',R)},
{h:['2 HAFTE TAK','CALL PAR QAID!',R,BG.r],d:u=>phone(310,1020,1.1,-3,r(-150,-290,300,560,30,'#22304f',7),g(0,60,.62,0,police(u,0,0,1)),r(-120,-268,240,60,14,R),t('LIVE',0,-222,52,W))+emo(u,800,1170,.86,'darr')+pop(u,.9,800,770,cuffs(0,0,.85,4*sn(u*4)))},
{h:['POLICE VIDEO CALL PAR','ARREST NAHI KARTI',G,BG.g],d:u=>emo(u,790,1170,.88,'idea')+cuffs(310,900,1.35,4*sn(u*3),cl((u-.6)/.5))+pop(u,.7,310,900,X(0,0,1.7))+pop(u,1.3,310,1160,pill(0,0,-3,'JHOOTH HAI',R,72))},
{h:['SCAM NUMBER 5','NAKLI CHALLAN',Y,BG.b],d:u=>file(u,5,'NAKLI CHALLAN',R)},
{h:['FILE KHOLI?','PHONE THUG KA!',R,BG.r],d:u=>phone(330,1000,1.14,-4+sn(u*30)*(u>.8?2.5:0),t('CHALLAN',0,-190,62,K),t('₹500',0,-120,72,R),g(0,50,.8,0,apk(0,0,1,0)))+(u>.8?thief(u,800,1130,.98,'smile','none')+pop(u,.9,640,1010,g(0,0,1,0,p('M80,40L-60,0','none',60),p('M80,40L-60,0','none',38,'#4B5263'))):emo(u,800,1170,.86,'confuse'))},
{h:['AUR NUMBER 6','DEEPFAKE!',R,BG.y],d:u=>file(u,6,'DEEPFAKE',R)},
{h:['PAKKA RETURNS?','SAB AI KA!',R,BG.r],d:u=>{const a=u>1.9;return phone(330,1030,1.08,sn(u*30)*(a?2:0),r(-150,-290,300,560,30,a?'#451a22':'#1a2658',7),g(0,30,.62,0,man(u,0,0,1,a?'worried':'smile',W,'#D9DEE8','none')),a?g(0,20,1,-10,r(-140,-50,280,100,16,R),t('AI FAKE',0,28,72,W)):r(-130,170,260,74,14,GR)+t('21% PAKKA',0,224,50,K))+emo(a?u-1.9:u,800,1170,.86,a?'gussa':'lalach')}},
{h:['THAGI HO JAAYE?','1930',Y,BG.g],d:u=>burst(540,930,-90,G,16,340+12*sn(u*8),46)+wh('1930',540,1010,330,Y,0)+pop(u,.3,540,1150,pill(0,0,0,'PEHLA CALL',GR,84))+emo(u,540,1290,.01,'khush')},
{h:['KAUN SA MESSAGE','TUMHEIN AAYA?',Y,BG.b],d:u=>emo(u,540,1200,.7,'confuse')+[['SMS',160,850,BL],['CHALLAN',180,1080,R],['REFER',910,850,GR],['VIDEO',910,1080,O]].map(([a,x,y,f],i)=>pop(u,.1+i*.15,x,y+6*sn(u*4+i),pill(0,0,i%2?4:-4,a,f,54))).join('')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'CHALLAN!','NAKLI SMS!')},
{h:['SCAM SE BACHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>rain(u,6,700,1500,.2)+dada(u,200,1080,.86,'happy',1)+dadi(u,880,1080,.86,'happy',2)+emo(u,540,1100,.9,'khush')+g(540,1290+sn(u*5)*8,1+.04*sn(u*8),0,r(-290,-76,580,152,76,G),t('+ FOLLOW',0,36,110,K))}
];
