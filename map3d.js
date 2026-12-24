// The map in 3D (23 Dec; docs/superpowers/specs/2026-12-23-map-3d-design.md).
// Counties are lit blocks raised by zone. app.js decides every colour and
// height; this file only draws them, and calls back with the county a hover
// or a click landed on, so the caption and the place pick are the flat map's
// own. Loaded with import() the first time someone presses 3D.
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight,
  Shape, Path, Vector2, Vector3, Spherical, ExtrudeGeometry, BufferGeometry, BufferAttribute,
  Mesh, MeshLambertMaterial, LineSegments, LineBasicMaterial, Raycaster, Color, TOUCH, OrbitControls
} from "./three-map.min.js?v=d22472d844";

// The flat map's drawing is 975 by 610; its middle sits at the scene's middle.
const MID_X = 450, MID_Y = 310;
// The tallest block, and the slab a county with no zone lies as.
const MAXH = 46, FLAT = 0.6;
// Walls a little darker than tops, so each block reads as one.
const WALL = 0.78;
const RISE_MS = 550;
// A pointer that moves this far is a drag, not a click or tap.
const TAP_PX = 6;
// The canvas keeps the map's wide shape at any width (height below), so one
// camera place frames it everywhere. (23 Dec: a scaling for narrow screens was
// tried; with this shape it never applied, and on a box still hidden while it
// built it multiplied by width 0 and left a blank view.)
const HOME = new Vector3(-45, 800, 1060), HOME_TARGET = new Vector3(-45, 0, 40);

const toScene = ([x, y]) => new Vector2(x - MID_X, -(y - MID_Y));
// A ring repeats its first point at the end; the triangulation wants it once
// (23 Dec: the repeat made the library's triangulation throw on the first try).
function ringPoints(ring) {
  const pts = ring.slice(), a = pts[0], z = pts[pts.length - 1];
  if (pts.length > 1 && a[0] === z[0] && a[1] === z[1]) pts.pop();
  return pts.map(toScene);
}

