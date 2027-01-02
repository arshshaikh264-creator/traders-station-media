// arshad r130 M: gold from mercury, claim against proof
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,dada,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,cert}=require('./mkit.cjs'),{emo,spark}=require('./emo.cjs'),{pill,engine}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs'),{cal,tile}=require('./tkit.cjs');
const me=(u,x,y,s,k,ps)=>emo(u,x,y,s,k,B,'#2D93CC',ps);
const bar=(x,y,s,q=0)=>g(x,y,s,q,p('M-130,60L-96,-30H96L130,60Z','#FFC21A'),p('M-96,-30L-70,-62H122L96,-30Z','#FFE98A'),p('M96,-30L122,-62L156,24L130,60Z','#D98A17'),t('GOLD',0,38,52,K));
const blast=(x,y,R0,u)=>g(x,y,1,u*12,p('M'+Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,q=(i%2?.62:1)*R0*(1+.07*sn(u*11+i*2));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FF7A1A'),p('M'+Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=(i%2?.3:.55)*R0*(1+.09*sn(u*13+i));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FFD21F',0));
const Q='#C9D3DE';
const flask=(x,y,s,q,f,u)=>g(x,y,s,q,p('M-40,-170H40V-50L130,120Q140,170 90,170H-90Q-140,170 -130,120L-40,-50Z','#EAF4FF'),p(`M-92,48Q-40,${34+8*sn(u*3)} 0,48T92,48L128,122Q136,164 90,164H-90Q-136,164 -128,122Z`,f,0),r(-56,-196,112,34,12,W),p('M-40,-170H40V-50L130,120Q140,170 90,170H-90Q-140,170 -130,120L-40,-50Z','none'),...[0,1,2].map(i=>c(-40+i*40,130-((u*60+i*40)%90),11,W,5)));
const blob=(x,y,s,u)=>g(x,y,s,0,`<ellipse cx="0" cy="0" rx="${120+6*sn(u*3)}" ry="${62-4*sn(u*3)}" fill="${Q}" stroke="${K}" stroke-width="11"/>`,p('M-70,-18Q-40,-42 0,-40','none',12,W),c(140,40,24,Q,9),c(-150,36,18,Q,8));
const atom=(x,y,s,u,n,f,a)=>g(x,y,s,0,...[0,60,120].map(q=>`<g transform="rotate(${q+u*14})"><ellipse rx="190" ry="66" fill="none" stroke="#8FD3FF" stroke-width="9"/>${c(190*Math.cos(u*3+q),66*Math.sin(u*3+q),16,Y,6)}</g>`),c(0,0,84,f),t(''+n,0,30,92,f==Y?K:W),pill(0,210,0,a,f,50));
const lens=(x,y,s,q)=>g(x,y,s,q,p('M70,70L170,170','none',50),p('M70,70L170,170','none',28,'#8A4B22'),c(0,0,104,'#CFE9FF'),p('M-60,-30Q-40,-66 0,-70','none',12,W));
exports.S=[
{s:[['deep_whoosh',0,.35],['vine_boom','doobne',.45]],h:['SONE KI NAIYA','PAARE MEIN DOOBEGI?',R,BG.r],d:u=>g(310,930+26*sn(u*2),1,-9+5*sn(u*2.4),p('M-240,0H240L180,120H-180Z','#8A4B22'),p('M-226,40H222','none',8,'#5b2f14'),bar(-80,-30,.72),bar(70,-34,.72,3),bar(-4,-96,.72))+p('M-40,1060'+Array.from({length:10},(_,i)=>`q30,${-34-6*sn(u*3+i)} 60,0t60,0`).join('')+'V1950H-40Z',Q,12)+me(u+.5,810,1180,.9,'darr')},
{s:[['magic_reveal','sona,',.45]],h:['RAJASTHAN KA DAAVA','PAARE SE SONA!',Y,BG.y],d:u=>blob(190,960,.82,u)+pop(u,.9,385,950,Z.g(0,0,1,0,p('M-50,-20H10V-58L74,0L10,58V20H-50Z',W)))+pop(u,1.6,290,1120,bar(0,0,1.15,4*sn(u*3))+spark(-130,-60,.7,u*40)+spark(150,-70,.6,-u*40))+dada(u,800,1190,.92,'happy')},
{s:[['right','sona',.4]],h:['LAB KI JAANCH MEIN','SONA MILA BHI',G,BG.g],d:u=>flask(230,980,1.05,-3,'#FFC21A',u)+lens(330+30*sn(u*2),900,1,0)+pop(u,1,440,1120,Z.OK(0,0,1.1))+me(u,820,1190,.9,'shock')},
{s:[['pop','30',.4]],h:['30 SAAL KI MEHNAT','TAREEKA MILA?',Y,BG.b],d:u=>cal(290,960,1.15,-4,'SAAL',''+Math.min(30,Math.floor(u*16)))+dada(u,800,1190,.92,'smile')},
{s:[['right','sona',.4]],h:['MNIT JAIPUR NE JAANCHA','SAMPLE MEIN SONA',G,BG.g],d:u=>cert(290,960,.92,-4,'LAB REPORT',t('SONA',0,-60,110,K),t('MILA',0,50,110,'#1E9E46'),pop(u,1.2,120,190,Z.OK(0,0,.9)))+me(u,810,1190,.9,'khush')},
{s:[['pop','ruko!',.4],['wrong','nahi,',.4]],h:['PAR SONA AAYA KAHAN SE?','YE PATA NAHI CHALA',R,BG.r],d:u=>cert(290,960,.92,-4,'LAB REPORT',t('KAHAN',0,-60,92,K),t('SE AAYA?',0,40,84,R))+pop(u,1.5,290,1120,pill(0,0,-5,'PATA NAHI',R,72))+me(u,810,1190,.9,'confuse')},
{s:[['pop','pehle',.4]],h:['PAARE SE BANA, YA','PEHLE SE MILA THA?',Y,BG.y],d:u=>blob(210,850,.75,u)+t('BANA?',430,870,66,W)+pop(u,1,0,0,flask(210,1120,.7,0,'#FFC21A',u)+t('MILA THA?',445,1140,54,W))+me(u,840,1200,.84,'confuse')},
{s:[['pop','80',.45]],h:['AB SCIENCE: PAARE MEIN','80 PROTON',Y,BG.b],d:u=>atom(300,920,1.05,u,80,BL,'PAARA (Hg)')+me(u,830,1200,.84,'idea')},
{s:[['pop','79.',.45],['magic_reveal','ek',.35]],h:['AUR SONE MEIN 79','BAS 1 KA FARK!',G,BG.g],d:u=>atom(170,920,.68,u,80,BL,'PAARA')+atom(470,920,.68,u+1,79,Y,'SONA')+pop(u,1.5,320,1160,pill(0,0,0,'FARK: 1',R,76))+me(u,850,1210,.78,'shock')},
{s:[['wrong','itna',.35]],h:['TOH EK NIKAAL DO?','ITNA AASAAN NAHI',R,BG.r],d:u=>atom(290,930,1,u,80,BL,'PAARA')+pop(u,.5,470,780,pill(0,0,6,'- 1 ?',Y,80))+me(u,820,1200,.86,'confuse')},
{s:[['vine_boom','nuclear',.45]],h:['DAWAI MILANE SE NAHI','NUCLEAR REACTION CHAHIYE',Y,BG.y],d:u=>(u<1.6?flask(290,960,1,8*sn(u*6),'#5EE66B',u)+pop(u,.8,290,980,Z.X(0,0,1.4)):blast(310,930,260,u)+atom(310,930,.6,u*3,80,BL,'NUCLEAR'))+me(u,810,1190,.9,'darr')},
{s:[['magic_reveal','sona,',.45]],h:['CERN KI MACHINE NE','SEESE SE SONA BANAYA!',G,BG.g],d:u=>engine(290,910,1.05,u*70)+pill(320,1130,-2,'82 > 79',Y,80)+me(u,820,1200,.88,'shock')},
{s:[['sad','kam.',.4]],h:['KITNA? 1 GRAM KE','ARABVE HISSE SE KAM',R,BG.r],d:u=>lens(290,910,1.35,0)+c(290,910,7+1.5*sn(u*8),'#FFC21A',3)+pop(u,.7,290,1160,pill(0,0,0,'ITNA SA!',Y,70))+me(u,830,1200,.86,'dukh')},
{s:[['right','surakshit',.4]],h:['GHAR KA SONA','ABHI SURAKSHIT HAI',G,BG.g],d:u=>bar(210,1080,.95)+bar(400,1080,.95)+bar(305,990,.95)+Z.lock(305,820,.95,0,'#5EE66B','#2E9B3B')+me(u,820,1190,.9,'khush')},
{s:[['vine_boom','door',.45]],h:['KOI PAISE MAANGE TOH','DOOR RAHO!',R,BG.r],d:u=>Z.thief(u,260,1190,.86,'smile')+pop(u,.2,330,800,say(0,0,.92,-3,W,'PAISE DO!',70,1))+me(u,820,1210,.86,'gussa','stop')},
{s:[['pop','sach',.4]],h:['TUMHEIN YE DAAVA','SACH LAGTA HAI?',Y,BG.y],d:u=>blob(170,920,.7,u)+t('=',325,945,130,W)+bar(480,930,.72)+pop(u,.5,320,1130,t('?',0,60,210,Y))+me(u,820,1190,.9,'confuse')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'SACH','JHOOTH')},
{s:[['magic_reveal',.1,.3]],h:['AISE DAAVE JAANCHNE HAIN?','FOLLOW KARO!',G,BG.g],d:fol}];
