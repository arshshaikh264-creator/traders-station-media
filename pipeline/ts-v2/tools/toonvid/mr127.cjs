// arshad r127 M: Tenali Rama, one grain of rice doubled on a chess board = compounding
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs'),{board,line,arr,tile}=require('./tkit.cjs');
const grain=(x,y,s,q=0)=>g(x,y,s,q,p('M-90,0C-60,-46 50,-50 92,-6C60,40 -50,46 -90,0Z',W),p('M-56,-8C-20,-26 30,-26 56,-12','none',6,'#D8DCE6'));
const crown=(x,y,s,q=0)=>g(x,y,s,q,p('M-120,40L-140,-70L-60,-10L0,-100L60,-10L140,-70L120,40Z',Y),c(0,-100,14,R,7),c(-140,-70,14,R,7),c(140,-70,14,R,7));
const raja=(u,x,y,s,k)=>emo(u,x,y,s,k,'#C2283A','#8E1726','none')+crown(x,y-205*s+7*sn(u*2.6)*s,s*.82);
const ten=(u,x,y,s,k)=>emo(u,x,y,s,k,O,'#D98A17');
const heap=(x,y,s)=>g(x,y,s,0,p('M-230,90C-190,-20 -80,-130 0,-130C80,-130 190,-20 230,90Z',W),...[[-120,40],[-50,-30],[30,-70],[90,0],[10,30],[150,60],[-30,70]].map(([a,b],i)=>g(a,b,.3,i*47,p('M-90,0C-60,-46 50,-50 92,-6C60,40 -50,46 -90,0Z',W,16))));
const sack=(x,y,s,q=0)=>g(x,y,s,q,p('M-110,110C-150,20 -110,-70 -60,-90H60C110,-70 150,20 110,110Z','#D9A866'),p('M-64,-90L-84,-140L-20,-118L20,-140L84,-140L64,-90Z','#F0CB92'),p('M-70,-86H70','none',14,'#8A4B22'),grain(0,20,.62,-10));
const sq=(x,y,s,n,lab={})=>g(x,y,s,0,r(-290,-290,580,580,18,'#8A4B22'),...Array.from({length:64},(_,i)=>{const a=i%8,b=i>>3;return r(-264+a*66,-264+b*66,66,66,0,i<n?Y:(a+b)%2?'#B98250':'#F4DDB5',4)}));
const godam=(x,y,s,door=1)=>g(x,y,s,0,p('M-240,-60L0,-200L240,-60Z',R),r(-210,-60,420,260,8,'#F2B765'),r(-110,-10,220,210,6,door?'#2A1B18':'#8A4B22'),t('GODAM',0,-84,58,W));
exports.S=[
{s:[['deep_whoosh',0,.35],['magic_reveal','maang',.35]],h:['RAJA BOLA','JO CHAHIYE, MAANG LO!',Y,BG.b],d:u=>raja(u+.5,540,1190,1.12,'khush')+burst(540,960,0,Y,14,420+10*sn(u*6),40)},
{s:[['pop','ek',.45]],h:['TENALI RAMA NE MAANGA','CHAWAL KA EK DAANA!',G,BG.g],d:u=>burst(300,960,0,Y,14,190+12*sn(u*6),40)+grain(300,960,1.7,-12+3*sn(u*3))+ten(u,800,1190,.92,'idea')},
{s:[['vine_boom','khaali',.45]],h:['USI DAANE NE','GODAM KHAALI KAR DIYA!',R,BG.r],d:u=>godam(310,1010,1)+pop(u,1.1,310,1130,pill(0,0,-4,'KHAALI',R,74))+raja(u,810,1210,.84,'shock')},
{s:[['click','shatranj',.4],['swish_zoom','dogune,',.3]],h:['HAR KHAANE MEIN','DAANE DOGUNE KARO',Y,BG.b],d:u=>sq(330,980,.9,Math.floor(Math.max(0,u-1)*3.2))+ten(u,840,1220,.76,'idea')},
{s:[['pop','1,',.4],['pop','2,',.4],['pop','4.',.4]],h:['PEHLE MEIN 1, PHIR 2','PHIR 4',Y,BG.b],d:u=>[1,2,4].map((n,i)=>pop(u,.1+i*.85,210+i*330,960,r(-145,-150,290,300,16,i%2?'#B98250':'#F4DDB5'),...Array.from({length:n},(_,k)=>grain((k%2-(n>1?.5:0))*120,(k>>1)*80-(n>2?60:20),.5,-10+k*14)),t(''+n,0,128,84,K))).join('')+man(u,540,1310,.66,'smile',O,'#D98A17','none')},
{s:[['pop','1,024',.4],['click','hansta',.35]],h:['11VE KHAANE PAR','SIRF 1,024 DAANE',Y,BG.y],d:u=>heap(280,960,.62)+pop(u,.9,280,1130,pill(0,0,-3,'1,024',W,96))+raja(u,790,1200,.95,'khush')},
{s:[['vine_boom','10',.45]],h:['21VE KHAANE PAR','10 LAKH KE PAAR!',R,BG.r],d:u=>sack(180,1120,.85,-4)+sack(390,1120,.85,4)+pop(u,.2,285,930,sack(0,0,.85))+pop(u,.7,285,770,pill(0,0,-3,'10 LAKH+',Y,84))+raja(u,800,1200,.92,'darr')},
{s:[['riser',0,.25],['wrong','saikdon',.35]],h:['AAKHIRI KHAANE TAK','SAIKDON SAAL KI FASAL!',R,BG.r],d:u=>g(290,980,1+.03*sn(u*4),0,c(0,0,200,'#3EA0E0'),p('M-150,-90C-90,-160 20,-150 10,-80C0,-20 -60,-40 -80,20C-100,60 -170,10 -150,-90Z',GR),p('M40,20C90,-30 170,0 150,70C130,130 60,160 40,110Z',GR))+[0,1,2,3,4,5].map(i=>grain(290+250*Math.cos(u*.8+i*1.05),980+250*Math.sin(u*.8+i*1.05),.42,i*50)).join('')+raja(u,810,1210,.86,'shock')},
{s:[['magic_reveal','compounding.',.4]],h:['YAHI HAI COMPOUNDING','SHURU MEIN MAZAAK',G,BG.g],d:u=>board(368,920,1.02,0,line(u,[1,1.1,1.3,1.6,2.1,3.2,5.4,9.5],-250,-150,490,300,G,1.6))+emo(u,820,1210,.82,'idea',B,'#2D93CC')},
{s:[['cash_register','₹10,000',.4]],h:['₹10,000 LAGAYE','MAAN LO 12% SAALANA',Y,BG.b],d:u=>[0,1,2].map(i=>note(290,830+i*62,1.5,-5+i*5+2*sn(u*3+i))).join('')+pop(u,1.3,290,1120,pill(0,0,-3,'₹10,000',W,88))+emo(u,800,1190,.92,'khush',B,'#2D93CC')},
{s:[['click','₹31,000',.4]],h:['10 SAAL MEIN','SIRF ₹31,000',Y,BG.y],d:u=>tile(290,940,1.15,-3,'10 SAAL','₹31,000',Y,400)+emo(u,800,1190,.92,'confuse',B,'#2D93CC')},
{s:[['magic_reveal','₹3',.45]],h:['AUR 30 SAAL MEIN','KAREEB ₹3 LAKH!',G,BG.g],d:u=>Z.rain(u,7,700,1400)+tile(290,940,1.15+.03*sn(u*6),-3,'30 SAAL','₹3 LAKH',G,400)+emo(u,800,1190,.92,'lalach',B,'#2D93CC')},
{s:[['pop','₹21,000',.35],['cash_register','₹2',.45]],h:['PEHLE 10 SAAL: +₹21,000','AAKHIRI 10: +₹2 LAKH!',G,BG.g],d:u=>{const a=40*eo(u/.6),b=400*eo((u-2.1)/.9);return r(120,1200-a,170,a+2,8,Y)+t('+₹21K',205,1130-a*.2,64,W)+(u>2.1?r(390,1200-b,170,b,8,G)+t('+₹2 LAKH',475,1172-b,64,W):'')+p('M80,1200H620','none',10,W)+emo(u,830,1210,.82,u>2.1?'shock':'confuse',B,'#2D93CC')}},
{s:[['wrong','guarantee',.35]],h:['12% BAS MISAAL HAI','GUARANTEE NAHI',R,BG.r],d:u=>Z.S2.paper(290,970,.98,-3,'GUARANTEE',BL,t('12%',0,30,150,K),p('M-130,110H130M-130,160H60','none',10,'#B9BECb'))+pop(u,.6,290,1000,Z.X(0,0,1.6))+emo(u,800,1190,.92,'gussa',B,'#2D93CC')},
{s:[['sad','ruk',.4]],h:['BEECH MEIN NIKLA','10VE KHAANE PAR RUKA',R,BG.r],d:u=>sq(330,980,.9,10)+stop(330,1040,.72+.03*sn(u*6),0,'RUKA')+emo(u,840,1220,.76,'dukh',B,'#2D93CC')},
{s:[['pop','kya',.4]],h:['TUM HOTE TOH','RAJA SE KYA MAANGTE?',Y,BG.b],d:u=>raja(u,280,1190,.82,'khush')+emo(u,800,1190,.86,'confuse',B,'#2D93CC')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'EK DAANA','SONA')},
{s:[['magic_reveal',.1,.3]],h:['AISI KAHANIYAN CHAHIYE?','FOLLOW KARO!',G,BG.g],d:fol}];
