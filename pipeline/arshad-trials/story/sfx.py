"""sfx.py <reelDir> <V..>: cues -> audio/sfx_<V>.wav"""
import sys,json,wave,os,subprocess,numpy as np
R=sys.argv[1]+'/';SR=48000;L='/home/user/traders_station/brand/sfx/'
for V in sys.argv[2:]:
    D=json.load(open(f'{R}web/tl_{V}.json'))['duration'];o=np.zeros(int((D+12)*SR))
    for n,t,g in json.load(open(f'{R}audio/cues_{V}.json'))['sfx']:
        w=wave.open(L+n+'.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;i=max(0,int(t*SR));a=a[:len(o)-i];o[i:i+len(a)]+=a*g
    w=wave.open(f'{R}audio/sfx_{V}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o[:int(D*SR)],-1,1)*32767).astype('<i2').tobytes());print(V,'sfx ok')
