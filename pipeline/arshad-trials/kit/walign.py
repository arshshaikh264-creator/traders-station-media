"""Match a romanised script to Whisper's word times (Hindi letters are turned into Latin first)."""
import re,difflib
M=dict(zip("अआइईउऊएऐओऔकखगघचछजझटठडढणतथदधनपफबभमयरलवशषसहड़ऑ",["a","aa","i","i","u","u","e","ai","o","au","k","kh","g","gh","ch","chh","j","jh","t","th","d","dh","n","t","th","d","dh","n","p","f","b","bh","m","y","r","l","v","sh","sh","s","h","d","o"][:47]))
SG={"ा":"a","ि":"i","ी":"i","ु":"u","ू":"u","े":"e","ै":"ai","ो":"o","ौ":"au","ं":"n","ँ":"n","ॉ":"o","्":"","़":"","ः":"h","ृ":"ri"}
def ro(w):
    o=''
    for i,c in enumerate(w):
        if c in SG: o+=SG[c]
        elif c in M:
            o+=M[c]
            if c>='क' and i+1<len(w) and w[i+1] not in SG: o+='a'
        else: o+=c.lower()
    return re.sub(r'(.)\1+',r'\1',re.sub(r'[^a-z0-9]','',o))
def sim(a,b): return difflib.SequenceMatcher(None,a,b).ratio()
def match(words,W):
    """words: script words; W: [(whisper word, start)] -> start time or None for each script word"""
    A=[ro(w) for w in words];B=[ro(w) for w,_ in W];n,m=len(A),len(B);INF=1e9
    D=[[0]*(m+1) for _ in range(n+1)];K=[[0]*(m+1) for _ in range(n+1)]
    for i in range(1,n+1): D[i][0]=i*.62;K[i][0]=1
    for j in range(1,m+1): D[0][j]=j*.62;K[0][j]=2
    for i in range(1,n+1):
        for j in range(1,m+1):
            c=[(D[i-1][j-1]+1.15*(1-sim(A[i-1],B[j-1])),0),(D[i-1][j]+.62,1),(D[i][j-1]+.62,2)];D[i][j],K[i][j]=min(c)
    i,j=n,m;T=[None]*n
    while i or j:
        k=K[i][j]
        if k==0: i-=1;j-=1;T[i]=W[j][1]
        elif k==1: i-=1
        else: j-=1
    return T
