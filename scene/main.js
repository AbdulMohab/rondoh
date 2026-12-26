// Home page story: flavor slider, how a ring is made, then the shelf. One canvas, driven by scroll and the arrows.
import * as T from 'three';
import { donut, light, ring3, thing, FL } from './donut.js';
import { pour } from './pour.js';
import { MENU } from '../lib/menu';

const PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k), lin = (t, a, b) => clamp((t - a) / (b - a)), seg = (t, a, b) => ease(lin(t, a, b));
const back = (k) => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
export const LENGTH = 9.9;
// where the ingredients float: x, y (share of half the view), z, size, turn
const SPOTS = [[-.60, .46, -1.2, .8, .3], [.62, .56, -1.6, .85, 1.4], [.80, -.10, -.6, .95, 2.5], [-.27, -.8, .5, .62, 3.4], [.40, -.72, .9, .78, 4.6], [-.86, -.02, -2, .8, 5.2], [.24, .86, -1.8, .6, .9], [-.22, .9, -2.4, .62, 2]];

/** f = 1: every topping is off the ring. f = 0: all in place. */
function toppings(ring, f) {
  const M = new T.Matrix4(), v = new T.Vector3(), s = new T.Vector3(), q = new T.Quaternion(), e = new T.Euler();
  ring.children.slice(2).forEach((m) => {
    const seat = m.userData.seat;
    if (!seat) { m.visible = f < .995; const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(n * (1 - clamp(f * 1.25)) / 3) * 3); return; }
    m.visible = f < .995; const N = seat.length;
    seat.forEach(([p, r, k, d], i) => { const w = clamp(f * 1.7 - (i * 37 % N) / N * .7), g = w * w; v.copy(p).addScaledVector(d, g * 1.1); v.y += g * 3.1; e.set(w * 5 + i, w * 4, 0); q.copy(r); if (w > 0) q.slerp(new T.Quaternion().setFromEuler(e), Math.min(1, w * 3)); s.setScalar(k * (w > .97 ? 0 : 1)); m.setMatrixAt(i, M.compose(v, q, s)); });
    m.instanceMatrix.needsUpdate = true;
  });
}

