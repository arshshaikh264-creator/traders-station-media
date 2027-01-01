// extra parts for the M (main feed) cartoon reels
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,note,K,SK,cl,eo,sn,pop,man,wh,S2,Y,R,G,GR,B,BL,O,W,CR}=Z;
const cuffs=(x,y,s,q=0,op=0)=>g(x,y,s,q,...[-1,1].map(d=>g(d*105,0,1,op*d*18,p('M0,0m-72,0a72,72 0 1 0 144,0a72,72 0 1 0 -144,0','none',44),p('M0,0m-72,0a72,72 0 1 0 144,0a72,72 0 1 0 -144,0','none',24,'#C9D3DE'),r(d>0?-104:60,-26,44,52,10,'#8FA0B5',7))),p('M-36,0H36','none',34),p('M-36,0H36','none',16,'#C9D3DE','stroke-dasharray="14 12"'));
const say=(x,y,s,q,f,a,z=70,d=1,tf=K)=>g(x,y,s,q,p(`M${-40*d},60L${-90*d},130L${30*d},66Z`,f),r(-a.length*z*.3-40,-z*.85,a.length*z*.6+80,z*1.75,z*.6,f),p(`M${-36*d},${z*.7}L${-70*d},112L${24*d},${z*.7}Z`,f,0),t(a,0,z*.34,z,tf));
const num=(x,y,s,n,f)=>g(x,y,s,0,c(0,0,92,f),t(''+n,0,54,150,f==BL||f==R?W:K));
// certificate with gold seal
const cert=(x,y,s,q,h,...k)=>g(x,y,s,q,r(-250,-290,500,580,20,CR),r(-226,-266,452,532,12,'none',7,'#E09A00'),p('M-250,-190V-270Q-250,-290 -230,-290H230Q250,-290 250,-270V-190Z','#1E9E46',8),t(h,0,-216,60,W),...k);
const seal=(x,y,s)=>g(x,y,s,0,p('M-30,30L-50,120L-10,96L6,130L30,40Z',R,7),p('M30,30L50,120L10,96L-6,130L-30,40Z',R,7),c(0,0,58,'#FFC52E'),c(0,0,38,'#FFE98A',5,'#C98500'),p('M-18,2L-4,16L22,-14','none',11));
// two-pan scale: q = tilt
const scale=(x,y,s,q,a='',b='')=>{const L=Math.sin(q*Math.PI/180)*230;return g(x,y,s,0,r(-22,-190,44,400,12,'#8A4B22'),r(-130,200,260,44,16,'#8A4B22'),g(0,-190,1,q,r(-250,-16,500,32,14,Y)),c(0,-190,34,O),...[[-230,-L,a],[230,L,b]].map(([X,D,k])=>g(X,-190+D,1,0,p('M0,0L-100,190M0,0L100,190','none',8),k,p('M-120,190H120Q100,250 0,250T-120,190Z',Y))))};
const bubbles=(u,a,b)=>man(u,540,1150,1.05,'happy',O,'#D98A17','none')+pop(u,.05,270,800,g(0,sn(u*4)*8,1,0,say(0,0,a.length>8?.88:1.05,-4,W,a,80,-1)))+pop(u,.4,800,880,g(0,sn(u*4+2)*8,1,0,say(0,0,b.length>6?.88:1.05,4,GR,b,80,1)));
module.exports={cuffs,say,num,cert,seal,scale,bubbles};
