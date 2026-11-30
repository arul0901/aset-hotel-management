import * as THREE from 'three';
import { makeModels } from './models.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

/**
 * Builds the nested-rooms WebGL hero inside `root` (the .aset-hero element rendered by Hero.jsx).
 * Returns { goTo(i), destroy() }. destroy() releases every GPU resource, listener and DOM node it created.
 */
export function initHeroScene(root) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = innerWidth < 860;
  const lowPower = small || (navigator.deviceMemory && navigator.deviceMemory <= 4) || navigator.connection?.saveData;
  const offs = [];
  const on = (t, fn, o) => { window.addEventListener(t, fn, o); offs.push(() => window.removeEventListener(t, fn, o)); };
  const canvas = document.createElement('canvas');
  canvas.className = 'ah-canvas ah-fixed';
  canvas.setAttribute('aria-hidden', 'true');
  root.prepend(canvas);
  const onContextLost = (e) => {
    e.preventDefault();
    root.classList.add('ah-no-webgl', 'ready');
    cancelAnimationFrame(raf);
  };
  canvas.addEventListener('webglcontextlost', onContextLost, false);
  offs.push(() => canvas.removeEventListener('webglcontextlost', onContextLost, false));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: 'high-performance', logarithmicDepthBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // lights and furniture are static: bake once

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0908);
  scene.fog = new THREE.Fog(0x0b0908, 30, 150);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.18;
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 260);

  const ROOM_H = 7.4, ROOMS = 6;
  const ACCENTS = ['#ff9a45', '#e8b86d', '#7fc8a9', '#e58aa0', '#8fb4ff', '#6fd6ff', '#B99A6B'];

  /* ---------- helpers ---------- */
  const mc = new Map();
  function M(hex, o = {}) {
    const k = hex + JSON.stringify(o, (n, v) => (v && v.isTexture ? v.uuid : v));
    if (!mc.has(k)) mc.set(k, new THREE.MeshStandardMaterial({ color: hex, roughness: 0.7, metalness: 0, ...o }));
    return mc.get(k);
  }
  const E = (hex, i = 2) => M(hex, { emissive: hex, emissiveIntensity: i, roughness: 0.4 });
  const metal = (hex, r = 0.3) => M(hex, { metalness: 0.9, roughness: r });
  const glass = M(0xbfd8e0, { transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1 });
  function mark(m, cast = true) { m.castShadow = cast; m.receiveShadow = true; return m; }
  function R(p, w, h, d, mat, x, y, z, r = 0.05) {
    const m = mark(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, Math.min(w, h, d) * 0.45)), mat));
    m.position.set(x, y, z); p.add(m); return m;
  }
  function B(p, w, h, d, mat, x, y, z) {
    const m = mark(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); p.add(m); return m;
  }
  function C(p, rt, rb, h, mat, x, y, z, seg = 24) {
    const m = mark(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat)); m.position.set(x, y, z); p.add(m); return m;
  }
  function S(p, r, mat, x, y, z, sy = 1) {
    const m = mark(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat)); m.position.set(x, y, z); m.scale.y = sy; p.add(m); return m;
  }
  function canvasTex(w, h, draw, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
    return t;
  }
  const rnd = (a) => (Math.sin(a * 91.7) * 43758.5453) % 1;
  function subway(base, grout, rep) {
    return canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = grout; g.fillRect(0, 0, w, h);
      const bw = 64, bh = 32;
      for (let r = 0; r < 8; r++) for (let c = -1; c < 5; c++) {
        const x = c * bw + (r % 2 ? bw / 2 : 0), v = Math.abs(rnd(r * 7 + c)) * 26 - 13;
        const col = new THREE.Color(base); col.offsetHSL(0, 0, v / 255);
        g.fillStyle = '#' + col.getHexString(); g.fillRect(x + 2, r * bh + 2, bw - 4, bh - 4);
      }
    }, rep);
  }
  function planks(base, rep) {
    return canvasTex(256, 256, (g, w, h) => {
      for (let r = 0; r < 8; r++) {
        const col = new THREE.Color(base); col.offsetHSL(0, 0, (Math.abs(rnd(r + 3)) - 0.5) * 0.08);
        g.fillStyle = '#' + col.getHexString(); g.fillRect(0, r * 32, w, 31);
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, r * 32 + 31, w, 1);
        g.fillRect(((r * 83) % 256), r * 32, 1, 32);
      }
    }, rep);
  }
  function checker(a, b, rep) {
    return canvasTex(128, 128, (g) => { g.fillStyle = a; g.fillRect(0, 0, 128, 128); g.fillStyle = b; g.fillRect(0, 0, 64, 64); g.fillRect(64, 64, 64, 64); }, rep);
  }
  function noise(base, rep) {
    return canvasTex(128, 128, (g, w, h) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,0,0'},.05)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    }, rep);
  }
  function labelTex(text, w, h, color, bg, font, sub) {
    return canvasTex(w, h, (g) => {
      if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
      g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = font; g.fillText(text, w / 2, sub ? h * 0.42 : h / 2);
      if (sub) { g.font = `${h * 0.14}px monospace`; g.globalAlpha = 0.7; g.fillText(sub, w / 2, h * 0.78); }
    });
  }
  function plane(p, w, h, mat, x, y, z) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); p.add(m); return m; }

  const slabMat = M(0x181412, { roughness: 0.85 });
  const trim = E(0xb99a6b, 0.35);
  const rooms = [];
  function shell(i, o) {
    const g = new THREE.Group(); rooms.push(g);
    const floorMat = M(o.floorHex, { map: o.floorMap, bumpMap: o.floorMap, bumpScale: 1.2, roughness: o.floorRough ?? 0.4, metalness: 0.05 });
    const wallMat = M(o.wallHex, { map: o.wallMap, bumpMap: o.wallMap, bumpScale: 2.5, roughness: 0.85 });
    B(g, 15.6, 1.0, 9.4, floorMat, 0, -0.5, 0);
    B(g, 15.6, 1.4, 9.4, slabMat, 0, 5.7, 0);
    B(g, 15, 5.0, 0.3, wallMat, 0, 2.5, -4.35);
    B(g, 0.3, 5.0, 9, wallMat, -7.35, 2.5, 0);
    B(g, 0.3, 5.0, 9, wallMat, 7.35, 2.5, 0);
    // gold edge trim and plaque
    B(g, 15.7, 0.06, 0.06, trim, 0, 0.03, 4.72);
    B(g, 15.7, 0.06, 0.06, trim, 0, 5.0, 4.72);
    const plaque = plane(g, 3.2, 0.5, new THREE.MeshBasicMaterial({ map: labelTex(`0${i + 1} · ${o.name}`, 640, 100, '#B99A6B', null, '34px monospace'), transparent: true }), -5.2, -0.5, 4.71);
    // lights
    const sp = new THREE.SpotLight(o.light, o.spot ?? 120, 40, 0.95, 0.75, 1.6);
    sp.position.set(1.5, 4.7, 8); sp.target.position.set(0, 0.4, -1.5);
    sp.castShadow = true; sp.shadow.mapSize.set(lowPower ? 1024 : 2048, lowPower ? 1024 : 2048);
    sp.shadow.bias = -0.0003; sp.shadow.normalBias = 0.04; sp.shadow.camera.near = 3; sp.shadow.camera.far = 24;
    g.add(sp, sp.target);
    const fill = new THREE.PointLight(o.fill ?? 0xffe2c4, o.fillI ?? 9, 17, 2); fill.position.set(-1, 3.8, 0.5); g.add(fill);
    return g;
  }

  const tags = []; // hotspot anchors
  function tag(room, text, x, y, z) { tags.push({ room, text, v: new THREE.Vector3(x, y, z) }); }
  const steam = [];
  function addSteam(g, x, z, y0, n = 8) {
    for (let k = 0; k < n; k++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: blob, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
      s.userData = { o: k / n, x, z, y0 }; g.add(s); steam.push(s);
    }
  }
  const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();

  /* ---------- model library ---------- */
  const models = makeModels({
    M, E, metal, glass,
    woodTex: (hex, rep) => planks(hex, rep),
    fireTex: canvasTex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h * 0.9, 2, w / 2, h * 0.7, h * 0.75); gr.addColorStop(0, '#fff2b0'); gr.addColorStop(0.25, '#ffa030'); gr.addColorStop(0.6, '#c8300a'); gr.addColorStop(1, '#2a0a04'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }),
  });
  const P = (g, m, x, y, z, ry = 0, s = 1) => { m.position.set(x, y, z); m.rotation.y = ry; if (s !== 1) m.scale.multiplyScalar(s); g.add(m); return m; };
  let flame, flameLight, ovenGlow, chand;

  /* ================= 00 FOOD PRODUCTION KITCHEN ================= */
  {
    const g = shell(0, { name: 'FOOD PRODUCTION', wallHex: 0xf0e8de, wallMap: subway('#8a6a5a', '#2a1c16', [3.4, 1.8]), floorHex: 0x9a9aa4, floorMap: checker('#55565e', '#3d3e45', [7, 4.5]), light: 0xffc690, spot: 150 });
    const steel = metal(0xc9ccd4, 0.35), dark = M(0x1b1b20, { roughness: 0.3, metalness: 0.4 });
    R(g, 8.6, 1.3, 2.6, steel, 1.4, 0.65, -0.7, 0.04); R(g, 8.8, 0.16, 2.8, dark, 1.4, 1.38, -0.7, 0.03);
    for (let k = 0; k < 4; k++) { R(g, 1.9, 0.9, 0.04, M(0xaab0bb, { metalness: .8, roughness: .4 }), -0.5 + k * 2.1, 0.7, 0.62, 0.02); R(g, 0.5, 0.04, 0.05, metal(0xe4e7ec, .2), -0.5 + k * 2.1, 1.05, 0.67, 0.015); }
    R(g, 3.4, 0.9, 2.2, steel, 0.0, 0.45, 2.5, 0.04); R(g, 3.6, 0.1, 2.4, dark, 0, 0.95, 2.5, 0.03);
    R(g, 0.7, 0.05, 0.9, M(0xb58a52, { roughness: .6 }), 5.25, 1.49, -0.3, 0.02);
    for (const [x, z] of [[5.05, -0.3], [5.3, -0.1], [5.3, -0.5]]) S(g, 0.13, M(0xcf2b1f, { roughness: 0.25 }), x, 1.62, z);
        // pan + flame
    const pan = P(g, models.fryPan(), -1.6, 1.46, -0.5); const burner = C(pan, 0.3, 0.3, 0.02, E(0x5aa0ff, 1.2), 0, -0.04, 0, 24);
    flame = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.95, 14), E(0xff8a2a, 3.0)); flame.position.y = 0.62; pan.add(flame);
    const fl2 = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.6, 12), E(0xffd36a, 4)); fl2.position.y = 0.45; pan.add(fl2);
    flameLight = new THREE.PointLight(0xff8a2a, 6, 8, 2); flameLight.position.set(-1.6, 2.5, 0.2); g.add(flameLight);
    P(g, models.steelPot({ r: 0.72, h: 1.05 }), 1.2, 1.46, -0.5);
    P(g, models.copperPot({ r: 0.85, h: 1.2 }), 3.8, 1.46, -0.5);
    R(g, 6.2, 0.5, 2.4, M(0x16161a, { metalness: .6, roughness: .4 }), -0.5, 4.35, -0.9, 0.06); B(g, 1.3, 0.9, 1.0, M(0x16161a), -0.5, 4.8, -1.4);
    B(g, 5.6, 0.04, 0.12, E(0xff7a2a, 2.0), -0.5, 4.08, 0.1);
    B(g, 5.6, 0.05, 0.05, metal(0xb0b3ba), 1.0, 3.7, -4.0);
    for (let k = 0; k < 5; k++) {
      const x = -0.6 + k * 0.95; B(g, 0.03, 0.4, 0.03, metal(0xb0b3ba), x, 3.5, -4.0);
      if (k % 2) P(g, models.copperPot({ r: 0.28, h: 0.26, lid: false }), x, 2.7, -3.95, 0, 1); else P(g, models.ladle(), x, 2.8, -3.95);
    }
    for (let r = 0; r < 2; r++) { B(g, 3.2, 0.06, 0.4, M(0x4a3426), -5.2, 2.2 + r * 0.9, -3.95); for (let k = 0; k < 6; k++) P(g, models.jar([0xd2b48c, 0x8a5a3a, 0xa8c08a][k % 3]), -6.4 + k * 0.5, 2.23 + r * 0.9, -3.95); }
    addSteam(g, 1.2, -0.5, 3.0, 8); addSteam(g, 3.8, -0.5, 3.0, 8);
    tag(0, 'Chef Mode: ON', -1.6, 2.5, -0.5); tag(0, 'Food production', 3.8, 3.2, -0.5);
  }

  /* ================= 01 BAKERY & CONFECTIONERY ================= */
  {
    const g = shell(1, { name: 'BAKERY & CONFECTIONERY', wallHex: 0xf3e3cf, wallMap: subway('#d9bf9f', '#8f7358', [3.6, 1.8]), floorHex: 0xc7a782, floorMap: checker('#c9ad88', '#a98b66', [7, 4.5]), light: 0xffd0a0, fill: 0xffd7b0 });
    const wood = M(0x6b4430), cream = M(0xf5eadb, { roughness: .5 });
    const ov = P(g, models.oven({ tex: subway('#9a4434', '#3a1a12', [2, 1.4]) }), -4.7, 0, -2.9); ovenGlow = ov.userData.glow;
    const ol = new THREE.PointLight(0xff7a30, 7, 7, 2); ol.position.set(-4.7, 1.3, -1.0); g.add(ol);
    for (const x of [-1.9, -0.1]) for (const z of [-2.2, -1.0]) B(g, 0.05, 3.0, 0.05, metal(0xaeb2ba), x, 1.5, z);
    for (let r = 0; r < 5; r++) {
      B(g, 1.9, 0.04, 1.3, metal(0xaeb2ba), -1.0, 0.5 + r * 0.55, -1.6);
      for (let k = 0; k < 4; k++) P(g, models.baguette(1.0), -1.0, 0.59 + r * 0.55, -2.0 + k * 0.3, 0.02 * k);
    }
    R(g, 5.2, 1.3, 1.4, cream, 3.8, 0.65, -1.6, 0.05); R(g, 5.4, 0.12, 1.6, M(0x9a6a4a, { roughness: .4 }), 3.8, 1.36, -1.6, 0.03);
    for (const x of [1.3, 6.3]) B(g, 0.04, 1.0, 1.2, metal(0xd7b46a, .3), x, 1.9, -1.6); B(g, 5.1, 0.04, 1.3, metal(0xd7b46a, .3), 3.8, 2.43, -1.6); B(g, 5.0, 0.04, 1.2, metal(0xd7b46a, .3), 3.8, 1.89, -1.6);
    B(g, 5.0, 1.0, 1.2, glass, 3.8, 1.9, -1.6);
    [[2.3, 0xf4b6c8], [3.7, 0xf5eadb], [5.1, 0x6b3a26]].forEach(([x, c]) => P(g, models.cake({ color: c, tiers: 2, r: 0.42 }), x, 1.42, -1.6));
    for (let k = 0; k < 6; k++) P(g, models.croissant(), 2.0 + k * 0.5, 1.95, -1.25, 0.2);
    for (let k = 0; k < 7; k++) P(g, models.macaron([0xf5a3b8, 0xa8d8b9, 0xf7e19a, 0xc6a6e0][k % 4]), 2.0 + k * 0.28, 1.42, -1.95);
    R(g, 3.2, 0.12, 1.6, M(0xb8946a, { roughness: .5 }), -1.8, 1.0, 2.2, 0.03); for (const [x, z] of [[-3.2, 1.5], [-0.4, 1.5], [-3.2, 2.9], [-0.4, 2.9]]) R(g, 0.1, 1.0, 0.1, wood, x, 0.5, z, 0.02);
    plane(g, 4.6, 0.9, new THREE.MeshBasicMaterial({ map: labelTex('Bakery & Pastry', 900, 180, '#ff9fc2', null, 'italic 110px Georgia'), transparent: true, toneMapped: false }), 1.2, 3.7, -4.18);
    [-3.2, 0.6, 4.4].forEach((x) => P(g, models.pendant({ i: 0.9 }), x, 3.3, 1.0));
    tag(1, 'Bakery & pastry', -4.7, 2.7, -2.0); tag(1, 'Confectionery', 3.8, 2.7, -1.6);
  }

  /* ================= 02 TRAINING RESTAURANT & BAR ================= */
  {
    const g = shell(2, { name: 'RESTAURANT & BAR', wallHex: 0xd8bfae, wallMap: planks('#6a4634', [2, 1]), floorHex: 0xd8bfae, floorMap: planks('#7a5642', [4, 3]), light: 0xffc07a, spot: 230, fill: 0xffc99a, fillI: 14, floorRough: 0.3 });
    const gold = metal(0xc9a24d, 0.25);
    R(g, 5.8, 1.5, 1.3, M(0x0f1a22, { roughness: 0.3, metalness: .2 }), 3.9, 0.75, -1.9, 0.05); R(g, 6.0, 0.14, 1.5, M(0xe3d3b0, { roughness: .25 }), 3.9, 1.57, -1.9, 0.04);
    for (let k = 0; k < 10; k++) R(g, 0.4, 1.2, 0.03, M(0x1b2a34, { roughness: .35 }), 1.5 + k * 0.58, 0.8, -1.22, 0.01);
    B(g, 5.8, 0.05, 0.06, gold, 3.9, 0.32, -1.2);
    for (let k = 0; k < 4; k++) P(g, models.stool({ seat: [0x2a6b6b, 0x7a2a2a][k % 2] }), 2.4 + k * 1.05, 0, -0.7);
    for (let r = 0; r < 3; r++) {
      B(g, 4.8, 0.05, 0.3, M(0xe9e2d2), 3.9, 2.3 + r * 0.6, -4.0); B(g, 4.8, 0.03, 0.04, E(0xffc27a, 1.1), 3.9, 2.3 + r * 0.6 - 0.04, -3.88);
      for (let b = 0; b < 12; b++) P(g, models.bottle([0x2f5a3a, 0x7a5a1a, 0x5a1a1a][b % 3]), 1.7 + b * 0.4, 2.33 + r * 0.6, -4.0);
    }
    [[-3.9, 0.3], [0.1, 1.6]].forEach(([x, z], ti) => {
      P(g, models.roundTable(), x, 0, z);
      for (const [dx, dz] of [[-1.15, 0.15], [1.15, 0.15], [0.1, 1.1]]) P(g, models.chair({ seat: ti ? 0x2a4a5a : 0x7a2a2a }), x + dx, 0, z + dz, Math.atan2(-dx, -dz));
      for (const dx of [-0.25, 0.25]) P(g, models.wineGlass(), x + dx, 0.765, z + 0.25);
      C(g, 0.06, 0.06, 0.12, M(0xefe6d2, { roughness: .5 }), x - 0.1, 0.83, z - 0.1, 12); S(g, 0.03, E(0xffd27a, 3), x - 0.1, 0.92, z - 0.1, 1.6);
      R(g, 0.35, 0.01, 0.35, M(0x8a2a2a, { roughness: .9 }), x, 0.775, z + 0.35, 0.005);
    });
    [-4.0, -0.4, 2.8].forEach((x) => P(g, models.pendant({ i: 0.9 }), x, 3.4, 0.8));
    tag(2, 'Training bar', 3.9, 2.0, -1.9); tag(2, 'Table service', -3.9, 1.8, 0.3);
  }

  /* ================= 03 FRONT OFFICE LAB ================= */
  {
    const g = shell(3, { name: 'FRONT OFFICE', wallHex: 0xc29a8f, wallMap: noise('#c29a8f', [2, 1]), floorHex: 0xe2dccf, floorMap: checker('#e6e0d4', '#9a948a', [6, 4]), light: 0xffcf96, floorRough: 0.2 });
    const gold = metal(0xc9a24d, 0.25);
    R(g, 6.4, 1.45, 1.3, M(0x1b1210, { roughness: .45 }), 1.2, 0.72, -2.3, 0.04); for (let k = 0; k < 8; k++) B(g, 6.42, 0.05, 1.34, M(0x3a2a22, { roughness: .5 }), 1.2, 0.2 + k * 0.17, -2.3);
    R(g, 6.6, 0.12, 1.5, M(0xe7d4b0, { roughness: .2 }), 1.2, 1.5, -2.3, 0.04);
    P(g, models.monitor(new THREE.MeshBasicMaterial({ color: 0x6fb6ff, toneMapped: false })), 0.0, 1.56, -2.5, 0, 0.7);
    C(g, 0.1, 0.12, 0.06, gold, -1.6, 1.59, -2.0, 18); S(g, 0.06, gold, -1.6, 1.66, -2.0, 0.8);
    R(g, 3.2, 1.6, 0.1, M(0x2a1a14), 1.2, 3.1, -4.12, 0.03);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 10; k++) { B(g, 0.12, 0.14, 0.05, gold, -0.1 + k * 0.27 + 0.15, 2.55 + r * 0.33, -4.04); }
    plane(g, 2.6, 0.4, new THREE.MeshBasicMaterial({ map: labelTex('FRONT OFFICE', 520, 80, '#e7d4b0', null, '44px Georgia'), transparent: true }), 1.2, 4.0, -4.17);
    R(g, 3.8, 0.05, 2.4, M(0x7d1527, { roughness: 1 }), -3.8, 0.03, 1.2, 0.02);
    P(g, models.sofa({ w: 2.5, color: 0xbdb8c0 }), -4.7, 0, 0.7);
    P(g, models.sofa({ w: 1.15, color: 0x8d93b0 }), -2.4, 0, 1.6, -0.5);
    for (const x of [-5.2, -3.9]) { const p = models.pillow(0.5, 0.45, 0xd4a0b0); p.position.set(x, 0.72, 0.8); p.rotation.x = -1.2; g.add(p); }
    P(g, models.plant({ s: 1.5 }), -6.4, 0, -3.3);
    P(g, models.bellTrolley(), 5.8, 0, -0.6);
    chand = P(g, models.chandelier(), 0, 4.3, -0.3);
    [-2.4, 4.9].forEach((x) => R(g, 0.25, 0.45, 0.15, E(0xfff0c8, 1.4), x, 3.2, -4.1, 0.05));
    tag(3, 'Reservations', 1.2, 2.2, -2.3); tag(3, 'Check-in & check-out', 5.8, 2.7, -0.6);
  }

  /* ================= 04 HOUSEKEEPING & GUEST ROOM ================= */
  {
    const g = shell(4, { name: 'HOUSEKEEPING & GUEST ROOM', wallHex: 0xa38b86, wallMap: noise('#a38b86', [2, 1]), floorHex: 0x8c8f9a, floorMap: noise('#8c8f9a', [6, 4]), floorRough: 0.95, light: 0xffd7a8 });
    R(g, 7, 0.03, 4.6, M(0xa9835b, { roughness: 1 }), -0.5, 0.02, -0.5, 0.01);
    P(g, models.bed(), -0.5, 0, -1.6);
    for (const x of [-4.3, 3.3]) { P(g, models.nightstand(), x, 0, -3.3); P(g, models.tableLamp(), x, 1.0, -3.3); }
    P(g, models.curtain(2.2, 3.7), 6.95, 2.4, -2.0, -Math.PI / 2); P(g, models.curtain(2.2, 3.7), 6.95, 2.4, 0.4, -Math.PI / 2);
    plane(g, 3.4, 2.6, E(0x9fc6ff, 1.0), 7.18, 2.6, -0.8).rotation.y = -Math.PI / 2;
    R(g, 1.5, 1.1, 0.06, M(0xd9a441), -0.5, 3.5, -4.1, 0.02); S(g, 0.32, M(0xc8452f), -0.8, 3.5, -4.05); S(g, 0.22, M(0xe9e2d2), -0.1, 3.4, -4.05);
    P(g, models.sofa({ w: 1.15, color: 0x6b4a42 }), 4.6, 0, 1.6, -0.6);
    P(g, models.cart(), -5.5, 0, 1.5, 0.2);
    P(g, models.plant({ s: 1.1 }), 6.2, 0, 2.6);
    tag(4, 'Room management', -5.5, 2.3, 1.5); tag(4, 'Training guest room', -0.5, 2.3, -1.6);
  }

  /* ================= 05 HOSPITALITY TECHNOLOGY & FOOD SAFETY ================= */
  {
    const g = shell(5, { name: 'TECH & FOOD SAFETY', wallHex: 0xdfe6ea, wallMap: subway('#cfd9de', '#8e9aa2', [3.6, 1.8]), floorHex: 0xb9c0c8, floorMap: checker('#c3cad2', '#a2abb4', [7, 4.5]), light: 0xcfe6ff, fill: 0xdcecff, fillI: 11, floorRough: 0.25 });
    const scr = (txt) => new THREE.MeshBasicMaterial({ map: canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#0c2a3f'; c.fillRect(0, 0, w, h); c.fillStyle = '#6fd6ff'; c.fillRect(10, 10, w - 20, 16); for (let r = 0; r < 5; r++) { c.fillStyle = r % 2 ? '#2b6e92' : '#3d92bd'; c.fillRect(14, 40 + r * 20, 60 + ((r * 53) % 130), 12); } c.fillStyle = '#e8f6ff'; c.font = '14px monospace'; c.fillText(txt, 14, 22); }), toneMapped: false });
    for (const x of [-6.2, -4.2, -2.2]) { P(g, models.desk(1.8), x, 0, -2.6); P(g, models.monitor(scr('HOTEL OPS')), x, 1.03, -2.85, 0, 0.9); P(g, models.deskChair(), x, 0, -1.7, Math.PI + (x * 0.03)); R(g, 0.8, 0.03, 0.28, M(0x303036), x, 1.05, -2.35, 0.01); }
    plane(g, 3.0, 1.7, scr('RESERVATIONS'), -4.2, 3.4, -4.17);
    const st = metal(0xd2d6dd, 0.3);
    R(g, 4.6, 1.2, 1.8, st, 4.2, 0.6, -2.4, 0.04); R(g, 4.7, 0.1, 1.9, metal(0xe4e7ec, .2), 4.2, 1.25, -2.4, 0.03);
    R(g, 1.1, 0.14, 0.9, M(0x1a1a1f), 2.9, 1.3, -2.4, 0.03); B(g, 0.05, 0.5, 0.05, metal(0xe4e7ec, .15), 2.9, 1.6, -2.7); B(g, 0.05, 0.05, 0.4, metal(0xe4e7ec, .15), 2.9, 1.85, -2.5);
    [0xd93a3a, 0x2f6fd0, 0x3fa04a, 0xe8c63a].forEach((c, k) => R(g, 0.6, 0.05, 0.42, M(c, { roughness: .4 }), 3.8 + k * 0.7, 1.33, -2.3, 0.02));
    C(g, 0.02, 0.02, 0.5, metal(0xe4e7ec, .2), 6.0, 1.6, -2.3, 8); S(g, 0.05, E(0xff4a3a, 1.5), 6.0, 1.9, -2.3);
    R(g, 2.4, 1.5, 0.06, M(0x1f6f4a), 4.2, 3.2, -4.15, 0.03);
    plane(g, 2.3, 1.4, new THREE.MeshBasicMaterial({ map: labelTex('FOOD SAFETY', 480, 290, '#ffffff', null, 'bold 64px Arial', '& HYGIENE'), transparent: true }), 4.2, 3.2, -4.11);
    R(g, 2.2, 1.2, 1.0, st, 6.3, 0.6, 1.4, 0.04); R(g, 0.9, 0.12, 0.5, M(0x333338), 6.3, 1.26, 1.4, 0.02);
    R(g, 5.6, 0.06, 0.5, E(0xeaf4ff, 1.4), -0.5, 4.9, -1.0, 0.02); R(g, 5.6, 0.06, 0.5, E(0xeaf4ff, 1.4), 4.2, 4.9, -1.0, 0.02);
    tag(5, 'Computer training', -4.2, 2.4, -2.9); tag(5, 'Food safety & hygiene', 4.2, 4.2, -2.4);
  }

  /* ---------- ROOM WITHIN ROOM: every room is a scale model standing inside the previous one ---------- */
  const SH = 0.14; // model scale: a small, easily-missed model on a high back shelf
  const SHELF_X = [5.5, 5.5, -5.4, -5.4, -5.4];
  const NEST = SHELF_X.map((x) => ({ p: [x, 3.04 + SH, -3.45], s: SH }));
  function shelf(g, x) {
    R(g, 3.0, 0.08, 1.6, M(0x2a1a12, { roughness: 0.5 }), x, 3.0, -3.4, 0.02);
    for (const sx of [-1.2, 1.2]) { B(g, 0.06, 0.06, 1.3, metal(0xc9a24d, 0.3), x + sx, 2.93, -3.55); B(g, 0.06, 0.45, 0.06, metal(0xc9a24d, 0.3), x + sx, 2.7, -4.15); }
  }
  SHELF_X.forEach((x, k) => shelf(rooms[k], x));
  rooms.forEach((r) => { r.userData.lights = []; r.traverse((o) => { if (o.isLight) r.userData.lights.push(o); }); });
  scene.add(rooms[0]);
  NEST.forEach((n, k) => { rooms[k + 1].position.set(...n.p); rooms[k + 1].scale.setScalar(n.s); rooms[k].add(rooms[k + 1]); });
  scene.updateMatrixWorld(true);
  rooms.forEach((r) => { // lights keep their physical brightness at model scale
    const S = r.matrixWorld.getMaxScaleOnAxis();
    r.userData.lights.forEach((L) => { L.intensity *= Math.pow(S, L.decay); L.distance *= S; if (L.shadow) { L.shadow.camera.near *= S; L.shadow.camera.far *= S; L.shadow.normalBias *= S; } });
  });

  /* ---------- post ---------- */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.42, 0.55, 0.95);
  if (!lowPower) composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const film = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, time: { value: 0 }, amt: { value: 0.035 } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;uniform float time,amt;varying vec2 vUv;float r(vec2 s){return fract(sin(dot(s,vec2(12.9898,78.233)))*43758.5453);}void main(){vec4 c=texture2D(tDiffuse,vUv);float v=smoothstep(.95,.22,distance(vUv,vec2(.5)));c.rgb*=mix(.55,1.,v);c.rgb+=(r(vUv*900.+time)-.5)*amt;gl_FragColor=c;}',
  });
  const warp = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, amt: { value: 0 }, center: { value: new THREE.Vector2(0.5, 0.5) }, tint: { value: new THREE.Color(1, 0.6, 0.3) } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D tDiffuse;uniform float amt;uniform vec2 center;uniform vec3 tint;varying vec2 vUv;
    void main(){
      vec2 d=vUv-center; float r=length(d); float k=amt*0.17; vec3 col=vec3(0.);
      for(int i=0;i<14;i++){ float f=float(i)/13.; vec2 uv=vUv-d*k*f;
        col.r+=texture2D(tDiffuse,uv-d*amt*0.014).r; col.g+=texture2D(tDiffuse,uv).g; col.b+=texture2D(tDiffuse,uv+d*amt*0.014).b; }
      col/=14.;
      col=mix(col,col*(1.+tint*0.5)+tint*0.06,amt*0.6);
      col*=1.-amt*0.35*smoothstep(0.2,0.9,r);
      gl_FragColor=vec4(col,1.);
    }`,
  });
  warp.enabled = false;
  composer.addPass(warp);
  composer.addPass(film);

  /* ---------- ui wiring ---------- */
  const $ = (sel) => root.querySelector(sel), $$ = (sel) => [...root.querySelectorAll(sel)];
  const J = $('.ah-journey'), caps = $$('.ah-cap'), bar = $('.ah-bar'), dots = $$('.ah-dot'), counter = $('.ah-count');
  const tagEls = tags.map((t) => { const e = document.createElement('div'); e.className = 'ah-tag ah-fixed'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<i></i>' + t.text; root.appendChild(e); return e; });

  let cachedMetrics = null;
  function updateMetrics() {
    const vh = innerHeight, top = J.getBoundingClientRect().top + scrollY;
    cachedMetrics = { top, start: top, end: top + J.offsetHeight - vh };
    return cachedMetrics;
  }
  function metrics() { return cachedMetrics || updateMetrics(); }
  function progress() { const { start, end } = metrics(); return Math.min(1, Math.max(0, (scrollY - start) / (end - start))); }
  function goTo(i) { const { start, end } = metrics(); scrollTo({ top: start + (i / 6) * (end - start), behavior: reduce ? 'auto' : 'smooth' }); }
  on('keydown', (e) => { if (['ArrowDown', 'PageDown'].includes(e.key) && e.altKey) { e.preventDefault(); goTo(Math.min(6, Math.round(rig.cur) + 1)); } });
  const ease = (x) => x * x * (3 - 2 * x), clamp = (x) => Math.min(1, Math.max(0, x));
  function pathPos(p) { const t = p * 6, i = Math.min(5, Math.floor(t)), f = t - i; return i + (i === 0 ? ease(clamp(f / 0.75)) : ease(clamp((f - 0.25) / 0.5))); }

  let lastIdx = -1;
  function setIdx(idx) {
    if (idx === lastIdx) return; lastIdx = idx;
    caps.forEach((c, i) => { c.classList.toggle('on', i === idx); c.setAttribute('aria-hidden', String(i !== idx)); });
    dots.forEach((d, i) => d.classList.toggle('on', i === idx));
    root.style.setProperty('--acc', ACCENTS[idx]);
    counter.textContent = String(Math.min(idx + 1, 6)).padStart(2, '0') + ' / 06';
  }
  let baseFov = 38;
  const tints = ACCENTS.map((h) => new THREE.Color(h)), tmpc = new THREE.Vector3(), mpos = new THREE.Vector3();
  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h); composer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.5 : 2));
    camera.aspect = w / h; baseFov = w / h < 1 ? 64 : w / h < 1.5 ? 48 : 38; camera.fov = baseFov; camera.updateProjectionMatrix();
    updateMetrics();
  }
  on('resize', resize); resize();
  const rig = { cur: 0, tgt: 0, mx: 0, my: 0 };
  on('pointermove', (e) => { rig.mx = e.clientX / innerWidth - 0.5; rig.my = e.clientY / innerHeight - 0.5; }, { passive: true });

  const t0 = performance.now(); let intro = 0; const tmp = new THREE.Vector3();
  const cl = new THREE.Vector3(), tl = new THREE.Vector3(), pa = new THREE.Vector3(), pb = new THREE.Vector3(), ta = new THREE.Vector3(), tb = new THREE.Vector3(), mp = new THREE.Vector3(), pos = new THREE.Vector3(), tgt = new THREE.Vector3(), cw = new THREE.Vector3(), tw = new THREE.Vector3();
  const wp = (k, P, T) => { P.copy(cl).applyMatrix4(rooms[k].matrixWorld); T.copy(tl).applyMatrix4(rooms[k].matrixWorld); };
  const fix = (A, B, sc, out) => out.copy(B).addScaledVector(A, -sc).multiplyScalar(1 / (1 - sc)); // fixed point of x -> x*sc about which A maps to B
  let raf = 0, wasIn = null, destroyed = false;
  function frame() {
    raf = requestAnimationFrame(frame);
    // pause all work while the hero is off-screen (the fixed layers are hidden via .is-out)
    const jr = J.getBoundingClientRect(), inView = jr.bottom > 0 && jr.top < innerHeight;
    if (inView !== wasIn) { root.classList.toggle('is-out', !inView); wasIn = inView; }
    if (!inView) return;
    const t = (performance.now() - t0) / 1000;
    rig.tgt = pathPos(progress());
    rig.cur += (rig.tgt - rig.cur) * (reduce ? 1 : 0.15);
    const c = rig.cur;
    setIdx(Math.min(6, Math.round(c)));
    bar.style.transform = `scaleY(${(c / 6).toFixed(4)})`;
    intro = reduce ? 1 : Math.min(1, intro + 0.0065); const ie = 1 - Math.pow(1 - intro, 3);

    const off = camera.aspect > 1.3 ? -1.3 - 1.3 * clamp(c) : 0;
    const px = reduce ? 0 : rig.mx * 1.4, py = reduce ? 0 : -rig.my * 0.6;
    const sway = reduce ? 0 : Math.sin(t * 0.22) * 0.5;
    cl.set(px + off + sway, 2.5 + py + (reduce ? 0 : Math.sin(t * 0.4) * 0.06), 17.5 - ie * 2.0);
    tl.set(px * 0.25 + off, 2.4, 0);
    let unit, amt = 0, tintIdx = 1;
    if (c <= 5) {
      const k = Math.min(4, Math.floor(c)), e = c - k, sc = rooms[k + 1].scale.x, r = Math.pow(sc, e);
      wp(k, pa, ta); wp(k + 1, pb, tb);
      fix(pa, pb, sc, mp); mpos.copy(mp); pos.copy(pa).sub(mp).multiplyScalar(r).add(mp);
      amt = Math.pow(Math.sin(Math.PI * e), 1.2); tintIdx = k + 1;
      fix(ta, tb, sc, mp); tgt.copy(ta).sub(mp).multiplyScalar(r).add(mp);
      unit = rooms[k].matrixWorld.getMaxScaleOnAxis() * r;
    } else { // finale: zoom all the way back out through every room, then widen
      const e = c - 5, e1 = clamp(e / 0.8), e2 = ease(clamp((e - 0.8) / 0.2)), S = rooms[5].matrixWorld.getMaxScaleOnAxis(), r = Math.pow(S, -e1);
      wp(5, pa, ta); wp(0, pb, tb);
      fix(pb, pa, S, mp); mpos.copy(mp); pos.copy(pa).sub(mp).multiplyScalar(r).add(mp);
      amt = 0.8 * Math.pow(Math.sin(Math.PI * e1), 1.2); tintIdx = 6;
      fix(tb, ta, S, mp); tgt.copy(ta).sub(mp).multiplyScalar(r).add(mp);
      unit = Math.pow(S, 1 - e1);
      pos.lerp(cw.set(off - 1.0, 4.4, 27), e2); tgt.lerp(tw.set(off - 1.0, 1.7, 0), e2); unit += (1 - unit) * e2;
    }
    camera.position.copy(pos); camera.lookAt(tgt);
    if (reduce) amt = 0;
    camera.fov = baseFov * (1 + 0.22 * amt);
    camera.near = 0.04 * unit; camera.far = 900 * unit; camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    tmpc.copy(mpos).project(camera);
    const cx = tmpc.z < 1 && isFinite(tmpc.x) ? clamp(tmpc.x * 0.5 + 0.5) : 0.5, cy = tmpc.z < 1 && isFinite(tmpc.y) ? clamp(tmpc.y * 0.5 + 0.5) : 0.5;
    warp.enabled = amt > 0.004; warp.uniforms.amt.value = amt; warp.uniforms.center.value.set(cx, cy); warp.uniforms.tint.value.copy(tints[tintIdx]);
    if (!lowPower) bloom.strength = 0.42 + 0.5 * amt;
    scene.fog.near = 40 * unit; scene.fog.far = 220 * unit;

    flame.scale.set(1 + Math.sin(t * 17) * 0.1, 1 + Math.sin(t * 23 + 1) * 0.2, 1 + Math.sin(t * 19) * 0.1);
    flameLight.intensity = 6 + Math.sin(t * 21) * 1.5 + Math.sin(t * 13);
    ovenGlow.scale.set(1 + Math.sin(t * 7) * 0.02, 1 + Math.sin(t * 9) * 0.05, 1);
    chand.rotation.y = t * 0.15;
    steam.forEach((s) => { const k = (t * 0.26 + s.userData.o) % 1; s.position.set(s.userData.x + Math.sin(k * 6 + s.userData.o * 9) * 0.25, s.userData.y0 + k * 1.8, s.userData.z); s.scale.setScalar(0.35 + k * 0.9); s.material.opacity = Math.sin(k * Math.PI) * 0.2; });
    film.uniforms.time.value = t;

    // hotspots + counter appear as soon as you start scrolling past the hero banner
    const hv = clamp((scrollY - metrics().top - innerHeight * 0.25) / (innerHeight * 0.35));
    counter.style.opacity = (hv * 0.7).toFixed(2);
    tags.forEach((tg, i) => {
      const el = tagEls[i], vis = small ? 0 : clamp(1 - Math.abs(c - tg.room) * 2.6) * (lastIdx > 5 ? 0 : 1) * hv;
      rooms[tg.room].localToWorld(tmp.copy(tg.v)).project(camera);
      el.style.opacity = vis.toFixed(2);
      el.style.transform = `translate(${((tmp.x + 1) / 2) * innerWidth}px,${((1 - tmp.y) / 2) * innerHeight}px) translate(-50%,-140%)`;
    });
    composer.render();
  }
  renderer.shadowMap.needsUpdate = true;

  frame();
  requestAnimationFrame(() => requestAnimationFrame(() => { if (!destroyed) root.classList.add('ready'); }));

  function destroy() {
    destroyed = true; cancelAnimationFrame(raf); offs.forEach((f) => f()); tagEls.forEach((e) => e.remove());
    const seen = new Set();
    scene.traverse((o) => {
      if (o.geometry && !seen.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); }
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach((m) => { if (seen.has(m)) return; seen.add(m); for (const k in m) { const v = m[k]; if (v && v.isTexture) v.dispose(); } m.dispose(); });
    });
    try { scene.environment?.dispose(); pmrem.dispose(); composer.passes.forEach((p) => p.dispose?.()); composer.dispose?.(); } catch (e) { /* ignore */ }
    renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    root.classList.remove('ready', 'is-out');
  }
  return { goTo, destroy };
}