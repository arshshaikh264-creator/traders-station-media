// Reel 35 · 3D layer (Three.js): mid-air refueling. Deterministic: render(t, tb, n) draws exactly that moment.
import * as THREE from "./three.module.js";
const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const sm = (t, a, d) => ease(cl((t - a) / d));
let V, R, SC, CAM, CV, W3, H3;
let TK, FG = [], AF, BOOM, HOSES = [], CLOUDS, FLOW, NIGHT = [], SUNL, HEM;
const NEON = { tk: 0x00E5FF, fg: 0x39FF14, af: 0xFFD400, hose: 0xFF3BD0 };

function mat(color, o = {}) {
  if (V === "B") return new THREE.MeshBasicMaterial({ color: o.glass ? 0x0a2a3a : 0x05070c, transparent: !!o.op, opacity: o.op ?? 1 });
  if (V === "C") return new THREE.MeshToonMaterial({ color, emissive: o.em ?? 0x000000, transparent: !!o.op, opacity: o.op ?? 1 });
  return new THREE.MeshStandardMaterial({ color, metalness: o.metal ?? .35, roughness: o.rough ?? .5, emissive: o.em ?? 0x000000, transparent: !!o.op, opacity: o.op ?? 1 });
}
function edges(g, col) {
  if (V !== "B") return g;
  const add = [];
  g.traverse(m => { if (m.isMesh && !m.userData.noEdge) add.push(m); });
  for (const m of add) { const l = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 28), new THREE.LineBasicMaterial({ color: col })); m.add(l); }
  return g;
}
function tube(r1, r2, len, m, seg = 20) { const g = new THREE.CylinderGeometry(r2, r1, len, seg); g.rotateZ(-PI / 2); return new THREE.Mesh(g, m); } // along +X, r1 at -X
function wing(root, tip, span, sweep, th, m) {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(-sweep, span); s.lineTo(-sweep - tip, span); s.lineTo(-root, 0); s.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }); g.rotateX(PI / 2); g.translate(0, th / 2, 0);
  return new THREE.Mesh(g, m);
}
function pair(mk) { const g = new THREE.Group(); const a = mk(1), b = mk(-1); g.add(a, b); return g; }
function mirrorZ(mesh) { const m = mesh.clone(); m.scale.z = -1; return m; }

