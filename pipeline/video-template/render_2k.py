import sys,json,subprocess,threading,http.server,socketserver,os,functools
from playwright.sync_api import sync_playwright
os.chdir(sys.argv[1]+'/video')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.TCPServer(('127.0.0.1',int(os.environ.get('PORT','4173'))),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
T=json.load(open('timeline.json'))
mode=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=4/3); 
    pg.on('console',lambda m:print('console:',m.text) if m.type=='error' else None); pg.on('pageerror',lambda e:print('pageerror',e))
    pg.goto('http://127.0.0.1:'+os.environ.get('PORT','4173')+'/index.html'); pg.wait_for_function('window.READY===true',timeout=60000)
    if mode=='events':
        json.dump(pg.evaluate('window.getItems()'),open('events.json','w')); print('events saved')
    elif mode=='probe':
        os.makedirs('out/probe',exist_ok=True)
        for t in sys.argv[3].split(','):
            pg.evaluate(f'window.renderFrame({round(float(t)*30)})'); pg.screenshot(path=f'out/probe/{float(t):06.2f}.png')
    else:
        total=round(T['duration']*30)
        ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-i',os.environ.get('AUDIO','voice.wav'),'-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','out/video.mp4'],stdin=subprocess.PIPE)
        for f in range(total):
            pg.evaluate(f'window.renderFrame({f})'); ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
            if f%200==0: print(f,total,flush=True)
        ff.stdin.close(); ff.wait()
    b.close()
