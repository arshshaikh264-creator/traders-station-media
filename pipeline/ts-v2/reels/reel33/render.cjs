// node render.cjs full | stills t1 t2 ...  — canvas is drawn at 2160x3840 and downsampled (lanczos) to 1080x1920
const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const http = require("node:http"); const fs = require("node:fs"); const path = require("node:path");
const dir = path.join(__dirname, "web"); const PORT = 4391 + Number(process.env.PI || 0); const V = process.env.V || "A"; const T = JSON.parse(fs.readFileSync(path.join(dir, `tl_${V}.json`)));
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split("?")[0]); const f = path.join(dir, u === "/" ? "index.html" : u);
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); res.end(d); }); }).listen(PORT);
(async () => {
  const mode = process.argv[2] || "full";
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2160, height: 3840 } });
  page.on("console", m => console.log("PAGE:", m.text())); page.on("pageerror", e => console.log("ERR:", e.message));
  await page.goto(`http://localhost:${PORT}/?v=${V}`); await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  if (mode === "stills") {
    for (const s of process.argv.slice(3).map(Number)) { await page.evaluate(n => window.renderFrame(n), Math.round(s * T.fps));
      const png = await page.screenshot({ type: "png" }); const out = path.join(__dirname, "stills", `s_${V}_${String(s).padStart(5, "0")}.png`);
      await new Promise(r => { const ff = spawn("ffmpeg", ["-y", "-v", "error", "-i", "-", "-vf", "scale=1080:1920:flags=lanczos", out]); ff.on("close", r); ff.stdin.end(png); }); }
  } else {
    const a = Number(process.argv[3] || 0), b = Number(process.argv[4] || Math.round(T.duration * T.fps)), part = process.argv[5] || "all";
    const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(T.fps), "-i", "-", "-vf", "scale=1080:1920:flags=lanczos",
      "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-profile:v", "high", "-pix_fmt", "yuv420p", "-crf", "12", path.join(__dirname, "out", `part_${V}_${part}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] });
    const t0 = Date.now();
    for (let f = a; f < b; f++) { await page.evaluate(n => window.renderFrame(n), f);
      const png = await page.screenshot({ type: "png" }); if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once("drain", r));
      if (f % 150 === 0) console.log(`${part} frame ${f}/${b} ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
    ff.stdin.end(); await new Promise(r => ff.on("close", r));
  }
  await browser.close(); server.close(); console.log("done");
})();