// features[i]: county i in the flat map's order, { polys: [[outer, ...holes], ...] }
// with rings in the flat map's drawing. hooks: { hover(i), pick(i) }.
export function mount(box, features, hooks) {
  // The map's own wide shape at any width; on a phone a taller box only added
  // empty space above and below it (23 Dec).
  const width = () => box.clientWidth, height = () => Math.max(200, Math.round(box.clientWidth * 0.62));
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width(), height());
  const canvas = renderer.domElement;
  canvas.setAttribute("role", "img");
  box.replaceChildren(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, width() / height(), 1, 5000);
  camera.position.copy(HOME);
  scene.add(new HemisphereLight(0xffffff, 0x445566, 1.6));
  const sun = new DirectionalLight(0xffffff, 1.6);
  sun.position.set(-300, 600, 400);
  scene.add(sun);

  // One merged shape: every county raised to height 1. "top" marks the
  // vertices that move when heights change; "owner" is the county each is in,
  // which is also how a hit finds its county.
  const parts = [], owners = [];
  let failed = 0;
  features.forEach((f, i) => {
    const shapes = f.polys.filter(p => p[0] && p[0].length > 3).map(([outer, ...holes]) => {
      const s = new Shape(ringPoints(outer));
      for (const hole of holes) if (hole.length > 3) s.holes.push(new Path(ringPoints(hole)));
      return s;
    });
    if (!shapes.length) return;
    try {
      const g = new ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false, curveSegments: 1 });
      g.rotateX(-Math.PI / 2); // the map lies on the ground and blocks rise up
      parts.push(g); owners.push(i);
    } catch (e) {
      failed++;
    }
  });
  if (failed) console.warn(`3D map: ${failed} of ${features.length} counties could not be drawn`);
  let n = 0;
  for (const g of parts) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
  const top = new Uint8Array(n), own = new Uint16Array(n);
  let at = 0;
  parts.forEach((g, k) => {
    const p = g.attributes.position.array, count = g.attributes.position.count;
    pos.set(p, at * 3); nor.set(g.attributes.normal.array, at * 3);
    for (let v = 0; v < count; v++) { top[at + v] = p[v * 3 + 1] > 0.5 ? 1 : 0; own[at + v] = owners[k]; }
    at += count;
    g.dispose();
  });
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  geo.setAttribute("normal", new BufferAttribute(nor, 3));
  geo.setAttribute("color", new BufferAttribute(col, 3));
  const mesh = new Mesh(geo, new MeshLambertMaterial({ vertexColors: true }));
  scene.add(mesh);

  // Your place: its outline drawn along its blocks' tops.
  const lineGeo = new BufferGeometry();
  const line = new LineSegments(lineGeo, new LineBasicMaterial({ color: 0xffffff }));
  line.visible = false;
  scene.add(line);
  let outlineOf = [];

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI * 0.46; // never below the ground
  controls.minDistance = 180; controls.maxDistance = 3000;
  controls.target.copy(HOME_TARGET);
  // One finger scrolls the page, so the map never traps someone scrolling
  // past it; two fingers turn and zoom. OrbitControls sets touch-action to
  // none, which would stop the page scrolling, so it is set back here.
  controls.touches = { ONE: -1, TWO: TOUCH.DOLLY_ROTATE };
  canvas.style.touchAction = "pan-y";
  // pan-y lets two fingers scroll too, which would take a two-finger tilt as a
  // scroll (branch review, 23 Dec); with two fingers down the page stays put.
  const twoFingers = e => { if (e.touches.length > 1) e.preventDefault(); };
  canvas.addEventListener("touchstart", twoFingers, { passive: false });
  canvas.addEventListener("touchmove", twoFingers, { passive: false });

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let from = new Float32Array(features.length), to = new Float32Array(features.length).fill(FLAT), t0 = 0;
  const heights = new Float32Array(features.length).fill(1);
  function applyHeights(k) {
    for (let c = 0; c < heights.length; c++) heights[c] = from[c] + (to[c] - from[c]) * k;
    for (let v = 0; v < n; v++) if (top[v]) pos[v * 3 + 1] = heights[own[v]];
    geo.attributes.position.needsUpdate = true;
    geo.computeBoundingSphere();
    placeOutline();
  }
  function placeOutline() {
    let h = 0;
    for (const i of outlineOf) h = Math.max(h, heights[i]);
    line.position.y = h + 0.3;
  }

  const shade = new Color();
  function restyle(styles) {
    for (let v = 0; v < n; v++) {
      shade.setStyle(styles[own[v]].color);
      const k = top[v] && nor[v * 3 + 1] > 0.9 ? 1 : WALL;
      col[v * 3] = shade.r * k; col[v * 3 + 1] = shade.g * k; col[v * 3 + 2] = shade.b * k;
    }
    geo.attributes.color.needsUpdate = true;
    from = Float32Array.from(heights);
    to = Float32Array.from(styles, s => s.height == null ? FLAT : FLAT + s.height * MAXH);
    if (still) { t0 = 0; applyHeights(1); } else t0 = performance.now();
  }

  function outline(rings, members, color) {
    outlineOf = members;
    const segs = [];
    for (const ring of rings) {
      const pts = ring.map(toScene);
      for (let i = 1; i < pts.length; i++) segs.push(pts[i - 1].x, 0, -pts[i - 1].y, pts[i].x, 0, -pts[i].y);
    }
    lineGeo.setAttribute("position", new BufferAttribute(new Float32Array(segs), 3));
    line.material.color.setStyle(color);
    line.visible = segs.length > 0;
    placeOutline();
  }

  const offset = new Vector3(), sph = new Spherical();
  function turn(degrees) {
    offset.copy(camera.position).sub(controls.target);
    sph.setFromVector3(offset);
    sph.theta += degrees * Math.PI / 180;
    offset.setFromSpherical(sph);
    camera.position.copy(controls.target).add(offset);
  }
  function zoom(factor) {
    offset.copy(camera.position).sub(controls.target);
    const d = Math.min(controls.maxDistance, Math.max(controls.minDistance, offset.length() * factor));
    camera.position.copy(controls.target).add(offset.setLength(d));
  }
  function reset() {
    controls.target.copy(HOME_TARGET);
    camera.position.copy(HOME);
  }

  const ray = new Raycaster(), ptr = new Vector2();
  // A tap is one pointer, the main button, moved under TAP_PX. A second finger
  // cancels it, so a pinch can't pick a place; a right-click doesn't pick, as on
  // the flat map (branch review, 23 Dec).
  const pointers = new Set();
  let tap = null, lastHover = -1;
  function countyAt(e) {
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObject(mesh)[0];
    return hit ? own[hit.face.a] : -1;
  }
  canvas.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || e.buttons) return;
    const i = countyAt(e);
    if (i >= 0 && i !== lastHover) { lastHover = i; hooks.hover(i); }
  });
  canvas.addEventListener("pointerdown", e => {
    pointers.add(e.pointerId);
    tap = pointers.size === 1 && e.button === 0 ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
  });
  canvas.addEventListener("pointercancel", e => { pointers.delete(e.pointerId); tap = null; });
  canvas.addEventListener("pointerup", e => {
    pointers.delete(e.pointerId);
    if (tap && tap.id === e.pointerId && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < TAP_PX) {
      const i = countyAt(e);
      if (i >= 0) hooks.pick(i);
    }
    if (!pointers.size || (tap && tap.id === e.pointerId)) tap = null;
  });

  new ResizeObserver(() => {
    renderer.setSize(width(), height());
    camera.aspect = width() / height();
    camera.updateProjectionMatrix();
  }).observe(box);
  function frame(now) {
    if (t0) {
      const k = Math.min(1, (now - t0) / RISE_MS);
      applyHeights(1 - (1 - k) ** 3); // ease out
      if (k >= 1) t0 = 0;
    }
    controls.update();
    renderer.render(scene, camera);
  }
  // It draws only while it's open and on screen (branch review, 23 Dec: it drew
  // every frame after a switch back to Flat, or with the map scrolled away).
  let wanted = true, seen = true;
  const sync = () => renderer.setAnimationLoop(wanted && seen ? frame : null);
  new IntersectionObserver(entries => { seen = entries[entries.length - 1].isIntersecting; sync(); }).observe(canvas);
  sync();
  applyHeights(1);

  return {
    restyle, outline, turn, zoom, reset,
    pause() { wanted = false; sync(); },
    resume() { wanted = true; sync(); },
    label(text) { canvas.setAttribute("aria-label", text); }
  };
}
