"""vad.py voN key t0 t1 : talk segments and heard words, to set exact word times (then tools/fixwords.py)"""
import sys,json; sys.path[:0]=['/home/user/traders_station/tools']
import pace
N,k,a,b=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]); d='/home/user/traders_station/'+N
x,sr=pace.load(f'{d}/{k}.wav'); v=pace.talk(x,sr); i=0;s=[]
while i<len(v):
    if v[i]:
        j=i
        while j<len(v) and v[j]: j+=1
        s.append((i/100,j/100)); i=j
    else: i+=1
import os
w=f'{d}/words.slow.json'; w=w if os.path.exists(w) else f'{d}/words.json'
print([t for t in s if a<t[0]<b]); print([(w[0],w[1]) for w in json.load(open(w))[k] if a<w[1]<b])
