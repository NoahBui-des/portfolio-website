{
const $ = (s, r = document) => r.querySelector(s), root = document.documentElement;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

/* ---------- canvases, in hanging order: intro, 18 stories, outro ---------- */
const CANVAS = [["intro", "Mini Exhibition"], ...STORIES, ["outro", "Mini Exhibition"]];

/* ---------- the folding screen ---------- */
const rail = $(".rail"), panels = [];
for (let i = 0; i < 10; i++) {
  const p = el("div", "pn", `<i class="shade"></i><svg viewBox="0 0 580 920" aria-hidden="true">
    <path class="str" d="M32 44 70 74M548 44 510 74M32 846 70 806M548 846 510 806"/>
    <path class="wood" d="M30 14H550V42H30ZM30 838H550V866H30ZM1 6H31V919H1ZM549 6H579V919H549Z"/>
    <path class="grain" d="M12 60C20 200 8 330 16 470M20 560C10 680 22 780 14 890M560 90C570 260 556 360 566 520M568 600C558 720 572 800 562 900M120 28H250M330 852H470"/></svg><div class="sh"></div>`);
  for (const n of [i * 2, i * 2 + 1]) {
    const b = el("button"), im = el("img");
    im.src = `img/${CANVAS[n][0]}.avif`; im.width = 960; im.height = 800; im.alt = n && n < 19 ? "Canvas: " + CANVAS[n][1] : n ? "Closing canvas" : "Intro canvas";
    if (n > 5) im.loading = "lazy";
    b.append(im); b.onclick = () => openCanvas(n); $(".sh", p).append(b);
    b.onfocus = () => { if (b.matches(":focus-visible")) goPanel(i); };
  }
  rail.append(p); panels.push(p);
}
const signA = el("p", "sign", "20 canvases on a folding wooden screen"), signB = el("p", "sign", "Next, the people ↓"); rail.append(signA, signB);
const goPanel = i => { const w = $("#walk"), r = w.getBoundingClientRect(); scrollTo(0, scrollY + r.top + (.12 + .86 * i / 9) * (r.height - innerHeight)); };


/* ---------- 18 doors ---------- */
const MIX = { "#971a36": "#ed145f", "#684ba0": "#ed145f", "#ed145f": "#f39b6d", "#ffc819": "#f17379", "#f1b9c9": "#684ba0", "#fde62f": "#f39b6d", "#fcf0b2": "#f49dbe", "#f17379": "#fde62f", "#9cdcf4": "#684ba0", "#f39b6d": "#ed145f" }; // each color and the one it fades into
const BACK = [["#fcf0b2", "#f39b6d"], ["#f1b9c9", "#f17379"], ["#d5f0fb", "#9cdcf4"], ["#fbe5ec", "#d7a8c9"], ["#fde62f", "#f49dbe"]]; // behind each portrait
const COL = [["#971a36", "#fde62f"], ["#684ba0", "#ed145f"], ["#ed145f", "#fcf0b2"], ["#ffc819", "#f17379"], ["#f1b9c9", "#684ba0"]];
STORIES.forEach((s, i) => {
  const b = el("button", "dr"), [f, l] = COL[(i * 2 + Math.floor(i / 6)) % 5];
  b.style.cssText = `--f:${f};--f2:${MIX[f]};--l:${l};--l2:${MIX[l]};--b:${BACK[i % 5][0]};--b2:${BACK[i % 5][1]}`;
  b.innerHTML = `<span class="fr"><img src="img/p-${s[0]}.avif" width="660" height="880" loading="lazy" alt=""><i></i></span><b lang="vi"></b><small></small>`;
  $("b", b).textContent = s[1]; $("small", b).textContent = ENGLISH[s[0]][0];
  b.onclick = () => openCanvas(i + 1);
  $(".grid").append(b);
});

/* ---------- photos ---------- */
const LC = ["#ed145f", "#9cdcf4", "#fde62f", "#f39b6d", "#684ba0", "#971a36"], ORDER = [1, 5, 2, 3, 6, 4];
const photo = (n, i, big) => {
  const b = el("button", "ph" + (big ? " big" : "")); b.style.setProperty("--l", LC[i % 6]); b.style.setProperty("--l2", MIX[LC[i % 6]]);
  const im = el("img"); im.src = `img/r${n}${big ? "" : "s"}.avif`; im.alt = PHOTOS[n]; im.loading = "lazy"; b.append(im);
  b.onclick = () => openPhoto(n); return b;
};
ORDER.forEach((n, i) => $(".bento").append(photo(n, i, i === 0 || i === 4)));
[7, 8, 9].forEach((n, i) => $(".snaps").append(photo(n, i + 1)));

/* doors and shutters open when they come into view */
if (!calm && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => e.target.classList.remove("shut"), 250); io.unobserve(e.target); } }), { threshold: .3 });
  document.querySelectorAll(".ph").forEach(e => { e.classList.add("shut"); io.observe(e); });
  const g = $(".grid"); g.classList.add("shut");
  g.querySelectorAll("i").forEach((e, i) => e.style.transitionDelay = (i % 6) * 70 + Math.floor(i / 6) * 160 + "ms");
  const io2 = new IntersectionObserver(es => { if (es[0].isIntersecting) { io2.disconnect(); g.classList.remove("shut"); setTimeout(() => g.querySelectorAll("i").forEach(e => e.style.transitionDelay = ""), 1500); } }, { rootMargin: "0px 0px -35% 0px" });
  io2.observe(g);
}

