# merge spoken number words into one digit token in r59/web/tl_V.json (captions + aligned word times), before alist tl
import json, re
SP='/tmp/claude-0/s/192500004830/scratchpad'
M=[('Do December','2 December'),('das hazaar crore','₹10,000 crore'),('Financial year chhabbees','FY26'),('ek lakh tees hazaar crore','₹1,30,000 crore'),
   ('aath sau chauraanve crore','₹894 crore'),('sattar pratishat','70%'),('saadhe nau hazaar crore','₹9,500 crore'),('assi hazaar crore','₹80,000 crore'),
   ('gyaarah pratishat','11%'),('battees hazaar crore','₹32,000 crore'),('ek lakh crore','₹1,00,000 crore')]
for V in 'ABCDEF':
    p=f'{SP}/r59/web/tl_{V}.json'; t=json.load(open(p)); W=t['words']; j=0; NW=[]
    for c in t['captions']:
        toks=c['t'].replace('*','').split(); n=len(toks); ws=W[j:j+n]; j+=n
        tx=c['t']
        for a,b in M:
            k=len(a.split()); kb=len(b.split())
            while True:
                plain=tx.replace('*','').split()
                idx=next((i for i in range(len(plain)-k+1) if ' '.join(plain[i:i+k]).rstrip(',.:') .lower()==a.lower() or (' '.join(plain[i:i+k-1]+[plain[i+k-1].rstrip(',.:')])).lower()==a.lower()),None)
                if idx is None: break
                tail=plain[idx+k-1][len(plain[idx+k-1].rstrip(',.:')):]
                bt=b.split(); bt[-1]+=tail
                # merge timings: kb tokens over the k spoken words
                seg=ws[idx:idx+k]
                if kb==1: nws=[[seg[0][0],seg[-1][1]]]
                else: nws=[[seg[0][0],seg[-2][1]],[seg[-1][0],seg[-1][1]]]
                ws=ws[:idx]+nws+ws[idx+k:]
                # rebuild text: emphasised tokens kept by word index
                em=[]; 
                for seg_ in re.split(r'(\*[^*]+\*)',tx):
                    if not seg_: continue
                    e=seg_.startswith('*'); em+= [e]*len(seg_.replace('*','').split())
                newp=plain[:idx]+bt+plain[idx+k:]; newe=em[:idx]+[True]*kb+em[idx+k:]
                out=[];i=0
                while i<len(newp):
                    if newe[i]:
                        g=[]; 
                        while i<len(newp) and newe[i]: g.append(newp[i]); i+=1
                        out.append('*'+' '.join(g)+'*')
                    else: out.append(newp[i]); i+=1
                tx=' '.join(out)
        c['t']=tx; NW+=ws
    assert j==len(W); t['words']=NW
    assert len(NW)==sum(len(c['t'].replace('*','').split()) for c in t['captions'])
    json.dump(t,open(p,'w'),ensure_ascii=False)
print([c['t'] for c in t['captions']])
