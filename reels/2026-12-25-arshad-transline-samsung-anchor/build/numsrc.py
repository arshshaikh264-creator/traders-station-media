# merge spoken number words into one digit token in r59/web/tl_V.json (captions + aligned word times), before alist tl
import json, re, sys
SP='/tmp/claude-0/s/192500004830/scratchpad'
RN=sys.argv[1]
MM={'r64':[('Baees December','22 December'),('do lakh','₹2 lakh'),('ek lakh','₹1 lakh'),('teen crore','₹3 crore'),('ek share','1 share'),('teen saal','3 saal'),('do dikkatein','2 dikkatein')],
'r65':[('November unnees sau pachaanve','November 1995'),('October do hazaar chaubees','October 2024'),('pachees lakh','₹25 lakh'),('atharah lakh','₹18 lakh'),('ek lakh chaalees hazaar','₹1.4 lakh'),('ek lakh','₹1 lakh'),('July do hazaar ek','July 2001'),('ek sau tees pratishat','130%'),('ek sau sadsath pratishat','167%'),('chaar din','4 din')],
'r66':[('Ikkees December','21 December'),('chaar lead','4 lead'),('das pratishat','10%'),('baarah sau pachaas crore','₹1,250 crore'),('do hazaar nau sau crore','₹2,900 crore'),('do sau chhabbees crore','₹226 crore')],
'r67':[('P J do point ek','PJ.2.1'),('unnees November','19 November'),('gyaarah December','11 December'),('Do hazaar bees','2020'),('adtees pratishat','38%')],
'r68':[('M D R','MDR'),('Baees December','22 December'),('Do hazaar rupaye','₹2,000'),('zero point chaar pratishat','0.4%'),('das hazaar','₹10,000'),('chaalees rupaye','₹40'),('one million','1 million')],
'r69':[('Pachees December','25 December'),('saadhe teen baje','3:30 baje'),('saat houseboat','7 houseboat'),('Do hazaar baees','2022'),('dhai crore','₹2.5 crore'),('number das','number 10')],
 'r70':[('P J do point ek','PJ.2.1'),('chaubees badlav','24 badlav'),('tees se','30 se'),('tees deshon','30 deshon')],
 'r71':[('PLI two point zero','PLI 2.0'),('sattar percent','70%'),('Do hazaar bees','2020'),('do hazaar paintees chhattees','2035-36'),('sattaees sau crore','₹2,700 crore'),('do hazaar tees','2030'),('paintees billion dollar','$35 billion'),('chaar billion','$4 billion'),('aath billion dollar','$8 billion'),('ikattees percent','31%'),('teen percent','3%'),('chaar cheezein','4 cheezein')],
 'r72':[('N R B Bearings','NRB Bearings'),('K D D L','KDDL'),('V S T Tillers','VST Tillers'),('H L E Glascoat','HLE Glascoat'),('pachhattar percent','75%'),('saath percent','60%'),('nabbe percent','90%'),('sattar percent','70%'),('assi percent','80%'),('pachaas percent','50%'),('iktaalees percent','41%'),('painsath percent','65%'),('rahi das','rahi 10'),('das companies','10 companies'),('das naam','10 naam'),('das chhoti','10 chhoti')],
 'r73':[('baarah bade','12 bade'),('ek sau untees crore','₹129 crore'),('teis crore','₹23 crore'),('Do sau painsath rupaye','₹265'),('I T I','ITI'),('atthaais se','28 se'),('tees December','30 December'),('sattar crore','₹70 crore'),('do crore','₹2 crore'),('teen saal','3 saal'),('R H P','RHP')]}
MM['r167']=MM['r67']; MM['r168']=MM['r68']; MM['r169']=MM['r69']; MM['r170']=MM['r70']; MM['r171']=MM['r71']; MM['r172']=MM['r72']; MM['r173']=MM['r73']; M=MM[RN]; import os
for V in 'ABCDEF':
    p=f'{SP}/{RN}/web/tl_{V}.json'
    if not os.path.exists(p): continue
    t=json.load(open(p)); W=t['words']; j=0; NW=[]
    for c in t['captions']:
        toks=c['t'].replace('*','').split(); n=len(toks); ws=W[j:j+n]; j+=n
        tx=c['t']
        for a,b in M:
            k=len(a.split()); kb=len(b.split())
            while True:
                plain=tx.replace('*','').split()
                idx=next((i for i in range(len(plain)-k+1) if ' '.join(plain[i:i+k]).rstrip(',.:?') .lower()==a.lower() or (' '.join(plain[i:i+k-1]+[plain[i+k-1].rstrip(',.:?')])).lower()==a.lower()),None)
                if idx is None: break
                tail=plain[idx+k-1][len(plain[idx+k-1].rstrip(',.:?')):]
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
