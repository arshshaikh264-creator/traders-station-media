# setsec.py <reelDir>: broll.json seconds = real scene length + .25
import json,sys
p=sys.argv[1].rstrip('/')+'/'; c=json.load(open(p+'audio/cues_C.json'))['cuts']; D=json.load(open(p+'web/tl_C.json'))['duration']; B=json.load(open(p+'broll.json')); e=c[1:]+[D]; assert len(B)==len(c),(len(B),len(c))
for r,a,b in zip(B,c,e): r[3]=round(b-a+.25+(0 if a else .1),2)
json.dump(B,open(p+'broll.json','w')); print(p,round(sum(r[3] for r in B),1),'s')
