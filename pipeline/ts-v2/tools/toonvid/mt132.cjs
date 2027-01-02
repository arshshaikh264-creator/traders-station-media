// TS 132 M: four government papers that show where a highway is planned
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,K,sn,eo,pop,man,X,OK,tree,hut,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,num,scale}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,cal,arr,fol}=require('./tkit.cjs');
const pap=(x,y,s,q,h,f,L)=>g(x,y,s,q,r(-190,-230,380,460,18,CR),r(-190,-230,380,92,18,f),t(h,0,-162,Math.min(66,340/(h.length*.58)),f==BL||f==R?W:K),...L.map((a,i)=>{const o=Array.isArray(a)?a:[a];return r(-160,-112+i*84,320,68,12,o[1]||'#E6DFC8',7)+t(o[0],0,-64+i*84,Math.min(46,290/(o[0].length*.56)),K)}));
const news=(x,y,s,q,a='NOTICE')=>g(x,y,s,q,r(-190,-230,380,460,10,'#F4F1E6'),t('AKHBAAR',0,-156,68,K),p('M-160,-130H160','none',7),r(-160,-106,140,110,6,'#C9D3DE',7),...[0,1,2].map(i=>p(`M10,${-90+i*36}H160`,'none',9,'#8FA0B5')),r(-160,26,320,120,10,Y,8),t(a,0,106,Math.min(74,290/(a.length*.6)),K),p('M-160,176H160','none',9,'#8FA0B5'));
const road=(x0,y0,x1,y1,w=120)=>p(`M${x0},${y0}L${x1},${y1}`,'none',w+20)+p(`M${x0},${y0}L${x1},${y1}`,'none',w,'#5b6475')+p(`M${x0},${y0}L${x1},${y1}`,'none',10,Y,'stroke-dasharray="44 34"');
const sign=(x,y,s,a)=>g(x,y,s,0,r(-16,60,32,200,4,'#8FA0B5',8),r(-170,-90,340,170,22,'#1E9E46'),r(-150,-70,300,130,14,'none',6,W),t(a,0,26,78,W));
const plots=(u,hit)=>Array.from({length:9},(_,i)=>{const x=130+(i%3)*165,y=790+Math.floor(i/3)*150;return r(x-70,y-62,140,124,10,i==hit?R:'#38B544',8)}).join('');
exports.S=[
{h:['HIGHWAY KAHAN BANEGA?','4 KAAGAZ BATAATE HAIN',Y,BG.b],d:u=>road(290,1290,290,1010,190)+sign(290,840,1.15,'NH - ?')+[0,1,2,3].map(i=>g(110+i*118,720+8*sn(u*3+i),.3,(i-1.5)*6,r(-130,-160,260,320,16,CR,16),t(''+(i+1),0,60,190,K))).join('')+emo(u+.5,810,1190,.95,'idea')},
{h:['CHAARON KAAGAZ','FREE MEIN!',G,BG.g],d:u=>pap(190,940,.72,-7,'NHAI',BL,['1','2','3'])+pap(380,960,.72,6,'GAZETTE',O,['1','2','3'])+pop(u,.2,290,1160,pill(0,0,-3,'FREE!',G,96))+emo(u,800,1190,.95,'khush')},
{h:['1. NHAI WEBSITE','BALANCE FOR AWARD',Y,BG.b],d:u=>pap(280,970,1.1,-3,'NHAI',BL,[['BALANCE',Y],['FOR AWARD',Y],'ROAD 1','ROAD 2'])+man(u,810,1190,.95,'happy',B,'#2D93CC','point')},
{h:['INKA THEKA DENA','ABHI BAAKI HAI',Y,BG.y],d:u=>road(110,1180,500,1180,80)+g(290,920,1,0,r(-210,-120,420,170,20,O),p('M-170,-120L-90,50M-50,-120L30,50M70,-120L150,50','none',34,W),r(-180,50,30,160,4,'#8FA0B5',8),r(150,50,30,160,4,'#8FA0B5',8))+pop(u,.9,290,730,pill(0,0,-3,'BAAKI HAI',R,70))+emo(u,810,1190,.95,'confuse')},
{h:['2. PARIVESH','PORTAL',G,BG.g],d:u=>tree(215,990,1.1,u)+tree(400,1040,.9,u+1)+emo(u,800,1190,.95,'khush')},
{h:['ENVIRONMENT KI','MANZOORI KAHAN TAK?',G,BG.g],d:u=>[['ARZI',B],['JAANCH',O],['MANZOORI',GR]].map(([a,f],i)=>pop(u,i*.5-.1,270,780+i*170,g(0,0,1,0,r(-210,-64,420,128,28,f),t(a,44,26,a.length>6?54:72,K),i<2?OK(-155,0,.5):g(-155,0,1,0,c(0,0,36,Y),t('?',0,20,58,K))))).join('')+man(u,820,1190,.93,'wow',B,'#2D93CC','none')},
{h:['3. SARKARI GAZETTE','GAON KA NAAM TAK!',Y,BG.b],d:(u,D)=>pap(280,970,1.1,-3,'GAZETTE',O,['ZAMEEN',['GAON KA NAAM',u>D*.55?Y:null],['SURVEY NO.',u>D*.72?Y:null],'NAKSHA'])+emo(u,810,1190,.95,'shock')},
{h:['4. ROZ KA','AKHBAAR!',Y,BG.y],d:u=>news(280,960,1.05,-4+2*sn(u*3))+emo(u,810,1190,.95,'khush')},
{h:['2 LOCAL AKHBAAR','KANOON HAI!',Y,BG.b],d:u=>news(180,920,.68,-6)+pop(u,.9,400,1010,news(0,0,.68,5,'SOOCHNA'))+man(u,820,1190,.93,'smile',B,'#2D93CC','point')},
{h:['PAR EK GALTI','MAT KARNA!',R,BG.r],d:u=>g(290,960,1+.04*sn(u*9),0,p('M0,-210L220,180H-220Z',Y,18),t('!',0,130,280,K))+emo(u,800,1190,.95,'darr')},
{h:['PLOT RAASTE MEIN?','SIRF MUAAVZA!',R,BG.r],d:u=>plots(u,4)+road(295,660,295,660+570*eo(u/1.6),100)+pop(u,2.6,295,1180,pill(0,0,-3,'SIRF MUAAVZA',R,52))+emo(u,820,1190,.92,u<2.2?'shock':'dukh')},
{h:['HAR PROJECT TIME PAR','NAHI BANTA',Y,BG.y],d:u=>cal(280,930,1.2,-3,'SAAL',['2027','2028','2029'][Math.min(2,Math.floor(u/.75))],R)+emo(u,810,1190,.95,'confuse')},
{h:['PLOT KE PAPERS','VAKEEL KO DIKHAO',G,BG.g],d:u=>pap(200,960,.86,-4,'PLOT PAPER',BL,['MAALIK','NAKSHA','CASE / ROK'])+man(u,800,1190,.98,'smile','#3A4156','#262B3A','point')+g(800,1060,1,0,'')+pop(u,1.1,430,1130,OK(0,0,1.2))+pop(u,.3,800,760,pill(0,0,3,'VAKEEL',W,56))},
{h:['TUMHARE SHAHAR PAAS','KAUN SA HIGHWAY?',Y,BG.b],d:u=>road(290,1290,290,1010,190)+sign(290,870,1.2,'NH - ??')+emo(u,810,1190,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'NAGPUR','INDORE')},
{h:['AISE HI SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
