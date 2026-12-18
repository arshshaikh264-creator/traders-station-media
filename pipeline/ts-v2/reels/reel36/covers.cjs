const { chromium } = require("playwright"); const http = require("node:http"); const fs = require("node:fs"); const path = require("node:path"); const { execFileSync } = require("node:child_process");
const dir = path.join(__dirname, "webc"); const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".png": "image/png" };
const server = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const f = path.join(dir, u === "/" ? "index.html" : u); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(4380);
(async () => { const b = await chromium.launch(); fs.mkdirSync(path.join(__dirname, "out", "covers"), { recursive: true });
  for (const V of (process.argv[2] || "M A B C D E F").split(" ")) { const p = await b.newPage({ viewport: { width: 2160, height: 3840 } }); p.on("pageerror", e => console.log("ERR", V, e.message));
    await p.goto("http://localhost:4380/?v=" + V); await p.waitForFunction(() => window.READY === true); await p.evaluate(() => window.renderCover());
    const png = path.join(__dirname, "out", "covers", `c_${V}.png`); await p.screenshot({ path: png }); await p.close();
    execFileSync("ffmpeg", ["-y", "-v", "error", "-i", png, "-vf", "scale=1080:1920:flags=lanczos", "-q:v", "1", path.join(__dirname, "out", "covers", `arshad_day03_${V}_cover.jpg`)]); console.log(V, "ok"); }
  await b.close(); server.close(); })();
