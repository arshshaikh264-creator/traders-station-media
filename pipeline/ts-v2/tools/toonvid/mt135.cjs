// TS 135 M: payment methods
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,dada,X,OK,phone,fly,rain,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,num,scale}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,cal,arr,fol,board,line,list,ink}=require('./tkit.cjs'),{train,rocket,truck,kachhua,khargosh,jar,form}=require('./pkit.cjs');
exports.S=[
{h:['GALAT METHOD CHUNA?','PAISA ATAK GAYA!',R,BG.r],d:u=>phone(290,930,.95,-4,'',t('₹',0,10,150,Y),t('ATKA...',0,130,76,R))+emo(u+.5,820,1190,.92,'shock')},
{h:['AAKHIRI WAALA','APNE AAP KAATEGA!',Y,BG.y],d:u=>fly(u%2.2,0,200,1100,480,760,6,120)+g(300,1020,1.1,0,r(-190,-100,380,230,34,'#8A4B22'),t('JEB',0,50,110,W))+emo(u,820,1190,.92,'darr')},
{h:['1. NEFT = TRAIN','HAR AADHA GHANTA',G,BG.g],d:u=>train(345-Math.max(0,460-700*u),940,.86,u)+pop(u,1.3,320,1200,pill(0,0,-2,'30 MINUTE',Y,76))+emo(u,860,1210,.76,'idea')},
{h:['HAMESHA TURANT','NAHI PAHUNCHTA',R,BG.r],d:u=>g(300,930,1,0,c(0,0,180,W),...Array.from({length:12},(_,i)=>g(0,0,1,i*30,p('M0,-162V-136','none',i%3?8:14))),g(0,0,1,u*120,p('M0,20V-120','none',16,R)),g(0,0,1,u*14,p('M0,16V-76','none',22)),c(0,0,15,K))+pop(u,.6,300,1190,pill(0,0,3,'RUKO...',Y,80))+emo(u,820,1190,.92,'confuse')},
{h:['2. IMPS = ROCKET','TURANT, ₹5 LAKH TAK',Y,BG.b],d:u=>rocket(290,960-40*Math.min(1,u),1.15,8,u)+pop(u,1.4,330,1215,pill(0,0,-3,'MAX ₹5 LAKH',R,62))+emo(u,830,1190,.88,'khush')},
{h:['3. RTGS = TRUCK','MINIMUM ₹2 LAKH',Y,BG.y],d:u=>truck(345,960,.95,u)+pop(u,1.2,330,1210,pill(0,0,-3,'₹2 LAKH +',G,80))+emo(u,860,1210,.76,'shock')},
{h:['BADI RAQAM','WO BHI TURANT!',G,BG.g],d:u=>[0,1,2,3,4,5].map(i=>pop(u,i*.08-.1,200+(i%2)*200,1160-Math.floor(i/2)*130,note(0,0,1.15,i%2?5:-5))).join('')+emo(u,820,1190,.92,'lalach')},
{h:['4. UPI = ROZ KA SAATHI','AAM LIMIT ₹1 LAKH',Y,BG.b],d:u=>phone(290,900,.88,4,'',t('UPI',0,-60,140,BL),OK(0,80,1))+pop(u,1.3,310,1215,pill(0,0,-3,'₹1 LAKH / DIN',Y,56))+emo(u,820,1190,.92,'khush')},
{h:['5. DD: BANK PEHLE','PAISA LE LETA HAI',Y,BG.y],d:u=>g(330,900,.98,-4,r(-270,-130,540,260,20,'#E8F1DC'),p('M-270,-60V-112Q-270,-130 -252,-130H252Q270,-130 270,-112V-60Z','#1FA34A'),t('DEMAND DRAFT',0,-76,52,W),t('₹50,000',80,50,84,K),p('M-236,0H-80M-236,50H-110','none',10,'#9DB78C'))+pop(u,1.6,315,1150,pill(0,0,3,'BHAROSA',G,86))+emo(u,840,1200,.84,'idea')},
{h:['6. NACH: EMI, SIP','APNE AAP KATI',R,BG.r],d:u=>pop(u+.1,0,300,850,tile(0,0,1,-3,'EMI','KATI',R))+pop(u,1.2,310,1150,tile(0,0,1,3,'SIP','KATI',GR))+emo(u,820,1190,.92,'shock')},
{h:['BALANCE NAHI THA?','CHARGE LAGEGA!',R,BG.r],d:u=>phone(290,900,.88,-4,'',t('BALANCE',0,-50,66,K),t('₹0',0,100,170,R))+pop(u,1.3,310,1205,pill(0,0,3,'+ CHARGE',R,70))+emo(u,820,1190,.92,'dukh')},
{h:['EK DIN PEHLE','BALANCE DEKH LO',G,BG.g],d:u=>cal(290,930,1.2,-4,'EMI','5')+OK(430,1110,.8)+emo(u,820,1190,.92,'idea')},
{h:['TUMHARA PAISA','KABHI ATKA HAI?',Y,BG.y],d:u=>pop(u+.2,0,290,980,coin(0,0,2.2))+emo(u,810,1190,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','NAHI')},
{h:['ROZ AISE SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
