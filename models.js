// Simple procedural models for each project, built from primitives.
// Each builder returns a THREE.Group roughly 3 units across, centered on the origin, sitting on y = 0.
import * as THREE from 'three';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.15, ...o });

function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z);
  return mesh;
}
function cyl(r, len, m, axis = 'y', x = 0, y = 0, z = 0, seg = 40) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m);
  if (axis === 'x') mesh.rotation.z = Math.PI / 2;
  if (axis === 'z') mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, y, z);
  return mesh;
}
// 12 bars along the edges of a w×h×d box (a welded frame)
function frame(w, h, d, s, m, cy) {
  const g = new THREE.Group();
  for (const sy of [-1, 1]) for (const sz of [-1, 1]) g.add(box(w + s, s, s, m, 0, cy + sy * h / 2, sz * d / 2));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(s, h, s, m, sx * w / 2, cy, sz * d / 2));
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) g.add(box(s, s, d, m, sx * w / 2, cy + sy * h / 2, 0));
  return g;
}

// ---------- 1. Kanthal furnace (matches the real CAD: sectioned block, flanged crucible, serpentine coiled element) ----------
export function furnace() {
  const g = new THREE.Group();
  const shell = std(0xc4c6c9, { roughness: 0.7, metalness: 0.1 });       // insulated block
  const inner = std(0xd9dadc, { roughness: 0.8, metalness: 0.05 });      // chamber walls (lighter, like the section)
  const ceramic = std(0xe3d8c9, { roughness: 0.85, metalness: 0 });      // crucible
  const W = 2.6, H = 2.3, D = 2.0;                 // block: x = width (front face), y = height, z = depth
  const ox = 0.3, cx = 0.56, cz0 = -0.5, floor = 0.35;   // chamber centre x, half-width, back wall z, floor height
  const L0 = -W / 2, L1 = ox - cx, R0 = ox + cx, R1 = W / 2;
  // block built from four pieces around a section window that opens the chamber to the front
  g.add(box(L1 - L0, H, D, shell, (L0 + L1) / 2, H / 2, 0));                     // left
  g.add(box(R1 - R0, H, D, shell, (R0 + R1) / 2, H / 2, 0));                     // right
  g.add(box(2 * cx, H, D / 2 + cz0, inner, ox, H / 2, (-D / 2 + cz0) / 2));      // back of chamber
  g.add(box(2 * cx, floor, D / 2 - cz0, inner, ox, floor / 2, (D / 2 + cz0) / 2)); // floor

  // flanged crucible seated in the top, sitting in the chamber
  const prof = [[0, 1.25], [0.42, 1.25], [0.46, 1.29], [0.46, 2.2], [0.64, 2.2], [0.64, 2.36], [0.34, 2.36], [0.34, 1.4], [0, 1.4]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const cru = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), ceramic);
  cru.position.set(ox, 0, 0);
  g.add(cru);

  // serpentine Kanthal element on the chamber floor, wound as a helical coil
  const y = floor + 0.09, xs = cx - 0.16, zs = [-0.32, -0.02, 0.28];
  const path = [];
  zs.forEach((z, i) => {
    const l2r = i % 2 === 0;
    path.push(new THREE.Vector3(ox + (l2r ? -xs : xs), y, z), new THREE.Vector3(ox + (l2r ? xs : -xs), y, z));
    if (i < zs.length - 1) {                       // U-turn to the next pass
      const ex = ox + (l2r ? xs : -xs), r = (zs[i + 1] - z) / 2;
      for (let k = 1; k < 8; k++) { const a = Math.PI * k / 8; path.push(new THREE.Vector3(ex + (l2r ? 1 : -1) * Math.sin(a) * r, y, z + r - Math.cos(a) * r)); }
    }
  });
  const base = new THREE.CatmullRomCurve3(path, false, 'centripetal');
  const N = 1400, frames = base.computeFrenetFrames(N, false), len = base.getLength(), turns = len * 55;
  const coilPts = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, P = base.getPointAt(t), a = t * turns * Math.PI * 2, n = frames.normals[i], bn = frames.binormals[i];
    coilPts.push(P.clone().addScaledVector(n, Math.cos(a) * 0.05).addScaledVector(bn, Math.sin(a) * 0.05));
  }
  const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), N * 2, 0.011, 6),
    std(0xcf8a5a, { emissive: 0xff5a1a, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.6 }));
  coil.userData.noEdges = true;
  g.add(coil);

  // thermocouple / wiring port on the side
  const port = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 12, 32), std(0x8b929b, { metalness: 0.6, roughness: 0.4 }));
  port.rotation.y = Math.PI / 2; port.position.set(-W / 2 - 0.005, 0.85, 0.2);
  g.add(port);
  return g;
}

