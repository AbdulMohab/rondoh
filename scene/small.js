// Smaller 3D scenes: the box builder, the order status ring and the big ending.
import * as T from 'three';
import { donut, light, ring3 } from './donut.js';
const PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (k) => k * k * (3 - 2 * k);
const bounce = (k) => { const n = 7.5625, d = 2.75; return k < 1 / d ? n * k * k : k < 2 / d ? n * (k -= 1.5 / d) * k + .75 : k < 2.5 / d ? n * (k -= 2.25 / d) * k + .9375 : n * (k -= 2.625 / d) * k + .984375; };

function stage(el, draw, build, fov = 26) {
  const r = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' }), scene = new T.Scene(), cam = new T.PerspectiveCamera(fov, 1, .1, 80);
  r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; el.append(r.domElement); const key = light(r, scene), x = build(scene, cam, key);
  let raf = 0, prev = 0, time = 0, seen = false, W = 1, H = 1; const size = () => { W = el.clientWidth || 1; H = el.clientHeight || 1; r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); };
  const ro = new ResizeObserver(size); ro.observe(el); size();
  const tick = (now) => { raf = seen ? requestAnimationFrame(tick) : 0; const dt = prev ? Math.min(.05, Math.max(0, (now - prev) / 1000)) : 0; prev = now; time += dt; draw({ ...x, cam, scene, W, H, time, dt }); r.render(scene, cam); };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { prev = 0; raf = requestAnimationFrame(tick); } }, { rootMargin: '150px' }); io.observe(el); r.compile(scene, cam);
  return () => { seen = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); r.dispose(); r.domElement.remove(); };
}

const SLOT = [[-2.35, -1.2], [0, -1.2], [2.35, -1.2], [-2.35, 1.2], [0, 1.2], [2.35, 1.2]];
/** state = { items: flavor ids in this box, shut: boolean, box: number } */
export function mountBox(el, state) {
  const inBox = SLOT.map(() => ({ id: '', at: 0, mesh: null })); let lid = 0, slide = 0, box = state.box;
  return stage(el, ({ g, hinge, cam, time, dt, W, H }) => {
    if (box !== state.box) { box = state.box; slide = 1; }
    slide = Math.max(0, slide - dt * 1.8);
    inBox.forEach((s, i) => {
      const id = state.items[i] ?? '';
      if (id !== s.id) { if (s.mesh) g.remove(s.mesh); s.mesh = null; s.id = id; s.at = 0; if (id) { s.mesh = ring3(id, .6, 1); s.mesh.scale.setScalar(.74); s.turn = i * 1.7; g.add(s.mesh); } }
      if (s.mesh) { s.at = Math.min(1, s.at + dt / .8); const b = bounce(s.at); s.mesh.position.set(SLOT[i][0], .47 + (1 - b) * 5.2, SLOT[i][1]); s.mesh.rotation.set((1 - s.at) * 1.6, s.turn + (1 - ease(s.at)) * 3, (1 - s.at) * .6); }
    });
    lid += ((state.shut ? 1 : 0) - lid) * (1 - Math.exp(-dt * 5)); hinge.rotation.x = -1.95 + 1.95 * lid;
    const wob = state.shut ? 0 : Math.sin(time * .5) * .07; g.rotation.y = -.32 + wob; g.position.x = ease(slide) * 14;
    const far = Math.max(19.5, 19.5 * 1.28 / (W / H)); cam.position.set(0, far * .66, far * .75); cam.lookAt(0, .55, -.35);
  }, (scene, cam, key) => {
    const g = new T.Group(), out = new T.MeshStandardMaterial({ color: '#FF4F88', roughness: .7 }), inn = new T.MeshStandardMaterial({ color: '#FFF3E4', roughness: .85 }), t = .09, w = 7.5, d = 5.1, h = 1.25;
    const wall = (x, y, z, a, b, c, m) => { const o = new T.Mesh(new T.BoxGeometry(a, b, c), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    wall(0, 0, 0, w, t, d, inn); for (const s of [-1, 1]) { wall(s * w / 2, h / 2, 0, t, h, d + t, out); wall(s * (w / 2 - t * .8), h / 2, 0, t * .6, h - .04, d - .05, inn); wall(0, h / 2, s * d / 2, w + t, h, t, out); wall(0, h / 2, s * (d / 2 - t * .8), w - .05, h - .04, t * .6, inn); }
    const c = document.createElement('canvas'); c.width = 1500; c.height = 1020; const x = c.getContext('2d'); x.fillStyle = '#FF4F88'; x.fillRect(0, 0, 1500, 1020); x.fillStyle = '#FFF3E4'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '430px Anton, Impact, sans-serif'; const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8; const write = () => { x.fillText('RONDOH', 750, 545, 1300); tex.needsUpdate = true; }; if (document.fonts?.load) document.fonts.load('400 100px Anton').then(write, write); else write();
    const hinge = new T.Group(); hinge.position.set(0, h, -d / 2); const top = new T.Mesh(new T.BoxGeometry(w + .16, t, d + .16), [out, out, new T.MeshStandardMaterial({ map: tex, roughness: .7 }), inn, out, out]); top.position.set(0, 0, d / 2); top.castShadow = top.receiveShadow = true; hinge.add(top); const lip = new T.Mesh(new T.BoxGeometry(w + .16, .75, t), out); lip.position.set(0, -.37, d + .08); lip.castShadow = true; hinge.add(lip); g.add(hinge);
    scene.add(g); const floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: .2, color: '#3A0A18' })); floor.rotation.x = -PI / 2; floor.position.y = -.06; floor.receiveShadow = true; scene.add(floor);
    const k = key.shadow.camera; k.left = k.bottom = -7; k.right = k.top = 7; k.far = 40; k.updateProjectionMatrix(); key.position.set(-6, 13, 8); return { g, hinge };
  }, 24);
}

