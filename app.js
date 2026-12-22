// CAD-workspace portfolio: tabs at the bottom, feature list on the left, graphics in the middle, notes on the right.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { BUILDERS } from './models.js';
import { loadSketch } from './sketch.js?v=3';

const C = window.CONTENT, P = C.projects, L = C.links;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const txt = s => String(s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

/* ---------------- Icons ---------------- */
const I = {
  page: '<path d="M5 2.5h7l3.5 3.5v11.5H5Z"/><path d="M12 2.5V6h3.5"/>',
  part: '<path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6Z" fill="currentColor" fill-opacity=".15"/><path d="M3.5 6 10 9.5 16.5 6M10 9.5v8"/>',
  asm: '<path d="M7 2.5 11.5 5v5L7 12.5 2.5 10V5Z"/><path d="M13 7.5 17.5 10v5L13 17.5 8.5 15v-2.2"/>',
  pdf: '<path d="M5 2.5h7l3.5 3.5v11.5H5Z"/><path d="M12 2.5V6h3.5"/><path d="M7.5 13.5h5M7.5 10.5h5"/>',
  sketch: '<path d="M3 15 7.5 5l4 7 2-3 3.5 6"/>',
  extrude: '<path d="M4 13.5h9l3-3H7Z"/><path d="M4 13.5V7l3-3h9v6.5M4 7h9l3-3M13 7v6.5"/>',
  revolve: '<ellipse cx="10" cy="10" rx="6.5" ry="2.5"/><path d="M3.5 10V6M16.5 10V6M10 2.5v6"/><path d="M13 3.5a3 3 0 0 1 0 4" />',
  fillet: '<path d="M4 16V8a4 4 0 0 1 4-4h8"/><path d="M4 16h12V4"/>',
  shell: '<rect x="3.5" y="5" width="13" height="10" rx="1"/><rect x="6" y="7.5" width="8" height="5"/>',
  hole: '<rect x="3.5" y="3.5" width="13" height="13"/><circle cx="10" cy="10" r="3"/>',
  plane: '<path d="M2.5 13.5 6 6.5h11.5L14 13.5Z"/>',
  origin: '<path d="M4 16V4M4 16h12M4 16l7-7"/>',
  folder: '<path d="M2.5 5h5.5l1.5 1.5h8v9h-15Z"/>',
  ver: '<circle cx="10" cy="10" r="3"/><path d="M10 2.5V7M10 13v4.5"/>',
  fit: '<path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4"/>',
  iso: '<path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6Z"/><path d="M3.5 6 10 9.5 16.5 6M10 9.5v8"/>',
  edges: '<path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6Z" fill="currentColor" fill-opacity=".3"/><path d="M3.5 6 10 9.5 16.5 6M10 9.5v8"/>',
  shaded: '<path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6Z" fill="currentColor" fill-opacity=".55" stroke="none"/>',
  wire: '<path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6Z"/><path d="M3.5 6 10 9.5 16.5 6M10 9.5v8M3.5 14 10 10.5l6.5 3.5" stroke-dasharray="2 2"/>',
  caret: '<path d="M2 4l3 3 3-3"/>',
  notes: '<path d="M5 2.5h7l3.5 3.5v11.5H5Z"/><path d="M12 2.5V6h3.5M8 10h5M8 13h5"/>',
  link: '<path d="M8.5 11.5l3-3M7 9 5 11a2.8 2.8 0 0 0 4 4l2-2M13 11l2-2a2.8 2.8 0 0 0-4-4L9 7"/>',
  gh: '<path d="M7.5 16c-3.5 1-3.5-1.5-5-2M12.5 18v-3a2.6 2.6 0 0 0-.7-2c2.4-.3 4.9-1.2 4.9-5.3a4 4 0 0 0-1.1-2.8 3.8 3.8 0 0 0-.1-2.8s-.9-.3-3 1.1a10 10 0 0 0-5.2 0C5.2 1.8 4.3 2.1 4.3 2.1a3.8 3.8 0 0 0-.1 2.8 4 4 0 0 0-1.1 2.8c0 4.1 2.5 5 4.9 5.3a2.6 2.6 0 0 0-.7 2V18"/>',
  li: '<rect x="3" y="3" width="14" height="14" rx="2"/><path d="M7 9v5M7 6.5v.01M10 14v-3.2a1.8 1.8 0 0 1 3.6 0V14M10 9v5"/>',
  mail: '<rect x="2.5" y="4.5" width="15" height="11" rx="1"/><path d="m3 5 7 6 7-6"/>',
  dl: '<path d="M10 3v10M6 9l4 4 4-4M4 16.5h12"/>',
  ext: '<path d="M11 3h6v6M17 3l-8 8M14 11v5H4V6h5"/>',
  eye: '<path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10Z"/><circle cx="10" cy="10" r="2.5"/>',
  eyeoff: '<path d="M2 10s3-5.5 8-5.5c1.6 0 3 .5 4.2 1.2M18 10s-3 5.5-8 5.5c-1.6 0-3-.5-4.2-1.2"/><path d="M8.2 11.8a2.5 2.5 0 0 1 3.6-3.6M3 17 17 3"/>',
  app: '<rect x="2.5" y="3.5" width="15" height="13" rx="1.5"/><path d="M2.5 7h15M8 10.5l-2 2 2 2M12 10.5l2 2-2 2"/>',
  nb: '<path d="M5 2.5h10.5v15H5Z"/><path d="M3.5 5.5h3M3.5 10h3M3.5 14.5h3M9 7h4M9 10h4"/>',
  doc: '<path d="M5 2.5h7l3.5 3.5v11.5H5Z"/><path d="M12 2.5V6h3.5M8 10h5M8 13h3"/>',
  star: '<path d="m10 2.8 2.2 4.6 5 .7-3.6 3.5.9 5L10 14.2l-4.5 2.4.9-5L2.8 8.1l5-.7Z"/>',
  play: '<circle cx="10" cy="10" r="7.5"/><path d="M8.5 7v6l5-3Z" fill="currentColor"/>',
  hamb: '<path d="M3 5h14M3 10h14M3 15h14"/>',
  home: '<path d="M3 9.5 10 3.5l7 6"/><path d="M5 8v8.5h4v-5h2v5h4V8"/>',
  prev: '<path d="M12.5 4.5 7 10l5.5 5.5"/>',
  next: '<path d="M7.5 4.5 13 10l-5.5 5.5"/>',
  img: '<rect x="2.5" y="3.5" width="15" height="13" rx="1.5"/><circle cx="7" cy="8" r="1.5"/><path d="m3 15 4.5-4.5 3 3 2-2 4.5 4.5"/>',
  globe: '<circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c-2.5 2.6-2.5 12.4 0 15M10 2.5c2.5 2.6 2.5 12.4 0 15"/>',
  help: '<circle cx="10" cy="10" r="7.5"/><path d="M7.8 7.8a2.3 2.3 0 1 1 3.2 2.1c-.7.3-1 .8-1 1.5v.4M10 14.2v.01"/>',
  filter: '<path d="M3 4h14l-5.5 6.5V16l-3-1.5v-4Z"/>',
  list: '<path d="M7 5h10M7 10h10M7 15h10M3.5 5h.01M3.5 10h.01M3.5 15h.01"/>',
  plus: '<path d="M10 4v12M4 10h12"/>',
  search: '<circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4.5 4.5"/>',
  bom: '<rect x="3" y="2.5" width="14" height="15" rx="1"/><path d="M6 6.5h8M6 10h8M6 13.5h5"/>',
  feat: '<path d="M4 5h3M4 10h3M4 15h3M9 5h7M9 10h7M9 15h7"/>',
  mate: '<circle cx="10" cy="8" r="4"/><path d="M10 12v5M7.5 17h5"/>',
  link2: '<path d="M8 12l4-4M6.5 9.5 5 11a2.8 2.8 0 0 0 4 4l1.5-1.5M13.5 10.5 15 9a2.8 2.8 0 0 0-4-4L9.5 6.5"/>',
  linked: '<circle cx="10" cy="10" r="7.5" fill="currentColor" stroke="none"/><path d="M10 6v6M7.5 9.5 10 12l2.5-2.5M7 14h6" stroke="#fff"/>',
  sim: '<path d="M3 15c3-8 6-8 7-3s4 5 7-3"/>',
  undo: '<path d="M7 5 3.5 8.5 7 12"/><path d="M3.5 8.5H12a4.5 4.5 0 0 1 0 9H9"/>',
  isolate: '<rect x="3" y="3" width="14" height="14" rx="1" stroke-dasharray="2 2"/><path d="M10 6.5 13.5 8.5v4L10 14.5 6.5 12.5v-4Z"/>',
  section: '<path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6Z"/><path d="M2 11.5 18 8" stroke-width="2"/>',
  deform: '<path d="M2.5 6.5c5 4 10 4 15 0" stroke-dasharray="2 2"/><path d="M2.5 10c5 5 10 5 15 0"/><path d="M10 2.5v4.5m-2-2 2 2 2-2"/>',
  stress: '<path d="M3 8h14v4H3Z"/><path d="M5 3.5 7 8M15 3.5 13 8M5 16.5 7 12M15 16.5 13 12"/>',
  safety: '<path d="M10 2.5 16 5v4.5c0 4-2.6 6.6-6 8-3.4-1.4-6-4-6-8V5Z"/><path d="m7.3 10 2 2 3.6-4"/>',
  strain: '<path d="M6 7h8v6H6Z"/><path d="M1.5 10H5m-1.5-1.5L5 10l-1.5 1.5M18.5 10H15m1.5-1.5L15 10l1.5 1.5"/>',
  wrench: '<path d="M12.6 3.2a4 4 0 0 0-4.9 5.1L3 13a1.8 1.8 0 0 0 2.5 2.5l4.7-4.7a4 4 0 0 0 5.1-4.9l-2.4 2.4-2.1-.6-.6-2.1Z"/>',
  thermal: '<path d="M8 3.5a2 2 0 0 1 4 0v7.7a3.8 3.8 0 1 1-4 0Z"/><path d="M10 8.5v4.5" stroke-width="2"/><circle cx="10" cy="14.3" r="1.6" fill="currentColor"/>',
};
const LABEL_IC = { Mechanical: 'wrench', Materials: 'asm', Software: 'app' };
const labelIcons = p => p.labels.map(l => `<span title="${l}">${ic(LABEL_IC[l] || kindIcon(p))}</span>`).join('');
const kindIcon = p => p.kind === 'assembly' ? 'asm' : p.kind === 'app' ? 'app' : 'part';
const ic = (k, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 20 20">${I[k]}</svg>`;
const FEATURE_TYPES = [['sketch', 'Sketch'], ['extrude', 'Extrude'], ['revolve', 'Revolve'], ['fillet', 'Fillet'], ['shell', 'Shell'], ['hole', 'Hole']];

/* ---------------- Documents and their tabs ---------------- */
// Each project is a document; its tabs ("elements") are listed along the bottom of the workspace.
// A project with several CAD versions (early season vs final robot) shows one at a time in its assembly tab;
// each version is its own derived project so it gets its own model cache entry.
const verSel = {};
function verP(p) {
  if (!p.versions) return p;
  const def = p.versions.findIndex(v => v.default);   // the version marked default opens first (else the latest)
  const i = verSel[p.slug] ?? (def >= 0 ? def : p.versions.length - 1), v = p.versions[i];
  return ((p._ver ??= [])[i] ??= Object.assign(Object.create(p),
    { slug: `${p.slug}@${i}`, coverSlug: p.slug, verIdx: i, model: v.model, sketches: v.sketches ? p.sketches : [] }));
}
function setVer(i) {
  if (!cur?.p?.versions || cur.p.verIdx === i) return;
  const base = Object.getPrototypeOf(cur.p);
  verSel[base.slug] = i;
  TABS.forEach(t => { if (Object.getPrototypeOf(t.p) === base) t.p = verP(base); });
  const t = cur; cur = null; open(t);
}
function docTabs(p) {
  const base = `doc/${p.slug}/`;
  if (p.kind === 'assembly') { const vp = verP(p); return [
    { id: base + 'asm', label: 'Master Assembly', kind: 'assembly', icon: 'asm', p: vp },
    ...(p.files || []).map((f, i) => ({ id: base + 'file' + (i + 1), label: f.label, kind: 'image', icon: 'img', p: vp, file: f, folder: f.folder }))]; }
  if (p.kind === 'app') return [{ id: base + 'app', label: p.doc, kind: 'app', icon: 'app', p },
    // a hardware project written up as a page can still carry its CAD as a second tab
    ...(p.model ? [{ id: base + 'asm', label: 'Master Assembly', kind: 'assembly', icon: 'asm', p }] : []),
    // extra CAD (parts I designed) each get a tab with their own model; they share the project's notes
    ...(p.cad || []).map(c => ({ id: base + c.id, label: c.label, kind: 'assembly', icon: 'asm',
      p: Object.assign(Object.create(p), { slug: p.slug + '--' + c.id, model: c.model, noCover: true },
        c.look ? { look: c.look } : {}, c.sectionOnly ? { section: true, sectionOnly: true } : {}) }))];
  return [{ id: base + 'ps', label: 'Part Studio 1', kind: 'part', icon: 'part', p },
    // imported files (renders, simulation results) show up as their own tabs, like imported images in a CAD document
    ...(p.files || []).map((f, i) => ({ id: base + 'file' + (i + 1), label: f.label, kind: 'image', icon: 'img', p, file: f, folder: f.folder }))];
}
let TABS = [];
let pendingAsm = null;   // action to run once the assembly tab has opened
let openDir = null;      // folder open in the tab bar (tabs can be grouped in folders, like a CAD document)
const tabBtn = t => `<button type="button" class="tab" role="tab" data-tab="${t.id}" aria-selected="${t.id === cur?.id}">${ic(t.icon, 'ic-' + t.icon)}<span>${esc(t.label)}</span></button>`;
function renderTabs() {
  if (openDir && !TABS.some(t => t.folder === openDir)) openDir = null;
  const dirs = [...new Set(TABS.map(t => t.folder).filter(Boolean))];
  $('#tabs').innerHTML = openDir
    ? `<button type="button" class="tab folder up" data-dir="" title="Back to all tabs">${ic('folder', 'ic-folder')}<span>${esc(openDir)}</span><b class="up-arr">‹</b></button>` +
      TABS.filter(t => t.folder === openDir).map(tabBtn).join('')
    : TABS.filter(t => !t.folder).map(tabBtn).join('') +
      dirs.map(d => `<button type="button" class="tab folder" data-dir="${esc(d)}" aria-selected="${cur?.folder === d}">${ic('folder', 'ic-folder')}<span>${esc(d)}</span><small class="dir-n">${TABS.filter(t => t.folder === d).length}</small></button>`).join('');
  $('#tabmenu').innerHTML = TABS.filter(t => !t.folder).map(t => `<button type="button" data-tab="${t.id}">${ic(t.icon, 'ic-' + t.icon)}${esc(t.label)}</button>`).join('') +
    dirs.map(d => `<div class="tm-dir">${ic('folder')}${esc(d)}</div>` + TABS.filter(t => t.folder === d).map(t => `<button type="button" class="sub" data-tab="${t.id}">${ic(t.icon, 'ic-' + t.icon)}${esc(t.label)}</button>`).join('')).join('');
}

/* ---------------- Top bar ---------------- */
const BRAND = `<a class="brand" href="#" data-go="projects" aria-label="All documents"><img class="logo" src="images/logo.png" alt="" width="54" height="40">Anson Ng</a>`;
const USER = `<a class="user" href="#about" data-go="about"><img src="images/headshot.jpg" alt=""><span>Anson Ng</span></a>`;
function topDocs() {
  return `${BRAND}
    <form class="search" role="search" onsubmit="return false">
      <input id="q" type="search" placeholder="Search in Anson's projects" aria-label="Search projects" value="${esc(query)}">
      <button type="submit" aria-label="Search"><svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4.5 4.5"/></svg></button>
    </form>
    <div class="top-icons">
      <a class="top-icon" href="${L.github}" target="_blank" rel="noopener" title="GitHub">${ic('gh')}</a>
      <a class="top-icon" href="${L.linkedin}" target="_blank" rel="noopener" title="LinkedIn">${ic('li')}</a>
      <a class="top-icon" href="#resume" data-go="resume" title="Resume">${ic('pdf')}</a>
    </div>
    ${USER}`;
}
function topWS(p) {
  return `${BRAND}
    <span class="rel"><button type="button" class="top-icon" data-menu="docmenu" title="Document menu">${ic('hamb')}</button></span>
    <div class="docname"><span class="doc-title big">${esc(p.doc)}</span><span class="main-gray">Main</span></div>
    <div class="doc-icons">
      <span class="top-icon sm dim-txt" title="${kindLabel(p)}">${labelIcons(p)}${kindLabel(p)}</span>
    </div>
    <div class="top-right">
      <span class="rel"><button type="button" class="share" data-contact>Share</button></span>
      ${USER}
    </div>`;
}

/* ---------------- Documents page ---------------- */
let query = '', typeFilter = 'all', sortBy = { key: null, dir: 1 };   // key null: keep content.js order (matches the notes doc) until a column is clicked
const TEAMS = [...new Set(P.map(p => p.owner))];
const LABELS = [...new Set(P.flatMap(p => p.labels))];
const recent = () => { try { return JSON.parse(localStorage.getItem('recent') || '[]'); } catch { return []; } };
const NAV_IC = {
  about: '<circle cx="10" cy="7" r="3.5"/><path d="M3.5 17.5c1-3.5 3.6-5.5 6.5-5.5s5.5 2 6.5 5.5"/>',
  projects: '<rect x="2.5" y="2.5" width="15" height="15" rx="1.5"/><path d="M6 14V9h2.5v5M10.5 14V6H13v8M5 16h10"/>',
  recent: '<circle cx="10" cy="10" r="7.5"/><path d="M10 5.5V10l3 2"/>',
  personal: '<path d="M10 17s-6.5-4-6.5-9a3.6 3.6 0 0 1 6.5-2.2A3.6 3.6 0 0 1 16.5 8c0 5-6.5 9-6.5 9Z"/>',
  resume: I.pdf,
  teams: '<circle cx="7" cy="7" r="2.5"/><circle cx="13.5" cy="7.5" r="2"/><path d="M2.5 16c.6-2.8 2.4-4.5 4.5-4.5s3.9 1.7 4.5 4.5M11.5 12c2.5-.6 5 .8 5.8 3.5"/>',
  labels: '<path d="M2.5 5.5v4.4l7.6 7.6 6.4-6.4-7.6-7.6H4.5a2 2 0 0 0-2 2Z"/><circle cx="6.3" cy="7" r="1"/>',
  github: I.gh, linkedin: I.li,
};
const navIcon = k => `<svg viewBox="0 0 20 20">${NAV_IC[k]}</svg>`;
const CHEV = '<svg class="chev" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4"/></svg>';
let navOpen = { teams: false, labels: false };
function navHtml(view) {
  const item = (go, label, icon, extra = '') => `<li><a class="nav-item ${view === go ? 'on' : ''}" href="#${go === 'projects' ? '' : go}" data-go="${go}">${navIcon(icon)}${label}${extra}</a></li>`;
  const group = (key, label, list, prefix) => `
    <li><button type="button" class="nav-item ${view.startsWith(prefix) ? 'on' : ''}" data-navgroup="${key}" aria-expanded="${navOpen[key] || view.startsWith(prefix)}">${CHEV}${navIcon(key)}${label}</button>
      <ul class="nav-sub" ${navOpen[key] || view.startsWith(prefix) ? '' : 'hidden'}>${list.map(x =>
        `<li><a class="nav-item ${view === prefix + x ? 'on' : ''}" href="#${prefix}${encodeURIComponent(x)}" data-go="${prefix}${esc(x)}">${esc(x)}</a></li>`).join('')}</ul></li>`;
  return `<div class="create"><button type="button" data-contact>Contact <svg viewBox="0 0 10 10"><path d="M2 3.5l3 3 3-3"/></svg></button></div>
    <ul class="nav-list">
      ${item('about', 'About me', 'about')}
      ${item('projects', 'Projects', 'projects')}
      ${item('recent', 'Recently opened', 'recent')}
      ${item('personal', 'Personal', 'personal')}
      ${item('resume', 'Resume', 'resume')}
      ${group('teams', 'Teams', TEAMS, 'team/')}
      ${group('labels', 'Labels', LABELS, 'label/')}
      <li><a class="nav-item" href="${L.github}" target="_blank" rel="noopener">${navIcon('github')}GitHub<svg class="ext" viewBox="0 0 20 20">${I.ext}</svg></a></li>
      <li><a class="nav-item" href="${L.linkedin}" target="_blank" rel="noopener">${navIcon('linkedin')}LinkedIn<svg class="ext" viewBox="0 0 20 20">${I.ext}</svg></a></li>
    </ul>
`;
}
const monthYear = ym => new Date(ym + '-15').toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
function filtered(view) {
  let list = P.slice();
  if (view.startsWith('team/')) list = list.filter(p => p.owner === view.slice(5));
  if (view.startsWith('label/')) list = list.filter(p => p.labels.includes(view.slice(6)));
  if (view === 'recent') { const r = recent(); list = r.map(s => P.find(p => p.slug === s)).filter(Boolean); }
  if (typeFilter !== 'all') list = list.filter(p => p.labels.includes(typeFilter));
  if (query) { const q = query.toLowerCase(); list = list.filter(p => (p.doc + ' ' + txt(p.lede) + ' ' + p.owner + ' ' + p.labels.join(' ') + ' ' + p.tools).toLowerCase().includes(q)); }
  if (view !== 'recent' && sortBy.key) list.sort((a, b) => {
    const k = sortBy.key, x = k === 'name' ? a.doc : k === 'owner' ? a.owner : a.modified, y = k === 'name' ? b.doc : k === 'owner' ? b.owner : b.modified;
    return x < y ? -sortBy.dir : x > y ? sortBy.dir : 0;
  });
  return list;
}
const TYPE_LABEL = { all: 'All categories', ...Object.fromEntries(LABELS.map(l => [l, l])) };
function rowsHtml(list) {
  if (!list.length) return `<tr><td colspan="4" class="empty">${query ? `No projects match “${esc(query)}”.` : 'Nothing here yet.'}</td></tr>`;
  return list.map(p => `
    <tr data-doc="${p.slug}" tabindex="0">
      <td><div class="nm">
        <span class="dthumb"><img src="${p.thumb}" alt="" onerror="this.remove()">${ic(kindIcon(p))}</span>
        <span><span class="dname">${esc(p.doc)}</span>
          <span class="dkind">${labelIcons(p)}</span>
          <span class="dmain"><svg viewBox="0 0 16 16"><circle cx="8" cy="6" r="3"/><path d="M8 9v5"/></svg>Main</span>
          <span class="dsub">${esc(p.summary)}</span></span>
      </div></td>
      <td class="col-mod">${monthYear(p.modified)}</td>
      <td class="col-by">Anson</td>
      <td class="col-own">${esc(p.owner)}</td>
    </tr>`).join('');
}
function sortHead(key, label, cls = '') {
  const on = sortBy.key === key;
  return `<th class="${cls}"><button type="button" data-sort="${key}">${label}${on ? `<svg viewBox="0 0 10 10"><path d="${sortBy.dir < 0 ? 'M2 3.5l3 3 3-3' : 'M2 6.5l3-3 3 3'}"/></svg>` : ''}</button></th>`;
}
function listHtml(view) {
  const list = filtered(view);
  const title = view === 'recent' ? ['recent', 'Recently opened'] : view.startsWith('team/') ? ['teams', view.slice(5)] : view.startsWith('label/') ? ['labels', view.slice(6)] : ['projects', 'Projects'];
  const r = recent().map(s => P.find(p => p.slug === s)).filter(Boolean);
  const top = view === 'projects' ? `
    <button type="button" class="dm-row hl" data-dm="start" aria-expanded="${dmOpen.start}">${CHEV.replace('chev', 'chev')}<svg class="bulb" viewBox="0 0 20 20"><path d="M7.5 14h5M8 16.5h4M10 2.5a5 5 0 0 0-3 9c.6.5 1 1.2 1 2h4c0-.8.4-1.5 1-2a5 5 0 0 0-3-9Z"/></svg>Getting started with Anson</button>
    <div class="dm-body" ${dmOpen.start ? '' : 'hidden'}><div class="intro"><img src="images/headshot.jpg" alt=""><div><p>${C.about.bio}</p>
      <div class="chips"><a class="chip" href="#about" data-go="about">${navIcon('about')}About me</a><a class="chip" href="#resume" data-go="resume">${ic('pdf')}Resume</a></div></div></div></div>
</div>` : '';
  return `<h1 class="dm-title">${navIcon(title[0])}${esc(title[1])}</h1>
    ${top}
    <div class="list-tools">
      <span class="typebtn"><button type="button" data-menu="type">${TYPE_LABEL[typeFilter]}<svg viewBox="0 0 10 10"><path d="M2 3.5l3 3 3-3"/></svg></button></span>
      <span class="result-count">${list.length} of ${P.length} documents</span>
    </div>
    <table class="doctable">
      <thead><tr>${sortHead('name', 'Name')}${sortHead('modified', 'Modified', 'col-mod')}<th class="col-by">Modified by</th>${sortHead('owner', 'Owned by', 'col-own')}</tr></thead>
      <tbody id="doc-rows">${rowsHtml(list)}</tbody>
    </table>`;
}
let dmOpen = { start: true, last: false, folders: false };
let docsView = 'projects';
// Loading screen for moving into or out of a document
function showLoader(text, ms, rail) {
  const ld = $('#ws-loading');
  clearTimeout(showLoader.timer);
  $('#ws-loading-text').textContent = text;
  ld.classList.toggle('rail', !!rail);
  ld.hidden = false;
  showLoader.timer = setTimeout(() => { ld.hidden = true; }, ms);
}
function showDocs(view) {
  if (document.body.classList.contains('mode-ws')) showLoader('Loading documents...', 225 + Math.random() * 125, false);
  docsView = view;
  document.body.className = 'mode-docs';
  running = false;
  $('#topbar').innerHTML = topDocs();
  $('#nav').innerHTML = navHtml(view);
  const main = $('#docs-main');
  if (view === 'about') { main.innerHTML = `<div class="page-wrap">${aboutPage()}</div>`; document.title = 'About · Anson Ng'; }
  else if (view === 'personal') { main.innerHTML = `<div class="page-wrap">${personalPage()}</div>`; document.title = 'Personal · Anson Ng'; mountGeoMap(); mountGeoHist(); }
  else if (view === 'resume') {
    document.title = 'Resume · Anson Ng';
    main.innerHTML = `<h1 class="dm-title">${navIcon('resume')}Resume</h1>
      <div class="btns" style="margin:0 12px 14px"><a class="btn primary" href="${L.resume}" download="Anson_Ng_Resume.pdf">${ic('dl')}Download PDF</a><a class="btn" href="${L.resume}" target="_blank" rel="noopener">${ic('ext')}Open in new tab</a>${L.email ? `<a class="btn" href="mailto:${L.email}">${ic('mail')}Email me</a>` : ''}</div>
      <div class="resume-pages" id="resume-slot"><p class="empty">Loading resume…</p></div>`;
    renderResume($('#resume-slot'));
  } else { main.innerHTML = listHtml(view); document.title = 'Anson Ng'; }
  main.scrollTop = 0;
  if (query) { const q = $('#q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
}
// Draw the resume PDF as page images with pdf.js (consistent on desktop and phones)
async function renderResume(slot) {
  try {
    const pdfjs = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs';
    const doc = await pdfjs.getDocument(L.resume).promise;
    slot.innerHTML = '';
    const width = Math.min(slot.clientWidth || 820, 900), ratio = Math.min(devicePixelRatio || 1, 2);
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const vp = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width * ratio });
      const cv = document.createElement('canvas');
      cv.width = vp.width; cv.height = vp.height; cv.className = 'resume-page';
      cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', `Resume page ${i}`);
      slot.append(cv);
      await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
    }
  } catch {
    slot.innerHTML = `<p class="empty">The resume couldn't be shown here. <a href="${L.resume}" download>Download the PDF</a> instead.</p>`;
  }
}
function refreshRows() {
  const tb = $('#doc-rows'); if (!tb) return showDocs(docsView);
  const list = filtered(docsView);
  tb.innerHTML = rowsHtml(list);
  const c = document.querySelector('.result-count'); if (c) c.textContent = `${list.length} of ${P.length} documents`;
}

/* ---------------- Document workspace ---------------- */
function showDoc(slug, el) {
  const p = P.find(x => x.slug === slug);
  if (!p || p.wip) return showDocs('projects');
  // brief "Loading workspace..." screen when entering a document (not when switching its tabs); shorter on re-open
  const entering = !(document.body.className === 'mode-ws' && showDoc.cur === slug);
  document.body.className = 'mode-ws';
  showDoc.cur = slug;
  if (entering) {
    showDoc.seen ??= new Set();
    showLoader('Loading workspace...', showDoc.seen.has(slug) ? 225 : 475 + Math.random() * 175, true);
    showDoc.seen.add(slug);
  }
  TABS = docTabs(p);
  const t = TABS.find(x => x.id.endsWith('/' + el)) || TABS[0];
  $('#topbar').innerHTML = topWS(p);
  cur = null;
  renderTabs();
  try { localStorage.setItem('recent', JSON.stringify([slug, ...recent().filter(s => s !== slug)].slice(0, 6))); } catch {}
  open(t);
}

/* ---------------- Routing ---------------- */
function route() {
  let h = decodeURIComponent(location.hash.slice(1));
  // old links: #frc, #furnace … and #frc-sketch
  if (P.some(p => p.slug === h)) return location.replace('#doc/' + h);
  if (h.endsWith('-sketch') && P.some(p => p.slug === h.slice(0, -7))) return location.replace(`#doc/${h.slice(0, -7)}/sketch`);
  if (h.startsWith('doc/')) { const [, slug, el] = h.split('/'); return showDoc(slug, el); }
  showDocs(['about', 'personal', 'resume', 'recent'].includes(h) || h.startsWith('team/') || h.startsWith('label/') ? h : 'projects');
}

/* ---------------- Toolbar ---------------- */
function toolbar(t) {
  const btn = (attrs, k, title, label = '') => `<button type="button" class="tool" ${attrs} title="${title}">${ic(k)}${label ? `<span class="tool-label">${label}</span>` : ''}</button>`;
  const menuBtn = (menu, k, title) => `<span class="rel"><button type="button" class="tool" data-menu="${menu}" title="${title}">${ic(k)}<svg class="caret" viewBox="0 0 10 10">${I.caret}</svg></button></span>`;
  const search = `<div class="toolsearch rel"><input id="toolsearch" type="search" placeholder="Search tools..." aria-label="Search tools" autocomplete="off"><kbd>alt/⌥ c</kbd></div>`;
  const sep = '<span class="tool-sep"></span>';
  let tools = '', view = '';
  if (t.kind === 'part' || t.kind === 'assembly') {
    // view toggles float over the top-left of the 3D view, where they're easy to find
    const m = modelCache[t.p.slug];
    view = t.p.sectionOnly || t.p.noSection ? '' : btn(`data-act="section" aria-pressed="${!!m?.section}"`, 'section', 'Section view', 'Section');
    if (t.p.focus) view += btn(`data-act="focus" aria-pressed="${!!m?.focus}"`, 'search', `Zoom in on the ${t.p.focus.label.toLowerCase()} (locks zoom; rotate around it)`, t.p.focus.label);
    if (t.p.versions) view += '<span class="vt-sep"></span>' + t.p.versions.map((v, i) => `<button type="button" class="tool vt-cfg" data-asm-ver="${i}" aria-pressed="${t.p.verIdx === i}" title="${esc(v.title || v.label)}"><span class="tool-label">${esc(v.label)}</span></button>`).join('');
    if (t.p.thermal) view += btn(`data-act="thermal" aria-pressed="${!!m?.thermal}"`, 'thermal', 'Temperature (ANSYS steady state)', 'Temperature');
    if (t.p.fea) {
      view = FEA_FIELDS.filter(([k]) => !m?.fea || feaHas(m, k)).map(([k, l, i]) => btn(`data-fea="${k}" aria-pressed="${m?.feaField === k}"`, i, `${l} (ANSYS static structural)`, l)).join('')
        + (m?.feaField === 'deformation' ? `<label class="vt-scale" title="Deformation scale (1× is true scale)">Scale <input type="range" min="1" max="100" step="1" value="${m.feaScale}" data-fea-scale aria-label="Deformation scale"><output class="fea-scale-out">${m.feaScale}×</output></label>` : '')
        + '<span class="vt-sep"></span>'
        + (t.p.feaConfigs || []).map((c, i) => `<button type="button" class="tool vt-cfg" data-fea-cfg="${i}" aria-pressed="${(m?.feaCfg ?? 0) === i}" title="${esc(c)} beam"><span class="tool-label">${esc(c)}</span></button>`).join('');
    }
  }
  const vt = $('#view-toggles');
  if (vt) { vt.innerHTML = view; vt.hidden = !view; }
  $('#ws').classList.toggle('no-toolbar', !tools);           // nothing left up top: give the row back to the model
  return `${tools}<span class="tb-grow"></span>`;
}
// Commands offered by "Search tools…"
function commands(t) {
  const c = [];
  if (t.kind === 'part' || t.kind === 'assembly') {
    c.push(['Zoom to fit', 'fit', () => frame(null)]);
    ['iso', 'front', 'top', 'right', 'back', 'left', 'bottom'].forEach(v => c.push([`View: ${v[0].toUpperCase() + v.slice(1)}`, 'iso', () => frame(v)]));
    if (!t.p.sectionOnly && !t.p.noSection) c.push(['Section view', 'section', toggleSection]);
    if (t.p.focus) c.push([`Zoom in on the ${t.p.focus.label.toLowerCase()}`, 'search', toggleFocus]);
    [['edges', 'Shaded with edges'], ['shaded', 'Shaded'], ['wire', 'Wireframe']].forEach(([k, l]) => c.push([`Display: ${l}`, k, () => { display = k; applyDisplay(); $('#toolbar').innerHTML = toolbar(cur); }]));
  }
  if (t.kind === 'assembly') {
    const m = modelCache[t.p.slug];
    c.push(['Show all instances', 'isolate', () => { isolate('all'); markInstance('all'); }]);
    (m?.meta || []).forEach((x, i) => c.push([`Isolate: ${x.name}`, 'asm', () => { isolate(i); markInstance(i); }]));
    c.push(['Bill of materials', 'bom', () => setRight('bom')]);
  }
  if (t.p?.sections) t.p.sections.forEach(([h], i) => c.push([`Notes: ${txt(h)}`, 'notes', () => { setRight('notes'); jumpSec(i); }]));
  TABS.forEach(x => c.push([`Open tab: ${x.label}`, x.icon, () => { location.hash = x.id; }]));
  c.push(['All documents', 'folder', () => { location.hash = ''; }], ['Resume', 'pdf', () => { location.hash = 'resume'; }]);
  return c;
}
function showToolResults(q) {
  const host = $('#toolsearch')?.parentElement; if (!host) return;
  host.querySelector('.menu')?.remove();
  const list = commands(cur).filter(([l]) => l.toLowerCase().includes(q.toLowerCase())).slice(0, 10);
  toolResults = list;
  host.insertAdjacentHTML('beforeend', `<div class="menu tools-menu">${list.length ? list.map(([l, k], i) =>
    `<button type="button" data-cmd="${i}" class="${i === 0 ? 'on' : ''}">${ic(k)}${esc(l)}</button>`).join('') : '<button type="button" disabled>No matching tools</button>'}</div>`);
}
let toolResults = [];

const MENUS = {
  docmenu: () => {
    // previous / next project in the documents-list order, wrapping around
    const open = P.filter(x => !x.wip || x.slug === cur?.p?.slug);     // skip work-in-progress projects
    const i = open.findIndex(x => x.slug === cur?.p?.slug), n = open.length;
    const prev = open[(i - 1 + n) % n], next = open[(i + 1) % n];
    return `<button type="button" data-go="projects">${ic('home')}<span>Back to home</span></button>
    <button type="button" data-doc-link="${prev.slug}">${ic('prev')}<span>Previous project<small>${esc(prev.doc)}</small></span></button>
    <button type="button" data-doc-link="${next.slug}">${ic('next')}<span>Next project<small>${esc(next.doc)}</small></span></button>`;
  },
  help: () => `<button type="button" disabled>Drag to orbit · scroll to zoom · right-drag to pan</button>
    <button type="button" disabled>F zooms to fit · Alt+C searches tools</button>
    <button type="button" data-go="about">${ic('page')}About this site</button>`,
  type: () => Object.entries(TYPE_LABEL).map(([k, l]) => `<button type="button" data-type="${k}" class="${typeFilter === k ? 'on' : ''}">${k === 'all' ? 'All categories' : l}</button>`).join(''),
  contact: () => `${L.email ? `<button type="button" data-href="mailto:${L.email}">${ic('mail')}<span>Email<small>${esc(L.email)}</small></span></button>
    <button type="button" data-copy-text="${esc(L.email)}">${ic('link')}<span>Copy email address</span></button><hr>` : ''}
    <button type="button" data-href="${L.linkedin}" data-new>${ic('li')}<span>Message on LinkedIn</span></button>
    <button type="button" data-href="${L.resume}" data-download>${ic('dl')}<span>Download resume (PDF)</span></button>
    <button type="button" data-href="${L.github}" data-new>${ic('gh')}<span>GitHub</span></button>
    <hr><button type="button" data-copy>${ic('link')}<span>Copy link to this page</span></button>`,
  views: () => [['iso', 'Isometric', 'iso'], ['front', 'Front', 'front'], ['back', 'Back', 'back'], ['top', 'Top', 'top'], ['bottom', 'Bottom', 'bottom'], ['left', 'Left', 'left'], ['right', 'Right', 'right']]
    .map(([k, l]) => `<button type="button" data-view="${k}">${l}</button>`).join(''),
  display: () => [['edges', 'Shaded with edges'], ['shaded', 'Shaded'], ['wire', 'Wireframe']]
    .map(([k, l]) => `<button type="button" data-display="${k}" class="${display === k ? 'on' : ''}">${ic(k)}${l}</button>`).join(''),
};

/* ---------------- Pages: Overview + Personal ---------------- */
const kindLabel = p => p.labels.join(' · ');   // category: Mechanical / Materials / Software
function aboutPage() {
  const a = C.about;
  return `<div class="doc">
    <section class="hero">
      <img src="images/headshot.jpg" alt="${esc(a.name)}">
      <div>
        <h1>${esc(a.name)}</h1>
        <p class="sub">${esc(a.title)}</p>
        <p>${a.bio}</p>
        <div class="btns">
          <a class="btn primary" href="#resume">${ic('pdf')}Resume</a>
          <a class="btn" href="${L.linkedin}" target="_blank" rel="noopener">${ic('li')}LinkedIn</a>
          <a class="btn" href="${L.github}" target="_blank" rel="noopener">${ic('gh')}GitHub</a>
          ${L.email ? `<a class="btn" href="mailto:${L.email}">${ic('mail')}Email</a>` : ''}
        </div>
      </div>
    </section>
    <div class="sec-title"><h2>Projects</h2></div>
    <div class="cards">${P.map(p => `
      <a class="card" href="#${p.slug}">
        <div class="thumb"><img src="${p.thumb || `images/${p.slug}/cover.jpg`}" alt="" onerror="this.remove()">${ic(kindIcon(p))}</div>
        <div class="card-body">
          <div class="card-kind">${labelIcons(p)}${kindLabel(p)} · ${p.year}</div>
          <h3>${p.title}</h3>
          <p>${esc(p.summary)}</p>
        </div>
      </a>`).join('')}
    </div>

  </div>`;
}
function personalPage() {
  const x = C.personal;
  return `<div class="doc">
    ${roboticsSection(x.robotics)}
    ${geotasticSection(x.geoguessr)}
    <div class="sec-title"><h2>Miscellaneous</h2></div>
    <table class="table">${x.likes.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}</table>
  </div>`;
}

/* ---------------- Geotastic snapshot (Personal page) ---------------- */
// Data: geotastic.js (a one-time export, not live). The map library loads only when this page opens.
const GEO = window.GEOTASTIC;
const fmtInt = n => Math.round(n).toLocaleString('en-US');
function geoHistogram(g) {
  const W = 640, H = 230, m = { l: 40, r: 12, t: 14, b: 34 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b, n = g.histogram.length, maxScore = n * g.bucketSize;
  const top = Math.max(...g.histogram);
  const step = top > 60 ? 25 : top > 30 ? 10 : 5, yMax = Math.ceil(top / step) * step;
  const x = v => m.l + (v / maxScore) * iw, y = v => m.t + ih - (v / yMax) * ih, bw = iw / n;
  let out = '';
  for (let v = 0; v <= yMax; v += step)
    out += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"/><text class="ylab" x="${m.l - 6}" y="${y(v) + 4}">${v}</text>`;
  g.histogram.forEach((c, i) => {
    const lo = i * g.bucketSize, hi = i === n - 1 ? maxScore : lo + g.bucketSize - 1;
    out += `<rect class="bar" data-i="${i}" x="${x(lo) + 1}" y="${y(c)}" width="${bw - 2}" height="${Math.max(0, y(0) - y(c))}" rx="1.5"/>`;
  });
  const ax = x(g.averageScore);
  out += `<line class="avg" x1="${ax}" x2="${ax}" y1="${m.t}" y2="${y(0)}"/><text class="avg-lab" x="${ax - 5}" y="${m.t + 10}">avg ${fmtInt(g.averageScore)}</text>`;
  g.histogram.forEach((c, i) => {   // drawn last so they sit on top of the average line
    const lo = i * g.bucketSize, hi = i === n - 1 ? maxScore : lo + g.bucketSize - 1;
    out += `<rect class="hit" data-i="${i}" data-tip="<b>${c}</b> guess${c === 1 ? '' : 'es'} scored ${fmtInt(lo)}–${fmtInt(hi)}" x="${x(lo)}" y="${m.t}" width="${bw}" height="${ih}"/>`;
  });
  for (let v = 0; v <= maxScore; v += 1000)
    out += `<text class="xlab" x="${x(v)}" y="${H - m.b + 16}">${v ? v / 1000 + 'k' : '0'}</text>`;
  out += `<line class="axis" x1="${m.l}" x2="${W - m.r}" y1="${y(0)}" y2="${y(0)}"/><text class="xtitle" x="${m.l + iw / 2}" y="${H - 2}">Points per guess (max 6,000)</text>`;
  return `<svg class="geo-hist" viewBox="0 0 ${W} ${H}" role="img" aria-label="Histogram of points per guess, ${g.guesses} guesses, average ${fmtInt(g.averageScore)}">${out}</svg>`;
}
function geotasticSection(t = {}) {
  const g = GEO;
  if (!g) return '';
  const tile = (v, l) => `<div class="geo-tile"><b>${v}</b><span>${l}</span></div>`;
  return `<div class="sec-title"><h2>Geoguessr</h2><span>${esc(t.snapshot || '')}</span></div>
    <section class="geo">
      <div class="geo-text">${t.intro || ''}</div>
      <div class="geo-tiles">${tile(fmtInt(g.games), 'ranked games')}${tile(fmtInt(g.guesses), 'guesses')}${tile(fmtInt(g.averageScore), 'average points')}${tile(Math.round(g.winRate * 100) + '%', 'win rate')}</div>
      <figure class="geo-fig">
        <figcaption>Where I guessed <span class="hint-mouse">Click, then scroll to zoom, drag to pan</span><span class="hint-touch">Pinch with two fingers to zoom and pan</span></figcaption>
        <div class="geo-map" id="geo-map"><p class="empty">Loading map…</p></div>
      </figure>
      <div class="geo-text">${t.afterMap || ''}</div>
      <figure class="geo-fig">
        <figcaption>Points per guess <span>Hover a bar for the count</span></figcaption>
        <div class="geo-hist-wrap">${geoHistogram(g)}<div class="geo-tip" role="status" hidden></div></div>
      </figure>
      <div class="geo-text">${t.afterHist || ''}</div>
    </section>`;
}
function roboticsSection(r) {
  if (!r) return '';
  return `<div class="sec-title"><h2>Robotics</h2></div>
    <section class="geo">
      <div class="geo-text">${r.body || ''}</div>
      <div class="frc-gallery">${(r.photos || []).map(([src, cap]) =>
        `<figure><a href="${esc(src)}"><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy"></a><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>
      <div class="geo-text">${r.outro || ''}</div>
    </section>`;
}
// Chart tooltip: our own, so it shows instantly and works on touch (the SVG <title> tooltip was unreliable)
function mountGeoHist() {
  const wrap = document.querySelector('.geo-hist-wrap');
  if (!wrap) return;
  const tip = wrap.querySelector('.geo-tip');
  const show = e => {
    const hit = e.target.closest?.('.hit');
    wrap.querySelectorAll('.bar.on').forEach(b => b.classList.remove('on'));
    if (!hit) { tip.hidden = true; return; }
    const bar = wrap.querySelector(`.bar[data-i="${hit.dataset.i}"]`);
    bar?.classList.add('on');
    tip.innerHTML = hit.dataset.tip;
    tip.hidden = false;
    const wr = wrap.getBoundingClientRect(), br = (bar || hit).getBoundingClientRect();
    const z = wr.width / wrap.offsetWidth || 1;   // screen px per CSS px (the home page is zoomed on desktop)
    const x = Math.min(Math.max((br.left + br.width / 2 - wr.left) / z, tip.offsetWidth / 2), wrap.offsetWidth - tip.offsetWidth / 2);
    tip.style.left = x + 'px';
    tip.style.top = Math.max((br.top - wr.top) / z, tip.offsetHeight + 6) + 'px';   // just above the bar
  };
  wrap.addEventListener('pointermove', show);
  wrap.addEventListener('pointerdown', show);
  wrap.addEventListener('pointerleave', () => { tip.hidden = true; wrap.querySelectorAll('.bar.on').forEach(b => b.classList.remove('on')); });
}
let leafletReady = null, geoMap = null;
function loadScript(src, attrs = {}) {
  return new Promise((res, rej) => {
    const s = Object.assign(document.createElement('script'), { src, onload: res, onerror: rej });
    for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
    document.head.appendChild(s);
  });
}
function loadLeaflet() {
  if (leafletReady) return leafletReady;
  const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css' });
  css.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='; css.crossOrigin = '';
  document.head.appendChild(css);
  leafletReady = loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', { integrity: 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=', crossorigin: '' })
    .then(() => loadScript('vendor/leaflet-heat.js'))
    .catch(e => { leafletReady = null; throw e; });
  return leafletReady;
}
async function mountGeoMap() {
  const el = document.getElementById('geo-map');
  if (!el || !GEO) return;
  try { await loadLeaflet(); } catch { el.innerHTML = '<p class="empty">The map could not load.</p>'; return; }
  if (!el.isConnected) return;   // left the page while loading
  el.innerHTML = '';
  geoMap?.remove();   // the previous visit's map, now off the page
  // trackResize off: Leaflet's own window-resize handler kept redrawing (and erroring) after the page was left
  const touch = matchMedia('(pointer: coarse)').matches;   // phones: one finger scrolls the page, two fingers move the map
  const map = geoMap = window.L.map(el, { scrollWheelZoom: false, dragging: !touch, worldCopyJump: true, minZoom: 1, maxZoom: 12, zoomSnap: 0.5, trackResize: false });
  new ResizeObserver(() => { if (el.isConnected && el.clientWidth) map.invalidateSize(); }).observe(el);
  window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, className: 'geo-tiles-muted',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  map.fitBounds([[-48, -125], [68, 155]]);
  window.L.heatLayer(GEO.points, { radius: 11, blur: 13, minOpacity: 0.3, maxZoom: 4 }).addTo(map);
  // Don't hijack page scrolling: wheel-zoom turns on once the map is clicked, and off when the mouse leaves.
  map.on('click focus', () => map.scrollWheelZoom.enable());
  el.addEventListener('mouseleave', () => map.scrollWheelZoom.disable());
}

/* ---------------- Left panels ---------------- */
function tabManagerPanel() {
  const row = t => `<li><button type="button" class="fi" style="--lvl:1" data-tab="${t.id}">${ic(t.icon, 'ic-' + t.icon)}<span class="lbl">${esc(t.label)}</span></button></li>`;
  return `<div class="panel-head">Tabs <span class="count">${TABS.length}</span></div>
    <div class="panel-scroll"><ul class="flist">
      <li aria-expanded="true"><button type="button" class="fi" data-toggle>${'<span class="tw">▼</span>'}${ic('folder', 'ic-page')}<span class="lbl">Projects</span></button>
        <ul>${TABS.filter(t => t.p).map(row).join('')}</ul></li>
      <li aria-expanded="true"><button type="button" class="fi" data-toggle><span class="tw">▼</span>${ic('folder', 'ic-page')}<span class="lbl">Pages</span></button>
        <ul>${TABS.filter(t => !t.p).map(row).join('')}</ul></li>
    </ul></div>
    <div class="left-foot">Drag in a 3D tab to orbit, scroll to zoom, right-drag to pan.</div>`;
}
function personalPanel() {
  const log = C.personal.log || [];
  return `<div class="panel-head">Versions <span class="count">${log.length}</span></div>
    <div class="panel-scroll"><ul class="flist">${log.map(v =>
      `<li><button type="button" class="fi" data-ver="${esc(v.v)}">${ic('ver', 'ic-ver')}<span class="lbl">${esc(v.title)}</span><span class="meta">${esc(v.v)}</span></button></li>`).join('')}
    </ul></div>`;
}
const FILTER_ROW = () => `<div class="filter-row"><span class="ic-wrap">${ic('filter')}</span><input class="ffilter" type="search" placeholder="Filter by name" aria-label="Filter by name"><button type="button" class="tool" data-act="collapse-all" title="Collapse all">${ic('list')}</button></div>`;
// A list row (div acting as a button) with an eye on the right that hides / shows that part
const ROW = (attrs, icon, label, extra = '', eye = null, lvl = 0, pre = '') =>
  `<div class="fi has-eye" role="button" tabindex="0" ${attrs}${lvl ? ` style="--lvl:${lvl}"` : ''}>${pre}${icon}<span class="lbl">${label}</span>${extra}` +
  (eye !== null ? `<span class="eye" role="button" tabindex="0" data-eye="${esc(eye)}" title="Hide" aria-label="Hide">${ic('eye')}</span>` : '') + '</div>';
const VIS_ROW = what => `<li><div class="fi vis-row"><button type="button" data-vis="show">${ic('eye')}Show all ${what}</button><button type="button" data-vis="hide">${ic('eyeoff')}Hide all ${what}</button></div></li>`;
function featurePanel(p, meta) {
  const feats = p.sections.map(([h], i) => {
    const [k, name] = FEATURE_TYPES[i % FEATURE_TYPES.length];
    return `<li><button type="button" class="fi" data-sec="${i}">${ic(k, 'ic-' + (k === 'sketch' ? 'sketch' : 'feat'))}<span class="lbl">${txt(h)}</span><span class="meta">${name} ${Math.floor(i / FEATURE_TYPES.length) + 1}</span></button></li>`;
  }).join('');
  return `${FILTER_ROW()}<div class="panel-head">Features (${p.sections.length})</div>
    <div class="panel-scroll"><ul class="flist">
      <li aria-expanded="false"><button type="button" class="fi" data-toggle aria-expanded="false"><span class="tw">▶</span>${ic('folder', 'ic-plane')}<span class="lbl">Default geometry</span></button>
        <ul>
          <li><button type="button" class="fi" style="--lvl:1" data-view="iso">${ic('origin', 'ic-origin')}<span class="lbl">Origin</span></button></li>
          <li><button type="button" class="fi" style="--lvl:1" data-view="top">${ic('plane', 'ic-plane')}<span class="lbl">Top</span></button></li>
          <li><button type="button" class="fi" style="--lvl:1" data-view="front">${ic('plane', 'ic-plane')}<span class="lbl">Front</span></button></li>
          <li><button type="button" class="fi" style="--lvl:1" data-view="right">${ic('plane', 'ic-plane')}<span class="lbl">Right</span></button></li>
        </ul></li>
      ${feats}
    </ul>
    <div class="rollback" title="Rollback bar"></div>
    <div class="group-head">Parts <span class="count">(${meta ? meta.length : 1})</span></div>
    <ul class="flist">${VIS_ROW('parts')}${meta
      ? meta.map((x, i) => `<li>${ROW(`data-inst="${i}"`, ic('part', 'ic-part'), esc(x.name), '', `${i}`)}</li>`).join('')
      : `<li>${ROW('data-act="fit"', ic('part', 'ic-part'), txt(p.title), '', 'root')}</li>`}</ul>
    </div>
    <div class="left-foot">${esc(p.role)} · ${esc(p.when)}</div>`;
}
function instancePanel(p, inst) {
  const total = inst ? inst.reduce((n, x) => n + x.parts.reduce((a, b) => a + b[1], 0), 0) : '…';
  const rows = inst ? inst.map((x, i) => (x.parts.length === 1 && x.parts[0][0] === x.name) ? `
    <li>${ROW(`data-inst="${i}"`, ic('part', 'ic-part'), esc(x.name), x.parts[0][1] > 1 ? `<span class="meta">×${x.parts[0][1]}</span>` : '', `${i}`)}</li>` : `
    <li aria-expanded="false">
      ${ROW(`data-inst="${i}" aria-expanded="false"`, ic('asm', 'ic-asm'), esc(x.name), `<span class="badge-link" title="Linked subassembly">${ic('linked')}</span><span class="meta">${x.parts.reduce((a, b) => a + b[1], 0)}</span>`, `${i}`, 0, '<span class="tw" data-expand>▶</span>')}
      <ul>${x.parts.map(([n, k]) => `<li>${ROW(`data-inst="${i}"`, ic('part', 'ic-part'), esc(n), `<span class="meta">×${k}</span>`, `${i}|${n}`, 1)}</li>`).join('')}</ul>
    </li>`).join('') : '<li class="fi dim">Loading instances…</li>';
  return `${FILTER_ROW()}
    ${sketchFeatures(p)}
    <div class="panel-head">Instances (${total})</div>
    <div class="panel-scroll">
      <ul class="flist">
        ${inst ? VIS_ROW('') : ''}
        <li><button type="button" class="fi" data-inst="all">${ic('asm', 'ic-asm')}<span class="lbl">Master Assembly</span></button></li>
        <li><button type="button" class="fi" style="--lvl:1" data-view="iso"><span class="origin-dot"></span><span class="lbl">Origin</span></button></li>
        ${rows}
      </ul>
      ${importedFiles()}
    </div>`;
}
// master sketches, listed as features above the instances; the eye shows / hides each one, the row looks at it square-on
function sketchFeatures(p) {
  if (!p.sketches?.length) return '';
  return `<div class="panel-head">Features (${p.sketches.length})</div>
    <ul class="flist feat-list">${p.sketches.map((s, i) => `<li>${ROW(`data-view="${s.plane}"`, ic('sketch', 'ic-sketch'), esc(s.name), '', 'sk:' + i)}</li>`).join('')}</ul>`;
}
// images that come with a document (Section view.png …), listed under the instances; foldered ones nest under their folder
const openFileDirs = new Set();      // imported-file folders start collapsed; remember the ones the user opens
const fileRow = x => `<li><button type="button" class="fi${x.id === cur?.id ? ' sel' : ''}" data-tab="${x.id}">${ic('img', 'ic-page')}<span class="lbl">${esc(x.label)}</span></button></li>`;
function importedFiles() {
  const files = TABS.filter(x => x.kind === 'image');
  if (!files.length) return '';
  return `<div class="panel-head files-head">Imported files (${files.length})</div>
      <ul class="flist">${files.filter(x => !x.folder).map(fileRow).join('')}${[...new Set(files.map(x => x.folder).filter(Boolean))].map(d =>
        `<li aria-expanded="${openFileDirs.has(cur?.p?.slug + '/' + d)}" data-file-dir="${esc(cur?.p?.slug + '/' + d)}"><button type="button" class="fi" data-toggle><span class="tw">▶</span>${ic('folder', 'ic-page')}<span class="lbl">${esc(d)}</span></button><ul>${files.filter(x => x.folder === d).map(fileRow).join('')}</ul></li>`).join('')}</ul>`;
}

/* ---------------- Application tab (software projects) ---------------- */
const STEP_ART = [
  // 1 pick landmarks: photo with points ↔ map pins
  '<rect x="4" y="10" width="40" height="30" rx="2"/><path d="m8 34 10-12 8 8 6-6 8 10"/><circle cx="18" cy="20" r="2.2" class="hot"/><circle cx="33" cy="17" r="2.2" class="hot"/><path d="M50 25h12" stroke-dasharray="3 3"/><path d="M76 12a7 7 0 0 1 7 7c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 7-7Z"/><circle cx="76" cy="19" r="2.2" class="hot"/>',
  // 2 solve pose: camera with rays to points
  '<rect x="6" y="18" width="16" height="12" rx="2"/><path d="M22 21l6-3v12l-6-3"/><path d="M28 24 80 10M28 24l52 6M28 24l44 16" stroke-dasharray="3 3"/><circle cx="80" cy="10" r="2.4" class="hot"/><circle cx="80" cy="30" r="2.4" class="hot"/><circle cx="72" cy="40" r="2.4" class="hot"/>',
  // 3 heatmap grid
  '<g stroke="none"><rect x="10" y="6" width="68" height="38" rx="2" fill="url(#hm)"/></g><path d="M10 18h68M10 31h68M27 6v38M44 6v38M61 6v38" stroke-opacity=".35"/><circle cx="50" cy="22" r="3" class="hot"/>',
  // 4 best-fit line through low-error region
  '<ellipse cx="46" cy="25" rx="30" ry="9" transform="rotate(-18 46 25)" stroke-dasharray="3 3"/><path d="M10 39 82 11" class="hot-line"/><circle cx="30" cy="31" r="1.8"/><circle cx="44" cy="26" r="1.8"/><circle cx="58" cy="20" r="1.8"/><circle cx="66" cy="18" r="1.8"/>',
  // 5 export to globe
  '<circle cx="46" cy="25" r="18"/><path d="M28 25h36M46 7c-8 10-8 26 0 36M46 7c8 10 8 26 0 36"/><path d="M46 12a6 6 0 0 1 6 6c0 4-6 10-6 10s-6-6-6-10a6 6 0 0 1 6-6Z" class="pin"/>',
];
// engine dynamometer: absorber, encoder, load cell, pressure transducer, power curve
const DYNO_ART = [
  // engine -> chain -> hydraulic pump, valve
  '<rect x="4" y="14" width="24" height="22" rx="3"/><circle cx="16" cy="25" r="5"/><path d="M33 19h17M33 31h17" stroke-dasharray="2.5 2.5"/><circle cx="33" cy="25" r="6"/><circle cx="52" cy="25" r="6"/><rect x="60" y="15" width="16" height="20" rx="2"/><path d="M76 25h10M84 19v12" /><path d="M81 22l6 6M87 22l-6 6" class="hot-line"/>',
  // encoder disc with slots -> square pulses
  '<circle cx="22" cy="25" r="16"/><circle cx="22" cy="25" r="3"/><path d="M22 10v4M22 36v4M7 25h4M33 25h4M11.4 14.4l2.8 2.8M29.8 32.8l2.8 2.8M11.4 35.6l2.8-2.8M29.8 17.2l2.8-2.8"/><path d="M44 33h6v-14h6v14h6v-14h6v14h6v-14h6v14h4" class="hot-line"/>',
  // load cell beam with strain gauge, force arrow, ADC chip
  '<path d="M6 34h10V22h44v12" /><rect x="16" y="22" width="44" height="10" rx="1"/><rect x="31" y="24.5" width="14" height="5" class="hot"/><path d="M52 4v13M48 13l4 5 4-5"/><rect x="70" y="18" width="16" height="16" rx="1.5"/><path d="M73 18v-3M78 18v-3M83 18v-3M73 34v3M78 34v3M83 34v3M45 27h25" stroke-dasharray="2 2"/>',
  // pressure gauge
  '<circle cx="46" cy="25" r="18"/><path d="M33 34a16 16 0 0 1 26 0" stroke-dasharray="1.5 3"/><path d="M46 25 57 15" class="hot-line"/><circle cx="46" cy="25" r="2.4" class="hot"/><path d="M40 43h12v4H40z"/>',
  // torque and power curves with a peak
  '<path d="M8 6v38h80"/><path d="M10 34C26 14 44 10 58 14s20 10 28 16" stroke-dasharray="3 2.5"/><path d="M10 40C30 30 44 14 56 12s22 6 30 14" class="hot-line"/><circle cx="56" cy="12" r="2.6" class="hot"/>',
];
const STEP_ARTS = { dyno: DYNO_ART };
function appPanel(p) {
  const a = p.app;
  return `<div class="panel-head">${esc(a.panel || 'Pipeline')} <span class="count">(${a.steps.length})</span></div>
    <div class="panel-scroll">
      <ul class="flist">
        ${a.steps.map(([h], i) => `<li><button type="button" class="fi" data-step="${i}">${ic(FEATURE_TYPES[i % FEATURE_TYPES.length][0], 'ic-feat')}<span class="lbl">${esc(h)}</span><span class="meta">Step ${i + 1}</span></button></li>`).join('')}
      </ul>
    </div>`;
}
function appPage(p) {
  const a = p.app, art = STEP_ARTS[p.slug] || STEP_ART;
  const head = a.repo ? `
      <div class="app-ic">${ic('app')}</div>
      <div class="app-title">
        <span class="app-repo"><a href="https://github.com/${a.repo}" target="_blank" rel="noopener">${esc(a.repo.split('/')[0])} / <b>${esc(a.repo.split('/')[1])}</b></a></span>
        <span class="app-meta" id="repo-meta"><span>${ic('nb')}Jupyter Notebook</span><span>MIT license</span></span>
      </div>
      <div class="btns" style="margin:0">
        <a class="btn primary" href="${a.colab}" target="_blank" rel="noopener">${ic('play')}Open in Colab</a>
        <a class="btn" href="https://github.com/${a.repo}" target="_blank" rel="noopener">${ic('gh')}GitHub</a>
      </div>` : `
      <div class="app-ic">${ic('asm')}</div>
      <div class="app-title">
        <span class="app-repo">${esc(a.org)} / <b>${esc(p.title)}</b></span>
        <span class="app-meta">${(a.meta || []).map(m => `<span>${esc(m)}</span>`).join('')}</span>
      </div>
      ${p.model ? `<div class="btns" style="margin:0"><button type="button" class="btn primary" data-tab="doc/${p.slug}/asm">${ic('asm')}Open 3D assembly</button></div>` : ''}`;
  return `<div class="doc app">
    <header class="app-head">${head}
    </header>
    <p class="app-lede">${p.lede}</p>
    ${a.contrib ? `<div class="app-contrib"><h3>My part</h3><ul>${a.contrib.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
    ${a.demo ? `<figure class="demo"><video controls playsinline preload="none" poster="${a.demo.poster}"><source src="${a.demo.video}" type="video/mp4"></video><figcaption>${esc(a.demo.caption)}</figcaption></figure>` : ''}

    <div class="sec-title"><h2>${esc(a.stepsTitle || 'How it works')}</h2><span>${a.steps.length} steps</span></div>
    <svg width="0" height="0" style="position:absolute"><defs><linearGradient id="hm" x1="0" x2="1"><stop offset="0" stop-color="#3c8fe0"/><stop offset=".45" stop-color="#f5c43a"/><stop offset=".6" stop-color="#e0402f"/><stop offset=".75" stop-color="#f5c43a"/><stop offset="1" stop-color="#3c8fe0"/></linearGradient></defs></svg>
    <ol class="pipeline">${a.steps.map(([h, b, shots, code], i) => `
      <li id="step-${i}">
        <svg class="step-art" viewBox="0 0 92 50">${art[i] || ''}</svg>
        <div><span class="step-n">Step ${i + 1}</span><h3>${esc(h)}</h3><p>${b}</p></div>
        ${shots ? `<div class="step-shots">${shots.map(([src, cap, wide, alt]) => `<figure${wide ? ' class="wide"' : ''}><a href="${src}" title="View larger"><img src="${src}" alt="${esc(alt || cap)}" loading="lazy"></a>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`).join('')}</div>` : ''}
        ${code ? `<details class="step-code"><summary>${ic('nb')}<span>${esc(code[0])}</span></summary><pre><code>${esc(code[1])}</code></pre></details>` : ''}
      </li>`).join('')}
    </ol>
  </div>`;
}
// Live repo stats from the GitHub API (falls back silently)
let repoStats = null;
function loadRepoStats(p) {
  const show = () => {
    const m = $('#repo-meta');
    if (!m || !repoStats) return;
    m.innerHTML = `<span>${ic('star')}${repoStats.stargazers_count} stars</span><span>${ic('nb')}${esc(repoStats.language || 'Jupyter Notebook')}</span><span>${esc(repoStats.license?.spdx_id || 'MIT')} license</span><span>Updated ${new Date(repoStats.pushed_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>`;
  };
  if (!p.app.repo) return;
  if (repoStats) return show();
  fetch('https://api.github.com/repos/' + p.app.repo).then(r => r.ok ? r.json() : null).then(j => { repoStats = j; show(); }).catch(() => {});
}

/* ---------------- Imported image tabs ---------------- */
const imageView = t => `<div class="imgview"><img src="${t.file.src}" alt="${esc(t.file.caption || t.label)}"></div>`;

/* ---------------- Bill of materials (assemblies) ---------------- */
function bom(p) {
  const m = modelCache[p.slug];
  if (!m?.meta) return '<p class="kicker">Loading…</p>';
  const rows = {};
  m.meta.forEach((x, i) => x.parts.forEach(([n, k]) => { (rows[n] ??= { qty: 0, subs: new Set() }).qty += k; rows[n].subs.add(x.name.replace(/ <\d+>$/, '')); }));
  const list = Object.entries(rows).sort((a, b) => b[1].qty - a[1].qty);
  return `<p class="kicker">${list.length} unique part${list.length === 1 ? '' : 's'} · ${list.reduce((a, [, r]) => a + r.qty, 0)} total</p>
    <table class="bomt"><thead><tr><th>#</th><th>Name</th><th>Qty</th></tr></thead><tbody>${list.map(([n, r], i) =>
      `<tr><td>${i + 1}</td><td>${esc(n)}<small>${esc([...r.subs].join(', '))}</small></td><td>${r.qty}</td></tr>`).join('')}</tbody></table>`;
}

/* ---------------- Notes (right panel) ---------------- */
const noteTab = {};   // selected notes tab per project
function notes(p) {
  const m = p.metrics.length ? `<div class="measures">${p.metrics.map(([v, k]) => `<div class="measure"><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('')}</div>` : '';
  const head = `${p.noCover ? "" : `<img class="cover" src="images/${p.coverSlug || p.slug}/cover.jpg" alt="" onerror="this.remove()">`}
    <h1>${p.title}</h1>
    <p class="lede">${p.lede}</p>
    <table class="props"><tr><th>Role</th><td>${p.role}</td></tr><tr><th>Date</th><td>${p.when}</td></tr><tr><th>Tools</th><td>${p.tools}</td></tr>${p.skills ? `<tr><th>Skills</th><td>${p.skills}</td></tr>` : ''}</table>
    ${m}
    ${p.overviewHtml || ''}
    ${p.overviewFig ? `<figure class="nfig"><a href="${p.overviewFig.src}"><img src="${p.overviewFig.src}" alt="${esc(p.overviewFig.caption)}" loading="lazy"></a><figcaption>${esc(p.overviewFig.caption)}</figcaption></figure>` : ''}`;
  if (p.sections?.length) {
    // sections are folder tabs down the left edge of the notes; Overview holds the header
    const key = p.coverSlug || p.slug, sel = noteTab[key] ?? -1;
    const tabs = [['Overview', -1], ...p.sections.map(([h], i) => [txt(h), i])];
    return `<div class="nfold">
      <div class="nfold-tabs" role="tablist" aria-label="Notes sections">${tabs.map(([l, i]) =>
        `<button type="button" role="tab" class="nfold-tab" data-ntab="${i}" aria-selected="${i === sel}">${esc(l)}</button>`).join('')}</div>
      <div class="nfold-page" role="tabpanel">${sel < 0 ? head : `<h2 id="sec-${sel}">${p.sections[sel][0]}</h2>${p.sections[sel][1]}`}</div>
    </div>`;
  }
  return `${head}
    ${p.sections.map(([h, b], i) => `<h2 id="sec-${i}">${h}</h2>${b}`).join('')}`;
}

/* ==================== 3D graphics ==================== */
const gfx = $('#gfx'), canvas = $('#three');
let renderer, scene, camera, controls, stage, running = false;
let display = 'edges', rightMode = 'notes';   // phones show the notes under the 3D view
const edgeMat = new THREE.LineBasicMaterial({ color: 0x15191e, transparent: true, opacity: 0.6 });
const modelCache = {};

function init3D() {
  if (renderer) return true;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch { msg('Your browser can\'t show 3D models.'); return false; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;          // for the section view
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.01, 2000);
  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.1;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9aa5b3, 1.6));
  const k = new THREE.DirectionalLight(0xffffff, 2.0); k.position.set(4, 8, 6); camera.add(k);
  const f = new THREE.DirectionalLight(0xe6eeff, 0.7); f.position.set(-6, -2, 4); camera.add(f);
  scene.add(camera);
  stage = new THREE.Group(); scene.add(stage);
  new ResizeObserver(resize).observe(gfx);
  resize();
  initCube();
  initPicking();  return true;
}
function resize() {
  if (!renderer) return;
  const w = gfx.clientWidth, h = gfx.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
function msg(html) { const m = $('#gfx-msg'); m.hidden = !html; m.innerHTML = html || ''; }

// ---- master sketch: construction geometry drawn in the 3D view, like Onshape ----
// Dash-dot pattern and vertex dots stay the same size on screen at any zoom (SK.scale = world units per pixel).
const SK = { scale: { value: 1 }, px: { value: 1 } };
const skLineMat = new THREE.ShaderMaterial({
  uniforms: { scale: SK.scale },
  vertexShader: 'attribute float lineDistance; varying float vD; void main() { vD = lineDistance; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  // 12 px dash, 3 px gap, 2 px dot, 3 px gap
  fragmentShader: 'uniform float scale; varying float vD; void main() { float d = mod(vD / scale, 20.0); if ((d > 12.0 && d < 15.0) || d > 17.0) discard; gl_FragColor = vec4(vec3(0.5), 1.0); }',
});
const skPointMat = new THREE.ShaderMaterial({
  uniforms: { px: SK.px },
  vertexShader: 'uniform float px; void main() { gl_PointSize = 3.5 * px; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'void main() { vec2 c = gl_PointCoord - 0.5; if (dot(c, c) > 0.25) discard; gl_FragColor = vec4(vec3(0.45), 1.0); }',
});
// Onshape world (X, Y, Z) is three.js (X, Z, -Y). DXF (x, y) on the Right plane is world (0, x, y) -> (0, y, -x);
// on the Top plane it is world (x, y, 0) -> (x, 0, -y). k converts DXF units (inches) to the model's metres.
const SK_PLANE = { right: (x, y, k) => [0, y * k, -x * k], top: (x, y, k) => [x * k, 0, -y * k], front: (x, y, k) => [x * k, y * k, 0] };
function sketchObject(g, plane = 'right', k = 1) {
  const map = SK_PLANE[plane];
  const s = g.segs, n = s.length / 2, pos = new Float32Array(n * 3), dist = new Float32Array(n);
  for (let i = 0, run = 0; i < s.length; i += 4) {
    const v = i / 2;
    pos.set([...map(s[i], s[i + 1], k), ...map(s[i + 2], s[i + 3], k)], v * 3);
    dist[v] = run; run += Math.hypot(s[i + 2] - s[i], s[i + 3] - s[i + 1]) * k; dist[v + 1] = run;
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  lg.setAttribute('lineDistance', new THREE.BufferAttribute(dist, 1));
  const pp = new Float32Array(g.pts.length / 2 * 3);
  for (let i = 0; i < g.pts.length; i += 2) pp.set(map(g.pts[i], g.pts[i + 1], k), i / 2 * 3);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const root = new THREE.Group();
  root.add(new THREE.LineSegments(lg, skLineMat), new THREE.Points(pg, skPointMat));
  return root;
}

// ---- per-tab model ----
async function getModel(p) {
  if (modelCache[p.slug]) return modelCache[p.slug];
  let root, meta = null;
  // master sketches (DXF from Onshape) load alongside the model and sit in the same coordinates
  const skLoads = (p.sketches || []).map(s => loadSketch(s.src).catch(() => null));
  if (p.fea) {
    msg('Loading assembly…');
    var fea = await loadFea(p.fea);
    ({ root, meta } = feaRoot(fea, fea.configs.length - 1));   // opens on the latest beam (v3)
    const b = new THREE.Box3().setFromObject(root);
    root.position.sub(b.getCenter(new THREE.Vector3()));
  } else if (p.model) {
    msg('Loading assembly…');
    const draco = new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/');
    const gltf = await new Promise((ok, bad) => new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder)
      .load(p.model, ok, e => { if (cur.p === p) msg(`Loading assembly… ${e.total ? Math.round(e.loaded / e.total * 100) + '%' : (e.loaded / 1e6).toFixed(1) + ' MB'}`); }, bad));
    root = gltf.scene;
    root.traverse(o => { if (o.userData?.instances) meta = o.userData.instances; });
    const b = new THREE.Box3().setFromObject(root);
    root.position.sub(b.getCenter(new THREE.Vector3()));
  } else {
    root = BUILDERS[p.slug]();
    const b = new THREE.Box3().setFromObject(root);
    root.position.sub(b.getCenter(new THREE.Vector3()));
    const name = txt(p.title);
    meta = [{ name, parts: [[name, 1]] }];
    root.traverse(o => { if (o.isMesh) { o.userData.top = 0; o.userData.name = name; } });
  }
  const meshes = [], edgeObjs = [];
  root.traverse(o => {
    // CAD exports packed by tools/pack_glb.py carry precomputed edge lines
    if (o.isLineSegments && (o.userData.edge || o.parent?.userData.edge)) {
      o.material = edgeMat; o.userData.edge = true;
      o.userData.top ??= o.parent?.userData.top;
      o.userData.name ??= o.parent?.userData.name;
      edgeObjs.push(o);
      return;
    }
    if (!o.isMesh) return;
    o.material = o.material.clone();
    o.material.side = THREE.DoubleSide;
    o.userData.base = o.material.emissive ? o.material.emissive.getHex() : 0;
    meshes.push(o);
  });
  if (Object.hasOwn(p, 'look') && LOOKS[p.look]) applyLook(LOOKS[p.look], meshes, edgeObjs);
  const sketches = (await Promise.all(skLoads)).map((g, i) => {
    if (!g) return null;
    const o = sketchObject(g, p.sketches[i].plane, p.sketches[i].scale ?? 0.0254);
    root.add(o);
    return o;
  });
  return (modelCache[p.slug] = { root, meshes, meta, edgeObjs, edges: edgeObjs.length > 0, hidden: null, isoTop: 'all', sketches,
    ...(p.fea ? { fea, feaCfg: fea.configs.length - 1, feaField: 'deformation', feaScale: 25 } : {}) });
}
// Realistic materials for an assembly, picked by part name (and, inside one imported part, by its CAD color).
// Metals need reflections, so a model with a look also gets a studio environment while it is on screen.
const MAT = {
  alu: [0xc9ccd0, 0.85, 0.38], cast: [0xa7aaae, 0.7, 0.55], steel: [0x8d9298, 0.9, 0.32], darksteel: [0x4a4e54, 0.8, 0.45],
  black: [0x1b1c1f, 0.15, 0.55], blackplastic: [0x222326, 0.05, 0.6], plate: [0x2a2c30, 0.45, 0.5], blue: [0x24407a, 0.2, 0.45],
  rubber: [0x151515, 0, 0.85], brass: [0xc9a25a, 0.85, 0.35], zinc: [0xd8c36a, 0.8, 0.35], yellow: [0xe2b31c, 0.1, 0.5], red: [0x9e2a22, 0.1, 0.5],
};
const DYNO_ENGINE = { '000000': 'black', a3bee9: 'black', '86a3e6': 'black', c89e66: 'blackplastic', ecc298: 'blackplastic', b3dced: 'black',
  aaaaaa: 'cast', cbcbcb: 'cast', aaaacb: 'cast', f3f3f3: 'cast', '7c7c7c': 'darksteel', e7e7e7: 'alu', e9e9e9: 'alu', ffffff: 'steel',
  ffcb00: 'yellow', e7aa00: 'yellow', d06965: 'red' };
const LOOKS = {
  dyno: {
    noEdges: name => name === 'Engine',      // the engine is an imported mesh: its edge lines read as shattered triangles
    mat(name, hex) {
      if (name === 'Engine') return DYNO_ENGINE[hex] || 'darksteel';
      if (/Frame|Base plate/.test(name)) return 'plate';
      if (/Casters/.test(name)) return 'rubber';
      if (/shaft bearings/i.test(name)) return hex === 'f3f3f3' ? 'steel' : 'blue';
      if (/Primary Bearing|shaft|Shaft|Post|Key|Spacers|Bushing|Roller|Sleeve|Retention/.test(name)) return 'steel';
      if (/Chain sprockets/.test(name)) return 'darksteel';
      if (/Hydraulic fittings/.test(name)) return 'brass';
      if (/Zinc Yellow/.test(name)) return 'zinc';
      if (/Rotary encoder/.test(name)) return 'black';
      if (/^24-E603-0(2[4-9]|3\d)|^24-E603-1$/.test(name)) return 'darksteel';
      return 'alu';
    },
  },
};
function applyLook(look, meshes, edgeObjs) {
  const nameOf = o => { let q = o, n = ''; while (q && !n) { n = q.userData?.name || ''; q = q.parent; } return n; };
  meshes.forEach(o => {
    const name = nameOf(o), [c, metal, rough] = MAT[look.mat(name, o.material.color.getHexString())];
    o.material.color.setHex(c); o.material.metalness = metal; o.material.roughness = rough;
    o.material.map = null; o.material.vertexColors = false; o.material.needsUpdate = true;
    if (look.noEdges(name)) o.userData.noEdges = true;
  });
  for (let i = edgeObjs.length - 1; i >= 0; i--) if (look.noEdges(edgeObjs[i].userData.name)) { edgeObjs[i].removeFromParent(); edgeObjs.splice(i, 1); }
}
let studioEnv = null;
function setEnvironment(on) {
  if (on && !studioEnv) studioEnv = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = on ? studioEnv : null;
  scene.environmentIntensity = 0.55;
}
// Edge lines are built a few meshes per frame so big assemblies show up (shaded) immediately
function buildEdges(m) {
  if (m.edges) return;
  m.edges = true;
  const im = new THREE.Matrix4(), queue = m.meshes.filter(o => !o.userData.noEdges);
  const step = () => {
    const t0 = performance.now();
    while (queue.length && performance.now() - t0 < 12) {
      const o = queue.shift();
      const eg = new THREE.EdgesGeometry(o.geometry, 28);
      const n = o.isInstancedMesh ? o.count : 1;
      for (let i = 0; i < n; i++) {
        const e = new THREE.LineSegments(eg, edgeMat);
        if (o.isInstancedMesh) {
          o.getMatrixAt(i, im); e.matrixAutoUpdate = false; e.userData.inst = i;
          e.matrix.copy(o.userData.orig ? o.userData.orig[i] : im);
        }
        e.userData.edge = true;
        o.add(e);
      }
    }
    applyEdgeVisibility(m);
    if (queue.length) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function applyEdgeVisibility(m) {
  vis(m);
  m.edgeObjs.forEach(e => { e.visible = display !== 'shaded' && shown(m, e.userData.top, e.userData.name); });
  m.meshes.forEach(o => o.children.forEach(c => {
    if (c.userData.edge) c.visible = display !== 'shaded' && o.visible && !(m.hidden && c.userData.inst !== undefined && m.hidden.has(o.uuid + ':' + c.userData.inst));
  }));
}
function applyDisplay() {
  const m = cur?.p && modelCache[cur.p.slug];
  if (!m) return;
  if (display !== 'shaded') buildEdges(m);
  m.meshes.forEach(o => {
    const willHaveEdges = !o.userData.noEdges;
    o.material.visible = display !== 'wire' || !willHaveEdges;
    o.material.wireframe = display === 'wire' && !willHaveEdges;
  });
  applyEdgeVisibility(m);
}

// ---- section view: cut away the front half (z > 0) to show the inside ----
const SECTION = [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)];
function applySection(m) {
  const planes = m.section ? SECTION : [];
  m.meshes.forEach(o => { o.material.clippingPlanes = planes; o.material.needsUpdate = true; });
  edgeMat.clippingPlanes = planes; edgeMat.needsUpdate = true;
  m.edgeObjs.forEach(e => { e.material.clippingPlanes = planes; });
  if (m.section) buildCaps(m);
  if (m.caps) m.caps.forEach(o => { o.visible = m.section; });
}

// Cross-hatched cut faces. Classic stencil capping: for each part, count back faces (+1) and
// front faces (-1) of the clipped solid; where the count is non-zero the cut plane is inside
// that part, so draw a hatched cap there (and reset the stencil for the next part).
const stencilMat = (side, op) => new THREE.MeshBasicMaterial({
  side, clippingPlanes: SECTION, colorWrite: false, depthWrite: false, depthTest: false,
  stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc, stencilFail: op, stencilZFail: op, stencilZPass: op,
});
const STENCIL_BACK = stencilMat(THREE.BackSide, THREE.IncrementWrapStencilOp);
const STENCIL_FRONT = stencilMat(THREE.FrontSide, THREE.DecrementWrapStencilOp);
const HATCH_VS = 'varying vec2 vP; varying vec3 vW; void main() { vP = position.xy; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const HATCH_FS = () => `uniform vec3 color; uniform float angle, spacing; varying vec2 vP; varying vec3 vW;${THERM_GLSL}
void main() {
  // hatch lines live on the cut face itself (model units), so they move and scale with the part
  float t = dot(vP, vec2(cos(angle), sin(angle))) / spacing;
  float px = max(fwidth(t), 1e-4);                             // one screen pixel, in hatch periods
  float d = abs(t - floor(t + 0.5)) / px;                      // screen px to the nearest line
  float line = (1.0 - smoothstep(0.35, 1.35, d)) * (1.0 - smoothstep(0.12, 0.3, px)); // fade out when too dense
  vec3 fill = mix(color, vec3(1.0), 0.45), ink = color * 0.3;
  if (thermOn > 0.5) { fill = pow(thermRamp(thermAt(vW)), vec3(2.2)); ink = fill * 0.55; line *= 0.6; }   // temperature view: colour the cut too
  gl_FragColor = vec4(mix(fill, ink, line), 1.0);
  #include <colorspace_fragment>
}`;
function buildCaps(m) {
  if (m.caps) return;
  m.root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(m.root), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
  const groups = new Map();
  m.meshes.forEach(o => {
    // a part can be split into several primitives (one mesh each): group by the part, not the mesh
    const u = o.userData.top !== undefined ? o.userData : o.parent?.userData ?? {};
    const k = u.name !== undefined ? u.top + '|' + u.name : (o.parent && o.parent !== m.root ? o.parent.uuid : o.uuid);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(o);
  });
  const planeGeo = new THREE.PlaneGeometry(size.x * 1.2 + 1e-3, size.y * 1.2 + 1e-3);
  const at = m.root.worldToLocal(new THREE.Vector3(mid.x, mid.y, 0));
  m.caps = [];
  [...groups.values()].forEach((list, k) => {
    const ro = 10 + k * 3;
    list.forEach(o => [STENCIL_BACK, STENCIL_FRONT].forEach(mat => {
      const s = o.isInstancedMesh ? new THREE.InstancedMesh(o.geometry, mat, o.count) : new THREE.Mesh(o.geometry, mat);
      if (o.isInstancedMesh) s.instanceMatrix = o.instanceMatrix;   // shared, so hidden instances leave no cap
      s.renderOrder = ro; s.frustumCulled = false; s.raycast = () => {};
      o.add(s); m.caps.push(s);                                     // child of the part, so hiding the part hides its cap
    }));
    const bm = list[0].userData.baseMat ?? list[0].material, col = bm.color ? bm.color.clone() : new THREE.Color(0x9aa3ad);
    const cap = new THREE.Mesh(planeGeo, new THREE.ShaderMaterial({
      vertexShader: HATCH_VS, fragmentShader: HATCH_FS(),
      uniforms: { color: { value: col }, angle: { value: (k % 2 ? -1 : 1) * Math.PI / 4 }, spacing: { value: size.length() / (34 - (k % 3) * 6) },
        thermTex: THERM.tex, thermMin: THERM.min, thermSize: THERM.size, thermOn: THERM.on },
      stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc,
      stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp, stencilZPass: THREE.ReplaceStencilOp,
    }));
    cap.position.copy(at); cap.renderOrder = ro + 1; cap.raycast = () => {};
    m.root.add(cap); m.caps.push(cap);
  });
}
// ---- focus: zoom in on one area (e.g. the load cell), lock zoom/pan, and orbit around it ----
function focusBox(m, f) {
  const box = new THREE.Box3(), want = new Set(f.parts);
  m.root.updateMatrixWorld(true);
  m.meshes.forEach(o => { let q = o, n = ''; while (q && !n) { n = q.userData?.name || ''; q = q.parent; } if (want.has(n)) box.expandByObject(o); });
  if (box.isEmpty()) return visibleBox();
  const c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3()).multiplyScalar((f.pad ?? 1.6) / 2);
  return new THREE.Box3(c.clone().sub(sz), c.clone().add(sz));
}
function setFocusControls(m) { controls.enableZoom = controls.enablePan = !m?.focus; }
function toggleFocus() {
  const m = cur?.p?.focus && modelCache[cur.p.slug]; if (!m) return;
  m.focus = !m.focus; setFocusControls(m);
  $('#toolbar').innerHTML = toolbar(cur);
  frame(m.focus ? 'focus' : null);
}
function toggleSection() {
  const m = cur?.p && modelCache[cur.p.slug]; if (!m || cur.p.sectionOnly || cur.p.noSection) return;
  m.section = !m.section; applySection(m);
  $('#toolbar').innerHTML = toolbar(cur);
  frame(null);                                   // re-center the orbit on the cut / full model
}

// ---- temperature view: ANSYS steady-state results baked into a 3D grid (tools/thermal_grid.py) ----
// Every surface (and the section caps) looks its temperature up by world position, so it stays smooth on big flat faces.
const THERM = {
  on: { value: 0 }, tex: { value: new THREE.Data3DTexture(new Uint8Array([0]), 1, 1, 1) },
  min: { value: new THREE.Vector3() }, size: { value: new THREE.Vector3(1, 1, 1) },
};
// ANSYS's default 9-band legend, blue (cold) -> red (hot)
const THERM_STOPS = ['#0000ff', '#00b2ff', '#00ffff', '#00ffb2', '#00ff00', '#b2ff00', '#ffff00', '#ffb200', '#ff0000'];
const RAMP_GLSL = `
vec3 thermRamp(float t) {
  const vec3 c[9] = vec3[9](${THERM_STOPS.map(h => { const c = new THREE.Color(h); return `vec3(${c.r.toFixed(3)}, ${c.g.toFixed(3)}, ${c.b.toFixed(3)})`; }).join(', ')});
  t = clamp(t, 0.0, 1.0) * 8.0; int i = int(min(floor(t), 7.0));
  return mix(c[i], c[i + 1], t - float(i));
}`;
const THERM_GLSL = `
uniform highp sampler3D thermTex; uniform vec3 thermMin, thermSize; uniform float thermOn;${RAMP_GLSL}
float thermAt(vec3 p) { return texture(thermTex, (p - thermMin) / thermSize).r; }`;
// fixed: 0–1 for parts held at a set temperature (the heater wire), else null
function thermMaterial(base, fixed = null) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0, side: THREE.DoubleSide, clippingPlanes: base.clippingPlanes });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { thermTex: THERM.tex, thermMin: THERM.min, thermSize: THERM.size, thermOn: THERM.on });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vThermP;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 thermP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          thermP = instanceMatrix * thermP;
        #endif
        vThermP = (modelMatrix * thermP).xyz;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vThermP;' + THERM_GLSL)
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', `vec4 diffuseColor = vec4( pow(thermRamp(${fixed === null ? 'thermAt(vThermP)' : fixed.toFixed(4)}), vec3(2.2)), opacity );`);
  };
  mat.customProgramCacheKey = () => 'therm' + fixed;
  return mat;
}
async function loadThermal(m, p) {
  if (m.therm) return m.therm;
  const [meta, buf] = await Promise.all([fetch(p.thermal + '.json', { cache: 'no-cache' }).then(r => r.json()), fetch(p.thermal + '.bin', { cache: 'no-cache' }).then(r => r.arrayBuffer())]);
  const data = new Uint8Array(buf), [nx, ny, nz] = meta.size;
  const tex = new THREE.Data3DTexture(data, nx, ny, nz);
  tex.format = THREE.RedFormat; tex.type = THREE.UnsignedByteType;
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.unpackAlignment = 1; tex.needsUpdate = true;
  return (m.therm = { meta, data, tex });
}
// parts held at a set temperature (content.js: thermalFixed), as 0–1 on the legend
function thermFixed(m, o) {
  const t = cur.p.thermalFixed?.[o.userData.name ?? o.parent?.userData.name], { tmin, tmax } = m.therm.meta;
  return t === undefined ? null : (t - tmin) / (tmax - tmin);
}
// temperature (°C) at a world-space point, for the hover tooltip
function thermSample(m, w, o) {
  const fx = o && cur.p.thermalFixed?.[o.userData.name ?? o.parent?.userData.name];
  if (fx !== undefined && fx !== null) return fx;
  const { meta, data } = m.therm, [nx, ny, nz] = meta.size, r = m.root.position;
  const f = [0, 1, 2].map(i => ((w.getComponent(i) - r.getComponent(i)) - meta.min[i]) / (meta.max[i] - meta.min[i]) * meta.size[i] - 0.5);
  const [x, y, z] = f.map((v, i) => Math.max(0, Math.min(meta.size[i] - 1, Math.round(v))));
  return meta.tmin + data[x + nx * (y + ny * z)] / 255 * (meta.tmax - meta.tmin);
}
function applyThermal(m) {
  const on = !!(m.thermal && m.therm);
  if (on) {
    const r = m.root.position, { meta } = m.therm;
    THERM.tex.value = m.therm.tex;
    THERM.min.value.set(meta.min[0] + r.x, meta.min[1] + r.y, meta.min[2] + r.z);
    THERM.size.value.set(meta.max[0] - meta.min[0], meta.max[1] - meta.min[1], meta.max[2] - meta.min[2]);
  }
  THERM.on.value = on ? 1 : 0;
  m.meshes.forEach(o => {
    o.userData.baseMat ??= o.material;
    if (on) o.userData.thermMat ??= thermMaterial(o.userData.baseMat, thermFixed(m, o));
    o.material = on ? o.userData.thermMat : o.userData.baseMat;
  });
  applySection(m); applyDisplay();
  const lg = $('#therm-legend');
  lg.hidden = !on;
  if (on) {
    const { tmin, tmax } = m.therm.meta, ticks = [1, 0.75, 0.5, 0.25, 0].map(f => Math.round(tmin + f * (tmax - tmin)));
    lg.innerHTML = `<b>Temperature</b><small>°C · ANSYS steady state</small>
      <div class="tl-body"><span class="tl-bar" style="background:linear-gradient(to top, ${THERM_STOPS.join(', ')})"></span>
      <span class="tl-ticks">${ticks.map(t => `<span>${t.toLocaleString()}</span>`).join('')}</span></div>`;
  }
}
async function toggleThermal() {
  const m = cur?.p && modelCache[cur.p.slug]; if (!m || !cur.p.thermal) return;
  m.thermal = !m.thermal;
  if (m.thermal) {
    try { await loadThermal(m, cur.p); }
    catch { m.thermal = false; msg('Temperature data not found.'); setTimeout(() => msg(''), 2500); }
  }
  applyThermal(m);
  $('#toolbar').innerHTML = toolbar(cur);
}

// ---- structural results: ANSYS Static Structural baked per vertex (tools/fea_mesh.py) ----
// Each vertex carries (deformation, stress, strain) as 0–1 of that run's max; feaCh picks which one is shown.
const FEA = { ch: { value: 0 } };
const FEA_FIELDS = [['deformation', 'Deformation', 'deform'], ['stress', 'Stress', 'stress'], ['strain', 'Strain', 'strain'], ['safetyfactor', 'Safety Factor', 'safety']];
const FEA_LOW_BAD = new Set(['safetyfactor']);          // coloured like ANSYS: red where the value is low
// the load block only has results in v1, so it keeps its steel look in every field and beam
const FEA_PLAIN = new Set(['Load Block']);
const feaHas = (m, key) => m.fea.fields[FEA_FIELDS.findIndex(x => x[0] === key)]?.max[m.feaCfg] != null;
const FEA_LOOK = { beam: { color: 0x34373d, roughness: 0.45, metalness: 0.15 }, steel: { color: 0xb9bfc7, roughness: 0.35, metalness: 0.55 } };
function feaMaterial() {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, metalness: 0, side: THREE.DoubleSide });
  mat.onBeforeCompile = sh => {
    sh.uniforms.feaCh = FEA.ch;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 fval; uniform float feaCh; varying float vFea;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFea = feaCh < 0.5 ? fval.x : feaCh < 1.5 ? fval.y : feaCh < 2.5 ? fval.z : 1.0 - fval.w;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFea;' + RAMP_GLSL)
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( pow(thermRamp(vFea), vec3(2.2)), opacity );');
  };
  mat.customProgramCacheKey = () => 'fea';
  return mat;
}
async function loadFea(url) {
  const [meta, buf] = await Promise.all([fetch(url + '.json', { cache: 'no-cache' }).then(r => r.json()), fetch(url + '.bin', { cache: 'no-cache' }).then(r => r.arrayBuffer())]);
  return { ...meta, buf };
}
function feaGeometry(fea, pt) {
  const g = new THREE.BufferGeometry(), b = fea.buf;
  const base = new Float32Array(b, pt.pos[0], pt.pos[1]);
  g.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3));   // a copy: the deformed shape is written into it
  g.userData.base = base;
  if (pt.dsp) g.userData.dsp = new Float32Array(b, pt.dsp[0], pt.dsp[1]);
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(b, pt.nrm[0], pt.nrm[1]), 3));
  g.setAttribute('fval', new THREE.BufferAttribute(new Uint16Array(b, pt.val[0], pt.val[1]), fea.fields.length, true));
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(b, pt.idx[0], pt.idx[1]), 1));
  return g;
}
// the test rig as an assembly: one instance per distinct part name (the two supports share one row)
function feaRoot(fea, cfg) {
  const root = new THREE.Group(), meta = [];
  fea.configs[cfg].parts.forEach(pt => {
    let top = meta.findIndex(x => x.name === pt.name);
    if (top < 0) { top = meta.push({ name: pt.name, parts: [[pt.name, 0]] }) - 1; }
    meta[top].parts[0][1]++;
    const o = new THREE.Mesh(feaGeometry(fea, pt), new THREE.MeshStandardMaterial(FEA_LOOK[pt.mat]));
    o.userData.top = top; o.userData.name = pt.name;
    root.add(o);
  });
  return { root, meta };
}
const feaFmt = v => v >= 100 ? Math.round(v).toLocaleString() : v >= 10 ? v.toFixed(1) : v.toFixed(2);
function feaSample(m, hit) {
  const g = hit.object.geometry, a = g.getAttribute('fval'), P = g.getAttribute('position'), f = hit.face;
  const ch = FEA_FIELDS.findIndex(x => x[0] === m.feaField), get = function (i) { return this.array[i * this.itemSize + ch] / 65535; };
  const [va, vb, vc] = [f.a, f.b, f.c].map(i => new THREE.Vector3().fromBufferAttribute(P, i));
  const bc = THREE.Triangle.getBarycoord(hit.object.worldToLocal(hit.point.clone()), va, vb, vc, new THREE.Vector3());
  const t = bc.x * get.call(a, f.a) + bc.y * get.call(a, f.b) + bc.z * get.call(a, f.c);
  const fd = m.fea.fields[ch];
  return `${feaFmt(t * fd.max[m.feaCfg] * fd.scale)}${fd.unit ? ' ' + fd.unit : ''}`;
}
// Deformed shape: vertices move by their displacement times the chosen scale (1x = true scale), only while
// Deformation is shown. Edge lines follow: each edge point is tied to the mesh vertex it was built on.
const posKey = (p, i) => `${p[i].toFixed(5)},${p[i + 1].toFixed(5)},${p[i + 2].toFixed(5)}`;
function applyDeform(m) {
  const s = m.feaField === 'deformation' ? m.feaScale : 0;
  const live = m.meshes.filter(o => o.geometry.userData.dsp);
  live.forEach(o => {
    const g = o.geometry, { base, dsp } = g.userData, p = g.getAttribute('position').array;
    o.children.filter(c => c.userData.edge && !c.userData.map).forEach(c => {   // tie edge points to vertices while both still match
      const at = new Map(); for (let i = 0; i < p.length; i += 3) at.set(posKey(p, i), i);
      const e = c.geometry.getAttribute('position').array, map = new Int32Array(e.length / 3);
      for (let j = 0; j < e.length; j += 3) map[j / 3] = at.get(posKey(e, j)) ?? -1;
      c.userData.map = map;
    });
    for (let i = 0; i < p.length; i++) p[i] = base[i] + dsp[i] * s;
  });
  restOnSupports(live);
  live.forEach(o => {
    const g = o.geometry, pa = g.getAttribute('position'), p = pa.array;
    pa.needsUpdate = true; g.computeBoundingSphere(); g.computeBoundingBox();
    o.children.filter(c => c.userData.edge).forEach(c => {
      const ea = c.geometry.getAttribute('position'), e = ea.array, map = c.userData.map;
      for (let j = 0; j < map.length; j++) if (map[j] >= 0) { e[3 * j] = p[map[j]]; e[3 * j + 1] = p[map[j] + 1]; e[3 * j + 2] = p[map[j] + 2]; }
      ea.needsUpdate = true; c.geometry.computeBoundingSphere();
    });
  });
}
// Scaling the displacements up stretches the beam's ends off (or into) the fixed round supports, so the beam and
// the block riding on it are moved up or down together until the underside just touches the supports: it rests
// tangent on them at any scale, the way the test rig behaves.
function restOnSupports(meshes) {
  const beam = meshes.find(o => o.userData.name === 'Carbon Fiber I-Beam'), sups = meshes.filter(o => o.userData.name === 'Support');
  if (!beam || !sups.length) return;
  const cyl = sups.map(o => {                          // supports run along x: centre (y, z) and radius from the undeformed shape
    const b = o.geometry.userData.base; let y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let i = 0; i < b.length; i += 3) { y0 = Math.min(y0, b[i + 1]); y1 = Math.max(y1, b[i + 1]); z0 = Math.min(z0, b[i + 2]); z1 = Math.max(z1, b[i + 2]); }
    return { y: (y0 + y1) / 2, z: (z0 + z1) / 2, r: (y1 - y0) / 2 };
  });
  const g = beam.geometry, b = g.userData.base, p = g.getAttribute('position').array;
  if (!g.userData.bottom) {                            // vertices on the underside of the bottom flange
    let lo = 1e9; for (let i = 1; i < b.length; i += 3) lo = Math.min(lo, b[i]);
    const idx = []; for (let i = 0; i < b.length; i += 3) if (b[i + 1] < lo + 1e-6) idx.push(i);
    g.userData.bottom = idx;
  }
  let lift = -Infinity;
  for (const i of g.userData.bottom) for (const c of cyl) {
    const dz = p[i + 2] - c.z; if (Math.abs(dz) >= c.r) continue;
    lift = Math.max(lift, c.y + Math.sqrt(c.r * c.r - dz * dz) - p[i + 1]);
  }
  if (!isFinite(lift)) return;
  meshes.filter(o => !sups.includes(o)).forEach(o => { const q = o.geometry.getAttribute('position').array; for (let i = 1; i < q.length; i += 3) q[i] += lift; });
}
function setFeaScale(v) {
  const m = cur?.p && modelCache[cur.p.slug]; if (!m?.fea) return;
  m.feaScale = Math.max(1, Math.min(100, Math.round(+v) || 1));
  applyDeform(m);
  document.querySelectorAll('.fea-scale-out').forEach(e => { e.textContent = m.feaScale + '×'; });
}
function applyFea(m) {
  applyDeform(m);
  const on = !!m.feaField;
  if (on) FEA.ch.value = FEA_FIELDS.findIndex(x => x[0] === m.feaField);
  m.meshes.forEach(o => {
    o.userData.baseMat ??= o.material;
    const plain = !on || FEA_PLAIN.has(o.userData.name);
    if (!plain) o.userData.feaMat ??= feaMaterial();
    o.material = plain ? o.userData.baseMat : o.userData.feaMat;
  });
  applyDisplay();
  const lg = $('#therm-legend');
  lg.hidden = !on;
  if (on) {
    const fd = m.fea.fields[FEA.ch.value], top = fd.max[m.feaCfg] * fd.scale;
    const low = FEA_LOW_BAD.has(m.feaField), cfgName = m.fea.configs[m.feaCfg].name;
    lg.innerHTML = `<b>${fd.label}</b><small>${fd.unit ? fd.unit + ' · ' : ''}ANSYS static structural · ${esc(cfgName)}${/^\d/.test(cfgName) ? ' web' : ' beam'}${m.feaField === 'deformation' ? ` · shape <span class="fea-scale-out">${m.feaScale}×</span>` : ''}</small>
      <div class="tl-body"><span class="tl-bar" style="background:linear-gradient(${low ? 'to bottom' : 'to top'}, ${THERM_STOPS.join(', ')})"></span>
      <span class="tl-ticks">${[1, 0.75, 0.5, 0.25, 0].map(f => `<span>${feaFmt(f * top)}</span>`).join('')}</span></div>`;
  }
}
function toggleFea(key) {
  const m = cur?.p && modelCache[cur.p.slug]; if (!m?.fea) return;
  m.feaField = m.feaField === key ? null : key;
  applyFea(m);
  $('#toolbar').innerHTML = toolbar(cur);
}
// switch beam: the parts can differ (v2 has no load block), so the meshes and instance list are rebuilt
function setFeaCfg(i) {
  const m = cur?.p && modelCache[cur.p.slug]; if (!m?.fea || m.feaCfg === i) return;
  m.feaCfg = i;
  m.meshes.forEach(o => {
    o.children.forEach(c => c.geometry?.dispose());
    o.geometry.dispose(); m.root.remove(o);
  });
  const { root, meta } = feaRoot(m.fea, i);
  m.meshes = [...root.children];
  m.meshes.forEach(o => m.root.add(o));
  m.meta = meta; m.hidden = null; m.isoTop = 'all'; m.edges = false;
  if (m.feaField && !feaHas(m, m.feaField)) m.feaField = null;
  applyFea(m);
  if (cur.kind === 'assembly' || cur.kind === 'image') { $('#left').innerHTML = instancePanel(cur.p, m.meta); syncEyes(m); }
  $('#toolbar').innerHTML = toolbar(cur);
}

// ---- camera ----
const DIRS = { iso: [1, 0.8, 1.25], front: [0, 0, 1], back: [0, 0, -1], top: [0, 1, 0], bottom: [0, -1, 0], right: [1, 0, 0], left: [-1, 0, 0] };
let tween = null;
function visibleBox() {
  const m = modelCache[cur.p.slug], box = new THREE.Box3();
  m.root.updateMatrixWorld(true);
  m.meshes.forEach(o => {
    if (!o.visible) return;
    if (o.isInstancedMesh) { o.computeBoundingBox(); if (!o.boundingBox.isEmpty()) box.union(o.boundingBox.clone().applyMatrix4(o.matrixWorld)); }
    else box.expandByObject(o);
  });
  if (box.isEmpty()) box.setFromObject(m.root);
  // in section view only the back half (z < 0) is drawn: orbit around what's actually on screen
  if (m.section && box.min.z < 0) box.max.z = Math.min(box.max.z, 0);
  return box;
}
function frame(dirName, instant) {
  if (!cur?.p || !modelCache[cur.p.slug]) return;
  const fm = modelCache[cur.p.slug];
  const sphere = (fm.focus ? focusBox(fm, cur.p.focus) : visibleBox()).getBoundingSphere(new THREE.Sphere());
  const dirVec = dirName === 'focus' ? (cur.p.focus?.dir || DIRS.iso) : dirName === 'iso' && cur.p.isoDir ? cur.p.isoDir : DIRS[dirName];
  const dir = dirName ? new THREE.Vector3(...dirVec).normalize() : camera.position.clone().sub(controls.target).normalize();
  if (Math.abs(dir.y) > 0.999) dir.z += 0.0001;
  const fov = THREE.MathUtils.degToRad(camera.fov);
  const dist = sphere.radius / Math.sin(Math.min(fov, 2 * Math.atan(Math.tan(fov / 2) * camera.aspect)) / 2) * 1.04;
  const to = sphere.center.clone().add(dir.multiplyScalar(dist));
  camera.near = dist / 200; camera.far = dist * 20; camera.updateProjectionMatrix();
  if (instant) { camera.position.copy(to); controls.target.copy(sphere.center); controls.update(); return; }
  tween = { t0: performance.now(), p0: camera.position.clone(), p1: to, c0: controls.target.clone(), c1: sphere.center.clone() };
}

// ---- view cube ----
let cube;
// View cube modeled on Onshape's: translucent rounded cube, sentence-case labels, thin Z-up triad (Z blue, X red, Y green)
function initCube() {
  const cv = $('#cube');
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.outputColorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Scene(), F = 1.82, cam = new THREE.OrthographicCamera(-F, F, F, -F, 0.1, 20);
  s.add(new THREE.HemisphereLight(0xffffff, 0xc4ccd5, 1.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(1, 2, 3); cam.add(key); s.add(cam);

  // the cube: soft white, rounded edges, slightly see-through
  const H = 0.9;
  const box = new THREE.Mesh(new RoundedBoxGeometry(2 * H, 2 * H, 2 * H, 5, 0.2),
    new THREE.MeshStandardMaterial({ color: 0xfafbfc, roughness: 0.8, metalness: 0, transparent: true, opacity: 0.8, depthWrite: false }));
  s.add(box);

  // face labels on their own planes so they can highlight on hover
  const label = (t, hi) => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d');
    if (hi) { x.fillStyle = 'rgba(46,95,191,.22)'; x.beginPath(); x.roundRect(10, 10, 236, 236, 34); x.fill(); }
    x.fillStyle = hi ? '#1d4f9a' : '#3a434d'; x.font = '500 62px "Noto Sans", "Segoe UI", sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 128, 132);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; return tx;
  };
  const FACES = [
    ['right', 'Right', [H + 0.01, 0, 0], [0, Math.PI / 2, 0]],
    ['left', 'Left', [-H - 0.01, 0, 0], [0, -Math.PI / 2, 0]],
    ['top', 'Top', [0, H + 0.01, 0], [-Math.PI / 2, 0, 0]],
    ['bottom', 'Bottom', [0, -H - 0.01, 0], [Math.PI / 2, 0, 0]],
    ['front', 'Front', [0, 0, H + 0.01], [0, 0, 0]],
    ['back', 'Back', [0, 0, -H - 0.01], [0, Math.PI, 0]],
  ];
  const planes = FACES.map(([name, text, pos, rot]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6),
      new THREE.MeshBasicMaterial({ map: label(text), transparent: true, depthWrite: false }));
    m.position.set(...pos); m.rotation.set(...rot);
    m.userData = { name, lo: m.material.map, hi: label(text, true) };
    s.add(m); return m;
  });

  // triad from the front-bottom-left corner: X right (red), Z up (blue), Y back (green), labeled the CAD way (Z-up)
  const o = new THREE.Vector3(-1.02, -1.02, 1.02), L = 2.3;
  const sprite = (t, col) => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'); x.fillStyle = col; x.font = '600 50px "Noto Sans", "Segoe UI", sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 32, 34);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, depthTest: false })); sp.scale.setScalar(0.42); return sp;
  };
  [[[1, 0, 0], '#d2453a', 'X'], [[0, 1, 0], '#2f5fd0', 'Z'], [[0, 0, -1], '#3f9e4d', 'Y']].forEach(([d, col, t]) => {
    const dir = new THREE.Vector3(...d), end = o.clone().addScaledVector(dir, L);
    const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, L, 6), new THREE.MeshBasicMaterial({ color: col }));
    ln.position.copy(o.clone().add(end).multiplyScalar(0.5));
    ln.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    s.add(ln);
    const sp = sprite(t, col); sp.position.copy(o.clone().addScaledVector(dir, L + 0.22)); s.add(sp);
  });

  // hover + click a face to look at it
  const rc = new THREE.Raycaster(), v = new THREE.Vector2();
  let hover = null;
  const pick = e => {
    const b = cv.getBoundingClientRect();
    v.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1);
    rc.setFromCamera(v, cam);
    const h = rc.intersectObject(box)[0];
    if (!h) return null;
    const n = h.face.normal, ax = [Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)], i = ax.indexOf(Math.max(...ax));
    return planes[[n.x > 0 ? 0 : 1, n.y > 0 ? 2 : 3, n.z > 0 ? 4 : 5][i]];
  };
  const setHover = p => {
    if (p === hover) return;
    if (hover) hover.material.map = hover.userData.lo;
    hover = p; if (p) p.material.map = p.userData.hi;
    cv.style.cursor = p ? 'pointer' : '';
  };
  cv.addEventListener('pointermove', e => setHover(pick(e)));
  cv.addEventListener('pointerleave', () => setHover(null));
  cv.addEventListener('click', e => { const p = pick(e); if (p) frame(p.userData.name); });

  let size = '';
  cube = () => {
    const d = camera.position.clone().sub(controls.target).normalize().multiplyScalar(6);
    cam.position.copy(d); cam.up.copy(camera.up); cam.lookAt(0, 0, 0);
    const sz = cv.clientWidth + 'x' + cv.clientHeight;     // resizing a canvas resets it, so only when it changes
    if (sz !== size && cv.clientWidth) { size = sz; r.setSize(cv.clientWidth, cv.clientHeight, false); }
    r.render(s, cam);
  };
}

// ---- hover, pick, isolate ----
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
let hovered = null, downAt = null;
function instMeta(o, id) {
  const ex = o.userData.top !== undefined ? o.userData : o.parent?.userData;
  if (!ex || ex.top === undefined) return null;
  return { top: Array.isArray(ex.top) ? ex.top[id ?? 0] : ex.top, name: ex.name };
}
function setTint(h, on) {
  if (!h) return;
  const { o, id } = h;
  if (o.isInstancedMesh) {
    if (!o.instanceColor) { for (let i = 0; i < o.count; i++) o.setColorAt(i, new THREE.Color(1, 1, 1)); }
    o.setColorAt(id, on ? new THREE.Color(0.55, 0.78, 1.5) : new THREE.Color(1, 1, 1));
    o.instanceColor.needsUpdate = true;
  } else {
    const m = modelCache[cur.p.slug];
    const targets = m.meta ? [o] : m.meshes;        // procedural parts highlight as one body
    targets.forEach(t => t.material.emissive?.setHex(on ? 0x1d4f91 : t.userData.base));
  }
}
function initPicking() {
  const tip = $('#tip');
  canvas.addEventListener('pointermove', e => {
    if (!cur?.p || !modelCache[cur.p.slug] || e.buttons) return;
    const b = canvas.getBoundingClientRect();
    ptr.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const m = modelCache[cur.p.slug];
    const hit = !m.root.visible ? null : ray.intersectObjects(m.meshes.filter(o => o.visible), false)
      .find(h => (!m.hidden || !m.hidden.has(h.object.uuid + ':' + h.instanceId)) && !(m.section && h.point.z > 1e-6));
    const key = hit ? hit.object.uuid + ':' + (hit.instanceId ?? '') : null;
    if (key !== hovered?.key) { setTint(hovered, false); hovered = hit ? { o: hit.object, id: hit.instanceId, key } : null; setTint(hovered, true); }
    if (hit) {
      const meta = m.meta && instMeta(hit.object, hit.instanceId);
      tip.innerHTML = meta ? `${esc(meta.name || 'Part')}<small>${esc(m.meta[meta.top]?.name || '')}</small>` : `${txt(cur.p.title)}`;
      if (m.thermal && m.therm) tip.innerHTML += `<small class="tip-temp">≈ ${Math.round(thermSample(m, hit.point, hit.object)).toLocaleString()} °C</small>`;
      if (m.feaField && !FEA_PLAIN.has(hit.object.userData.name)) tip.innerHTML += `<small class="tip-temp">≈ ${feaSample(m, hit)}</small>`;
      const g = gfx.getBoundingClientRect();
      tip.style.left = Math.min(e.clientX - g.left + 14, g.width - 240) + 'px'; tip.style.top = (e.clientY - g.top + 16) + 'px';
      tip.hidden = false;
    } else tip.hidden = true;
  });
  canvas.addEventListener('pointerleave', () => { setTint(hovered, false); hovered = null; $('#tip').hidden = true; });
  canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; $('#tip').hidden = true; });
  canvas.addEventListener('pointerup', e => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 4) return;
    const m = cur?.p && modelCache[cur.p.slug];
    if (!m?.meta || !hovered) return;
    const meta = instMeta(hovered.o, hovered.id);
    if (meta) markInstance(meta.top);
  });
  // Rotate like a CAD program: the model turns about the point under the cursor where the drag starts (or the
  // current centre when starting off the model), so that point stays put on screen. OrbitControls keeps pan and zoom.
  controls.enableRotate = false;
  const UP = new THREE.Vector3(0, 1, 0), down = new Set();
  let orb = null;
  canvas.addEventListener('pointerdown', e => {
    down.add(e.pointerId);
    if (down.size > 1 || (e.pointerType === 'mouse' && e.button !== 0)) { orb = null; return; }
    const m = cur?.p && modelCache[cur.p.slug]; if (!m) return;
    const b = canvas.getBoundingClientRect();
    ptr.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = m.root.visible && ray.intersectObjects(m.meshes.filter(o => o.visible), false)[0];
    orb = { x: e.clientX, y: e.clientY, pivot: hit && !m.focus ? hit.point.clone() : controls.target.clone() };   // focus mode always turns about the focus
    tween = null;
  });
  canvas.addEventListener('pointermove', e => {
    if (!orb || down.size !== 1 || !e.buttons) return;
    const h = Math.max(1, canvas.clientHeight), dx = e.clientX - orb.x, dy = e.clientY - orb.y;
    orb.x = e.clientX; orb.y = e.clientY;
    const turn = (axis, ang) => [camera.position, controls.target].forEach(v => v.sub(orb.pivot).applyAxisAngle(axis, ang).add(orb.pivot));
    turn(UP, -2 * Math.PI * dx / h);
    const off = camera.position.clone().sub(controls.target), phi = off.angleTo(UP);
    const tilt = THREE.MathUtils.clamp(phi - 2 * Math.PI * dy / h, 0.01, Math.PI - 0.01) - phi;   // stop short of straight up/down
    turn(new THREE.Vector3().crossVectors(UP, off).normalize(), tilt);
  });
  const lift = e => { down.delete(e.pointerId); if (!down.size) orb = null; };
  canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
}
function markInstance(i) {
  document.querySelectorAll('#left .fi.sel').forEach(n => n.classList.remove('sel'));
  if (i === null) return;
  const n = document.querySelector(`#left .fi[data-inst="${i}"]`);
  if (n) { n.classList.add('sel'); n.scrollIntoView({ block: 'nearest' }); }
}
// Visibility: hidden subassemblies / parts (by top-level index, and by "top|part name")
function vis(m) { m.hidTops ??= new Set(); m.hidParts ??= new Set(); return m; }
const shown = (m, top, name) => !m.hidTops.has(top) && !m.hidParts.has(top + '|' + name);
function applyVisibility(m) {
  vis(m);
  if (!m.meta) { m.root.visible = !m.hidTops.has('root'); syncEyes(m); return; }
  const im = new THREE.Matrix4(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
  m.hidden = new Set();
  m.root.traverse(o => {
    if (!o.isMesh) return;
    if (o.isInstancedMesh) {
      o.userData.orig ??= Array.from({ length: o.count }, (_, i) => { o.getMatrixAt(i, im); return im.clone(); });
      for (let i = 0; i < o.count; i++) {
        const mt = instMeta(o, i), show = !mt || shown(m, mt.top, mt.name);
        o.setMatrixAt(i, show ? o.userData.orig[i] : zero);
        if (!show) m.hidden.add(o.uuid + ':' + i);
      }
      o.instanceMatrix.needsUpdate = true;
      o.computeBoundingBox(); o.computeBoundingSphere();
    } else {
      const mt = instMeta(o);
      o.visible = !mt || shown(m, mt.top, mt.name);
    }
  });
  applyDisplay();
  syncEyes(m);
}
// Reflect visibility in the list: crossed-out eye + dimmed name for hidden parts
function syncEyes(m) {
  vis(m);
  document.querySelectorAll('#left [data-eye]').forEach(el => {
    const key = el.dataset.eye, [t, ...rest] = key.split('|'), name = rest.join('|');
    const top = t === 'root' ? 'root' : +t;
    const hidden = key.startsWith('sk:') ? !m.sketches?.[+key.slice(3)]?.visible
      : m.hidTops.has(top) || (name && m.hidParts.has(top + '|' + name));
    el.innerHTML = ic(hidden ? 'eyeoff' : 'eye');
    el.title = hidden ? 'Show' : 'Hide'; el.setAttribute('aria-label', el.title);
    el.classList.toggle('off', !!hidden);
    el.closest('.fi')?.classList.toggle('hidden-part', !!hidden);
  });
}
function toggleEye(key) {
  const m = vis(modelCache[cur.p.slug]); if (!m) return;
  if (key.startsWith('sk:')) { const o = m.sketches?.[+key.slice(3)]; if (o) { o.visible = !o.visible; syncEyes(m); } return; }
  const [t, ...rest] = key.split('|'), name = rest.join('|'), top = t === 'root' ? 'root' : +t;
  if (name) { const k = top + '|' + name; m.hidParts.has(k) ? m.hidParts.delete(k) : m.hidParts.add(k); if (!m.hidParts.has(k)) m.hidTops.delete(top); }
  else { m.hidTops.has(top) ? m.hidTops.delete(top) : m.hidTops.add(top); if (!m.hidTops.has(top)) [...m.hidParts].forEach(k => { if (k.startsWith(top + '|')) m.hidParts.delete(k); }); }
  m.isoTop = null;
  markInstance(null);
  applyVisibility(m);
}
function setAllVisible(on) {
  const m = vis(modelCache[cur.p.slug]); if (!m) return;
  m.hidParts.clear(); m.hidTops.clear();
  if (!on) { if (m.meta) m.meta.forEach((_, i) => m.hidTops.add(i)); else m.hidTops.add('root'); }
  m.isoTop = on ? 'all' : null;
  markInstance(on ? 'all' : null);
  applyVisibility(m);
}
// Isolate = hide everything except one subassembly / part (clicking a row, or a folder tab)
function isolate(top) {
  const m = modelCache[cur.p.slug];
  if (!m?.meta) return;
  vis(m); m.hidParts.clear(); m.hidTops.clear();
  if (top !== 'all') m.meta.forEach((_, i) => { if (i !== top) m.hidTops.add(i); });
  m.isoTop = top;
  applyVisibility(m);
  frame(null);
}

// ---- render loop ----
function loop(now) {
  if (!running) return;
  requestAnimationFrame(loop);
  if (tween) {
    const k = Math.min(1, (now - tween.t0) / 600), e = 1 - Math.pow(1 - k, 3);
    // sweep around the target on a sphere (radius, polar, azimuth) so views near top/bottom turn smoothly
    controls.target.lerpVectors(tween.c0, tween.c1, e);
    const s0 = new THREE.Spherical().setFromVector3(tween.p0.clone().sub(tween.c0));
    const s1 = new THREE.Spherical().setFromVector3(tween.p1.clone().sub(tween.c1));
    let dt = (s1.theta - s0.theta) % (2 * Math.PI);
    if (dt > Math.PI) dt -= 2 * Math.PI; else if (dt < -Math.PI) dt += 2 * Math.PI;
    const s = new THREE.Spherical(s0.radius + (s1.radius - s0.radius) * e, s0.phi + (s1.phi - s0.phi) * e, s0.theta + dt * e);
    camera.position.setFromSpherical(s).add(controls.target);
    if (k === 1) tween = null;
  }
  controls.update();
  SK.scale.value = 2 * camera.position.distanceTo(controls.target) * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / Math.max(1, gfx.clientHeight);
  SK.px.value = renderer.getPixelRatio();
  renderer.render(scene, camera);
  cube?.();
}

/* ---------------- Icon rails ---------------- */
function leftRail(t) {
  const b = (attrs, k, title, on = false) => `<button type="button" ${attrs} title="${title}" aria-pressed="${on}">${ic(k)}</button>`;
  const inst = t.kind === 'assembly' || t.kind === 'image';      // picture tabs show the assembly's instance list too
  return b('data-act="toggle-left"', inst ? 'asm' : 'feat', inst ? 'Instance list' : 'Feature list', !$('#workspace').classList.contains('no-left'));
}
function rightRail(t) {
  const b = (k, mode, title) => `<button type="button" data-right="${mode}" title="${title}" aria-pressed="${rightMode === mode}">${ic(k)}</button>`;
  return b('notes', 'notes', 'Notes') + (t.kind === 'assembly' ? b('bom', 'bom', 'Bill of materials') : '');
}
// view-cube arrows: rotate the view in 15° steps
function orbit(dir) {
  if (!controls) return;
  const off = camera.position.clone().sub(controls.target), ang = THREE.MathUtils.degToRad(15);
  if (dir === 'cw' || dir === 'ccw') off.applyAxisAngle(new THREE.Vector3(0, 1, 0), dir === 'ccw' ? -Math.PI / 2 : Math.PI / 2);
  else if (dir === 'left' || dir === 'right') off.applyAxisAngle(new THREE.Vector3(0, 1, 0), dir === 'left' ? -ang : ang);
  else { const axis = new THREE.Vector3().crossVectors(off, camera.up).normalize(); off.applyAxisAngle(axis, dir === 'up' ? -ang : ang); }
  tween = { t0: performance.now(), p0: camera.position.clone(), p1: controls.target.clone().add(off), c0: controls.target.clone(), c1: controls.target.clone() };
}

/* ==================== Tab switching ==================== */
let cur = null;
async function open(t) {
  if (cur !== t && innerWidth <= 820) scrollTo(0, 0);   // phones: the page scrolls, so start each tab at the top
  cur = t;
  if (t.folder) openDir = t.folder; else if (openDir) openDir = null;
  renderTabs();
  {  // bring the active tab into view by scrolling only the tab strip (scrollIntoView also scrolled the whole page on phones)
    const el = document.querySelector(`.tab[data-tab="${t.id}"]`), strip = $('#tabs');
    if (el && strip) {
      const l = el.offsetLeft - strip.offsetLeft, r = l + el.offsetWidth;
      if (l < strip.scrollLeft) strip.scrollLeft = l;
      else if (r > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = r - strip.clientWidth;
    }
  }
  $('#toolbar').innerHTML = toolbar(t);
  document.title = `${t.p.doc} · Anson Ng`;
  const is3D = t.kind === 'part' || t.kind === 'assembly';
  const hasNotes = is3D || t.kind === 'app' || t.kind === 'image';
  const ws = $('#workspace');
  if (rightMode === 'bom' && t.kind !== 'assembly') rightMode = 'notes';
  ws.classList.toggle('no-right', !hasNotes || !rightMode);
  ws.classList.toggle('page-mode', !is3D);
  ws.classList.toggle('app-mode', t.kind === 'app' || t.kind === 'image');
  ws.classList.toggle('no-panel', t.kind === 'app');            // written-up projects (camera pose, dyno): no left column at all
  $('#rails-left').innerHTML = leftRail(t);
  $('#rail-right').innerHTML = rightRail(t);
  $('#page').hidden = is3D;
  $('#cube').hidden = !is3D; $('#cube-ctl').hidden = !is3D;
  canvas.hidden = !is3D;
  $('#tip').hidden = true;
  $('#therm-legend').hidden = true;
  msg('');
  $('#left').classList.remove('open');

  // left panel + content
  if (t.kind === 'image') {
    // same left panel as the assembly; only the highlighted row changes
    $('#left').innerHTML = instancePanel(t.p, modelCache[t.p.slug]?.meta);
    if (modelCache[t.p.slug]?.meta) syncEyes(modelCache[t.p.slug]);
    else getModel(t.p).then(m => {               // opened straight onto a picture: load the parts list in the background
      msg('');
      if (cur === t) { $('#left').innerHTML = instancePanel(t.p, m.meta); syncEyes(m); }
    }).catch(() => msg(''));
    $('#page').innerHTML = imageView(t);
    setRight(rightMode);
  }
  else if (t.kind === 'app') {
    $('#left').innerHTML = '';                 // app pages have no left column (see .no-panel)
    $('#page').innerHTML = appPage(t.p);
    $('#page').scrollTop = 0;
    setRight(rightMode);
    loadRepoStats(t.p);
  }
  running = false;
  if (!is3D) return;

  // 3D tabs
  if (rightMode) setRight(rightMode);
  $('#left').innerHTML = t.kind === 'assembly' ? instancePanel(t.p, modelCache[t.p.slug]?.meta) : featurePanel(t.p);
  if (!init3D()) return;
  stage.clear();
  let m;
  try { m = await getModel(t.p); }
  catch { if (cur === t) msg(`Model not uploaded yet.<small>Export it from your CAD tool as GLB and save it as <code>${esc(t.p.model)}</code>.</small>`); return; }
  if (cur !== t) return;
  msg('');
  stage.add(m.root);
  setEnvironment(Object.hasOwn(t.p, 'look') && !!LOOKS[t.p.look]);
  if (t.kind === 'assembly') {
    $('#left').innerHTML = instancePanel(t.p, m.meta);
    if (rightMode === 'bom') setRight('bom');
  } else if (m.meta && t.kind === 'part') {
    $('#left').innerHTML = featurePanel(t.p, m.meta);
  }
  applyDisplay();
  if (m.section === undefined || t.p.sectionOnly || t.p.noSection) m.section = !!t.p.section && !t.p.noSection;   // section-only models can't be toggled out of it
  applySection(m);
  setFocusControls(m);
  // content.js thermalOn: open with the temperature view on (until the visitor turns it off)
  if (m.thermal === undefined && t.p.thermalOn && t.p.thermal) {
    m.thermal = true;
    try { await loadThermal(m, t.p); } catch { m.thermal = false; }
    if (cur !== t) return;
  }
  if (m.thermal) applyThermal(m);
  if (m.feaField) applyFea(m);
  $('#toolbar').innerHTML = toolbar(t);
  resize();
  frame(m.viewed ? null : 'iso', !m.viewed);
  m.viewed = true;
  syncEyes(m);
  if (t.kind === 'assembly') {
    // folder tabs open the assembly with one subassembly isolated
    const idx = t.iso ? (m.meta || []).findIndex(x => x.name.toLowerCase().startsWith(t.iso.toLowerCase())) : -1;
    const want = idx >= 0 ? idx : 'all';
    if (m.isoTop !== want) isolate(want);
    markInstance(want);
    if (pendingAsm) { const f = pendingAsm; pendingAsm = null; f(); }
  }
  running = true;
  requestAnimationFrame(loop);
}

/* ==================== Events ==================== */
// Work-in-progress projects (content.js "wip": true) can't be opened: clicking one shows a note by the cursor instead
const wipSlug = el => {
  const slug = el.dataset.doc || el.dataset.docLink || (el.getAttribute('href') || '').replace(/^#(doc\/)?/, '').split('/')[0];
  return P.find(p => p.slug === slug)?.wip ? slug : null;
};
function wipTip(x, y) {
  let t = $('#wip-tip');
  if (!t) { t = document.createElement('div'); t.id = 'wip-tip'; t.className = 'wip-tip'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = 'This page is still undergoing changes. Check back later!';
  t.hidden = false;
  const z = parseFloat(getComputedStyle(document.body).zoom) || 1;   // home page is zoomed to 110% on desktop
  const r = t.getBoundingClientRect();
  t.style.left = Math.max(8, Math.min(x + 14, innerWidth - r.width - 8)) / z + 'px';
  t.style.top = Math.max(8, Math.min(y + 16, innerHeight - r.height - 8)) / z + 'px';
  t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(wipTip.timer);
  wipTip.timer = setTimeout(() => t.classList.remove('show'), 2400);
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-doc],[data-doc-link],a[href^="#"]');
  if (!el || !wipSlug(el)) return;
  e.preventDefault(); e.stopPropagation();
  document.querySelectorAll('.menu').forEach(m => m.remove());
  wipTip(e.clientX, e.clientY);
}, true);
document.addEventListener('click', e => {
  const el = e.target.closest('[data-copy-text],[data-dir],[data-fea],[data-fea-cfg],[data-asm-ver],[data-eye],[data-vis],[data-cmd],[data-right],[data-orbit],[data-tab],[data-act],[data-view],[data-display],[data-menu],[data-sec],[data-ntab],[data-step],[data-ver],[data-inst],[data-toggle],[data-expand],[data-go],[data-doc],[data-doc-link],[data-navgroup],[data-dm],[data-sort],[data-type],[data-contact],[data-href],[data-copy]');
  // close menus on any outside click
  if (!e.target.closest('.menu') && !e.target.closest('.toolsearch')) document.querySelectorAll('.menu').forEach(m => m.remove());
  if (!e.target.closest('#tabmenu,#tab-mgr')) $('#tabmenu').hidden = true;
  if (!el) return;
  const d = el.dataset;
  if (d.expand !== undefined || d.toggle !== undefined) {
    const li = el.closest('li'), fi = li.querySelector(':scope > .fi');
    const openNow = li.getAttribute('aria-expanded') !== 'true';
    li.setAttribute('aria-expanded', openNow); fi.setAttribute('aria-expanded', openNow);
    if (li.dataset.fileDir) openFileDirs[openNow ? 'add' : 'delete'](li.dataset.fileDir);
    if (d.expand !== undefined) e.stopPropagation();
    return;
  }
  if (d.dir !== undefined) { openDir = d.dir || null; renderTabs(); return; }
  if (d.tab) {
    if (d.focus) pendingAsm = () => { const m = modelCache[cur.p.slug]; if (m && !m.focus) toggleFocus(); };
    location.hash = d.tab; $('#tabmenu').hidden = true; return;
  }
  if (d.go !== undefined) { e.preventDefault(); const h = d.go === 'projects' ? '' : d.go; if (location.hash.slice(1) === h) route(); else location.hash = h; return; }
  if (d.docLink) { e.preventDefault(); location.hash = 'doc/' + d.docLink; return; }
  if (d.doc) { location.hash = 'doc/' + d.doc; return; }
  if (d.navgroup) { navOpen[d.navgroup] = el.getAttribute('aria-expanded') !== 'true'; el.setAttribute('aria-expanded', navOpen[d.navgroup]); el.nextElementSibling.hidden = !navOpen[d.navgroup]; return; }
  if (d.dm) { dmOpen[d.dm] = !dmOpen[d.dm]; el.setAttribute('aria-expanded', dmOpen[d.dm]); el.nextElementSibling.hidden = !dmOpen[d.dm]; return; }
  if (d.sort) { sortBy = { key: d.sort, dir: sortBy.key === d.sort ? -sortBy.dir : (d.sort === 'modified' ? -1 : 1) }; showDocs(docsView); return; }
  if (d.type) { typeFilter = d.type; showDocs(docsView); return; }
  if (d.contact !== undefined) {
    const host = el.parentElement, had = host.querySelector('.menu');
    document.querySelectorAll('.menu').forEach(m => m.remove());
    if (!had) { host.style.position = 'relative'; host.insertAdjacentHTML('beforeend', `<div class="menu" ${host.classList.contains('top-right') ? 'style="left:auto;right:0"' : ''}>${MENUS.contact()}</div>`); }
    e.stopPropagation(); return;
  }
  if (d.copyText) { navigator.clipboard?.writeText(d.copyText); el.querySelector('span').textContent = 'Email address copied'; e.stopPropagation(); return; }
  if (d.href) {
    if (d.download !== undefined) { const a = document.createElement('a'); a.href = d.href; a.download = 'Anson_Ng_Resume.pdf'; a.click(); }
    else if (d.new !== undefined) window.open(d.href, '_blank', 'noopener'); else location.href = d.href;
    document.querySelectorAll('.menu').forEach(m => m.remove()); return;
  }
  if (d.copy !== undefined) { navigator.clipboard?.writeText(location.href); el.lastChild.textContent = 'Link copied'; e.stopPropagation(); return; }
  if (d.menu) {
    const host = el.parentElement, had = host.querySelector('.menu');
    document.querySelectorAll('.menu').forEach(m => m.remove());
    if (!had) host.insertAdjacentHTML('beforeend', `<div class="menu">${MENUS[d.menu]()}</div>`);
    return;
  }
  if ((d.view || d.vis || d.inst !== undefined) && cur?.kind === 'image') {
    // clicked the assembly tree while looking at a picture: open the assembly, then do it there
    const v = d.view, vis = d.vis, inst = d.inst;
    pendingAsm = () => v ? frame(v) : vis ? setAllVisible(vis === 'show') : inst !== 'all' && (isolate(+inst), markInstance(+inst));
    location.hash = `doc/${cur.p.slug}/asm`;
    return;
  }
  if (d.view) { frame(d.view); return; }
  if (d.display) { display = d.display; applyDisplay(); $('#toolbar').innerHTML = toolbar(cur); return; }
  if (d.sec !== undefined) {
    if (rightMode !== 'notes') setRight('notes');
    document.querySelectorAll('#left .fi.sel').forEach(n => n.classList.remove('sel')); el.classList.add('sel');
    jumpSec(d.sec);
    $('#left').classList.remove('open');
    return;
  }
  if (d.step !== undefined) {
    document.querySelectorAll('#left .fi.sel').forEach(n => n.classList.remove('sel')); el.classList.add('sel');
    const s = $('#step-' + d.step);
    if (s) { s.scrollIntoView({ behavior: 'smooth', block: 'center' }); s.classList.add('flash'); setTimeout(() => s.classList.remove('flash'), 1200); }
    $('#left').classList.remove('open');
    return;
  }
  if (d.ver) {
    document.querySelectorAll('#left .fi.sel').forEach(n => n.classList.remove('sel')); el.classList.add('sel');
    $('#ver-' + d.ver)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('#left').classList.remove('open');
    return;
  }
  if (d.eye !== undefined) { toggleEye(d.eye); return; }
  if (d.vis) { setAllVisible(d.vis === 'show'); return; }
  if (d.inst !== undefined) {
    const top = d.inst === 'all' ? 'all' : +d.inst;
    const already = el.classList.contains('sel') && top !== 'all';
    isolate(already ? 'all' : top);
    markInstance(already ? 'all' : top);
    return;
  }
  if (d.act === 'fit') return frame(null);
  if (d.act === 'notes') return setRight(rightMode === 'notes' ? null : 'notes');
  if (d.right) return setRight(rightMode === d.right ? null : d.right);
  if (d.act === 'collapse-all') { document.querySelectorAll('#left li[aria-expanded="true"]').forEach(li => { li.setAttribute('aria-expanded', 'false'); li.querySelector(':scope > .fi')?.setAttribute('aria-expanded', 'false'); }); return; }
  if (d.act === 'section') return toggleSection();
  if (d.act === 'focus') return toggleFocus();
  if (d.act === 'thermal') return toggleThermal();
  if (d.act === 'img-zoom') { $('.imgview')?.classList.toggle('actual'); return; }
  if (d.act === 'toggle-left') {
    const open = !$('#workspace').classList.toggle('no-left');
    document.querySelectorAll('[data-act="toggle-left"]').forEach(b => b.setAttribute('aria-pressed', open));
    setTimeout(resize, 0); return;
  }
  if (d.cmd !== undefined) { const c = toolResults[+d.cmd]; document.querySelectorAll('.menu').forEach(m => m.remove()); if ($('#toolsearch')) $('#toolsearch').value = ''; c?.[2](); return; }
  if (d.orbit) return orbit(d.orbit);
  if (d.fea) return toggleFea(d.fea);
  if (d.feaCfg !== undefined) return setFeaCfg(+d.feaCfg);
  if (d.ntab !== undefined) return setNoteTab(+d.ntab);
  if (d.asmVer !== undefined) return setVer(+d.asmVer);
});
function setRight(mode) {
  rightMode = mode;
  const ok = cur && (cur.kind === 'part' || cur.kind === 'assembly' || cur.kind === 'app' || cur.kind === 'image');
  $('#workspace').classList.toggle('no-right', !ok || !mode);
  if (ok && mode) {
    $('#right-title').textContent = mode === 'bom' ? 'Bill of materials' : 'Notes';
    $('#notes').innerHTML = mode === 'bom' ? bom(cur.p) : notes(cur.p);
    initCarousels($('#notes'));
  }
  document.querySelectorAll('[data-right]').forEach(b => b.setAttribute('aria-pressed', b.dataset.right === mode));
  setTimeout(resize, 0);
}
function setNoteTab(i) {
  noteTab[cur.p.coverSlug || cur.p.slug] = i;
  if (rightMode !== 'notes') return setRight('notes');
  $('#notes').innerHTML = notes(cur.p);
  initCarousels($('#notes'));
  $('#notes').scrollTop = 0;
}
// ---- photo carousel in the notes: one photo at a time with its caption, looping forever ----
// The track holds [last, ...photos, first]; after sliding onto a copy it jumps to the real photo with no animation.
function initCarousels(root) {
  root.querySelectorAll('.ncar:not([data-ready])').forEach(car => {
    car.dataset.ready = '1';
    const track = car.querySelector('.ncar-track'), slides = [...track.children], n = slides.length;
    if (n < 2) return;
    track.prepend(slides[n - 1].cloneNode(true)); track.append(slides[0].cloneNode(true));
    [track.firstElementChild, track.lastElementChild].forEach(c => { c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('a').forEach(a => a.tabIndex = -1); });
    car.insertAdjacentHTML('beforeend', `<button type="button" class="ncar-btn prev" aria-label="Previous photo">‹</button>
      <button type="button" class="ncar-btn next" aria-label="Next photo">›</button>
      <div class="ncar-dots">${slides.map((_, i) => `<button type="button" aria-label="Photo ${i + 1}"></button>`).join('')}</div>`);
    const dots = [...car.querySelectorAll('.ncar-dots button')];
    let idx = 1, busy = false;
    const place = anim => { track.style.transition = anim ? 'transform .45s ease' : 'none'; track.style.transform = `translateX(${-idx * 100}%)`; };
    const mark = () => dots.forEach((d, i) => d.setAttribute('aria-current', i === (idx - 1 + n) % n));
    const settle = () => {
      if (!busy) return;
      if (idx === 0) idx = n; else if (idx === n + 1) idx = 1;
      place(false); busy = false;
    };
    const go = i => { if (busy) return; busy = true; idx = i; place(true); mark(); setTimeout(settle, 600); };   // the timer covers a hidden panel, where transitionend never fires
    track.addEventListener('transitionend', e => { if (e.target === track) settle(); });
    car.querySelector('.prev').onclick = () => go(idx - 1);
    car.querySelector('.next').onclick = () => go(idx + 1);
    dots.forEach((d, i) => d.onclick = () => go(i + 1));
    let x0 = null;                                        // swipe on touch screens
    track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    track.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1)); });
    let hold = false;                                     // auto-advance, paused while the pointer or focus is on it
    car.addEventListener('pointerenter', () => hold = true); car.addEventListener('pointerleave', () => hold = false);
    car.addEventListener('focusin', () => hold = true); car.addEventListener('focusout', () => hold = false);
    const timer = setInterval(() => { if (!car.isConnected) return clearInterval(timer); if (!hold && !document.hidden) go(idx + 1); }, 4500);
    place(false); mark();
  });
}
function jumpSec(i) {
  if (cur?.p?.sections?.length) { setNoteTab(+i); return; }
  const h = $('#sec-' + i);
  if (h) { h.scrollIntoView({ behavior: 'smooth', block: 'start' }); h.classList.add('flash'); setTimeout(() => h.classList.remove('flash'), 1200); }
}
$('#right-close').addEventListener('click', () => setRight(null));
$('#left-open').addEventListener('click', e => { e.stopPropagation(); $('#left').classList.add('open'); });
gfx.addEventListener('pointerdown', e => { if (!e.target.closest('#left-open')) $('#left').classList.remove('open'); });
$('#tab-mgr').addEventListener('click', () => { $('#tabmenu').hidden = !$('#tabmenu').hidden; });
$('#tabs').addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { $('#tabs').scrollLeft += e.deltaY; } }, { passive: true });