// ---------- 2. Engine dyno: base, bearing blocks, shaft, flywheel, hydraulic absorber, torque arm, load cell ----------
export function dyno() {
  const g = new THREE.Group();
  const steel = std(0x7f8893, { roughness: 0.45, metalness: 0.7 });
  const dark = std(0x3a4048, { roughness: 0.5, metalness: 0.6 });
  const paint = std(0x2f6fbf, { roughness: 0.45, metalness: 0.3 });
  const cell = std(0xc9a93a, { roughness: 0.35, metalness: 0.6 });
  const shaftY = 1.0;
  g.add(box(3.0, 0.14, 1.5, dark, 0, 0.07, 0));
  for (const x of [-1.0, -0.2]) {
    g.add(box(0.3, shaftY - 0.1, 0.5, steel, x, (shaftY - 0.1) / 2 + 0.14, 0));
    g.add(cyl(0.17, 0.32, steel, 'x', x, shaftY, 0, 24));
  }
  g.add(cyl(0.07, 3.0, steel, 'x', 0, shaftY, 0, 20));
  const rotor = cyl(0.62, 0.16, dark, 'x', -0.6, shaftY, 0, 48);
  rotor.userData.spin = true;
  g.add(rotor);
  // hydraulic absorber drum + mounting cradle
  g.add(cyl(0.58, 0.85, paint, 'x', 0.85, shaftY, 0, 48));
  g.add(box(0.9, shaftY - 0.5, 0.9, steel, 0.85, (shaftY - 0.5) / 2 + 0.14, 0));
  // torque arm out to the load cell
  g.add(box(0.12, 0.08, 1.0, steel, 1.1, shaftY + 0.1, 0.9));
  g.add(box(0.2, 0.22, 0.2, cell, 1.1, shaftY - 0.05, 1.42));
  g.add(box(0.1, shaftY - 0.3, 0.1, steel, 1.1, (shaftY - 0.3) / 2 + 0.14, 1.42));
  // rotary encoder on the shaft end
  g.add(cyl(0.12, 0.16, cell, 'x', -1.55, shaftY, 0, 24));
  return g;
}

// ---------- 3. Carbon fiber I-beam with a woven texture ----------
function weave() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#26292d'; x.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const h = (i + j) % 2 === 0;
    const gr = h ? x.createLinearGradient(0, j * 16, 0, j * 16 + 16) : x.createLinearGradient(i * 16, 0, i * 16 + 16, 0);
    gr.addColorStop(0, '#1d2023'); gr.addColorStop(0.5, '#4a4f56'); gr.addColorStop(1, '#1d2023');
    x.fillStyle = gr; x.fillRect(i * 16 + 1, j * 16 + 1, 14, 14);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
export function ibeam() {
  const g = new THREE.Group();
  const b = 1.0, h = 1.2, tf = 0.13, tw = 0.1, L = 3.0;
  const s = new THREE.Shape();
  s.moveTo(-b / 2, 0); s.lineTo(b / 2, 0); s.lineTo(b / 2, tf); s.lineTo(tw / 2, tf); s.lineTo(tw / 2, h - tf);
  s.lineTo(b / 2, h - tf); s.lineTo(b / 2, h); s.lineTo(-b / 2, h); s.lineTo(-b / 2, h - tf); s.lineTo(-tw / 2, h - tf);
  s.lineTo(-tw / 2, tf); s.lineTo(-b / 2, tf); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: false });
  geo.translate(0, 0, -L / 2);
  const beam = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: weave(), roughness: 0.3, metalness: 0.35 }));
  beam.rotation.y = Math.PI / 2;
  beam.position.y = 0.25;
  g.add(beam);
  // three-point bend test supports and load nose
  const steel = std(0x9aa3ae, { roughness: 0.4, metalness: 0.7 });
  for (const x of [-1.3, 1.3]) g.add(cyl(0.1, 1.2, steel, 'z', x, 0.15, 0, 24));
  g.add(cyl(0.1, 1.2, steel, 'z', 0, 0.25 + h + 0.1, 0, 24));
  g.add(box(0.12, 0.5, 0.12, steel, 0, 0.25 + h + 0.4, 0));
  return g;
}

