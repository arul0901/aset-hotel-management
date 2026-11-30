import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/* Hand-modelled prop library. Every factory returns a THREE.Group standing on y=0, centred on x/z. */
export function makeModels(c) {
  const { M, E, metal, glass, woodTex } = c;
  const V2 = (a) => a.map(([r, y]) => new THREE.Vector2(r, y));
  const lathe = (pts, seg = 36) => new THREE.LatheGeometry(V2(pts), seg);
  const RB = (w, h, d, r = 0.05, s = 4) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, Math.min(w, h, d) * 0.45));
  const fin = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
  const add = (g, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
  const cyl = (rt, rb, h, seg = 20) => new THREE.CylinderGeometry(rt, rb, h, seg);
  const wood = (hex, rep = [1, 1]) => M(hex, { map: woodTex ? woodTex('#' + new THREE.Color(hex).getHexString(), rep) : null, roughness: 0.55 });

  /* ---- seating ---- */
  function chair({ frame = 0x2b1710, seat = 0x7a2a2a } = {}) {
    const g = new THREE.Group(), fm = wood(frame, [1, 2]), sm = M(seat, { roughness: 0.85 });
    for (const [x, z, s] of [[-0.23, 0.22, 1], [0.23, 0.22, 1], [-0.23, -0.22, -1], [0.23, -0.22, -1]]) {
      const l = add(g, cyl(0.024, 0.016, 0.72, 10), fm, x * 1.05, 0.36, z * 1.08); l.rotation.x = s * 0.05; l.rotation.z = -Math.sign(x) * 0.03;
    }
    for (const y of [0.18, 0.3]) { add(g, cyl(0.011, 0.011, 0.46, 6), fm, 0, y, 0.22).rotation.z = Math.PI / 2; add(g, cyl(0.011, 0.011, 0.44, 6), fm, 0.24, y, 0).rotation.x = Math.PI / 2; add(g, cyl(0.011, 0.011, 0.44, 6), fm, -0.24, y, 0).rotation.x = Math.PI / 2; }
    add(g, RB(0.56, 0.05, 0.54, 0.03), fm, 0, 0.7, 0);
    add(g, RB(0.5, 0.07, 0.48, 0.035, 5), sm, 0, 0.76, 0.01);
    for (const x of [-0.24, 0.24]) { const p = add(g, cyl(0.022, 0.02, 0.62, 10), fm, x, 1.05, -0.27); p.rotation.x = -0.12; }
    const sh = new THREE.Shape(); sh.moveTo(-0.25, 0); sh.lineTo(0.25, 0); sh.lineTo(0.25, 0.26); sh.quadraticCurveTo(0, 0.34, -0.25, 0.26); sh.lineTo(-0.25, 0);
    const bk = add(g, new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 3 }), sm, 0, 0.85, -0.3); bk.rotation.x = -0.12;
    add(g, RB(0.5, 0.05, 0.04, 0.02), fm, 0, 1.2, -0.325).rotation.x = -0.12;
    return fin(g);
  }
  function stool({ seat = 0x2a6b6b } = {}) {
    const g = new THREE.Group(), ch = metal(0xc9a24d, 0.25);
    add(g, lathe([[0, 0], [0.22, 0], [0.23, 0.02], [0.2, 0.04], [0.04, 0.05], [0, 0.05]]), ch);
    add(g, cyl(0.03, 0.03, 0.62, 12), ch, 0, 0.35, 0);
    add(g, new THREE.TorusGeometry(0.19, 0.012, 8, 28), ch, 0, 0.26, 0).rotation.x = Math.PI / 2;
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; add(g, cyl(0.008, 0.008, 0.19, 5), ch, Math.cos(a) * 0.095, 0.26, Math.sin(a) * 0.095).rotation.set(Math.sin(a) * 0, 0, 0); g.children[g.children.length - 1].rotation.z = Math.PI / 2; g.children[g.children.length - 1].rotation.y = -a; }
    add(g, lathe([[0, 0.66], [0.24, 0.66], [0.27, 0.69], [0.27, 0.75], [0.22, 0.8], [0.1, 0.82], [0, 0.82]]), M(seat, { roughness: 0.55 }));
    add(g, new THREE.TorusGeometry(0.255, 0.012, 8, 32), ch, 0, 0.69, 0).rotation.x = Math.PI / 2;
    return fin(g);
  }
  function sofa({ w = 2.4, color = 0xb9b4bb, feet = 0x2b1710 } = {}) {
    const g = new THREE.Group(), fab = M(color, { roughness: 0.95 }), dk = M(new THREE.Color(color).multiplyScalar(0.55).getHex(), { roughness: 0.9 });
    add(g, RB(w, 0.32, 0.95, 0.08), fab, 0, 0.3, 0);
    const n = w > 1.6 ? 3 : 1, cw = (w - 0.5) / n;
    for (let k = 0; k < n; k++) add(g, RB(cw - 0.02, 0.2, 0.78, 0.09, 6), fab, -((n - 1) * cw) / 2 + k * cw, 0.52, 0.08);
    const bk = add(g, RB(w - 0.1, 0.62, 0.24, 0.1, 6), fab, 0, 0.75, -0.36); bk.rotation.x = -0.1;
    for (let k = 0; k < n; k++) { const bc = add(g, RB(cw - 0.06, 0.42, 0.16, 0.08, 6), fab, -((n - 1) * cw) / 2 + k * cw, 0.8, -0.22); bc.rotation.x = -0.18; }
    for (const s of [-1, 1]) {
      add(g, RB(0.24, 0.52, 0.95, 0.1, 6), fab, s * (w / 2 - 0.12), 0.46, 0);
      add(g, cyl(0.12, 0.12, 0.95, 20), fab, s * (w / 2 - 0.12), 0.72, 0).rotation.x = Math.PI / 2;
    }
    for (let r = 0; r < 2; r++) for (let k = 0; k < Math.round(w * 2.2); k++) add(g, new THREE.SphereGeometry(0.018, 8, 6), dk, -w / 2 + 0.38 + k * ((w - 0.76) / (Math.round(w * 2.2) - 1 || 1)), 0.66 + r * 0.22, -0.235 + r * -0.015);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, new THREE.ConeGeometry(0.035, 0.12, 8), wood(feet), x * (w / 2 - 0.1), 0.06, z * 0.38).rotation.x = Math.PI;
    return fin(g);
  }
  function deskChair() {
    const g = new THREE.Group(), bl = M(0x23262d, { roughness: 0.7 }), mt = metal(0x888a92, 0.35);
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; const arm = add(g, RB(0.3, 0.03, 0.05, 0.012), mt, Math.cos(a) * 0.15, 0.08, Math.sin(a) * 0.15); arm.rotation.y = -a; add(g, new THREE.SphereGeometry(0.025, 8, 6), bl, Math.cos(a) * 0.3, 0.03, Math.sin(a) * 0.3); }
    add(g, cyl(0.03, 0.03, 0.35, 10), mt, 0, 0.27, 0);
    add(g, RB(0.5, 0.09, 0.5, 0.045, 5), bl, 0, 0.5, 0);
    const bk = add(g, RB(0.46, 0.55, 0.07, 0.035, 5), bl, 0, 0.82, -0.25); bk.rotation.x = -0.1;
    for (const s of [-1, 1]) { add(g, RB(0.05, 0.03, 0.3, 0.012), bl, s * 0.28, 0.72, -0.05); add(g, cyl(0.012, 0.012, 0.22, 6), mt, s * 0.28, 0.62, -0.1); }
    return fin(g);
  }

  /* ---- tables, glassware, lamps ---- */
  function roundTable({ r = 0.72, h = 0.75, top = 0xf0ebe0, base = 0x2b1710 } = {}) {
    const g = new THREE.Group();
    add(g, lathe([[0, h - 0.04], [r, h - 0.04], [r + 0.015, h - 0.025], [r + 0.015, h], [r, h + 0.015], [0, h + 0.015]], 48), M(top, { roughness: 0.6 }));
    add(g, lathe([[0, 0], [0.34, 0], [0.36, 0.025], [0.12, 0.05], [0.06, 0.15], [0.05, h - 0.1], [0.12, h - 0.05], [0, h - 0.05]], 28), wood(base));
    return fin(g);
  }
  function wineGlass(mat = glass) {
    return fin(new THREE.Mesh(lathe([[0, 0], [0.04, 0], [0.04, 0.006], [0.006, 0.012], [0.006, 0.09], [0.03, 0.105], [0.05, 0.14], [0.052, 0.17], [0.045, 0.2], [0.034, 0.215]], 20), mat));
  }
  function bottle(color = 0x2f5a3a) {
    const m = new THREE.Mesh(lathe([[0, 0], [0.05, 0], [0.055, 0.01], [0.055, 0.2], [0.045, 0.26], [0.02, 0.3], [0.02, 0.37], [0.024, 0.38], [0, 0.38]], 14), M(color, { roughness: 0.15, metalness: 0.2 })); m.castShadow = true; return m;
  }
  function pendant({ color = 0xffd9a0, i = 1.1, h = 1.4 } = {}) {
    const g = new THREE.Group(), mt = metal(0x111111, 0.5);
    add(g, cyl(0.006, 0.006, h, 4), mt, 0, h / 2 + 0.28, 0);
    add(g, lathe([[0.04, 0.35], [0.16, 0.3], [0.3, 0.15], [0.34, 0.02], [0.34, 0]], 36), M(0xe8e0d0, { roughness: 0.5, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0.35 }), 0, 0, 0);
    add(g, new THREE.SphereGeometry(0.1, 16, 12), E(color, i), 0, 0.1, 0);
    return fin(g);
  }
  function tableLamp({ shade = 0xffe8bc } = {}) {
    const g = new THREE.Group();
    add(g, lathe([[0, 0], [0.09, 0], [0.1, 0.03], [0.06, 0.12], [0.05, 0.2], [0.02, 0.26], [0, 0.26]], 18), metal(0xc9a24d, 0.3));
    add(g, new THREE.CylinderGeometry(0.17, 0.25, 0.32, 24, 1, true), M(shade, { emissive: shade, emissiveIntensity: 1.2, side: THREE.DoubleSide, roughness: 0.9 }), 0, 0.42, 0);
    add(g, new THREE.SphereGeometry(0.06, 10, 8), E(0xfff4d0, 3), 0, 0.38, 0);
    return fin(g);
  }
  function chandelier() {
    const g = new THREE.Group(), gd = metal(0xc9a24d, 0.22);
    add(g, cyl(0.015, 0.015, 1.0, 6), gd, 0, 0.55, 0);
    add(g, lathe([[0, -0.3], [0.05, -0.22], [0.12, -0.1], [0.07, 0.05], [0.04, 0.15], [0.05, 0.28], [0, 0.3]], 20), gd);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(ca * 0.08, -0.05, sa * 0.08), new THREE.Vector3(ca * 0.55, -0.35, sa * 0.55), new THREE.Vector3(ca * 0.78, -0.08, sa * 0.78));
      add(g, new THREE.TubeGeometry(curve, 14, 0.014, 6), gd);
      add(g, cyl(0.04, 0.03, 0.16, 10), M(0xf5efe0, { roughness: 0.4 }), ca * 0.78, 0.04, sa * 0.78);
      add(g, new THREE.SphereGeometry(0.045, 10, 8), E(0xfff0c8, 3.2), ca * 0.78, 0.15, sa * 0.78);
      for (let j = 0; j < 4; j++) add(g, new THREE.OctahedronGeometry(0.035, 0), glass, ca * (0.2 + j * 0.15), -0.34 - (j % 2) * 0.06, sa * (0.2 + j * 0.15));
    }
    return fin(g);
  }

  /* ---- plants ---- */
  function plant({ s = 1 } = {}) {
    const g = new THREE.Group();
    add(g, lathe([[0, 0], [0.22, 0], [0.3, 0.45], [0.33, 0.55], [0.3, 0.57], [0, 0.5]], 24), M(0xd7d1c4, { roughness: 0.6 }));
    add(g, new THREE.CylinderGeometry(0.28, 0.28, 0.02, 20), M(0x2a1a10), 0, 0.5, 0);
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.16, 0.22, 0, 0.62); sh.quadraticCurveTo(-0.16, 0.22, 0, 0);
    const lg = new THREE.ShapeGeometry(sh, 6);
    for (let k = 0; k < 26; k++) {
      const m = add(g, lg, M(new THREE.Color().setHSL(0.3 + (k % 5) * 0.012, 0.45, 0.2 + (k % 4) * 0.035).getHex(), { side: THREE.DoubleSide, roughness: 0.6 }), 0, 0.52 + (k % 3) * 0.05, 0);
      m.rotation.order = 'YXZ'; m.rotation.y = k * 2.4; m.rotation.x = -0.35 - (k % 7) * 0.12; m.scale.setScalar(1.1 + (k % 5) * 0.14);
    }
    g.scale.setScalar(s); return fin(g);
  }

  /* ---- bedroom ---- */
  function pillow(w = 1.2, d = 0.7, color = 0xffffff) {
    const geo = new THREE.SphereGeometry(0.5, 28, 18), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setY(i, y * 0.32 * (1 - 0.35 * (x * x + z * z) * 2)); p.setX(i, x * (1 + 0.04 * Math.sin(z * 9))); }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, M(color, { roughness: 1 })); m.scale.set(w, 1, d); m.castShadow = m.receiveShadow = true; return m;
  }
  function bed({ w = 5.8, d = 4.0 } = {}) {
    const g = new THREE.Group(), dk = M(0x151210, { roughness: 0.55 }), hd = M(0x4a1f22, { roughness: 0.85 });
    add(g, RB(w + 0.2, 0.42, d + 0.2, 0.06), dk, 0, 0.21, 0);
    add(g, RB(w, 0.5, d, 0.2, 7), M(0xf1f3fa, { roughness: 1 }), 0, 0.64, 0);
    const duvet = add(g, RB(w + 0.05, 0.2, d * 0.64, 0.1, 7), M(0xe8ebf5, { roughness: 1 }), 0, 0.95, d * 0.17);
    add(g, RB(w + 0.06, 0.13, d * 0.2, 0.06, 6), M(0x4a5a7a, { roughness: 1 }), 0, 1.0, d * 0.28);
    const roll = add(g, cyl(0.15, 0.15, w + 0.1, 20), M(0x4a5a7a, { roughness: 1 }), 0, 1.12, d * 0.15); roll.rotation.z = Math.PI / 2;
    add(g, RB(w + 0.35, 2.5, 0.24, 0.07), hd, 0, 1.4, -d / 2 - 0.05);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) add(g, new THREE.SphereGeometry(0.035, 8, 6), metal(0xc9a24d, 0.3), -w / 2 + 0.45 + k * ((w - 0.9) / 8), 0.95 + r * 0.55, -d / 2 + 0.085);
    for (const x of [-w * 0.27, w * 0.27]) for (const [dx, z, col, sc] of [[-0.33, -d * 0.38, 0xffffff, 1], [0.33, -d * 0.38, 0xffffff, 1], [0, -d * 0.27, 0xd7552a, 0.8]]) {
      const p = pillow(1.15 * sc, 0.62 * sc, col); p.position.set(x + dx, 0.92 + (col === 0xd7552a ? 0.06 : 0), z); p.rotation.x = -0.18; g.add(p);
    }
    return fin(g);
  }
  function nightstand() {
    const g = new THREE.Group(), w = wood(0x151210);
    add(g, RB(0.95, 0.12, 0.8, 0.03), w, 0, 0.94, 0); add(g, RB(0.85, 0.8, 0.72, 0.03), w, 0, 0.46, 0);
    add(g, RB(0.78, 0.3, 0.02, 0.01), M(0x2a2420, { roughness: 0.4 }), 0, 0.68, 0.37); add(g, RB(0.78, 0.3, 0.02, 0.01), M(0x2a2420, { roughness: 0.4 }), 0, 0.3, 0.37);
    for (const y of [0.68, 0.3]) add(g, new THREE.SphereGeometry(0.03, 10, 8), metal(0xc9a24d, 0.3), 0, y, 0.4);
    return fin(g);
  }
  function curtain(w = 2.4, h = 3.6, color = 0x1a3a9c) {
    const geo = new THREE.PlaneGeometry(w, h, 60, 1), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 11) * 0.09);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, M(color, { side: THREE.DoubleSide, roughness: 1 })); m.castShadow = m.receiveShadow = true; return m;
  }
  function cart() {
    const g = new THREE.Group(), gd = metal(0xb9bcc4, 0.3);
    for (const [x, z] of [[-0.7, -0.5], [0.7, -0.5], [-0.7, 0.5], [0.7, 0.5]]) { add(g, cyl(0.022, 0.022, 1.65, 8), gd, x, 0.88, z); add(g, cyl(0.07, 0.07, 0.04, 14), M(0x111111, { roughness: 0.6 }), x, 0.08, z).rotation.z = Math.PI / 2; }
    for (const y of [0.3, 0.9, 1.5]) add(g, RB(1.5, 0.045, 1.05, 0.02), gd, 0, y, 0);
    for (let k = 0; k < 5; k++) add(g, RB(0.62, 0.1, 0.5, 0.045), M(k % 2 ? 0xffffff : 0xece6d8, { roughness: 1 }), -0.35, 0.95 + k * 0.105, 0.05);
    for (let k = 0; k < 4; k++) add(g, RB(0.55, 0.12, 0.45, 0.045), M(0xe7e0d2, { roughness: 1 }), 0.3, 0.36 + k * 0.125, -0.05);
    add(g, lathe([[0, 0], [0.19, 0], [0.22, 0.38], [0.2, 0.4], [0, 0.4]], 16), M(0x2f6fb5, { roughness: 0.4 }), 0.35, 1.52, 0.1);
    for (let k = 0; k < 3; k++) { add(g, cyl(0.04, 0.04, 0.26, 10), M([0x8fd0e0, 0xe8e0a0, 0xf0b0c0][k], { roughness: 0.2 }), -0.25 + k * 0.12, 1.65, -0.3); }
    const h = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.7, 1.4, 0.5), new THREE.Vector3(-0.85, 1.75, 0.5), new THREE.Vector3(-0.85, 1.75, -0.5), new THREE.Vector3(-0.7, 1.4, -0.5)]);
    add(g, new THREE.TubeGeometry(h, 24, 0.022, 8), gd);
    return fin(g);
  }

  /* ---- food ---- */
  function baguette(len = 1.0) {
    const g = new THREE.Group(), m = M(0xc98a4a, { roughness: 0.6 });
    const b = add(g, new THREE.CapsuleGeometry(0.075, len, 8, 16), m); b.rotation.z = Math.PI / 2; b.scale.set(1, 1, 0.8);
    for (let k = 0; k < 5; k++) { const s = add(g, RB(0.15, 0.012, 0.03, 0.008), M(0xe8c27a, { roughness: 0.5 }), -len * 0.3 + k * (len * 0.15), 0.06, 0); s.rotation.y = 0.9; }
    return fin(g);
  }
  function croissant() {
    const arc = Math.PI * 1.15, R = 0.1, geo = new THREE.TorusGeometry(R, 0.05, 12, 28, arc), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), t = Math.min(1, Math.max(0, a / arc)), s = 0.3 + 0.9 * Math.sin(Math.PI * t);
      const cx = Math.cos(a) * R, cy = Math.sin(a) * R; p.setX(i, cx + (x - cx) * s); p.setY(i, cy + (y - cy) * s); p.setZ(i, p.getZ(i) * s * 0.9);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, M(0xd49a4e, { roughness: 0.55 })); m.rotation.x = -Math.PI / 2; m.rotation.z = -arc / 2 + Math.PI / 2; m.castShadow = true;
    const g = new THREE.Group(); g.add(m); return g;
  }
  function cake({ color = 0xf4b6c8, tiers = 3, r = 0.5 } = {}) {
    const g = new THREE.Group(), cm = M(color, { roughness: 0.35 });
    for (let k = 0; k < tiers; k++) {
      const rr = r - k * 0.13, y = k * 0.21;
      add(g, lathe([[0, y], [rr, y], [rr + 0.012, y + 0.012], [rr + 0.012, y + 0.2], [rr, y + 0.21], [0, y + 0.21]], 36), cm);
      for (let j = 0; j < 14; j++) { const a = (j / 14) * Math.PI * 2; add(g, new THREE.SphereGeometry(0.03, 8, 6), M(0xffffff, { roughness: 0.4 }), Math.cos(a) * (rr - 0.01), y + 0.215, Math.sin(a) * (rr - 0.01)); }
    }
    const top = tiers * 0.21; add(g, new THREE.SphereGeometry(0.055, 12, 10), M(0xc81e3c, { roughness: 0.2 }), 0, top + 0.05, 0); add(g, new THREE.ConeGeometry(0.03, 0.05, 6), M(0x3f8f3a), 0, top + 0.11, 0);
    return fin(g);
  }
  function macaron(color) {
    const g = new THREE.Group(), m = M(color, { roughness: 0.4 });
    add(g, new THREE.SphereGeometry(0.06, 14, 8), m, 0, 0.025, 0).scale.y = 0.4; add(g, new THREE.SphereGeometry(0.06, 14, 8), m, 0, 0.075, 0).scale.y = 0.4;
    add(g, cyl(0.052, 0.052, 0.025, 14), M(0xfff4e0, { roughness: 0.6 }), 0, 0.05, 0);
    return fin(g);
  }
  function breadBasket() {
    const g = new THREE.Group();
    add(g, lathe([[0, 0], [0.22, 0], [0.32, 0.22], [0.3, 0.24], [0.2, 0.04], [0, 0.04]], 28), M(0x9a6b3a, { roughness: 0.95, side: THREE.DoubleSide }));
    for (let k = 0; k < 4; k++) { const b = baguette(0.3); b.position.set(Math.cos(k) * 0.08, 0.2, Math.sin(k) * 0.08); b.rotation.y = k * 0.8; g.add(b); }
    return fin(g);
  }

  /* ---- cookware ---- */
  function copperPot({ r = 0.8, h = 1.15, lid = true } = {}) {
    const g = new THREE.Group(), cu = metal(0xc0683a, 0.26);
    add(g, lathe([[0, 0], [r * 0.92, 0], [r, h * 0.08], [r, h * 0.96], [r * 1.05, h], [r * 1.0, h + 0.02], [r * 0.95, h]], 40), M(0xc0683a, { metalness: 0.9, roughness: 0.26, side: THREE.DoubleSide }));
    add(g, new THREE.TorusGeometry(r * 1.0, 0.025, 8, 40), metal(0xd8d0c0, 0.3), 0, h * 0.97, 0).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) { const e = add(g, new THREE.TorusGeometry(0.12, 0.028, 8, 16, Math.PI), metal(0x2a2a30, 0.4), s * (r + 0.02), h * 0.8, 0); e.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2; }
    if (lid) { add(g, lathe([[0, h + 0.14], [0.05, h + 0.12], [r * 0.4, h + 0.08], [r * 1.0, h + 0.01], [r * 1.02, h], [0, h]], 36), cu); add(g, new THREE.SphereGeometry(0.06, 10, 8), metal(0x2a2a30, 0.4), 0, h + 0.18, 0); }
    return fin(g);
  }
  function steelPot({ r = 0.72, h = 1.1 } = {}) {
    const g = new THREE.Group(), st = metal(0xd5d8df, 0.22);
    add(g, lathe([[0, 0], [r, 0], [r * 1.01, h], [r * 0.94, h]], 40), M(0xd5d8df, { metalness: 0.95, roughness: 0.22, side: THREE.DoubleSide }));
    add(g, lathe([[0, h + 0.1], [0.04, h + 0.09], [r * 0.5, h + 0.06], [r * 1.0, h + 0.005], [r * 1.03, h], [0, h]], 36), st);
    add(g, new THREE.SphereGeometry(0.06, 10, 8), metal(0x2a2a30, 0.4), 0, h + 0.14, 0);
    for (const s of [-1, 1]) add(g, RB(0.22, 0.06, 0.1, 0.03), metal(0x2a2a30, 0.4), s * (r + 0.1), h * 0.85, 0);
    return fin(g);
  }
  function fryPan() {
    const g = new THREE.Group(), bl = metal(0x2a2a30, 0.38);
    add(g, lathe([[0, 0], [0.4, 0], [0.5, 0.12], [0.52, 0.14], [0.49, 0.145], [0.38, 0.03], [0, 0.03]], 36), M(0x2a2a30, { metalness: 0.85, roughness: 0.38, side: THREE.DoubleSide }));
    const h = add(g, cyl(0.03, 0.04, 0.95, 12), M(0x1a1a1e, { roughness: 0.5 }), -0.98, 0.12, 0); h.rotation.z = Math.PI / 2;
    for (let k = 0; k < 3; k++) add(g, new THREE.SphereGeometry(0.015, 6, 6), metal(0xd8d8de, 0.3), -0.58 - k * 0.05, 0.15, 0);
    return fin(g);
  }
  function ladle() {
    const g = new THREE.Group(), st = metal(0xd7d7dc, 0.25);
    add(g, cyl(0.012, 0.012, 0.8, 6), st, 0, 0.4, 0); add(g, new THREE.SphereGeometry(0.07, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M(0xd7d7dc, { metalness: 0.9, roughness: 0.25, side: THREE.DoubleSide }), 0, -0.01, 0);
    return fin(g);
  }
  function jar(color, lid = 0x2a1a14) {
    const g = new THREE.Group();
    add(g, lathe([[0, 0], [0.13, 0], [0.14, 0.02], [0.14, 0.26], [0.1, 0.3], [0.09, 0.33], [0, 0.33]], 18), M(color, { roughness: 0.3 })); add(g, cyl(0.1, 0.1, 0.05, 14), M(lid, { roughness: 0.5 }), 0, 0.35, 0);
    return fin(g);
  }

  /* ---- big set pieces ---- */
  function oven({ w = 3.8, h = 2.8, d = 1.9, tex } = {}) {
    const g = new THREE.Group(), br = M(tex ? 0xffffff : 0x8a3a2a, { roughness: 0.95, map: tex || null, bumpMap: tex || null, bumpScale: 2 });
    add(g, RB(w, h * 0.55, d, 0.06), br, 0, h * 0.275, 0);
    const front = new THREE.Shape(); front.moveTo(-w / 2, 0); front.lineTo(w / 2, 0); front.lineTo(w / 2, h * 0.6); front.lineTo(-w / 2, h * 0.6); front.lineTo(-w / 2, 0);
    const hole = new THREE.Path(); const ow = w * 0.3; hole.moveTo(-ow, 0.1); hole.lineTo(ow, 0.1); hole.lineTo(ow, h * 0.28); hole.absarc(0, h * 0.28, ow, 0, Math.PI, false); hole.lineTo(-ow, 0.1);
    front.holes.push(hole);
    const fm = add(g, new THREE.ExtrudeGeometry(front, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }), br, 0, 0.55 * h * 0.0 + h * 0.2, d / 2 - 0.1);
    add(g, RB(w + 0.1, h * 0.3, d * 0.94, 0.5, 8), br, 0, h * 0.72, -0.05).scale.set(1, 1, 1);
    add(g, RB(ow * 2 + 0.1, h * 0.34, d * 0.9, 0.2), M(0x120b08, { roughness: 1 }), 0, h * 0.34, -0.1);
    const fire = c.fireTex; const glow = new THREE.Mesh(new THREE.PlaneGeometry(ow * 1.8, h * 0.3), new THREE.MeshBasicMaterial({ map: fire, toneMapped: false })); glow.position.set(0, h * 0.27, d / 2 - 0.4); g.add(glow);
    add(g, cyl(0.38, 0.45, 1.6, 18), br, w * 0.25, h + 0.4, -d * 0.2); add(g, cyl(0.46, 0.46, 0.1, 18), M(0x2a1a14), w * 0.25, h + 1.22, -d * 0.2);
    add(g, RB(w * 0.9, 0.1, 0.35, 0.04), metal(0x2a2a30, 0.45), 0, 0.12, d / 2 + 0.28);
    for (let k = 0; k < 5; k++) add(g, new THREE.SphereGeometry(0.09, 10, 8), M(0x4a1a12, { roughness: 1 }), -ow * 0.7 + k * (ow * 0.35), 0.2, d / 2 + 0.28);
    g.userData.glow = glow;
    return fin(g);
  }
  function monitor(screenMat) {
    const g = new THREE.Group(), bl = M(0x0e0e12, { metalness: 0.4, roughness: 0.4 });
    add(g, RB(1.0, 0.62, 0.05, 0.02), bl, 0, 0.6, 0); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.54), screenMat); sc.position.set(0, 0.6, 0.027); g.add(sc);
    add(g, RB(0.08, 0.3, 0.05, 0.02), metal(0x888a92, 0.35), 0, 0.2, -0.03); add(g, lathe([[0, 0], [0.2, 0], [0.22, 0.015], [0, 0.02]], 20), metal(0x888a92, 0.35), 0, 0.0, 0);
    return fin(g);
  }
  function desk(w = 1.8) {
    const g = new THREE.Group(), t = wood(0xc9c4b8, [1, 1]);
    add(g, RB(w, 0.06, 0.9, 0.025), t, 0, 1.0, 0);
    for (const s of [-1, 1]) { add(g, RB(0.05, 1.0, 0.8, 0.02), metal(0xe8e8ee, 0.4), s * (w / 2 - 0.1), 0.5, 0); }
    add(g, RB(w - 0.2, 0.3, 0.03, 0.01), metal(0xe8e8ee, 0.4), 0, 0.82, -0.38);
    return fin(g);
  }
  function luggage() {
    const g = new THREE.Group();
    add(g, RB(0.95, 0.65, 0.4, 0.08), M(0x26341f, { roughness: 0.55 }), 0, 0.33, 0); add(g, RB(0.97, 0.05, 0.42, 0.02), metal(0xc9a24d, 0.3), 0, 0.33, 0);
    add(g, new THREE.TorusGeometry(0.12, 0.012, 8, 16, Math.PI), metal(0xc9a24d, 0.3), 0, 0.66, 0);
    return fin(g);
  }
  function bellTrolley() {
    const g = new THREE.Group(), gd = metal(0xc9a24d, 0.22);
    for (const x of [-0.6, 0.6]) { add(g, cyl(0.025, 0.025, 2.6, 10), gd, x, 1.3, 0); add(g, cyl(0.1, 0.1, 0.05, 14), M(0x111111), x, 0.1, 0.25).rotation.z = Math.PI / 2; add(g, cyl(0.1, 0.1, 0.05, 14), M(0x111111), x, 0.1, -0.25).rotation.z = Math.PI / 2; }
    add(g, cyl(0.025, 0.025, 1.2, 10), gd, 0, 2.6, 0).rotation.z = Math.PI / 2;
    add(g, new THREE.TorusGeometry(0.6, 0.02, 8, 24, Math.PI), gd, 0, 2.6, 0);
    add(g, RB(1.4, 0.1, 0.9, 0.04), M(0x5a1020, { roughness: 0.9 }), 0, 0.14, 0);
    const l1 = luggage(); l1.position.set(-0.05, 0.19, 0.05); g.add(l1); const l2 = luggage(); l2.scale.set(0.7, 0.8, 0.8); l2.position.set(0.1, 0.19, 0.3); l2.rotation.y = 0.3; g.add(l2);
    return fin(g);
  }
  return { chair, stool, sofa, deskChair, roundTable, wineGlass, bottle, pendant, tableLamp, chandelier, plant, pillow, bed, nightstand, curtain, cart, baguette, croissant, cake, macaron, breadBasket, copperPot, steelPot, fryPan, ladle, jar, oven, monitor, desk, bellTrolley, luggage };
}   