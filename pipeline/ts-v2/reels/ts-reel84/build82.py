import json,sys,re
T='/home/user/traders_station/'; SRC='/home/user/tsm/pipeline/ts-v2/reels/ts-reel81/web/scenes.js'
def fit(s,mx=128,W=930):
    k=sum(.42 if c in " ·.,:!'|1" else 1.35 if ord(c)>0x2190 else .80 if c not in 'MW' else 1.0 for c in s); return min(mx,int(W/k))
# ---------- body 1 (M, A, D) ----------
E1=[
 ['wall',.1,None,690,[['write',.1,.01],['line',.8,6.8,365]]],['pill',5.1,None,'TRICK AAGE HAI',540,1235,40,'y'],
 ['coins',8.3,None,[['DIN 1','₹1',1,170,9.2],['DIN 2','₹2',2,400,10.5],['DIN 3','₹3',3,630,11.6],['DIN 365','₹365',17,890,15.6]]],['pill',13.0,15.2,'ROZ +₹1',540,735,48,'g'],
 ['jar',18.1,None,540,1000,.9,.04,1,19.3,4.6,'365 DIN','t'],['count',21.4,None,540,745,130,'y',0,66795,21.4,1.9],
 ['months',24.7,None,'dec',27.4,'₹10,850'],['stamp',28.8,None,'≈ ₹350 / DIN',400,745,58,'y'],
 ['rows',34.7,None,760,[['💍','SHAADI','DECEMBER','k',35.7],['🎉','PARTY','NEW YEAR','y',36.4],['🧳','CHHUTTI','TRAVEL','b',36.9]]],
 ['wall',38.3,None,690,[['write',41.2,2.6],['dim',45.6],['rand',49.3,.6,60]]],['pill',38.8,41.0,'LINE BHOOL JAO',540,940,64,'r'],['ticket',45.7,None,27,540,925,1.15,'g',49.2,'AAJ KA NUMBER'],['pill',47.0,None,'₹27 ALAG RAKHO',540,1185,46,'y'],
 ['ticket',50.2,None,5,295,920,1.05,'o',52.6,'MAHINE KA END','JEB TIGHT'],['ticket',53.3,None,360,785,920,1.05,'g',55.1,'SALARY DAY','BADA NUMBER'],
 ['wall',56.1,None,690,[['write',56.1,.01],['small',57.8,1.4,215]]],['pill',60.5,None,'BADE BACH GAYE!',540,1240,42,'r'],
 ['wall',61.7,65.0,690,[['write',61.7,.01],['rand',61.7,.01,190],['sweep',62.2,1.6]]],['jar',65.1,None,540,1010,.9,.9,1,65.1,.8,'FULL!','g'],['count',65.0,None,540,745,130,'g',40000,66795,65.0,1.2],
 ['rows',67.7,None,760,[['🏖️','CHHOTI TRIP','','t',67.8],['📱','NAYA PHONE','','b',68.7],['🚑','EMERGENCY','','r',70.0]]],
 ['emo',72.7,None,'💼',290,880,210],['lab',73.3,None,'BADI SALARY',290,1060,50,'grey'],['mark',74.2,None,0,290,1160,90],['cal',74.8,None,790,880,.72,'DAILY','₹'],['lab',75.1,None,'ROZ KI AADAT',790,1060,50,'g'],['mark',75.9,None,1,790,1160,90],
 ['emo',76.5,None,'📲',300,930,250],['emo',77.4,None,'🙋',780,930,250],['pill',78.8,None,'MAHINE KE END MEIN ₹0',540,1175,44,'r'],
 ['follow',81.7,None]]
