// whiteboard version: the reference reel's own drawing clips (wf/), timed to our words; missing drawings are made in the same hand-drawn look
export const acc="#D2434B",foot="Education only. Not advice to buy or sell.",wb=1,imgs=["av.png",...["share","broker","app","trad","demat","buy","cdsl","nsdl","rec","lock","quill"].map(k=>"a_"+k+".png")],blur=[];
export function scenes(V,K){const{x,I,T,P,eo,io,bk,mix,cl,fr}=K,RD="#D2434B",BL="#2F5597",GN="#2E8B3D",GY="#9a9ca3",INK="#1b1d22",WHT="#fdfdfd";
const Z=.86,OY=0;
// reference clip a..b seconds over the scene; mask = [y0,y1] parts (1080 space) to hide
const ref=(a,b,{mask=[],fill=.92,z=Z,ox=0,oy=OY,after}={})=>(u,d,at)=>{const i=fr(30*mix(a,b,cl(u/(d*fill))));if(i){x.save();x.translate(540-540*z+ox,oy);x.scale(z,z);x.drawImage(i,0,0,1080,1920);x.fillStyle=WHT;for(const m of mask)x.fillRect(m[2]??-5,m[0],m[3]??1095,m[1]-m[0]);x.restore();}after&&after(u,d,at);};
// still piece of the reference's art
const art=(k,X,Y,w,q=1,{rot=0,a=1,clip}={})=>{if(q<=0)return;const i=I['a_'+k],h=w*i.height/i.width,e=bk(q);x.save();x.globalAlpha=a;x.translate(X,Y);x.rotate(rot);x.scale(e,e);if(clip){x.beginPath();clip(w,h);x.clip();}x.drawImage(i,-w/2,-h/2,w,h);x.restore();};
const quill=(X,Y)=>x.drawImage(I.a_quill,X-14,Y-254,330,270);
// handwriting, written left to right with the reference's quill
const ink=(s,X,Y,z,c,p,{max=1000,al="center",q=1}={})=>{if(p<=0)return;x.save();x.font=`800 ${z}px PP`;let w=x.measureText(s).width;if(w>max){z*=max/w;w=max;x.font=`800 ${z}px PP`;}const L=al=="left"?X:X-w/2,e=cl(p);x.beginPath();x.rect(L-10,Y-z*1.2,(w+20)*e,z*1.8);x.clip();x.fillStyle=c;x.textAlign="left";x.fillText(s,L,Y);x.restore();if(q&&p<1)quill(L+w*e,Y-z*.2);};
const path=(pts,p,c=INK,lw=7)=>{if(p<=0)return;let L=0,S=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);S.push(l);L+=l;}let r=L*cl(p),E=pts[0];x.save();x.lineCap=x.lineJoin="round";x.lineWidth=lw;x.strokeStyle=c;x.beginPath();x.moveTo(...pts[0]);for(let i=0;i<S.length&&r>0;i++){const k=Math.min(1,r/S[i]);E=[mix(pts[i][0],pts[i+1][0],k),mix(pts[i][1],pts[i+1][1],k)];x.lineTo(...E);r-=S[i];}x.stroke();x.restore();if(p<1)quill(...E);};
const box=(X,Y,w,h,p,{c=INK,fill,lw=7}={})=>{if(p<=0)return;const l=X-w/2,t=Y-h/2;if(fill){x.save();x.globalAlpha=cl((p-.5)*2);x.fillStyle=fill;x.beginPath();x.roundRect(l+3,t+3,w-6,h-6,22);x.fill();x.restore();}path([[l+18,t+2],[l+w-14,t-3],[l+w,t+16],[l+w-3,t+h-18],[l+w-20,t+h],[l+16,t+h+3],[l,t+h-16],[l+2,t+16],[l+18,t+2]],p,c,lw);};
const cross=(X,Y,s,p,lw=22)=>{path([[X-s,Y-s],[X+s,Y+s]],P(p,0,.5),RD,lw);path([[X+s,Y-s],[X-s,Y+s]],P(p,.5,.5),RD,lw);};
const tick=(X,Y,s,p,lw=20)=>path([[X-s,Y],[X-s*.3,Y+s*.7],[X+s,Y-s*.8]],p,GN,lw);
const arrow=(a,b,p,c=BL,lw=8)=>{path([a,b],P(p,0,.7),c,lw);if(p>.7){const g=Math.atan2(b[1]-a[1],b[0]-a[0]);path([[b[0]-36*Math.cos(g-.55),b[1]-36*Math.sin(g-.55)],b,[b[0]-36*Math.cos(g+.55),b[1]-36*Math.sin(g+.55)]],1,c,lw);}};
const under=(X,Y,w,p,c=RD)=>path([[X-w/2,Y],[X-w*.1,Y-10],[X+w/2,Y+2]],p,c,9);
const head=(s,u,c=RD,z=112,y=350)=>ink(s,540,y,z,c,P(u,0,.45));
const otp=(u,t0,l2,c2)=>{box(540,760,860,400,P(u,t0,.4),{fill:"#e8f1fb"});ink("Message",170,670,52,BL,P(u,t0+.15,.2),{al:"left",q:0});ink("OTP: * * * * * *",170,780,84,INK,P(u,t0+.25,.3),{al:"left"});ink(l2,170,885,52,c2,P(u,t0+.4,.3),{al:"left",q:0});};
const fol=(p,n)=>[p,n,(u,d)=>{ref(52.0,54.3,{z:1.35,oy:-850,mask:[[0,1000]],fill:.6})(u,d);ink("SAVE + FOLLOW",540,390,112,RD,P(u,0,.35));ink("@arshad_76__",540,1290,84,BL,P(u,.35,.4));},[["magic_reveal",.1,.3],["click",.35,.6]]];
const C={cut:1};
const BM=[
["bM",0,ref(10.55,11.6,{z:1,oy:-90}),[["click",.1,.4]]],
["bM",1,ref(11.6,14.75,{z:1,oy:-90}),[["magic_reveal","digital",.35]],C],
["bM",2,ref(14.95,16.75,{z:1.5,oy:-260,ox:160}),[["click","kaagaz",.45]]],
["bM",3,(u,d,at)=>{const p=at("phat"),q=eo(P(u,p,.5));head("KHO JAAYE?",u);ink("PHAT JAAYE?",540,1230,112,RD,P(u,p,.35));const z=(s)=>(w,h)=>{const e=[[0,-h/2-9],[w*.05,-h*.3],[-w*.04,-h*.1],[w*.05,h*.12],[-w*.03,h*.32],[w*.02,h/2+9]];x.moveTo(s*(w/2+9),-h/2-9);e.forEach(c=>x.lineTo(...c));x.lineTo(s*(w/2+9),h/2+9);x.closePath();};art("share",540-q*70,770,760,1,{rot:-.04-q*.1,clip:z(-1)});art("share",540+q*70,770+q*20,760,1,{rot:-.04+q*.16,clip:z(1)});},[["deep_whoosh",0,.35],["wrong","phat",.45]],{shake:"phat"}],
["bM",5,ref(16.95,19.75,{z:.99,oy:-100}),[["swish_zoom","digital",.35]]],
["bM",6,ref(20.1,21.9,{z:1,oy:-100}),[["click",0,.5],["vine_boom","2",.4]]],
["bM",8,ref(21.9,23.4,{z:1,oy:-100}),[["click","Trading",.45]],C],
["bM",9,ref(23.4,24.2,{z:1,oy:-100}),[["cash_register","buy",.4],["click","sell",.5]],C],
["bM",10,ref(24.2,25.4,{z:1,oy:-100}),[["click","Demat",.5]],C],
["bM",11,ref(25.4,26.75,{z:1,oy:-100}),[["right","rakhe",.4]],C],
["bM",12,ref(26.75,28.85,{z:1,oy:-100}),[["cash_register","khareedo",.45],["magic_reveal","rakho",.35]],C],
["bM",14,ref(29.0,30.4,{z:1.04,oy:-70}),[["riser",0,.2],["click","kaise",.5]]],
["bM",15,ref(30.4,32.6,{z:1.04,oy:-70}),[["click",0,.5],["right","SEBI",.4]],C],
["bM",16,ref(32.6,35.0,{z:1.04,oy:-70}),[["right","PAN",.4],["right","Aadhaar",.4],["right","bank",.4]],C],
["bM",17,ref(35.0,36.5,{mask:[[1180,1920]],z:1.04,oy:-70}),[["click",0,.5],["cash_register","ho",.45]],C],
["bM",19,(u,d,at)=>{ink("SABSE KAAM KI",540,620,110,BL,P(u,.05,.45));ink("BAAT!",540,850,220,RD,P(u,at("baat")-.1,.35));under(540,910,520,P(u,at("baat")+.25,.25));},[["magic_reveal","suno",.35]]],
["bM",20,(u,d,at)=>{const n=at("nahi");ink("AAPKE SHARES",540,350,104,BL,P(u,0,.4));art("broker",540,740,700,P(u,.1,.25));ink("YAHAN NAHI!",540,1200,120,RD,P(u,n-.3,.35));cross(540,760,190,P(u,n-.05,.3));},[["vine_boom","broker",.35],["wrong","nahi",.45]],{shake:"nahi"}],
["bM",21,ref(38.3,42.0,{z:.97,oy:-95}),[["click",0,.55]]],
["bM",22,ref(42.0,44.7,{z:.97,oy:-95}),[["right","naam",.45],["cash_register","record",.35]],C],
["bM",23,ref(45.2,47.6,{z:1.12,oy:-110}),[["click","broker",.5],["right","SEBI",.45]]],
["bM",24,(u,d,at)=>{const m=at("mat");head("OTP",u,BL,150,370);otp(u,.1,"Kisi ko mat batana",GY);ink("KISI KO MAT DO!",540,1180,112,RD,P(u,m-.45,.4));cross(850,740,80,P(u,m,.35),18);},[["click",.1,.5],["wrong","mat",.45]],{shake:"mat"}],
["bM",25,(u,d,at)=>{head("YAAD RAKHO",u,RD,116);art("trad",285,760,430,P(u,.05,.25));art("demat",795,760,430,P(u,.18,.25));ink("BUY / SELL",285,1140,72,GN,P(u,.3,.3));ink("RAKHO",795,1140,72,RD,P(u,.45,.3));},[["camera_shutter","save",.5]]],
fol("bM",26)];
if(V=="M")return[["hM",0,ref(6.7,7.75,{fill:1,z:.97,oy:-95}),[["cash_register",.1,.45],["vine_boom",0,.3]]],["hM",1,ref(7.75,8.85,{fill:1,z:.97,oy:-95}),[["vine_boom","kahan",.4]],C],["hM",2,ref(8.85,10.05,{z:.97,oy:-95}),[["riser",0,.2],["magic_reveal","Demat",.4]],C],...BM];
if(V=="A")return[
["hA",0,(u,d,at)=>{ref(12.4,14.3,{mask:[[0,440]],z:.85,oy:150})(u,d);ink("SHARES KA BHI",540,300,104,BL,1);ink("LOCKER!",540,470,170,RD,P(u,at("locker")-.1,.35));},[["vine_boom",0,.35],["magic_reveal","locker",.35]]],
["hA",1,(u,d,at)=>{const k=at("chaabi");head("CHAABI?",u,RD,170,400);art("lock",330,800,400,P(u,0,.2));const p=P(u,.1,.7),X=760,Y=640;const c=[];for(let i=0;i<=24;i++)c.push([X+90*Math.sin(i/24*6.283),Y-90*Math.cos(i/24*6.283)]);path(c,P(p,0,.45),"#a37a12",22);path([[X,Y+90],[X,Y+390],[X+80,Y+390]],P(p,.45,.35),"#a37a12",22);path([[X,Y+310],[X+80,Y+310]],P(p,.8,.2),"#a37a12",22);ink("KISKE PAAS?",540,1230,104,BL,P(u,at("kiske"),.35));},[["click","chaabi",.5],["riser",.2,.2]]],
["hA",2,(u,d)=>{ink("PATA HAI?",540,520,170,RD,P(u,0,.25));ink("?",540,1130,560,GY,P(u,.1,.25));},[["click",0,.5]]],...BM];
const step=(n,s,u,at=.02)=>{ink(n+". "+s,540,350,104,RD,P(u,at,.45));};
if(V=="B")return[
["hB",0,(u,d,at)=>{const b=at("band");ink("KAL BROKER...",540,350,110,BL,1);art("broker",540,760,780,1);if(u>b){x.save();x.translate(540,820);x.rotate(-.1);const k=mix(1.8,1,eo(P(u,b,.2)));x.scale(k,k);x.fillStyle=RD;x.beginPath();x.roundRect(-300,-120,600,240,26);x.fill();x.restore();x.save();x.translate(540,820);x.rotate(-.1);x.scale(k,k);ink("BAND!",0,62,180,WHT,1);x.restore();}},[["vine_boom",0,.45],["wrong","band",.4]],{shake:"band"}],
["hB",1,(u,d,at)=>{const g=P(u,at("gaye")-.25,1);ink("SHARES BHI GAYE?",540,380,112,RD,P(u,0,.45));for(let i=0;i<3;i++)art("share",300+i*230+g*260*(i-.5),760+i*70-g*(260+i*120),360,P(u,.05+i*.08,.2),{rot:(i-1)*.12+g*(i-1)*.5});ink("???",540,1230,190,GY,P(u,at("gaye"),.3));},[["riser",0,.2],["vine_boom","gaye",.4]]],
["bB",0,(u,d)=>{ink("NAHI!",540,640,300,GN,P(u,0,.28));tick(540,960,170,P(u,.2,.3),34);},[["cash_register",0,.45]],{shake:0}],
["bB",1,(u,d,at)=>{const n=at("nahi");ink("BROKER KI TIJORI?",540,350,104,BL,P(u,0,.4));art("broker",540,760,700,P(u,.05,.25));art("share",540,830,300,P(u,at("tijori"),.25));cross(540,800,210,P(u,n,.35),26);ink("YAHAN NAHI THE",540,1220,108,RD,P(u,n-.3,.35));},[["click","broker",.45],["wrong","nahi",.45]]],
["bB",3,ref(38.3,41.9,{z:.97,oy:-95}),[["click","CDSL",.5]]],
["bB",4,ref(41.9,44.7,{z:.97,oy:-95}),[["right","aapke",.45]],C],
["bB",5,(u,d,at)=>{head("BROKER = DARWAZA",u,BL);ink("AAP",135,795,92,INK,P(u,.1,.2),{q:0});arrow([245,765],[325,765],P(u,.2,.25));art("broker",535,760,390,P(u,.2,.25));arrow([745,765],[830,765],P(u,at("beech"),.3));art("share",930,770,220,P(u,at("beech")+.1,.25));ink("bas raasta",540,1090,92,RD,P(u,at("beech"),.4));},[["click","beech",.5]]],
["bB",6,(u,d,at)=>{const b=at("band");head("DARWAZA BAND?",u,RD,112);art("broker",540,770,560,1);cross(540,780,170,P(u,b,.35),26);ink("AB KYA?",540,1220,130,BL,P(u,b+.3,.3));},[["wrong","band",.45]],{shake:"band"}],
["bB",7,(u,d,at)=>{const b=at("transfer");head("NAYA DEMAT KHOLO",u,GN);art("broker",250,700,410,P(u,0,.25));ink("PURANA",250,930,72,RD,P(u,.1,.25),{q:0});art("broker",830,700,410,P(u,at("Demat"),.25));ink("NAYA",830,930,72,GN,P(u,at("Demat")+.1,.25),{q:0});arrow([330,1060],[750,1060],P(u,b-.2,.4),BL,10);const m=io(P(u,b,.9));if(u>b)art("share",mix(250,830,m),1060,230,1,{rot:(m-.5)*.3});ink("SHARES TRANSFER",540,1240,100,BL,P(u,b,.45));},[["click",0,.45],["right","Demat",.4],["swish_zoom","transfer",.4]]],
["bB",9,(u,d)=>{ink("EK MINUTE!",540,560,150,RD,P(u,0,.35));ink("Ek cheez alag hai",540,800,100,BL,P(u,.4,.5));under(540,850,760,P(u,.95,.3));},[["vine_boom",0,.35]]],
["bB",10,(u,d,at)=>{ink("AUR CASH?",540,350,130,RD,P(u,at("cash")-.1,.35));art("trad",300,780,470,P(u,at("Trading")-.1,.25));box(790,730,400,220,P(u,at("cash"),.4),{fill:"#cfeccf"});ink("₹50,000",790,765,84,GN,P(u,at("cash")+.2,.3),{q:0});ink("Example",790,900,44,GY,P(u,at("cash")+.4,.2),{q:0});arrow([790,960],[540,1010],P(u,at("Trading"),.4));},[["cash_register","cash",.45],["click","Trading",.45]]],
["bB",11,(u,d,at)=>{head("CASH KA RAASTA ALAG",u,BL);box(540,640,920,210,P(u,at("exchange")-.1,.4),{fill:"#e8f1fb"});ink("1. Exchange mein claim",540,665,80,INK,P(u,at("exchange"),.5),{max:810});box(540,960,920,210,P(u,at("limit")-.3,.35),{fill:"#fbe6e6"});ink("2. Ek limit tak hi",540,990,84,RD,P(u,at("limit")-.05,.4));},[["click","exchange",.5],["wrong","limit",.4]]],
["bB",13,(u,d,at)=>{ink("AAJ HI",540,470,150,BL,P(u,at("aaj"),.25));ink("3",540,980,520,RD,P(u,at("3"),.25));ink("KAAM",540,1210,160,RD,P(u,at("kaam"),.3));},[["click","aaj",.5],["magic_reveal","3",.35]]],
["bB",14,ref(45.9,47.55,{mask:[[0,440],[1080,1920]],z:1,oy:20,after:(u)=>step(1,"CHECK KARO",u)}),[["click",.05,.55],["click","SEBI",.45]]],
["bB",16,ref(47.54,47.56,{mask:[[0,440],[1080,1920]],z:1,oy:20,after:(u,d,at)=>{ink("1. CHECK KARO",540,350,104,RD,1);box(540,1220,900,180,P(u,.05,.4),{fill:"#e2f3e2"});ink("SEBI ki website par dekho",540,1245,72,GN,P(u,at("website")-.3,.5),{max:840});}}),[["right","website",.4]],C],
["bB",17,(u,d,at)=>{const c=at("mat");step(2,"CASH",u);art("trad",300,800,480,P(u,.1,.25));box(780,760,420,240,P(u,at("cash")-.2,.35),{fill:"#cfeccf"});ink("₹₹₹",780,800,120,GN,P(u,at("cash"),.25));cross(780,760,120,P(u,c,.35));ink("BEKAAR MAT CHHODO",540,1240,100,RD,P(u,c-.35,.45));},[["click",.05,.55],["wrong","mat",.4]]],
["bB",19,(u,d,at)=>{step(3,"SHARE MILAO",u);const c=P(u,at("mahine")-.1,.5);box(540,790,480,480,c,{fill:"#fff"});if(c>.6){x.fillStyle=RD;x.fillRect(306,556,468,110);ink("MAHINA",540,640,72,WHT,1);}ink("1",540,960,280,INK,P(u,at("ek"),.25),{q:0});ink("mahine mein ek baar",540,1220,86,BL,P(u,at("mahine")+.2,.5));},[["click",.05,.55],["click","ek",.45]]],
["bB",21,ref(42.4,44.0,{mask:[[0,440],[1270,1920]],after:(u)=>{ink("3. SHARE MILAO",540,350,104,RD,1);}}),[["click","CDSL",.45],["click","statement",.45]]],
["bB",23,(u,d,at)=>{const s=at("same");head("DONO SAME?",u,BL,116);const L=(X,t,q,c)=>{box(X,770,440,500,q,{fill:c});ink(t,X,630,70,BL,q,{max:390,q:0});ink("100",X,860,190,INK,P(q,.4,.6),{q:0});ink("shares",X,960,64,GY,P(q,.6,.4),{q:0});};L(285,"APP",P(u,0,.4),"#e8f1fb");L(795,"STATEMENT",P(u,at("statement")-.1,.4),"#fbf3dc");tick(540,1170,90,P(u,s,.3),26);ink("Example",880,1120,44,GY,P(u,.4,.2),{q:0});},[["click",0,.5],["click","statement",.5],["right","same",.5]]],
["bB",26,(u,d,at)=>{ink("DOST KO BHEJO!",540,370,120,RD,P(u,at("dost")-.1,.4));art("app",300,810,400,P(u,.1,.25));const m=P(u,at("bhejo"),.4);arrow([520,800],[720,680],m,GN,14);ink("sab kuchh",800,860,76,BL,P(u,at("saara"),.3),{max:440});ink("EK APP mein?",800,970,76,RD,P(u,at("app")-.2,.35),{max:440});},[["swish_zoom","bhejo",.35],["click","saara",.45]]],
fol("bB",28)];
const row=(t,v,y,p,c,f)=>{box(540,y,940,190,P(p,0,.6),{fill:f});ink(t,110,y+28,78,INK,P(p,.2,.6),{al:"left",q:0,max:520});ink(v,940,y+30,88,c,P(p,.4,.6),{q:0,max:330,al:"center"});};
const row2=(t,v,y,p,c,f)=>{box(540,y,940,190,P(p,0,.6),{fill:f});ink(t,110,y+28,78,INK,P(p,.2,.6),{al:"left",q:0,max:520});ink(v,800,y+30,86,c,P(p,.4,.6),{q:0,max:360});};
return[
["hC",0,(u,d)=>{ink("RUKO!",540,560,290,RD,P(u,-.3,.45));art("buy",540,960,430,P(u,.05,.2));cross(540,960,200,P(u,.2,.35),28);},[["wrong",0,.4],["vine_boom",0,.4]],{shake:0}],
["hC",1,(u,d,at)=>{ink("DEMAT ACCOUNT",540,360,112,BL,P(u,0,.4));ink("se pehle",540,480,84,GY,P(u,at("pehle"),.25));const f=at("5");ink("5",300,980,460,RD,P(u,f,.25));for(let i=0;i<5;i++){const y=610+i*125;box(610,y,80,80,P(u,f+.1+i*.1,.2),{fill:"#fff"});path([[690,y+4],[930,y]],P(u,f+.2+i*.1,.2),GY,9);tick(612,y,26,P(u,f+.35+i*.12,.15),10);}ink("CHEEZEIN",300,1150,96,RD,P(u,f+.2,.3),{max:430});},[["click",0,.45],["magic_reveal","5",.4]]],
["bC",0,ref(30.5,32.4,{mask:[[0,440]],z:1.4,ox:388,oy:-190,after:(u)=>step(1,"SEBI NUMBER",u)}),[["click",.05,.55],["click","SEBI",.5]]],
["bC",2,(u,d,at)=>{const n=at("number"),a=at("account");head("SUNDAR APP?",u,BL,116);art("app",290,800,400,P(u,0,.25));ink("Number",780,680,100,INK,P(u,n,.3));ink("nahi?",780,790,100,INK,P(u,n+.2,.25));ink("Account",780,960,110,RD,P(u,a,.25));ink("NAHI!",780,1090,130,RD,P(u,a+.1,.2));cross(290,820,150,P(u,a-.2,.3),26);},[["click",.05,.45],["click","number",.5],["wrong","account",.45]],{shake:"account"}],
["bC",4,(u,d,at)=>{step(2,"SAAL KA KITNA?",u);const c=P(u,.25,.5);box(540,800,520,500,c,{fill:"#fff"});if(c>.6){x.fillStyle=RD;x.fillRect(286,556,508,120);ink("1 SAAL",540,645,76,WHT,1);}ink("₹ ?",540,950,230,INK,P(u,at("kitna"),.3));},[["click",.05,.55],["click","Saal",.45]]],
["bC",6,(u,d,at)=>{head("DHYAAN SE DEKHO",u,BL);row2("Account kholna","FREE",620,P(u,at("kholna")-.1,.5),GN,"#e2f3e2");row2("Har saal","CHARGE",880,P(u,at("har")-.1,.5),RD,"#fbe6e6");ink("Kai brokers mein. Rate alag hota hai.",540,1130,50,GY,P(u,at("har")+.4,.4),{q:0});},[["cash_register","free",.4],["wrong","charge",.4]]],
["bC",8,(u,d,at)=>{ink("TRICK!",540,560,240,GN,P(u,at("trick")-.1,.3));art("lock",540,930,360,P(u,.05,.25));},[["magic_reveal","trick",.35]]],
["bC",9,(u,d,at)=>{const b=at("BSDA");ink("BASIC ACCOUNT",540,350,112,BL,P(u,0,.4));art("demat",300,800,470,P(u,.1,.25));ink("BSDA",790,760,150,RD,P(u,b,.35),{max:460});ink("Basic Services",790,890,60,INK,P(u,b+.3,.3),{q:0,max:460});ink("Demat Account",790,970,60,INK,P(u,b+.35,.25),{q:0,max:460});},[["click","Basic",.5],["vine_boom","BSDA",.35]]],
["bC",11,(u,d,at)=>{const z=at("zero");ink("₹4 LAKH TAK KE SHARE",540,350,104,BL,P(u,at("₹4")-.1,.45));ink("₹0",540,840,440,GN,P(u,z-.25,.3));ink("SAALANA CHARGE",540,1040,110,RD,P(u,at("saalana"),.4));ink("BSDA: sirf jinke naam par ek hi demat account ho",540,1200,46,GY,P(u,at("saalana")+.3,.4),{q:0});},[["click","₹4",.5],["cash_register","zero",.5]],{shake:"zero"}],
["bC",13,(u,d,at)=>{step(3,"BECHNE PAR?",u);art("trad",330,800,500,P(u,.15,.25));ink("KYA",800,740,120,INK,P(u,at("kya"),.2));ink("KATEGA?",800,890,120,RD,P(u,at("katega"),.3),{max:440});},[["click",.05,.55],["click","katega",.45]]],
["bC",15,(u,d,at)=>{const p=at("DP");head("HAR BIKRI PAR",u,BL);row2("Brokerage","katega",620,P(u,0,.5),RD,"#fbf3dc");row2("DP charge","ye bhi!",880,P(u,p-.1,.5),RD,"#fbe6e6");ink("Delivery wale share bechne par",540,1130,54,GY,P(u,p+.4,.4),{q:0});},[["click",0,.5],["wrong","DP",.45]]],
["bC",17,(u,d,at)=>{step(4,"NOMINEE",u);art("rec",540,740,820,P(u,.1,.25));ink("Nominee ka naam bhar do",540,1040,76,GN,P(u,at("bhar")-.5,.45));tick(540,1160,70,P(u,at("bhar"),.25));},[["click",.05,.55],["right","bhar",.45]]],
["bC",19,(u,d,at)=>{const b=at("bhaagna");ink("WARNA PARIVAAR...",540,350,108,BL,P(u,0,.4));for(let i=0;i<4;i++)art("share",540+(i%2?34:-34),900-i*75,520,P(u,at("kaagaz")-.1+i*.1,.2),{rot:(i%2?.05:-.06)});ink("KAAGAZ LEKAR BHAAGEGA",540,1230,96,RD,P(u,b,.45));},[["click","kaagaz",.45],["wrong","bhaagna",.4]]],
["bC",21,(u,d,at)=>{step(5,"APNA HI NUMBER",u);art("buy",290,800,390,P(u,.15,.25));box(780,690,440,170,P(u,at("mobile")-.1,.35),{fill:"#e8f1fb"});ink("MOBILE",780,718,82,BL,P(u,at("mobile"),.25),{q:0});box(780,930,440,170,P(u,at("email")-.35,.3),{fill:"#fbf3dc"});ink("EMAIL",780,958,82,RD,P(u,at("email")-.1,.2),{q:0});},[["click",.05,.55],["click","mobile",.5],["click","email",.45]]],
["bC",23,(u,d,at)=>{const n=at("nahi");ink("AGENT KA?",540,600,170,INK,P(u,0,.3));cross(540,540,190,P(u,n-.05,.3),28);ink("NAHI!",540,1080,260,RD,P(u,n,.25));},[["wrong","nahi",.45]],{shake:"nahi"}],
["bC",24,(u,d,at)=>{head("HAR OTP, HAR ALERT",u,BL);otp(u,.1,"Aapke phone par aaya",GN);ink("AAPKE PAAS AAYE",540,1180,110,GN,P(u,at("aapke"),.4));},[["click","OTP",.55],["right","aapke",.45]]],
["bC",25,(u,d,at)=>{head("SAVE KARO",u,RD,130,340);["1. SEBI number","2. Saal ka charge","3. DP charge","4. Nominee","5. Apna number"].forEach((s,i)=>{ink(s,200,540+i*155,92,[BL,INK][i%2],P(u,.1+i*.14,.3),{al:"left",q:i==4});tick(130,510+i*155,34,P(u,.3+i*.14,.15),13);});},[["camera_shutter","save",.5]]],
fol("bC",27)];
}
