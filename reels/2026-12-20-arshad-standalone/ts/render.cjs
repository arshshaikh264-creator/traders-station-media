const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const http = require("node:http"); const fs = require("node:fs"); const path = require("node:path");
const ROOT = process.env.ROOT || process.cwd(); const dir = path.join(ROOT, "web"); const V = process.env.V || "A"; const PORT = 4500 + "ABCDEF".indexOf(V) * 10 + Number(process.env.PI || 0) + 100 * Number(process.env.RI || 0); const T = JSON.parse(fs.readFileSync(path.join(dir, `tl_${V}.json`)));
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".ttf": "font/ttf", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split("?")[0]); const f = path.join(dir, u === "/" ? "index.html" : u);
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); res.end(d); }); }).listen(PORT);
(async () => {
  const mode = process.argv[2] || "full";
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const page = await browser.newPage({ viewport: { width: T.width, height: T.height } });
  page.on("console", m => console.log("PAGE:", m.text())); page.on("pageerror", e => console.log("ERR:", e.message, e.stack));
  await page.goto(`http://localhost:${PORT}/?v=${V}`); await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  if (mode === "stills") {
    for (const s of process.argv.slice(3).map(Number)) { await page.evaluate(n => window.renderFrame(n), Math.round(s * T.fps));
      await page.screenshot({ path: path.join(ROOT, "stills", `${V}_${String(s).padStart(5, "0")}.png`) }); }
  } else if (mode === "cover") {
    await page.evaluate(() => { window.NOCAP = true; }); await page.evaluate(n => window.renderFrame(n), Math.round(Number(process.argv[3]) * T.fps));
    await page.screenshot({ path: path.join(ROOT, "out", `cover_${V}.png`) });
  } else if (mode === "part") {
    const [a0, a1] = process.argv.slice(3, 5).map(Number); const nm = process.argv[5];
    const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(T.fps), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-pix_fmt", "yuv420p", "-crf", "16", path.join(ROOT, "out", `part_${V}_${nm}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] });
    const t0 = Date.now();
    for (let f = a0; f < a1; f++) { await page.evaluate(n => window.renderFrame(n), f);
      const png = await page.screenshot({ type: "png" }); if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once("drain", r));
      if ((f - a0) % 150 === 0) console.log(`frame ${f - a0}/${a1 - a0} ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
    ff.stdin.end(); await new Promise(r => ff.on("close", r));
  } else if (mode === "range") {
    const [a0, a1] = process.argv.slice(3).map(Number);
    const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(T.fps), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-pix_fmt", "yuv420p", "-crf", "17", path.join(ROOT, "out", `head_${V}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] });
    for (let f = a0; f < a1; f++) { await page.evaluate(n => window.renderFrame(n), f); ff.stdin.write(await page.screenshot({ type: "png" })); }
    ff.stdin.end(); await new Promise(r => ff.on("close", r));
  } else {
    const total = Math.round(T.duration * T.fps);
    const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(T.fps), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-pix_fmt", "yuv420p", "-crf", "17", path.join(ROOT, "out", `silent_${V}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] });
    const t0 = Date.now();
    for (let f = 0; f < total; f++) { await page.evaluate(n => window.renderFrame(n), f);
      const png = await page.screenshot({ type: "png" }); if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once("drain", r));
      if (f % 150 === 0) console.log(`frame ${f}/${total} ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
    ff.stdin.end(); await new Promise(r => ff.on("close", r));
  }
  await browser.close(); server.close(); console.log("done");
})();