B1=[(0,'365 DIN','ISKA NAAM HAI','365 CHALLENGE','y'),(8.0,'RULE','RULE SIMPLE HAI','ROZ ₹1 ZYADA','g'),(18.0,'TOTAL','SAARE DIN JOD DO','TOTAL KITNA?','w'),(24.6,'DIKKAT','LINE SE CHALOGE TOH','DECEMBER BHAARI','r'),(34.6,'KHARCHA','USI MAHINE','KHARCHA BHI','r'),(38.2,'TRICK','AB TRICK DEKHO','KOI BHI NUMBER','g'),(50.0,'JEB KE HISAAB SE','JAISI JEB','WAISA NUMBER','y'),(56.0,'DHYAAN','EK BAAT DHYAAN RAKHNA','MIX KARO','r'),(61.6,'RESULT','SAARE NUMBER KATE?','TOTAL WAHI','g'),(67.6,'KIS KAAM KA','TAIYAAR PAISA','KIS LIYE?','y'),(71.8,'YAAD RAKHO','YAAD RAKHO','AADAT JEETI HAI','g'),(76.4,'SHARE','US DOST KO','BHEJ DO','y'),(81.6,'FOLLOW','SAVE KAR LO','LEARN & EARN','g')]
C1=[(0,'Iska naam hai *365 DAY SAVING CHALLENGE*'),(3.0,'Shuruaat *BILKUL AASAAN* hai'),(4.7,'aur aage ek *TRICK* bhi hai'),(6.0,'jo ise *AUR AASAAN* kar degi'),(8.0,'Pehle *RULE* samjho'),(9.2,'Pehle din *₹1*'),(10.5,'doosre din *₹2*'),(11.6,'teesre din *₹3*'),(12.7,'Roz bas *₹1* badhta hai'),(14.7,'Aur saal ke *AAKHRI DIN*'),(16.35,'*₹365*'),(18.0,'Rakam *CHHOTI* lagti hai na?'),(19.1,'Par *SAARE DIN* jod do'),(20.6,'toh total banta hai'),(21.6,'poore *₹66,795!*'),(24.6,'Lekin yahan ek *DIKKAT* hai'),(26.1,'*LINE SE* chaloge'),(27.2,'toh *DECEMBER* mein'),(28.0,'roz lagbhag *₹350* daalne padenge'),(31.0,'Sirf *EK MAHINE* mein'),(32.4,'*₹10,850!*'),(34.6,'Aur usi mahine'),(35.7,'*SHAADI*, *PARTY* aur *CHHUTTIYON*'),(37.2,'ka *KHARCHA* bhi hota hai'),(38.2,'Isliye *LINE BHOOL JAO*'),(39.7,'Ab *TRICK* dekho'),(41.2,'Ek paper par *1 SE 365* tak'),(43.6,'number likho'),(44.5,'Roz apni marzi ka *EK NUMBER* chuno'),(46.6,'utne rupaye *ALAG RAKHO*'),(48.2,'aur us number ko *KAAT DO*'),(50.1,'Mahine ka end hai, jeb *TIGHT* hai?'),(52.0,'*5 WALA* kaato'),(53.2,'*SALARY* aayi?'),(54.3,'*360 WALA* nipta do!'),(56.0,'Bas ek baat *DHYAAN* rakhna'),(57.5,'Sirf *CHHOTE NUMBER* mat kaatna'),(59.2,'warna aakhir mein *SAARE BADE* bachenge'),(61.6,'Jis din *SAARE NUMBER* kat gaye'),(63.4,'*TOTAL WAHI* rahega'),(65.0,'*₹66,795!*'),(67.7,'Ek chhoti *TRIP*, naya *PHONE*'),(69.5,'ya *EMERGENCY* ke liye'),(70.8,'*TAIYAAR* paisa'),(71.9,'Yaad rakho'),(72.7,'bachat *BADI SALARY* se nahi'),(74.7,'*ROZ KI AADAT* se banti hai'),(76.5,'Ye reel *US DOST* ko bhejo'),(78.3,'jiska paisa mahine ke end se pehle'),(80.6,'*KHATAM* ho jaata hai'),(81.6,'Aur aisi hi baatein *SEEKHNE* ke liye'),(83.3,'*TRADERS STATION* ko follow karo')]
# ---------- body 2 (B, E) ----------
E2=[
 ['wall',.1,None,690,[['write',2.3,2.3]]],['emo',.2,2.4,'📝',540,930,260],
 ['wall',5.3,None,690,[['write',5.3,.01],['dim',7.3]]],['ticket',7.4,None,27,540,920,1.15,'g',None,'AAJ KA NUMBER'],['pill',9.4,None,'₹27 ALAG RAKH DO',540,1185,46,'y'],
 ['ticket',11.6,None,27,540,910,1.25,'g',12.7,'USED'],['pill',13.4,None,'DOBARA NAHI',540,1190,48,'r'],
 ['wall',15.1,18.7,690,[['write',15.1,.01],['sweep',16.2,2.0]]],['jar',18.8,None,540,1000,.9,.04,1,18.8,3.8,'365 DIN','t'],['count',19.9,None,540,745,130,'y',0,66795,20.0,2.2],
 ['num',23.2,None,'₹183',540,950,230,'g'],['lab',23.4,None,'ROZ KA AVERAGE',540,1050,56,'w'],['pill',24.9,None,'₹66,795 ÷ 365 DIN',540,1160,44,'y'],
 ['wall',26.1,None,690,[['write',26.1,.01],['small',28.2,1.8,215]]],['pill',31.1,None,'SIRF BADE BACHE!',540,1240,42,'r'],
 ['ticket',32.6,None,360,295,920,1.05,'g',33.8,'SALARY DAY','BADA NUMBER'],['ticket',34.4,None,5,785,920,1.05,'o',35.4,'MAHINE KA END','CHHOTA NUMBER'],
 ['jar',36.1,None,300,960,.85,.2,.9,36.4,2,'ALAG','g'],['emo',37.1,None,'🔒',780,900,230],['pill',38.3,None,'KHARCH NAHI HOGA',745,1130,38,'y'],
 ['cal',39.5,None,540,930,1.25,'JAN 2027','1'],['pill',40.3,None,'IS DIN SE SHURU',540,1200,44,'g'],
 ['follow',41.8,None]]
