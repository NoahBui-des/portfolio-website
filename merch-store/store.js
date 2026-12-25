import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const $ = s => document.querySelector(s), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const canvas = $("#scene"), video = $("#loop");

/* ---------- camera path (metres, in Blender's axes: x right, y into the store, z up) ---------- */
// Every stop: the point it looks at, and how much of the store must fit on screen.
const X = [-1.98333, -.99167, 0, .99167, 1.98333];
const STOPS = [
  { hero: true },
  { shelf: 0, x: X[0], z: 2.41, w: 1.06, h: 1.74 },
  { shelf: 1, x: X[1], z: 2.41, w: 1.06, h: 1.74 },
  { shelf: 2, x: X[2], z: 2.41, w: 1.06, h: 1.74 },
  { shelf: 2, x: X[2], z: .93, y: -.34, w: .62, h: .52, pitch: -.26 },
  { shelf: 3, x: X[3], z: 2.41, w: 1.06, h: 1.74 },
  { shelf: 3, x: X[3] + .06, z: .86, y: -.42, w: .85, h: .86, pitch: -.62 },
  { shelf: 4, x: X[4], z: 2.36, w: 1.08, h: 1.86 },
  { shelf: 4, x: X[4], z: 1.12, y: -.45, w: 1.08, h: 1.0, pitch: -.16 },
  { hero: true, end: true }
];
const LAST = STOPS.length - 1;
let W = 1, H = 1, tall = false;
// The hero view repeats the exact lens the loop was rendered with, cropped the way object-fit: cover crops it.
function pose(s) {
  const a = W / H;
  if (s.hero) {
    const va = tall ? 9 / 16 : 16 / 9, hx = tall ? .385 : 18 / 26, c = tall ? .085 * 2 * .385 : .158 * 36 / 26;
    const ty = a > va ? hx / a : hx / va;
    return { x: 0, y: -9.2, z: .62, ty, c, p: 0 };
  }
  const ty = .34, low = W < 700 ? .16 : .1, d = Math.max(s.h / 2 / ty / (1 - low), s.w / 2 / (ty * a)), p = s.pitch || 0, y0 = s.y ?? -.05;
  // on phones the shelf name sits under the picture, so the view moves up a little
  return { x: s.x, y: y0 - d * Math.cos(p), z: s.z - d * Math.sin(p) - ty * d * low * .6, ty, c: 0, p };
}
const mix = (A, B, t) => Object.fromEntries(Object.keys(A).map(k => [k, k === "ty" ? A.ty * (B.ty / A.ty) ** t : lerp(A[k], B[k], t)]));
function view(p) {
  p = clamp(p, 0, LAST);
  const i = Math.min(Math.floor(p), LAST - 1), hero = !i || i === LAST - 1, f = p - i, t = smooth(hero ? .04 : .2, hero ? .96 : .8, f);
  const v = mix(pose(STOPS[i]), pose(STOPS[i + 1]), t);
  return { v, away: i === 0 ? t : i === LAST - 1 ? 1 - t : 1 };
}
const camera = new THREE.PerspectiveCamera(), root = new THREE.Group(); root.rotation.x = -Math.PI / 2;
function aim(cam, v) {
  const n = .05, f = 120, t = (v.ty + v.c) * n, b = (v.c - v.ty) * n, r = v.ty * W / H * n;
  cam.projectionMatrix.makePerspective(-r, r, t, b, n, f); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  cam.position.set(v.x, v.z, -v.y); cam.rotation.set(v.p, 0, 0); cam.updateMatrixWorld();
}

/* ---------- loading ---------- */
const base = new URL("./", import.meta.url), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene(); scene.background = new THREE.Color("#5d8236"); scene.add(root);
let done = 0, total = 1, ready = false;
const say = () => { $("#load").textContent = ready ? "" : `Opening the store… ${Math.round(100 * done / total)}%`; };
const texLoader = new THREE.TextureLoader(), texs = {};
function tex(name, onmap) {
  return texs[name] ??= (total++, new Promise(ok => texLoader.load(new URL(name + ".webp", base).href, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; onmap?.(t); done++; say(); ok(t); }, undefined, () => { done++; ok(null); })));
}
function canvasTex(w, h, draw) { const c = Object.assign(document.createElement("canvas"), { width: w, height: h }); draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; return t; }

