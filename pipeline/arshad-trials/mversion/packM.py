# usage: python3 r64tools/packM.py 66 64 ... : copy finished M (page) version, cover and caption into the repo folder
import sys,shutil,subprocess,os
S='/tmp/claude-0/s/192500004830/scratchpad/'; sys.path.insert(0,S+'r64tools')
G=S+'tsm/tsm/'
import mkM
F={66:('2026-12-25-arshad-zerodha-pehla-ipo','zerodha-pehla-ipo',"Acko IPO aur Zerodha ka merchant banker wala kaam: simple mein samjho."),
64:('2026-12-25-arshad-sme-ipo-new-rules','sme-ipo-new-rules',"SME IPO new rules 2026: minimum application, lot size aur market maker."),
58:('2026-12-23-arshad-gold-3-events','gold-3-events',"Gold price aur January 2027: US CPI, Fed meeting aur crude oil."),
62:('2026-12-23-arshad-2027-market-holidays','market-holidays',"Stock market holidays 2027: NSE aur BSE ki poori list."),
50:('2026-12-21-arshad-rba-gold-sale','rba-gold-sale',"RBA gold sale: central bank ne gold kyun becha, simple mein."),
55:('2026-12-22-arshad-commodity-evening','commodity-evening',"MCX commodity market timing: gold, silver aur crude oil trading kab tak?"),
63:('2026-12-23-arshad-bank-cash-crunch','bank-cash-crunch',"Banking liquidity, RBI repo rate, FD aur loan EMI: aap par asar."),
59:('2026-12-23-arshad-msedcl-ipo','msedcl-ipo',"MSEDCL IPO (Mahavitaran): kamai, profit, karz aur risk."),
65:('2026-12-25-arshad-nifty-wednesday','nifty-wednesday',"Nifty 50 data: hafte ke kis din kitna return?"),
54:('2026-12-22-arshad-echallan-scam','echallan-scam',"Fake e-challan SMS scam: pehchaan aur bachne ka tareeka."),
46:('2026-12-21-arshad-whatsapp-cta','whatsapp-cta',"Trading seekhna hai? Beginners ke liye trading guidance.")}
if __name__=='__main__':
  for n in map(int,sys.argv[1:]):
    d,slug,seo=F[n]; o=f'{G}reels/{d}/'
    subprocess.run(['git','-C',G,'sparse-checkout','add',f'/reels/{d}/'],check=True)
    src=f'{S}r{100+n}/ts/out/final/arshad_{slug}_A.mp4'; dst=f'{o}arshad_{slug}_M.mp4'
    shutil.copy(src,dst)
    os.makedirs(o+'covers',exist_ok=True); subprocess.run(['ffmpeg','-y','-v','error','-i',dst,'-frames:v','1','-q:v','2',f'{o}covers/cover_M.jpg'],check=True)
    body=open(o+'captions/A.txt').read().split('\n',1)[1].strip('\n')
    open(o+'captions/M.txt','w').write(f'{mkM.M[n][1]} ❓\n\n{seo}\n\n{body}\n')
    print(n,os.path.getsize(dst),f'reels/{d}/arshad_{slug}_M.mp4')
