# finance map node data: (emoji,label,sub,colour)
L1=[("💰","PERSONAL","AAPKA PAISA","g"),("🏢","CORPORATE","COMPANY KA PAISA","o"),("🇮🇳","PUBLIC","SARKAR KA PAISA","gold"),("📊","INVESTMENT","PORTFOLIO · RISK","t"),("🏛️","FINANCIAL SYSTEM","PAISE KA RAASTA","b"),("🧠","SPECIALIZED","QUANT · FINTECH","skin")]
L2=[("🛒","MARKETS","KHAREEDNA-BECHNA","t"),("🏦","INSTITUTIONS","BANK · FUND · INSURANCE","o"),("📄","INSTRUMENTS","SHARE · BOND · FD","g"),("💳","SERVICES","PAYMENT · LOAN","gold"),("⚖️","REGULATORS","SEBI · RBI · IRDAI","skin")]
L3=[("💵","MONEY MARKET","KUCH MAHINE","g"),("🏗️","CAPITAL MARKET","SAALON KE LIYE","o"),("💱","FOREX","DOLLAR ⇄ RUPEE","b"),("🎯","DERIVATIVES","FUTURES · OPTIONS","r"),("🥇","COMMODITY","SONA · CHAANDI · TEL","gold"),("🪙","OTHERS","PRIVATE EQUITY · DIGITAL","skin")]
L4=[("📜","DEBT","BONDS = UDHAAR","b"),("📈","EQUITY","SHARES = HISSA","g")]
def lvl(t0,par,pc,nodes,ts,hot=None,th=0,t1=None): return ["lvl",t0,t1,par,pc,[[a,b,c,t,d] for (a,b,c,d),t in zip(nodes,ts)],hot,th]
