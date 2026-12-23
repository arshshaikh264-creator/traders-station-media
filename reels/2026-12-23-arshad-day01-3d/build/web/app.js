// Day 1 · Trading from zero — full 3D remake (Three.js, deterministic, 60 fps, 1080x1920)
// window.renderFrame(f) draws exactly frame f. No rAF, no Date, no Math.random.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { TTFLoader } from "three/addons/loaders/TTFLoader.js";
import { Font } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const W = 1080, H = 1920, FPS = 60;
const TL = await (await fetch("tl.json")).json();
await Promise.all(["900 60px IB", "700 60px IBd", "400 60px AW"].map(f => document.fonts.load(f)));
const FONT = new Font(await new Promise((res, rej) => new TTFLoader().load("fonts/InterBlackNO.ttf", res, undefined, rej)));

// ---------- helpers ----------
let seed = 76; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const P = (t, a, d) => cl((t - a) / d);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eo = x => 1 - Math.pow(1 - x, 3);
const back = x => { const c1 = 1.70158, c3 = c1 + 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const RED = "#E23B3B", YEL = "#FFC93C", INK = "#16161C", CREAM = "#FFF6E4", GRN = "#22C55E", BLUE = "#2F6BFF";

// ---------- renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.35;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);
const ov = document.createElement("canvas"); ov.width = W; ov.height = H; document.body.appendChild(ov);
const x = ov.getContext("2d");
const ANISO = renderer.capabilities.getMaxAnisotropy();

const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.35;
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 400);

// sky gradient + fog
{ const c = document.createElement("canvas"); c.width = 4; c.height = 512; const g = c.getContext("2d");
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#05071a"); gr.addColorStop(.55, "#141537"); gr.addColorStop(.82, "#2b2350"); gr.addColorStop(1, "#3a2c55");
  g.fillStyle = gr; g.fillRect(0, 0, 4, 512); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; scene.background = tx; }
scene.fog = new THREE.FogExp2(0x1d1d38, .017);

// lights
scene.add(new THREE.HemisphereLight(0x8f9cff, 0x1c1a2a, 1.25));
const moon = new THREE.DirectionalLight(0xdfe6ff, 2.4); moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048); Object.assign(moon.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 80 });
moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.02; scene.add(moon, moon.target);
const warm = new THREE.DirectionalLight(0xffcf8a, 1.1); warm.position.set(-6, 6, 14); scene.add(warm, warm.target);

// ---------- canvas texture factory (2x res, mipmapped, anisotropic) ----------
function ctex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
function rr(g, x0, y0, w, h, r) { g.beginPath(); g.roundRect(x0, y0, w, h, r); }
const STD = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: 0, ...o });

// ---------- ground: road, curbs, sidewalks ----------
const X0 = -60, X1 = 260, LEN = X1 - X0, XM = (X0 + X1) / 2;
{
  const asph = ctex(1024, 1024, (g, w, h) => { g.fillStyle = "#2a2c34"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = 30 + rand() * 40 | 0; g.fillStyle = `rgba(${v},${v},${v + 6},.55)`; g.fillRect(rand() * w, rand() * h, 2, 2); } });
  asph.wrapS = asph.wrapT = THREE.RepeatWrapping; asph.repeat.set(LEN / 8, 1);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(LEN, 8.4), STD(0xffffff, { map: asph, roughness: .9 }));
  road.rotation.x = -Math.PI / 2; road.position.set(XM, 0, 0); road.receiveShadow = true; scene.add(road);
  // centre dashes + edge lines
  const dash = new THREE.InstancedMesh(new THREE.BoxGeometry(2.2, .02, .16), STD(0xf2f2f2, { roughness: .6 }), Math.ceil(LEN / 5));
  const m4 = new THREE.Matrix4(); for (let i = 0; i < dash.count; i++) { m4.makeTranslation(X0 + i * 5, .011, 0); dash.setMatrixAt(i, m4); } dash.receiveShadow = true; scene.add(dash);
  for (const z of [-3.95, 3.95]) { const l = new THREE.Mesh(new THREE.BoxGeometry(LEN, .02, .12), STD(0xf2f2f2)); l.position.set(XM, .011, z); scene.add(l); }
  // yellow/black curb (striped texture)
  const curbT = ctex(256, 64, (g, w, h) => { for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? "#17171c" : "#FFC93C"; g.fillRect(i * w / 4, 0, w / 4, h); } });
  curbT.wrapS = THREE.RepeatWrapping; curbT.repeat.set(LEN / 4, 1);
  for (const z of [-4.35, 4.35]) { const c = new THREE.Mesh(new THREE.BoxGeometry(LEN, .3, .5), STD(0xffffff, { map: curbT, roughness: .7 })); c.position.set(XM, .15, z); c.castShadow = c.receiveShadow = true; scene.add(c); }
  const tile = ctex(512, 512, (g, w, h) => { g.fillStyle = "#454754"; g.fillRect(0, 0, w, h); g.strokeStyle = "#343641"; g.lineWidth = 6; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); } });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping;
  const sw = (z, d) => { const t = tile.clone(); t.needsUpdate = true; t.repeat.set(LEN / 4, d / 4); const m = new THREE.Mesh(new THREE.BoxGeometry(LEN, .28, d), STD(0xffffff, { map: t, roughness: .85 })); m.position.set(XM, .14, z); m.receiveShadow = true; scene.add(m); };
  sw(-4.6 - 3.4, 6.8); sw(4.6 + 20, 40);   // deep enough that no camera move ever sees past its edge
  const far = new THREE.Mesh(new THREE.PlaneGeometry(LEN, 200), STD(0x1b1a28, { roughness: 1 })); far.rotation.x = -Math.PI / 2; far.position.set(XM, -.01, -100); scene.add(far);
}

