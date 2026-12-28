// R=reelDir V=ver node render.cjs stills t.. | full
const { chromium } = require("playwright"); const { spawn } = require("node:child_process"); const http = require("node:http"), fs = require("node:fs"), path = require("node:path");
const root = process.env.R, V = process.env.V, dir = path.join(root, "web"), T = JSON.parse(fs.readFileSync(path.join(dir, `tl_${V}.json`)));
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".ttf": "font/ttf", ".otf": "font/otf" };
const server = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); fs.readFile(path.join(dir, u === "/" ? "index.html" : u), (e, d) => { if (e) { console.log("404", u); r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": types[path.extname(u) || ".html"] || "application/octet-stream" }); r.end(d); }); }).listen(0);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on("console", m => console.log("PAGE:", m.text())); p.on("pageerror", e => console.log("ERR:", e.message));
  await p.goto(`http://localhost:${server.address().port}/?v=${V}`); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  await p.evaluate(z => { window.ZZ = z; }, process.env.NOZ ? 1 : fs.readFileSync(path.join(dir, "scenes.js"), "utf8").includes("HQ LOOK") ? { M: 1, A: 1.018, B: 1.03, C: 1.012 }[V] : { M: .98, A: .96, B: .95, C: .97, D: .94, E: .96, F: .95 }[V]);
  const grab = async f => Buffer.from(await p.evaluate(async n => { await window.renderFrame(n); const c = document.getElementById("c"), Z = window.ZZ; if (!window.C2) { window.C2 = document.createElement("canvas"); C2.width = 1080; C2.height = 1920; window.X2 = C2.getContext("2d"); X2.imageSmoothingQuality = "high"; } X2.drawImage(c, 0, 0); X2.drawImage(c, 540 * (1 - Z), 960 * (1 - Z), 1080 * Z, 1920 * Z); return C2.toDataURL("image/jpeg", .97).slice(23); }, f), "base64");
  if (process.argv[2] === "stills") for (const s of process.argv.slice(3).map(Number)) fs.writeFileSync(path.join(process.env.O || path.join(root, "stills"), `${V}_${s.toFixed(1).padStart(5, "0")}.jpg`), await grab(Math.round(s * T.fps)));
  else { const N = +(process.env.F1 || Math.round(T.duration * T.fps)), F0 = +(process.env.F0 || 0); const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(T.fps), "-i", "-", "-vf", "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p", "-c:v", "libx264", "-preset", "fast", "-crf", "15", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", path.join(root, "out", process.env.OUT || `silent_${V}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] }); const t0 = Date.now();
    for (let f = F0; f < N; f++) { if (!ff.stdin.write(await grab(f))) await new Promise(r => ff.stdin.once("drain", r)); if (f % 300 === 0) console.log(`frame ${f}/${N} ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
    ff.stdin.end(); await new Promise(r => ff.on("close", r)); }
  await b.close(); server.close(); console.log("done");
})();
