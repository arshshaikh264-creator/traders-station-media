// shared little drawings for arshad r119, r120, r121 (M)
const Z=require('./kit.cjs'),{g,p,r,c,t,coin,K,W,R,G,GR,Y,B,BL,CR,sn,pop,phone,S2,X,OK}=Z;
const pill=(x,y,q,a,f,z=80)=>g(x,y,1,q,r(-a.length*z*.31-30,-z*.72,a.length*z*.62+60,z*1.42,24,f),t(a,0,z*.33,z,f==R||f==BL?W:K));
// a brand card: name on its own colour, a tag below
const card=(x,y,s,q,a,f,tf,tag,tagf)=>g(x,y,s,q,r(-250,-150,500,300,34,f),r(-226,-126,452,252,24,'none',6,'#ffffff55'),t(a,0,tag?-6:34,Math.min(120,430/(a.length*.6)),tf),tag?g(0,84,1,0,r(-tag.length*17-24,-38,tag.length*34+48,76,18,tagf||Y),t(tag,0,20,54,tagf==R?W:K)):'');
const shop=(x,y,s,a,f=Y)=>g(x,y,s,0,r(-190,-120,380,270,12,'#F2B765'),r(-60,10,120,140,8,'#8A4B22'),r(-160,-10,80,80,8,'#CFE3F5',8),r(80,-10,80,80,8,'#CFE3F5',8),...[0,1,2,3,4,5].map(i=>p(`M${-210+i*70},-130H${-140+i*70}V-70Q${-175+i*70},-30 ${-210+i*70},-70Z`,i%2?W:R,9)),r(-170,-220,340,90,16,f),t(a,0,-155,Math.min(66,300/(a.length*.55)),K));
// a cash pipe from the buyer to somebody; coins run along it
const pipe=(u,x0,y0,x1,y1,n=5)=>p(`M${x0},${y0}C${(x0+x1)/2},${y0-190} ${(x0+x1)/2},${y1-190} ${x1},${y1}`,'none',12,'#ffffff55')+Array.from({length:n},(_,i)=>{const q=(u*.55+i/n)%1,a=1-q,mx=(x0+x1)/2;return coin(a*a*a*x0+3*a*a*q*mx+3*a*q*q*mx+q*q*q*x1,a*a*a*y0+3*a*a*q*(y0-190)+3*a*q*q*(y1-190)+q*q*q*y1,.72,sn(u*4+i)*20)}).join('');
const candle=(x,y,h,w,up)=>p(`M${x},${y-h/2-24}V${y+h/2+24}`,'none',8)+r(x-w/2,y-h/2,w,h,6,up?GR:R,8);
const chart=(x,y,s,q,up,...k)=>g(x,y,s,q,r(-230,-170,460,340,26,CR),...[0,1,2,3,4].map(i=>candle(-160+i*80,(up?1:-1)*(70-i*32),66,40,up)),...k);
const plane=(x,y,s,q,u,holes=1,eng=0)=>g(x,y,s,q,p('M-250,10L-330,-120L-262,-126L-180,-30Z','#6E8B4A'),p('M-300,20C-300,-50 -60,-86 120,-80C230,-76 290,-30 290,14C290,60 200,84 60,86C-120,88 -300,70 -300,20Z','#8AAE5C'),p('M-20,-82C0,-150 110,-150 140,-78Z','#CFE3F5'),p('M-40,30L-110,150H10L110,34Z','#6E8B4A'),c(-190,8,34,W,7),c(-190,8,16,R,0),holes?[[-120,-30],[-80,40],[-30,-36],[20,54],[-240,20],[-60,110],[-20,120],[70,-30]].map(([a,b],i)=>c(a,b,15,'#1b1f2a',6,'#4b5a33')+(holes>1?`<circle cx="${a}" cy="${b}" r="${30+3*sn(u*6+i)}" fill="none" stroke="${R}" stroke-width="9"/>`:'')).join(''):'',c(290,2,40,eng?R:'#5b6475'),`<ellipse cx="318" cy="2" rx="13" ry="${110+30*sn(u*40)}" fill="#ffffff88" stroke="${K}" stroke-width="7"/>`,c(318,2,16,Y,7));
const engine=(x,y,s,q,f='#8892A6')=>g(x,y,s,0,g(0,0,1,q,...[0,1,2,3,4,5,6,7].map(i=>g(0,0,1,i*45,r(-24,-176,48,110,10,f,9),r(-32,-150,64,14,4,'#5b6475',6),r(-32,-122,64,14,4,'#5b6475',6)))),c(0,0,78,'#C9D6EA'),c(0,0,30,Y));
const smoke=(x,y,s,u)=>[0,1,2,3].map(i=>{const q=(u*.8+i/4)%1;return `<g opacity="${1-q}">`+c(x-260*q*s,y-170*q*s,(26+50*q)*s,'#5b6475',7)+'</g>'}).join('');
const fire=(x,y,s,u,k=0)=>g(x,y,s*(1+.08*sn(u*9+k)),6*sn(u*5+k),p('M0,60C-60,50 -56,-10 -20,-50C-16,-20 0,-16 4,-90C50,-40 66,30 0,60Z','#FF7A1A',9),p('M2,46C-26,40 -22,6 0,-16C22,6 28,38 2,46Z','#FFD21F',0));
const waves=(y,u)=>p(`M-40,${y}`+Array.from({length:10},(_,i)=>`q30,${-34-6*sn(u*3+i)} 60,0t60,0`).join('')+`V1950H-40Z`,'#2D93CC',12);
const shotp=(x,y,s,q,a='+₹50,000')=>g(x,y,s,q,r(-120,-170,240,340,30,W),r(-96,-130,192,210,14,'#0F3D1E',7),p('M-76,50L-30,0L10,20L76,-76','none',16,G),t(a,0,136,46,'#1E9E46'));
const slip=(x,y,s,q,h,...k)=>S2.paper(x,y,s,q,h,BL,...k);
const priceTag=(x,y,s,q,a,f)=>g(x,y,s,q,p('M-190,0L-120,-90H190V90H-120Z',f),c(-124,0,18,W,8),t(a,40,42,118,f==R?W:K));
module.exports={pill,card,shop,pipe,chart,candle,plane,engine,smoke,fire,waves,shotp,slip,priceTag};
