import re,json
R=("r","Reminiscences of a Stock Operator","Edwin Lefèvre");B=("b","The Art of Money Getting","P. T. Barnum");M=("m","Extraordinary Popular Delusions and the Madness of Crowds","Charles Mackay")
Q=[("a",R,"A loss never bothers me after I take it. I forget it overnight.\nBut being wrong—not taking the loss—that is what does the damage to the pocketbook and to the soul."),
("a",B,"Money is in some respects like fire; it is a very excellent servant but a terrible master.\n… But let money work for you, and you have the most devoted servant in the world."),
("a",R,"A man must believe in himself and his judgment if he expects to make a living at this game. That is why I don’t believe in tips.\nIf I buy stocks on Smith’s tip I must sell those same stocks on Smith’s tip. I am depending on him."),
("t",R,"The desire for constant action irrespective of underlying conditions is responsible for many losses in Wall Street even among the professionals, who feel that they must take home some money every day, as though they were working for regular wages."),
("t",M,"Men, it has been well said, think in herds; it will be seen that they go mad in herds, while they only recover their senses slowly, and one by one."),
("t",R,"There is nothing new in Wall Street. There can’t be because speculation is as old as the hills.\nWhatever happens in the stock market today has happened before and will happen again.")]
n=lambda t:re.sub(r'\s+',' ',t.replace('_','').replace('--','—').replace("'","’")).lower()
T={k:n(open(f'book/{k}.txt',encoding='utf-8').read()) for k in 'rbm'}
L=[]
for p,(k,b,w),q in Q:
    # '…' marks words left out; 'to-day' is printed in today's spelling
    assert all(n(x).strip() in T[k].replace('to-day','today') for x in q.split('…')),q
    L.append([p,"“"+q+"”",b,w])
print(len(L),'quotes match the books word for word')
s=open('ql.cjs').read()
s=re.sub(r'const L=\[.*?\]\];',lambda m:'const L='+json.dumps(L,ensure_ascii=False)+';',s,flags=re.S).replace('for(const[k,q]of L)','for(const[k,q,bk,wr]of L)').replace('_quote_long_${','_quote_book_${')
s=s.replace('.join("")}</div>`','.join("")}</div><div class=b><i>${bk}</i><br>${wr}</div>`').replace('</style>','.b{margin-top:60px;padding-left:28px;border-left:6px solid #cfd9de;font-size:44px;line-height:1.4;color:#536471}.b i{color:#0f1419}</style><meta charset=utf-8>')
open('qb.cjs','w').write(s)