B2=[(0,'STEP 1','STEP 1','NUMBER LIKHO','g'),(5.2,'STEP 2','STEP 2','EK NUMBER CHUNO','y'),(11.5,'STEP 3','STEP 3','KAAT DO','r'),(15.0,'HISAAB','AB HISAAB DEKHO','TOTAL KITNA?','w'),(23.1,'AVERAGE','YAANI HAR DIN','ROZ KITNA?','w'),(26.0,'GALTI','EK GALTI MAT KARNA','CHHOTE PEHLE?','r'),(32.5,'KAB KYA','JAISI JEB','WAISA NUMBER','y'),(36.0,'ALAG RAKHO','YE PAISA','ALAG ACCOUNT','g'),(39.4,'SHURU','SAVE KAR LO','1 JANUARY','y'),(41.7,'FOLLOW','AISI HI BAATEIN','LEARN & EARN','g')]
C2=[(0,'*STEP 1*'),(1.0,'Ek *PAPER* lo'),(1.9,'aur us par *1 SE 365* tak'),(4.1,'number *LIKHO*'),(5.3,'*STEP 2*'),(6.2,'Roz *KOI BHI EK* number chuno'),(8.4,'*27* chuna?'),(9.3,'Toh *₹27* alag rakh do'),(11.5,'*STEP 3*'),(12.3,'Woh number *KAAT DO*'),(13.4,'Dobara *USE NAHI* hoga'),(15.1,'Ab *HISAAB* dekho'),(16.2,'Saal bhar mein *SAARE NUMBER* kat gaye'),(18.6,'toh total banta hai'),(20.0,'*₹66,795!*'),(23.1,'Yaani roz ka *AVERAGE*'),(24.4,'sirf *₹183*'),(26.1,'Par ek *GALTI* mat karna'),(27.7,'Saare *CHHOTE NUMBER* pehle mat kaatna'),(29.9,'warna *AAKHRI MAHINE* mein'),(31.0,'sirf *BADE NUMBER* bachenge'),(32.6,'*SALARY* wale din *BADA NUMBER*'),(34.4,'mahine ke end mein *CHHOTA NUMBER*'),(36.1,'Aur ye paisa'),(37.1,'*ALAG ACCOUNT* mein rakho'),(38.0,'taaki *KHARCH* na ho jaye'),(39.5,'*SAVE* kar lo'),(40.3,'*1 JANUARY* se shuru karna hai'),(41.7,'Aur aisi hi baatein *SEEKHNE* ke liye'),(43.5,'*TRADERS STATION* ko follow karo')]
# ---------- body 3 (C, F) ----------
E3=[
 ['wall',.1,None,690,[['write',.6,2.4]]],['pill',3.3,None,'NUMBER = UTNE RUPAYE',540,1240,42,'y'],
 ['coins',5.1,9.1,[['DIN 1','₹1',1,320,7.1],['DIN 2','₹2',2,760,8.2]]],['months',9.2,None,'jan',10.4,'₹496'],['pill',12.5,None,'EASY NA?',540,760,54,'g'],
 ['months',13.7,None,'dec',14.6,'₹10,850'],['stamp',18.8,None,'SABSE BHAARI',320,790,46,'r'],
 ['wall',21.4,None,690,[['write',21.4,.01],['dim',23.7],['rand',26.3,.6,60]]],['ticket',23.8,None,148,540,920,1.15,'g',26.2,'AAJ KA NUMBER'],['pill',25.0,None,'₹148 BACHAO',540,1185,46,'y'],
 ['ticket',27.1,None,360,295,920,1.05,'g',28.4,'SALARY AAYI','BADA NUMBER'],['ticket',29.0,None,5,785,920,1.05,'o',30.1,'JEB TIGHT','CHHOTA NUMBER'],
 ['months',31.0,None,'mix',34.3,'≈ ₹5,500 / MAHINA'],
 ['jar',36.8,None,290,900,.78,.05,1,37.0,1.8,'A','o'],['jar',37.2,None,790,900,.78,.05,1,37.2,1.6,'B','g'],['num',38.6,None,'=',540,935,130,'w'],['count',39.0,None,540,1235,104,'y',0,66795,39.1,1.4],
 ['emo',42.3,None,'🅱️',290,920,230],['emo',44.0,None,'💼',790,920,230],['pill',44.4,None,'SALARY KE HISAAB SE',540,1160,46,'g'],
 ['ticket','45.9',None,'A',295,920,1.05,'o',None,'LINE SE'],['ticket','46.4',None,'B',785,920,1.05,'g',None,'KOI BHI'],['pill',48.4,None,'COMMENT KARO',540,1190,50,'y'],
 ['cal',49.5,None,540,930,1.25,'JAN 2027','1'],['pill',50.5,None,'IS DIN SE SHURU',540,1200,44,'g'],
 ['follow',52.5,None]]
