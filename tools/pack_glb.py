"""Pack a CAD glTF export (Onshape, SOLIDWORKS) into a compact, web-friendly GLB.

- converts Z-up to Y-up (Onshape); use --up y for exports that are already Y-up (SOLIDWORKS)
- reads embedded (data:) or external .bin buffers
- merges each mesh's per-face primitives by material (10k draw calls -> a few hundred)
- uses EXT_mesh_gpu_instancing for parts that repeat (screws, rivets, wheels)
- stores normals as normalized int8 (KHR_mesh_quantization), drops unused UVs
- writes binary GLB (no base64)

usage: python pack_glb.py in.gltf out.glb [--up z|y] [--max-edge-tris N]
"""
import argparse, base64, json, pathlib, struct, sys
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("dst")
ap.add_argument("--up", choices=["z", "y"], default="z", help="up axis of the export (Onshape: z, SOLIDWORKS: y)")
ap.add_argument("--max-edge-tris", type=int, default=200_000, help="skip edge lines on denser pieces (e.g. coils)")
ap.add_argument("--part", action="append", default=[], metavar="OLD=NEW",
                help="rename a part; parts given the same new name are merged into one (repeatable)")
ap.add_argument("--look", action="append", default=[], metavar="NAME=#rrggbb,metalness,roughness",
                help="real-world appearance for a part, by its (new) name (repeatable)")
