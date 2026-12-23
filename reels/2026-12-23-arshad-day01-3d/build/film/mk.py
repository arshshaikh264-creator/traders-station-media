# script.json + timing.json from the approved Day 1 voice (no new voice is made)
import json,re
t=json.load(open('/tmp/claude-0/s/192500004830/scratchpad/d3/web/tl.json')); C=t['captions']; cl=lambda s:s.replace('*','')
L=[(1,'T1_day1',0,2,'realistic street: racer rides under the DAY 1 gantry','DAY 1 (on the gantry)'),
(2,'T2_what',3,4,'close-up of the racer and bike','TRADING?'),(3,'T2_what',5,8,'street screen: BUY tile, SELL tile, then PROFIT','TRADING KYA HAI? · BUY · SELL · = PROFIT'),
(4,'T3_market',9,11,'big market screen on the street, camera pushes into the chart','SHARE MARKET (on the screen)'),
(5,'T4_types',12,12,'street screen, rider in front','MARKET KE 4 TYPE'),(6,'T4_types',13,14,'card 1','EQUITY'),(7,'T4_types',15,16,'card 2','F&O'),(8,'T4_types',17,18,'card 3','COMMODITY'),(9,'T4_types',19,20,'card 4','CRYPTO'),(10,'T4_types',21,22,'back to card 1, the rest dim','ring on EQUITY'),
(11,'T5_candle',23,25,'street screen: one candle grows','--'),(12,'T5_candle',26,30,'one giant candle, labels land on each word','OPEN · HIGH · LOW · CLOSE'),(13,'T5_candle',31,32,'green candle, then red candle','UP · DOWN'),
(14,'T6_truth',33,37,'racer leaning into the corner','--'),(15,'T6_truth',38,40,'same picture, closer','--'),
(16,'T7_order',41,46,'street screen: four steps land one by one','1 SEEKHO · 2 DEMAT · 3 PRACTICE · 4 REAL PAISA'),(17,'T8_close',47,49,'whole journey, camera pulls back','--'),
(18,'T8_close',50,51,'rider heading to the DAY 2 gantry','DAY 2 (on the gantry)'),(19,'T8_close',52,53,'racer again, follow line','FOLLOW @arshad_76__')]
seg=[];takes=[]
for i,tk,a,b,hero,ty in L:
    vo=' '.join(cl(C[k]['t']) for k in range(a,b+1)); sp=vo.replace('Day 1','Day one').replace('Day 2','Day two')
    seg.append(dict(id=i,scene=tk,caption=vo,vo=sp,start=C[a]['s'],end=C[b]['se'],duration=round(C[b]['se']-C[a]['s'],3),caps=[[C[k]['s'],C[k]['e'],C[k]['t']] for k in range(a,b+1)]))
    if not takes or takes[-1]['take']!=tk: takes.append(dict(take=tk,lines=[]))
    takes[-1]['lines'].append(dict(id=i,text=vo,spoken=sp,hero=hero,typed=ty))
json.dump(dict(title='Day 1 - Trading Zero Se',takes=takes,fact_notes=['Same script and voice as the Day 1 reel already published; no numbers or return claims added. The chart on screen is an illustration, not real prices.']),open('film/script.json','w'),indent=1)
json.dump(dict(total_duration=t['duration'],lead_in=.1,tail_out=.5,tempo=1,segments=seg),open('film/audio/timing.json','w'),indent=1)
json.dump(dict(grade='natural',photos=[dict(id=k,file=k+'.png',kind='photo',what=w) for k,w in ((k,'own 3D render') for k in ('day1','closeup','buysell','market','types','candle','lean','order','day2'))],recreations=['Candle chart: illustration, not real prices']),open('film/photos.json','w'),indent=1)
