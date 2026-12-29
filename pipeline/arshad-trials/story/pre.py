"""shared start of r109 and r110: whole scenes of the reference (wf/), our headings, number cards, bars"""
import re
s=open('/home/user/arshad/r107/web/scenes.js').read(); L=s.split('\n')
def pre(foltime,foot):
    a='\n'.join(L[:7]).replace('Education only. Examples, not a tip.',foot)
    a=a.replace('ref(53.6,53.6+.02',f'ref({foltime},{foltime}+.02').replace('card,fit}=K','card,fit,tick}=K').replace('A2=(A,v)=>typeof v=="string"?A(v):v','A2=(A,v)=>typeof v=="string"?A(v):Array.isArray(v)?v[0]:v').replace('const w=v=>typeof v=="string"?A(v):v','const w=v=>A2(A,v)')
    return a+'''
const L=o=>({lt:1,...o}),N=-1;
// a still of the reference, darkened, as the ground for our own numbers
const dim=(t,a=.62)=>(u,d)=>{ref(t,t+.02,{z1:1.05})(u,d);x.fillStyle=`rgba(6,9,18,${a})`;x.fillRect(0,0,1080,1920);};
const big=(s,y,c,at,{max=940,z=330}={})=>(u,d,A)=>{const q=P(u,A2(A,at),.2);if(q>0)T(s,540,y,Math.min(z,fit(s,max)),c,{sc:mix(1.5,1,eo(q)),a:cl(q*3),sh:34});};
const chips=(R,y0,dy=200)=>(u,d,A)=>R.forEach((r,i)=>card(540,y0+i*dy,920,164,P(u,A2(A,r[1]),.24),{r:36,fill:r[2]||"#fff"},()=>{tick(-370,0,46,!!r[3]);T(r[0],-290,24,Math.min(66,fit(r[0],690,"IN",900)),r[2]?WH:INK,{f:"IN",w:900,al:"left",ls:-.03});}));
const bars=(R,F=1240,h=560,w=250)=>(u,d,A)=>{x.fillStyle="#ffffff66";x.fillRect(90,F,900,5);for(const[X,v,c,n,t,at]of R){const k=eo(P(u,A2(A,at),.5));if(k<=0)continue;const H1=Math.max(10,h*v*k);x.fillStyle=c;x.beginPath();x.roundRect(X-w/2,F-H1,w,H1,[16,16,0,0]);x.fill();T(t,X,F-H1-26,Math.min(72,fit(t,w+(w<200?14:180),"IN",900)),WH,{f:"IN",w:900,ls:-.03,sh:16,a:k});T(n,X,F+66,Math.min(54,fit(n,w+(w<200?14:180),"IN",900)),WH,{f:"IN",w:900,ls:-.02,sh:14,a:k});}};
'''
