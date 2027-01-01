// arshad r128 M: six rules that changed on 1 January 2027
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,phone,K,sn,eo,pop,man,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,slip}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs'),{cal,sim,tile,list}=require('./tkit.cjs');
const me=(u,x,y,s,k,ps)=>emo(u,x,y,s,k,B,'#2D93CC',ps);
const no=(n,f)=>g(0,0,1,0,c(0,0,74,f||Y),t(''+n,0,40,116,K));
const clock=(x,y,s,h)=>g(x,y,s,0,c(0,0,150,W),c(0,0,126,CR,6),p(`M0,0L${70*Math.sin(h*Math.PI/6)},${-70*Math.cos(h*Math.PI/6)}`,'none',18),p('M0,0V-96','none',12,R),c(0,0,13,K,0));
const tower=(x,y,s,on,u)=>g(x,y,s,0,p('M-70,220L0,-140L70,220M-46,100H46M-24,-10H24M-46,100L24,-10M46,100L-24,-10','none',30),p('M-70,220L0,-140L70,220M-46,100H46M-24,-10H24M-46,100L24,-10M46,100L-24,-10','none',14,'#C9CDD6'),c(0,-150,24,R),...(on?[1,2].map(i=>p(`M${-50*i},${-150-40*i}Q${-90*i},-150 ${-50*i},${-150+40*i}M${50*i},${-150-40*i}Q${90*i},-150 ${50*i},${-150+40*i}`,'none',14,G)):[]));
const tagp=(x,y,s,q,a,f)=>g(x,y,s,q,p('M-190,0L-120,-90H190V90H-120Z',f),c(-124,0,18,W,8),t(a,40,42,112,f==R?W:K));
const form=(x,y,s,q,h,a)=>Z.S2.paper(x,y,s,q,h,BL,t(a,0,-60,60,K),p('M-140,0H140M-140,60H140M-140,120H40','none',10,'#B9BECB'));
exports.S=[
{s:[['deep_whoosh',0,.35],['vine_boom','nuksaan,',.45]],h:['YE NIYAM NAHI PATA TOH','2027 MEIN NUKSAAN!',R,BG.r],d:u=>cal(290,960,1.2,-5+2*sn(u*3),'2027','?')+me(u+.5,800,1190,.92,'darr')},
{s:[['pop','6',.45]],h:['1 JANUARY SE','6 CHEEZEIN BADLI HAIN',Y,BG.b],d:u=>[1,2,3,4,5,6].map(n=>pop(u,.1+n*.16,160+((n-1)%3)*150,870+(n>3?170:0),no(n,[Y,G,O,'#FF8FC0','#8FD3FF',CR][n-1]))).join('')+me(u,820,1210,.84,'idea')},
{s:[['magic_reveal','muft',.45]],h:['CHHATHI WALI','PHONE KI VALIDITY FREE!',G,BG.g],d:u=>phone(290,980,.9,-5,t('VALIDITY',0,-120,62,K),t('+ DIN',0,10,104,'#1E9E46'),t('MUFT',0,140,92,R))+me(u,800,1190,.92,'khush')},
{s:[['click','₹500',.4],['ring','sms',.35]],h:['1. ₹500 TAK KA PAYMENT','SMS: BANK KI MARZI',Y,BG.b],d:u=>phone(290,980,.9,-4,t('PAID',0,-130,80,'#1E9E46'),t('₹500',0,0,120,K),r(-130,60,260,110,20,'#E5E9F2',7),t('SMS ?',0,136,70,R))+me(u,800,1190,.92,'confuse')},
{s:[['click','app',.4]],h:['CHHOTE PAYMENT','KHUD APP MEIN DEKHO',G,BG.g],d:u=>phone(290,980,.9,4,...[['CHAI','₹20'],['AUTO','₹90'],['DOODH','₹60'],['?','₹499']].map(([a,b],i)=>u<i*.25?'':r(-146,-240+i*128,292,104,16,i==3?'#FFD5D5':'#E5E9F2',6)+t(a,-64,-172+i*128,46,K)+t(b,72,-172+i*128,50,i==3?R:K)))+me(u,800,1190,.92,'idea')},
{s:[['right','sim',.4]],h:['2. NAYA WHATSAPP','SIRF CHAALU SIM SE',G,BG.g],d:u=>phone(380,960,.78,5,t('NAYA',0,-60,84,K),t('ACCOUNT',0,40,70,K))+sim(180,1120,1.1+.04*sn(u*5),-8,G)+man(u,820,1210,.84,'smile',B,'#2D93CC','point')},
{s:[['click','teesri.',.35],['pop','30',.45]],h:['3. ONLINE SALE MEIN','30 DIN KA SABSE KAM DAAM',Y,BG.b],d:u=>tagp(290,850,1.05,-5,'₹999',R)+pop(u,1.6,290,1090,tagp(0,0,1.05,3,'₹899',G))+pop(u,2,290,1215,pill(0,0,0,'30 DIN MEIN SABSE KAM',W,31))+me(u,810,1200,.88,'idea')},
{s:[['camera_shutter','pakdi',.45]],h:['NAKLI SALE','WAHIN PAKDI JAAYEGI!',R,BG.r],d:u=>tagp(290,960,1.25,-5+4*sn(u*8),'SALE',R)+pop(u,.9,290,960,Z.X(0,0,2))+me(u,800,1190,.92,'khush')},
{s:[['ring','call,',.35],['click','8',.4],['click','7',.4]],h:['4. LOAN VASOOLI KE CALL','SUBAH 8 SE SHAAM 7',Y,BG.b],d:u=>clock(190,920,.95,8)+t('SUBAH 8',190,1120,56,W)+pop(u,1.9,440,920,clock(0,0,.95,7),t('SHAAM 7',0,200,56,W))+me(u,820,1210,.82,'idea')},
{s:[['vine_boom','mana!',.4]],h:['GAALI, DHAMKI','BILKUL MANA!',R,BG.r],d:u=>phone(290,980,.9,4*sn(u*14),t('CALL...',0,-130,74,R),t('#@!%',0,20,110,K))+pop(u,1,290,1000,Z.X(0,0,1.9))+me(u,800,1190,.92,'gussa')},
{s:[['wrong','nahi',.35]],h:['5. LOAN KE SAATH','INSURANCE ZABARDASTI NAHI',R,BG.r],d:u=>form(200,940,.72,-5,'LOAN','₹5,00,000')+form(430,980,.72,5,'INSURANCE','+ ₹40,000')+pop(u,1.9,430,1000,Z.X(0,0,1.3))+me(u,830,1215,.8,'shock')},
{s:[['right','haan',.35],['cash_register','wapas.',.45]],h:['AAPKI HAAN ZAROORI','GALAT BECHA: PAISA WAPAS',G,BG.g],d:u=>form(290,960,.95,-4,'HAAN?','SIGN')+pop(u,.7,290,1060,Z.OK(0,0,1.5))+Z.fly(Math.max(0,u-2.6),0,300,1100,780,1130,5,180)+me(u,800,1190,.92,'khush')},
{s:[['wrong','band',.35]],h:['6. MOBILE NETWORK','24 GHANTE SE ZYADA BAND?',R,BG.r],d:u=>tower(290,960,1.15,0,u)+pop(u,.8,290,960,Z.X(0,0,1.4))+me(u,800,1190,.92,'gussa')},
{s:[['magic_reveal','badhegi!',.4]],h:['PREPAID VALIDITY BADHEGI','KUDRATI AAFAT MEIN NAHI',G,BG.g],d:u=>phone(290,980,.9,-4,t('VALIDITY',0,-130,62,K),t('+'+Math.min(3,1+Math.floor(u/.6)),0,30,170,'#1E9E46'),t('DIN',0,140,90,K))+me(u,800,1190,.92,'khush')},
{s:[['pop','kaun',.4]],h:['INMEIN SE KAUN SI','BAAT NAYI LAGI?',Y,BG.y],d:u=>[1,2,3,4,5,6].map(n=>g(165+((n-1)%3)*375,735+(n>3?150:0)+10*sn(u*4+n),.9,0,no(n,[Y,G,O,'#FF8FC0','#8FD3FF',CR][n-1]))).join('')+me(u,540,1240,.74,'confuse')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'NO. 3','NO. 6')},
{s:[['magic_reveal',.1,.3]],h:['AISE NIYAM JAANNE HAIN?','FOLLOW KARO!',G,BG.g],d:fol}];