// ---------- 4. FRC robot: tube chassis, bumpers, wheels, intake rollers, turret ----------
export function frc() {
  const g = new THREE.Group();
  const alu = std(0xb8c0c9, { roughness: 0.35, metalness: 0.75 });
  const bump = std(0x2457a8, { roughness: 0.8, metalness: 0 });
  const tire = std(0x24272b, { roughness: 0.9, metalness: 0 });
  const hub = std(0xe07b22, { roughness: 0.5, metalness: 0.3 });
  const poly = new THREE.MeshStandardMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0.35, roughness: 0.1 });
  const S = 2.4, y = 0.42;
  g.add(frame(S, 0.12, S, 0.12, alu, y).children.filter((m, i) => i < 4 || i >= 8).reduce((gg, m) => gg.add(m), new THREE.Group()));
  g.add(box(S - 0.1, 0.03, S - 0.1, poly, 0, y - 0.05, 0));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(cyl(0.26, 0.16, tire, 'x', sx * (S / 2 - 0.25), 0.26, sz * (S / 2 - 0.35), 32));
    g.add(cyl(0.1, 0.18, hub, 'x', sx * (S / 2 - 0.25), 0.26, sz * (S / 2 - 0.35), 16));
  }
  g.add(box(S + 0.36, 0.3, 0.18, bump, 0, 0.34, S / 2 + 0.18));
  g.add(box(S + 0.36, 0.3, 0.18, bump, 0, 0.34, -S / 2 - 0.18));
  g.add(box(0.18, 0.3, S, bump, S / 2 + 0.18, 0.34, 0));
  g.add(box(0.18, 0.3, S, bump, -S / 2 - 0.18, 0.34, 0));
  // intake: two rollers out the front
  for (const [dz, dy] of [[0.35, 0.3], [0.55, 0.62]]) g.add(cyl(0.07, S - 0.4, hub, 'x', 0, dy, S / 2 + dz, 20));
  g.add(box(0.06, 0.5, 0.7, alu, -(S - 0.4) / 2, 0.45, S / 2 + 0.35));
  g.add(box(0.06, 0.5, 0.7, alu, (S - 0.4) / 2, 0.45, S / 2 + 0.35));
  // turret: ring, shooter body and hood
  g.add(cyl(0.5, 0.1, alu, 'y', 0, y + 0.12, -0.3, 40));
  const shooter = new THREE.Group();
  shooter.add(box(0.7, 0.55, 0.8, alu, 0, 0.35, 0));
  shooter.add(cyl(0.2, 0.72, tire, 'x', 0, 0.42, 0.2, 24));
  shooter.add(box(0.72, 0.06, 0.6, poly, 0, 0.7, 0.05));
  shooter.position.set(0, y + 0.17, -0.3);
  shooter.rotation.y = 0.5;
  g.add(shooter);
  return g;
}

// ---------- 5. Camera pose estimation: camera, sight lines to landmarks, error heatmap on the ground ----------
export function osint() {
  const g = new THREE.Group();
  const dark = std(0x2c3138, { roughness: 0.5, metalness: 0.4 });
  const glass = std(0x1b3a5c, { roughness: 0.1, metalness: 0.6 });
  const mark = std(0xe0662a, { roughness: 0.5 });

  // heatmap: red (low error) in the middle fading to blue
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, 'rgba(220,40,30,.95)'); gr.addColorStop(0.35, 'rgba(245,200,40,.75)');
  gr.addColorStop(0.7, 'rgba(60,150,230,.45)'); gr.addColorStop(1, 'rgba(60,150,230,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const heat = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  heat.rotation.x = -Math.PI / 2; heat.position.set(0.9, 0.01, 0.9);
  heat.userData.noEdges = true;
  g.add(heat);

  const grid = new THREE.GridHelper(3.2, 8, 0x8a96a6, 0xb3bdc9);
  grid.position.y = 0.005;
  g.add(grid);

  // camera, raised and looking back toward the landmarks
  const cam = new THREE.Group();
  cam.add(box(0.55, 0.38, 0.32, dark));
  cam.add(cyl(0.13, 0.26, glass, 'z', 0, 0, -0.28, 24));
  cam.add(box(0.14, 0.08, 0.12, dark, -0.15, 0.23, 0));
  const camPos = new THREE.Vector3(0.9, 1.5, 0.9);
  cam.position.copy(camPos);
  const lm = [[-1.2, 0.2, -1.1], [-0.3, 0.55, -1.4], [0.7, 0.3, -1.3], [-1.4, 0.4, 0.1]].map(p => new THREE.Vector3(...p));
  const center = lm.reduce((a, b) => a.clone().add(b)).multiplyScalar(1 / lm.length);
  cam.lookAt(center);
  cam.rotateY(Math.PI);
  g.add(cam);

  const lineMat = new THREE.LineDashedMaterial({ color: 0x2f7de1, dashSize: 0.08, gapSize: 0.05 });
  for (const p of lm) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.09, p.y * 2 || 0.2, 16), mark);
    cone.position.set(p.x, p.y, p.z);
    g.add(cone);
    const top = p.clone().setY(p.y * 2);
    const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints([camPos, top]), lineMat);
    ln.computeLineDistances();
    g.add(ln);
  }
  return g;
}

export const BUILDERS = { furnace, dyno, 'i-beam': ibeam, frc, osint };
