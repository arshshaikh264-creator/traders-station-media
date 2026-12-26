import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']; import walign,align
TITLE='Chhote traders ki community'; LABEL='COMMUNITY'; VS=('MA','B','C')
A='/home/user/traders_station/'; WT=json.load(open(A+'reel88/audio/words.json'))
class Sp:   # line list 'spoken >> shown' -> caption times by listening, and t('phrase')
    def __init__(s,key,wav,lines):
        s.L=[l.split(' >> ') for l in lines]; s.w=[w for l in s.L for w in l[0].split()]; T=walign.match(s.w,WT[key]); sil=align.silences(align.load(wav),mn=.1)[0]; p=0
        for i,t in enumerate(T):
            t=p+.05 if t is None else t
            for a,b in sil:
                if a-.1<=t<b: t=b
            T[i]=p=round(max(t,p),2)
        s.T=T; q=0; s.caps=[]
        for l in s.L: s.caps.append((0 if q==0 else T[q],l[-1])); q+=len(l[0].split())
        s.n=[re.sub(r'\W','',w.lower()) for w in s.w]
    def __call__(s,ph,d=0):
        k=[re.sub(r'\W','',w.lower()) for w in ph.split()]
        for i in range(len(s.n)):
            if s.n[i:i+len(k)]==k: return round(s.T[i]+d,2)
        raise KeyError(ph)
def cap(l):   # *hi* marks live only in the shown text
    return l if ' >> ' in l else re.sub(r'\*','',l)+' >> '+l
