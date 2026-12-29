// toon.cjs: hand-drawn cartoon covers (thick outlines, flat colours) for Traders Station. node toon.cjs <defs.cjs> <outDir>
const fs=require('fs'),path=require('path');const F=__dirname+'/f/node_modules/@fontsource/';
const b=p=>fs.readFileSync(p).toString('base64');
const face=(n,f,w)=>['latin-ext','latin'].map(s=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${b(`${F}${f}/files/${f}-${s}-${w}-normal.woff2`)});${s=='latin-ext'?'unicode-range:U+20A0-20C0,U+0100-02AF':'unicode-range:U+0000-00FF,U+2000-206F,U+2212'}}`).join('');
const K='#07090c',SK='#F6B98A',SD='#E0935F';
const g=(x,y,s=1,r=0,...c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${c.join('')}</g>`;
const p=(d,f='none',w=9,s=K,e='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
const r=(x,y,w,h,q,f,sw=9,s=K,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const c=(x,y,q,f,sw=9,s=K)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const t=(s,x,y,z,f=K,o='')=>`<text x="${x}" y="${y}" font-family="Ba" font-weight="800" font-size="${z}" fill="${f}" text-anchor="middle" ${o}>${s}</text>`;
const tube=(d,w,f=SK)=>p(d,'none',w+18)+p(d,'none',w,f);
const burst=(x,y,a,f,n=3,R=70,L=62)=>Array.from({length:n},(_,i)=>{const q=(a+(i-(n-1)/2)*24)*Math.PI/180,C=Math.cos(q),D=Math.sin(q);const X=x+C*R,Y=y+D*R,l=L*(i==(n-1)/2?1.15:.9),nx=-D*11,ny=C*11;return p(`M${X-nx*.4},${Y-ny*.4}L${X+C*l-nx},${Y+D*l-ny}L${X+C*l+nx},${Y+D*l+ny}L${X+nx*.4},${Y+ny*.4}Z`,f,5)}).join('');
const coin=(x,y,s=1,q=0)=>g(x,y,s,q,c(0,7,46,'#C98500'),c(0,0,46,'#FFC52E'),c(0,0,33,'#FFD95E',5,'#C98500'),t('₹',0,19,52,'#7A4B00'));
const note=(x,y,s=1,q=0,v='₹500')=>g(x,y,s,q,r(-105,-55,210,110,10,'#7BE07A'),r(-88,-39,176,78,6,'none',4,'#2E9B3B'),c(0,0,30,'#B9F2A8',4,'#2E9B3B'),t(v,0,14,40,'#0d4d1c'));
const lock=(x,y,s=1,q=0,f='#FF3B30',d='#C41E16')=>g(x,y,s,q,p('M-58,0V-62C-58,-150 58,-150 58,-62V0','none',46),p('M-58,0V-62C-58,-150 58,-150 58,-62V0','none',28,'#C9D3DE'),r(-98,-14,196,158,26,f),p('M-90,96V120Q-90,138 -72,138H72Q90,138 90,120V96Q0,122 -90,96Z',d,0),r(-80,2,60,14,7,'#fff',0,K,'opacity=".55"'),c(0,52,20,K,0),p('M0,56V92','none',18));
// person: mood worried | happy | smile
const face2=(m)=>[p('M-104,8C-140,-8 -140,58 -98,52',SK),p('M104,8C140,-8 140,58 98,52',SK),
 p('M-100,-50C-104,60 -72,132 0,142C72,132 104,60 100,-50C96,-140 -96,-140 -100,-50Z',SK),
 `<path d="M60,-60C80,40 50,110 -20,136C-10,141 0,142 0,142C72,132 104,60 100,-50Z" fill="${SD}" opacity=".45"/>`,
 m=='worried'?p('M-72,-22Q-50,-44 -26,-32M26,-32Q50,-44 72,-22','none',11):p('M-70,-34Q-48,-52 -26,-38M26,-38Q48,-52 70,-34','none',11),
 ...(m=='happy'?[p('M-66,10Q-46,-16 -26,10M26,10Q46,-16 66,10','none',11)]:[-46,46].map(x=>`<ellipse cx="${x}" cy="8" rx="25" ry="${m=='worried'?31:27}" fill="#fff" stroke="${K}" stroke-width="7"/>`+c(x+(m=='worried'?-3:6),10,m=='worried'?9:14,K,0)+c(x+(m=='worried'?0:11),4,m=='worried'?3:5,'#fff',0))),
 p('M2,28Q16,50 -4,52','none',7,'#9B5A2E'),
 m=='worried'?p('M-34,96C-30,66 30,66 34,96C20,86 -20,86 -34,96Z','#7A1420',7)+p('M118,-70C102,-36 134,-36 118,-70Z','#6FD3FF',5):p('M-42,74Q0,122 44,72Q0,86 -42,74Z','#fff',7),
 p('M-116,-6C-150,-90 -128,-178 -48,-178C-34,-214 34,-216 54,-186C122,-186 144,-88 114,-6C110,-32 102,-52 90,-66C58,-58 32,-74 16,-100C-8,-68 -52,-56 -84,-66C-100,-48 -110,-30 -116,-6Z','#2A1B18'),
 p('M-86,-128Q-62,-156 -30,-152M20,-168Q52,-166 72,-146','none',8,'#5A3D33')].join('');
const brush=(x,y,w,f)=>p(`M${x},${y+10}C${x+w*.3},${y-10} ${x+w*.7},${y-10} ${x+w},${y}C${x+w*.7},${y+1} ${x+w*.3},${y+4} ${x},${y+10}Z`,f,5,f);
module.exports={g,p,r,c,t,tube,burst,coin,note,lock,face2,brush,K,SK,SD};
if(require.main===module)(async()=>{const D=require(path.resolve(process.argv[2])),O=process.argv[3];fs.mkdirSync(O,{recursive:true});const {chromium}=require('playwright');const B=await chromium.launch(),P=await B.newPage({viewport:{width:1080,height:1920}});
const logo=b('/home/user/traders_station/reel110/web/logo.png');
for(const q of D){const grid=Array.from({length:32},(_,i)=>`<path d="M${i*60},0V1920M0,${i*60}H1080" stroke="#9fd" stroke-opacity=".035" stroke-width="2"/>`).join('');
const [l1,z1]=q.l1,[l2,z2,f2]=q.l2;
const T=(s,y,z,f,sk=0)=>`<text x="540" y="${y}" font-family="Ba" font-weight="800" font-size="${z}" fill="${f}" stroke="${K}" stroke-width="18" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" letter-spacing="-2" id="${sk}">${s}</text>`;
await P.setContent(`<meta charset=utf8><style>${face('Ba','baloo-2',800)}*{margin:0}</style><svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs><radialGradient id="bg" cy=".62" r=".7"><stop offset="0" stop-color="${q.bg||'#10231a'}"/><stop offset="1" stop-color="#070b0d"/></radialGradient><linearGradient id="fd" x2="0" y2="1"><stop offset="0" stop-color="#070b0d" stop-opacity="0"/><stop offset="1" stop-color="#070b0d"/></linearGradient><radialGradient id="ray"><stop offset="0" stop-color="#FFE04A" stop-opacity=".75"/><stop offset="1" stop-color="#FFE04A" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#bg)"/>${grid}${q.art()}<rect y="1690" width="1080" height="230" fill="url(#fd)"/><g>${T(l1,470,z1,'#fff','a')}${T(l2,470+z2*.86,z2,f2,'b')}</g>${brush(230,470+z2*.86+44,620,f2)}<text x="540" y="${470+z2*.86+128}" font-family="Ba" font-weight="800" font-size="${q.sz||56}" fill="#fff" text-anchor="middle">${q.sub}</text>${q.h?`<text x="540" y="312" font-family="Ba" font-weight="800" font-size="50" fill="#fff" fill-opacity=".92" text-anchor="middle">${q.h}</text>`:`<rect x="352" y="262" width="376" height="62" rx="31" fill="#35F01A"/><image href="data:image/png;base64,${logo}" x="-999" y="0" width="1"/><text x="540" y="306" font-family="Ba" font-weight="800" font-size="38" fill="${K}" text-anchor="middle">TRADERS STATION</text>`}</svg>`);
await P.evaluate(()=>document.fonts.ready);
const w=await P.evaluate(()=>['a','b'].map(i=>{const e=document.getElementById(i);let z=+e.getAttribute('font-size');while(e.getBBox().width>975&&z>40)e.setAttribute('font-size',--z);return Math.round(e.getBBox().width)}));console.log(q.n,w.join());
await P.screenshot({path:`${O}/${q.n}.png`});}await B.close()})();
