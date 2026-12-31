// covers: @traders_station____ 121 (new Income Tax Act), 122 (IPO allotment odds)
const Z=require('/home/user/traders_station/toonvid/kit.cjs'),{g,p,r,c,t,burst,coin,note,K,wh,X,OK,phone}=Z,{num}=require('/home/user/traders_station/toonvid/mkit.cjs'),{emo}=require('/home/user/traders_station/toonvid/emo.cjs');
const {L1,L2}=require('./s2.cjs').k;
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#4FC3FF',W='#fff',CR='#FFF6DF',ink=f=>f==R?W:K;
const tile=(x,y,s,q,a,b,f,w=360)=>g(x,y,s,q,r(-w/2,-130,w,260,34,f),t(a,0,-34,56,ink(f)),t(b,0,82,Math.min(130,w/(b.length*.62)),ink(f)));
const arr=(x,y,s,f,q=0)=>g(x,y,s,q,p('M-70,-26H10V-70L90,0L10,70V26H-70Z',f));
const form=(x,y,s,q,h,a,f)=>g(x,y,s,q,p('M-160,-220H90L160,-150V220H-160Z',CR),t(h,-10,-120,h.length>4?64:100,K),...[0,1,2].map(i=>r(-110,-70+i*48,[220,170,200][i],18,9,'#CDBF98',0)),a?g(0,130,1,-7,r(-150,-60,300,120,20,f),t(a,0,36,a.length>4?66:100,ink(f))):'');
const house=(x,y,s)=>g(x,y,s,0,r(-150,-60,300,260,10,'#F2B765'),p('M-200,-40L0,-220L200,-40Z',R),r(-40,70,80,130,8,'#8A4B22'),r(-118,-10,64,64,6,'#FFE97A',7),r(54,-10,64,64,6,'#FFE97A',7));
const per=(x,y,s,f)=>g(x,y,s,0,c(0,-50,56,f==G?'#F6B98A':'#5b6475',10),p('M-90,90C-90,10 90,10 90,90Z',f,10));
const chair=(x,y,s,f=R)=>g(x,y,s,0,r(-70,-150,140,150,24,f),r(-90,-10,180,50,18,f),p('M-66,40V120M66,40V120','none',26),p('M-66,40V118M66,40V118','none',10,'#C9D3DE'));
const bag=(x,y,s)=>g(x,y,s,0,r(-60,-150,120,60,24,'#5b6475'),r(-130,-110,260,300,60,'#2F7BFF'),r(-90,20,180,120,24,B),p('M-90,60H90','none',8),r(-70,-60,140,24,12,'#1F55C0',7));
const A={'121_M':()=>tile(280,930,.92,-6,'FORM','16','#C9CDD6')+X(400,1010,.7)+tile(800,930,.98,5,'FORM','130',G)+arr(540,930,.9,Y)+form(270,1430,.95,-5,'ITR','2027',Y)+emo(.8,770,1500,1.1,'shock'),
'121_A':()=>form(310,1200,1.45,-6,'FORM 16','NAHI!',R)+X(470,1010,.95)+emo(1,790,1500,1.12,'confuse'),
'121_B':()=>house(300,1130,1.35)+g(300,1500,1,-5,r(-230,-80,460,160,30,GR),t('HRA 50%',0,34,104,K))+emo(1.2,790,1490,1.12,'khush')+[0,1].map(i=>note(200+i*190,1660,.9,-8+i*14)).join(''),
'121_C':()=>bag(300,1090,1.3)+g(300,1470,1,-4,r(-240,-150,480,300,34,CR),t('₹100',0,-34,96,'#8A93A5'),p('M-110,-62H110','none',14,R),t('₹3,000',0,100,128,'#1E9E46'))+emo(1,800,1490,1.1,'khush'),
'122_M':()=>[0,1,2].flatMap(j=>[0,1,2,3,4,5].map(i=>(j==1&&i==2)?per(130+i*164,850+j*150,.92,G):per(130+i*164,850+j*150,.8,['#3b4a7a','#5a3b7a','#2f6b62'][(i+j)%3]))).join('')+g(300,1440,1,-6,r(-200,-120,400,240,34,Y),t('SIRF',0,-26,72,K),t('271',0,92,140,K))+emo(1,790,1540,1.05,'dukh'),
'122_A':()=>phone(300,1230,1.3,-6,r(-145,-190,290,120,20,'#DDE6F5',6),t('IPO',0,-104,76,K),r(-145,-40,290,200,20,R,7),t('NOT',0,46,84,W),t('ALLOTTED',0,120,54,W))+emo(1,800,1490,1.12,'gussa'),
'122_B':()=>form(300,1085,1.12,-6,'IPO','104 BAAR',Y)+g(300,1500,1,-4,r(-210,-90,420,190,30,R),t('SIRF 9%',0,42,104,W))+emo(1,790,1490,1.12,'shock'),
'122_C':()=>[0,1,2].map(i=>chair(200+i*170,1130,1,i==1?GR:R)).join('')+g(285,1480,1,-4,r(-220,-110,440,220,30,Y),t('271',0,-4,120,K),t('KURSIYAN',0,78,60,K))+[0,1,2,3,4].map(i=>per(560+i*110,850+(i%2)*46,.6,['#3b4a7a','#5a3b7a','#2f6b62'][i%3])).join('')+emo(1,800,1500,1.1,'confuse')};
const T={'121_M':['2027 KA ITR','BILKUL ALAG!',Y,'Form 16, 80C, sabke number badle'],'121_A':['FORM 16 AB','MILEGA NAHI?','#FF4438','Uski jagah aaya naya number'],'121_B':['KIRAAYE PAR','TAX BACHAO!',G,'Bengaluru, Pune walon ke liye khabar'],'121_C':['BACHCHE KI PADHAI','TAX MEIN CHHOOT!',G,'₹100 se seedhe ₹3,000 mahina'],
'122_M':['ARZI 3 LAKH','NUMBER 271 KA!','#FF4438','IPO kyun nahi milta?'],'122_A':['HAR BAAR','NOT ALLOTTED?','#FF4438','Galti tumhari nahi hai'],'122_B':['104 BAAR BHARA','CHANCE 9%?',Y,'IPO allotment ka asli hisaab'],'122_C':['271 KURSIYAN','3 LAKH LOG!',Y,'IPO ki bheed kya batati hai?']};
module.exports=Object.keys(A).map(n=>({n,bg:T[n][2]=='#FF4438'?'#2a1420':'#10231a',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
