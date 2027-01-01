"""mkd.py: d123/d124/d125 data files from d122's shape"""
s=open('d122.py').read();a=s.index("E=[seq");b=s.index("for L in E:")
def mk(N,title,label,np,nq,P,Qn,B1,B2,HH,HS,ry):
    t=s[:a].replace('tx122','tx'+N).replace('vo122','vo'+N).replace('reel1222','reel'+N+'2').replace('reel122','reel'+N)
    import re
    t=re.sub(r"TITLE='[^']*'; LABEL='[^']*'",f"TITLE='{title}'; LABEL='{label}'",t).replace('len(p)==13 and len(q)==13',f'len(p)=={np} and len(q)=={nq}')
    t+=f"E=[seq(p,'{P}'.split())+[['follow',p[{np-1}],None]],\n seq(q,'{Qn}'.split())+[['follow',q[{nq-1}],None]]]\nB=[{B1},\n {B2}]\nHOOKH={HH!r}\nHS={HS!r}\n"
    u=s[b:].replace("('M',122),('A',122),('B',1222)",f"('M',{N}),('A',{N}),('B',{N}2)");u=re.sub(r"RY=\[.*","RY="+ry,u)
    open(f'd{N}.py','w').write(t+u)
mk('123','5 January Gann date tested','5 JANUARY TEST',11,11,
'qkSea qkHigh qk90 qk10 qkHiLo qk1 qkDir qkSL qkVs qkCom','qlMark qlBrk ql10 ql20 ql21 ql22 qlRes qlAsk qlQ qlDos',
"[(0,'DAAVA','GANN KE','3 SIGNAL','y'),(p[3]-g,'HAMARA TEST','10 SAAL KI','JANUARY DEKHI','b'),(p[5]-g,'NATEEJA','10 MEIN SE','SIRF 1 BAAR!','r'),(p[6]-g,'SEEKH','DATE DIRECTION','NAHI BATATI','y'),(p[8]-g,'SAWAAL','TUM KYA','DEKHTE HO?','b')]",
"[(0,'TRICK','5-6 JANUARY KA','HIGH AUR LOW','y'),(q[2]-g,'HAMARA TEST','NIFTY KE','10 SAAL','b'),(q[4]-g,'2021','OOPAR TOOTA,','5% OOPAR GAYA','g'),(q[5]-g,'2022','OOPAR TOOTA,','4% NEECHE AAYA','r'),(q[6]-g,'NATEEJA','4 SAHI,','6 GALAT','y'),(q[7]-g,'SEEKH','PAKKI DATE?','POOCHHO!','g'),(q[9]-g,'KISKO BHEJOGE?','JO DATE DEKHKAR','TRADE LETA HAI','b')]",
{'M':('MARK KAR LO!','5 JANUARY','y'),'A':('10 SAAL KA DATA','SIRF 1 BAAR CHALI!','r'),'B':('5 JANUARY TRICK','10 MEIN SE 4!','r')},
{'M':[('qkCalH',0),('qkSigH',1),('qkSchH',2)],'A':[('qk1H',0),('qkCalH',1),('qkHisH',2)],'B':[('ql4H',0),('qlCoH',1),('qlTeH',2)]},
"[([p[5]],p[5],p[8]),([q[4],q[6]],q[6],q[9])]")
mk('124','Renting a bank account: mule account','ACCOUNT KIRAYE PAR',11,11,
'qmMul qmFlo qmSim qmCal qm27 qmBah qmNo qm19 qmOff qmCom','qn3 qnJob qnSch qnCoy qnApn qnPak qnRok qnSal qnNo qnGrp',
"[(0,'YE KYA HAI?','PAISA THAGI KA,','ACCOUNT TUMHARA','r'),(p[2]-g,'BENGALURU','DOST KO DIYA','ACCOUNT AUR SIM','y'),(p[4]-g,'KITNE AISE?','27 LAKH SE','ZYADA ACCOUNT','r'),(p[5]-g,'PEHCHAANO','THAG KE','3 BAHANE','b'),(p[6]-g,'NIYAM','YE 3 CHEEZ','KISI KO NAHI','g'),(p[7]-g,'DE DIYA HAI?','1930 PAR','CALL KARO','g'),(p[8]-g,'SAWAAL','TUMHEIN OFFER','AAYA HAI?','y')]",
"[(0,'PEHCHAAN LO','THAG KE','3 BAHANE','y'),(q[1]-g,'BAHANA 1','JOB KE LIYE','NAYA ACCOUNT','r'),(q[2]-g,'BAHANA 2','SCHOLARSHIP KE','BADLE ATM CARD','r'),(q[3]-g,'BAHANA 3','COMPANY KA','PAYMENT?','r'),(q[4]-g,'EK SAWAAL','INKA APNA','KAHAN HAI?','y'),(q[6]-g,'NUKSAAN','ACCOUNT BHI','RUK SAKTA HAI','r'),(q[8]-g,'NIYAM','YE 3 CHEEZ','KISI KO NAHI','g'),(q[9]-g,'BHEJ DO','COLLEGE GROUP','MEIN BHEJO','b')]",
{'M':('ACCOUNT RENT PAR?','POLICE CASE!','r'),'A':('STUDENT KE ACCOUNT SE','₹7 CRORE!','r'),'B':('ACCOUNT DE DE BHAI?','RUKO!','r')},
{'M':[('qmRenH',0),('qmCasH',1),('qmNaH',2)],'A':[('qm7H',0),('qmDoH',1),('qmTuH',2)],'B':[('qnMsH',0),('qnRuH',1),('qnThH',2)]},
"[([p[3],p[4]],p[7],p[8]),([q[0]],q[5],q[9])]")
mk('125','Demat account charges','DEMAT KE CHARGE',13,11,
'qoBro qoZer qoGro qoDp qo100 qoAmc qoAm2 qoTri qoBsd qoZe2 qoApp qoCom','qpDp qp15 qpWa qp5 qp30 qp5d qp77 qp1d qpJo qpDo',
"[(0,'CHARGE 1','ORDER KI FEES','BROKERAGE','y'),(p[3]-g,'CHARGE 2','SHARE BECHNE PAR','DP CHARGE','r'),(p[5]-g,'CHARGE 3','SAAL KA KIRAYA','AMC','b'),(p[7]-g,'TRICK','BSDA ACCOUNT','AMC ZERO!','g'),(p[10]-g,'SAWAAL','TUMHARI APP','KAUN SI HAI?','y')]",
"[(0,'KYA KATA?','IS CHARGE KA NAAM','DP CHARGE','r'),(q[2]-g,'AJEEB BAAT','1 BECHO YA 1,000','CHARGE WAHI','y'),(q[3]-g,'HISAAB','CHHOTI BIKRI,','BADA NUKSAAN','r'),(q[5]-g,'GALTI','5 DIN','THODA THODA','r'),(q[7]-g,'SAHI TAREEKA','EK DIN MEIN','SAARE BECHO','g'),(q[8]-g,'YAAD RAKHO','CHARGE BHI','JODO','y'),(q[9]-g,'KISKO BHEJOGE?','JO ROZ 1 SHARE','BECHTA HAI','b')]",
{'M':('DEMAT FREE THA?','PAISA KYUN KATA?','r'),'A':('DEMAT SE CHUPCHAAP','3 CHARGE!','r'),'B':('₹300 KA SHARE BECHA','5% CHARGE!','r')},
{'M':[('qoFreH',0),('qoKatH',1),('qoTrH',2)],'A':[('qo3H',0),('qoTrH',1),('qoDeH',2)],'B':[('qp3H',0),('qpKaH',1)]},
"[([p[6]],p[9],p[10]),([q[3],q[6]],q[7],q[9])]")
