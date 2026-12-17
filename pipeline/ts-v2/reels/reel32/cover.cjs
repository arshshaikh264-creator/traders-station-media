const { chromium } = require("playwright"); const http = require("node:http"); const fs = require("node:fs"); const path = require("node:path"); const { execFileSync } = require("node:child_process");
const dir = path.join(__dirname, "web2"); const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const server = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const f = path.join(dir, u === "/" ? "index.html" : u); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(4399);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2160, height: 3840 } }); p.on("pageerror", e => console.log("ERR", e.message));
  await p.goto("http://localhost:4399/"); await p.waitForFunction(() => window.READY === true); await p.evaluate(() => window.renderCover());
  await p.screenshot({ path: path.join(__dirname, "out", "cover_2x.png") }); await b.close(); server.close();
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", path.join(__dirname, "out", "cover_2x.png"), "-vf", "scale=1080:1920:flags=lanczos", "-q:v", "1", path.join(__dirname, "out", "cover.jpg")]); console.log("ok"); })();