// ---------- city: buildings with lit windows ----------
{
  const winT = ctex(256, 512, (g, w, h) => { g.fillStyle = "#1a1d33"; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++) { const on = rand() < .42; g.fillStyle = on ? (rand() < .8 ? "#FFD36B" : "#ffeec2") : "#262a45";
      g.fillRect(14 + c * 40, 12 + r * 31, 26, 18); } });
  const emT = ctex(256, 512, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); seed = 76;
    for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++) { const on = rand() < .085; const warmv = rand() < .65; if (on) { g.fillStyle = warmv ? "#F5B860" : "#dfe8ff"; g.fillRect(14 + c * 40, 12 + r * 31, 26, 18); } } });
  // re-seed window texture identically
  seed = 76; const winT2 = ctex(256, 512, (g, w, h) => { g.fillStyle = "#1c1e2a"; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 16; r++) { g.fillStyle = "#23263a"; g.fillRect(0, 31 * r + 4, w, 3); }   // floor slabs
    for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++) { const on = rand() < .085; const warmv = rand() < .65; const v = 28 + (rand() * 10 | 0);
      g.fillStyle = on ? (warmv ? "#F0C27A" : "#dfe8ff") : `rgb(${v},${v + 3},${v + 14})`; g.fillRect(16 + c * 40, 12 + r * 31, 22, 17); } });
  const cols = [0x23252f, 0x2a2b33, 0x1f2129, 0x2c2d38, 0x24262e];
  seed = 1234;
  for (const row of [{ z: -17, hmin: 4, hmax: 9 }, { z: -30, hmin: 14, hmax: 26 }, { z: -48, hmin: 22, hmax: 42 }]) {
    let xx = X0;
    while (xx < X1) {
      const w = 4 + rand() * 6, d = 5 + rand() * 4, h = row.hmin + rand() * (row.hmax - row.hmin);
      const mt = winT2.clone(), et = emT.clone(); mt.needsUpdate = et.needsUpdate = true;
      for (const t of [mt, et]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(Math.max(1, Math.round(w / 4.5)), Math.max(1, Math.round(h / 12))); t.offset.set(rand(), rand()); }
      const side = STD(cols[(rand() * cols.length) | 0], { roughness: .8 });
      const face = STD(0xffffff, { map: mt, emissiveMap: et, emissive: 0xffffff, emissiveIntensity: .55, roughness: .45, metalness: .25 });
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, side, side, face, side]);
      b.position.set(xx + w / 2, h / 2, row.z - d / 2 + rand() * 2); scene.add(b);
      if (row.z === -17) { b.castShadow = true; b.receiveShadow = true; }
      // rooftop accent
      if (rand() < .35) { const a = new THREE.Mesh(new THREE.BoxGeometry(.15, 2.2, .15), STD(0x555577)); a.position.set(xx + w / 2, h + 1.1, b.position.z); scene.add(a);
        const bl = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 12), new THREE.MeshBasicMaterial({ color: 0xff4040 })); bl.position.set(xx + w / 2, h + 2.25, b.position.z); scene.add(bl); }
      xx += w + .6 + rand() * 1.5;
    }
  }
  // stars + moon
  const sg = new THREE.BufferGeometry(); const pts = [];
  for (let i = 0; i < 900; i++) pts.push(X0 + rand() * LEN, 30 + rand() * 90, -150 - rand() * 60);
  sg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, sizeAttenuation: false, fog: false, transparent: true, opacity: .85 })));
}

// ---------- street lamps with glow pools ----------
const glowT = ctex(256, 256, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, "rgba(255,214,140,1)"); r.addColorStop(.35, "rgba(255,190,100,.35)"); r.addColorStop(1, "rgba(255,180,90,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
const LAMPS = [];
{
  const poleM = STD(0x30323c, { metalness: .6, roughness: .4 });
  for (let lx = X0 + 4; lx < X1; lx += 14) { if ([1, 11, 22, 36.5].some(sx => Math.abs(sx - lx) < 4.5)) continue;
    const g = new THREE.Group(); g.position.set(lx, .28, -5.0);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, 6.2, 12), poleM); pole.position.y = 3.1; pole.castShadow = true;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(.08, .08, 1.6), poleM); arm.position.set(0, 6.1, .8);
    const head = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .35), poleM); head.position.set(0, 6.05, 1.55);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(.4, .04, .26), new THREE.MeshBasicMaterial({ color: 0xffe2a8 })); bulb.position.set(0, 5.97, 1.55);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffd08a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .9 })); halo.scale.set(2.2, 2.2, 1); halo.position.set(0, 5.95, 1.55);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(0, .02, 3.2);
    g.add(pole, arm, head, bulb, halo, pool); scene.add(g); LAMPS.push(g);
  }
}

