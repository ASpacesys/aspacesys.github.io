// Master Sketch loader: reads an Onshape DXF export and flattens it into 2D line segments and vertex points.
// The app draws them in the 3D viewport as construction geometry, the way Onshape shows a master sketch.
// loadSketch(url) -> { segs: [x0, y0, x1, y1, …], pts: [x, y, …], count }
export async function loadSketch(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('missing');
  const text = await r.text();
  const { default: DxfParser } = await import('https://cdn.jsdelivr.net/npm/dxf-parser@1.1.2/+esm');
  const dxf = new DxfParser().parseSync(text);
  const out = { segs: [], pts: [], count: 0 }, seen = new Set();
  const vertex = ([x, y]) => { const k = x.toFixed(4) + ',' + y.toFixed(4); if (!seen.has(k)) { seen.add(k); out.pts.push(x, y); } };
  collect(dxf.entities || [], dxf, new DOMMatrix(), out, vertex);
  if (!out.segs.length) throw new Error('empty');
  return out;
}

function collect(ents, dxf, M, out, vertex) {
  const P = (x, y) => { const p = M.transformPoint(new DOMPoint(x, y)); return [p.x, p.y]; };
  const line = (pts, closed = false) => {
    for (let i = 0; i + 1 < pts.length; i++) out.segs.push(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    if (closed && pts.length > 2) { const a = pts[pts.length - 1], b = pts[0]; out.segs.push(a[0], a[1], b[0], b[1]); }
    out.count++;
  };
  for (const e of ents) {
    switch (e.type) {
      case 'LINE': {
        const [a, b] = e.vertices; const p = P(a.x, a.y), q = P(b.x, b.y);
        line([p, q]); vertex(p); vertex(q); break;
      }
      case 'CIRCLE': {
        const r = e.radius;
        line(sample(k => P(e.center.x + r * Math.cos(k * 2 * Math.PI), e.center.y + r * Math.sin(k * 2 * Math.PI)), 96));
        vertex(P(e.center.x, e.center.y)); break;
      }
      case 'ARC': {
        const r = e.radius, a0 = e.startAngle;
        let sweep = e.endAngle - a0; while (sweep <= 0) sweep += Math.PI * 2;
        const pts = sample(n => { const t = a0 + sweep * n; return P(e.center.x + r * Math.cos(t), e.center.y + r * Math.sin(t)); }, Math.max(8, Math.ceil(sweep * 16)));
        line(pts); vertex(pts[0]); vertex(pts[pts.length - 1]); vertex(P(e.center.x, e.center.y)); break;
      }
      case 'LWPOLYLINE': case 'POLYLINE': {
        const v = e.vertices || [], pts = [];
        const n = v.length, closed = !!e.shape || !!e.closed;
        for (let i = 0; i < (closed ? n : n - 1); i++) {
          const a = v[i], b = v[(i + 1) % n], bu = a.bulge || 0;
          vertex(P(a.x, a.y));
          if (!bu) { pts.push([a.x, a.y]); continue; }
          // bulge arc between a and b
          const ang = 4 * Math.atan(bu), dx = b.x - a.x, dy = b.y - a.y, chord = Math.hypot(dx, dy);
          const r = chord / (2 * Math.sin(ang / 2)), mid = [(a.x + b.x) / 2, (a.y + b.y) / 2];
          const h = r * Math.cos(ang / 2), nx = -dy / chord, ny = dx / chord;
          const c = [mid[0] + nx * h, mid[1] + ny * h];
          const t0 = Math.atan2(a.y - c[1], a.x - c[0]);
          sample(k => [c[0] + Math.abs(r) * Math.cos(t0 + ang * k), c[1] + Math.abs(r) * Math.sin(t0 + ang * k)], Math.max(6, Math.ceil(Math.abs(ang) * 16)))
            .slice(0, -1).forEach(p => pts.push(p));
        }
        if (!closed && n) { pts.push([v[n - 1].x, v[n - 1].y]); vertex(P(v[n - 1].x, v[n - 1].y)); }
        line(pts.map(([x, y]) => P(x, y)), closed); break;
      }
      case 'ELLIPSE': {
        const mx = e.majorAxisEndPoint.x, my = e.majorAxisEndPoint.y, R = Math.hypot(mx, my), rot = Math.atan2(my, mx), r2 = R * e.axisRatio;
        let a0 = e.startAngle ?? 0, sw = (e.endAngle ?? Math.PI * 2) - a0; while (sw <= 0) sw += Math.PI * 2;
        line(sample(k => { const t = a0 + sw * k, x = R * Math.cos(t), y = r2 * Math.sin(t);
          return P(e.center.x + x * Math.cos(rot) - y * Math.sin(rot), e.center.y + x * Math.sin(rot) + y * Math.cos(rot)); }, 64));
        vertex(P(e.center.x, e.center.y)); break;
      }
      case 'SPLINE': {
        const pts = splinePoints(e).map(([x, y]) => P(x, y));
        if (pts.length > 1) { line(pts); vertex(pts[0]); vertex(pts[pts.length - 1]); }
        break;
      }
      case 'INSERT': {
        const block = dxf.blocks?.[e.name]; if (!block?.entities) break;
        const m = M.translate(e.position.x, e.position.y).rotate(e.rotation || 0).scale(e.xScale || 1, e.yScale || 1)
          .translate(-(block.position?.x || 0), -(block.position?.y || 0));
        collect(block.entities, dxf, m, out, vertex);
        break;
      }
    }
  }
}
function sample(f, n) { const a = []; for (let i = 0; i <= n; i++) a.push(f(i / n)); return a; }
// Evaluate a B-spline (de Boor) or fall back to fit points
function splinePoints(e) {
  const cp = e.controlPoints || [], k = e.knotValues || [], d = e.degree || 3;
  if (cp.length > d && k.length === cp.length + d + 1) {
    const w = e.weights || cp.map(() => 1), lo = k[d], hi = k[k.length - d - 1], pts = [], N = Math.max(24, cp.length * 8);
    for (let i = 0; i <= N; i++) {
      const t = lo + (hi - lo) * (i / N - (i === N ? 1e-9 : 0));
      let s = d; while (s < k.length - d - 2 && t >= k[s + 1]) s++;
      const v = []; for (let j = 0; j <= d; j++) { const p = cp[s - d + j], wj = w[s - d + j]; v.push([p.x * wj, p.y * wj, wj]); }
      for (let r = 1; r <= d; r++) for (let j = d; j >= r; j--) {
        const a = (t - k[s - d + j]) / (k[s + 1 + j - r] - k[s - d + j] || 1);
        v[j] = [0, 1, 2].map(c => (1 - a) * v[j - 1][c] + a * v[j][c]);
      }
      pts.push([v[d][0] / v[d][2], v[d][1] / v[d][2]]);
    }
    return pts;
  }
  return (e.fitPoints || cp).map(p => [p.x, p.y]);
}
