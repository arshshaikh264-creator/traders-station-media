import wave,numpy as np
w=wave.open('work/raw.wav');a=np.frombuffer(w.readframes(10**9),np.int16)/32768;sr=24000
a=a[:int(53.88*sr)].copy();a[-1200:]*=np.linspace(1,0,1200)
b=np.concatenate([a,np.zeros(int(55*sr)-len(a))]);o=wave.open('work/voice.wav','wb');o.setparams((1,2,sr,0,'NONE',''));o.writeframes((b*32767).astype('<i2').tobytes())
n=55*30;E=[]
for i in range(n+2):
    c=int((i/30+.02)*sr);s=b[max(0,c-500):c+500];E.append(np.sqrt((s**2).mean()) if len(s) else 0)
E=np.array(E);E=np.clip(E/np.percentile(E,93),0,1)**.75;E[E<.12]=0
E=np.convolve(np.pad(E,1),[.2,.6,.2],'valid');np.save('work/env.npy',E);print(E[350:400].round(2))
