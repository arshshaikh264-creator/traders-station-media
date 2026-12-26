const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');const D=__dirname;
const ty={'.js':'text/javascript','.html':'text/html','.ttf':'font/ttf','.jpg':'image/jpeg','.png':'image/png'};
const sv=http.createServer((q,r)=>{const f=path.join(D,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ty[path.extname(f)]||'text/plain'});r.end(b)})}).listen(0,async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const u='http://localhost:'+sv.address().port;
 const want=process.argv.slice(2);const p0=await b.newPage();p0.on('pageerror',e=>console.log('ERR',e.message));
 const go=async()=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(u+'/scene.html');await p.waitForFunction('window.ready');await p.addStyleTag({content:`@font-face{font-family:Mo;font-weight:100 900;src:url('/fonts/Montserrat%255Bwght%255D.ttf')}`});await p.evaluate(()=>Promise.all([document.fonts.load('900 50px Mo','A₹'),document.fonts.load('800 50px Mo','A')]));return p};
 const a=await go();const N=want.length?want:await a.evaluate('names');await p0.close();const q=[...N];
 const w=async p=>{while(q.length){const n=q.shift();const d=await p.evaluate(n=>shot(n),n);fs.writeFileSync(`${D}/scenes/${n}.jpg`,Buffer.from(d.split(',')[1],'base64'))}};
 await Promise.all([w(a),w(await go()),w(await go())]);await b.close();sv.close();console.log('ok',N.length)});
