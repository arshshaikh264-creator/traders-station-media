// TS 117 M: Nifty gap and the January record. Cover cartoon style
const Z=require('./kit.cjs'),{g,p,r,c,t,tube,burst,coin,note,K,SK,cl,eo,sn,pop,man,dada,dadi,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,bubbles}=require('./mkit.cjs'),N=require('./n117.cjs');
const me=(u,x,y,s,m,pose='none')=>man(u,x,y,s,m,B,'#2D93CC',pose);
const pill=(x,y,q,a,f,z=80)=>g(x,y,1,q,r(-a.length*z*.31-30,-z*.72,a.length*z*.62+60,z*1.42,24,f),t(a,0,z*.33,z,f==R||f==BL?W:K));
const RD='#FF4B3E',GN='#35D04A';
// chart: candles a..b of N, price lo..hi, in box; q = share drawn
const ch=(u,x,y,w,h,a,b,lo,hi,q=1,o={})=>{const L=N.slice(a,b),st=(w-60)/L.length,Yp=v=>y+h-30-(v-lo)/(hi-lo)*(h-60),n=Math.ceil(L.length*q),bw=Math.min(54,st*.66),sw=bw>30?9:bw>16?6:4;
 const G0=N.findIndex(e=>e[0]=='11-05')-a,gx=x+30+st*G0;
 return r(x,y,w,h,34,'#FFF9EA')+[.25,.5,.75].map(k=>p(`M${x+24},${y+h*k}H${x+w-24}`,'none',3,'#E6DCC0')).join('')
 +(o.gap?r(o.full?x+24:gx,Yp(24296.3),(o.full?x+w-24:x+w-24)-(o.full?x+24:gx),Yp(23960.6)-Yp(24296.3),8,Y,sw>5?7:5,K,`opacity="${o.gap}"`):'')
 +L.slice(0,n).map(([d,op,hh,l,cc],i)=>{const X0=x+30+st*(i+.5),up=cc>=op,f=up?GN:RD,T=Yp(Math.max(op,cc)),Bm=Yp(Math.min(op,cc));return p(`M${X0},${Yp(hh)}V${Yp(l)}`,'none',sw+1)+r(X0-bw/2,T,bw,Math.max(6,Bm-T),bw>30?8:3,f,sw)}).join('')
 +(o.k?o.k(Yp,i=>x+30+st*(i-a+.5)):'')};
