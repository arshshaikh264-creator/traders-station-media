// usage: node render.cjs still <t1,t2,...> <outdir>   |   node render.cjs part <f0> <f1> <out.mp4>
// Serves this folder, opens web/index.html in headless Chromium (SwiftShader WebGL), calls renderFrame(f), screenshots each frame.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path"), { spawn } = require("child_process");
const ROOT = __dirname, TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2", ".ttf": "font/ttf", ".png": "image/png" };
const [mode, a, b, out] = process.argv.slice(2);
const srv = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); res.end(d); }); });
srv.listen(0, async () => {
  const port = srv.address().port;
  const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-gpu-vsync"] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on("console", m => { if (m.type() === "error") console.error("PAGE:", m.text()); });
  page.on("pageerror", e => console.error("PAGEERR:", e.message));
  await page.goto(`http://127.0.0.1:${port}/web/index.html`);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  if (mode === "still") {
    fs.mkdirSync(b, { recursive: true });
    for (const s of a.split(",")) { const f = Math.round(parseFloat(s) * 60); await page.evaluate(n => window.renderFrame(n), f);
      fs.writeFileSync(path.join(b, `s_${parseFloat(s).toFixed(2)}.png`), await page.screenshot({ type: "png" })); }
  } else {
    const f0 = +a, f1 = +b;
    const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", "60", "-c:v", "png", "-i", "-",
      "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-profile:v", "high", "-level", "4.2", "-pix_fmt", "yuv420p",
      "-x264-params", "keyint=120:min-keyint=60:aq-mode=3", "-r", "60", out], { stdio: ["pipe", "inherit", "inherit"] });
    const t0 = Date.now();
    for (let f = f0; f < f1; f++) {
      await page.evaluate(n => window.renderFrame(n), f);
      const png = await page.screenshot({ type: "png" });
      if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once("drain", r));
      if ((f - f0) % 60 === 0) console.log(`frame ${f - f0}/${f1 - f0} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on("close", r)); console.log("done");
  }
  await browser.close(); srv.close();
});