/* ---------- scroll ---------- */
const hero = $("#hero"), walk = $("#walk"), way = $(".way"), path = $(".path"), sprout = $(".sprout");
const prog = s => { const r = s.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
let W = 1, cover = 6;
const measure = () => { W = panels[0].offsetWidth; cover = Math.max(innerWidth / way.offsetWidth, innerHeight / way.offsetHeight) * 2.3; frame(); };
let shown = -1, target = 0;
function drawWalk(p) {
  const open = ease(clamp(p / .1)), a = (80 - 54 * open) * Math.PI / 180, c = Math.cos(a) * W, s = Math.sin(a) * W;
  const at = clamp((p - .12) / .86) * 9, x = (at + .5) * c;
  rail.style.transform = `translate3d(${-x}px,0,${s / 2 - 40}px)`;
  signA.style.transform = `translate3d(${-W * .72}px,0,0)`; signB.style.transform = `translate3d(${10 * c + W * .15}px,0,0)`; signA.style.opacity = open;
  $(".hint").style.opacity = p > .3 ? 0 : 1;
  panels.forEach((q, i) => q.style.transform = `translate3d(${i * c}px,0,${i % 2 ? -s : 0}px) rotateY(${(i % 2 ? -1 : 1) * a}rad)`);
}
function frame() {
  const h = prog(hero);
  const o = ease(clamp(h / .55)), z = clamp((h - .3) / .62);
  way.style.setProperty("--o", -24 - 84 * o + "deg");
  way.style.setProperty("--z", 1 + (cover - 1) * z * z * z);
  way.style.setProperty("--t", 1 - clamp((h - .72) / .16));
  hero.style.setProperty("--c", 1 - clamp((h - .22) / .2));
  const r = path.getBoundingClientRect(); path.style.setProperty("--d", calm ? 0 : 1 - clamp((innerHeight * .95 - r.top) / (innerHeight * .75)));
  const t = sprout.getBoundingClientRect(), g = calm ? 1 : clamp((innerHeight - t.top) / Math.min(t.height, innerHeight * .8));
  sprout.style.setProperty("--g1", clamp(g / .5)); sprout.style.setProperty("--g2", ease(clamp((g - .4) / .4))); sprout.style.setProperty("--g3", ease(clamp((g - .55) / .4)));
  target = prog(walk); if (shown < 0 || calm) drawWalk(shown = target); else if (!raf) raf = requestAnimationFrame(glide);
}
let raf = 0;
function glide() { raf = 0; shown += (target - shown) * .16; if (Math.abs(target - shown) < .0002) shown = target; drawWalk(shown); if (shown !== target) raf = requestAnimationFrame(glide); }
addEventListener("scroll", frame, { passive: true }); addEventListener("resize", measure); measure();

/* ---------- reader: whole canvas, then one part at a time ---------- */
const dlg = $("#read"), view = $(".view"), sheet = $(".sheet"), lo = $(".lo"), hi = $(".hi"), nav = $("#read nav"), aside = $("#read aside"), title = $("#read header p");
let cur = 0, stop = -1, mode = "canvas", size = [2600, 2167], T = { x: 0, y: 0, k: 1 };
const put = (go) => { sheet.classList.toggle("go", !!go); sheet.style.transform = `translate(${T.x}px,${T.y}px) scale(${T.k})`; };
const tops = () => mode === "photo" || dlg.classList.contains("solo") ? 0 : nav.offsetHeight;
function fit(box, go) {
  const pan = mode === "photo" ? 0 : aside.offsetHeight, wide = aside.offsetWidth < dlg.clientWidth, top = 66, bot = tops() + 10 + (wide ? 0 : pan), vw = dlg.clientWidth - (wide && pan ? aside.offsetWidth : 0), vh = dlg.clientHeight - top - bot, m = vw < 700 ? 8 : 24;
  const [a, b, c, d] = box, k = Math.min((vw - m * 2) / (c - a), vh / (d - b));
  T = { k, x: vw / 2 - k * (a + c) / 2, y: top + vh / 2 - k * (b + d) / 2 }; put(go);
}
const whole = go => fit([0, 0, ...size], go);
// the English text for the part on screen
const PAGES = { intro: ["#intro h2, #intro .two p, #intro .end p", "Every One Day starts with Day One"], outro: ["#outro .words > *, #outro .thanks > p", "Not the end"] };
function tell(n) {
  const c = CANVAS[cur], e = ENGLISH[c[0]], h = $("h3", aside), b = $("div", aside); b.textContent = ""; $(".fa", aside).textContent = "";
  const add = t => { const p = el("p"); p.textContent = t; b.append(p); };
  if (!e) { h.textContent = PAGES[c[0]][1]; document.querySelectorAll(PAGES[c[0]][0]).forEach(x => add(x.textContent)); }
  else if (n < 1) { h.textContent = "I am " + c[1]; $(".fa", aside).textContent = e[1]; add(e[0]); add("Pick a part below to zoom in and read it in English."); }
  else { h.textContent = STOPS[n]; add(e[n + 1]); }
  aside.scrollTop = 0;
}
function goStop(n, go = true) {
  stop = n; tell(n);
  [...nav.children].forEach((b, i) => b.setAttribute("aria-pressed", i - 1 === n));
  nav.children[n + 1]?.scrollIntoView({ block: "nearest", inline: "center", behavior: go ? "smooth" : "auto" });
  if (n < 0) whole(go); else { const f = size[0] / 1080; fit(CANVAS[cur][2 + n].map(v => v * f), go); }
}
nav.append(...["Whole canvas", ...STOPS.map((s, i) => i ? i + " " + s : s)].map((t, i) => { const b = el("button"); b.textContent = t; b.onclick = () => goStop(i - 1); return b; }));
const nxt = el("button", "nxt"); nxt.textContent = "Next →"; nxt.onclick = () => step(1); nav.append(nxt);
function step(d) {
  if (mode === "photo") return openPhoto((cur - 1 + d + 9) % 9 + 1);
  if (dlg.classList.contains("solo")) return openCanvas((cur + d + 20) % 20);
  if (stop + d > 5) openCanvas((cur + 1) % 20); else if (stop + d < -1) openCanvas((cur + 19) % 20); else goStop(stop + d);
}
function load(small, big, w, h, alt) {
  size = [w, h]; sheet.style.width = w + "px"; sheet.style.height = h + "px";
  lo.src = small; lo.alt = alt; hi.style.opacity = 0; hi.onload = () => hi.style.opacity = 1; hi.src = big;
}
const show = () => { if (!dlg.open) { dlg.showModal(); root.style.overflow = "hidden"; } };
function openCanvas(n) {
  mode = "canvas"; cur = n; const c = CANVAS[n]; dlg.classList.remove("photo"); dlg.classList.toggle("solo", !c[2]);
  load(`img/${c[0]}.avif`, `full/${c[0]}.avif`, 2600, 2167, c[1]); title.textContent = c[1]; title.lang = "vi"; show(); goStop(-1, false);
}
function openPhoto(n) { mode = "photo"; cur = n; dlg.classList.add("photo"); load(`img/r${n}s.avif`, `img/r${n}.avif`, 2000, 1334, PHOTOS[n]); title.textContent = "At the exhibition"; title.lang = "en"; show(); whole(false); }
$(".cl").onclick = () => dlg.close(); dlg.addEventListener("close", () => root.style.overflow = "");
const person = d => mode === "photo" ? step(d) : openCanvas((cur + d + 20) % 20);
$(".pp").onclick = () => person(-1); $(".np").onclick = () => person(1);
dlg.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } });
addEventListener("resize", () => { if (dlg.open) mode === "photo" ? whole(false) : goStop(stop, false); });
/* drag to move, pinch or wheel to zoom, click to zoom in and out */
const pts = new Map(); let moved = 0;
const zoomAt = (x, y, f, go) => { const k = clamp(T.k * f, .08, 2.2); f = k / T.k; T = { k, x: x - (x - T.x) * f, y: y - (y - T.y) * f }; put(go); };
view.onpointerdown = e => { view.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; };
view.onpointermove = e => {
  const p = pts.get(e.pointerId); if (!p) return;
  const o = [...pts].find(([id]) => id !== e.pointerId)?.[1], x = e.clientX, y = e.clientY;
  if (o) { moved = 99; zoomAt((x + o[0]) / 2, (y + o[1]) / 2, Math.hypot(x - o[0], y - o[1]) / Math.max(1, Math.hypot(p[0] - o[0], p[1] - o[1]))); }
  T.x += (x - p[0]) / pts.size; T.y += (y - p[1]) / pts.size; moved += Math.hypot(x - p[0], y - p[1]); if (moved > 5) put();
  pts.set(e.pointerId, [x, y]);
};
view.onpointerup = view.onpointercancel = e => {
  if (!pts.delete(e.pointerId) || pts.size || e.type === "pointercancel" || moved > 5) return;
  const full = Math.min((dlg.clientWidth - (mode === "photo" || aside.offsetWidth === dlg.clientWidth ? 0 : aside.offsetWidth)) / size[0], dlg.clientHeight / size[1]), small = dlg.clientWidth < 700;
  if (mode === "photo" ? T.k > full * 1.15 : T.k > .5) mode === "photo" ? whole(true) : goStop(small ? stop : -1); else zoomAt(e.clientX, e.clientY, 2.4, true);
};
view.addEventListener("wheel", e => { e.preventDefault(); if (e.ctrlKey || e.metaKey || !e.deltaX && Math.abs(e.deltaY) >= 40) zoomAt(e.clientX, e.clientY, Math.exp(-clamp(e.deltaY, -60, 60) * .006)); else { T.x -= e.deltaX; T.y -= e.deltaY; put(); } }, { passive: false });

