// shared bits for the Arshad r122-r124 M cartoons
const Z=require('./kit.cjs'),{g,p,r,c,t,K,sn,rain,pop,coin,R,G,GR,Y,W,CR,BL}=Z; const {emo}=require('./emo.cjs');
exports.fol=u=>rain(u,6,700,1500,.2)+emo(u,540,1100,1.05,'khush')+g(540,1258+sn(u*5)*8,1+.04*sn(u*8),0,r(-250,-66,500,132,66,G),t('+ FOLLOW',0,32,96,K));
exports.stop=(x,y,s,q,a,b)=>g(x,y,s,q,p('M-80,-190H80L190,-80V80L80,190H-80L-190,80V-80Z',R),p('M-70,-166H70L166,-70V70L70,166H-70L-166,70V-70Z','none',10,W),b?t(a,0,-6,122,W)+t(b,0,96,104,W):t(a,0,40,112,W));
