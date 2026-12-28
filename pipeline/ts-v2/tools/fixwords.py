"""fixwords.py N key fix.json : exact start (and end) times for some phrases (stock names etc.), put into voN/words.slow.json. fix.json: [[start,end,"spoken words"],...] on the slow (first) take"""
import sys,json,os,shutil
N,k,F=sys.argv[1:4]; A='/home/user/traders_station/vo'+N+'/'; w=A+'words.slow.json'
if not os.path.exists(w): shutil.copy(A+'words.json',w)
J=json.load(open(w)); X=json.load(open(F)); a,b=X[0][0]-.3,X[-1][1]
o=[y for y in J[k] if y[1]<a or y[1]>=b]
for s,e,t in X:
    t=t.split(); o+=[[z,round(s+(e-s)*i/len(t),2)] for i,z in enumerate(t)]
J[k]=sorted(o,key=lambda y:y[1]); json.dump(J,open(w,'w'),ensure_ascii=False)