// ---------- the host: realistic cafe-racer + rider (CC BY 4.0 model "Low Poly Male Biker" by novusod, Sketchfab) ----------
// Loaded from assets/biker.glb (not committed — see NOTES.md). Rider texture repainted: bare skin -> black leather jacket.
const BIKE = new THREE.Group(); scene.add(BIKE); const BS = 1.18, ZB = 3.0; // ZB: bike's lane (front lane, clear of the stations)
const WHEELS = []; let WR = .33;
{
  const gl = await new GLTFLoader().loadAsync("../assets/biker.glb");
  const M = gl.scene; M.rotation.y = Math.PI / 2; M.scale.setScalar(BS); M.updateMatrixWorld(true);
  const jt = await new THREE.TextureLoader().loadAsync("../assets/rider_jacket.png"); jt.flipY = false; jt.colorSpace = THREE.SRGBColorSpace; jt.anisotropy = ANISO;
  const meshes = []; M.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const m of meshes) {
    const old = m.material, isRider = old.name === "Rider";
    const map = isRider ? jt : old.map; if (map) { map.anisotropy = ANISO; map.colorSpace = THREE.SRGBColorSpace; }
    m.material = isRider
      ? new THREE.MeshPhysicalMaterial({ map, roughness: .55, metalness: 0, sheen: .4, sheenRoughness: .6, sheenColor: new THREE.Color(0x404048) })
      : new THREE.MeshPhysicalMaterial({ map, roughness: .32, metalness: .55, clearcoat: .7, clearcoatRoughness: .18, envMapIntensity: 1.4 });
    m.castShadow = true; m.receiveShadow = true;
  }
  // wheels: separate meshes (tireShape*) -> re-pivot on their own centre so they can spin about the axle
  for (const m of meshes) { if (!/Object_(8|10)$/.test(m.name) && !/tire/i.test(m.parent?.name || "")) continue;
    const g = m.geometry; g.computeBoundingBox(); const c = g.boundingBox.getCenter(new THREE.Vector3());
    const cp = c.clone().applyMatrix4(m.matrix); g.translate(-c.x, -c.y, -c.z); m.position.copy(cp); m.updateMatrix();
    // axle direction in the mesh's parent space = world Z (bike's side) mapped back
    const pq = m.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
    const axis = new THREE.Vector3(0, 0, 1).applyQuaternion(pq).normalize();
    const sz = new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3()); WR = Math.max(WR, sz.y / 2);
    WHEELS.push({ m, q0: m.quaternion.clone(), axis });
  }
  M.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(M);
  M.position.y -= bb.min.y; M.position.x -= (bb.min.x + bb.max.x) / 2; M.position.z -= (bb.min.z + bb.max.z) / 2;
  BIKE.add(M);
  M.updateMatrixWorld(true); BIKE.userData.box = new THREE.Box3().setFromObject(M); // local box (BIKE at origin)
}
// soft contact shadow under the tyres (ambient occlusion blob) — keeps the bike planted on the road
{ const ao = ctex(256, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2); r.addColorStop(0, "rgba(0,0,0,.75)"); r.addColorStop(.6, "rgba(0,0,0,.35)"); r.addColorStop(1, "rgba(0,0,0,0)");
    g.setTransform(1, 0, 0, .5, 0, h / 4); g.fillStyle = r; g.fillRect(0, 0, w, w); });
  const bb = BIKE.userData.box; const m = new THREE.Mesh(new THREE.PlaneGeometry((bb.max.x - bb.min.x) * 1.15, (bb.max.z - bb.min.z) * 1.6), new THREE.MeshBasicMaterial({ map: ao, transparent: true, depthWrite: false, opacity: .9 }));
  m.rotation.x = -Math.PI / 2; m.position.y = .012; m.renderOrder = 1; BIKE.add(m); }
// cool rim light from behind so the bike separates from the night city
const rim = new THREE.DirectionalLight(0xa9b8ff, 1.6); scene.add(rim, rim.target);
// headlight: real spot light on the road ahead
const head = new THREE.SpotLight(0xfff0d0, 18, 22, .42, .6, 1.4); scene.add(head, head.target);
// ---------- 3D text, cards, props ----------
function text3d(str, size, depth, front, side, bevel = .04) {
  const g = new TextGeometry(str, { font: FONT, size, depth, curveSegments: 10, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * .7, bevelSegments: 4 });
  g.computeBoundingBox(); const bb = g.boundingBox; g.translate(-(bb.max.x + bb.min.x) / 2, -bb.min.y, -depth / 2);
  const m = new THREE.Mesh(g, [front, side]); m.castShadow = true; m.receiveShadow = true; return m;
}
// rounded card with crisp text face. lines: [{t, size, color, font}]
function card(w, h, bg, lines, o = {}) {
  const grp = new THREE.Group(), PX = 320; // px per metre (≥2x screen density at typical distance)
  const body = new THREE.Mesh(new RoundedBoxGeometry(w, h, o.d ?? .14, 5, Math.min(.12, h * .3)), STD(o.edge ?? 0x111116, { roughness: .5 })); body.castShadow = true; grp.add(body);
  const tex = ctex(Math.round(w * PX), Math.round(h * PX), (g, cw, ch) => {
    g.fillStyle = bg; rr(g, 0, 0, cw, ch, Math.min(.1, h * .25) * PX); g.fill();
    let total = lines.reduce((a, l) => a + l.size * PX * 1.12, 0), y = (ch - total) / 2;
    for (const l of lines) { let fs = l.size * PX; const F = () => { g.font = `${l.w ?? 900} ${fs}px ${l.f ?? "IB"}`; if (l.ls) g.letterSpacing = l.ls + "px"; }; F();
      const tw = g.measureText(l.t).width, mx = cw * .88; if (tw > mx) { fs *= mx / tw; F(); }   // never let text touch the card edge
       g.fillStyle = l.c; g.textAlign = "center"; g.textBaseline = "top";
      if (l.ls) g.letterSpacing = l.ls + "px"; g.fillText(l.t, cw / 2, y + fs * .08); g.letterSpacing = "0px"; y += fs * 1.12; }
    if (o.draw) o.draw(g, cw, ch, PX);
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w * .985, h * .97), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, fog: false }));
  face.position.z = (o.d ?? .14) / 2 + .004; grp.add(face);
  return grp;
}
function posts(grp, w, y, x0 = .35) { for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, y, 12), STD(0x2b2d36, { metalness: .6, roughness: .4 })); p.position.set(s * (w / 2 - x0), y / 2, -.05); p.castShadow = true; grp.add(p); } }
const POP = []; // {obj, t0, base} scale pop-ins
function pop(obj, t0, d = .45) { obj.userData.pop = { t0, d, s: obj.scale.clone() }; POP.push(obj); return obj; }