args = ap.parse_args()
src, dst = args.src, args.dst
RENAME = dict(x.split("=", 1) for x in args.part)
LOOKS = {}
for x in args.look:
    name, spec = x.split("=", 1)
    hexcol, metal, rough = spec.split(",")
    rgb = [int(hexcol.lstrip("#")[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]   # glTF colors are linear
    LOOKS[name] = {"name": name, "pbrMetallicRoughness": {"baseColorFactor": [*lin, 1.0],
                                                          "metallicFactor": float(metal), "roughnessFactor": float(rough)}}
d = json.load(open(src, encoding="utf-8"))
base_dir = pathlib.Path(src).resolve().parent
raws = []
for buf in d["buffers"]:
    uri = buf.get("uri", "")
    raws.append(base64.b64decode(uri.split(",", 1)[1]) if uri.startswith("data:") else (base_dir / uri).read_bytes())

CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}

def read(ai):
    a = d["accessors"][ai]
    bv = d["bufferViews"][a["bufferView"]]
    raw = raws[bv["buffer"]]
    dt = np.dtype(CT[a["componentType"]])
    n, c = a["count"], NC[a["type"]]
    off = bv.get("byteOffset", 0) + a.get("byteOffset", 0)
    stride = bv.get("byteStride", 0) or dt.itemsize * c
    if stride == dt.itemsize * c:
        arr = np.frombuffer(raw, dt, n * c, off).reshape(n, c)
    else:
        arr = np.lib.stride_tricks.as_strided(np.frombuffer(raw, np.uint8, len(raw) - off, off).view(dt), (n, c), (stride, dt.itemsize))
    if a.get("normalized"):
        arr = arr.astype(np.float32) / np.iinfo(dt).max
    return arr.astype(np.float32 if dt == np.float32 or a.get("normalized") else dt)

# ---- world matrices (with a -90° X rotation at the root: Z-up -> Y-up) ----
def local(n):
    if "matrix" in n:
        return np.array(n["matrix"], dtype=np.float64).reshape(4, 4).T
    t = np.array(n.get("translation", [0, 0, 0]), dtype=np.float64)
    x, y, z, w = n.get("rotation", [0, 0, 0, 1])
    s = np.array(n.get("scale", [1, 1, 1]), dtype=np.float64)
    R = np.array([[1 - 2 * (y*y + z*z), 2 * (x*y - z*w), 2 * (x*z + y*w)],
                  [2 * (x*y + z*w), 1 - 2 * (x*x + z*z), 2 * (y*z - x*w)],
                  [2 * (x*z - y*w), 2 * (y*z + x*w), 1 - 2 * (x*x + y*y)]])
    M = np.eye(4); M[:3, :3] = R * s; M[:3, 3] = t
    return M

ZUP = np.eye(4)
if args.up == "z":
    ZUP[:3, :3] = [[1, 0, 0], [0, 0, 1], [0, -1, 0]]   # rotate -90° about X
instances = {}  # mesh index -> list of (world matrix, top-level subassembly index, part name)
tops = []       # top-level subassemblies / parts under the root assembly
def walk(ni, parent, top):
    n = d["nodes"][ni]
    M = parent @ local(n)
    if "mesh" in n:
        instances.setdefault(n["mesh"], []).append((M, top, RENAME.get(n.get("name", ""), n.get("name", ""))))
    for c in n.get("children", []):
        walk(c, M, top)
for r in d["scenes"][d.get("scene", 0)]["nodes"]:
    rn = d["nodes"][r]
    Mr = ZUP @ local(rn)
    for c in rn.get("children", []):
        raw_name = d["nodes"][c].get("name", f"Instance {len(tops) + 1}")
        name = RENAME.get(raw_name, raw_name)
        if name not in tops:                       # parts renamed to the same name merge into one entry
            tops.append(name)
        walk(c, Mr, tops.index(name))
    if "mesh" in rn:
        tops.append(rn.get("name", "Part")); instances.setdefault(rn["mesh"], []).append((Mr, len(tops) - 1, rn.get("name", "")))

# ---- separate meshes with identical geometry (e.g. a mirrored copy) are stored once and instanced ----
import hashlib
def mesh_key(mi):
    h = hashlib.sha1()
    for pr in d["meshes"][mi]["primitives"]:
        h.update(read(pr["attributes"]["POSITION"]).tobytes())
        if "indices" in pr: h.update(read(pr["indices"]).tobytes())
        h.update(str(pr.get("material", -1)).encode())
    return h.hexdigest()
seen = {}
for mi in sorted(instances):
    k = mesh_key(mi)
    if k in seen:
        instances[seen[k]].extend(instances.pop(mi))
    else:
        seen[k] = mi

def trs(M):
    t = M[:3, 3].copy()
    A = M[:3, :3]
    s = np.linalg.norm(A, axis=0)
    R = A / s
    if np.linalg.det(R) < 0:           # mirrored part: fold the flip into scale
        s[0] = -s[0]; R[:, 0] = -R[:, 0]
    # rotation matrix -> quaternion (x, y, z, w)
    tr = np.trace(R)
    if tr > 0:
        S = np.sqrt(tr + 1) * 2; w = 0.25 * S
        x = (R[2, 1] - R[1, 2]) / S; y = (R[0, 2] - R[2, 0]) / S; z = (R[1, 0] - R[0, 1]) / S
    elif R[0, 0] > R[1, 1] and R[0, 0] > R[2, 2]:
        S = np.sqrt(1 + R[0, 0] - R[1, 1] - R[2, 2]) * 2; w = (R[2, 1] - R[1, 2]) / S
        x = 0.25 * S; y = (R[0, 1] + R[1, 0]) / S; z = (R[0, 2] + R[2, 0]) / S
    elif R[1, 1] > R[2, 2]:
        S = np.sqrt(1 + R[1, 1] - R[0, 0] - R[2, 2]) * 2; w = (R[0, 2] - R[2, 0]) / S
        x = (R[0, 1] + R[1, 0]) / S; y = 0.25 * S; z = (R[1, 2] + R[2, 1]) / S
    else:
        S = np.sqrt(1 + R[2, 2] - R[0, 0] - R[1, 1]) * 2; w = (R[1, 0] - R[0, 1]) / S
        x = (R[0, 2] + R[2, 0]) / S; y = (R[1, 2] + R[2, 1]) / S; z = 0.25 * S
    q = np.array([x, y, z, w]); q /= np.linalg.norm(q)
    shear = np.abs(R.T @ R - np.eye(3)).max()
    return t, q, s, shear

# ---- output builder ----
out = bytearray()
views, accs = [], []
def add_view(b, target=None, stride=None):
    while len(out) % 4: out.append(0)
    v = {"buffer": 0, "byteOffset": len(out), "byteLength": len(b)}
    if target: v["target"] = target
    if stride: v["byteStride"] = stride
    out.extend(b); views.append(v)
    return len(views) - 1
def add_acc(arr, ctype, typ, target=None, normalized=False, minmax=False, stride=None, raw_bytes=None):
    b = raw_bytes if raw_bytes is not None else np.ascontiguousarray(arr).tobytes()
    a = {"bufferView": add_view(b, target, stride), "componentType": ctype, "count": int(arr.shape[0]), "type": typ}
    if normalized: a["normalized"] = True
    if minmax:
        a["min"] = [float(x) for x in arr.min(0)]; a["max"] = [float(x) for x in arr.max(0)]
    accs.append(a)
    return len(accs) - 1

def feature_edges(P, I, angle_deg=28.0, weld=1e-5):
    """Sharp + boundary edges of a triangle list, as pairs of indices into P (like CAD edge display)."""
    q = np.round(P / weld).astype(np.int64)
    _, first, wid = np.unique(q, axis=0, return_index=True, return_inverse=True)
    wid = wid.reshape(-1)
    T = I.reshape(-1, 3).astype(np.int64)
    W = wid[T]
    a, b, c = P[T[:, 0]], P[T[:, 1]], P[T[:, 2]]
    fn = np.cross(b - a, c - a)
    ln = np.linalg.norm(fn, axis=1)
    good = ln > 1e-12
    fn[good] /= ln[good, None]
    nt = len(T)
    E = np.concatenate([W[:, [0, 1]], W[:, [1, 2]], W[:, [2, 0]]])
    F = np.tile(np.arange(nt), 3)
    E.sort(axis=1)
    keep = (E[:, 0] != E[:, 1]) & np.tile(good, 3)
    E, F = E[keep], F[keep]
    if not len(E):
        return np.zeros((0, 2), np.uint32)
    key = E[:, 0] * (int(wid.max()) + 1) + E[:, 1]
    o = np.argsort(key, kind="stable")
    key, E, F = key[o], E[o], F[o]
    _, start, cnt = np.unique(key, return_index=True, return_counts=True)
    sel = cnt != 2                                   # boundary or non-manifold edges
    two = np.where(cnt == 2)[0]
    d = np.einsum("ij,ij->i", fn[F[start[two]]], fn[F[start[two] + 1]])
    sel[two] = d < np.cos(np.radians(angle_deg))
    pairs = E[start[sel]]
    return first[pairs].astype(np.uint32)

EDGE_MAT = len(d.get("materials", []))
LOOK_INDEX = {name: EDGE_MAT + 1 + k for k, name in enumerate(LOOKS)}
meshes_out, nodes_out = [], []
edge_stats = [0]
parts_by_top = [dict() for _ in tops]
edge_nodes = []
stats = {"draw": 0, "inst": 0, "tris": 0, "verts": 0, "maxshear": 0.0}
for mi, mats in sorted(instances.items()):
    m = d["meshes"][mi]
    groups = {}
    for p in m["primitives"]:
        if p.get("mode", 4) != 4:
            continue
        groups.setdefault(p.get("material", -1), []).append(p)
    prims, edge_prims = [], []
    for mat, ps in groups.items():
        P, N, I, base = [], [], [], 0
        for p in ps:
            pos = read(p["attributes"]["POSITION"])
            nor = read(p["attributes"]["NORMAL"]) if "NORMAL" in p["attributes"] else np.zeros_like(pos)
            idx = read(p["indices"]).reshape(-1).astype(np.uint32) if "indices" in p else np.arange(len(pos), dtype=np.uint32)
            P.append(pos); N.append(nor); I.append(idx + base); base += len(pos)
        P = np.concatenate(P).astype(np.float32)
        N = np.concatenate(N).astype(np.float32)
        I = np.concatenate(I)
        ln = np.linalg.norm(N, axis=1, keepdims=True); ln[ln == 0] = 1
        Nq = np.zeros((len(N), 4), np.int8); Nq[:, :3] = np.clip(np.round(N / ln * 127), -127, 127)
        prim = {"attributes": {
            "POSITION": add_acc(P, 5126, "VEC3", 34962, minmax=True),
            "NORMAL": add_acc(Nq[:, :3], 5120, "VEC3", 34962, normalized=True, stride=4, raw_bytes=Nq.tobytes()),
        }}
        if base < 65536:
            prim["indices"] = add_acc(I.astype(np.uint16), 5123, "SCALAR", 34963)
        else:
            prim["indices"] = add_acc(I, 5125, "SCALAR", 34963)
        part_names = {tops[t] for (_, t, _) in instances[mi]}
        if len(part_names) == 1 and next(iter(part_names)) in LOOK_INDEX:
            prim["material"] = LOOK_INDEX[next(iter(part_names))]
        elif mat >= 0:
            prim["material"] = mat
        prims.append(prim)
        ep = feature_edges(P, I) if len(I) // 3 <= args.max_edge_tris else np.zeros((0, 2), np.uint32)
        if len(ep):
            edge_stats[0] += len(ep)
            eidx = ep.reshape(-1)
            edge_prims.append({"attributes": {"POSITION": prim["attributes"]["POSITION"]}, "mode": 1, "material": EDGE_MAT,
                               "indices": add_acc(eidx.astype(np.uint16), 5123, "SCALAR", 34963) if base < 65536 else add_acc(eidx, 5125, "SCALAR", 34963)})
        stats["tris"] += len(I) // 3; stats["verts"] += len(P)
    if not prims:
        continue
    meshes_out.append({"name": m.get("name", f"mesh{mi}"), "primitives": prims})
    me = len(meshes_out) - 1
    if edge_prims:
        meshes_out.append({"name": m.get("name", f"mesh{mi}") + " edges", "primitives": edge_prims})
        ee = len(meshes_out) - 1
        for (M, t_, nm_) in instances[mi]:
            t, q, s, _sh = trs(M)
            edge_nodes.append({"mesh": ee, "translation": t.tolist(), "rotation": q.tolist(), "scale": s.tolist(), "extras": {"edge": True, "top": t_, "name": nm_}})
    Ms = [x[0] for x in instances[mi]]
    meta = {"top": [x[1] for x in instances[mi]], "name": instances[mi][0][2]}
    for _, t, nm in instances[mi]:
        parts_by_top[t][nm] = parts_by_top[t].get(nm, 0) + 1
    stats["draw"] += len(prims) * (1 if len(Ms) > 1 else 1) * (1 if len(Ms) > 1 else len(Ms))
    stats["inst"] += len(Ms)
    if len(Ms) == 1:
        t, q, s, sh = trs(Ms[0]); stats["maxshear"] = max(stats["maxshear"], sh)
        nodes_out.append({"mesh": me, "translation": t.tolist(), "rotation": q.tolist(), "scale": s.tolist(), "extras": meta})
    else:
        T, Q, S = [], [], []
        for M in Ms:
            t, q, s, sh = trs(M); stats["maxshear"] = max(stats["maxshear"], sh)
            T.append(t); Q.append(q); S.append(s)
        nodes_out.append({"mesh": me, "extras": meta, "extensions": {"EXT_mesh_gpu_instancing": {"attributes": {
            "TRANSLATION": add_acc(np.array(T, np.float32), 5126, "VEC3"),
            "ROTATION": add_acc(np.array(Q, np.float32), 5126, "VEC4"),
            "SCALE": add_acc(np.array(S, np.float32), 5126, "VEC3"),
        }}}})

nodes_out.extend(edge_nodes)
root = {"name": "Master Assembly", "children": list(range(len(nodes_out))),
        "extras": {"instances": [{"name": tops[i], "parts": sorted(([k, v] for k, v in parts_by_top[i].items()), key=lambda x: -x[1])} for i in range(len(tops))]}}
nodes_out.append(root)
g = {
    "asset": {"version": "2.0", "generator": "pack_glb.py (from Onshape export)"},
    "extensionsUsed": ["KHR_mesh_quantization", "EXT_mesh_gpu_instancing"],
    "extensionsRequired": ["KHR_mesh_quantization"],
    "scene": 0, "scenes": [{"name": "Master Assembly", "nodes": [len(nodes_out) - 1]}],
    "nodes": nodes_out, "meshes": meshes_out,
    "materials": d.get("materials", []) + [{"name": "edges", "pbrMetallicRoughness": {"baseColorFactor": [0.08, 0.1, 0.12, 1]}}] + list(LOOKS.values()),
    "accessors": accs, "bufferViews": views, "buffers": [{"byteLength": len(out)}],
}
while len(out) % 4: out.append(0)
g["buffers"][0]["byteLength"] = len(out)
js = json.dumps(g, separators=(",", ":")).encode()
js += b" " * (-len(js) % 4)
with open(dst, "wb") as f:
    f.write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(out)))
    f.write(struct.pack("<II", len(js), 0x4E4F534A)); f.write(js)
    f.write(struct.pack("<II", len(out), 0x004E4942)); f.write(out)
draws = sum(len(m["primitives"]) for m in meshes_out)
print(f"meshes {len(meshes_out)}  draw calls {draws}  instances {stats['inst']}  unique tris {stats['tris']:,}  verts {stats['verts']:,}")
print(f"edge segments {edge_stats[0]:,}  edge nodes {len(edge_nodes)}")
print(f"max shear {stats['maxshear']:.2e}  size {(12 + 16 + len(js) + len(out)) / 1e6:.1f} MB")