/** state = { step: 0 plain, 1 being glazed, 2 finished, id } */
export function mountRing(el, state) {
  let k = state.step > 0 ? 1 : 0, f = state.step > 1 ? 0 : 1, last = -1;
  return stage(el, ({ g, d, cam, time, dt, W, H }) => {
    const want = state.step > 0 ? 1 : 0; k += clamp(want - k, -dt * .6, dt * .6); const wf = state.step > 1 ? 0 : 1; f += clamp(wf - f, -dt * .8, dt * .8);
    const pourK = state.step === 1 ? clamp(.55 + .45 * Math.sin(time * .9)) : k; if (Math.abs(pourK - last) > .002) { d.userData.g.userData.set(pourK); d.userData.g.visible = pourK > .02; last = pourK; }
    d.children.slice(2).forEach((m) => { m.visible = f < .5; m.scale.setScalar(1 + f * .5); });
    d.rotation.y = time * .4; g.rotation.set(.85, 0, -.16); g.position.y = Math.sin(time) * .04; cam.position.z = 8 * Math.max(1, 1 / (W / H)); 
  }, (scene) => { const g = new T.Group(), d = donut(state.id, .8, 1); g.add(d); scene.add(g); return { g, d }; });
}

/** The big ending: two rings roll in and become the letters O. `holes` are the two gaps in the word. */
export function mountEnd(el, holes, box) {
  let k = 0;
  return stage(el, ({ rings, pile, cam, time, dt, W, H }) => {
    cam.position.z = 12; const h = 2 * 12 * Math.tan(13 * PI / 180), w = h * W / H, at = el.getBoundingClientRect(), b = box.getBoundingClientRect(), to = clamp(1.12 - (b.top + b.height * .25) / innerHeight * .95, 0, 1); k += (to - k) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - k) < .0004) k = to; const e = ease(clamp(k * 1.15));
    rings.forEach((g, i) => { const q = holes[i].getBoundingClientRect(), x = ((q.left + q.width / 2 - at.left) / W - .5) * w, y = (.5 - (q.top + q.height / 2 - at.top) / H) * h, r = Math.min(q.width * 1.1, q.height * .98) / H * h / 3.04, s = i ? 1 : -1, far = (1 - e) * (w * .75 + 2) * s; g.position.set(x + far, y + Math.abs(Math.sin((1 - e) * 7)) * (1 - e) * 1.2, 0); g.scale.setScalar(r); g.rotation.set(-.12, 0, -far / (1.5 * r) + Math.sin(time * .7 + i) * .05 * e); });
    pile.forEach((g, i) => { const a = (i - 1) / 1, r = Math.min(.62, w / 9) * (W < 700 ? .8 : 1); g.visible = W > 700 || i !== 1; g.position.set(a * w * .43, h * (i === 1 ? .46 : .27) + Math.sin(time * .8 + i * 2) * .1 + (1 - e) * 2.4, -1); g.rotation.set(.9 + Math.sin(time * .5 + i) * .1, 0, a * -.4); g.children[0].rotation.y = time * .3 + i; g.scale.setScalar(r); });
  }, (scene) => {
    const rings = ['straw', 'lemon'].map((id) => { const g = new T.Group(), d = ring3(id, .8, 1); d.rotation.x = PI / 2; g.add(d); scene.add(g); return g; }), pile = ['cocoa', 'berry', 'pista'].map((id) => { const g = new T.Group(); g.add(ring3(id, .6, 1)); scene.add(g); return g; }); return { rings, pile };
  });
}