S0=Sp('body',A+'reel88/audio/body.wav',list(map(cap,["Ek aisa *GROUP*,","jahan hum apna *TRADE JOURNAL*","share karein","Ek doosre ki *MEHNAT* ko","*LIKE* aur *COMMENT* karein","aur ek doosre ko","*SACHCHA FEEDBACK* dein","Na koi *JALAN*","na koi *COMPETITION*","na koi *EGO*","Bas ek doosre ko","*AAGE BADHANE* ki soch","Kyunki *AKELE* seekhna","*MUSHKIL* hai","Lekin jab *HAZAARON TRADERS*","ek saath aate hain","toh *GALTIYAN* jaldi","*PAKAD* mein aati hain!","Aur sabse *ACHHI BAAT?*","Yahan koi *TIP NAHI* milegi","aur profit ki koi","*GUARANTEE NAHI*","Hum sirf *SEEKHENGE*","*RISK* sambhalna","*JOURNAL* likhna","aur apni *GALTIYAN* kam karna","Agar tum bhi is community ka","*HISSA* banna chahte ho","toh *TRADERS STATION* ko follow karo","aur comment mein","*JOIN* likho","Hum tumhe *JOINING LINK*","bhej denge","Chalo, is baar *AKELE NAHI*","*SAATH MILKAR* grow karte hain!"])))
S1=Sp('bodyB',A+'reel882/audio/body.wav',list(map(cap,["Pehli cheez >> *PEHLI CHEEZ*","*GUARANTEED PROFIT* ka vaada?","Turant *BAHAR NIKLO*","Market mein guarantee","hoti hi *NAHI*","Doosri >> *DOOSRI*","*BUY* aur *SELL* ki tip","dene wala *KAUN* hai?","*SEBI* registration number maango","aur SEBI ki *WEBSITE* par","*KHUD CHECK* karo","Teesri >> *TEESRI*","Sirf *PROFIT KE SCREENSHOT?*","*LOSS* kabhi nahi dikhata?","Samajh jao","*POORA SACH* nahi hai","Chauthi >> *CHAUTHI*","Koi *ANJAAN APP* download karwaye","ya kisi ke *PERSONAL ACCOUNT* mein","paisa maange?","Seedha *MANA* kar do","Paanchvi >> *PAANCHVI*","*JALDI KARO*","aaj *AAKHRI SEAT* hai!","Ye mauka nahi, *PRESSURE* hai","Aur agar paisa *FRAUD* mein","chala gaya","toh turant 1930 par *CALL* karo >> toh turant *1930* par call karo","*ACHHA GROUP* wo hai","jahan tum *SAWAAL* pooch sako","aur *SACHCHA FEEDBACK* mile","Hum *CHHOTE TRADERS* ka","aisa hi *GROUP* bana rahe hain","Comment mein *JOIN* likho","aur *FOLLOW* karo!"])))
S2=Sp('bodyC',A+'reel883/audio/body.wav',list(map(cap,["Har trade ke baad","bas paanch line likho >> bas *5 LINE* likho","Ek. Trade kyun liya? >> *1.* Trade *KYUN* liya?","Do. Entry aur stop loss >> *2.* *ENTRY* aur *STOP LOSS*","kahan tha?","Teen. Plan follow kiya, >> *3.* *PLAN* follow kiya","ya nahi?","Chaar. Us waqt kaisa >> *4.* Us waqt *KAISA*","lag raha tha?","*DARR*, *LAALACH*, ya *GUSSA?*","Paanch. Agli baar >> *5.* Agli baar","kya *BADLOGE?*","Maan lo, tumne","bees trade likhe >> *20 TRADE* likhe","Aur baarah mein stop loss >> Aur *12* mein stop loss","*HATA* diya tha","Matlab problem *MARKET NAHI*","*AADAT* hai!","Par ek *DIKKAT* hai","Apni galti, *KHUD KO*","nahi dikhti","Doosre trader ko","*TURANT* dikh jaati hai","Isiliye hum *CHHOTE TRADERS* ka","*GROUP* bana rahe hain","*TIPS NAHI*","sirf *SACHCHA FEEDBACK*","Judna hai?","Comment mein *JOIN* likho","aur *FOLLOW* karo!"])))
C=[S0.caps,S1.caps,S2.caps]; F=[]
a,b,c=S0,S1,S2; g=.05
g1=a('Ek doosre ki'); g2=a('Na koi jalan'); g3=a('Bas ek doosre'); g4=a('Kyunki akele'); g5=a('Lekin jab'); g6=a('Yahan koi'); g7=a('Hum sirf'); g8=a('Agar tum'); g9=a('Hum tumhe'); g10=a('Chalo is')
b1=b('Doosri'); b2=b('Teesri'); b3=b('Chauthi'); b4=b('Paanchvi'); b5=b('Aur agar'); b6=b('Achha group'); b7=b('Comment mein')
c1=c('Ek Trade'); c2=c('Maan lo'); c3=c('Matlab'); c4=c('Par ek'); c5=c('Doosre trader'); c6=c('Isiliye'); c7=c('Judna')
sq=lambda e,t:[[k,round(t0,2),t1]+r for k,t0,t1,*r in e]
E=[[
 ['refp',.1,g1-g,'r_pG',300,820,210],['refp',.3,g1-g,'r_pO',540,800,250],['refp',.5,g1-g,'r_pP',780,820,210],['pill',a('trade journal'),g1-g,'📒 TRADE JOURNAL',540,1080,62,'g'],
 ['refp',g1,a('like aur')-g,'r_pG',360,860,260],['refp',g1+.2,a('like aur')-g,'r_pO',720,860,260],['refp',a('like aur'),g2-g,'r_heart',270,850,260],['refp',a('comment karein'),g2-g,'r_chat',540,850,260],['refp',a('sachcha feedback'),g2-g,'r_star',810,850,260],['pill',a('feedback dein'),g2-g,'SACHCHA FEEDBACK',540,1110,60,'y'],
 ['refp',g2,g3-g,'r_jeal',540,755,165],['refp',a('na koi competition'),g3-g,'r_comp',540,960,165],['refp',a('na koi ego'),g3-g,'r_ego',540,1165,165],
 ['refp',g3,g4-g,'r_arrO',290,960,250],['refp',g3+.25,g4-g,'r_arrG',540,890,400],['refp',g3+.5,g4-g,'r_arrG',790,960,250],
 ['refp',g4,g5-g,'r_pO',300,900,240],['refp',g4+.4,g5-g,'r_down',700,890,370],['stamp',a('mushkil hai'),g5-g,'MUSHKIL!',540,1170,80,'r'],
 ['refp',g5,g6-g,'r_pO',190,980,160],['refp',g5+.15,g6-g,'r_pG',220,770,160],['refp',g5+.3,g6-g,'r_pP',860,770,160],['refp',g5+.45,g6-g,'r_pG2',890,980,160],['refp',a('ek saath aate'),g6-g,'r_up',540,870,360],['pill',a('galtiyan jaldi'),g6-g,'GALTI JALDI PAKDO',540,1170,58,'g'],
 ['clist',g6,g7-g,'SAAF BAAT',540,740,840,[['TIP',0,a('tip nahi')],['PROFIT KI GUARANTEE',0,a('guarantee nahi')]]],
 ['rows',g7,g8-g,770,[['🛡️','RISK','SAMBHALO','g',a('Risk sambhalna')],['📒','JOURNAL','LIKHO','y',a('journal likhna')],['🎯','GALTI','KAM KARO','b',a('aur apni')]],150],
 ['refp',g8,g9-g,'r_cbar',540,820,150],['pill',a('Traders station'),g9-g,'+ FOLLOW',540,970,62,'g'],['stamp',a('join likho'),g9-g,'JOIN',540,1155,120,'y'],
 ['refp',g9,g10-g,'r_plane',540,860,300],['pill',g9+.5,g10-g,'JOINING LINK',540,1110,64,'g'],
 ['follow',g10,None]],[
 ['stamp',b('Guaranteed profit'),b1-g,'"GUARANTEED PROFIT"',540,770,74,'r'],['emo',b('Turant bahar'),b1-g,'🚪',540,975,200],['pill',b('hoti hi'),b1-g,'GUARANTEE HOTI HI NAHI',540,1160,54,'y'],
 ['rows',b1+.4,b('SEBI registration')-g,820,[['🟢','BUY','KISNE BOLA?','g',b('Buy aur')],['🔴','SELL','KISNE BOLA?','r',b('sell ki')]],150],['clist',b('SEBI registration'),b2-g,'SEBI PAR CHECK KARO',540,700,860,[['REGISTRATION NUMBER',1,b('registration number')],['SEBI KI WEBSITE',1,b('SEBI ki website')],['KHUD DEKHO',1,b('khud check')]]],
 ['refp',b('Sirf profit'),b3-g,'r_up',310,890,330],['refp',b('Loss kabhi'),b3-g,'r_down',770,890,330],['pill',b('Loss kabhi')+.4,b3-g,'LOSS KAHAN HAI?',540,1130,60,'r'],
 ['rows',b3+.3,b4-g,800,[['📲','ANJAAN APP','NAHI','r',b('Koi anjaan')],['🏦','PERSONAL A/C','NAHI','r',b('ya kisi')]],150],['stamp',b('Seedha mana'),b4-g,'SEEDHA MANA!',540,1170,80,'r'],
 ['emo',b4+.3,b5-g,'⏰',540,800,230],['stamp',b('aaj aakhri'),b5-g,'"AAKHRI SEAT!"',540,1030,78,'r'],['pill',b('pressure'),b5-g,'YE PRESSURE HAI',540,1170,58,'y'],
 ['lab',b5+.2,b6-g,'PAISA FRAUD MEIN GAYA?',540,780,48,'w'],['num',b('1930 par'),b6-g,'1930',540,1010,250,'g'],['lab',b('1930 par')+.3,b6-g,'CYBER FRAUD HELPLINE',540,1110,44,'y'],
 ['refp',b('sawaal pooch'),b('Hum chhote')-g,'r_chat',300,870,270],['refp',b('sachcha feedback'),b('Hum chhote')-g,'r_star',780,870,270],['refp',b6+.1,b('Hum chhote')-g,'r_bulb',540,1090,230],
 ['refp',b('Hum chhote'),b7-g,'r_pG',300,870,230],['refp',b('Hum chhote')+.2,b7-g,'r_pO',540,840,270],['refp',b('Hum chhote')+.4,b7-g,'r_pP',780,870,230],['pill',b('group bana'),b7-g,'CHHOTE TRADERS KA GROUP',540,1110,54,'g'],
 ['stamp',b7,b('aur follow')-g,'JOIN',540,1070,150,'y'],['refp',b7,b('aur follow')-g,'r_cbar',540,820,150],['follow',b('aur follow'),None]],[
 ['emo',.1,c1-g,'📒',540,860,280],['pill',c('bas paanch'),c1-g,'BAS 5 LINE',540,1090,68,'y'],
 ['clist',c1,c2-g,'TRADE JOURNAL',540,680,860,[['TRADE KYUN LIYA?',1,c1+.1],['ENTRY, STOP LOSS?',1,c('Do Entry')],['PLAN FOLLOW KIYA?',1,c('Teen Plan')],['KAISA LAGA?',1,c('Chaar Us')],['KYA BADLOGE?',1,c('Paanch Agli')]]],
 ['lab',c2,c3-g,'EXAMPLE',540,740,40,'y'],['num',c('bees trade'),c3-g,'20 TRADE',540,890,140,'w'],['num',c('baarah mein'),c3-g,'12',540,1080,190,'r'],['lab',c('hata diya'),c3-g,'MEIN STOP LOSS HATAYA',540,1165,46,'r'],
 ['refp',c3,c4-g,'r_down',540,850,310],['stamp',c('aadat hai'),c4-g,'AADAT HAI!',540,1110,90,'y'],
 ['refp',c4+.1,c5-g,'r_pO',540,850,280],['stamp',c('Apni galti'),c5-g,'KHUD KO NAHI DIKHTI',540,1110,66,'r'],
 ['refp',c5,c6-g,'r_pG',300,870,240],['refp',c5+.3,c6-g,'r_bulb',760,870,280],['pill',c('turant dikh'),c6-g,'TURANT DIKH JAATI HAI',540,1110,56,'g'],
 ['refp',c6,c7-g,'r_pG',250,790,190],['refp',c6+.2,c7-g,'r_pO',540,770,220],['refp',c6+.4,c7-g,'r_pP',830,790,190],['rows',c('Tips nahi')-.05,c7-g,1000,[['⛔','TIPS','NAHI','r',c('Tips nahi')],['⭐','SACHCHA FEEDBACK','','g',c('sirf sachcha')]],140],
 ['refp',c7,c('aur follow')-g,'r_cbar',540,820,150],['stamp',c('join likho'),c('aur follow')-g,'JOIN',540,1070,150,'y'],['follow',c('aur follow'),None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.4,e
B=[[(0,'GROUP','CHHOTE TRADERS KA','APNA GROUP','g'),(g1-g,'SUPPORT','EK DOOSRE KO','SUPPORT KARO','y'),(g2-g,'NIYAM','YAHAN NAHI CHALEGA','JALAN AUR EGO','r'),(g3-g,'SOCH','EK DOOSRE KO','AAGE BADHAO','g'),(g4-g,'AKELE','AKELE SEEKHNA','MUSHKIL HAI','r'),(g5-g,'SAATH','HAZAARON TRADERS','EK SAATH','g'),(g6-g,'SACH','YAHAN MILEGI?','KOI TIP NAHI','r'),(g7-g,'SEEKHO','HUM SIRF','SEEKHENGE','y'),(g8-g,'JOIN KARO','HISSA BANNA HAI?','COMMENT: JOIN','g'),(g9-g,'LINK','HUM BHEJENGE','JOINING LINK','b'),(g10-g,'CHALO','IS BAAR','AKELE NAHI','g')],
 [(0,'CHECK 1','CHECK 1','GUARANTEED PROFIT?','r'),(b1-g,'CHECK 2','CHECK 2','TIP DENE WALA KAUN?','y'),(b2-g,'CHECK 3','CHECK 3','SIRF PROFIT DIKHAYE?','r'),(b3-g,'CHECK 4','CHECK 4','APP YA PAISA MAANGE?','b'),(b4-g,'CHECK 5','CHECK 5','JALDI KARO WALA?','y'),(b5-g,'MADAD','TURANT CALL KARO','1930','g'),(b6-g,'ACHHA GROUP','ACHHA GROUP','KAISA HOTA HAI?','g'),(b7-g,'JOIN KARO','JUDNA HAI?','COMMENT: JOIN','y')],
 [(0,'JOURNAL','HAR TRADE KE BAAD','5 LINE LIKHO','y'),(c1-g,'5 LINE','TRADE JOURNAL','YE 5 SAWAAL','g'),(c2-g,'EXAMPLE','MAAN LO','20 TRADE LIKHE','b'),(c3-g,'SACH','PROBLEM MARKET?','NAHI, AADAT','r'),(c4-g,'DIKKAT','APNI GALTI','KHUD KO NAHI DIKHTI','y'),(c5-g,'MADAD','DOOSRE TRADER KO','TURANT DIKHTI HAI','g'),(c6-g,'GROUP','CHHOTE TRADERS KA','APNA GROUP','g'),(c7-g,'JOIN KARO','JUDNA HAI?','COMMENT: JOIN','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=Sp('hookM',A+'reel88/audio/hookM.wav',list(map(cap,["Kyun na hum sab","*CHHOTE TRADERS* milkar","ek aisi *COMMUNITY* banayein","jahan *HAZAARON TRADERS*","ek doosre ko *SUPPORT* karein!"]))),
 A=Sp('hookA',A+'reel88/audio/hookA.wav',list(map(cap,["Trading mein sabse zyada","*AKELA* kab lagta hai?","Jab *LOSS* hota hai","aur *GALTI* batane wala","koi *NAHI* hota"]))),
 B=Sp('hookB',A+'reel882/audio/hookB.wav',list(map(cap,["*RUKO!*","Koi bhi *TRADING GROUP*","join karne se pehle","ye paanch cheezein >> ye *5 CHEEZEIN*","zaroor *CHECK* karo"]))),
 C=Sp('hookC',A+'reel883/audio/hookC.wav',list(map(cap,["Trade *KHATAM* hone ke baad","tum *KYA* karte ho?","App *BAND?*","Bas *YAHIN SE*","wahi *GALTI*","*REPEAT* hoti hai"]))))
HOOKT={k:v.caps for k,v in H.items()}; HOOK={v:'' for v in 'MABC'}
HOOKH={'M':('CHHOTE TRADERS KI','EK COMMUNITY?','g'),'A':('TRADING MEIN AKELA','KAB LAGTA HAI?','r'),'B':('TRADING GROUP?','PEHLE 5 CHECK','r'),'C':('TRADE KE BAAD','APP BAND?','y')}
m=H['M']; q=H['A']; r=H['B']; z=H['C']; j=m('jahan')
HOOKE={'M':[['refp',-.6,j-g,'r_pG',290,860,240],['refp',-.6,j-g,'r_pO',540,830,290],['refp',-.6,j-g,'r_pP',790,860,240],['pill',m('community'),j-g,'EK COMMUNITY?',540,1110,64,'y'],['refp',j,None,'r_pO',190,980,160],['refp',j+.12,None,'r_pG',220,770,160],['refp',j+.24,None,'r_pP',860,770,160],['refp',j+.36,None,'r_pG2',890,980,160],['refp',m('hazaaron traders'),None,'r_up',540,870,360],['pill',m('support karein'),None,'SUPPORT 🤝',540,1170,62,'g']],
 'A':[['refp',-.6,q('Jab loss')-g,'r_pO',540,900,340],['refp',q('Jab loss'),None,'r_pO',300,880,260],['refp',q('Jab loss'),None,'r_down',720,880,370],['stamp',q('koi nahi'),None,'KOI NAHI?',540,1160,86,'r']],
 'B':[['emo',-.6,r('ye paanch')-g,'✋',540,860,300],['stamp',r('join karne'),r('ye paanch')-g,'JOIN SE PEHLE',540,1120,76,'r'],['num',r('ye paanch'),None,'5',540,1010,340,'y'],['pill',r('zaroor check'),None,'ZAROOR CHECK KARO',540,1140,60,'g']],
 'C':[['emo',-.6,z('Bas yahin')-g,'📱',540,860,280],['stamp',z('App band'),z('Bas yahin')-g,'APP BAND?',540,1110,84,'r'],['emo',z('Bas yahin'),None,'🔁',540,860,280],['stamp',z('repeat'),None,'WAHI GALTI!',540,1110,88,'r']]}
HOOKE={k:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in v] for k,v in HOOKE.items()}
RY=[([g5,g10],g5,a('Aur sabse')),([b6],b6,b('Ye mauka')),([c3],c5,c4)]
if __name__=='__main__':
    for s in (S0,S1,S2,*H.values()): print([(t,x) for t,x in s.caps])