const ST = {}; // stations
// S0: giant extruded "DAY 1" title
{
  const g = new THREE.Group(); g.position.set(1.0, .28, -5.0);
  const front = new THREE.MeshStandardMaterial({ color: 0xD8141C, roughness: .42, metalness: .05 });
  const side = new THREE.MeshPhysicalMaterial({ color: 0x8e1616, roughness: .5 });
  const t = text3d("DAY 1", 1.55, .6, front, side, .05); g.add(t);
  const sub = card(4.4, .52, CREAM, [{ t: "TRADING SERIES · DAY 1 OF 30", size: .25, c: INK, ls: 1 }]); sub.position.set(0, 2.15, .2); sub.rotation.z = -.02; g.add(sub);
  scene.add(g); ST.day = g; pop(sub, -1);
}
// S1: chalkboard "TRADING / ZERO SE" + milestone DAY 1 + "30 DIN KI SERIES"
{
  const g = new THREE.Group(); g.position.set(11.0, .28, -5.6);
  const boardT = ctex(1344, 832, (c, w, h) => { c.fillStyle = "#6b4a2b"; c.fillRect(0, 0, w, h); c.fillStyle = "#1f3d2b"; c.fillRect(34, 34, w - 68, h - 68);
    for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(255,255,255,${.015 + rand() * .03})`; c.fillRect(34 + rand() * (w - 68), 34 + rand() * (h - 68), 3, 3); }
    c.textAlign = "center"; c.font = "900 150px IB"; c.fillStyle = "#fffdf5"; c.fillText("TRADING", w / 2, 250); c.fillStyle = "#FFC93C"; c.fillText("ZERO SE", w / 2, 420);
    c.strokeStyle = "#fffdf5"; c.lineWidth = 12; c.lineJoin = "round"; c.beginPath(); [[230, 700], [420, 610], [560, 660], [760, 560], [930, 590], [1110, 500]].forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke();
    c.fillStyle = "#fffdf5"; c.beginPath(); c.arc(1110, 500, 18, 0, 7); c.fill(); });
  const board = new THREE.Mesh(new RoundedBoxGeometry(4.2, 2.6, .16, 4, .06), STD(0x6b4a2b, { roughness: .6 }));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), new THREE.MeshStandardMaterial({ map: boardT, roughness: .8, emissiveMap: boardT, emissive: 0xffffff, emissiveIntensity: .35 }));
  face.position.z = .085; const bg = new THREE.Group(); bg.add(board, face); bg.position.y = 3.15; board.castShadow = true; g.add(bg); posts(g, 4.2, 1.9, .6);
  pop(bg, 1.15, .5);
  const tag = card(2.5, .5, CREAM, [{ t: "30 DIN KI SERIES", size: .27, c: INK }]); tag.position.set(-1.5, 2.15, .3); tag.rotation.z = .05; g.add(tag); pop(tag, 1.9);
  // milestone
  const ms = new THREE.Group(); ms.position.set(3.4, 0, .9);
  const msT = ctex(512, 640, (c, w, h) => { c.fillStyle = "#fffdf5"; c.fillRect(0, 0, w, h); c.fillStyle = "#FFC93C"; c.fillRect(0, 0, w, 230); c.fillStyle = INK; c.textAlign = "center";
    c.font = "900 120px IB"; c.fillText("DAY", w / 2, 170); c.font = "900 330px IB"; c.fillText("1", w / 2, 570); });
  const msb = new THREE.Mesh(new RoundedBoxGeometry(1.0, 1.25, .45, 4, .05), [STD(0xfffdf5), STD(0xfffdf5), STD(0xFFC93C), STD(0xfffdf5), new THREE.MeshStandardMaterial({ map: msT, roughness: .55, emissiveMap: msT, emissive: 0xffffff, emissiveIntensity: .25 }), STD(0xfffdf5)]);
  msb.position.y = .62; msb.castShadow = true;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .45, 40, 1, false, 0, Math.PI), STD(0xFFC93C, { roughness: .45 })); cap.rotation.set(Math.PI / 2, 0, Math.PI / 2); cap.rotation.order = "XYZ"; cap.position.y = 1.245; cap.castShadow = true;
  cap.rotation.set(0, 0, 0); cap.rotation.x = Math.PI / 2; cap.rotation.y = 0; cap.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), -Math.PI / 2);
  ms.add(msb, cap); g.add(ms); pop(ms, 2.4, .5);
  scene.add(g); ST.board = g;
}
// S2: big "?" coin + tags
{
  const g = new THREE.Group(); g.position.set(22.0, .28, -5.2);
  const qT = ctex(1024, 1024, (c, w, h) => { c.fillStyle = "#2F6BFF"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 26; c.beginPath(); c.arc(w / 2, h / 2, w * .43, 0, 7); c.stroke();
    c.fillStyle = "#fffdf5"; c.font = "900 640px IB"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", w / 2, h / 2 + 30); });
  const faceM = new THREE.MeshPhysicalMaterial({ map: qT, roughness: .3, clearcoat: 1, clearcoatRoughness: .1, emissiveMap: qT, emissive: 0xffffff, emissiveIntensity: .22 });
  const coin = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, .32, 96, 1, true), new THREE.MeshPhysicalMaterial({ color: 0x1c46c4, roughness: .3, metalness: .3, clearcoat: 1, side: THREE.DoubleSide }));
  rim.rotation.x = Math.PI / 2; rim.castShadow = true; coin.add(rim);
  for (const sgn of [1, -1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(1.35, 96), faceM); f.position.z = sgn * .16; if (sgn < 0) f.rotation.y = Math.PI; coin.add(f); }
  const holder = new THREE.Group(); holder.add(coin); holder.position.y = 3.0; g.add(holder); ST.coin = holder; pop(holder, 4.3, .55);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.42, .05, 16, 96), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .6 })); holder.add(ring);
  const t1 = card(3.6, .62, YEL, [{ t: "SABSE BADA SAWAAL", size: .34, c: INK }]); t1.position.set(0, 4.6, .5); t1.rotation.z = .03; g.add(t1); pop(t1, 4.45);
  const t2 = card(3.7, .66, CREAM, [{ t: "TRADING KYA HAI?", size: .38, c: INK }]); t2.position.set(0, 1.15, .9); t2.rotation.z = -.025; g.add(t2); pop(t2, 5.65);
  // shadow-catching base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.1, .2, 40), STD(0x2b2d36, { metalness: .5, roughness: .4 })); base.position.y = .1; base.receiveShadow = true; g.add(base);
  scene.add(g); ST.q = g;
}
// S3: price chart billboard — sasta buy / mehenga sell / difference = profit
const CH = {};
{
  const g = new THREE.Group(); g.position.set(36.5, .28, -5.8);
  const BW = 4.6, BH = 3.9;
  const gridT = ctex(Math.round(BW * 320), Math.round(BH * 320), (c, w, h) => { c.fillStyle = "#f7f8fc"; c.fillRect(0, 0, w, h); c.strokeStyle = "#dfe3ee"; c.lineWidth = 4;
    for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, i * h / 6); c.lineTo(w, i * h / 6); c.stroke(); }
    c.fillStyle = "#8a90a6"; c.font = "800 70px IBd"; c.fillText("PRICE", 60, 120); c.fillText("TIME →", w - 330, h - 50); });
  const board = new THREE.Mesh(new RoundedBoxGeometry(BW + .3, BH + .3, .2, 5, .1), STD(0x111116, { roughness: .4 })); board.castShadow = true;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({ map: gridT, toneMapped: false, fog: false })); face.position.z = .105;
  const bd = new THREE.Group(); bd.add(board, face); bd.position.y = 3.55; g.add(bd); posts(g, BW, 1.7, .8); pop(bd, 6.9, .5);
  // chart line (board-local, metres)
  const P2 = (u, v) => new THREE.Vector3(-BW / 2 + u * BW, -BH / 2 + v * BH, .16);
  const pts = [[.07, .6], [.16, .46], [.27, .2], [.37, .36], [.47, .29], [.58, .52], [.69, .47], [.8, .8]].map(([u, v]) => P2(u, v));
  const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", .3);
  const tg = new THREE.TubeGeometry(curve, 400, .055, 16, false);
  const line = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ color: 0x16161c, roughness: .4 })); bd.add(line); CH.line = line; CH.n = tg.index.count;
  // markers
  const low = curve.getPoint(curve.getUtoTmapping ? 0 : 0); // placeholder
  const buyP = P2(.27, .2), sellP = P2(.8, .8);
  const mk = (p, col) => { const s = new THREE.Mesh(new THREE.SphereGeometry(.16, 32, 24), new THREE.MeshPhysicalMaterial({ color: col, roughness: .2, clearcoat: 1, emissive: col, emissiveIntensity: .35 })); s.position.copy(p); s.position.z = .25; return s; };
  CH.buy = mk(buyP, 0x22C55E); CH.sell = mk(sellP, 0xE23B3B); bd.add(CH.buy, CH.sell);
  const dl = (p, col, to) => { const m = new THREE.Mesh(new THREE.BoxGeometry(to - p.x, .03, .02), new THREE.MeshBasicMaterial({ color: col })); m.position.set((p.x + to) / 2, p.y, .2); return m; };
  CH.buyL = dl(buyP, 0x22C55E, BW / 2 - .25); CH.sellL = dl(sellP, 0xE23B3B, BW / 2 - .25); bd.add(CH.buyL, CH.sellL);
  CH.buyC = card(2.5, .46, "#22C55E", [{ t: "SASTA BUY · ₹100", size: .26, c: "#fff" }]); CH.buyC.position.set(buyP.x + .55, buyP.y - .5, .3); bd.add(CH.buyC);
  CH.sellC = card(2.9, .46, "#E23B3B", [{ t: "MEHENGA SELL · ₹150", size: .26, c: "#fff" }]); CH.sellC.position.set(sellP.x - 1.05, sellP.y + .5, .3); bd.add(CH.sellC);
  // difference arrow (grows), profit card
  const AX = BW / 2 - .3; const arM = new THREE.MeshPhysicalMaterial({ color: 0x16a34a, roughness: .25, clearcoat: 1, emissive: 0x16a34a, emissiveIntensity: .3 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 20), arM);
  const headU = new THREE.Mesh(new THREE.ConeGeometry(.16, .3, 24), arM), headD = headU.clone(); headD.rotation.z = Math.PI;
  CH.arrow = { shaft, headU, headD, y0: buyP.y, y1: sellP.y, x: AX }; for (const m of [shaft, headU, headD]) { m.position.set(AX, 0, .3); bd.add(m); }
  CH.profit = card(2.5, .62, YEL, [{ t: "PROFIT · ₹50", size: .36, c: INK }]); CH.profit.position.set(AX - 1.45, (buyP.y + sellP.y) / 2 - .1, .45); bd.add(CH.profit);
  scene.add(g); ST.chart = g; CH.bd = bd;
}

// ---------- motion: bike path + camera rig (Hermite through keyframes, C1 smooth) ----------
// bike x(t) — monotone cubic so it never rolls backwards
const BK = [[-1, -1.4], [0, 0.0], [1.05, 1.7], [2.7, 5.6], [3.75, 9.8], [4.6, 13.2], [5.7, 18.8], [6.7, 25.6], [7.55, 29.6], [8.7, 32.6], [9.8, 33.4], [10.6, 35.2], [11.7, 40.5], [13, 46]];
function mono(K, t) {
  if (t <= K[0][0]) return K[0][1]; const n = K.length; if (t >= K[n - 1][0]) return K[n - 1][1];
  const d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]));
  m.push(d[0]); for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2); m.push(d[n - 2]);
  let i = 0; while (t > K[i + 1][0]) i++; const h = K[i + 1][0] - K[i][0], s = (t - K[i][0]) / h;
  const h00 = 2 * s ** 3 - 3 * s ** 2 + 1, h10 = s ** 3 - 2 * s ** 2 + s, h01 = -2 * s ** 3 + 3 * s ** 2, h11 = s ** 3 - s ** 2;
  return h00 * K[i][1] + h10 * h * m[i] + h01 * K[i + 1][1] + h11 * h * m[i + 1];
}
// camera keys: [t, pos[3], target[3], fov]   (zoom-in = dolly in + narrower fov; zoom-out = pull back + wider)
// shot(t, target, dist, yawDeg, heightOverTarget, fov): camera orbits a target point — easy to read & tune
const shot = (t, tg, d, yaw, h, fov) => { const r = yaw * Math.PI / 180; return [t, [tg[0] + Math.sin(r) * d, tg[1] + h, tg[2] + Math.cos(r) * d], tg, fov]; };
const BX = t => mono(BK, t), mix = (a, b, w) => a + (b - a) * w;
const CK = [
  shot(0.0, [1.0, 1.5, -1.4], 16.0, -4, 4.6, 40),              // hook: DAY 1 title, wide
  shot(1.05, [1.0, 1.4, -1.6], 11.8, -2, 3.7, 34),              // ZOOM IN punch on "DAY 1"
  shot(2.7, [mix(6, BX(2.7), .4), 1.9, -1.0], 17.5, 9, 3.6, 46), // ZOOM OUT: road, bike, chalkboard
  shot(3.75, [10.4, 2.1, -1.4], 14.0, 3, 2.2, 36),             // push in on "ZERO SE", bike passing
  shot(4.6, [mix(21, BX(4.6), .45), 2.1, -1.2], 17.0, -12, 3.4, 46), // pull out: road ahead to the ? coin
  shot(5.7, [mix(22, BX(5.7), .4), 2.1, -1.2], 13.5, -8, 2.7, 40),  // low angle onto the ? coin, bike passing
  shot(6.7, [22.0, 2.7, -2.2], 12.6, -2, 2.2, 34),              // ZOOM IN on "?"
  shot(7.55, [mix(36.5, BX(7.55), .72), 2.0, -.8], 18.5, 6, 4.0, 46), // ZOOM OUT: chart + bike
  shot(8.7, [mix(36.5, BX(8.7), .55), 2.5, -1.2], 15.5, 3, 2.4, 40),  // sell marker, bike in front
  shot(9.8, [37.0, 3.45, -3.2], 13.6, 2, 1.4, 34),              // ZOOM IN on the difference
  shot(10.6, [mix(36.5, BX(10.6), .3), 3.0, -2.2], 14.5, 0, 2.0, 38),
  shot(11.7, [41.0, 2.2, -1.2], 16.0, 8, 3.0, 44),
  shot(13.0, [47.0, 2.2, -1.2], 16.0, 8, 3.0, 44),
];
function herm(K, t, get) {
  const n = K.length; if (t <= K[0][0]) return get(K[0]); if (t >= K[n - 1][0]) return get(K[n - 1]);
  let i = 0; while (t > K[i + 1][0]) i++;
  const t0 = K[i][0], t1 = K[i + 1][0], h = t1 - t0, s = (t - t0) / h;
  const p0 = get(K[i]), p1 = get(K[i + 1]);
  const tan = j => { const a = K[Math.max(0, j - 1)], b = K[Math.min(n - 1, j + 1)]; const pa = get(a), pb = get(b); const dt = b[0] - a[0] || 1; return pa.map((v, k) => (pb[k] - v) / dt * .85); };
  const m0 = tan(i), m1 = tan(i + 1);
  const h00 = 2 * s ** 3 - 3 * s ** 2 + 1, h10 = s ** 3 - 2 * s ** 2 + s, h01 = -2 * s ** 3 + 3 * s ** 2, h11 = s ** 3 - s ** 2;
  return p0.map((v, k) => h00 * v + h10 * h * m0[k] + h01 * p1[k] + h11 * h * m1[k]);
}

// ---------- framing guard: the whole bike + rider must stay inside the safe frame on EVERY frame ----------
// For each frame we find the smallest "pull-back" s (blend toward a wider shot centred nearer the bike) that keeps the
// projected bike box inside SAFE; then s(t) is max-filtered + gaussian-smoothed (still >= the raw need) so moves stay silky.
const SAFE = { x0: 60, x1: W - 60, y0: 600, y1: 1395 };
const camT = new THREE.PerspectiveCamera(40, W / H, .1, 400), cv = new THREE.Vector3();
function baseCam(t) { return { p: herm(CK, t, k => k[1]), q: herm(CK, t, k => k[2]), f: herm(CK, t, k => [k[3]])[0] }; }
function bikeC(t) { const bb = BIKE.userData.box; return [mono(BK, t) + (bb.min.x + bb.max.x) / 2, (bb.min.y + bb.max.y) / 2, ZB]; }
function guardCam(t, s) {
  const b = baseCam(t); if (s <= 0) return b; const c = bikeC(t), w = Math.min(1, s) * .55;
  const q = b.q.map((v, i) => v + (c[i] - v) * w), d = b.p.map((v, i) => v - b.q[i]), L = Math.hypot(...d), k = (L * (1 + .45 * s)) / L;
  return { p: q.map((v, i) => v + d[i] * k), q, f: b.f + 5 * Math.min(1, s) };
}
function bikeRect(t, cam) {
  camT.position.set(...cam.p); camT.fov = cam.f; camT.updateProjectionMatrix(); camT.lookAt(...cam.q); camT.updateMatrixWorld();
  const bb = BIKE.userData.box, bx = mono(BK, t); let X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9;
  for (const xx of [bb.min.x, bb.max.x]) for (const yy of [bb.min.y, bb.max.y]) for (const zz of [bb.min.z, bb.max.z]) {
    cv.set(bx + xx, yy, ZB + zz).project(camT); const X = (cv.x + 1) / 2 * W, Y = (1 - cv.y) / 2 * H;
    X0 = Math.min(X0, X); X1 = Math.max(X1, X); Y0 = Math.min(Y0, Y); Y1 = Math.max(Y1, Y); }
  return { X0, X1, Y0, Y1 };
}
const fitsSafe = r => r.X0 >= SAFE.x0 && r.X1 <= SAFE.x1 && r.Y0 >= SAFE.y0 && r.Y1 <= SAFE.y1;
const NFR = Math.ceil(TL.duration * FPS) + 2, SRAW = new Float32Array(NFR), SG = new Float32Array(NFR);
for (let f = 0; f < NFR; f++) { const t = f / FPS; if (fitsSafe(bikeRect(t, guardCam(t, 0)))) { SRAW[f] = 0; continue; }
  let lo = 0, hi = 4; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (fitsSafe(bikeRect(t, guardCam(t, m)))) hi = m; else lo = m; } SRAW[f] = hi * 1.04 + .01; }
{ const R = 36, MX = new Float32Array(NFR); for (let f = 0; f < NFR; f++) { let m = 0; for (let j = Math.max(0, f - R); j <= Math.min(NFR - 1, f + R); j++) m = Math.max(m, SRAW[j]); MX[f] = m; }
  const sg = 12; for (let f = 0; f < NFR; f++) { let a = 0, wsum = 0; for (let j = -R; j <= R; j++) { const k = Math.min(NFR - 1, Math.max(0, f + j)), w = Math.exp(-j * j / (2 * sg * sg)); a += MX[k] * w; wsum += w; } SG[f] = a / wsum; } }
window.guardInfo = () => { let n = 0, mx = 0; const segs = []; for (let f = 0; f < NFR; f++) { if (SRAW[f] > 0) { n++; } mx = Math.max(mx, SRAW[f]); } 
  for (let f = 0; f < 13 * FPS; f += 15) segs.push([+(f / FPS).toFixed(2), +SRAW[f].toFixed(2), +SG[f].toFixed(2)]); return { n, mx, segs }; };
window.bikeBox = (frame) => { const t = frame / FPS; return bikeRect(t, guardCam(t, SG[Math.min(NFR - 1, frame)])); };

// ---------- overlay (section tag, karaoke captions, watermark) ----------
function words(str) { const out = []; let hi = false; for (const raw of str.split(/\s+/)) { let w = raw, h = hi; if (w.startsWith("*")) { h = true; w = w.slice(1); } let end = false; if (w.endsWith("*")) { end = true; w = w.slice(0, -1); } else if (/\*[.,:?!]$/.test(w)) { end = true; w = w.replace("*", ""); }
  out.push({ s: w, hi: h }); hi = h && !end; } return out; }
function capLines(str, sz, maxw) { x.font = `700 ${sz}px IBd`; const ws = words(str).map(w => ({ ...w, w: x.measureText(w.s).width + (w.hi ? 26 : 0) })); const sp = x.measureText(" ").width;
  const L = [[]]; let lw = 0; for (const w of ws) { if (lw + w.w > maxw && L[L.length - 1].length) { L.push([]); lw = 0; } L[L.length - 1].push(w); lw += w.w + sp; } return { L, sp }; }
function T(s, X, Y, sz, col, o = {}) { x.save(); x.globalAlpha *= (o.a ?? 1); x.font = `${o.wt ?? 700} ${sz}px ${o.f ?? "IBd"}`; x.textAlign = o.al ?? "left"; x.textBaseline = "alphabetic";
  if (o.ls) x.letterSpacing = o.ls + "px"; if (o.shadow) { x.shadowColor = "rgba(0,0,0,.75)"; x.shadowBlur = 14; x.shadowOffsetY = 3; }
  if (o.stroke) { x.lineJoin = "round"; x.lineWidth = o.sw ?? 8; x.strokeStyle = o.stroke; x.strokeText(s, X, Y); } x.fillStyle = col; x.fillText(s, X, Y); x.restore(); }
function captions(t) {
  const c = TL.captions.find(c => t >= c.s && t < c.e); if (!c) return; const sz = 58; const { L, sp } = capLines(c.t, sz, 920); const lh = sz * 1.3;
  const n = L.reduce((a, l) => a + l.length, 0), k = cl((t - c.s) / Math.max(.25, c.se - c.s)); let idx = 0;
  const y0 = 395 - (L.length - 1) * lh / 2, intro = eo(P(t, c.s, .18));
  // soft legibility scrim behind the caption block (gradient, no box edges)
  const g = x.createLinearGradient(0, 200, 0, 560); g.addColorStop(0, "rgba(5,6,20,0)"); g.addColorStop(.35, "rgba(5,6,20,.45)"); g.addColorStop(.7, "rgba(5,6,20,.38)"); g.addColorStop(1, "rgba(5,6,20,0)");
  x.save(); x.globalAlpha = intro; x.fillStyle = g; x.fillRect(0, 200, W, 360); x.restore();
  L.forEach((line, li) => { const lw = line.reduce((a, w) => a + w.w, 0) + sp * (line.length - 1); let X = 540 - lw / 2; const Y = y0 + li * lh + (1 - intro) * 14;
    for (const w of line) { const on = idx / n <= k + .02; idx++;
      if (w.hi) { x.save(); x.globalAlpha *= intro; x.translate(X + w.w / 2, Y - sz * .34); x.rotate(-.015); x.fillStyle = on ? RED : "rgba(255,255,255,.12)"; x.beginPath(); x.roundRect(-w.w / 2, -sz * .62, w.w, sz * 1.18, 10); x.fill();
          if (on) { x.lineWidth = 3.5; x.strokeStyle = INK; x.stroke(); } x.restore();
        T(w.s, X + w.w / 2, Y, sz, on ? "#fff" : "rgba(255,253,247,.45)", { al: "center", a: intro }); }
      else T(w.s, X, Y, sz, on ? "#fff" : "rgba(255,253,247,.42)", { a: intro, stroke: on ? "rgba(0,0,0,.6)" : null, sw: 8 });
      X += w.w + sp; } });
}
function sectionTag(t) { const s = TL.sections.find(s => t >= s.a && t < s.b); if (!s) return; const p = eo(P(t, s.a, .35)); x.save(); x.globalAlpha *= p; x.translate(-30 * (1 - p), 0);
  x.fillStyle = RED; x.beginPath(); x.roundRect(60, 236, 12, 40, 3); x.fill(); T(s.title, 86, 266, 26, "rgba(255,253,247,.95)", { f: "AW", wt: 400, ls: 1.5, shadow: true }); x.restore(); }
const v3 = new THREE.Vector3();
function watermark(frame) {
  // sits on the empty road just under the bike's wheels (never on a station card), inside the safe zone
  const r = window.bikeBox(frame); const X = cl((r.X0 + r.X1) / 2, 170, W - 170), Y = Math.min(1440, r.Y1 + 40);
  T("@arshad_76__", X, Y, 30, "rgba(255,255,255,.96)", { al: "center", shadow: true, wt: 700 });
}

// ---------- frame ----------
const tmpQ = new THREE.Quaternion();
window.renderFrame = (frame) => {
  const t = frame / FPS;
  // bike
  const bx = mono(BK, t), v = (mono(BK, t + .01) - mono(BK, t - .01)) / .02;
  BIKE.position.set(bx, .002 * Math.sin(t * 11.3), ZB);
  BIKE.rotation.x = .008 * Math.sin(t * 1.7);                 // subtle lean (≈0.5°)
  BIKE.rotation.z = -.004 * Math.sin(t * 2.3) - .006 * cl(v / 6);  // slight squat under acceleration
  for (const w of WHEELS) w.m.quaternion.setFromAxisAngle(w.axis, -bx / WR).multiply(w.q0);
  rim.position.set(bx - 8, 7, -14); rim.target.position.set(bx, 1, ZB); rim.target.updateMatrixWorld();
  head.position.set(bx + BIKE.userData.box.max.x - .15, .95, ZB); head.target.position.set(bx + 9, 0, ZB); head.target.updateMatrixWorld();
  // pop-ins
  for (const o of POP) { const u = o.userData.pop, k = back(P(t, u.t0, u.d)); o.visible = k > 0.001; o.scale.copy(u.s).multiplyScalar(Math.max(.001, k)); }
  // ? coin: spin settles, floats
  if (ST.coin) { const k = eo(P(t, 4.3, 1.4)); ST.coin.rotation.y = (1 - k) * Math.PI * 4 + .25 * Math.sin(t * 1.4); ST.coin.position.y = 3.0 + .1 * Math.sin(t * 2.2); }
  // chart: line draws 7.0–8.9, buy at 7.1, sell at 7.9, arrow 8.9–10.2, profit 10.4
  { const k = eio(P(t, 6.95, 1.95)); CH.line.geometry.setDrawRange(0, Math.floor(CH.n * k / 3) * 3); CH.line.visible = k > 0;
    const sb = back(P(t, 7.15, .4)), ss = back(P(t, 7.95, .4));
    CH.buy.scale.setScalar(Math.max(.001, sb)); CH.buyC.scale.setScalar(Math.max(.001, sb)); CH.buyL.scale.set(Math.max(.001, eo(P(t, 7.2, .5))), 1, 1);
    CH.sell.scale.setScalar(Math.max(.001, ss)); CH.sellC.scale.setScalar(Math.max(.001, ss)); CH.sellL.scale.set(Math.max(.001, eo(P(t, 8.0, .5))), 1, 1);
    for (const m of [CH.buyL, CH.sellL]) m.position.x = m.userData.x0 ?? (m.userData.x0 = m.position.x);
    CH.buyL.position.x = CH.buyL.userData.x0 + (1 - CH.buyL.scale.x) * CH.buyL.geometry.parameters.width / 2;
    CH.sellL.position.x = CH.sellL.userData.x0 + (1 - CH.sellL.scale.x) * CH.sellL.geometry.parameters.width / 2;
    const ak = eio(P(t, 8.95, 1.1)), A = CH.arrow, mid = (A.y0 + A.y1) / 2, half = (A.y1 - A.y0) / 2 * ak - .15;
    const on = ak > .02; A.shaft.visible = A.headU.visible = A.headD.visible = on;
    A.shaft.scale.y = Math.max(.001, half * 2); A.shaft.position.y = mid; A.headU.position.y = mid + half + .1; A.headD.position.y = mid - half - .1;
    const pk = back(P(t, 10.4, .45)); CH.profit.visible = pk > 0; CH.profit.scale.setScalar(Math.max(.001, pk)); }
  // camera
  const G = guardCam(t, SG[Math.min(NFR - 1, frame)]);
  camera.position.set(...G.p); camera.fov = G.f; camera.updateProjectionMatrix(); camera.lookAt(...G.q);
  // light follows the action
  moon.position.set(bx + 6, 18, 12); moon.target.position.set(bx + 4, 0, -2); moon.target.updateMatrixWorld();
  renderer.render(scene, camera);
  // overlay
  x.clearRect(0, 0, W, H);
  // gentle vignette (no box)
  const vg = x.createRadialGradient(540, 960, 500, 540, 960, 1250); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.35)"); x.fillStyle = vg; x.fillRect(0, 0, W, H);
  sectionTag(t); captions(t); watermark(frame);
  return true;
};
window.READY = true;
window.debugView = (frame, pos, tgt, fov) => { window.renderFrame(frame); camera.position.set(...pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(...tgt); renderer.render(scene, camera); x.clearRect(0, 0, W, H); return true; };
