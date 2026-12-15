# Reel 24 (personal account @arshad_76__): trader community call. Voice = audio/voice.wav (Speko gemini-3.8-flash-tts, hi-IN, 21.6 s)
import json
D=24.0
# on-screen cards from the user's brief, cut to the voice (reference: 0-3, 3-6, 6-10, 10-13, 13-16, 16-20, 20-23)
SECS=[(0.0,2.4,"TRADER SUPPORT"),(2.4,5.3,"WHERE WE SHARE TRADE SETUPS"),(5.3,9.1,"LIKE, SHARE AND SUPPORT"),
(9.1,11.5,"HELPING EACH OTHER GROW ❤️"),(11.5,14.6,"Genuine support"),(14.6,20.15,"Let's build a community together"),
(20.15,D,"INTERESTED?|LET'S BUILD THIS TRADER COMMUNITY TOGETHER!")]
CAPS=[(0.0,"Kyun na hum *chhote traders*"),(1.1,"milkar ek *GROUP* create karte hain"),(2.4,"jahan hum apne *TRADE SETUPS* share karenge"),
(4.2,"setups pe ek dusre ko *LIKE* karenge"),(6.5,"ek dusre ke setup pe *FEEDBACK* denge"),(8.2,"*COMMENT* karenge"),
(9.1,"totally ek dusre ko *GROW* karne mein help karenge"),(11.5,"No *competition*, no *jealousy*"),(13.2,"just *genuine support*"),
(14.6,"Saath mein milkar ek aisi *COMMUNITY* banate hain"),(16.7,"jo ek dusre ko *GROW* karne mein bahut help karegi"),
(18.85,"Because *growing together*"),(20.15,"is better than *growing alone*"),(21.65,"DM ME OR COMMENT *'IN'* BELOW! ❤️👏")]
C=[{'s':s,'e':(CAPS[i+1][0] if i+1<len(CAPS) else D),'t':t} for i,(s,t) in enumerate(CAPS)]
json.dump({'fps':30,'width':1080,'height':1920,'duration':D,'sections':[{'a':a,'b':b,'title':t} for a,b,t in SECS],'captions':C},
  open('web/tl.json','w'),ensure_ascii=False,indent=1)
print('ok')
