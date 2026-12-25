const {chromium}=require('playwright');const fs=require('fs');
const R='/home/user/traders-station-media/reels/',W='file:///home/user/traders_station/reel75/web/';
const G='#39FF14',Y='#FFD60A',R2='#FF3B1F',B='#6EC1FF',C='#F5EFD9';
// folder, eyebrow, [lines,[color]], hero ({e:emoji}|{n:text,c}|{img:[y0,y1]}), chip, chipColor
const D=[
['2026-12-22-31-december-15-kaam-m','DEADLINE AA GAYI',[['31 DEC SE',C],['PEHLE',C],['15 KAAM',Y]],{e:'⏳'},'BAAD MEIN MEHENGA YA BAND',R2],
['2026-12-22-december-fall-santa-rally-m','NIFTY PATTERN',[['DECEMBER',C],['FALL =',C],['MAUKA?',G]],{e:'🎅📈'},'SANTA RALLY SAMJHO',R2],
['2026-12-24-demat-freeze-proposal-m','SEBI PROPOSAL',[['PURANA',C],['DEMAT',C],['FREEZE?',B]],{img:[705,1125]},'2 · 5 · 7 SAAL KA RULE',B],
['2026-12-23-gold-crash-byaaj-dar-m','GOLD CRASH',[['SONA',C],['20%+',R2],['GIRA, KYUN?',Y]],{e:'🪙📉'},'ASLI WAJAH: BYAAJ DAR',Y],
['2026-12-24-sagar-vs-supreet-ipo-m','SAME ₹15,000',[['2 IPO',Y],['HISAAB',C],['ALAG',G]],{img:[690,1046]},'GROWTH YA VALUATION?',G],
['2026-12-24-defence-4-charts-budget-m','BUDGET SE PEHLE',[['DEFENCE',G],['KE 4',C],['CHARTS',C]],{e:'🛡️📊'},'BREAKOUT YA TRAP?',Y],
['2026-12-23-sebi-sme-1-share-m','SEBI KA NAYA RULE',[['SME STOCK',C],['AB SIRF',C],['1 SHARE',G]],{n:'1,200 → 1',c:Y},'LOT SIZE KHATAM?',G],
['2026-12-23-nse-vs-jio-ipo-m','"FLOP" IPO?',[['NSE',Y],['vs',C],['JIO IPO',B]],{e:'🏦⚔️📶'},'KISNE DOUBLE DIYA?',G],
['2026-12-24-restaurant-gst-bill-check-m','RESTAURANT BILL',[['GST',Y],['SAHI YA',C],['GALAT?',R2]],{img:[700,1228]},'3 STEP MEIN CHECK KARO',G],
['2026-12-22-budget-2027-5-demands-m','1 FEBRUARY',[['BUDGET',C],['2027',Y],['5 DEMANDS',G]],{e:'💼'},'₹1 LAKH DEDUCTION?',Y],
['2026-12-24-ema-ek-line-5-kaam-m','EMA INDICATOR',[['EK LINE',Y],['5 KAAM',G]],{img:[705,1195]},'BREAKOUT TRAP SE BACHO',R2],
['2026-12-23-etf-vs-index-fund-m','SAME NIFTY 50',[['ETF',G],['vs INDEX',C],['FUND',B]],{e:'📊'},'AAPKE LIYE KAUNSA?',Y],
['2026-12-24-poora-finance-ek-map-m','4 LEVEL · 1 MAP',[['POORA',C],['FINANCE',Y],['1 MAP',G]],{img:[690,1262]},'SAVE KAR LO',G],
['2026-12-23-index-fund-kya-hai-m','EXPERT-FREE FUND',[['INDEX',G],['FUND',G],['KYA HAI?',C]],{e:'📠💰'},'FEES KAM, KAAM SEEDHA',Y],
['2026-12-22-parents-phone-5-sarkari-apps-m','MUMMY-PAPA KE LIYE',[['5 SARKARI',C],['WEBSITES',G]],{e:'👵🛡️👴'},'FRAUD SE BACHAO',R2],
['2026-12-21-ghar-lene-se-pehle-5-words-m','GHAR LENE SE PEHLE',[['1000 SQ FT',C],['MILEGA',C],['SIRF 700?',R2]],{e:'🏠'},'YE 5 WORDS JAANO',Y],
['2026-12-21-superstar-investors-portfolio-m','FREE WEBSITE',[['BIG',C],['INVESTORS',Y],['KA RAAZ',C]],{e:'🐋💼'},'UNKA PORTFOLIO DEKHO',G],
['2026-12-21-chhote-traders-group-comment-in-m','CHHOTE TRADERS',[['AKELE',C],['MAT',R2],['SEEKHO',G]],{e:'🤝📈'},'COMMENT “IN”',G],
['2026-12-21-whatsapp-cta-traders-station-m','TRADERS STATION',[['SEEDHA',C],['BAAT KARO',G]],{e:'💬'},'COMMENT “WHATSAPP”',G]];
module.exports=D;
if(require.main===module)(async()=>{const b=await chromium.launch();const only=process.argv.slice(2);
 const job=async(d)=>{const [f,eb,L,h,chip,cc]=d;const p=await b.newPage({viewport:{width:1080,height:1920}});
 let hero='';if(h.e)hero=`<div style="font-size:${[...h.e.replace(/\uFE0F/g,'')].length>2?190:[...h.e.replace(/\uFE0F/g,'')].length>1?240:300}px;line-height:1;filter:drop-shadow(0 18px 40px #000)">${h.e}</div>`;
 if(h.n)hero=`<div style="font:900 150px H;color:${h.c}">${h.n}</div>`;
 if(h.img){const H=h.img[1]-h.img[0];hero=`<div style="width:1080px;height:${H}px;overflow:hidden;-webkit-mask-image:linear-gradient(#0000,#000 7%,#000 93%,#0000)"><img src="data:image/jpeg;base64,${fs.readFileSync(R+f+'/cover.jpg').toString('base64')}" style="margin-top:-${h.img[0]}px;width:1080px;mix-blend-mode:lighten"></div>`}
 fs.writeFileSync('/home/user/traders_station/reel75/web/_c_'+f+'.html',`<meta charset=utf8><style>@font-face{font-family:H;src:url(fonts/DrukX.ttf);font-weight:100 900}@font-face{font-family:U;src:url(fonts/IT-900.woff2)}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;background:radial-gradient(900px 700px at 50% 58%,${cc}26,#0000 70%),#0B0B0C;color:#fff;display:flex;flex-direction:column;align-items:center;padding:285px 0 270px;font-family:H;overflow:hidden}
 .top{display:flex;gap:18px;align-items:center;font:900 34px U;letter-spacing:1px}.top img{width:76px}.eb{margin-top:38px;font:900 44px U;letter-spacing:7px;color:#B9B9B9}.ln{white-space:nowrap;line-height:.98;text-transform:none}.hd{margin-top:22px;text-align:center}.hero{flex:1;display:flex;align-items:center;justify-content:center;min-height:0}.chip{background:${cc};color:#0B0B0C;font:900 56px U;padding:20px 42px;border-radius:20px;transform:rotate(-2deg);white-space:nowrap}</style>
 <div class=top><img src=logo.png><span>TRADERS STATION</span></div><div class=eb>${eb}</div><div class=hd>${L.map(([t,c])=>`<div class=ln style="color:${c}"><span>${t}</span></div>`).join('')}</div><div class=hero>${hero}</div><div class=chip>${chip}</div>`);
 await p.goto(W+'_c_'+f+'.html');await p.evaluate(async()=>{await document.fonts.ready;for(const f of document.fonts)await f.load();
  const s=[...document.querySelectorAll('.ln span')];let z=230;for(;z>80;z-=2){s.forEach(e=>e.style.fontSize=z+'px');if(Math.max(...s.map(e=>e.offsetWidth))<=930)break}
  const hd=document.querySelector('.hd'),max=document.querySelector('.hero img')?470:560;while(hd.offsetHeight>max&&z>80){z-=2;s.forEach(e=>e.style.fontSize=z+'px')}
  const c=document.querySelector('.chip');let q=56;while(c.offsetWidth>930){q-=2;c.style.fontSize=q+'px'}
  const he=document.querySelector('.hero');const k=he.firstChild;const r=Math.min(1,(he.offsetHeight-20)/k.offsetHeight,(k.querySelector&&k.querySelector('img'))?1:950/k.offsetWidth);k.style.transform='scale('+r+')'});
 await p.screenshot({path:R+f+'/cover_main.jpg',type:'jpeg',quality:92});await p.close();fs.unlinkSync('/home/user/traders_station/reel75/web/_c_'+f+'.html')};
 const J=D.filter(d=>!only.length||only.some(o=>d[0].includes(o)));for(let i=0;i<J.length;i+=4)await Promise.all(J.slice(i,i+4).map(job));await b.close()})();
