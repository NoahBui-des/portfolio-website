{
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* the film: the original loops without a visible cut */
const film = $('#film'), play = $('#play');
film.src = Math.max(innerWidth, innerHeight) * Math.min(devicePixelRatio, 2) > 1400 && innerWidth > 640 ? 'field.mp4' : 'field-small.mp4';
const mark = () => { play.classList.toggle('off', film.paused); play.setAttribute('aria-label', film.paused ? 'Play the video' : 'Pause the video'); };
film.onplay = film.onpause = mark;
play.onclick = () => film.paused ? film.play().catch(mark) : film.pause();
if (still) mark(); else film.play().catch(mark);

/* close-ups: live crops of the same film, in 1920 x 1080 coordinates */
const crops = [...document.querySelectorAll('[data-crop]')].map(c => ({ c, x: c.getContext('2d'), r: c.dataset.crop.split(',').map(Number), on: false }));
for (const k of crops) { const s = k.r[2] < 450 ? 1.6 : 1.3; k.c.width = k.r[2] * s; k.c.height = k.r[3] * s; }
const paint = k => { const s = film.videoWidth / 1920; if (s && film.readyState > 1) k.x.drawImage(film, k.r[0] * s, k.r[1] * s, k.r[2] * s, k.r[3] * s, 0, 0, k.c.width, k.c.height); };
film.addEventListener('loadeddata', () => crops.forEach(paint));

/* the wind: 52 frames of one swing, from leaning left to leaning right */
const wind = $('#wind'), cv = wind.querySelector('canvas'), g = cv.getContext('2d'), N = 52, small = innerWidth <= 640;
const frames = []; let near = false, seen = false, W = 0, H = 0;
const load = () => { if (near) return; near = true;
  fetch('swing.json').then(r => r.json()).then(all => { for (let i = 0; i < N; i += small ? 2 : 1) { const m = new Image(); m.onload = () => { frames[i] = m; dirty = true; }; m.src = 'data:image/avif;base64,' + all[i]; } }).catch(() => { near = false; }); };
let at = .5, vel = 0, goal = .5, last = -1e9, dirty = true, shown = -1;
const lights = [];
const size = () => { const d = Math.min(devicePixelRatio, 2); W = wind.clientWidth; H = wind.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); dirty = true; };
const ro = new ResizeObserver(size); ro.observe(wind);
const pick = i => { for (let d = 0; d < N; d++) { if (frames[i - d]) return frames[i - d]; if (frames[i + d]) return frames[i + d]; } };
const setGoal = v => { goal = Math.max(0, Math.min(1, v)); last = performance.now(); wind.setAttribute('aria-valuenow', Math.round(goal * 100)); };
const local = e => { const b = wind.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top, b.width]; };
wind.addEventListener('pointermove', e => { const [x, , w] = local(e); setGoal((x / w - .15) / .7); });
const leave = (x, y) => { lights.push({ x, y, r: 3 + Math.random() * 4, p: Math.random() * 7, t: performance.now() }); if (lights.length > 60) lights.shift(); dirty = true; };
wind.addEventListener('click', e => { const [x, y] = local(e); leave(x, y); });
wind.addEventListener('keydown', e => {
  const s = { ArrowLeft: -.1, ArrowDown: -.1, ArrowRight: .1, ArrowUp: .1 }[e.key];
  if (s) { e.preventDefault(); setGoal(goal + s); }
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); leave(W * (.2 + Math.random() * .6), H * (.3 + Math.random() * .5)); }
});
const glow = document.createElement('canvas'); glow.width = glow.height = 64;
{ const q = glow.getContext('2d'), a = q.createRadialGradient(32, 32, 0, 32, 32, 32);
  a.addColorStop(0, '#fff'); a.addColorStop(.2, '#fff3e4'); a.addColorStop(.28, '#ffc9a066'); a.addColorStop(1, '#ff9a6000'); q.fillStyle = a; q.fillRect(0, 0, 64, 64); }

const io = new IntersectionObserver(es => { for (const e of es) {
  if (e.target === wind) { seen = e.isIntersecting; if (seen) load(); }
  else crops.find(k => k.c === e.target).on = e.isIntersecting; } }, { rootMargin: '300px' });
io.observe(wind); crops.forEach(k => io.observe(k.c));

let was = 0;
const tick = now => {
  const dt = Math.min((now - was) / 1000, .05); was = now;
  if (seen && W) {
    /* left alone, it sways by itself */
    if (!still && now - last > 2500) goal = .5 + .42 * Math.sin(now / 1500);
    if (still) at = goal; else { vel += ((goal - at) * 26 - vel * 5.2) * dt; at += vel * dt; }
    const i = Math.round(Math.max(0, Math.min(1, at)) * (N - 1));
    if (i !== shown || dirty || (lights.length && !still)) {
      const m = pick(i);
      if (m) {
        const s = Math.max(W / m.width, H / m.height), w = m.width * s, h = m.height * s;
        g.drawImage(m, (W - w) * .54, (H - h) * .6, w, h); shown = i; dirty = false;
        for (const l of lights) { const a = still ? 0 : (now - l.t) / 1000, z = l.r * 7;
          const x = l.x + Math.sin(a * .6 + l.p) * 22 - Math.sin(l.p) * 22 + (at - .5) * 40 * Math.min(a, 1);
          const y = l.y + Math.cos(a * .45 + l.p) * 16 - Math.cos(l.p) * 16;
          g.drawImage(glow, x - z / 2, y - z / 2, z, z); }
      }
    }
  }
  if (!film.paused) for (const k of crops) if (k.on) paint(k);
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
}
