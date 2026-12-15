// node render.cjs full | stills t1 t2 ...   (env V = A..F)
const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const http = require("node:http"); const fs = require("node:fs"); const path = require("node:path");
const dir = path.join(__dirname, "web"); const V = process.env.V || "A"; const TLF = process.env.TLF || "tl.json", OUT = process.env.OUT || V; const PORT = +(process.env.PORT || 4480 + "AB".indexOf(V)); const T = JSON.parse(fs.readFileSync(path.join(dir, TLF)));
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split("?")[0]); const f = path.join(dir, u === "/" ? "index.html" : u);
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); res.end(d); }); }).listen(PORT);
(async () => {
  const mode = process.argv[2] || "full";
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: T.width, height: T.height } });
  page.on("console", m => console.log("PAGE:", m.text())); page.on("pageerror", e => console.log("ERR:", e.message));
  await page.goto(`http://localhost:${PORT}/?v=${V}&tl=${TLF}`); await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  if (mode === "stills") {
    for (const s of process.argv.slice(3).map(Number)) { await page.evaluate(n => window.renderFrame(n), Math.round(s * T.fps));
      await page.screenshot({ path: path.join(__dirname, "stills", `${OUT}_${String(s).padStart(5, "0")}.png`) }); }
  } else {
    const total = Math.round(T.duration * T.fps);
    const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(T.fps), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-pix_fmt", "yuv420p", "-crf", "17", path.join(__dirname, "out", `silent_${OUT}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] });
    const t0 = Date.now();
    for (let f = 0; f < total; f++) { await page.evaluate(n => window.renderFrame(n), f);
      const png = await page.screenshot({ type: "png" }); if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once("drain", r));
      if (f % 150 === 0) console.log(`frame ${f}/${total} ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
    ff.stdin.end(); await new Promise(r => ff.on("close", r));
  }
  await browser.close(); server.close(); console.log("done");
})();