for e in E3: e[1]=float(e[1])
B3=[(0,'CHALLENGE','CHALLENGE YE HAI','1 SE 365','y'),(5.0,'TAREEKA A','TAREEKA A','LINE SE','w'),(13.65,'DECEMBER','PAR DECEMBER MEIN','₹10,850','r'),(21.3,'TAREEKA B','TAREEKA B','KOI BHI NUMBER','g'),(27.0,'KAB KYA','JAISI JEB','WAISA NUMBER','y'),(30.9,'AVERAGE','BADE + CHHOTE MIX','MAHINA HALKA','g'),(36.65,'TOTAL','DONO KA TOTAL','BILKUL SAME','y'),(42.1,'FARAK','FARAK SIRF ITNA','B = AAPKI MARZI','g'),(45.8,'AAP BATAO','AAP KAUNSA CHUNOGE?','A YA B?','y'),(49.4,'SHURU','SAVE KAR LO','1 JANUARY','g'),(52.4,'FOLLOW','AISI HI BAATEIN','LEARN & EARN','g')]
C3=[(0,'*CHALLENGE* ye hai'),(1.2,'*1 SE 365* tak'),(2.9,'har number *UTNE RUPAYE* ka'),(5.1,'*TAREEKA A:* line se chalo'),(7.1,'Pehle din *₹1*, doosre din *₹2*'),(9.3,'Poora *JANUARY*'),(10.2,'sirf *₹496*'),(12.4,'*EASY* lagta hai na?'),(13.8,'Par *DECEMBER* mein'),(15.15,'*₹10,850!*'),(18.4,'Yaani *SABSE BHAARI* mahina'),(20.1,'saal ke *END* mein'),(21.4,'*TAREEKA B:* koi bhi number chuno'),(23.4,'Roz *EK NUMBER*'),(24.6,'*UTNE RUPAYE* bachao'),(25.7,'aur number *KAAT DO*'),(27.1,'*SALARY* aayi toh *BADA NUMBER*'),(29.0,'jeb tight toh *CHHOTA NUMBER*'),(31.0,'Bade aur chhote *MIX* karoge'),(32.8,'toh mahine ka *AVERAGE*'),(34.3,'lagbhag *₹5,500*'),(36.7,'Aur *DONO* ka total?'),(37.9,'*BILKUL SAME!*'),(39.2,'*₹66,795*'),(42.2,'Farak sirf itna hai'),(43.4,'ki *B* aapki *SALARY* ke hisaab se chalta hai'),(45.8,'Aap *KAUNSA* chunoge?'),(47.1,'*A* ya *B?*'),(48.5,'*COMMENT* karo'),(49.5,'*SAVE* kar lo'),(50.5,'*1 JANUARY* se shuru karna hai'),(52.5,'Aur aisi hi baatein *SEEKHNE* ke liye'),(54.6,'*TRADERS STATION* ko follow karo')]
HOOK={
 'M':[(0,'Agar main kahun ki sirf *₹1* se'),(2.0,'shuru karke tum *2027* mein'),(4.2,'poore *₹66,795* bacha sakte ho'),(7.6,'woh bhi *BINA KISI PRESSURE* ke'),(9.2,'toh *KYA TUM KAROGE?*')],
 'A':'Aapko bhi *LAGTA HAI NA* | ki roz *₹2-₹4* bachane se | *KUCH NAHI* hota? | Ek baar ye *HISAAB* dekho',
 'D':'Har mahine *FIXED AMOUNT* bachana | *ZAROORI NAHI* hai | Ek aur *TAREEKA* hai | *AARAM SE* dekhte hain',
 'B':'Agar mahine ke *END* tak | aapki jeb *KHAALI* ho jaati hai | toh ye reel *AAPKE LIYE* hai',
 'E':'*SAVING* shuru karne ka | sabse *SIMPLE TAREEKA* | Bas *EK PAPER* | aur roz *EK NUMBER*',
 'C':'Saving challenge mein number | *LINE SE* kaatoge | ya *KOI BHI?* | Ek tareeka *DECEMBER* mein | bahut *BHAARI* padta hai!',
 'F':'*1 SE 365* tak ka | *TOTAL* bata sakte ho? | Agar haan, toh *HISAAB* mein | aap kai logon se *AAGE* ho!'}
