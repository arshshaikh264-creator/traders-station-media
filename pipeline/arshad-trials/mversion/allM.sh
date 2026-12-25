S=/tmp/claude-0/s/192500004830/scratchpad
until grep -q ALL_DONE $S/r67/runT.log; do sleep 5; done
while read r s; do VS=A bash $S/tsa/runT.sh $r $s > $S/$r/runT.log 2>&1; tail -n 2 $S/$r/runT.log; done <<X
r166 zerodha-pehla-ipo
r164 sme-ipo-new-rules
r158 gold-3-events
r162 market-holidays
r150 rba-gold-sale
r155 commodity-evening
r163 bank-cash-crunch
r159 msedcl-ipo
r165 nifty-wednesday
r154 echallan-scam
r146 whatsapp-cta
X
