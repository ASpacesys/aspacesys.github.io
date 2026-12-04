"""Bake ANSYS Static Structural nodal results onto a simple mesh of the SAMPE I-beam test setup.

The test rig is all boxes and cylinders, so the mesh is generated here from the SOLIDWORKS dimensions
(3inibeam.x_t / 5inibeam.x_t) instead of exported: a carbon fiber I-beam (two flanges and a web), a steel
load block on top and two cylindrical supports underneath. Each vertex gets Total Deformation,
Equivalent Stress and Equivalent Elastic Strain from the nearest ANSYS nodes of the same body
(inverse-distance weighting), so the site can colour it per pixel like ANSYS does.

Output: <out>.json (layout, field ranges) + <out>.bin (float32 positions/normals, uint32 indices,
uint16 field values normalised to 0..1 of each config's max,
float32 displacement vectors in metres for the deformed-shape view). Coordinates are converted from ANSYS
(Z up, metres) to three.js (Y up): (x, y, z) -> (x, z, -y).

usage (needs numpy + scipy):
  python tools/fea_mesh.py "C:/Users/anson/Downloads/CF I-Beam" models/i-beam/fea
reads 3in{deformation,stress,strain}.txt and 5in{...}.txt from that folder.
"""
import json, os, sys
import numpy as np
from scipy.spatial import cKDTree

IN = 0.0254
STEP = 0.005            # max mesh spacing, metres
K = 6                   # neighbours for inverse-distance weighting

# rig layout in ANSYS coordinates (metres), measured from the node data
CX, CY, Z0 = 1.4395, 0.7005, 0.93485          # beam centreline and underside of the bottom flange
FLANGE_W = 2.5 * IN
BLOCK = (4 * IN, 4 * IN, 2 * IN)               # x, y, z
SUP_R, SUP_L, SUP_Y = 0.5 * IN, 10 * IN, (0.40845, 0.99255)
SUP_Z = Z0 - SUP_R

FIELDS = [('deformation', 'Total Deformation', 'mm', 1e3),
          ('stress', 'Equivalent (von-Mises) Stress', 'MPa', 1e-6),
          ('strain', 'Equivalent Elastic Strain', 'mm/m', 1e3),
          ('safetyfactor', 'Safety Factor', '', 1)]          # optional: only runs that exported it

ALIASES = {'safetyfactor': ['safetyfactor', 'factorofsafety']}   # file names used for the same result

# beams on the site, dimensions from each SOLIDWORKS export (3inibeam / ibeamv2 / ibeamv3 .x_t):
# (toolbar name, file prefix, overall height, flange thickness, web thickness at mid-span, web thickness at its ends,
#  flange length, web length, load block shown)
# v2 and v3 have a tapered web: 1/8 in thick for 1 in each side of mid-span, widening in plan to 1 in at its ends.
# v2 and v3 were solved without the block, which is still drawn on the rig
CONFIGS = [('v1', '3in', 3.25 * IN, 0.125 * IN, 0.125 * IN, 0.125 * IN, 24 * IN, 20 * IN, True),
           ('v2', 'v2', 3.5 * IN, 0.25 * IN, 0.125 * IN, 1.0 * IN, 24 * IN, 20 * IN, True),
           ('v3', 'v3', 3.5 * IN, 0.25 * IN, 0.125 * IN, 1.0 * IN, 28 * IN, 24 * IN, True)]
WEB_FLAT = 1 * IN       # half-length of the web's constant-thickness middle


def grid(n0, u, v, lu, lv, normal):
    """A flat rectangle from corner n0 along unit vectors u, v, subdivided to STEP."""
    nu, nv = max(1, int(np.ceil(lu / STEP))), max(1, int(np.ceil(lv / STEP)))
    a, b = np.meshgrid(np.linspace(0, lu, nu + 1), np.linspace(0, lv, nv + 1), indexing='ij')
    P = n0 + a.reshape(-1, 1) * u + b.reshape(-1, 1) * v
    N = np.tile(normal, (len(P), 1))
    i = np.arange(nu)[:, None] * (nv + 1) + np.arange(nv)[None, :]
    i = i.ravel()
    q = np.c_[i, i + nv + 1, i + nv + 2, i, i + nv + 2, i + 1].reshape(-1, 3)
    if np.dot(np.cross(u, v), normal) < 0: q = q[:, ::-1]
    return P, N, q