const iG=N.findIndex(e=>e[0]=='11-05'),L=N.length;
const arrowD=(x,y0,y1,f=R,w=30)=>p(`M${x},${y0}V${y1-10}`,'none',w+20)+p(`M${x-54},${y1-58}L${x},${y1}L${x+54},${y1-58}`,'none',w+20)+p(`M${x},${y0}V${y1-10}`,'none',w,f)+p(`M${x-54},${y1-58}L${x},${y1}L${x+54},${y1-58}`,'none',w,f);
const J=[[17,4.6],[18,4.7],[19,-.3],[20,-1.7],[21,-2.5],[22,-.1],[23,-2.4],[24,0],[25,-.6],[26,-3.1]];
// January bars. on = which red bars are lit
const bars=(u,on,o={})=>r(60,700,960,540,34,'#FFF9EA')+p('M96,945H984','none',7)+J.map(([y,v],i)=>{const q=eo((u-.06*i)/.4),h=Math.max(16,Math.abs(v)*38)*q,X0=140+i*89,s=v>0,lit=on(v,i);return `<g opacity="${lit?1:.28}">`+r(X0-32,s?945-h:945,64,h,8,s?GN:RD,7)+t("'"+y,X0,s?1000:915,44,K)+(lit&&o.lab?t(v==0?'0%':v+'%',X0,945+h+44,36,'#B3221A'):'')+'</g>'}).join('');
const GP=[['APRIL 2025',238],['APRIL 2025',233],['FEB 2026',19],['APRIL 2026',37],['APRIL 2026',7]];
const rows=(u,st,hl)=>GP.map(([a,d],i)=>pop(u,.05+i*st,540,738+i*106,g(0,0,hl==null||hl==i?1:.94,0,r(-460,-47,920,94,26,hl==i?Y:'#FFF9EA'),t(a,-255,20,58,K),t(d+' DIN',150,20,62,hl==i||hl==null?'#B3221A':'#8b7f63'),OK(400,0,.68)))).join('');
exports.S=[
{h:['NIFTY GIR RAHA HAI!','336 POINT KHAALI',R,BG.r],d:u=>ch(u,50,690,980,560,0,L,22300,26500,1,{gap:1,full:0,k:(Yp,Xp)=>arrowD(Xp(L-1)-45,Yp(25900),Yp(24400)+16*sn(u*6),R,24)+g(Xp(10)+160,Yp(23300),1,0,wh('KHAALI GAP',120,0,92,Y))})+me(u,205,1055,.44,'worried','head')},
{h:['336 POINT KA','KHAALI GAP!',Y,BG.b],d:u=>ch(u,50,690,980,560,iG-4,iG+3,22600,25200,1,{gap:.55+.45*Math.abs(sn(u*4)),full:1,k:(Yp,Xp)=>pop(u,.3,715,Yp(23420),pill(0,0,-3,'336 POINT',R,92))+pop(u,1.6,720,Yp(22700),wh('KOI NAHI RUKA',0,0,64,Y))})},
{h:['SAB KEH RAHE HAIN','GAP BHAREGA!',R,BG.r],d:u=>me(u,210,1160,.8,'happy')+man(u,540,1160,.8,'smile',O,'#D98A17','none',1)+man(u,870,1160,.8,'happy',GR,'#38B544','none',2)+pop(u,-.1,250,800,say(0,0,.8,-4,W,'BHAREGA!',72,-1))+pop(u,.35,590,755,say(0,0,.8,2,Y,'PAKKA!',72,1))+pop(u,.8,850,860,say(0,0,.8,5,W,'ABHI!',72,1))},
{h:['AAKHIR MEIN','WO BAAT SUNNA',Y,BG.y],d:u=>burst(540,1010,-90,Y,15,310+10*sn(u*6),56)+g(540,1040,1.2+.03*sn(u*7),sn(u*5)*2,r(-200,-90,400,290,20,BL),r(-226,-160,452,96,18,B),r(-34,-160,68,360,4,Y,7),p('M0,-160C-160,-290 -190,-130 0,-160C190,-130 160,-290 0,-160Z',Y),t('?',0,150,210,W))},
{h:['5 NOVEMBER KO','NIFTY KOODA!',G,BG.g],d:u=>ch(u,50,690,980,560,iG-4,iG+3,22600,25200,Math.min(1,.6+.4*eo((u-.5)/.8)),{k:(Yp,Xp)=>u>.7?g(Xp(iG)-150,Yp(24850),1,0,wh('KOODA!',0,0,96,G,-6)):''})+pop(u,.1,850,1185,pill(0,0,-3,'5 NOV',W,72))},
{h:['PEECHE CHHOOTI','KHAALI JAGAH',Y,BG.b],d:u=>ch(u,50,690,980,560,iG-4,iG+3,22600,25200,1,{gap:eo(u/.5),full:1,k:(Yp,Xp)=>wh('24,296',165,Yp(24296)-16,52,W)+wh('23,960',165,Yp(23960)+58,52,W)+pop(u,.7,740,Yp(23450),pill(0,0,-3,'KHAALI',Y,100))})},
{h:['GAP ABHI BHI','800 POINT NEECHE',R,BG.r],d:u=>ch(u,50,690,980,560,0,L,22300,26500,1,{gap:1,k:(Yp,Xp)=>{const q=eo((u-.3)/.7),X1=Xp(L-1)-150,y0=Yp(25078)+8;return p(`M${X1-60},${Yp(25078)}H${Xp(L-1)}`,'none',7,'#B3221A')+arrowD(X1,y0,y0+66+(Yp(24296)-y0-70)*q,R,16)+wh('782 POINT',X1-210,Yp(24600),74,W)+wh('30 DEC: 25,078',Xp(L-1)-250,Yp(26300),62,Y)}})},
{h:['AB DEKHO','JANUARY KA DARR',R,BG.b],d:u=>S2.cal(330,980,1.4,-5+sn(u*3)*2,'2027','JAN',160)+me(u,810,1130,1.05,'worried','head')},
{h:['10 SAAL MEIN','8 JANUARY LAAL!',R,BG.r],d:u=>bars(u,()=>1)+pop(u,1.3,760,810,wh('8 LAAL',0,0,120,R,-4))},
{h:['UNMEIN SE 4 MEIN','1% SE BHI KAM',G,BG.g],d:u=>bars(u+2,(v)=>v<=0&&v>-1,{lab:1})+pop(u,.7,700,810,wh('4 BAAR CHHOTI',0,0,82,G,-3))},
{h:['POORA GAP BHARNA?','4.5% GIRNA HOGA!',R,BG.r],d:u=>ch(u,50,690,980,560,0,L,22300,26500,1,{gap:1,k:(Yp,Xp)=>{const q=eo((u-.2)/1),y0=Yp(25078)+8;return arrowD(Xp(L-1)-60,y0,y0+66+(Yp(23960)-y0-66)*q,R,18)}})+pop(u,.9,560,1190,wh('-4.5%',0,0,170,R,-4))},
{h:['PICHHLI JANUARY MEIN','ITNA GIRA THA',Y,BG.y],d:u=>S2.cal(280,980,1.3,-5+sn(u*3)*2,'2026','JAN',160)+g(760,960,1,0,r(-240,-200,480,400,34,'#FFF9EA'),t('MAHINE KE BEECH',0,-120,50,K),t('-4.6%',0,10,150,'#D3201A'),t('MAHINE KE END: -3.1%',0,120,44,K))},
{h:['HO SAKTA HAI,','PAKKA NAHI',Y,BG.b],d:u=>{const a=8*sn(u*2.6);return g(540,760,1.1,0,r(-22,0,44,400,12,'#8A4B22'),r(-130,390,260,44,16,'#8A4B22'),g(0,0,1,a,r(-330,-18,660,36,14,Y),...[[-300,'HAAN',GR],[300,'NA',R]].map(([X0,s,f])=>g(X0,0,1,-a,p('M0,0L-110,170M0,0L110,170','none',8),r(-140,160,280,120,30,f),t(s,0,245,90,f==R?W:K)))),c(0,0,34,O))}},
{h:['HUMNE GINE','2 SAAL KE BADE GAP',Y,BG.b],d:u=>rowsQ(u)},
{h:['5 KE 5','BHAR GAYE!',G,BG.g],d:u=>rowsQ(u+3,1)},
{h:['EK GAP BHARA','SIRF 7 DIN MEIN',G,BG.g],d:u=>rows(u+3,.1,4)},
{h:['EK KO LAGA','LAGBHAG 1 SAAL!',R,BG.r],d:u=>rows(u+3,.1,0)},
{h:['GAP BHARNA, AUR','JALDI BHARNA',Y,BG.b],d:u=>[[285,'BHARNA',GR,'5 / 5',0],[795,'JALDI',Y,'2 / 5',.8]].map(([x,a,f,b,q],i)=>pop(u,q,x,970,g(0,8*sn(u*3+i*2),1,0,r(-220,-230,440,460,44,f),t(a,0,-90,100,K),t(b,0,80,150,K),t(i?'EK MAHINE MEIN':'BHAR GAYE',0,180,46,K)))).join('')+pop(u,1.4,540,960,wh('≠',0,50,170,W))},
{h:['TUMHEIN KYA','LAGTA HAI?',Y,BG.b],d:u=>me(u,540,1190,.95,'smile')+pop(u,.7,255,850,g(0,sn(u*4)*8,1,0,say(0,0,1,-4,GR,'JALDI?',84,-1)))+pop(u,1.5,815,850,g(0,sn(u*4+2)*8,1,0,say(0,0,1,4,Y,'DER SE?',84,1)))},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'JALDI!','DER SE!')},
{h:['MARKET SAMAJHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>rain(u,6,700,1500,.2)+dada(u,210,1080,.9,'happy',1)+dadi(u,870,1080,.9,'happy',2)+me(u,540,1050,1,'happy')+g(540,1270+sn(u*5)*8,1+.04*sn(u*8),0,r(-290,-76,580,152,76,G),t('+ FOLLOW',0,36,110,K))}
];
function rowsQ(u,ok){return GP.map(([a],i)=>pop(u,.05+i*.22,540,738+i*106,r(-460,-47,920,94,26,'#FFF9EA'),t('GAP '+(i+1),-330,20,58,K),t(a,60,20,56,'#8b7f63'),ok?pop(u-3,.1+i*.14,390,0,OK(0,0,.72)):t('?',390,26,76,R))).join('')+(ok?t('Jan 2025 se, 1% se bade gap. Abhi wala alag.',540,1264,40,W):'')}
