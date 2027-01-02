// TS 134 M: four morning clues before the market opens on Monday
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,K,sn,eo,pop,man,X,OK,phone,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,num}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,cal,arr,fol,board,line,cdl}=require('./tkit.cjs');
const clock=(x,y,s,h,m,u,ring=0)=>g(x+(ring?sn(u*60)*7:0),y,s,ring?sn(u*50)*3:0,c(-120,-170,54,R),c(120,-170,54,R),p('M-110,160L-150,220M110,160L150,220','none',26),c(0,0,190,R),c(0,0,150,W),...Array.from({length:12},(_,i)=>g(0,0,1,i*30,p('M0,-134V-112','none',i%3?7:13))),g(0,0,1,h*30+m/2,p('M0,16V-72','none',22)),g(0,0,1,m*6,p('M0,20V-108','none',14,R)),c(0,0,15,K));
const dig=(x,y,s,a,f=Y)=>g(x,y,s,0,r(-230,-105,460,210,34,'#3A4156'),r(-204,-80,408,160,20,'#12202E'),t(a,0,52,146,f));
const drum=(x,y,s,a='TEL',f=BL)=>g(x,y,s,0,r(-130,-180,260,360,26,f),...[-180,-64,44,154].map(q=>r(-142,q,284,24,10,'#1E5FA8',8)),t(a,0,30,92,W));
const sun=(x,y,s,u)=>g(x,y,s,u*12,...Array.from({length:10},(_,i)=>g(0,0,1,i*36,p('M-18,-96L0,-146L18,-96Z',O,7))),c(0,0,84,Y));
const bell=(x,y,s,u)=>g(x,y,s,sn(u*14)*12,c(0,112,30,O),p('M-130,90C-90,50 -100,-110 0,-120C100,-110 90,50 130,90Z',Y),c(0,-128,20,O));
const row=(u,i,a,b,f,d)=>pop(u,d,300,760+i*138,g(0,0,1,0,r(-250,-58,500,116,24,f),t(a,-58,24,Math.min(62,300/(a.length*.58)),f==BL||f==R?W:K),t(b,172,24,62,f==BL||f==R?W:K)));
exports.S=[
{h:['MONDAY NIFTY GIREGA?','4 GHANTE PEHLE ISHAARA',Y,BG.b],d:u=>clock(300,980,1.1,5,15,u,1)+emo(u+.5,820,1190,.92,'shock')},
{h:['BAS PATA HO','DEKHNA KAHAN HAI',G,BG.g],d:u=>phone(290,960,.95,-4,'',t('?',0,90,300,R))+emo(u,800,1190,.95,'confuse')},
{h:['AAKHIRI ISHAARA','SAB BHOOL JAATE HAIN',R,BG.r],d:u=>[1,2,3,4].map((n,i)=>pop(u+.2,i*.12,190+(i%2)*220,850+Math.floor(i/2)*230,num(0,0,i==3?1.12+.08*sn(u*8):.95,i==3?'?':n,i==3?R:Y))).join('')+emo(u,820,1190,.92,'darr')},
{h:['1. SUBAH 4:30 BAJE','KACHCHA TEL',Y,BG.b],d:u=>dig(310,830,1,'4:30')+drum(310,1120,.72)+emo(u,830,1190,.88,'idea')},
{h:['THURSDAY KO TEL','$90 PAR BAND HUA',Y,BG.y],d:u=>drum(210,1040,1)+pop(u,.5,420,820,pill(0,0,-4,'$90',G,120))+emo(u,840,1190,.86,'confuse')},
{h:['BAHUT OOPAR KHULA?','MARKET PAR DABAAV',R,BG.r],d:u=>drum(150,1080,.8)+arr(150,850,.9,R,-90)+board(450,960,.62,0,line(Math.max(.05,u-.8),[8,7.4,7.8,6,5,3.4,2],-250,-140,500,290,'#FF5A5A',1.2))+emo(u,870,1210,.74,'dukh')},
{h:['2. PHIR 5:15 BAJE','GIFT NIFTY',G,BG.g],d:u=>dig(310,830,1,'5:15','#6FD3FF')+pop(u,.7,310,1100,pill(0,0,-3,'GIFT NIFTY',G,76))+sun(310,1240,.5,u)+emo(u,830,1190,.88,'khush')},
{h:['NIFTY KAHAN','KHUL SAKTA HAI?',Y,BG.b],d:u=>board(330,940,.98,0,p('M-270,0H270','none',8,Y,'stroke-dasharray="26 18"'),line(.9,[2,2.6,2.2,3],-260,-20,230,110,'#2EDB4E',1),g(150,-110+110*(1+sn(u*3)),1,0,c(0,0,44,Y,8),t('?',0,24,70,K)))+emo(u,860,1200,.78,'confuse')},
{h:['YE ISHAARA HAI','GUARANTEE NAHI',R,BG.r],d:u=>pop(u+.2,0,310,830,pill(0,0,-3,'ISHAARA',G,90)+OK(0,-130,.5))+pop(u,1.1,310,1130,pill(0,0,3,'GUARANTEE',R,76)+X(0,-116,.5))+emo(u,830,1190,.88,'gussa')},
{h:['3. 9:00 BAJE','PRE-OPEN',Y,BG.y],d:u=>dig(310,830,1,'9:00','#FFB04D')+pop(u,1.1,330,1100,pill(0,0,-3,'BHAAV BAN RAHA',Y,52))+emo(u,830,1190,.88,'idea')},
{h:['AUR 9:15 BAJE','MARKET KHULA!',G,BG.g],d:u=>bell(310,900,1.25,u)+pop(u,.4,310,1160,pill(0,0,-3,'9:15',G,110))+emo(u,830,1190,.88,'lalach')},
{h:['AB WO BAAT','JO SAB BHOOLTE HAIN',R,BG.r],d:u=>num(290,960,2.1+.08*sn(u*8),4,Y)+emo(u+.2,800,1190,.95,'shock')},
{h:['PEHLE 15 MINUTE','SIRF DEKHO!',G,BG.g],d:u=>board(330,930,.95,0,...[[0,90,R],[90,-60,G],[-60,120,R],[120,-20,G],[-20,-130,G],[-130,60,R]].map(([a,b,f],i)=>u>i*.28?cdl(-220+i*88,a,b,f,52):''))+pop(u,1.9,330,1210,pill(0,0,-3,'HAATH MAT LAGAO',Y,54))+emo(u,860,1200,.78,'darr')},
{h:['IN 4 MEIN SE','TUM KAUN SA DEKHTE HO?',Y,BG.b],d:u=>row(u,0,'TEL','4:30',O,-.1)+row(u,1,'GIFT NIFTY','5:15',BL,.1)+row(u,2,'PRE-OPEN','9:00',Y,.3)+row(u,3,'15 MINUTE','9:15',G,.5)+emo(u,850,1200,.8,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'GIFT','TEL')},
{h:['ROZ AISE SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
