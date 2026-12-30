// moving parts for toonvid scenes
const T=require('/tmp/claude-0/s/218940710459/scratchpad/toon/toon.cjs'),{g,p,r,c,t,tube,burst,coin,note,lock,K,SK,SD}=T;const S2=require('/tmp/claude-0/s/218940710459/scratchpad/toon/s2.cjs').k;
const cl=q=>Math.max(0,Math.min(1,q)),eo=q=>1-(1-cl(q))**3,back=q=>{q=cl(q);return q<=0?0:1+2.7*(q-1)**3+1.7*(q-1)**2},sn=Math.sin;
const pop=(u,a,x,y,...k)=>{const q=back((u-a)/.32);return q<=0?'':g(x,y,q,0,...k)};
// blink, breathing, small head tilt for any person
const live=(u,ph,f)=>{let s=f(sn(u*2.6+ph)*7,sn(u*1.7+ph)*1.6);if((u+ph*1.3+.4)%2.7<.12)s=s.replace(/<ellipse cx="(-?46)" cy="8"[^>]*\/><circle[^>]*\/><circle[^>]*\/>/g,(_,x)=>p(`M${+x-24},12Q${x},24 ${+x+24},12`,'none',9));return s};
const man=(u,x,y,s,m,cl0,sh,pose,ph=0)=>live(u,ph,(b,q)=>S2.man(x,y+b,s,m,cl0,sh,pose,q));
const grey=s=>s.split('#2A1B18').join('#C9CDD6').split('#5A3D33').join('#EEF1F6');
const old=(...a)=>grey(man(...a));
const dada=(u,x,y,s,m,ph=0,pose)=>{const b=sn(u*2.6+ph)*7,q=sn(u*1.7+ph)*1.6;return old(u,x,y,s,m,'#F7F3E8','#D9D2BE',pose,ph)+g(x,y+b,s,q,p('M-6,60C-30,44 -66,52 -74,76C-44,84 -16,80 0,68C16,80 44,84 74,76C66,52 30,44 6,60Z','#EEF1F6',7),c(-46,8,38,'none',7),c(46,8,38,'none',7),p('M-8,8H8','none',7))};
const dadi=(u,x,y,s,m,ph=0)=>{const b=sn(u*2.6+ph)*7;return c(x-10*s,y-216*s+b,58*s,'#C9CDD6')+old(u,x,y,s,m,'#FF6EA8','#D94A84','none',ph)+c(x,y-108*s+b,10*s,'#FF3B30',0)};
const thief=(u,x,y,s,m='smile',pose='none',ph=0)=>{const b=sn(u*2.6+ph)*7,q=sn(u*1.7+ph)*1.6,look=8*sn(u*2.2);return man(u,x,y,s,m,'#4B5263','#363C4A',pose,ph)+g(x,y+b,s,q,p('M-112,-38C-132,-216 132,-216 112,-38Z','#1C2130'),r(-120,-66,240,44,20,'#2D3448'),p('M-104,-22H104V34Q52,56 0,30Q-52,56 -104,34Z','#1C2130',7),...[-46,46].map(a=>`<ellipse cx="${a}" cy="8" rx="25" ry="20" fill="#fff"/>`+c(a+look,9,10,K,0)))};
const fp=(x,y,k,f=K,w=13)=>g(x,y,k,0,[24,52,80,108,136].map((a,i)=>`<ellipse rx="${a}" ry="${a*1.25}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${i%2?a*4.2+' '+a*.5:a*2.6+' '+a*.45}"/>`).join(''),p('M0,0V34','none',w,f));
const thumb=(x,y,s,q,f=SK,l=SD)=>g(x,y,s,q,p('M-120,260V-60C-120,-250 120,-250 120,-60V260Z',f),p('M-70,-120C-60,-160 -30,-178 0,-180','none',14,'#fff','opacity=".6"'),fp(0,-40,.62,l,17));
const wh=S2.wh,X=S2.X,OK=S2.OK,phone=S2.phone;
const lk=(x,y,s,op,f)=>{const L=f||'#5EE66B',D='#2E9B3B';return op>0?g(x,y,s,0,g(0,0,1,0,p('M-58,0V-62C-58,-150 58,-150 58,-62V'+(-30),'none',46),p('M-58,0V-62C-58,-150 58,-150 58,-62V'+(-30),'none',28,'#C9D3DE')),r(-98,-14,196,158,26,'#A9B6CA'),c(0,52,20,K,0),p('M0,56V92','none',18)):lock(x,y,s,0,L,D)};
const rain=(u,n,y0,y1,sd=0)=>Array.from({length:n},(_,i)=>{const q=(u*.55+i*.37+sd)%1,x=70+(i*283+sd*97)%940;return (i%3?coin(x,y0+(y1-y0)*q,.9,sn(u*3+i)*30):note(x,y0+(y1-y0)*q,.75,sn(u*2.4+i)*28))}).join('');
const fly=(u,t0,x0,y0,x1,y1,n=6,h=240)=>Array.from({length:n},(_,i)=>{const q=(u-t0-i*.2)/.8;return q<=0||q>=1?'':note(x0+(x1-x0)*q,y0+(y1-y0)*q-h*sn(q*Math.PI)+(i%3-1)*26,.75+.3*sn(q*Math.PI),(i%2?1:-1)*(18+q*60))}).join('');
const adh=(x,y,s,q,no,pic='')=>g(x,y,s,q,r(-240,-150,480,300,24,'#fff'),r(-240,-150,480,34,10,'#FFB03A',7),r(-210,-84,130,150,12,'#CFE3F5',7),c(-145,-30,34,SK,7),p('M-200,64C-196,20 -94,20 -90,64Z','#2F7BFF',7),r(-50,-70,230,20,9,'#B9C4D8',0),r(-50,-30,170,20,9,'#B9C4D8',0),r(-50,10,200,20,9,'#B9C4D8',0),no);
const hut=(x,y,s)=>g(x,y,s,0,r(-190,-60,380,240,10,'#E8A050'),p('M-250,-40L0,-230L250,-40C160,-70 -160,-70 -250,-40Z','#C98445'),p('M-150,-120L-170,-60M-60,-180L-80,-70M60,-180L80,-70M150,-120L170,-60','none',7,'#7A4A22'),r(-50,30,100,150,8,'#7A4A22'),r(-150,10,70,70,6,'#FFE97A',7),r(80,10,70,70,6,'#FFE97A',7));
const tree=(x,y,s,u)=>g(x,y,s,sn(u*1.4)*2,p('M-20,200C-10,80 -10,0 0,-60C10,0 10,80 20,200Z','#8A4B22'),c(-70,-90,80,'#38B544'),c(70,-90,80,'#38B544'),c(0,-150,95,'#5EE66B'));
module.exports={...T,cl,eo,back,sn,pop,live,man,old,dada,dadi,thief,fp,thumb,wh,X,OK,phone,lk,rain,fly,adh,hut,tree,S2,Y:'#FFC21A',R:'#FF3B30',G:'#35F01A',GR:'#5EE66B',B:'#4FC3FF',BL:'#2F7BFF',O:'#FFB03A',W:'#fff',CR:'#FFF6DF',BG:{g:'#143524',r:'#451a22',b:'#1a2658',y:'#3a2c12'}};