// models.json is the packed model data, gzipped, as base64 text (in pieces), because plain binary files do not reach visitors on a public link
function unpack(parts) {
  const bins = parts.map(atob), out = new Uint8Array(bins.reduce((n, b) => n + b.length, 0)); let o = 0;
  for (const b of bins) for (let i = 0; i < b.length; i++) out[o++] = b.charCodeAt(i);
  return new Response(new Blob([out]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}
// It holds the models, store.json says where each one starts. Positions, normals and UVs are packed as small integers.
function geometry(m, buf) {
  const g = new THREE.BufferGeometry(), at = (A, o, n, k, norm = true) => new THREE.BufferAttribute(new A(buf, o, n * k), k, norm);
  g.setAttribute("position", at(Uint16Array, m.p, m.n, 4)); g.setAttribute("normal", at(Int8Array, m.nr, m.n, 4)); g.setAttribute("uv", at(Uint16Array, m.uv, m.n, 2)); g.setAttribute("color", at(Uint8Array, m.c, m.n, 4));
  if (m.uv2 !== undefined) g.setAttribute("uv1", at(Uint16Array, m.uv2, m.n, 2));
  // unpack to plain numbers: simple, and still only a few megabytes
  const p = new Float32Array(m.n * 3), n = new Float32Array(m.n * 3), u = new Float32Array(m.n * 2), c = new Float32Array(m.n * 3), P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array, C = g.attributes.color.array, lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
  for (let i = 0; i < m.n; i++) { for (let k = 0; k < 3; k++) { p[i * 3 + k] = m.lo[k] + P[i * 4 + k] / 65535 * m.s[k]; n[i * 3 + k] = N[i * 4 + k] / 127; c[i * 3 + k] = lin(C[i * 4 + k]); } for (let k = 0; k < 2; k++) u[i * 2 + k] = m.ulo[k] + U[i * 2 + k] / 65535 * m.us[k]; }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  g.setIndex(new THREE.BufferAttribute(m.i32 ? new Uint32Array(buf, m.i, m.idx) : new Uint16Array(buf, m.i, m.idx), 1)); g.computeBoundingBox(); return g;
}
// Woolly bumps for the plush. They follow the surface from every direction, so they never stretch.
// `soft` is the same art without the pen line around the edge: the line fades as the horse turns, so the sides stay plain.
function woolly(m, soft) {
  m.bumpMap = fuzz; m.bumpScale = .5;
  m.customProgramCacheKey = () => soft ? "plush" : "cloth";
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vFlat, vAt, vEye;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvFlat = normal; vAt = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position;");
    if (soft) {
      s.uniforms.soft = { value: soft };
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D soft; varying vec3 vEye;").replace("#include <map_fragment>", `vec4 art = texture2D(map, vMapUv);
	float side = 1. - smoothstep(.62, .9, abs(normalize(vEye).y));
	diffuseColor.rgb *= mix(art.rgb, texture2D(soft, vMapUv).rgb, clamp((1. - art.a) * 2., 0., 1.) * side);`);
    }
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vFlat, vAt;")
      .replace("#include <bumpmap_pars_fragment>", THREE.ShaderChunk.bumpmap_pars_fragment.replace(/vec2 dHdxy_fwd\(\) \{[\s\S]*?\n\t\}/, `float wool(vec3 p) { vec3 w = abs(normalize(vFlat)); w *= w; w /= w.x + w.y + w.z; p *= 27.; return texture2D(bumpMap, p.xz).x * w.y + texture2D(bumpMap, p.yz).x * w.x + texture2D(bumpMap, p.xy).x * w.z; }
	vec2 dHdxy_fwd() { float h = wool(vAt); return bumpScale * vec2(wool(vAt + dFdx(vAt)) - h, wool(vAt + dFdy(vAt)) - h); }`));
  };
}
const LM = Math.PI * 1.6, mats = {};
const fuzz = canvasTex(128, 128, (g, w) => { const d = g.createImageData(w, w); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 90 + Math.random() * 165; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); });
async function material(kind) {
  if (mats[kind]) return mats[kind];
  let m; const [a, b] = kind.split(":");
  if (a === "struct") {
    const lightMap = await tex("lightmap", t => { t.channel = 1; }), o = { vertexColors: true, lightMap, lightMapIntensity: LM };
    if (b === "peg") { o.map = canvasTex(64, 64, (g, w) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, w); g.fillStyle = "#1b1b1b"; g.beginPath(); g.arc(w / 2, w / 2, w * .14, 0, 7); g.fill(); }); o.map.repeat.set(20, 20); o.map.offset.set(.5 - (X[1] * 20) % 1, 0); }
    if (b === "stripe") { o.map = canvasTex(256, 4, (g, w, h) => { g.fillStyle = "#fefac6"; g.fillRect(0, 0, w, h); g.fillStyle = "#f4b6c5"; g.fillRect(0, 0, w / 2, h); }); o.map.repeat.set(1 / .52, 1); o.map.offset.set(.25, 0); }
    if (b === "banner") { delete o.lightMap; delete o.lightMapIntensity; o.map = await tex("berry-banner", t => { t.wrapT = THREE.RepeatWrapping; t.offset.y = .5; }); }
    if (b === "emit") { delete o.lightMap; delete o.lightMapIntensity; }
    m = new THREE.MeshBasicMaterial(o);
  } else if (a === "tex") {
    const plush = b.startsWith("plush"), cloth = b.startsWith("bandana") || b === "lanyard_strap", map = await tex(b, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; });
    m = new THREE.MeshStandardMaterial({ map, roughness: plush ? 1 : cloth ? .85 : b === "phonecase" || b === "lanyard_cardsleeve" ? .4 : .65, side: cloth ? THREE.DoubleSide : THREE.FrontSide });
    if (plush) woolly(m, await tex(b + "_soft"));
  } else if (a === "cloth") { m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }); woolly(m); }
  else if (a === "metal") m = new THREE.MeshStandardMaterial({ color: 0xc8cbd0, metalness: 1, roughness: .28 });
  else if (a === "clear") m = new THREE.MeshStandardMaterial({ color: 0xe6f2ff, roughness: .08, transparent: true, opacity: .16, depthWrite: false });
  else m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 });
  return mats[kind] = m;
}
// a tiny sky-and-meadow room, only used for reflections and soft light on the items
function surroundings(r) {
  const s = new THREE.Scene(), g = new THREE.SphereGeometry(5, 24, 16), c = new Float32Array(g.attributes.position.count * 3), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 5, k = y > 0 ? [lerp(1.05, .62, y), lerp(1.05, .8, y), lerp(1, 1.1, y)] : [.42, .46, .28]; c.set(k, i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const lamp = new THREE.Mesh(new THREE.PlaneGeometry(3, 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 6.4, 5.4), side: THREE.DoubleSide })); lamp.position.set(-2.4, 3, 2.6); lamp.lookAt(0, 0, 0); s.add(lamp);
  const pm = new THREE.PMREMGenerator(r), t = pm.fromScene(s, .03).texture; pm.dispose(); return t;
}

const picks = []; // every item on display
const protos = {};
async function build() {
  say();
  const [man, buf] = await Promise.all([fetch(new URL("store.json", base)).then(r => r.json()), fetch(new URL("models.json", base)).then(r => r.json()).then(unpack)]); done++; say();
  const geo = man.meshes.map(m => geometry(m, buf)), mesh = async i => { const me = new THREE.Mesh(geo[i], await material(man.meshes[i].mat)); if (man.meshes[i].mat === "clear") me.renderOrder = 2; return me; };
  await Promise.all(man.meshes.map(m => material(m.mat)));
  for (const i of [...Object.values(man.struct), ...man.hooks, ...man.acrylic]) { const m = await mesh(i); m.matrixAutoUpdate = false; root.add(m); }
  for (const it of man.items) {
    const ms = await Promise.all(it.meshes.map(mesh)), box = new THREE.Box3(); ms.forEach(m => box.union(m.geometry.boundingBox)); protos[it.key] = { ms, box };
    for (const at of it.at) {
      const home = new THREE.Group(), g = new THREE.Group();
      if (at.m) { new THREE.Matrix4().fromArray(at.m).decompose(home.position, home.quaternion, home.scale); } else home.position.fromArray(at.p);
      ms.forEach(m => { const k = m.clone(); g.add(k); }); home.add(g); root.add(home); home.updateMatrixWorld();
      picks.push({ key: it.key, g, home, box: box.clone().expandByScalar(.008), h: 0, to: 0, inv: home.quaternion.clone().invert() });
    }
  }
  // scenery behind the store, and the grass in front of its base
  const [back, front] = await Promise.all([tex("plate_back"), tex("plate_front")]);
  const plate = (t, y, alpha) => { const d = y + 9.2, m = new THREE.Mesh(new THREE.PlaneGeometry(2 * d, 2 * d * .68833), new THREE.MeshBasicMaterial({ map: t, transparent: alpha, depthWrite: !alpha })); m.position.set(0, y, .62 + d * .0685); m.rotation.x = Math.PI / 2; root.add(m); return m; };
  // a patch of painted meadow at the foot of the counter, seen in the close-ups on tall screens
  const lawn = canvasTex(512, 512, (g, w) => {
    g.fillStyle = "#5d8236"; g.fillRect(0, 0, w, w); g.lineCap = "round";
    for (let i = 0; i < 5200; i++) { const x = Math.random() * w, y = Math.random() * w, l = 14 + Math.random() * 26, k = Math.random(); g.strokeStyle = `hsl(${82 + k * 22} ${38 + k * 16}% ${24 + Math.random() * 26}%)`; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 3, y - l * .6, x + (Math.random() - .3) * 16, y - l); g.stroke(); }
    for (let i = 0; i < 90; i++) { const x = 12 + Math.random() * (w - 24), y = 12 + Math.random() * (w - 24), r = 2.5 + Math.random() * 2.5; g.fillStyle = ["#d9507f", "#3e63d4", "#fff79a", "#ffffff", "#f07a3c", "#f4b6c5"][i % 6]; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.257) * r, y + Math.sin(k * 1.257) * r, r * .72, 0, 7); g.fill(); } g.fillStyle = "#ffe14d"; g.beginPath(); g.arc(x, y, r * .55, 0, 7); g.fill(); }
  });
  lawn.repeat.set(12, 5); ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), new THREE.MeshBasicMaterial({ map: lawn, transparent: true, depthWrite: false })); ground.position.set(0, -2.6, .01); ground.renderOrder = -1; root.add(ground);
  plate(back, 32, false); grass = plate(front, -.9, true); grass.renderOrder = 3;
  scene.environment = surroundings(renderer); scene.environmentIntensity = .62;
  const sun = new THREE.DirectionalLight(0xffeccb, 1.7); sun.position.set(-.74, .62, .75); scene.add(sun);
  texs.fine = 0; renderer.compile(scene, camera);
  for (const t of await Promise.all(Object.values(texs))) if (t) renderer.initTexture(t);
  ready = true; say(); wake();
}
let grass, ground;

/* ---------- scroll, hover and drawing (only draws when something moves) ---------- */
const VH = 1.15; let pos = 0, goal = 0, near = false, over = null, mx = 0, my = 0, px = 0, py = 0, running = false, last = 0, shelf = -1, open = null;
const unit = () => innerHeight * VH;
function size() {
  W = innerWidth; H = innerHeight; const t = W / H < .8; if (t !== tall || !video.src) { tall = t; video.src = new URL(tall ? "loop-phone.mp4" : "loop.mp4", base).href; video.poster = new URL(tall ? "loop-phone.webp" : "loop.webp", base).href; video.play().catch(() => { }); }
  renderer.setPixelRatio(Math.min(devicePixelRatio, W < 700 ? 2 : 1.75)); renderer.setSize(W, H, false);
  $("#track").style.height = LAST * unit() + H + "px"; read(); wake();
}
function read() { goal = clamp(scrollY / unit(), 0, LAST); }
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), hit = new THREE.Vector3(), R2 = new THREE.Ray(), M4 = new THREE.Matrix4();
function pick(x, y) {
  if (!ready || view(pos).away < .75) return null;
  v2.set(x / W * 2 - 1, 1 - y / H * 2); ray.ray.origin.copy(camera.position); ray.ray.direction.set(v2.x, v2.y, .5).unproject(camera).sub(camera.position).normalize();
  let best = null, d = 1e9;
  for (const p of picks) { R2.copy(ray.ray).applyMatrix4(M4.copy(p.home.matrixWorld).invert()); if (R2.intersectBox(p.box, hit)) { const k = hit.applyMatrix4(p.home.matrixWorld).distanceTo(camera.position); if (k < d) { d = k; best = p; } } }
  return best;
}
function setOver(p) {
  if (p === over) return; if (over) over.to = 0; over = p; if (p) p.to = 1;
  document.body.classList.toggle("pointer", !!p); $("#tag").style.opacity = p ? 1 : 0; if (p) $("#tag").textContent = ITEMS[p.key][0];
  document.querySelectorAll("#chips button").forEach(b => b.classList.toggle("on", !!p && b.dataset.k === p.key)); wake();
}
const Vv = new THREE.Vector3();
function project(cam, x, y, z) { Vv.set(x, z, -y).project(cam); return [(Vv.x + 1) / 2 * W, (1 - Vv.y) / 2 * H]; }
const heroCam = new THREE.PerspectiveCamera();
function draw(dt, now) {
  pos = calm ? goal : lerp(pos, goal, 1 - Math.exp(-dt * 7)); if (Math.abs(pos - goal) < .0004) pos = goal;
  px = lerp(px, mx, 1 - Math.exp(-dt * 5)); py = lerp(py, my, 1 - Math.exp(-dt * 5));
  const { v, away } = view(ready ? pos : Math.min(pos, .12)), sway = smooth(.5, 1, away) * (calm ? 0 : 1);
  v.x += px * .10 * sway; v.z -= py * .05 * sway; aim(camera, v);
  // keep the loop glued to the front of the store while the camera starts moving, then hand over to the 3D store
  const fade = ready ? 1 - smooth(.10, .30, away) : 1;
  if (fade > 0) {
    aim(heroCam, pose(STOPS[0])); const a = project(heroCam, -2.5, -.35, 0), b = project(heroCam, 2.5, -.35, 4), c = project(camera, -2.5, -.35, 0), d = project(camera, 2.5, -.35, 4), k = (d[0] - c[0]) / (b[0] - a[0]);
    video.style.transform = `translate(${c[0] - a[0] * k}px,${c[1] - a[1] * k}px) scale(${k})`; if (video.paused && !document.hidden) video.play().catch(() => { });
  } else if (!video.paused) video.pause();
  video.style.opacity = fade; video.style.visibility = fade ? "visible" : "hidden";
  let moving = pos !== goal || Math.abs(px - mx) + Math.abs(py - my) > .002;
  for (const p of picks) {
    if (p.h === p.to && !p.h) continue;
    p.h = Math.abs(p.h - p.to) < .003 ? p.to : lerp(p.h, p.to, 1 - Math.exp(-dt * 11)); const e = p.h;
    // lift towards the visitor, grow a little and swing
    Vv.set(0, -.07 * e, .012 * e).applyQuaternion(p.inv); p.g.position.copy(Vv); p.g.scale.setScalar(1 + .13 * e);
    Vv.set(0, 0, 1).applyQuaternion(p.inv); p.g.quaternion.setFromAxisAngle(Vv, calm ? 0 : Math.sin(now * .0042) * .16 * e); moving = true;
  }
  if (grass) { grass.material.opacity = 1 - smooth(.35, .7, away); grass.visible = grass.material.opacity > 0; }
  if (ground) { ground.material.opacity = smooth(.4, .75, away); ground.visible = ground.material.opacity > 0; }
  if (ready && fade < 1) renderer.render(scene, camera);
  labels(away); if (over) { const q = Vv.setFromMatrixPosition(over.home.matrixWorld), z = over.box.max.z; q.y += Math.min(z, .3); q.project(camera); const w = $("#tag").offsetWidth; $("#tag").style.transform = `translate(${clamp((q.x + 1) / 2 * W - w / 2, 8, W - w - 8)}px,${Math.max(70, (1 - q.y) / 2 * H - 62)}px)`; }
  return moving;
}
function labels(away) {
  const i = Math.round(pos), s = away > .62 ? STOPS[clamp(i, 1, LAST - 1)].shelf : -1;
  $("#intro").style.opacity = pos < 2 ? 1 - smooth(.05, .25, pos) : 0; const e = pos > LAST - .16; if ($("#end").hidden === e) $("#end").hidden = !e;
  if (s === shelf) return; shelf = s; $("#hud").hidden = $("#dots").hidden = s < 0; if (s < 0) return setOver(null);
  const h = SHELVES[s]; Object.assign($("#shelf").style, { background: h.color, color: h.ink }); $("#shelf").textContent = h.name;
  $("#chips").innerHTML = h.items.map(k => `<button data-k="${k}">${ITEMS[k][0]}</button>`).join(""); $("#chips").scrollLeft = 0;
  document.querySelectorAll("#dots button").forEach((b, j) => b.classList.toggle("on", j === s));
}
function wake() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); } }
function tick(now) { const dt = clamp((now - last) / 1000, 0, .05); last = now; if (open) { running = false; return; } if (draw(dt, now)) requestAnimationFrame(tick); else running = false; }

const goStop = i => scrollTo({ top: i * unit(), behavior: calm ? "auto" : "smooth" });
$("#dots").innerHTML = SHELVES.map(s => `<button aria-label="${s.name}" title="${s.name}" style="--c:${s.color}"><i></i></button>`).join("");
$("#dots").onclick = e => { const b = e.target.closest("button"); if (b) goStop(STOPS.findIndex(s => s.shelf === [...$("#dots").children].indexOf(b))); };
$("#again").onclick = () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
if (HOME_LINK) $("#back").href = HOME_LINK; else $("#back").hidden = true;
addEventListener("scroll", () => { read(); wake(); }, { passive: true }); addEventListener("resize", size);
addEventListener("pointermove", e => { if (open || e.pointerType === "touch") return; mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; const ui = e.target.closest("button,a"); if (!ui) setOver(pick(e.clientX, e.clientY)); wake(); }, { passive: true });
addEventListener("click", e => { if (open || e.target.closest("button,a,#pop")) return; const p = pick(e.clientX, e.clientY); if (p) show(p.key); });
$("#chips").addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(b.dataset.k, b); });
const chipOver = e => { const b = e.target.closest?.("button"); setOver(b ? picks.find(p => p.key === b.dataset.k) : null); };
$("#chips").addEventListener("pointerover", e => { if (e.pointerType !== "touch") chipOver(e); }); $("#chips").addEventListener("pointerleave", () => setOver(null));
$("#chips").addEventListener("focusin", chipOver); $("#chips").addEventListener("focusout", () => setOver(null));

/* ---------- pop-up: one item, big, in its own little scene ---------- */
let R3, S3, C3, holder, spin = 0, tilt = 0, sv = 0, drag = null, t0 = 0, from = null;
function setup3() {
  R3 = new THREE.WebGLRenderer({ canvas: $("#model"), antialias: true, alpha: true }); R3.toneMapping = THREE.NoToneMapping; S3 = new THREE.Scene(); C3 = new THREE.PerspectiveCamera(26, 1, .1, 50); C3.position.z = 5;
  S3.environment = surroundings(R3); S3.environmentIntensity = .92; const k = new THREE.DirectionalLight(0xfff1dc, 1.75); k.position.set(-2, 3, 4); S3.add(k); const r = new THREE.DirectionalLight(0xffffff, .5); r.position.set(3, 1, -3); S3.add(r); holder = new THREE.Group(); S3.add(holder);
}
/* ---------- the calendar: 26 pages that turn over the rings ---------- */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], PAGES = 26;
const pageName = n => n === 1 ? "Cover" : n === PAGES ? "Last page" : n === 24 ? "December pattern" : MONTHS[(n - (n % 2 ? 3 : 2)) / 2] + (n % 2 ? "" : " drawing");
// Measured from the 3D model: the middle of the rings, the direction the page hangs in, and the side it faces.
const RING = [.0124, .131], DOWN = [-.1738, -.9848], FACE = [-.9848, .1738], PW = .394, PH = .286, ROWS = 20;
const cal = { n: 1, want: 1, turn: null, mats: null, base: null, leaf: null, back: null };
function calMats() {
  if (cal.mats) return;
  cal.mats = Array.from({ length: PAGES }, () => new THREE.MeshBasicMaterial({ color: 0xfffdf2 })) /* unlit, so the drawings keep their exact colours */;
  const jobs = cal.mats.map((m, i) => () => new Promise(ok => texLoader.load(new URL(i ? `calendar_${String(i + 1).padStart(2, "0")}.webp` : "calendar_front.webp", base).href, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; m.map = t; m.color.set(0xffffff); m.needsUpdate = true; ok(); }, undefined, ok)));
  const run = async () => { while (jobs.length) await jobs.shift()(); }; for (let i = 0; i < 4; i++) run();
  const g = new THREE.BufferGeometry(), uv = [], ix = [];
  for (let r = 0; r <= ROWS; r++) { uv.push(0, 1 - r / ROWS, 1, 1 - r / ROWS); if (r < ROWS) { const a = r * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array((ROWS + 1) * 6), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array((ROWS + 1) * 6), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
  cal.leaf = new THREE.Mesh(g, cal.mats[0]); cal.back = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.BackSide })); cal.leaf.frustumCulled = cal.back.frustumCulled = false;
}
// t runs from 0 (page hanging in front) to 1 (page tucked behind); the free edge trails a little, so the paper bends
function bend(t, dir) {
  const g = cal.leaf.geometry, P = g.attributes.position, N = g.attributes.normal, A = t * 2 * Math.PI, lag = Math.sin(Math.PI * t) * 1.05 * dir, off = lerp(.0106, -.0088, t), dir2 = (a, b, c) => a[c] * Math.cos(b) + (a === DOWN ? FACE[c] : -DOWN[c]) * Math.sin(b);
  let y = RING[0] + dir2(FACE, A, 0) * off - dir2(DOWN, A, 0) * .005, z = RING[1] + dir2(FACE, A, 1) * off - dir2(DOWN, A, 1) * .005;
  for (let r = 0; r <= ROWS; r++) {
    const a = clamp(A - lag * (r / ROWS) ** 1.3, 0, 2 * Math.PI), ny = dir2(FACE, a, 0), nz = dir2(FACE, a, 1);
    P.setXYZ(r * 2, -PW / 2, y, z); P.setXYZ(r * 2 + 1, PW / 2, y, z); N.setXYZ(r * 2, 0, ny, nz); N.setXYZ(r * 2 + 1, 0, ny, nz);
    y += dir2(DOWN, a, 0) * PH / ROWS; z += dir2(DOWN, a, 1) * PH / ROWS;
  }
  P.needsUpdate = N.needsUpdate = true; cal.back.material.color.set(0xfffdf2).multiplyScalar(lerp(.66, .97, smooth(.1, .55, t)));
}
function calText() { const n = cal.want; $("#page").innerHTML = `${pageName(n)}<small>Page ${n} of ${PAGES}</small>`; $("#pageback").disabled = n === 1; $("#pagenext").disabled = n === PAGES; }
function flip(d) { cal.want = clamp(cal.want + d, 1, PAGES); calText(); }
function turnPages(now) {
  if (!cal.turn) {
    if (cal.n === cal.want) return; const dir = Math.sign(cal.want - cal.n);
    if (calm) { cal.n = cal.want; cal.base.material = cal.mats[cal.n - 1]; return; }
    cal.turn = { dir, t0: now, top: dir > 0 ? cal.n : cal.n - 1 }; cal.leaf.material = cal.mats[cal.turn.top - 1]; if (dir > 0) cal.base.material = cal.mats[cal.n];
    cal.leaf.visible = cal.back.visible = true;
  }
  const T = cal.turn, e = clamp((now - T.t0) / (Math.abs(cal.want - cal.n) > 1 ? 300 : 850)), s = e * e * (3 - 2 * e); bend(T.dir > 0 ? s : 1 - s, T.dir);
  if (e >= 1) { cal.n += T.dir; cal.turn = null; cal.base.material = cal.mats[cal.n - 1]; cal.leaf.visible = cal.back.visible = false; }
}
$("#pagenext").onclick = () => flip(1); $("#pageback").onclick = () => flip(-1);
let rolled = 0, rolledAt = 0;
$("#pop").addEventListener("wheel", e => { if (open !== "calendar") return; const n = performance.now(); if (n - rolledAt > 250) rolled = 0; rolledAt = n; rolled += e.deltaY; if (Math.abs(rolled) > 90) { flip(Math.sign(rolled)); rolled = -Math.sign(rolled) * 160; } }, { passive: true });

function show(key, btn) {
  if (!ready) return; if (!R3) setup3(); if (!open) from = btn || document.activeElement; setOver(null); const again = open === key; open = key; const paper = key === "calendar"; $("#flip").hidden = !paper; $("#pop").classList.toggle("paper", paper); $("#words .hint").textContent = paper ? "Tap the page to turn it, or drag to spin it around" : "Drag to spin it around";
  const first = $("#pop").hidden; $("#pop").hidden = false; document.body.classList.add("popped"); document.documentElement.style.overflow = "hidden";
  $("#pt").textContent = ITEMS[key][0]; $("#pd").textContent = ITEMS[key][1]; if (first) $("#close").focus({ preventScroll: true });
  holder.clear(); const { ms, box } = protos[key], g = new THREE.Group(), s = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3()), flat = key === "puzzleplayed";
  ms.forEach(m => { const k = m.clone(); k.position.copy(c).negate(); g.add(k); if (paper && k.material.map) cal.base = k; });
  if (paper) { calMats(); if (!again) cal.n = cal.want = 1; cal.turn = null; cal.base.material = cal.mats[cal.n - 1]; for (const l of [cal.leaf, cal.back]) { l.position.copy(c).negate(); l.visible = false; g.add(l); } calText(); }
  g.rotation.x = flat ? 0 : -Math.PI / 2; const w = Math.max(s.x, flat ? 0 : s.y), h = flat ? s.y : s.z;
  const pw = $("#pop").clientWidth, ph = $("#pop").clientHeight, words = $("#words").offsetHeight + ph * .07, room = ph - words - 40; R3.setPixelRatio(Math.min(devicePixelRatio, 2)); R3.setSize(pw, ph, false); C3.aspect = pw / ph;
  C3.clearViewOffset(); C3.setViewOffset(pw, ph, 0, (words - 24) / 2, pw, ph); C3.updateProjectionMatrix(); const vis = 2 * 5 * Math.tan(13 * Math.PI / 180), k = Math.min(vis * room / ph / h * (paper ? .8 : .9), vis * pw / ph * (pw < 700 ? .8 : .62) / w); g.scale.setScalar(k); holder.add(g);
  spin = calm ? -.35 : -2.6; tilt = .08; sv = 0; drag = null; t0 = performance.now(); if (first) requestAnimationFrame(tick3);
}
let l3 = 0;
function tick3(now) {
  if (!open) return; const dt = clamp((now - l3) / 1000 || .016, 0, .05); l3 = now; const e = clamp((now - t0) / 700), pop = calm ? 1 : 1 + 2.2 * (e - 1) ** 3 + 1.2 * (e - 1) ** 2;
  if (!drag) { spin += sv * dt; sv *= Math.exp(-dt * 2.2); if (!calm) { const rest = Math.round(spin / (2 * Math.PI)) * 2 * Math.PI + Math.sin((now - t0) * .0009) * .5; if (Math.abs(sv) < .5) spin = lerp(spin, rest, 1 - Math.exp(-dt * 2.4)); } tilt = lerp(tilt, .08, 1 - Math.exp(-dt * 2)); }
  if (open === "calendar") turnPages(now);
  holder.rotation.set(tilt, spin, 0); holder.scale.setScalar(Math.max(.01, pop)); holder.position.y = calm ? 0 : Math.sin(now * .0016) * .02; R3.render(S3, C3); requestAnimationFrame(tick3);
}
function hide() { if (!open) return; open = null; $("#pop").hidden = true; document.body.classList.remove("popped"); document.documentElement.style.overflow = ""; from?.isConnected && from.focus?.({ preventScroll: true }); wake(); }
const step = d => { const l = SHELVES.find(s => s.items.includes(open)).items; show(l[(l.indexOf(open) + d + l.length) % l.length]); };
$("#close").onclick = hide; $("#prev").onclick = () => step(-1); $("#next").onclick = () => step(1);
addEventListener("keydown", e => { if (!open) return; if (e.key === "Escape") hide(); else if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); else if (e.key === "Tab") { const b = [...$("#pop").querySelectorAll("button:not(:disabled)")].filter(x => x.offsetParent), i = b.indexOf(document.activeElement); e.preventDefault(); b[(Math.max(i, 0) + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus(); } else if (open === "calendar" && /^(ArrowDown|PageDown|ArrowUp|PageUp)$/.test(e.key)) { e.preventDefault(); flip(/Down/.test(e.key) ? 1 : -1); } });
const md = $("#model"); let moved = 0, start = [0, 0];
md.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY]; start = [e.clientX, e.clientY]; moved = 0; md.setPointerCapture(e.pointerId); });
md.addEventListener("pointermove", e => { if (!drag) return; const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; moved += Math.abs(dx) + Math.abs(dy); spin += dx * .009; if (open !== "calendar") tilt = clamp(tilt + dy * .006, -.9, .9); sv = dx * .5; drag = [e.clientX, e.clientY]; });
const drop = e => {
  if (drag && open === "calendar" && e.type === "pointerup") {
    const dx = e.clientX - start[0], dy = e.clientY - start[1]; // a tap on the calendar or a swipe up turns the page, a swipe down turns it back
    if (moved < 6) { v2.set(e.clientX / md.clientWidth * 2 - 1, 1 - e.clientY / md.clientHeight * 2); ray.setFromCamera(v2, C3); if (ray.intersectObjects(holder.children, true).length) { flip(1); drag = null; return; } }
    else if (Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx) * 1.5) { flip(dy < 0 ? 1 : -1); drag = null; return; }
  }
  if (drag && moved < 5 && e.type === "pointerup" && (Math.abs(e.clientX / innerWidth - .5) > .3 || e.clientY < 40)) hide(); drag = null; };
md.addEventListener("pointerup", drop); md.addEventListener("pointercancel", drop);
addEventListener("resize", () => { if (open) show(open); });

size(); build().catch(e => { console.error(e); $("#load").textContent = "The 3D store could not load. Please refresh the page."; });
Object.assign(window, { __store: { get spin() { return spin; }, set spin(v) { spin = v; sv = 0; drag = [0, 0]; }, cal, flip, jump: p => { scrollTo(0, p * unit()); read(); pos = goal; wake(); }, show, hide, picks, pickAt: pick, get ready() { return ready; }, camera, project } });
