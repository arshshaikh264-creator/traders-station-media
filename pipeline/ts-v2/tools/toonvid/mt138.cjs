// TS 138 M: tortoise and rabbit, investing and trading
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,dada,X,OK,phone,fly,rain,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,num,scale}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,cal,arr,fol,board,line,list,ink}=require('./tkit.cjs'),{train,rocket,truck,kachhua,khargosh,jar,form}=require('./pkit.cjs');
exports.S=[
{h:['TRADING YA INVESTING?','91 KHARGOSH HAARE',R,BG.r],d:u=>khargosh(300,925,.78,u)+kachhua(300,1170,.78,u)+emo(u+.5,840,1190,.86,'confuse')},
{h:['IS RACE MEIN','100 MEIN SE 91 HAARE',R,BG.r],d:u=>khargosh(290,960,.92,u*.3)+pop(u,.7,320,1200,pill(0,0,-3,'91 / 100',R,86))+emo(u,820,1190,.92,'shock')},
{h:['KHARGOSH = TRADER','FATAFAT KHAREEDO-BECHO',Y,BG.y],d:u=>khargosh(300+40*sn(u*3),915,.85,u)+['MINUTE','GHANTE','DIN'].map((a,i)=>pop(u,1+i*.5,[175,435,300][i],[1110,1110,1215][i],pill(0,0,i%2?3:-3,a,[R,O,GR][i],46))).join('')+emo(u,850,1200,.8,'lalach')},
{h:['KACHHUA = INVESTOR','AARAAM SE',G,BG.g],d:u=>kachhua(310,930,1,u)+pop(u,1.6,310,1180,pill(0,0,-3,'10 SAAL',Y,96))+emo(u,850,1200,.8,'khush')},
{h:['KHARGOSH KO CHAHIYE','TIME, SCREEN, PLAN',Y,BG.b],d:u=>list(u-.7,['TIME','SCREEN','PLAN'],300,830,O,1,.5,460)+emo(u,830,1190,.9,'idea')},
{h:['KACHHUE KO CHAHIYE','BAS SABAR',G,BG.g],d:u=>kachhua(310,930,1,u)+pop(u,1.1,310,1180,pill(0,0,3,'SABAR',G,110))+emo(u,850,1200,.8,'khush')},
{h:['AB SUNO','SEBI KA NUMBER',Y,BG.y],d:u=>g(300,960,1,-4,r(-200,-240,400,480,22,W),t('SEBI',0,-120,110,BL),p('M-150,-60H150M-150,0H150M-150,60H60','none',14,'#B9C4D8'),t('? ?',0,180,120,R))+emo(u,820,1190,.92,'confuse')},
{h:['F&O KARNE WAALE','91% GHAATE MEIN',R,BG.r],d:u=>Array.from({length:100},(_,i)=>u>i*.014-.1?c(84+(i%10)*52,770+Math.floor(i/10)*50,19,i<91?R:G,5):'').join('')+emo(u,850,1200,.8,'shock')},
{h:['KUL GHAATA','₹1 LAKH CRORE+',R,BG.r],d:u=>rain(u,6,720,1280,.3).replace(/NaN/g,'0')+pop(u,.5,310,980,g(0,0,1,-4,burst(0,0,270,200,R),t('₹1 LAKH',0,-10,104,W),t('CRORE',0,84,100,Y)))+emo(u,850,1200,.8,'dukh')},
{h:['TRADING BURI?','NAHI!',G,BG.g],d:u=>board(330,930,.95,-2,line(u+.2,[3,2.4,3.4,3,4.4,4,5],-250,-140,500,280,G,1))+pop(u,1.2,330,1200,pill(0,0,-3,'BURI NAHI HAI',G,62))+emo(u,860,1200,.78,'idea')},
{h:['BINA SEEKHE','MAT KOODO!',R,BG.r],d:u=>g(300,980,1.1,3*sn(u*7),p('M0,-210L230,180H-230Z',Y),t('!',0,130,260,K))+emo(u,820,1190,.92,'gussa')},
{h:['PEHLE KACHHUA BANO','PHIR TRAINING LO',G,BG.g],d:u=>kachhua(290,850,.78,u)+pop(u,2,310,1185,khargosh(0,0,.68,u))+emo(u,850,1200,.8,'khush')},
{h:['TUM KAUN HO?','KACHHUA YA KHARGOSH',Y,BG.b],d:u=>kachhua(290,850,.78,u)+khargosh(300,1190,.68,u)+emo(u,840,1190,.86,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'KACHHUA','KHARGOSH')},
{h:['ROZ AISE SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