export function mount(root) {
  const stop = new AbortController(), on = (n, f, o) => addEventListener(n, f, { ...o, signal: stop.signal }), all = (s) => [...root.querySelectorAll(s)], $ = (s) => root.querySelector(s);
  const host = $('.stage'), faces = all('[data-face]'), tales = all('[data-tale]'), washes = all('[data-wash]').map((el) => ({ el, a: +el.dataset.wash })), texts = all('[data-from]').map((el) => ({ el, a: +el.dataset.from, b: +el.dataset.to })), shelf = $('.shelf'), panels = all('.panel'), num = $('[data-num]'), controls = $('.arrows'), near = all('[data-near]');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let vw = 1, vh = 1, wide = true, raf = 0, p = 0, time = 0, prev = performance.now(), cur = 0, nxt = -1, t = 0, dir = 1, draw3d = null, resize3d = null, manual = false, shelfX = 0, travel = 0, mid = [];
  const scrolled = () => -root.getBoundingClientRect().top / vh;

  function go(d) { if (nxt >= 0 || p > .5) return; dir = d; nxt = (cur + d + MENU.length) % MENU.length; t = calm ? .999 : 0; }
  all('[data-go]').forEach((b) => b.addEventListener('click', () => go(+b.dataset.go), { signal: stop.signal }));
  on('keydown', (e) => { if (p < .5 && !document.querySelector('dialog[open]') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? '')) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); } });
  let sx = 0, sy = 0; root.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true, signal: stop.signal });
  root.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1); }, { passive: true, signal: stop.signal });

  function page() {
    const w = nxt < 0 ? 0 : seg(t, .02, .8), away = seg(p, .3, .62);
    faces.forEach((el, i) => { const inn = i === nxt; el.style.visibility = (i === cur || inn) && p < 1.2 ? 'visible' : 'hidden'; el.style.zIndex = inn ? 1 : 0; el.style.clipPath = inn ? `path("${pour(w, vw, vh)}")` : 'none'; el.style.setProperty('--slide', (i === cur && nxt >= 0 ? w * 6 : inn ? (1 - w) * -14 : 0).toFixed(2)); el.style.setProperty('--up', away.toFixed(3)); });
    tales.forEach((el, i) => { const v = (i === cur ? (nxt < 0 ? 1 : 1 - lin(t, 0, .22)) : i === nxt ? seg(t, .55, .95) : 0) * (1 - away); el.style.opacity = v.toFixed(3); el.style.visibility = v < .01 ? 'hidden' : 'visible'; el.style.setProperty('--y', ((i === cur && nxt >= 0 ? -t : i === nxt ? 1 - seg(t, .5, .95) : 0) * 46 - away * 60).toFixed(1) + 'px'); });
    if (controls) { controls.style.opacity = (1 - away).toFixed(3); controls.style.visibility = away > .98 ? 'hidden' : 'visible'; controls.style.color = MENU[nxt >= 0 && t > .5 ? nxt : cur].ink; } if (num) num.textContent = `${(nxt >= 0 && t > .4 ? nxt : cur) + 1} / ${MENU.length}`;
    texts.forEach(({ el, a, b }) => { const i = seg(p, a, a + .3), o = seg(p, b - .22, b), v = i * (1 - o); el.style.opacity = v.toFixed(3); el.style.visibility = v < .01 ? 'hidden' : 'visible'; el.style.setProperty('--y', ((1 - i) * 60 - o * 60).toFixed(1) + 'px'); });
    washes.forEach(({ el, a }) => { const k = lin(p, a, a + .5); el.style.visibility = k > 0 ? 'visible' : 'hidden'; el.style.clipPath = k >= 1 ? 'none' : `path("${pour(k, vw, vh)}")`; });
    shelfX = -travel * lin(p, 6.15, 9.75); if (shelf) shelf.style.transform = `translate3d(${shelfX.toFixed(1)}px,0,0)`;
    near.forEach((el, i) => { const f = MENU.findIndex((m) => m.id === el.dataset.near), v = (f === cur ? (nxt < 0 ? 1 : 1 - lin(t, 0, .4)) : f === nxt ? seg(t, .45, 1) : 0) * (1 - away), s = i % 2 ? 1 : -1; el.style.opacity = v.toFixed(3); el.style.transform = `translate3d(${(s * (1 - v) * 12 + Math.sin(time * .5 + i) * .7).toFixed(2)}vw,${(Math.cos(time * .6 + i * 2) * 1.4 - away * 30).toFixed(2)}vh,0) rotate(${(Math.sin(time * .3 + i) * 9 + i * 40).toFixed(1)}deg)`; });
  }
  function layout() { vh = innerHeight; vw = document.documentElement.clientWidth; wide = vw / vh > 1; if (shelf) { travel = Math.max(0, shelf.scrollWidth - vw); mid = panels.map((el) => el.offsetLeft + el.offsetWidth / 2); } resize3d?.(); }
  on('resize', layout); layout(); p = Math.max(0, scrolled());
  function frame(now) {
    const dt = Math.min(.05, Math.max(0, (now - prev) / 1000)); prev = now; raf = requestAnimationFrame(frame); if (manual) return; time += dt;
    if (nxt >= 0) { t += dt / 1.35; if (t >= 1) { cur = nxt; nxt = -1; t = 0; } }
    const to = scrolled(); if (to > LENGTH + 1.2) { p = LENGTH; return; }
    p = calm ? to : mix(p, to, 1 - Math.exp(-dt * 8)); if (Math.abs(p - to) < .0005) p = to; p = clamp(p, 0, LENGTH); page(); draw3d?.();
  }
  raf = requestAnimationFrame(frame); page(); document.fonts.ready.then(layout);

  const canvas = document.createElement('canvas'); host.append(canvas); let renderer = null;
  try { renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch { /* the page still works without 3D */ }
  if (renderer) start();

  function start() {
    renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 60); cam.position.z = 8; light(renderer, scene);
    const rings = MENU.map((m, i) => { const g = new T.Group(), d = donut(m.id, .8, i + 1); g.add(d); g.userData = { d, k: 1, f: 0 }; scene.add(g); return g; });
    const floats = MENU.map((m) => { const g = new T.Group(), list = FL[m.id].things; SPOTS.forEach((_, i) => g.add(thing(list[i % list.length]))); scene.add(g); return g; });
    const row = MENU.map((m) => { const g = new T.Group(), d = ring3(m.id, .6); d.rotation.x = PI / 2; g.add(d); g.visible = false; scene.add(g); return g; });
    let H = 1, W = 1, fit = 1;
    const at = (x, y, z) => { const s = (cam.position.z - z) / cam.position.z; return [x * W / 2 * s, y * H / 2 * s]; };
    resize3d = () => { renderer.setPixelRatio(Math.min(devicePixelRatio, wide ? 1.75 : 2)); renderer.setSize(vw, vh, false); cam.aspect = vw / vh; cam.updateProjectionMatrix(); H = 2 * cam.position.z * Math.tan(13 * PI / 180); W = H * cam.aspect; fit = Math.min(1, W / 3.5); };
    resize3d();
    draw3d = () => {
      const make = lin(p, .45, 5.65), bob = Math.sin(time * .9) * .035;
      rings.forEach((g, i) => {
        const active = i === cur, inn = i === nxt; g.visible = (active || inn) && p < 6.2; if (!g.visible) return;
        const { d } = g.userData; let x = 0, y = wide ? .02 : .3, z = 0, rx = .92, ry = time * .22 + i, rz = -.2, s = fit * (wide ? .84 : .9);
        if (active && nxt >= 0) { const k = lin(t, 0, .62), e = k * k * k; y -= e * (H * .5 + 2.2); x -= dir * e * .7; rx += e * 2.6; rz -= dir * e * 1.6; }
        if (inn) { const k = lin(t, .28, 1), e = back(k); y += (1 - e) * (H * .5 + 2.4); x += dir * (1 - e) * .8; rx -= (1 - e) * 3.2; rz += dir * (1 - e) * 1.5; }
        if (make > 0 && active) {
          const a = seg(p, .5, 1.15), b = seg(p, 1.95, 2.6), c = seg(p, 3.15, 3.75), e = seg(p, 4.35, 4.9), o = seg(p, 5.55, 6.05), side = wide ? W * .12 : 0;
          x = mix(0, side, a) - side * 1.0 * e; y += (wide ? 0 : .12) * a; rx = .92 - .34 * a + .16 * b - .26 * c + .5 * e; rz = -.2 + .34 * a - .42 * b + .3 * c - .22 * e; ry += a * 1.4 + b * 2.2 + c * 1.6 + e * 2.2; s *= 1 - .1 * a + .1 * b + .06 * e;
          y -= o * o * (H * .5 + 2.4); rx += o * 1.8;
          // sprinkles off, glaze up, back to dough. Then fried, dipped and dressed again.
          const f = p < 2 ? seg(p, .42, 1.0) : 1 - lin(p, 4.42, 5.25), k = p < 2 ? 1 - seg(p, .62, 1.2) : seg(p, 3.25, 4.0), bake = p < 2 ? 1 - seg(p, .8, 1.35) : seg(p, 2.1, 2.85);
          if (f !== g.userData.f) { toppings(d, f); g.userData.f = f; }
          if (Math.abs(k - g.userData.k) > .002 || (k !== g.userData.k && (k === 0 || k === 1))) { d.userData.g.userData.set(k); d.userData.g.visible = k > .02; g.userData.k = k; }
          d.userData.d.userData.bake.value = bake; d.userData.d.scale.setScalar(mix(.94, 1, bake));
        } else if (g.userData.f || g.userData.k !== 1) { toppings(d, 0); d.userData.g.userData.set(1); d.userData.g.visible = true; d.userData.d.userData.bake.value = 1; d.userData.d.scale.setScalar(1); g.userData.f = 0; g.userData.k = 1; }
        g.position.set(x, y + bob, z); g.rotation.set(rx, 0, rz); d.rotation.y = ry; g.scale.setScalar(s);
      });
      floats.forEach((g, i) => {
        const v = i === cur ? (nxt < 0 ? 1 : 1 - lin(t, 0, .5)) : i === nxt ? back(lin(t, .4, 1)) : 0, out = seg(p, .25, .95); g.visible = v > .001 && out < .999; if (!g.visible) return;
        g.children.forEach((o, j) => { const [sx, sy, z, s, r] = SPOTS[j], k = 1 + (1 - v) * .9 + out * 1.3, [x, y] = at(sx * (wide ? 1 : .96), sy, z); o.visible = wide || (j !== 3 && j !== 4); o.position.set(x * k, y * k + Math.sin(time * .8 + r * 3) * .06, z + out * 2); o.rotation.set(r + time * .22, r * 2 + time * .3, r * .6 + (1 - v) * 3 * dir); o.scale.setScalar(s * (wide ? 1.15 : .72) * clamp(v * 1.2)); });
      });
      row.forEach((g, i) => { const px = (mid[i + 1] ?? 0) + shelfX, x = (px / vw - .5) * W, r = (wide ? .98 : .74) * Math.min(1, H / 3.4) * .7; g.visible = p > 5.6 && Math.abs(x) < W / 2 + 1.8; if (!g.visible) return; const drop = back(lin(p, 5.75 + i * .02, 6.15)); g.position.set(x, (wide ? -.2 : .02) + (1 - drop) * 3.4, 0); g.scale.setScalar(r); g.rotation.set(-.18, .32 * clamp(-x / 2, -1, 1), -(px / vw * W) / (1.5 * r)); });
      renderer.render(scene, cam);
    };
    draw3d(); renderer.compile(scene, cam); root.classList.add('on'); document.documentElement.dataset.ready = '1';
  }
  // for tests and filming
  root.__story = { go, pose(v) { manual = true; p = v; page(); draw3d?.(); }, free() { manual = false; }, get cur() { return cur; } };
  return () => { stop.abort(); cancelAnimationFrame(raf); renderer?.dispose(); canvas.remove(); };
}