HT={'A':[3.1,1.4],}
HOOKH={'M':[('365 DAY CHALLENGE',40,'gr'),('₹1 SE ₹66,795?',128,'y')],'A':[('ROZ ₹2-₹4 SE',40,'gr'),('KUCH NAHI HOTA?',128,'r')],'D':[('HAR MAHINE',40,'gr'),('FIXED AMOUNT?',128,'w')],
 'B':[('MAHINE KE END MEIN',40,'gr'),('JEB KHAALI?',128,'r')],'E':[('SAVING SHURU KARO',40,'gr'),('1 PAPER KAAFI',128,'g')],'C':[('KAUNSA TAREEKA?',40,'gr'),('LINE YA KOI BHI?',128,'y')],'F':[('KYA AAP BATA SAKTE HO?',40,'gr'),('1+2+3...+365',128,'y')]}
HOOKE={
 'M':[['coin1',-.6,2.85,285,930,175],['pill',-.5,2.85,'AAJ',285,1175,46,'y'],['jar',-.6,2.85,785,945,.9,0,.02,0,1,'₹66,795?','t'],['pill',-.4,2.85,'SAAL KE END MEIN',785,1205,40,'t'],['num',-.6,2.85,'→',535,965,110,'w'],['jar',2.95,None,335,1000,.92,.03,1,4.3,2.6,'2027','t'],['cal',3.0,None,800,975,1.0,'SAAL','2027'],['count',4.7,None,540,725,120,'y',1,66795,4.8,1.8],['pill',8.1,9.15,'NO PRESSURE',800,1195,44,'g'],['pill',9.2,None,'KAROGE?',800,1195,56,'y']],
 'A':[['coins',-.6,3.9,[['','₹2',2,320,-.5],['','₹4',4,760,-.3]]],['stamp',2.6,3.9,'KUCH NAHI?',540,770,70,'r'],['jar',4.0,None,540,1000,.9,.05,1,4.0,1.3,'365 DIN','t'],['count',4.0,None,540,735,120,'y',0,66795,4.0,1.2]],
 'D':[['ticket',-.6,3.0,'5,500',540,930,1.2,'grey',1.75,'HAR MAHINE','SAME AMOUNT'],['wall',3.1,None,690,[['write',3.1,.01],['rand',3.2,2.2,240]]]],
 'B':[['emo',-.6,None,'👛',330,940,300,1],['cal',-.5,None,780,920,1.1,'MONTH END','31'],['stamp',1.8,None,'JEB KHAALI',315,1150,46,'r'],['pill',3.3,None,'AAPKE LIYE',800,1180,42,'g']],
 'E':[['wall',-.6,None,690,[['write',-.6,.01],['line',.2,2.6,200],['dim',3.9]]],['ticket',4.0,None,1,540,930,1.2,'g',None,'ROZ EK NUMBER']],
 'C':[['ticket',-.6,2.95,'1-2-3',295,920,1.05,'o',None,'LINE SE','TAREEKA A'],['ticket',-.4,2.95,'?',785,920,1.05,'g',None,'KOI BHI','TAREEKA B'],['months',3.0,None,'dec',4.4,'₹10,850']],
 'F':[['wall',-.6,3.2,690,[['write',-.6,.01],['line',.1,2.8,365]]],['num',3.25,None,'?',540,1080,380,'y'],['pill',4.6,None,'AAP AAGE HO',540,1210,50,'g']]}