/* ---------- sticky notes ---------- */
const box = $(".notes"), KEY = "exhibition-2026-notes"; let mine = [];
try { mine = JSON.parse(localStorage.getItem(KEY)) || []; } catch { }
if (!Array.isArray(mine)) mine = [];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch { } };
let top = 1;
function stick(note, own, fresh) {
  const [text, color, x, y] = note, n = el("div", "nt " + (["yellow", "pink", "lime", "blue"].includes(color) ? color : "yellow") + (fresh ? " new" : "") + (String(text).length > 30 ? " long" : ""));
  n.textContent = text; n.style.left = clamp(+x || 50, 0, 100) + "%"; n.style.top = clamp(+y || 50, 0, 100) + "%"; n.style.setProperty("--r", (String(text).length * 37 % 17) - 8 + "deg");
  let s = null;
  n.onpointerdown = e => { n.setPointerCapture(e.pointerId); n.style.zIndex = ++top; s = [e.clientX, e.clientY, parseFloat(n.style.left), parseFloat(n.style.top)]; };
  n.onpointermove = e => { if (!s) return; const r = box.getBoundingClientRect(); note[2] = clamp(s[2] + (e.clientX - s[0]) / r.width * 100, 4, 96); note[3] = clamp(s[3] + (e.clientY - s[1]) / r.height * 100, 3, 97); n.style.left = note[2] + "%"; n.style.top = note[3] + "%"; };
  n.onpointerup = n.onpointercancel = () => { s = null; if (own) save(); };
  if (fresh) n.style.zIndex = ++top;
  box.append(n); return n;
}
NOTES.forEach(n => stick([...n])); mine.forEach(n => Array.isArray(n) && stick(n, true));
$("form").onsubmit = e => {
  e.preventDefault(); const t = $("#note"), v = t.value.trim(); if (!v) return t.focus();
  const n = [v, $("input[name=c]:checked").value, 20 + Math.random() * 60, 40 + Math.random() * 42]; mine.push(n); save();
  const s = stick(n, true, true); t.value = ""; $(".tiny").textContent = "Stuck on the door. Drag it to move it. Your notes stay on this device.";
  const r = s.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) s.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
};
}
