// TS 129 M: five candles, the fifth is green and still weak
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,K,sn,eo,pop,man,wh,X,OK,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,board,line,arr,fol}=require('./tkit.cjs');
// one big candle: hi, top, bot, lo in px from the middle
const C=(x,y,s,hi,a,b,lo,f,w=150)=>g(x,y,s,0,p(`M0,${hi}V${lo}`,'none',30),p(`M0,${hi}V${lo}`,'none',13,f),r(-w/2,a,w,Math.max(14,b-a),14,f,10));
const gf='#2EDB4E';
const sm=(x,a,b,hi,lo,f)=>C(x,0,1,hi,a,b,lo,f,46);
const war=(u,q,a='BUYER',b='SELLER')=>{const d=q*70*Math.min(1,u/.8)+6*sn(u*9);return p(`M${300+d},1150H${780+d}`,'none',26)+p(`M${300+d},1150H${780+d}`,'none',12,O)+c(540+d,1150,24,R)+man(u,210+d*.5,1180,.72,q<0?'happy':q>0?'worried':'smile','#2EDB4E','#1B9C34','none')+man(u,870+d*.5,1180,.72,q>0?'happy':q<0?'worried':'smile',R,'#C41E16','none',1)+pill(210,880,-3,a,G,48)+pill(870,880,3,b,R,48)};
exports.S=[
{h:['GREEN = KHAREEDO?','RED = BECHO?',R,BG.b],d:u=>C(200,930,1,-200,-140,120,180,gf)+C(440,930,1,-180,-120,140,200,R)+emo(u+.5,800,1190,.92,'confuse')},
{h:['YAHIN PHANSTE HAIN!','5 CANDLE SAMJHO',Y,BG.r],d:u=>[[-150,-150,150,150,gf],[-150,-150,150,150,R],[-150,-7,7,150,W],[-120,-120,-50,150,gf],[-150,60,130,130,gf]].map((q,i)=>pop(u,i*.14-.1,130+i*205,850,C(0,0,.8,...q,110))).join('')+emo(u,540,1200,.84,'darr')},
{h:['PAANCHVI WALI','GREEN HOKAR DHOKHA!',R,BG.r],d:u=>C(290,960,1.25,-210,90,170,176,gf)+emo(u,790,1190,.95,'shock')},
{h:['MOTA HISSA BODY','PATLI LINE WICK',Y,BG.b],d:u=>C(290,960,1.15,-230,-110,110,230,gf,170)+pop(u,.9,620,930,pill(0,0,3,'BODY',Y,84))+pop(u,1.9,600,740,pill(0,0,-3,'WICK',W,84))+man(u,880,1220,.72,'smile',B,'#2D93CC','point')},
{h:['1. BULLISH MARUBOZU','BUYER KA ZOR',G,BG.g],d:u=>{const q=eo(u/1.4);return C(290,960,1.1,200-400*q,200-400*q,200,200,gf,190)+pop(u,1.3,520,800,arr(0,0,.9,G,-90))+emo(u,800,1190,.92,'khush')}},
{h:['2. BEARISH MARUBOZU','SELLER KA CONTROL',R,BG.r],d:u=>{const q=eo(u/1.4);return C(290,960,1.1,-200,-200,-200+400*q,-200+400*q,R,190)+pop(u,1.3,520,1000,arr(0,0,.9,R,90))+emo(u,800,1190,.92,'darr')}},
{h:['3. DOJI','MUQAABLA BARABAR',Y,BG.y],d:(u,D)=>u<D*.55?board(360,930,1.05,0,line(u,[5,8,7,3,2,4,5],-250,-150,500,300,Y,D*.5),p('M-260,0H260','none',6,W,'stroke-dasharray="18 14"'))+emo(u,830,1210,.82,'confuse'):C(540,800,.72,-180,-8,8,180,W,210)+war(u-D*.55,0)},
{h:['4. HAMMER','NEECHE LAMBI WICK',G,BG.b],d:u=>board(360,930,1.05,0,...[[-225,-150,-80],[-135,-90,-20],[-45,-30,40]].map(([x,a,b],i)=>u<i*.2-.1?'':sm(x,a,b,a-22,b+22,R)),u>.7?sm(70,20,62,10,176,gf):'',u>1.3?g(70,-60,.5,0,arr(0,0,1,Y,90)):'')+emo(u,830,1210,.82,'idea')},
{h:['SELLER NE GIRAYA','BUYER LE AAYA!',G,BG.g],d:u=>{const q=u<1.2?eo(u/1.1):1-eo((u-1.2)/1);return C(290,900,1,-150,-150+300*q*.0,-60+210*q,150,q>.5?R:gf,150)+(u>1.2?emo(u-1.2,800,1190,.92,'khush'):emo(u,800,1190,.92,'dukh'))}},
{h:['5. SHOOTING STAR','₹100 SE ₹120',Y,BG.b],d:(u,D,A)=>{const q=eo((u-2.4)/1.3);return C(300,960,1.1,190-400*q,190-400*q,190,190,gf,170)+emo(u,830,1200,.86,'lalach')+pill(530,1120,0,'₹100',W,60)+(q>.9?pill(530,745,0,'₹120',G,66):'')}},
{h:['BAND HUA SIRF','₹102 PAR',R,BG.r],d:u=>{const q=eo(u/.9);return C(300,960,1.1,-210,-210+360*q,190,190,gf,170)+pill(540,745,0,'₹120',W,56)+emo(u,850,1200,.84,'shock')+pop(u,.7,540,960,pill(0,0,-3,'₹102',R,84))}},
{h:['CANDLE GREEN, PAR','ZOR SELLER KA!',R,BG.r],d:u=>C(540,800,.72,-180,80,150,156,gf,130)+war(u,1)},
{h:['RANG SE PEHLE DEKHO','BANI KAHAN HAI?',Y,BG.y],d:u=>board(360,930,1.05,0,p('M-270,-140H270','none',12,R),p('M-270,150H270','none',12,G),line(u,[3,6,9.4,6,2,1,4,8,9.4,7],-240,-124,480,260,W,1.8))+pill(330,668,0,'RESISTANCE',R,44)+pill(330,1196,0,'SUPPORT',G,44)+emo(u,840,1210,.8,'idea')},
{h:['AGLI CANDLE KA','INTEZAAR KARO',G,BG.g],d:u=>C(190,960,1,-200,90,160,166,gf,130)+(Math.floor(u*2.2)%2?'':g(430,960,1,0,r(-65,-60,130,200,14,'none',10,W,'stroke-dasharray="22 16"'),t('?',0,90,130,W)))+emo(u,810,1190,.92,'gussa')},
{h:['IN 5 MEIN SE','KAUN SI NAYI THI?',Y,BG.b],d:u=>[[-150,-150,150,150,gf],[-150,-150,150,150,R],[-150,-7,7,150,W],[-120,-120,-50,150,gf],[-150,60,130,130,gf]].map((q,i)=>C(130+i*205,820+8*sn(u*4+i),.62,...q,110)+g(130+i*205,980,.5,0,c(0,0,66,Y),t(i+1,0,36,104,K))).join('')+emo(u,540,1220,.78,'confuse',O,'#D98A17')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'NO. 3','NO. 5')},
{h:['AISE HI SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