document.addEventListener('focusin', e => { if (e.target.id === 'toolsearch') showToolResults(e.target.value); });
addEventListener('keydown', e => {
  if (document.body.classList.contains('mode-ws') && e.altKey && (e.key === 'c' || e.key === 'C' || e.code === 'KeyC')) { e.preventDefault(); $('#toolsearch')?.focus(); return; }
  if (e.target.id === 'toolsearch') {
    if (e.key === 'Enter') { e.preventDefault(); const c = toolResults[0]; document.querySelectorAll('.menu').forEach(m => m.remove()); e.target.value = ''; e.target.blur(); c?.[2](); }
    if (e.key === 'Escape') { document.querySelectorAll('.menu').forEach(m => m.remove()); e.target.blur(); }
    return;
  }
  if (e.target.closest('input,textarea') || !cur || !(cur.kind === 'part' || cur.kind === 'assembly')) return;
  if (e.key === 'f' || e.key === 'F') frame(null);
});
addEventListener('hashchange', route);
// search box + keyboard opening of rows
document.addEventListener('input', e => {
  if (e.target.matches?.('[data-fea-scale]')) { setFeaScale(e.target.value); return; }
  if (e.target.id === 'toolsearch') { showToolResults(e.target.value); return; }
  if (e.target.classList.contains('ffilter')) {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('#left .panel-scroll li').forEach(li => {
      const hit = !q || li.textContent.toLowerCase().includes(q);
      li.style.display = hit ? '' : 'none';
      if (q && hit && li.hasAttribute('aria-expanded')) li.setAttribute('aria-expanded', 'true');
    });
    return;
  } if (e.target.id === 'q') { query = e.target.value.trim(); if (docsView === 'projects' || docsView === 'recent' || docsView.includes('/')) refreshRows(); else { location.hash = ''; } } });
