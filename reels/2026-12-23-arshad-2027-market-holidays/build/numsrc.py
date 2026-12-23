# merge spoken number words into one digit token in r59/web/tl_V.json (captions + aligned word times), before alist tl
import json, re, sys
SP='/tmp/claude-0/s/192500004830/scratchpad'
RN=sys.argv[1]
MM={'r61':[('Chaubees December','24 December'),('chaar IPO','4 IPO'),('ikatees crore','₹31 crore'),('athaasi crore','₹88 crore'),('do sau chhiyaalees guna','246 guna'),('do lakh adsath hazaar rupaye','₹2.68 lakh'),('baarah pratishat','12%'),('chaar cheezein','4 cheezein'),('teen guna','3 guna'),('chaar number','4 number')],
'r62':[('Do hazaar sattaees','2027'),('das weekday','10 weekday'),('das ko','10 ko'),('baees ko','22 ko'),('chhabbees ko','26 ko'),('Teis se pachees March','23–25 March'),('nau din','9 din'),('chaudah','14'),('pandrah','15'),('unnees','19'),('solah April','16 April'),('chhe din','6 din'),('solah June','16 June'),('ek sau chauntees din','134 din'),('unatees October','29 October'),('teen chhuttiyan','3 chhuttiyan'),('Teen din','3 din')],
'r63':[('Ikkees December','21 December'),('teen lakh chaalees hazaar','₹3.4 lakh'),('March do hazaar das','March 2010'),('bees pratishat','20%'),('satrah pratishat','~17%'),('chhe pratishat','6%')]}
M=MM[RN]
for V in 'ABCDEF':
    p=f'{SP}/{RN}/web/tl_{V}.json'; t=json.load(open(p)); W=t['words']; j=0; NW=[]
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
