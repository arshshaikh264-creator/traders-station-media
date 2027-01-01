// TS 123 M: the 5 January date, tested on ten years
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,cuffs,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{ink,tile,pill,cal,card,sim,cdl,board,line,arr,fol,list,CHD}=require('./tkit.cjs');
const CH=JSON.parse(CHD);
const yrs=(u,ok,d=.06)=>Array.from({length:10},(_,i)=>{const x=180+(i%5)*180,y=850+Math.floor(i/5)*220,Yr=2017+i;return pop(u,i*.04-.15,x,y+4*sn(u*3+i),g(0,0,1,sn(u*2+i)*1.5,r(-78,-88,156,176,22,W),p('M-78,-36V-66Q-78,-88 -56,-88H56Q78,-88 78,-66V-36Z',BL,8),t(''+Yr,0,-44,50,W),ok?'':t('JAN',0,48,66,K)))+(ok?pop(u,.3+i*d,x,y+26,(ok.includes(Yr)?OK:X)(0,0,.46)):'')}).join('');
exports.S=[
{h:['CHART PAR MARK KARO','5 JANUARY',Y,BG.g],d:u=>cal(300,990,1.25,-4,'JANUARY','5')+p('M140,1060C130,900 480,890 480,1050C480,1220 150,1220 142,1066','none',20,R,`stroke-dasharray="1150" stroke-dashoffset="${(1150*(1-eo((u+.5)/.9))).toFixed(0)}"`)+emo(u+.3,810,1170,.9,'shock')},
{h:['GANN KE EK SAATH','3 SIGNAL?',Y,BG.b],d:u=>[1,2,3].map(i=>pop(u,i*.22-.25,230,760+(i-1)*190,g(0,0,1,i%2?-3:3,r(-150,-80,300,160,80,[Y,O,GR][i-1]),num(-80,0,.62,i,W),burst(70,0,0,K,1,1,1)||'',p('M10,0h90M70,-30l34,30l-34,30','none',16)))).join('')+emo(u,760,1170,1,'lalach')},
{h:['KYA YE SACH MEIN','CHALTA HAI?',R,BG.r],d:u=>emo(u,540,1160,1.05,'confuse')},
{h:['DAAVA NUMBER 1','SEASONAL DATE',Y,BG.b],d:u=>cal(300,1000,1.15,-4,'JANUARY','5')+man(u,740,1160,.8,'smile',B,'#2D93CC','point')+pop(u,.9,300,1270,pill(0,0,-3,'GANN KI DATE',O,60))},
{h:['NIFTY KA SABSE','OONCHA BHAAV',G,BG.g],d:u=>board(380,960,1.08,-2,line(u,CH.hi,-260,-150,520,300,GR,1.1))+pop(u,1,330,690,pill(0,0,-3,'5 JAN 2026',R,62))+emo(u,860,1210,.72,'khush')},
{h:['8 OCTOBER SE','90 DIN POORE',Y,BG.b],d:u=>cal(250,960,1,-5,'OCT','8')+cal(830,960,1,5,'JAN','6')+pop(u,.3,540,960,arr(0,0,1.1,Y))+pop(u,.7,540,1210,pill(0,0,0,'90 DIN',G,100))},
{h:['AB ASLI TEST','10 SAAL KI JANUARY',B,BG.b],d:u=>yrs(u)},
{h:['SABSE OOPAR YA NEECHE','5-6 KO KAB?',Y,BG.y],d:u=>board(360,960,1.02,-2,line(u,CH.hi.slice(14),-250,-140,500,280,B,1.3))+pop(u,.7,190,740,pill(0,0,-4,'OOPAR',G,58))+pop(u,1.5,520,1180,pill(0,0,3,'NEECHE',R,58))+emo(u,840,1200,.76,'confuse')},
{h:['10 MEIN SE','SIRF 1 BAAR!',R,BG.r],d:u=>yrs(u,[2026],.03)+pop(u,.9,540,1215,pill(0,0,-2,'SIRF 2026 MEIN',G,66))},
{h:['OOPAR YA NEECHE?','DATE NAHI BATATI',R,BG.y],d:u=>arr(210,930,1.5,G,-90)+arr(210+170,1000,1.5,R,90)+emo(u,770,1170,.95,'dukh')},
{h:['SIRF DATE PAR','TRADE MAT LO!',R,BG.r],d:u=>u<1.9?emo(u,780,1170,.92,'darr')+cal(310,980,1.15,-4,'JANUARY','5')+pop(u,.4,310,1010,X(0,0,1.5)):emo(u-1.9,745,1170,.82,'idea')+pop(u,1.9,310,980,g(0,0,1.1,-4,r(-190,-170,380,340,40,R),t('STOP',0,-20,140,W),t('LOSS',0,120,140,W)))},
{h:['TUM KYA DEKHTE HO?','DATE YA CHART?',Y,BG.b],d:u=>cal(260,930,1,-5,'JANUARY','5')+board(790,930,.72,4,...[[60,-40],[0,-100],[-60,40],[-20,-130],[-100,-180]].map(([a,b],i)=>cdl(-200+i*100,a,b,b<a?GR:R)))+pop(u,.3,540,1200,wh('?',0,40,220,Y))},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'DATE!','CHART!')},
{h:['AISE TEST KE LIYE','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}
];
