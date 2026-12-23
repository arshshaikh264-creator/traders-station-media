import json,sys,subprocess,numpy as np
sys.path.insert(0,'/tmp/claude-0/s/192500004830/scratchpad/tsa/tools'); import walign
R,SL=sys.argv[1],sys.argv[2]; SP='/tmp/claude-0/s/192500004830/scratchpad'
for V in sys.argv[3]:
    j=json.load(open(f'{SP}/{R}/web_bak/tl_{V}.json'))
    W=[w for c in j['captions'] for w in c['t'].replace('*','').split()]
    mp=f'{SP}/{R}/ts/out/final/zoom2/arshad_{SL}_{V}.mp4'; wav=f'{SP}/{R}/chk_{V}.wav'
    subprocess.run(['ffmpeg','-y','-v','error','-i',mp,'-ac','1','-ar','16000',wav])
    got=walign.align(wav,W); ref=j['words']
    if len(got)!=len(ref): print(V,'len mismatch',len(got),len(ref)); continue
    # captions show at word start - 0.06 (chunk pre-roll); compare word time in timeline vs heard in final
    d=np.array([g[0]-r[0] for r,g in zip(ref,got)])
    print(V,'audio-minus-timeline median %.3f  p95 abs %.3f  max abs %.3f'%(np.median(d),np.percentile(abs(d),95),abs(d).max()))
