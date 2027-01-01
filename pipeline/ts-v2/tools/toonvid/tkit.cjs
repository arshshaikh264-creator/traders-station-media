// shared bits for the TS 123-125 M cartoons
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const ink=f=>f==R||f==BL?W:K;
const tile=(x,y,s,q,a,b,f,w=360)=>g(x,y,s,q,r(-w/2,-130,w,260,34,f),t(a,0,-34,Math.min(56,w/(a.length*.58)),ink(f)),t(b,0,82,Math.min(130,w/(b.length*.62)),ink(f)));
const pill=(x,y,q,a,f,z=80)=>g(x,y,1,q,r(-a.length*z*.31-30,-z*.72,a.length*z*.62+60,z*1.42,24,f),t(a,0,z*.33,z,ink(f)));
const cal=(x,y,s,q,m,d,f=R)=>g(x,y,s,q,r(-170,-190,340,380,34,W),p('M-170,-90V-156Q-170,-190 -136,-190H136Q170,-190 170,-156V-90Z',f),t(m,0,-118,Math.min(66,232/(m.length*.6)),W),t(d,0,118,d.length>2?150:220,K),r(-104,-224,28,68,12,'#C9D3DE',8),r(76,-224,28,68,12,'#C9D3DE',8));
const card=(x,y,s,q,a='BANK ACCOUNT',f=BL)=>g(x,y,s,q,r(-230,-145,460,290,34,f),r(-190,-66,88,66,12,Y,7),t(a,0,-86,Math.min(52,420/(a.length*.58)),W),t('XXXX 2741',20,84,62,W));
const sim=(x,y,s,q,f=Y)=>g(x,y,s,q,p('M-100,-140H40L100,-80V140H-100Z',f),r(-56,-30,112,110,14,'#C98500',7),p('M-56,6H56M-56,44H56M0,-30V80','none',5));
const cdl=(x,y0,y1,f,w=46)=>p(`M${x},${Math.min(y0,y1)-34}V${Math.max(y0,y1)+34}`,'none',10)+r(x-w/2,Math.min(y0,y1),w,Math.abs(y1-y0),8,f,8);
const board=(x,y,s,q,...k)=>g(x,y,s,q,r(-300,-210,600,420,28,'#0F2A3D'),p('M-260,-90H260M-260,10H260M-260,110H260','none',3,'#2b5570'),...k);
const line=(u,a,x0,y0,w,h,f,d=1)=>{const lo=Math.min(...a),hi=Math.max(...a),n=Math.max(2,Math.ceil(a.length*eo(u/d))),P=a.slice(0,n).map((v,i)=>[x0+w*i/(a.length-1),y0+h*(1-(v-lo)/(hi-lo))]);return p('M'+P.map(q=>q.map(z=>z.toFixed(1)).join(',')).join('L'),'none',18)+p('M'+P.map(q=>q.map(z=>z.toFixed(1)).join(',')).join('L'),'none',9,f)};
const arr=(x,y,s,f,q=0)=>g(x,y,s,q,p('M-70,-26H10V-70L90,0L10,70V26H-70Z',f));
const fol=(u,emo)=>rain(u,6,700,1500,.2)+emo(u,540,1100,1.05,'khush')+g(540,1268+sn(u*5)*8,1+.04*sn(u*8),0,r(-250,-64,500,128,64,G),t('+ FOLLOW',0,32,94,K));
const list=(u,L,x,y,f,ok,d=.3,w=560)=>L.map((a,i)=>pop(u,i*d-.1,x,y+i*150,g(0,0,1,i%2?1.5:-1.5,r(-w/2,-62,w,124,26,f),t(a,ok==null?0:-40,26,Math.min(76,(w-150)/(a.length*.6)),ink(f)),ok==null?'':(ok?OK:X)(w/2-60,0,.5)))).join('');
module.exports={ink,tile,pill,cal,card,sim,cdl,board,line,arr,fol,list,CHD:require('fs').readFileSync(__dirname+'/ch123.json','utf8')};
