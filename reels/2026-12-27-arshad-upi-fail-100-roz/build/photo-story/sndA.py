import wave,re,numpy as np
SR=48000;OFF=79/30;D=35.4-OFF;L='/home/user/traders_station/brand/sfx/';o=np.zeros(int(42*SR))
def put(n,t,g):
    w=wave.open(L+n+'.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;i=max(0,int(t*SR));o[i:i+len(a)]+=a*g
C=[1.4,2.27,2.85,3.55,5.15,7.65,8.95,10.72,11.17,11.92,12.86,14.02,15.68,18.2,20.05,21.18,22.92,25.2,26.22,27.38,28.35,29.3,31.33]
C=[.82,1.75,2.68,4.02]+[t-OFF for t in C if t>=6.6]
for i,t in enumerate(C): put(['quick_whoosh','swish_zoom'][i%2],t-.08,.36)
E=[('vine_boom',0,.35),('click',1.6,.6),('wrong',2.4,.45),('vine_boom',2.85,.35),('cash_register',5.3,.5),('click',6.67,.5),('click',6.8,.5),('click',6.93,.5),('click',8.5,.5),('right',9.15,.4),('wrong',13.58,.4),('vine_boom',14.1,.3),('vine_boom',16.18,.3),('click',16.9,.6),('click',17.17,.6),('cash_register',17.44,.5),('right',18.5,.4),('swish_zoom',20.65,.35),('magic_reveal',21.3,.28),('click',21.55,.4),('click',21.75,.4),('click',21.95,.4),('vine_boom',23.0,.3),('click',23.9,.6),('vine_boom',24.55,.35),('click',26.25,.6),('keyboard_typing',26.5,.25),('click',27.42,.6),('wrong',28.65,.35),('click',29.35,.5),('click',29.5,.5),('right',29.65,.45),('camera_shutter',31.7,.5),('magic_reveal',33.3,.3),('click',33.55,.7)]+[('click',12.22+i*.12,.5) for i in range(5)]+[('click',15.08+i*.12,.5) for i in range(5)]
E=[(n,t-OFF,g) for n,t,g in E if t>=6.6]+[('vine_boom',0,.35),('cash_register',.85,.4),('swish_zoom',1.2,.4),('vine_boom',2.98,.35),('right',3.28,.4)]+[('click',2.1+i*.12,.5) for i in range(5)]
for n,t,g in E: put(n,t,g)
w=wave.open('audio/sfx_A.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o[:int(D*SR)],-1,1)*32767).astype('<i2').tobytes())