// ---- models (nose along +X) ----
function tanker(body = 0x9AA3AD, belly = 0x7d8790) {
  const g = new THREE.Group(), m = mat(body), m2 = mat(belly), dk = mat(0x2a2f36);
  const f = tube(.36, .36, 5.2, m); g.add(f);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(.36, 24, 16), m); nose.scale.set(2.0, 1, 1); nose.position.x = 2.6; g.add(nose);
  const tail = tube(.36, .08, 1.6, m); tail.position.x = -3.4; tail.position.y = .1; g.add(tail);
  const cock = new THREE.Mesh(new THREE.BoxGeometry(.32, .08, .5), dk); cock.position.set(3.05, .18, 0); g.add(cock);
  const wr = wing(1.5, .45, 3.4, 1.5, .07, m); wr.position.set(.7, -.12, 0); g.add(wr, mirrorZ(wr));
  const hs = wing(.75, .3, 1.3, .7, .05, m); hs.position.set(-3.2, .15, 0); g.add(hs, mirrorZ(hs));
  const vs = new THREE.Shape(); vs.moveTo(0, 0); vs.lineTo(-.7, 1.25); vs.lineTo(-1.1, 1.25); vs.lineTo(-1.2, 0);
  const vg = new THREE.ExtrudeGeometry(vs, { depth: .06, bevelEnabled: false }); vg.translate(0, 0, -.03); const v = new THREE.Mesh(vg, m); v.position.set(-2.9, .25, 0); g.add(v);
  for (const z of [1.25, -1.25]) { const e = tube(.17, .15, .9, m2); e.position.set(.55, -.42, z); g.add(e); const p = new THREE.Mesh(new THREE.BoxGeometry(.4, .25, .05), m); p.position.set(.55, -.22, z); g.add(p); }
  // wing refuel pods
  g.userData.pods = [];
  for (const z of [2.3, -2.3]) { const p = tube(.1, .07, .7, m2); p.position.set(-.55, -.3, z); g.add(p); g.userData.pods.push(new THREE.Vector3(-.9, -.3, z)); }
  g.userData.tail = new THREE.Vector3(-3.6, -.25, 0);
  return edges(g, NEON.tk);
}
function fighter(body = 0x6F7D8C) {
  const g = new THREE.Group(), m = mat(body), gl = mat(0x1b3550, { glass: 1, metal: .8, rough: .15 });
  const f = tube(.16, .19, 1.7, m); g.add(f);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.19, .7, 20), m); nose.rotation.z = -PI / 2; nose.position.x = 1.2; g.add(nose);
  const can = new THREE.Mesh(new THREE.SphereGeometry(.15, 20, 12), gl); can.scale.set(2.2, .9, .8); can.position.set(.6, .15, 0); g.add(can);
  const wr = wing(1.0, .2, 1.0, .85, .04, m); wr.position.set(.25, -.02, .12); g.add(wr, mirrorZ(wr));
  const hs = wing(.4, .15, .55, .3, .03, m); hs.position.set(-.6, 0, .1); g.add(hs, mirrorZ(hs));
  for (const z of [.13, -.13]) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(-.35, .55); s.lineTo(-.55, .55); s.lineTo(-.6, 0); const vg = new THREE.ExtrudeGeometry(s, { depth: .025, bevelEnabled: false });
    const v = new THREE.Mesh(vg, m); v.position.set(-.35, .1, z); v.rotation.x = z > 0 ? -.25 : .25; g.add(v); }
  const ex = tube(.13, .13, .12, mat(0x222222)); ex.position.x = -.9; g.add(ex);
  // fuel port (receptacle) behind canopy
  const port = new THREE.Mesh(new THREE.CircleGeometry(.07, 20), new THREE.MeshBasicMaterial({ color: 0xFFD400 })); port.rotation.x = -PI / 2; port.position.set(.15, .2, 0); port.userData.noEdge = 1; g.add(port);
  g.userData.port = new THREE.Vector3(.15, .2, 0);
  // refuelling probe (right side of nose), shown for drogue
  const pr = tube(.025, .02, .7, mat(0x333a40)); pr.position.set(1.15, .14, .2); g.add(pr); g.userData.probeMesh = pr; g.userData.probe = new THREE.Vector3(1.5, .14, .2);
  // nav lights
  for (const [z, c] of [[1.12, 0x39FF14], [-1.12, 0xFF2020]]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), new THREE.MeshBasicMaterial({ color: c })); l.position.set(-.55, -.02, z); l.userData.noEdge = 1; g.add(l); NIGHT.push(l); }
  return edges(g, NEON.fg);
}
function jumbo() {
  const g = new THREE.Group(), w = mat(0xF2F2F0), b = mat(0x5D8CC9), dk = mat(0x23303d);
  const f = tube(.42, .42, 6.0, w); g.add(f);
  const bel = tube(.40, .40, 6.0, b); bel.scale.set(1, .55, 1.02); bel.position.y = -.17; g.add(bel);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(.42, 24, 16), w); nose.scale.set(1.9, 1, 1); nose.position.x = 3.0; g.add(nose);
  const hump = new THREE.Mesh(new THREE.SphereGeometry(.34, 24, 16), w); hump.scale.set(4.2, 1, 1); hump.position.set(2.0, .28, 0); g.add(hump);
  const cock = new THREE.Mesh(new THREE.BoxGeometry(.3, .07, .45), dk); cock.position.set(3.25, .32, 0); g.add(cock);
  const tail = tube(.42, .1, 1.8, w); tail.position.set(-3.9, .1, 0); g.add(tail);
  const wr = wing(1.8, .5, 4.0, 1.9, .08, w); wr.position.set(.8, -.18, 0); g.add(wr, mirrorZ(wr));
  const hs = wing(.9, .35, 1.6, .9, .05, w); hs.position.set(-3.7, .2, 0); g.add(hs, mirrorZ(hs));
  const vs = new THREE.Shape(); vs.moveTo(0, 0); vs.lineTo(-.9, 1.5); vs.lineTo(-1.35, 1.5); vs.lineTo(-1.45, 0); const vg = new THREE.ExtrudeGeometry(vs, { depth: .07, bevelEnabled: false }); vg.translate(0, 0, -.035);
  const v = new THREE.Mesh(vg, b); v.position.set(-3.3, .3, 0); g.add(v);
  for (const z of [1.3, 2.5, -1.3, -2.5]) { const e = tube(.17, .15, .85, mat(0xdadada)); e.position.set(.5 - Math.abs(z) * .35, -.45, z); g.add(e); }
  g.userData.port = new THREE.Vector3(2.6, .62, 0);
  return edges(g, NEON.af);
}
function boom() {
  const g = new THREE.Group(), m = mat(0xB8C0C8), m2 = mat(0x8a929a);
  const outer = tube(.08, .07, 2.4, m); outer.position.x = -1.2; g.add(outer);
  const inner = tube(.045, .045, 1.6, m2); g.add(inner); g.userData.inner = inner;
  const rv = []; for (const s of [1, -1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(.35, .02, .4), m); w.position.set(-1.9, 0, s * .25); w.rotation.x = s * .5; g.add(w); rv.push(w); }
  g.userData.rv = rv;
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshBasicMaterial({ color: 0xFFF2B0 })); lamp.position.set(-.3, -.08, 0); lamp.userData.noEdge = 1; g.add(lamp); NIGHT.push(lamp);
  return edges(g, NEON.tk);
}
function hose() {
  const g = new THREE.Group(), m = mat(0x30343a);
  const h = tube(.03, .03, 1, m, 8); g.add(h); g.userData.h = h;
  const bk = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(.28, .06, .45, 20, 1, true), V === "B" ? new THREE.MeshBasicMaterial({ color: NEON.hose, wireframe: true }) : mat(0xD8DCE0, { op: .85 }));
  cone.material.side = THREE.DoubleSide; cone.rotation.z = PI / 2; cone.userData.noEdge = 1; bk.add(cone);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.28, .025, 8, 24), mat(0xE8B931)); ring.rotation.y = PI / 2; ring.position.x = -.22; bk.add(ring);
  g.add(bk); g.userData.bk = bk;
  return edges(g, NEON.hose);
}
function setHose(hs, a, b) { // world-ish points in tanker space
  const d = new THREE.Vector3().subVectors(b, a), L = d.length();
  hs.position.copy(a); hs.userData.h.scale.set(L, 1, 1); hs.userData.h.position.set(-L / 2, 0, 0);
  hs.rotation.set(0, 0, 0); hs.quaternion.setFromUnitVectors(new THREE.Vector3(-1, 0, 0), d.clone().normalize());
  hs.userData.bk.position.set(-L - .05, 0, 0);
}
function clouds() {
  const g = new THREE.Group(); let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  if (V === "B") {
    const m = new THREE.MeshBasicMaterial({ color: 0x00E5FF, transparent: true, opacity: .35 });
    for (let i = 0; i < 70; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.5 + r() * 3, .02, .02), m); b.position.set(r() * 80 - 40, r() * 16 - 9, r() * 30 - 22); g.add(b); }
    const grid = new THREE.GridHelper(120, 60, 0x39FF14, 0x0d3a2a); grid.position.y = -9; g.add(grid); g.userData.grid = grid;
  } else {
    const m = V === "C" ? new THREE.MeshToonMaterial({ color: 0xFFE2C8, transparent: true, opacity: .6, depthWrite: false }) : new THREE.MeshStandardMaterial({ color: 0xDDE3EA, roughness: 1, transparent: true, opacity: .5, depthWrite: false });
    for (let i = 0; i < 26; i++) { const c = new THREE.Group(); const n = 4 + Math.floor(r() * 4);
      for (let k = 0; k < n; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.8 + r() * 1.2, 1), m); b.position.set(k * 1.2 - n * .6, r() * .5, r() * 1.5 - .75); b.scale.y = .6; c.add(b); }
      c.position.set(r() * 90 - 45, -15 - r() * 5, r() * 40 - 34); c.scale.setScalar(.7); g.add(c); }
  }
  return g;
}
function flow() { const g = new THREE.Group(); for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xFFD400 })); g.add(b); } return g; }

