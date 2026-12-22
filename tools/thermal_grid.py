"""Bake an ANSYS nodal temperature export onto the furnace model as a small 3D grid.

The ANSYS model uses the same geometry and coordinates as the SOLIDWORKS export behind
models/furnace/furnace.glb (Z up, metres), so nodes map straight across: SOLIDWORKS (x, y, z) is
(x, z, -y) in the GLB once tools/pack_glb.py has turned it Y-up.

Output: a uint8 grid (x fastest, then y, then z) of normalized temperature over the model's bounding
box, in GLB coordinates, plus a JSON sidecar with the box, size and temperature range. The site
samples it per pixel (app.js, "temperature view"), so big flat faces still shade smoothly.

usage (needs numpy + scipy):
  python tools/thermal_grid.py "C:/Users/anson/Downloads/ERF/sideheating2temperature.txt" models/furnace/furnace.glb models/furnace/thermal [cell_m]
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree
from glb_read import parts

CELL = 0.0025   # grid spacing, metres
K = 8           # neighbours for inverse-distance weighting
SIGMA = 0.7     # grid cells of smoothing (hides the mesh as blotches on big flat faces)


def main(src, glb, out, cell=None):
    global CELL
    if cell: CELL = float(cell)
    d = np.loadtxt(src, skiprows=1, encoding='latin-1')
    P, T = d[:, 1:4], d[:, 4]
    tmin, tmax = float(T.min()), float(T.max())
    Q = np.c_[P[:, 0], P[:, 2], -P[:, 1]]                      # SOLIDWORKS Z-up -> GLB Y-up

    pts = np.vstack([W for _, W, _, _ in parts(glb)[1]])
    lo, hi = pts.min(0), pts.max(0)
    off = np.abs(np.r_[Q.min(0) - lo, Q.max(0) - hi]).max()
    if off > 0.005:
        print(f'warning: ANSYS nodes and the GLB differ by up to {off * 1000:.1f} mm; is this the same model revision?')
    pad = np.full(3, 2 * CELL)
    lo, hi = lo - pad, hi + pad
    size = np.maximum(2, np.ceil((hi - lo) / CELL)).astype(int)

    axes = [lo[i] + (np.arange(size[i]) + 0.5) / size[i] * (hi[i] - lo[i]) for i in range(3)]
    gz, gy, gx = np.meshgrid(axes[2], axes[1], axes[0], indexing='ij')     # x fastest in memory
    G = np.c_[gx.ravel(), gy.ravel(), gz.ravel()]
    dist, idx = cKDTree(Q).query(G, k=K)
    w = 1 / np.maximum(dist, 1e-5) ** 2
    TG = (w * T[idx]).sum(1) / w.sum(1)
    TG = gaussian_filter(TG.reshape(size[2], size[1], size[0]), SIGMA, mode='nearest').ravel()
    q = np.clip(np.round((TG - tmin) / (tmax - tmin) * 255), 0, 255).astype(np.uint8)

    os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
    q.tofile(out + '.bin')
    meta = {'size': size.tolist(), 'min': lo.round(6).tolist(), 'max': hi.round(6).tolist(),
            'tmin': round(tmin, 1), 'tmax': round(tmax, 1), 'nodes': int(len(T))}
    json.dump(meta, open(out + '.json', 'w'), indent=1)
    print(json.dumps(meta), f'{q.nbytes / 1024:.0f} KB')


if __name__ == '__main__':
    main(*sys.argv[1:5])