def box(lo, hi):
    lo, hi = np.array(lo, float), np.array(hi, float); d = hi - lo
    e = np.eye(3); faces = []
    for ax in range(3):
        u, v = e[(ax + 1) % 3], e[(ax + 2) % 3]
        lu, lv = d[(ax + 1) % 3], d[(ax + 2) % 3]
        faces.append(grid(lo.copy(), u, v, lu, lv, -e[ax]))
        top = lo.copy(); top[ax] = hi[ax]
        faces.append(grid(top, u, v, lu, lv, e[ax]))
    return merge(faces)


def cylinder_x(x0, x1, y, z, r, seg=48):
    nl = max(1, int(np.ceil((x1 - x0) / STEP)))
    t = np.linspace(0, 2 * np.pi, seg + 1)[:-1]
    xs = np.linspace(x0, x1, nl + 1)
    X, Tt = np.meshgrid(xs, t, indexing='ij')
    N = np.c_[np.zeros(X.size), np.cos(Tt).ravel(), np.sin(Tt).ravel()]
    P = np.c_[X.ravel(), y + r * N[:, 1], z + r * N[:, 2]]
    i = np.arange(nl)[:, None] * seg + np.arange(seg)[None, :]
    j = np.arange(nl)[:, None] * seg + (np.arange(seg)[None, :] + 1) % seg
    i, j = i.ravel(), j.ravel()
    side = np.c_[i, j, j + seg, i, j + seg, i + seg].reshape(-1, 3)
    parts = [(P, N, side)]
    for xc, s in ((x0, -1), (x1, 1)):                    # end caps
        ring = np.c_[np.full(seg, xc), y + r * np.cos(t), z + r * np.sin(t)]
        Pc = np.vstack([[xc, y, z], ring]); Nc = np.tile([s, 0, 0], (seg + 1, 1))
        f = np.c_[np.zeros(seg, int), 1 + np.arange(seg), 1 + (np.arange(seg) + 1) % seg]
        parts.append((Pc, Nc, f if s > 0 else f[:, ::-1]))
    return merge(parts)


def merge(parts):
    P, N, F, off = [], [], [], 0
    for p, n, f in parts:
        P.append(p); N.append(n); F.append(f + off); off += len(p)
    return np.vstack(P), np.vstack(N), np.vstack(F)


def web(z0, z1, TW, TE, WEB_L):
    """The web: TW thick within WEB_FLAT of mid-span, tapering in plan to TE at its ends (y = CY +- WEB_L/2).
    Built as a straight middle box and two tapered pieces so the kinks fall exactly on mesh lines."""
    a, L = WEB_FLAT, WEB_L / 2
    if TE == TW or L <= a:
        return box((CX - TW / 2, CY - L, z0), (CX + TW / 2, CY + L, z1))
    parts = [box((CX - TW / 2, CY - a, z0), (CX + TW / 2, CY + a, z1))]
    k = (TE - TW) / (L - a)                                   # full-thickness change per metre along y
    for s in (1, -1):
        P, N, F = box((-TE / 2, a, z0), (TE / 2, L, z1))      # at the end width, y as distance from CY
        t = TW + k * (P[:, 1] - a)
        side = np.abs(N[:, 0]) > 0.5
        N = N.copy()
        N[side] = np.c_[N[side, 0], -0.5 * k * np.sign(N[side, 0]), np.zeros(side.sum())]
        N[side] /= np.linalg.norm(N[side], axis=1, keepdims=True)
        P = np.c_[CX + P[:, 0] / TE * t, CY + s * P[:, 1], P[:, 2]]
        if s < 0: N[:, 1] *= -1; F = F[:, ::-1]               # mirrored: flip y normals and winding
        parts.append((P, N, F))
    return merge(parts)


