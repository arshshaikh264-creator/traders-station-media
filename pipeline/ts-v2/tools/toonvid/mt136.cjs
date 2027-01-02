// TS 136 M: three SIPs for three goals
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,dada,X,OK,phone,fly,rain,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,num,scale}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,cal,arr,fol,board,line,list,ink}=require('./tkit.cjs'),{train,rocket,truck,kachhua,khargosh,jar,form}=require('./pkit.cjs');
const calcu=(x,y,s,q,a)=>g(x,y,s,q,r(-180,-250,360,500,34,'#3A4156'),r(-148,-218,296,116,14,'#BFE3B4'),t(a,0,-126,Math.min(100,270/(a.length*.6)),K),...Array.from({length:12},(_,i)=>r(-148+(i%3)*104,-74+Math.floor(i/3)*76,88,60,12,i==11?O:W,7)));
const ghar=(x,y,s)=>g(x,y,s,0,r(-150,-20,300,190,10,CR),p('M-195,-10L0,-180L195,-10Z',R),r(-36,50,72,120,6,'#8A4B22'),r(-118,20,62,62,6,'#6FD3FF',8),r(56,20,62,62,6,'#6FD3FF',8));
const car=(x,y,s,u)=>g(x,y+4*sn(u*14),s,0,p('M-140,-20L-90,-110H70L130,-20Z','#6FD3FF'),r(-210,-24,420,110,34,R),c(-110,90,46,K),c(110,90,46,K),c(-110,90,20,'#C9D3DE',0),c(110,90,20,'#C9D3DE',0));
exports.S=[
{h:['SIP SE ₹1 CRORE?','ZINDAGI BOLI: NAHI!',R,BG.r],d:u=>calcu(290,960,1.15,-4,'1 CRORE')+emo(u+.5,820,1190,.92,'shock')},
{h:['AUR WAJAH','RETURNS NAHI HAI!',Y,BG.y],d:u=>board(330,950,.95,-2,line(u+.2,[1,2,1.8,3,4,5],-250,-140,500,280,G,1))+pop(u,.9,330,950,X(0,0,1.6))+emo(u,860,1200,.78,'confuse')},
{h:['CALCULATOR MAANTA HAI','PAISA NAHI NIKLEGA',Y,BG.b],d:u=>calcu(290,960,1.1,3,'KABHI NAHI')+emo(u,820,1190,.92,'confuse')},
{h:['PAR PHIR AAYI','SHAADI!',Y,BG.y],d:u=>Array.from({length:11},(_,i)=>c(60+i*50,760+50*sn(i/10*Math.PI),22,i%2?O:Y,7)).join('')+g(300,1010,1,sn(u*5)*3,burst(0,0,230,170,R),t('SHAADI',0,34,110,W))+emo(u,820,1190,.92,'khush')},
{h:['PHIR GAADI','PHIR GHAR',Y,BG.b],d:u=>car(300,870,.95,u)+pop(u,.9,300,1150,ghar(0,0,.95))+emo(u,830,1190,.9,'lalach')},
{h:['HAR BAAR','WAHI SIP TOOTI!',R,BG.r],d:u=>g(300,970,1,0,g(-60-20*eo(u/.5),0,1,-10*eo(u/.5),p('M0,-150H-120V150H20L-20,70L30,0L-20,-70Z',GR)),g(60+20*eo(u/.5),0,1,10*eo(u/.5),p('M0,-150H130V150H20L-20,70L30,0L-20,-70Z',GR)),t('SIP',0,-180,120,W))+emo(u,820,1190,.92,'dukh')},
{h:['EK SIP NAHI','3 BANAO!',G,BG.g],d:u=>jar(150,900,.72,'LAMBA',GR,.7,1)+pop(u,.2,400,900,jar(0,0,.72,'BEECH','#6FA8FF',.55))+pop(u,.45,275,1190,jar(0,0,.72,'JALDI',O,.45))+emo(u,830,1190,.9,'idea')},
{h:['MAAN LO MAHINE KE','₹18,000 HAIN',G,BG.g],d:u=>[0,1,2,3,4,5].map(i=>pop(u,i*.07-.1,200+(i%2)*200,1150-Math.floor(i/2)*130,note(0,0,1.15,i%2?5:-5))).join('')+pop(u,.7,300,1225,pill(0,0,-3,'₹18,000',Y,80))+emo(u,820,1190,.92,'lalach')},
{h:['1. ₹6,000 RETIREMENT','CHHOONA NAHI!',R,BG.r],d:u=>jar(290,1010,1.1,'LAMBA',GR,.65+.05*sn(u*3),1)+emo(u,820,1190,.92,'gussa')},
{h:['2. ₹6,000 BEECH WAALA','SHAADI, YA GHAR',Y,BG.b],d:u=>jar(200,1000,.95,'BEECH','#6FA8FF',.55)+pop(u,1.4,460,1060,ghar(0,0,.6))+emo(u,840,1190,.86,'khush')},
{h:['3. ₹6,000 JALDI WAALA','FD YA SAVING',Y,BG.y],d:u=>jar(290,960,1,'JALDI',O,.42)+pop(u,1.8,315,1200,pill(0,0,-3,'FD / SAVING',G,62))+emo(u,820,1190,.92,'idea')},
{h:['AB GOA JAOGE','RETIREMENT SAFE!',G,BG.g],d:u=>c(430,770,70,Y)+g(250,1000,1,0,p('M-30,220C-50,80 -30,-40 20,-130C10,-20 0,100 20,220Z','#8A4B22'),...[[-170,-60],[-110,-190],[140,-190],[190,-60]].map(([a,b])=>p(`M20,-130Q${a*.5},${b-60} ${a},${b}Q${a*.4},${b+10} 20,-130Z`,'#38B544')),p('M-230,220H270','none',30,'#E8C98A'))+pop(u,.4,420,1090,pill(0,0,4,'GOA',Y,90))+emo(u,830,1190,.9,'khush')},
{h:['TUMHARA PEHLA','GOAL KYA HAI?',Y,BG.b],d:u=>g(290,960,1,0,c(0,0,190,R),c(0,0,140,W,8),c(0,0,92,R,8),c(0,0,42,Y,8))+emo(u,810,1190,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'GHAR','GOA')},
{h:['ROZ AISE SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
