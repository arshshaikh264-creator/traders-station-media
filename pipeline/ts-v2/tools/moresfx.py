"""Extra house sounds (made here) and the sound list for drawn scenes: SCFX[scene]=[(seconds after the scene starts, sound, level)]"""
import numpy as np
SR=48000; r=np.random.default_rng(11); tt=lambda d:np.arange(int(d*SR))/SR
def bp(s,lo,hi):
    X=np.fft.rfft(s);f=np.fft.rfftfreq(len(s),1/SR);X*=(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4));return np.fft.irfft(X,len(s))
def put(L,d):
    o=np.zeros(int(d*SR))
    for a,s in L:
        i=int(a*SR);n=min(len(s),len(o)-i);o[i:i+n]+=s[:n]
    return o
N=lambda a:a/np.abs(a).max()*.9
MS={}
t=tt(.045); trr=np.sin(2*np.pi*1180*t)*np.sin(np.pi*t/.045)+.6*np.sin(2*np.pi*1480*t)*np.sin(np.pi*t/.045)
MS['ring']=N(put([(i*.05,trr) for i in range(12)]+[(.95+i*.05,trr) for i in range(12)],1.6))
t=tt(1.3); MS['siren']=N(np.sin(2*np.pi*np.cumsum(700+260*np.sin(2*np.pi*1.6*t))/SR)*np.minimum(1,t/.05)*np.minimum(1,(1.3-t)/.3))
b=lambda f:np.sin(2*np.pi*np.cumsum(f*(1+.9*np.exp(-tt(.28)*40)))/SR)*np.exp(-tt(.28)*16)
MS['heart']=N(put([(0,b(62)),(.2,.75*b(56)),(.85,b(62)),(1.05,.75*b(56))],1.5))
t=tt(.16); fl=lambda k:bp(r.standard_normal(len(t)),1400,6500)*np.sin(np.pi*t/.16)**2*k
MS['notes']=N(put([(i*.13,fl(.6+.4*r.random())) for i in range(10)],1.6))
t=tt(.5); MS['clunk']=N(np.sin(2*np.pi*np.cumsum(90+120*np.exp(-t*30))/SR)*np.exp(-t*13)+.7*bp(r.standard_normal(len(t)),900,4200)*np.exp(-t*46))
t=tt(.05); tk=bp(r.standard_normal(len(t)),2600,7000)*np.exp(-t*140); MS['tick']=N(put([(i*.25,tk*(1 if i%2 else .7)) for i in range(5)],1.3))
t=tt(.9); MS['sneak']=N(sum(np.where((t>=a)&(t<a+.16),np.sin(2*np.pi*f*t)*np.sin(np.pi*np.clip((t-a)/.16,0,1)),0) for a,f in ((0,196),(.22,233),(.44,185),(.66,220))))
t=tt(.7); MS['sad']=N(sum(np.where((t>=a)&(t<a+d),np.tanh(2*np.sin(2*np.pi*f*t))*np.sin(np.pi*np.clip((t-a)/d,0,1))**.5,0) for a,f,d in ((0,311,.2),(.22,277,.2),(.44,233,.26))))
t=tt(.18); MS['pop']=N(np.sin(2*np.pi*np.cumsum(380+900*t/.18)/SR)*np.exp(-t*18))
MS['buzz']=N(put([(a,bp(np.sign(np.sin(2*np.pi*150*tt(.3))),90,900)*np.minimum(1,tt(.3)/.02)) for a in (0,.42)],.9))
SCFX={'axSuno':[(0,'ring',.5),(1.6,'pop',.7),(1.95,'keyboard_typing',.3),(3.35,'right',.6)],'axNakal':[(0,'deep_whoosh',.6),(.4,'sneak',.6),(1.3,'wrong',.55)],'axPaisa':[(.2,'notes',.7),(.3,'cash_register',.45),(1.8,'vine_boom',.7)],
'axDaro':[(0,'quick_whoosh',.5),(1.22,'clunk',.8),(1.35,'right',.6)],'axAakhir':[(0,'magic_reveal',.5),(.5,'riser',.4)],
'ahName':[(0,'deep_whoosh',.6),(.2,'magic_reveal',.45)],'axRaat':[(0,'tick',.7),(.1,'deep_whoosh',.4),(1.15,'buzz',.6),(1.9,'heart',.8)],'axNeend':[(0,'sneak',.65),(.9,'sneak',.5)],
'ahHist':[(0,'quick_whoosh',.5),(.15,'pop',.5),(.45,'pop',.5),(.75,'pop',.5),(1.05,'wrong',.5)],'axKab':[(0,'tick',.6),(.75,'pop',.7)],'axAjeeb':[(0,'siren',.42),(0,'vine_boom',.5)],
'ax1947':[(0,'ring',.5),(.7,'click',.7),(.98,'click',.7),(1.26,'click',.7),(1.54,'right',.5)],'axLock':[(0,'quick_whoosh',.5),(.5,'riser',.35),(1.48,'clunk',1),(1.62,'right',.6)],
'ah3band':[(.1,'clunk',.6),(.4,'clunk',.6),(.7,'clunk',.7)],'axKhali':[(.1,'sneak',.6),(1.33,'wrong',.7),(2.4,'sad',.6)],'ahOpen':[(0,'pop',.5),(.25,'pop',.5),(.7,'clunk',.6),(.85,'right',.45)],
'ahStore':[(.1,'right',.4),(.5,'right',.4),(.9,'wrong',.6)],'axSawal':[(0,'pop',.6),(.9,'pop',.6),(1.2,'pop',.6)],'axCom':[]}
# cartoon B of 115
SCFX.update({'tb0':[(0,'magic_reveal',.5),(1.6,'cash_register',.6),(1.72,'right',.5)],'tb1':[(0,'heart',.7),(.2,'sneak',.6),(1.2,'quick_whoosh',.6),(2.1,'vine_boom',.7)],'tb2':[(0,'pop',.6),(.1,'pop',.6),(1.6,'clunk',.7)],
'tb3':[(0,'swish_zoom',.5),(.3,'pop',.4)],'tb4':[(.1,'quick_whoosh',.5),(.7,'click',.8),(.75,'right',.5),(1,'notes',.6),(1.1,'cash_register',.5)],'tb5':[(.3,'wrong',.45),(1.0,'wrong',.45),(1.8,'wrong',.5)],
'tb6':[(0,'vine_boom',.7),(.3,'sneak',.65),(.7,'pop',.7)],'tb7':[(0,'notes',.5),(.4,'sneak',.6),(1.6,'sneak',.45)],'tb8':[(0,'deep_whoosh',.5),(.7,'riser',.35),(1.5,'clunk',.8)],
'tb9':[(.2,'pop',.8),(.55,'pop',.8),(.9,'pop',.8),(1.3,'right',.4)],'tb10':[(0,'swish_zoom',.5),(1.2,'clunk',1),(1.4,'right',.6)],'tb11':[(0,'swish_zoom',.5),(1.1,'keyboard_typing',.45),(2.6,'right',.5)],
'tb12':[(0,'swish_zoom',.5),(.3,'pop',.6),(.75,'pop',.6),(1.2,'wrong',.5)],'tb13':[(0,'heart',.7),(.5,'notes',.6),(1.6,'vine_boom',.6)],'tb14':[(0,'ring',.5),(1.7,'ring',.4)],'tb15':[(0,'quick_whoosh',.6),(1.4,'quick_whoosh',.5),(1.9,'pop',.4)]})