def rig(H, T, TW, TE, FLANGE_L, WEB_L, block_on):
    """Bodies for a beam of overall height H and flange thickness T: (name, mesh, body id, look)."""
    fx, fy = FLANGE_W / 2, FLANGE_L / 2
    beam = merge([box((CX - fx, CY - fy, Z0), (CX + fx, CY + fy, Z0 + T)),
                  web(Z0 + T, Z0 + H - T, TW, TE, WEB_L),
                  box((CX - fx, CY - fy, Z0 + H - T), (CX + fx, CY + fy, Z0 + H))])
    bx, by, bz = BLOCK
    block = ((CX - bx / 2, CY - by / 2, Z0 + H), (CX + bx / 2, CY + by / 2, Z0 + H + bz))
    bodies = [('Carbon Fiber I-Beam', beam, 0, 'beam')]
    if block_on: bodies.append(('Load Block', box(*block), 1, 'steel'))
    for k, y in enumerate(SUP_Y):
        bodies.append(('Support', cylinder_x(CX - SUP_L / 2, CX + SUP_L / 2, y, SUP_Z, SUP_R), 2 + k, 'steel'))
    return bodies


def body_of_nodes(num, P, H, block_on=True):
    """Which body each node belongs to: 0 beam, 1 load block, 2/3 supports.
    Nodes clearly inside one body are labelled by position. Nodes on a contact face (beam on a support,
    block on the beam) sit at the same spot as another body's nodes, so they take the label of the
    nodes numbered next to them: ANSYS numbers each body's nodes as one run."""
    e = 1e-4
    lab = np.full(len(P), -1)
    lab[(P[:, 2] > Z0 + e) & (P[:, 2] < Z0 + H + (-e if block_on else e))] = 0
    lab[P[:, 2] > Z0 + H + e] = 1
    low = P[:, 2] < Z0 - e
    lab[low & (P[:, 1] < CY)] = 2
    lab[low & (P[:, 1] >= CY)] = 3
    order = np.argsort(num); L = lab[order]
    known = np.where(L >= 0)[0]
    nearest = known[np.clip(np.searchsorted(known, np.arange(len(L))), 0, len(known) - 1)]
    prev = known[np.clip(np.searchsorted(known, np.arange(len(L))) - 1, 0, len(known) - 1)]
    pick = np.where(np.abs(prev - np.arange(len(L))) <= np.abs(nearest - np.arange(len(L))), prev, nearest)
    L = np.where(L >= 0, L, L[pick])
    out = np.empty_like(L); out[order] = L
    return out


def sag_curve(P, mag, FLANGE_L):
    """Sag of the beam along its length, w(y) >= 0 (metres, downward). The export only has Total Deformation
    (each node's displacement length), so the sag is taken as the smallest deformation at each position along
    the beam (fibres on the neutral axis only move down), then fitted with a cubic in the distance from the load
    (the shape of a centre-loaded beam), so the deformed view stays smooth when it is scaled up 100x."""
    edges = np.linspace(CY - FLANGE_L / 2, CY + FLANGE_L / 2, 97); mid = (edges[1:] + edges[:-1]) / 2
    b = np.clip(np.digitize(P[:, 1], edges) - 1, 0, len(mid) - 1)
    w = np.array([mag[b == i].min() if np.any(b == i) else np.nan for i in range(len(mid))])
    ok = ~np.isnan(w)
    # one curve in the distance r from mid-span, flat at the centre (a + c r^2 + d r^3), so both halves meet smoothly
    # fitted between the supports; past them the unloaded overhang just carries on straight (its tips lift)
    rs = abs(SUP_Y[1] - CY)
    r = np.abs(mid[ok] - CY); inside = r <= rs
    a, c, d = np.linalg.lstsq(np.c_[np.ones_like(r), r ** 2, r ** 3][inside], w[ok][inside], rcond=None)[0]
    f = lambda r: a + c * r ** 2 + d * r ** 3
    df = lambda r: 2 * c * r + 3 * d * r ** 2
    def curve(y, deriv=0):
        y = np.asarray(y, float); r = np.abs(y - CY); out = r > rs
        if deriv: return np.sign(y - CY) * np.where(out, df(rs), df(r))
        return np.where(out, f(rs) + df(rs) * (r - rs), f(r))
    return curve


def displacement(P, H, w, body):
    """Displacement vectors (ANSYS axes) for the deformed shape: the beam bends as plane sections do
    (down by w, plus an axial shift of -(z - neutral axis) * w' that pulls the top flange toward mid-span
    and pushes the bottom one out); the load block rides down with the beam; the supports are fixed."""
    d = np.zeros((len(P), 3))
    if body >= 2: return d
    d[:, 2] = -(w(P[:, 1]) if body == 0 else max(w(CY), 0))   # the block is rigid: it drops as one piece
    if body == 0: d[:, 1] = (P[:, 2] - (Z0 + H / 2)) * w(P[:, 1], 1)
    return d


