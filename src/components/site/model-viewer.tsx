"use client";

import * as React from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import MODELS from "@/lib/models.json";

/* The app's own built-in 3D models (Resources/models.json, the same file
 * the Mac and Windows apps read), built here with three.js the way
 * WhiteboardModel3D.swift builds them with SceneKit: same shapes, same
 * palette, same camera, same exploded view and labels. */

type Shape = {
  s: string;
  p?: number[];
  rot?: number[];
  scale?: number[];
  r?: number;
  r2?: number;
  h?: number;
  size?: number[];
  round?: number;
  tube?: number;
  points?: number[][];
  profile?: number[][];
  sweep?: number;
  outline?: number[][];
  depth?: number;
};
type Part = { id: string; en: string; fa: string; color: string; shell?: boolean; at?: number[]; shapes: Shape[] };
export type ModelSpec = { en: string; yaw: number; pitch: number; parts: Part[] };

export const MODEL_LIBRARY = MODELS as unknown as Record<string, ModelSpec>;

const PALETTE: Record<string, string> = {
  red: "#D9534A", rose: "#E88A80", blue: "#4A7FC9", sky: "#8CC5E8", green: "#4E9A5A", pcb: "#2E7D4F", yellow: "#EFC94C",
  gold: "#D9A93A", orange: "#E58A2F", rust: "#B5533C", purple: "#8A6CD8", cream: "#F2E6C9", white: "#F4F4F2", gray: "#9A9A96",
  silver: "#C4C7CC", steel: "#9BA6B2", metal: "#8B8F96", graphite: "#55585E", dark: "#2F3136", copper: "#C97B4A", glass: "#8FC7E8",
};

const v3 = (a?: number[], d = 0) => new THREE.Vector3(a?.[0] ?? d, a?.[1] ?? d, a?.[2] ?? d);
const size = (n: number | undefined, d: number) => Math.max(0.0005, Math.min(1000, Math.abs(n ?? d)));

function shapeGeometry(sh: Shape): THREE.BufferGeometry | null {
  let g: THREE.BufferGeometry | null = null;
  switch (sh.s) {
    case "sphere":
      g = new THREE.SphereGeometry(size(sh.r, 1), 28, 16);
      break;
    case "box": {
      if (sh.size?.length !== 3) return null;
      const [x, y, z] = sh.size.map((n) => size(n, 1));
      const round = Math.max(0, Math.min(sh.round ?? 0, Math.min(x, y, z) / 2));
      g = round > 0 ? new RoundedBoxGeometry(x, y, z, 3, round) : new THREE.BoxGeometry(x, y, z);
      break;
    }
    case "cylinder": {
      const r = size(sh.r, 1);
      g = new THREE.CylinderGeometry(Math.abs(sh.r2 ?? r), r, size(sh.h, 1), 36);
      break;
    }
    case "torus":
      // the app's ring lies flat (around the vertical axis)
      g = new THREE.TorusGeometry(size(sh.r, 1), size(sh.tube, 0.1), 12, 72).rotateX(Math.PI / 2);
      break;
    case "tube": {
      const pts = (sh.points ?? []).filter((p) => p.length === 3).slice(0, 64).map((p) => v3(p));
      if (pts.length < 2) return null;
      const r = size(sh.r, 0.1);
      const curve = pts.length === 2 ? new THREE.LineCurve3(pts[0], pts[1]) : new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
      const parts: THREE.BufferGeometry[] = [new THREE.TubeGeometry(curve, Math.max(1, (pts.length - 1) * 8), r, 14, false)];
      for (const end of [pts[0], pts[pts.length - 1]]) parts.push(new THREE.SphereGeometry(r, 14, 10).translate(end.x, end.y, end.z));
      g = mergeGeometries(parts.map((p) => p.toNonIndexed()));
      break;
    }
    case "lathe": {
      const prof = (sh.profile ?? []).filter((p) => p.length === 2).slice(0, 64).map(([x, y]) => new THREE.Vector2(x, y));
      if (prof.length < 2) return null;
      const sweep = (Math.max(1, Math.min(360, sh.sweep ?? 360)) * Math.PI) / 180;
      // the app sweeps from +x towards +z
      g = new THREE.LatheGeometry(prof, Math.max(6, Math.round((44 * sweep) / (2 * Math.PI))), Math.PI / 2 - sweep, sweep);
      break;
    }
    case "extrude": {
      const out = (sh.outline ?? []).filter((p) => p.length === 2).slice(0, 64);
      if (out.length < 3) return null;
      const depth = size(sh.depth, 0.2);
      const shape = new THREE.Shape(out.map(([x, y]) => new THREE.Vector2(x, y)));
      g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2);
      break;
    }
    default:
      return null;
  }
  // scale, then rotate x→y→z (degrees), then move — same order as the app
  const m = new THREE.Matrix4().compose(
    v3(sh.p),
    new THREE.Quaternion().setFromEuler(
      new THREE.Euler(...((sh.rot ?? [0, 0, 0]).map((d) => (d * Math.PI) / 180) as [number, number, number]), "ZYX")
    ),
    sh.scale?.length === 3 ? v3(sh.scale) : new THREE.Vector3(1, 1, 1)
  );
  return g.applyMatrix4(m);
}