document.addEventListener('keydown', e => {
  const r = e.target.closest?.('tr[data-doc]'); if (!r || e.key !== 'Enter') return;
  if (wipSlug(r)) { const b = r.getBoundingClientRect(); wipTip(b.left + 40, b.top + b.height / 2); return; }
  location.hash = 'doc/' + r.dataset.doc;
});

/* ==================== Start ==================== */
route();
// first visit: the loading screen is already up from the HTML; opening a document set its own timer
if (!showLoader.timer) showLoader('Loading documents...', 350 + Math.random() * 200, false);
document.addEventListener('click', e => { const im = e.target.closest('.imgview img'); if (im) im.parentElement.classList.toggle('actual'); });
// keyboard: rows and eyes that are <div>/<span role="button"> respond to Enter / Space
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[role="button"]')) { e.preventDefault(); e.target.click(); } });

// ---- phones: the notes sit under the 3D view; this button jumps to them ----
$('#notes-jump')?.addEventListener('click', () => $('#right')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));

// ---- photo viewer: step screenshots open large in the foreground instead of a new tab ----
function openLightbox(src, cap) {
  closeLightbox();
  const box = document.createElement('div');
  box.className = 'lightbox'; box.id = 'lightbox';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', cap || 'Image');
  box.innerHTML = `<button type="button" class="lb-x" aria-label="Close">×</button>
    <figure><img src="${src}" alt="${esc(cap || '')}">${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  document.body.appendChild(box);
  box.querySelector('.lb-x').focus();
}
function closeLightbox() { $('#lightbox')?.remove(); }
document.addEventListener('click', e => {
  const a = e.target.closest('.step-shots a, .frc-gallery a, .nfig a');
  if (a) { e.preventDefault(); e.stopPropagation(); const im = a.querySelector('img'); openLightbox(a.getAttribute('href'), im?.alt); return; }
  const lb = e.target.closest('#lightbox');
  if (lb && !e.target.closest('img')) closeLightbox();
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#lightbox')) closeLightbox(); });