# reel 116
SCFX.update({'paUsi':[(0,'pop',.5),(.14,'pop',.5),(.3,'clunk',.8)],'paLoan':[(0,'quick_whoosh',.5),(.55,'pop',.6),(.95,'right',.5)],'paPl':[(0,'swish_zoom',.5),(.95,'pop',.6),(1.5,'wrong',.45)],'paNo':[(0,'quick_whoosh',.5),(.5,'vine_boom',.65)],
'paGin':[(0,'tick',.8)],'paT0':[(0,'pop',.6),(1.0,'right',.5)],'paT1':[(0,'pop',.6),(.7,'keyboard_typing',.4)],'paT2':[(0,'clunk',1),(.05,'vine_boom',.5)],'paTeen':[(.05,'pop',.7),(.8,'pop',.7),(1.75,'pop',.7),(2.2,'right',.5)],'paMaa':[(0,'ring',.55)],
'paPhoto':[(.1,'click',.6),(.5,'click',.6),(1.2,'click',.6),(1.5,'sneak',.5)],'paMana':[(.25,'clunk',.9),(.3,'wrong',.5)],'paBhar':[(0,'notes',.7),(.8,'cash_register',.6)],'paGhan':[(0,'tick',.7),(1.68,'clunk',.8),(1.8,'right',.6)],'paGalat':[(0,'buzz',.6),(.9,'wrong',.5)],
'pa250':[(0,'cash_register',.6),(.64,'click',.5),(1.28,'click',.5),(1.9,'cash_register',.5)],'paCap':[(0,'swish_zoom',.5),(.9,'pop',.5)],'paSaw':[(0,'pop',.6),(1.2,'pop',.6)],'paCom':[],
'paLock':[(0,'clunk',1),(.1,'buzz',.5),(1.2,'heart',.6)],'paRuko':[(0,'vine_boom',.7),(.9,'pop',.6)],'paDega':[(0,'notes',.7),(.5,'cash_register',.65),(1.3,'right',.4)],
'pbChhupa':[(0,'sneak',.6),(.75,'clunk',.9),(1.5,'heart',.5)],'pbKhud':[(0,'quick_whoosh',.5),(.35,'pop',.6),(.6,'vine_boom',.5)],'pbSign':[(.2,'keyboard_typing',.35),(1.3,'right',.4)],'pbRaju':[(0,'magic_reveal',.4),(.3,'pop',.6),(1.2,'cash_register',.5)],'pbDuk':[(0,'swish_zoom',.5),(.5,'pop',.6)],
'pbShart':[(0,'quick_whoosh',.5),(.9,'riser',.35),(1.2,'vine_boom',.65)],'pbNauk':[(0,'sad',.6),(.6,'wrong',.4),(1.6,'wrong',.45)],'pbJan':[(0,'swish_zoom',.5),(.5,'clunk',.7),(1.2,'right',.5)],'pbNot':[(0,'ring',.45),(.2,'pop',.5)],'pbDo':[(0,'pop',.6),(1.4,'clunk',.8)],
'pbMaa':[(0,'ring',.5),(.6,'right',.4),(1.3,'pop',.6)],'pbTeen':[(.1,'pop',.8),(.4,'pop',.8),(.7,'pop',.8)],'pbKaag':[(0,'quick_whoosh',.5),(1.5,'click',.9)],'pbRec':[(.3,'keyboard_typing',.4),(1.2,'click',.6)],'pbGhan':[(0,'tick',.8),(1.2,'wrong',.5)],
'pbLikh':[(.2,'keyboard_typing',.5),(1.6,'click',.7)],'pbNaS':[(0,'tick',.6),(.9,'sad',.5)],'pbOmb':[(0,'magic_reveal',.6),(1.3,'right',.6)],'pbMaaf':[(0,'quick_whoosh',.5),(1.1,'clunk',.9)],'pbBhej':[(0,'quick_whoosh',.6),(1.4,'quick_whoosh',.5)]})
# reel 117
SCFX.update({'paDarrH':[(0,'vine_boom',.6),(.9,'heart',.7)],'paAadha':[(0,'quick_whoosh',.5),(.5,'pop',.7)],'paPooraG':[(0,'magic_reveal',.5),(.3,'pop',.6)],'paKood':[(0,'tick',.6),(.6,'swish_zoom',.7),(.7,'pop',.6)],'paKhaa':[(0,'quick_whoosh',.5),(.5,'clunk',.8)],
'paAath':[(.2,'deep_whoosh',.5),(.6,'pop',.7)],'paJDarr':[(0,'heart',.8)],'pa8L':[(0,'click',.5),(.4,'click',.5),(1.2,'wrong',.5)],'pa4M':[(.6,'right',.5)],'pa45':[(.1,'deep_whoosh',.6),(.8,'vine_boom',.65)],'paPich':[(0,'pop',.6),(.6,'pop',.6)],'paHoS':[(0,'right',.5),(.9,'wrong',.45)],
'paGine':[(i*.2,'pop',.55) for i in range(5)],'pa5K':[(.05+i*.14,'click',.6) for i in range(5)]+[(.8,'right',.6)],'pa7Din':[(0,'quick_whoosh',.5),(.3,'right',.5)],'pa1Saal':[(0,'tick',.7),(.6,'vine_boom',.55)],'paAlag':[(0,'pop',.6),(1,'pop',.6),(1.5,'clunk',.6)],'paLagta':[(.3,'pop',.6),(1.3,'pop',.6)],'paComG':[],
'pbKhali':[(0,'swish_zoom',.6),(.4,'magic_reveal',.4)],'pbSecon':[(0,'quick_whoosh',.5),(.5,'clunk',.8)],'pbNazar':[(0,'pop',.6),(.12,'pop',.5),(.24,'pop',.5),(.8,'sneak',.5)],'pbSabzi':[(0,'quick_whoosh',.5),(.4,'pop',.5)],'pbT40':[(0,'pop',.6),(1.2,'cash_register',.45)],'pbT60':[(.2,'ring',.4),(1.7,'cash_register',.65)],
'pbBik':[(0,'swish_zoom',.5),(.5,'wrong',.45)],'pbGapK':[(0,'magic_reveal',.5),(.4,'clunk',.8)],'pbNif5':[(0,'quick_whoosh',.5),(.8,'pop',.6)],'pbHar':[(.1,'pop',.7)],'pbGin':[(.1,'keyboard_typing',.45),(1.7,'right',.45)],'pb35':[(.2,'click',.5),(1,'right',.65)],'pb18':[(.6,'wrong',.45)],'pb4G':[(0,'tick',.7),(.6,'vine_boom',.55)],
'pb3Gal':[(.1,'pop',.8),(.4,'pop',.8),(.7,'pop',.8)],'pbKal':[(0,'quick_whoosh',.5),(1.2,'wrong',.5)],'pbUdh':[(0,'notes',.6),(.7,'wrong',.5)],'pbStop':[(.1,'deep_whoosh',.5),(1,'sad',.5)],'pbDost':[(0,'quick_whoosh',.6),(1.4,'quick_whoosh',.5)]})
