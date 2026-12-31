// real Nifty 50 daily candles (NSE) for the gap reel
const D=require('/home/user/creator-watch/nifty.json');
module.exports=Object.entries(D).filter(([k])=>k>='2026-10-26').map(([k,v])=>[k.slice(5),...v]);
