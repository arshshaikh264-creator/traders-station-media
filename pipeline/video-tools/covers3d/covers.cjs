// node covers.cjs <reelDir> <versions>  : text + 3D picture -> covers/<V>.jpg
const{chromium}=require("playwright"),http=require("http"),fs=require("fs"),path=require("path");const R=process.argv[2],VS=process.argv[3],J=JSON.parse(fs.readFileSync(R+"/cov/covers.json"));
fs.copyFileSync(__dirname+"/cover.html",R+"/web/cover.html");const T={".html":"text/html",".ttf":"font/ttf",".otf":"font/otf",".png":"image/png"};
const s=http.createServer((q,r)=>fs.readFile(path.join(R,"web",q.url),(e,d)=>{r.writeHead(e?404:200,{"content-type":T[path.extname(q.url)]||""});r.end(d)})).listen(0,async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});fs.mkdirSync(R+"/covers",{recursive:true});
for(const v of VS){await p.goto(`http://localhost:${s.address().port}/cover.html`);const y=await p.evaluate(d=>go(d),J[v]);await p.waitForTimeout(200);await p.screenshot({path:`${R}/covers/${v}.jpg`,quality:95,type:"jpeg"});console.log(v,y)}await b.close();s.close()});