EL='''  else if (k === "wall") wallX(g, p, t, conv);
  else if (k === "months") monthsX(g, p, t, conv, t0);
  else if (k === "coins") coinsX(g, p, t, conv);
  else if (k === "jar") jarX(g, p, t, conv, t0);
  else if (k === "ticket") ticketX(g, p, t, conv);
  else if (k === "count") countX(g, p, t, conv);
  else if (k === "emo") emoX(g, p, t);
  else if (k === "pill") pillX(g, p);
  else if (k === "coin1") { const kk = back(p); x.save(); x.globalAlpha *= eo(p); x.translate(g[0], g[1] + Math.sin(t * 2.4) * 8); x.scale(kk, kk); x.shadowColor = "rgba(255,198,26,.8)"; x.shadowBlur = 50; const G0 = x.createLinearGradient(0, -g[2], 0, g[2]); G0.addColorStop(0, "#FFF0A0"); G0.addColorStop(.5, "#FFC61A"); G0.addColorStop(1, "#D98A00"); x.fillStyle = G0; x.beginPath(); x.arc(0, 0, g[2], 0, 7); x.fill(); x.shadowBlur = 0; x.strokeStyle = "#A96A00"; x.lineWidth = 12; x.beginPath(); x.arc(0, 0, g[2] * .82, 0, 7); x.stroke(); T("₹1", 0, 48, 136, "#6B4000", { f: "HD", w: 900, al: "center", ls: -.02 }); x.restore(); }
'''
sys.path.insert(0,T+'tools')
import align
def hookcaps(n,v):
    if not isinstance(HOOK[v],str): return HOOK[v]
    s=align.Script(f'{T}reel{n}/audio/hook{v}.wav',[c.strip() for c in HOOK[v].split('|')]); return [(max(0 if i==0 else .05,t),d) for i,(t,d) in enumerate(s.caps)]
