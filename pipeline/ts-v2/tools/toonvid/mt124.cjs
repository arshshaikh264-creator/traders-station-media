// TS 124 M: renting out a bank account
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,cuffs,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{ink,tile,pill,cal,card,sim,cdl,board,line,arr,fol,list,CHD}=require('./tkit.cjs');
const pol=(u,x,y,s)=>man(u,x,y,s,'smile','#B98A4A','#8A6230','point')+g(x,y-138*s+7*sn(u*2.6),s,0,p('M-128,-20C-140,-120 140,-120 128,-20Z','#B98A4A'),r(-134,-34,268,34,14,'#5A3A1A'),c(0,-58,22,Y,7));
exports.S=[
{h:['BANK ACCOUNT','RENT PAR DIYA?',Y,BG.r],d:u=>card(330,1010,1.1,-6+2*sn(u*3))+pop(u+.5,0,440,765,pill(0,0,8,'FOR RENT',O,72))+emo(u+.3,820,1180,.86,'lalach')},
{h:['YE SEEDHA','POLICE CASE!',R,BG.r],d:u=>pol(u,290,1150,.92)+emo(u,800,1170,.9,'darr')+pop(u,.5,800,760,cuffs(0,0,.8,4*sn(u*5)))},
{h:['CHAHE THAGI','TUMNE NA KI HO!',R,BG.b],d:u=>emo(u,540,1160,1.05,'dukh')},
{h:['ISE KEHTE HAIN','MULE ACCOUNT',Y,BG.y],d:u=>card(540,930,1.3,-3+2*sn(u*3),'MULE ACCOUNT','#7A5BD0')+pop(u,.6,540,1190,pill(0,0,2,'KIRAYE KA KHAATA',O,64))},
{h:['THAGI KA PAISA','TUMHARE ACCOUNT SE',R,BG.r],d:u=>emo(u,170,1180,.58,'dukh')+card(540,960,.66,0)+thief(u,900,1160,.68,'smile','none')+fly(u,.1,200,960,560,900,6,160)+fly(u,1.1,560,900,880,960,10,160)+pop(u,.5,540,1130,pill(0,0,0,'TUMHARA',Y,54))},
{h:['DOST KO DE DIYA','ACCOUNT + SIM',Y,BG.b],d:u=>man(u,230,1160,.84,'smile',B,'#2D93CC','point')+man(u,860,1160,.84,'happy',O,'#D98A17','none')+pop(u,.5,450,820,card(0,0,.62,-6))+pop(u,1,700,830,sim(0,0,.9,6))},
{h:['BANK KA PHONE AAYA','₹7 CRORE!',R,BG.r],d:u=>phone(300,1000,1.1,sn(u*34)*(u<1.5?3:0),t('BANK',0,-130,92,BL),c(0,20,88,GR),t('CALL',0,42,66,K),t('...',0,170,90,K))+emo(u,790,1170,.95,'shock')},
{h:['SARKAR NE PAKDE','27 LAKH+ ACCOUNT',Y,BG.b],d:u=>[0,1,2,3,4,5].map(i=>pop(u,i*.1-.1,230+(i%3)*310,830+Math.floor(i/3)*220,g(0,0,.58,(i%2?4:-4),card(0,0,1,0,'MULE',[R,BL,'#7A5BD0'][i%3]),X(150,70,.7)))).join('')+pop(u,.9,540,1230,pill(0,0,0,'27 LAKH SE ZYADA',Y,66))},
{h:['THAG KE BAHANE','PEHCHAANO!',Y,BG.y],d:u=>thief(u,830,1150,.88,'smile','none')+list(u,['GHAR BAITHE JOB','SCHOLARSHIP','COMMISSION'],330,790,O,null,.8,540)},
{h:['YE 3 CHEEZ','KISI KO MAT DO',R,BG.r],d:u=>emo(u,830,1180,.82,'gussa')+list(u,['ACCOUNT','ATM CARD','SIM'],330,790,W,false,.45,520)},
{h:['DE DIYA HAI? CALL KARO','1930',G,BG.g],d:u=>burst(330,950,-90,G,16,250+10*sn(u*8),36)+wh('1930',330,1010,210,Y,0)+pop(u,.5,330,1190,pill(0,0,-2,'BANK KO BHI BATAO',GR,46))+emo(u,770,1180,.74,'idea')},
{h:['KABHI AAYA HAI','AISA OFFER?',Y,BG.b],d:u=>phone(300,1000,1.1,-4,r(-146,-250,292,80,14,GR),t('ANJAAN',0,-194,56,K),r(-140,-130,280,110,24,'#DDE6F5',6),t('ACCOUNT?',0,-58,48,K),r(-140,10,280,110,24,'#DDE6F5',6),t('₹₹₹ PAKKA',0,82,54,'#1E9E46'))+emo(u,790,1170,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN!','NAHI!')},
{h:['THAGI SE BACHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}
];