def main(src, out):
    configs, blobs, offset = [], [], 0

    def put(arr):
        nonlocal offset
        b = arr.tobytes(); blobs.append(b); o = offset; offset += len(b)
        pad = (-offset) % 4
        if pad: blobs.append(b'\0' * pad); offset += pad
        return [o, int(arr.size)]

    fields = [{'key': k, 'label': l, 'unit': u, 'scale': s, 'max': []} for k, l, u, s in FIELDS]
    for name, tag, H, T, TW, TE, FL, WL, block_on in CONFIGS:
        # each result file is read on its own nodes: a field may come from a separate run of the same beam
        # (the 3 in safety factor was solved without the load block), so it is matched to the mesh by position
        runs = []
        for k, *_ in FIELDS:
            f = next((os.path.join(src, f'{tag}{a}.txt') for a in ALIASES.get(k, [k]) if os.path.exists(os.path.join(src, f'{tag}{a}.txt'))), None)
            if f is None: runs.append(None); continue
            d = np.loadtxt(f, skiprows=1, encoding='latin-1')
            nodes = d[:, 1:4]
            has_block = nodes[:, 2].max() > Z0 + H + 1e-3
            assert abs(nodes[:, 2].max() - (Z0 + H + (BLOCK[2] if has_block else 0))) < 1e-3, f'{name}/{k}: rig height does not match the node data'
            runs.append((nodes, d[:, 4], body_of_nodes(d[:, 0], nodes, H, has_block)))
        vmax = [max(r[1].max(), 1e-30) if r else None for r in runs]
        for f, m in zip(fields, vmax): f['max'].append(float(m) if m is not None else None)
        dn, dv, db = runs[0]
        sag = sag_curve(dn[db == 0], dv[db == 0], FL)
        parts = []
        for pname, (P, N, F), b, mat in rig(H, T, TW, TE, FL, WL, block_on):
            cols = []
            for (key, *_), r, m in zip(FIELDS, runs, vmax):
                if r is None: cols.append(np.zeros(len(P))); continue    # field not exported
                if not np.any(r[2] == b):
                    # body shown on the rig but left out of that run (the load block): it rides down with the
                    # beam's mid-span, and as a stiff steel block it carries little stress and has a high safety factor
                    fill = {'deformation': max(sag(CY), 0) / m, 'safetyfactor': 1}.get(key, 0)
                    cols.append(np.full(len(P), fill)); continue
                nodes, v, body = r; sel = body == b
                dist, idx = cKDTree(nodes[sel]).query(P, k=K)
                w = 1 / np.maximum(dist, 1e-6) ** 2
                cols.append((w * v[sel][idx]).sum(1) / w.sum(1) / m)
            q = np.round(np.clip(np.c_[cols].T, 0, 1) * 65535).astype(np.uint16)
            D = displacement(P, H, sag, b)
            Dq = np.c_[D[:, 0], D[:, 2], -D[:, 1]].astype(np.float32)
            Q = np.c_[P[:, 0], P[:, 2], -P[:, 1]].astype(np.float32)        # ANSYS Z-up -> three.js Y-up
            Nn = np.c_[N[:, 0], N[:, 2], -N[:, 1]].astype(np.float32)
            parts.append({'name': pname, 'mat': mat, 'nodes': int((db == b).sum()),
                          'pos': put(Q), 'nrm': put(Nn), 'idx': put(F.astype(np.uint32)), 'val': put(q), 'dsp': put(Dq)})
        configs.append({'name': name, 'parts': parts})
        print(name, 'max', vmax, [(p['name'], p['nodes'], p['pos'][1] // 3) for p in parts])
    os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
    open(out + '.bin', 'wb').write(b''.join(blobs))
    json.dump({'configs': configs, 'fields': fields}, open(out + '.json', 'w'), indent=1)
    print(f'{offset / 1e6:.2f} MB')


if __name__ == '__main__':
    main(*sys.argv[1:3])
