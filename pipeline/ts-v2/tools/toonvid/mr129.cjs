// arshad r129 M: mystery blasts in Iran on New Year's night -> oil -> your pocket
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,phone,K,sn,eo,cl,pop,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say}=require('./mkit.cjs'),{emo,puff}=require('./emo.cjs'),{pill,slip,waves,fire,priceTag}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs'),{cal,tile,board,line,arr}=require('./tkit.cjs');
const me=(u,x,y,s,k,ps)=>emo(u,x,y,s,k,B,'#2D93CC',ps);
const blast=(x,y,R0,u)=>g(x,y,1,u*12,p('M'+Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,q=(i%2?.62:1)*R0*(1+.07*sn(u*11+i*2));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FF7A1A'),p('M'+Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=(i%2?.3:.55)*R0*(1+.09*sn(u*13+i));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FFD21F',0));
// night town: houses with lit windows; a blast glow behind them
const town=(x,y,s,u,o=1)=>g(x,y,s,0,c(150,-230,52,'#FFF3C4'),...(o?[blast(-10,-60,200,u),puff(-110,-210-10*sn(u*2),1.5),puff(90,-240+10*sn(u*2.4),1.2)]:[]),...[[-250,120,190],[-120,110,130],[0,120,220],[130,120,160]].map(([a,w,h],i)=>r(a,130-h,w,h,6,['#3B4A7A','#4B5B90','#33406B','#4B5B90'][i])+[0,1].map(k=>r(a+20+k*46,130-h+30,28,34,4,(i+k)%2?'#FFD21F':'#8FA0B5',5)).join('')));
const drum=(x,y,s,q,f=R)=>g(x,y,s,q,r(-90,-130,180,260,20,f),p('M-90,-50H90M-90,50H90','none',8),p('M0,-26C-26,4 -22,30 0,30S26,4 0,-26Z',K,0));
const ship=(x,y,s,q,f='#C0392B')=>g(x,y,s,q,r(110,-150,110,110,10,W),r(130,-132,28,26,4,'#8FD3FF',6),r(172,-132,28,26,4,'#8FD3FF',6),r(150,-205,36,56,6,O),...[0,1,2].map(i=>r(-210+i*100,-76,80,40,16,'#C9D3DE',8)),p('M-280,-40H250L210,70H-220Z',f),p('M-270,-6H238','none',8,W));
const ind=(x,y,s,q=0)=>g(x,y,s,q,r(-110,-72,220,48,0,'#FF9933',0),r(-110,-24,220,48,0,W,0),r(-110,24,220,48,0,'#138808',0),r(-110,-72,220,144,4,'none',8),c(0,0,18,'none',5,'#1a3f9c'));
const hill=(d,y)=>p(d,y);
const pump=(x,y,s,q,a)=>g(x,y,s,q,r(-130,-210,260,420,26,R),r(-96,-170,192,130,14,'#0F2A3D',8),t(a,0,-82,64,'#FFD21F'),p('M0,0C-40,46 -34,96 0,96S40,46 0,0Z',Y,9),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',26),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',10,'#8FA0B5'),r(-160,200,320,40,10,'#5b6475'));
const pin=(x,y,s,a,u)=>g(x,y-14*Math.abs(sn(u*4)),s,0,p('M0,0C-70,-90 -66,-170 0,-170S70,-90 0,0Z',R),c(0,-108,24,W,7))+pill(x,y+56,0,a,Y,44);
const sea=(y,u,k)=>g(0,0,1,0,waves(y,u),k||'');
exports.S=[
{s:[['deep_whoosh',0,.35],['vine_boom','kisne',.45]],h:['AMERICA NE NAHI KIYA','TOH KISNE KIYA?',R,BG.r],d:u=>town(330,1020,1.02,u)+pop(u,-.4,180,760,g(0,0,1,-8+5*sn(u*3),t('?',0,60,190,Y)))+me(u+.5,800,1190,.92,'shock')},
{s:[['deep_whoosh','dhamake,',.4]],h:['NAYE SAAL KI RAAT','IRAN MEIN DHAMAKE',Y,BG.y],d:u=>cal(230,960,1.02,-6,'JANUARY','1')+(u>.9?town(620,1090,.9,u):town(620,1090,.9,u,0))+me(u,890,1230,.7,'darr')},
{s:[['cash_register','jeb',.4]],h:['ISKA BILL TUMHARI','JEB TAK AA SAKTA HAI',R,BG.r],d:u=>slip(290,950+10*sn(u*2),1,-6,'BILL',t('TEL',0,-50,80,K),t('₹ ? ?',0,70,110,R))+Z.fly(u,.3,740,1180,300,940,6,170)+me(u,800,1190,.92,'dukh')},
{s:[['pop','bandar',.4],['pop','qeshm',.4]],h:['JAGAH THI','BANDAR ABBAS, QESHM',Y,BG.b],d:u=>p('M-40,700H1120V900Q900,960 760,900T420,930T-40,880Z','#D9A85B')+g(0,0,1,0,p('M-40,880Q190,980 420,930T760,900T1120,900V1900H-40Z','#2D93CC'))+p('M420,1110Q560,1040 720,1090Q700,1150 560,1160T420,1110Z','#D9A85B')+pop(u,.5,310,900,pin(0,0,1,'BANDAR ABBAS',u))+pop(u,1.3,590,1100,pin(0,0,1,'QESHM',u+1))+me(u,880,1240,.66,'idea')},
{s:[['wrong','nahi',.35]],h:['AMERICA BOLA','HUMNE NAHI KIYA',Y,BG.b],d:u=>Z.man(u,290,1190,.9,'worried','#3D5AFE','#2A3FBF','none')+pop(u,.3,380,800,say(0,0,1,-3,W,'HUM NAHI!',78,1))+me(u,820,1220,.84,'confuse')},
{s:[['vine_boom','koi',.35]],h:['IRAN BHI BOLA','HAMLA HUA HI NAHI!',R,BG.r],d:u=>Z.man(u,290,1190,.9,'worried','#1E9E46','#14702F','none')+pop(u,.2,400,800,say(0,0,1,3,GR,'KOI HAMLA NAHI!',66,1))+me(u,820,1220,.84,'shock')},
{s:[['pop','dhamake',.4]],h:['DHAMAKE KISKE THE?','AB TAK SAAF NAHI',Y,BG.y],d:u=>town(330,1030,1,u)+[0,1,2].map(i=>pop(u,.2+i*.35,120+i*180,740,t('?',0,50,170,[R,Y,G][i]))).join('')+me(u,810,1200,.88,'confuse')},
{s:[['swish_zoom','hormuz',.4]],h:['THEEK BAGAL MEIN','HORMUZ KA RAASTA',Y,BG.b],d:u=>r(-40,690,1160,700,0,'#2D93CC',0)+p('M-40,690H470Q420,820 500,900T400,1180T430,1400H-40Z','#D9A85B')+p('M1120,690H690Q650,800 700,920T620,1160T660,1400H1120Z','#C98F45')+ship(575,1240-((u*110)%430),.34,-4)+pill(210,900,-4,'HORMUZ',Y,62)+me(u,880,1230,.7,'idea')},
{s:[['vine_boom','hamla',.45]],h:['31 DECEMBER KO','TANKER PAR HAMLA',R,BG.r],d:u=>ship(330,1010+12*sn(u*2.4),1.05,2*sn(u*2))+(u>1.2?blast(250,900,170,u)+fire(290,930,1,u):'')+waves(1120,u)+me(u,850,1210,.76,'darr')},
{s:[['sad','laapata',.4]],h:['2 BHARATIYA NAAVIK','LAAPATA BATAYE GAYE',R,BG.b],d:u=>ind(300,830,1.15,-4+2*sn(u*2))+[190,400].map((x,i)=>g(x,1040+14*sn(u*2.2+i),1,8*sn(u*1.5+i),c(0,0,78,'none',44),c(0,0,78,'none',28,W),p('M-78,0A78,78 0 0 1 0,-78M78,0A78,78 0 0 1 0,78','none',28,R))).join('')+waves(1120,u)+me(u,820,1200,.84,'dukh')},
{s:[['cash_register','$90',.45]],h:['USI DIN KACHCHA TEL','$90 KE PAAR!',R,BG.r],d:u=>drum(210,1060,1.05,-4)+g(450,960,1,0,arr(0,60,1.5,R,-90))+pill(300,800,-3,'$'+Math.min(90.33,87.03+3.3*eo(u/2)).toFixed(2),Y,104)+me(u,810,1190,.9,'shock')},
{s:[['pop','40%',.4]],h:['HAMARA KAREEB 40% TEL','KHAADI KE DESHON SE',Y,BG.b],d:u=>[0,1,2,3,4].map(i=>pop(u,.2+i*.18,140+(i%3)*160,i<3?860:1080,drum(0,0,.62,0,i<2?R:'#5b6475'))).join('')+pop(u,1.4,510,1080,pill(0,0,4,'40%',Y,92))+me(u,830,1200,.84,'idea')},
{s:[['vine_boom','₹15,000',.45]],h:['TEL SIRF $1 MEHNGA','+₹15,000 CRORE SE ZYADA',R,BG.r],d:u=>tile(200,880,.9,-4,'TEL','+$1',Y,300)+pop(u,1.6,320,1100,pill(0,0,3,'+₹15,000 CR',R,70))+me(u,830,1200,.84,'shock')},
{s:[['pop','pakka',.4]],h:['PETROL KAL MEHNGA?','YE PAKKA NAHI',Y,BG.y],d:u=>pump(280,970,1,0,'₹ ?')+me(u,800,1190,.92,'confuse')},
{s:[['wrong','mat',.4]],h:['DAR KI KHABAR PAR','SHARE MAT KHAREEDO',R,BG.r],d:u=>stop(290,960,1.15+.03*sn(u*6),-5,'RUKO')+me(u,800,1190,.92,'darr')},
{s:[['riser',.2,.2]],h:['TUM BATAO, TEL','$100 JAAYEGA?',Y,BG.b],d:u=>drum(190,1050,1,-5)+pop(u,.4,420,850,pill(0,0,4+3*sn(u*3),'$100 ?',Y,110))+me(u,800,1190,.92,'shock')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','NAHI')},
{s:[['magic_reveal',.1,.3]],h:['AISI KHABAR CHAHIYE?','FOLLOW KARO!',G,BG.g],d:fol}];