type Built = {
  group: THREE.Group;
  nodes: Map<string, THREE.Mesh>;
  anchors: Map<string, THREE.Object3D>;
  dirs: Map<string, THREE.Vector3>;
};

function buildModel(spec: ModelSpec): Built {
  const geos: { part: Part; geo: THREE.BufferGeometry }[] = [];
  for (const part of spec.parts) {
    const list = part.shapes.map(shapeGeometry).filter(Boolean) as THREE.BufferGeometry[];
    if (!list.length) continue;
    const geo = mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => {
      // merge needs matching attributes
      if (g.hasAttribute("uv")) g.deleteAttribute("uv");
      return g;
    }));
    if (geo) geos.push({ part, geo });
  }
  // fit everything into a sphere of radius ~1, centred
  const box = new THREE.Box3();
  geos.forEach(({ geo }) => {
    geo.computeBoundingBox();
    box.union(geo.boundingBox!);
  });
  const center = box.getCenter(new THREE.Vector3());
  const scale = 1 / Math.max(box.getSize(new THREE.Vector3()).length() / 2, 0.0001);

  const group = new THREE.Group();
  const nodes = new Map<string, THREE.Mesh>();
  const anchors = new Map<string, THREE.Object3D>();
  const dirs = new Map<string, THREE.Vector3>();
  for (const { part, geo } of geos) {
    geo.translate(-center.x, -center.y, -center.z).scale(scale, scale, scale);
    geo.computeVertexNormals();
    geo.computeBoundingBox();
    const centroid = geo.boundingBox!.getCenter(new THREE.Vector3());
    const hex = PALETTE[part.color] ?? (part.color.startsWith("#") ? part.color : PALETTE.gray);
    const shell = part.shell || part.color === "glass";
    const mat = new THREE.MeshStandardMaterial({
      color: hex,
      roughness: 0.5,
      metalness: ["silver", "steel", "metal", "gold", "copper"].includes(part.color) ? 0.35 : 0.05,
      transparent: shell,
      opacity: part.shell ? 0.26 : part.color === "glass" ? 0.62 : 1,
      depthWrite: !shell,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = part.id;
    if (shell) mesh.renderOrder = 10;
    group.add(mesh);
    nodes.set(part.id, mesh);

    const anchor = new THREE.Object3D();
    anchor.position.copy(part.at ? v3(part.at).sub(center).multiplyScalar(scale) : centroid);
    mesh.add(anchor);
    anchors.set(part.id, anchor);
    dirs.set(part.id, centroid.length() > 0.02 ? centroid.clone().normalize() : new THREE.Vector3());
  }
  return { group, nodes, anchors, dirs };
}

export type ViewerHandle = { explode: (on: boolean) => void; reset: () => void };

/* The canvas plus HTML labels that follow their parts. */
export const ModelCanvas = React.forwardRef<
  ViewerHandle,
  { modelId: string; lang: "en" | "fa"; selected: string | null; onSelect: (id: string | null) => void; showLabels: boolean; mini?: boolean }
>(function ModelCanvas({ modelId, lang, selected, onSelect, showLabels, mini = false }, ref) {
  const host = React.useRef<HTMLDivElement>(null);
  const labelsRef = React.useRef<HTMLDivElement>(null);
  const state = React.useRef<{
    built?: Built;
    explode: number;
    target: number;
    controls?: OrbitControls;
    camera?: THREE.PerspectiveCamera;
    home?: THREE.Vector3;
    selected: string | null;
  }>({ explode: 0, target: 0, selected: null });
  const onSelectRef = React.useRef(onSelect);
  onSelectRef.current = onSelect;

  React.useImperativeHandle(ref, () => ({
    explode: (on) => {
      state.current.target = on ? 0.34 : 0;
    },
    reset: () => {
      const s = state.current;
      if (s.camera && s.home && s.controls) {
        s.camera.position.copy(s.home);
        s.controls.target.set(0, 0, 0);
        s.controls.update();
      }
      s.target = 0;
    },
  }));

  // highlight the selected part, dim the rest
  React.useEffect(() => {
    state.current.selected = selected;
    state.current.built?.nodes.forEach((mesh, id) => {
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissive.set(id === selected ? "#3a3a3a" : "#000000");
      const base = mat.userData.baseOpacity ?? (mat.userData.baseOpacity = mat.opacity);
      const dim = selected && id !== selected;
      mat.transparent = dim || base < 1;
      mat.opacity = dim ? Math.min(base, 0.35) : base;
      mat.needsUpdate = true;
    });
  }, [selected]);

  React.useEffect(() => {
    const el = host.current;
    const labelsEl = labelsRef.current;
    const spec = MODEL_LIBRARY[modelId];
    if (!el || !labelsEl || !spec) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = "none";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
    const d = 1.05 / Math.sin((14 * Math.PI) / 180);
    const yaw = (spec.yaw * Math.PI) / 180;
    const pitch = (spec.pitch * Math.PI) / 180;
    camera.position.set(Math.sin(-yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, Math.cos(-yaw) * Math.cos(pitch) * d);
    if (mini) camera.position.multiplyScalar(0.8); // small windows: fill the frame
    camera.lookAt(0, 0, 0);
    const home = camera.position.clone();

    // key light rides with the camera, like the app
    const key = new THREE.DirectionalLight("#ffffff", 2.2);
    key.position.set(-1.2, 2, 3);
    camera.add(key);
    scene.add(camera);
    scene.add(new THREE.AmbientLight("#ffffff", 1.25));
    scene.add(new THREE.HemisphereLight("#ffffff", "#c8cbd4", 0.6));

    const built = buildModel(spec);
    scene.add(built.group);
    built.group.rotation.y = -0.7; // the app's entrance turn
    state.current = { ...state.current, built, camera, home, explode: 0, target: 0 };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false; // never steal the page's scroll wheel
    controls.minDistance = mini ? 1.6 : 2.2;
    controls.maxDistance = 8;
    controls.autoRotate = true;
    controls.autoRotateSpeed = mini ? 2.4 : 0.8;
    state.current.controls = controls;
    controls.addEventListener("start", () => (controls.autoRotate = false));

    // labels: one pill per part, positioned every frame
    labelsEl.innerHTML = "";
    const pills = new Map<string, HTMLButtonElement>();
    for (const part of spec.parts) {
      if (!built.anchors.has(part.id)) continue;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bb-3d-label";
      b.textContent = lang === "fa" ? part.fa : part.en;
      b.onclick = () => onSelectRef.current(state.current.selected === part.id ? null : part.id);
      labelsEl.appendChild(b);
      pills.set(part.id, b);
    }

    // click a part to select it
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let down = { x: 0, y: 0 };
    const onDown = (e: PointerEvent) => (down = { x: e.clientX, y: e.clientY });
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
      const r = renderer.domElement.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects([...built.nodes.values()], false)[0];
      const id = hit ? hit.object.name : null;
      onSelectRef.current(id && id === state.current.selected ? null : id);
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // only animate while on screen
    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    const tmp = new THREE.Vector3();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const s = state.current;
      built.group.rotation.y += (0 - built.group.rotation.y) * 0.04;
      s.explode += (s.target - s.explode) * 0.12;
      built.nodes.forEach((mesh, id) => mesh.position.copy(built.dirs.get(id)!).multiplyScalar(s.explode));
      controls.update();
      renderer.render(scene, camera);

      const w = el.clientWidth;
      const h = el.clientHeight;
      built.anchors.forEach((anchor, id) => {
        const pill = pills.get(id);
        if (!pill) return;
        anchor.getWorldPosition(tmp);
        const facing = tmp.clone().sub(camera.position).dot(tmp.clone().normalize()) < 0.4;
        tmp.project(camera);
        pill.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px) translate(-50%, -50%)`;
        pill.dataset.on = String(id === s.selected);
        pill.style.opacity = s.selected ? (id === s.selected ? "1" : "0.25") : facing ? "1" : "0.45";
      });
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      built.nodes.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
      labelsEl.innerHTML = "";
    };
  }, [modelId, lang, mini]);

  return (
    <div className="relative h-full w-full">
      <div ref={host} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
      <div ref={labelsRef} className={showLabels ? "pointer-events-none absolute inset-0" : "hidden"} />
    </div>
  );
});
