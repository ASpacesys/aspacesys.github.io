# anson-ng.com

Static site (GitHub Pages) laid out like a browser-based CAD workspace:
top bar · toolbar · feature list | graphics area | notes · tabs along the bottom.

**Documents page** (landing): every project is a document row (thumbnail, Modified, Owned by).
Left nav: About me, Projects, Recently opened, Personal, Resume, Teams and Labels filters. Search box filters the list.

**Click a document** to open its workspace. Its tabs along the bottom:

| Project kind | Tabs |
|---|---|
| Part Studio (furnace, dyno, I-beam) | Part Studio 1: feature list = write-up sections, 3D model, notes |
| Assembly (FRC robot) | Master Assembly: real Onshape export, instance list by subassembly (click to isolate). Master Sketch appears once `models/frc/master-sketch.dxf` exists |
| Application (Camera Pose) | Repo header with live GitHub stats, demo video, pipeline steps |

Thumbnails live in `media/thumbs/`. Document name, owner, date and labels are set per project in `content.js`.

## Files
- `content.js` — **all the text** (about, experience, skills, personal log, project write-ups). Edit this.
- `app.js`, `app.css`, `index.html` — layout and behaviour
- `models.js` — the simple stand-in 3D models for projects without a CAD export
- `sketch.js` — DXF sketch viewer
- `models/frc/master-assembly.glb` — the packed robot
- `tools/pack_glb.py` — packs an Onshape glTF export for the web

## Run locally
```
python -m http.server 8765
```
from this folder, then open http://localhost:8765 (opening index.html directly won't load the 3D).

## Real CAD models (Onshape)
1. Right-click the assembly tab in Onshape → Export → GLTF.
2. `python tools/pack_glb.py "path/to/Master Assembly.gltf" models/frc/master-assembly.glb` (needs numpy).
   It converts Z-up to Y-up, merges per-face pieces, instances repeated parts, precomputes edge lines,
   and records which subassembly each part belongs to.
   SOLIDWORKS: export glTF (keeps the `.bin` files next to it) and run the same command with the output path you want,
   e.g. `python tools/pack_glb.py "Resistance_Furnace.gltf" models/furnace/furnace.glb`.
   Options: `--up y` if a model comes out lying on its side, `--max-edge-tris N` to skip edge lines on very dense parts.
   Identical parts (like a mirrored copy) are stored once automatically.
3. To use a real model for another project, add `"model": "models/<slug>/<name>.glb"` to it in `content.js`. Add `"section": true` to open it in section view.

## Photos
`images/<project>/cover.jpg` shows on the Overview card and in the Notes panel. Personal log photos go in `images/personal/` (see `content.js`).

## Before going live
- Fill in or delete every TODO in `content.js`.
- Add `resume.pdf` (a general version without your phone number).

### Furnace (SOLIDWORKS) — exact pack command
Names each part and gives it its real-world material:
```
python tools/pack_glb.py "C:/Users/anson/Downloads/ERF/Furnace_v3/Furnace_v3.gltf" models/furnace/furnace.glb --up z --part "Furnace v3-1=K-23 Firebrick Shell" --part "Steel Lid-1=Steel Lid" --part "Crucible-1=Alumina Crucible" --part "Wire v3-2=Kanthal Heating Wire" --look "K-23 Firebrick Shell=#d8cbb0,0,0.95" --look "Steel Lid=#8a9097,0.75,0.45" --look "Alumina Crucible=#f3f0e8,0,0.45" --look "Kanthal Heating Wire=#a9adb1,0.85,0.35"
```

### Furnace temperature view (ANSYS)
In ANSYS Mechanical: File → Options → Export → Include Node Location = Yes, then right-click the steady-state
Temperature result (all bodies) → Export → Export Text File. Then bake it onto the CAD model (needs numpy + scipy):
```
python tools/thermal_grid.py "C:/Users/anson/Downloads/ERF/file2.txt" models/furnace/furnace.glb models/furnace/thermal
```
This writes `models/furnace/thermal.bin` + `.json`. Re-run it after re-packing `furnace.glb` or re-running the simulation.
The ANSYS run must use the same model revision as `furnace.glb`: nodes map straight across (the script warns if they don't).

### I-beam structural results (ANSYS)
Export Total Deformation, Equivalent Stress and Equivalent Elastic Strain the same way (all bodies, with node
locations) for each beam, named `3in{deformation,stress,strain}.txt` and `v2{deformation,stress,strain,safetyfactor}.txt`
(Safety Factor is optional; its button only shows for beams that have it), then bake them:
```
python tools/fea_mesh.py "C:/Users/anson/Downloads/CF I-Beam" models/i-beam/fea
```
The rig (beam, load block, supports) is generated from its SOLIDWORKS dimensions inside the script; change the
`CONFIGS` at the top of the script if the beams change (height, flange thickness, web thickness at mid-span and at its ends — v2/v3 taper from ⅛ in to 1 in, flange and web length, whether the load block is modelled). Take the dimensions from the SOLIDWORKS `.x_t` export.
The Deformation view also bends the model (scale slider, 1x-100x). Total Deformation is only a length per node, so
the script fits the beam's sag curve from it and bends the beam as plane sections; exporting Directional
Deformation (Y and Z) would let it use ANSYS's own displacement directions instead.