export function init(ver) {
  V = ver; W3 = V === "C" ? 360 : 1080; H3 = V === "C" ? 640 : 1920;
  CV = document.createElement("canvas"); CV.width = W3; CV.height = H3;
  R = new THREE.WebGLRenderer({ canvas: CV, antialias: V !== "C", alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(W3, H3, false); R.setClearColor(0x000000, 0); R.outputColorSpace = THREE.SRGBColorSpace;
  SC = new THREE.Scene(); CAM = new THREE.PerspectiveCamera(38, W3 / H3, .1, 300);
  HEM = new THREE.HemisphereLight(V === "C" ? 0xFFD9B0 : 0xDDE8FF, 0x2a2430, V === "C" ? 1.6 : 1.4); SC.add(HEM);
  SUNL = new THREE.DirectionalLight(V === "C" ? 0xFFB070 : 0xFFF0DD, V === "C" ? 2.4 : 2.6); SUNL.position.set(6, 10, 8); SC.add(SUNL);
  TK = tanker(); SC.add(TK);
  BOOM = boom(); TK.add(BOOM); BOOM.position.copy(TK.userData.tail);
  for (let i = 0; i < 3; i++) { const f = fighter(); SC.add(f); FG.push(f); const h = hose(); TK.add(h); HOSES.push(h); }
  AF = jumbo(); SC.add(AF);
  CLOUDS = clouds(); SC.add(CLOUDS);
  FLOW = flow(); TK.add(FLOW);
}
const V3 = (a, b, c) => new THREE.Vector3(a, b, c);
// boom: pivot at tanker tail, pointing back-down. ang = pitch below horizontal; ext = telescope 0..1
function setBoom(ang, ext, yaw = 0, t = 0) {
  BOOM.visible = true; BOOM.rotation.set(0, yaw, ang);
  BOOM.userData.inner.position.x = -1.6 - ext * 1.0;
  for (const [i, w] of BOOM.userData.rv.entries()) w.rotation.x = (i ? -1 : 1) * (.5 + .25 * Math.sin(t * 3.1 + i));
}
function tipWorld() { BOOM.updateMatrixWorld(true); const x = BOOM.userData.inner.position.x - .8; return BOOM.localToWorld(V3(x, 0, 0)); }
function placeAt(obj, localPt, target) { obj.updateMatrixWorld(true); const w = obj.localToWorld(localPt.clone()); obj.position.add(target.clone().sub(w)); }
let ZOOM = 1.2;
function cam(p, l) { CAM.position.copy(l.clone().add(p.clone().sub(l).multiplyScalar(ZOOM))); CAM.lookAt(l); }
function shot(t, a, b, p0, p1, l0, l1) { const k = ease(cl((t - a) / (b - a))); cam(p0.clone().lerp(p1, k), l0.clone().lerp(l1, k)); }

function reset() {
  TK.visible = true; TK.position.set(0, 0, 0); TK.rotation.set(0, 0, 0); BOOM.visible = false; AF.visible = false; FLOW.visible = false;
  for (const f of FG) { f.visible = false; f.rotation.set(0, 0, 0); f.userData.probeMesh.visible = false; }
  for (const h of HOSES) h.visible = false;
  SUNL.intensity = V === "C" ? 2.4 : 2.6; HEM.intensity = V === "C" ? 1.6 : 1.4;
}
function drogue(i, pod, len, t) { const h = HOSES[i]; h.visible = true; const sway = Math.sin(t * 1.7 + i) * .06; const a = pod.clone(), b = V3(pod.x - len, pod.y - len * .32 + sway, pod.z + sway * .5); setHose(h, a, b); return TK.localToWorld(b.clone().add(V3(-.05, 0, 0))); }

// t = global seconds, tb = body seconds (t - bs), hook: tb < 0
export function render(t, tb, n) {
  reset(); const f0 = FG[0]; let fade = 1; ZOOM = n === "hook" ? 1.15 : 1.25;
  const bob = (i) => V3(0, Math.sin(t * 1.3 + i) * .05, Math.sin(t * .9 + i) * .03);
  CLOUDS.position.x = -((t * 6) % 40) + 20; if (CLOUDS.userData.grid) CLOUDS.userData.grid.position.x = -((t * 6) % 2);
  if (n === "hook") { // fighter solo, close, low fuel wobble
    TK.visible = false; f0.visible = true; f0.position.set(0, 0, 0); f0.rotation.set(Math.sin(t * 2.2) * .12, 0, Math.sin(t * 1.4) * .05);
    shot(t, 0, 4, V3(3.2, .9, 3.4), V3(2.4, .6, 2.6), V3(0, .3, 0), V3(.1, .3, 0));
  } else if (n === "b1") {
    f0.visible = true; setBoom(.5, 0, 0, t);
    if (tb < 2.8) { f0.position.set(-9 + tb * 1.2, -3.2, 1.2).add(bob(0)); shot(tb, 0, 2.8, V3(-6, 2.5, 20), V3(-3, 1.5, 17), V3(-2, -1.2, 0), V3(-1.5, -1, 0)); }
    else if (tb < 6.4) { f0.position.set(-8, -3, 1.2).add(bob(0)); shot(tb, 2.8, 6.4, V3(5, -.5, 11), V3(2, .3, 12.5), V3(0, -.2, 0), V3(0, 0, 0)); }
    else { f0.position.set(-7.6, -2.8, 1.2).add(bob(0)); shot(tb, 6.4, 9.7, V3(3, -6.5, 8), V3(-3, -6, 9.5), V3(0, 0, 0), V3(-.5, -.3, 0)); }
  } else if (n === "b2") { // side by side, same speed
    setBoom(.5, 0, 0, t); f0.visible = true; f0.position.set(-6.4, -2.6, 0).add(bob(0));
    if (tb < 14.5) shot(tb, 9.7, 14.5, V3(-2.5, -1, 19), V3(-3.2, -.6, 17), V3(-3, -1.4, 0), V3(-3.2, -1.3, 0));
    else shot(tb, 14.5, 17.7, V3(-9, 1.5, 9), V3(-10, 2.2, 7.5), V3(-4, -1.4, 0), V3(-4.5, -1.6, 0));
  } else if (n === "b3") { // flying boom
    const ext = sm(tb, 18.2, 2.2), ang = .52; setBoom(ang, ext, Math.sin(t * 1.1) * .03 * (tb < 25.9 ? 1 : 0), t);
    f0.visible = true; const tip = tipWorld();
    const appr = sm(tb, 24.3, 3.2); placeAt(f0, f0.userData.port, tip); f0.position.add(V3(lerp(-1.4, 0, appr), lerp(-.9, 0, appr), 0));
    if (tb < 21.1) shot(tb, 17.7, 21.1, V3(-1.5, .8, 5.5), V3(-2.6, -.2, 6), V3(-3.6, -.6, 0), V3(-4.2, -1.2, 0));
    else if (tb < 25.9) shot(tb, 21.1, 25.9, V3(-6.8, -.8, 3.4), V3(-6.2, -.2, 4.0), V3(-5.0, -1.2, 0), V3(-5.0, -1.2, 0));
    else shot(tb, 25.9, 28.9, V3(-4.2, 1.2, 4.8), V3(-4.8, .9, 4.0), V3(-5.3, -1.3, 0), V3(-5.4, -1.4, 0));
  } else if (n === "b4") { // probe & drogue
    const len = lerp(.6, 3.2, sm(tb, 29.0, 2.2)); const pod = TK.userData.pods[1]; const bw = drogue(0, pod, len, t);
    f0.visible = true; f0.userData.probeMesh.visible = true; const appr = sm(tb, 33.8, 2.0);
    placeAt(f0, f0.userData.probe, bw); f0.position.add(V3(lerp(-2.2, 0, appr), lerp(-.5, 0, appr), 0)).add(bob(0).multiplyScalar(1 - appr));
    if (tb < 32.4) shot(tb, 29.0, 32.4, V3(1.5, 1.6, -9.5), V3(-1, 1, -9), V3(-2, -1, -2.2), V3(-3, -1.2, -2.3));
    else shot(tb, 32.4, 36.2, V3(-2.0, .3, -4.0), V3(-3.0, .1, -4.0), V3(-4.5, -1.3, -2.3), V3(-5.0, -1.4, -2.3));
  } else if (n === "b5") { // fuel flow via boom
    setBoom(.52, 1, 0, t); f0.visible = true; placeAt(f0, f0.userData.port, tipWorld());
    FLOW.visible = true; const piv = TK.userData.tail, tipL = TK.worldToLocal(tipWorld());
    FLOW.children.forEach((b, i) => { const k = ((t * .9 + i / 14) % 1); b.position.lerpVectors(piv, tipL, k); });
    if (tb < 39.5) shot(tb, 36.2, 39.5, V3(-3, -.5, 6), V3(-4, -.8, 5.2), V3(-4.2, -1.2, 0), V3(-4.8, -1.6, 0));
    else shot(tb, 39.5, 42.8, V3(-8.5, -.2, 4.5), V3(-8, .4, 5.5), V3(-5, -1.6, 0), V3(-4.6, -1.4, 0));
  } else if (n === "b6") { // three at once (2 wing pods + centre hose)
    const pts = [TK.userData.pods[0], TK.userData.tail, TK.userData.pods[1]];
    pts.forEach((p, i) => { const bw = drogue(i, p, i === 1 ? 2.6 : 3.0, t); const f = FG[i]; f.visible = true; f.userData.probeMesh.visible = true; const appr = sm(tb, 43.4 + i * .5, 1.6); placeAt(f, f.userData.probe, bw); f.position.add(V3(lerp(-2, 0, appr), 0, 0)); });
    if (tb < 46.3) shot(tb, 42.8, 46.3, V3(-15, 5, 0), V3(-14, 6, 3), V3(-3, -1.2, 0), V3(-3, -1.2, 0));
    else shot(tb, 46.3, 49.1, V3(-9, -4, 10), V3(-10, -3, 8), V3(-3.5, -1.2, 0), V3(-3.5, -1.2, 0));
  } else if (n === "b7") { // night
    setBoom(.52, 1, 0, t); f0.visible = true; placeAt(f0, f0.userData.port, tipWorld());
    SUNL.intensity = .25; HEM.intensity = V === "C" ? .5 : .35; CLOUDS.visible = false;
    shot(tb, 49.1, 51.9, V3(-2.8, .4, 6.2), V3(-3.6, .2, 5.6), V3(-4.4, -1.3, 0), V3(-4.6, -1.4, 0));
  } else if (n === "b8") { // Air Force One–style jet under tanker boom
    const ext = sm(tb, 52.4, 1.6); setBoom(.48, .25 + .75 * ext, 0, t); AF.visible = true; placeAt(AF, AF.userData.port, tipWorld()); AF.position.add(V3(-1.5 * (1 - sm(tb, 52.2, 2.5)), -.4 * (1 - ext), 0));
    if (tb < 55.4) shot(tb, 51.9, 55.4, V3(2, 1, 17), V3(-1, .5, 16), V3(-3.5, -1.8, 0), V3(-4, -2.0, 0));
    else shot(tb, 55.4, 59.4, V3(-12, -6, 12), V3(-14, -4, 9), V3(-4.5, -2, 0), V3(-4.5, -2, 0));
  } else { // b9 end: tanker departs, fade
    setBoom(.5, 0, 0, t); TK.position.x = (tb - 59.4) * 1.5; shot(tb, 59.4, 64, V3(-6, 3, 18), V3(-8, 4, 22), V3(0, 0, 0), V3(2, 0, 0)); fade = 1 - sm(tb, 59.4, 1.0) * .85;
  }
  CLOUDS.visible = n !== "b7";
  R.render(SC, CAM);
  return { cv: CV, fade, night: n === "b7" };
}