if __name__=='__main__':
  for n,vs,B0,C0,EE in (('82','MAD',B1,C1,E1),('822','BE',B2,C2,E2),('823','CF',B3,C3,E3)):
    ts=[b[0] for b in B0]; BE=[[f'b{i+1}',ts[i],ts[i+1] if i+1<len(ts) else 999,b[1]] for i,b in enumerate(B0)]
    HD={f'b{i+1}':[[b[0],b[2],40,'gr'],[round(b[0]+.1,2),b[3],fit(b[3]),b[4]]] for i,b in enumerate(B0)}
    HH={v:[[s,min(z,fit(s,z)),c] for s,z,c in HOOKH[v]] for v in vs}; hk={v:hookcaps(n,v) for v in vs}; print(hk if n!='82' else {k:hk[k] for k in 'AD'})
    he={v:HOOKE[v] for v in vs}
    s=open(SRC).read()
    for k,val in (('BEATS',BE),('HD',HD),('HOOKH',HH),('HOOKE',he),('BODYE',EE)): s,c=re.subn(rf'^const {k} = .*;$',lambda m:f'const {k} = {json.dumps(val,ensure_ascii=False)};',s,count=1,flags=re.M); assert c==1,k
    s=s.replace('// ===== Reel 81 · Flight cancel refund','// ===== Reel 82 · 365 day saving challenge').replace('FLIGHT CANCEL REFUND','365 SAVING CHALLENGE').replace('o: () => "#FF9F43"','o: () => "#FF9F43", k: () => "#FF6EC1"')
    s=re.sub(r'total: \d+',f'total: {len(B0)}',s); s=s.replace('function el(e, t, conv, end) {',open(T+'tools/patch_x82.js').read()+'function el(e, t, conv, end) {',1)
    s=s.replace('T(mo, 0, -100, 40,','T(mo, 0, -100, fitA(mo, 40, 262),'); s=s.replace('T(dy, 0, 108, 190, "#111"','T(dy, 0, dy.length > 2 ? 78 : 108, dy.length > 2 ? 98 : 190, "#111"'); s=s.replace('  else if (k === "follow")',EL+'  else if (k === "follow")',1); open(f'{T}reel{n}/web/scenes.js','w').write(s)
    ry={'82':([21.6,65.0],24.6,81.6),'822':([20.0],26,41.7),'823':([15.2,39.0],21.3,52.4)}[n]
    open(f'{T}reel{n}/spec.py','w').write(f'TITLE="365 day saving challenge"\nBEATS={BE!r}\nBODY0={C0!r}\nHOOK={hk!r}\nHOOKE={he!r}\nBODYE={EE!r}\nHEADS={{}}\nHOOKH={{}}\nTURN={ry[1]}\nQ={ry[2]}\nRISERS={ry[0]!r}\n')
