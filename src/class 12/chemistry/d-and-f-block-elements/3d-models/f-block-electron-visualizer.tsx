"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Pause, Play } from "lucide-react";
import {
  SolutionsModelShell,
  disposeObject,
} from "../../solutions/3d-models/model-ui";

type FElementKey =
  | "Ce"
  | "Pr"
  | "Nd"
  | "Pm"
  | "Sm"
  | "Eu"
  | "Gd"
  | "Tb"
  | "Dy"
  | "Ho"
  | "Er"
  | "Tm"
  | "Yb"
  | "Lu"
  | "Th"
  | "Pa"
  | "U"
  | "Np"
  | "Pu"
  | "Am"
  | "Cm"
  | "Bk"
  | "Cf"
  | "Es"
  | "Fm"
  | "Md"
  | "No"
  | "Lr";

interface FElementInfo {
  name: string;
  mass: number;
  z: number;
  period: 6 | 7;
  series: "Lanthanoid" | "Actinoid";
  sh: number[];
  cfg: string;
}

const F_ELEMENT_DATA: Record<FElementKey, FElementInfo> = {
  // 4f Series (Lanthanoids, Period 6)
  Ce: { name: "Cerium", mass: 140, z: 58, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 19, 9, 2], cfg: "[Xe] 4f¹ 5d¹ 6s²" },
  Pr: { name: "Praseodymium", mass: 141, z: 59, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 21, 8, 2], cfg: "[Xe] 4f³ 6s²" },
  Nd: { name: "Neodymium", mass: 144, z: 60, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 22, 8, 2], cfg: "[Xe] 4f⁴ 6s²" },
  Pm: { name: "Promethium", mass: 145, z: 61, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 23, 8, 2], cfg: "[Xe] 4f⁵ 6s²" },
  Sm: { name: "Samarium", mass: 150, z: 62, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 24, 8, 2], cfg: "[Xe] 4f⁶ 6s²" },
  Eu: { name: "Europium", mass: 152, z: 63, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 25, 8, 2], cfg: "[Xe] 4f⁷ 6s²" },
  Gd: { name: "Gadolinium", mass: 157, z: 64, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 25, 9, 2], cfg: "[Xe] 4f⁷ 5d¹ 6s²" },
  Tb: { name: "Terbium", mass: 159, z: 65, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 27, 8, 2], cfg: "[Xe] 4f⁹ 6s²" },
  Dy: { name: "Dysprosium", mass: 163, z: 66, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 28, 8, 2], cfg: "[Xe] 4f¹⁰ 6s²" },
  Ho: { name: "Holmium", mass: 165, z: 67, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 29, 8, 2], cfg: "[Xe] 4f¹¹ 6s²" },
  Er: { name: "Erbium", mass: 167, z: 68, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 30, 8, 2], cfg: "[Xe] 4f¹² 6s²" },
  Tm: { name: "Thulium", mass: 169, z: 69, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 31, 8, 2], cfg: "[Xe] 4f¹³ 6s²" },
  Yb: { name: "Ytterbium", mass: 173, z: 70, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 32, 8, 2], cfg: "[Xe] 4f¹⁴ 6s²" },
  Lu: { name: "Lutetium", mass: 175, z: 71, period: 6, series: "Lanthanoid", sh: [2, 8, 18, 32, 9, 2], cfg: "[Xe] 4f¹⁴ 5d¹ 6s²" },

  // 5f Series (Actinoids, Period 7)
  Th: { name: "Thorium", mass: 232, z: 90, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 18, 10, 2], cfg: "[Rn] 6d² 7s²" },
  Pa: { name: "Protactinium", mass: 231, z: 91, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 20, 9, 2], cfg: "[Rn] 5f² 6d¹ 7s²" },
  U: { name: "Uranium", mass: 238, z: 92, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 21, 9, 2], cfg: "[Rn] 5f³ 6d¹ 7s²" },
  Np: { name: "Neptunium", mass: 237, z: 93, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 22, 9, 2], cfg: "[Rn] 5f⁴ 6d¹ 7s²" },
  Pu: { name: "Plutonium", mass: 244, z: 94, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 24, 8, 2], cfg: "[Rn] 5f⁶ 7s²" },
  Am: { name: "Americium", mass: 243, z: 95, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 25, 8, 2], cfg: "[Rn] 5f⁷ 7s²" },
  Cm: { name: "Curium", mass: 247, z: 96, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 25, 9, 2], cfg: "[Rn] 5f⁷ 6d¹ 7s²" },
  Bk: { name: "Berkelium", mass: 247, z: 97, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 27, 8, 2], cfg: "[Rn] 5f⁹ 7s²" },
  Cf: { name: "Californium", mass: 251, z: 98, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 28, 8, 2], cfg: "[Rn] 5f¹⁰ 7s²" },
  Es: { name: "Einsteinium", mass: 252, z: 99, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 29, 8, 2], cfg: "[Rn] 5f¹¹ 7s²" },
  Fm: { name: "Fermium", mass: 257, z: 100, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 30, 8, 2], cfg: "[Rn] 5f¹² 7s²" },
  Md: { name: "Mendelevium", mass: 258, z: 101, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 31, 8, 2], cfg: "[Rn] 5f¹³ 7s²" },
  No: { name: "Nobelium", mass: 259, z: 102, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 32, 8, 2], cfg: "[Rn] 5f¹⁴ 7s²" },
  Lr: { name: "Lawrencium", mass: 266, z: 103, period: 7, series: "Actinoid", sh: [2, 8, 18, 32, 32, 9, 2], cfg: "[Rn] 5f¹⁴ 6d¹ 7s²" },
};

const LANTHANOIDS: FElementKey[] = [
  "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu",
];

const ACTINOIDS: FElementKey[] = [
  "Th", "Pa", "U", "Np", "Pu", "Am", "Cm", "Bk", "Cf", "Es", "Fm", "Md", "No", "Lr",
];

const SHELL_STYLE = [
  { n: 1, color: 0xc62828, hex: "#c62828", radius: 1.3, speed: 0.95 },
  { n: 2, color: 0x2563eb, hex: "#2563eb", radius: 2.15, speed: 0.8 },
  { n: 3, color: 0x0d9488, hex: "#0d9488", radius: 3.0, speed: 0.66 },
  { n: 4, color: 0xd97706, hex: "#d97706", radius: 3.85, speed: 0.54 },
  { n: 5, color: 0xea580c, hex: "#ea580c", radius: 4.75, speed: 0.44 },
  { n: 6, color: 0x7c3aed, hex: "#7c3aed", radius: 5.65, speed: 0.35 },
  { n: 7, color: 0xdb2777, hex: "#db2777", radius: 6.55, speed: 0.28 },
] as const;

function getSubshellType(
  period: 6 | 7,
  shellIdx: number,
  electronIdx: number
): "s" | "p" | "d" | "f" {
  // n=1 (2): s
  if (shellIdx === 0) return "s";
  // n=2 (8): s, p
  if (shellIdx === 1) return electronIdx < 2 ? "s" : "p";
  // n=3 (18): s, p, d
  if (shellIdx === 2) return electronIdx < 2 ? "s" : electronIdx < 8 ? "p" : "d";
  // n=4: in Period 6 it is 4s,4p,4d,4f; in Period 7 it is full 32 (4s,4p,4d,4f)
  if (shellIdx === 3) {
    return electronIdx < 2 ? "s" : electronIdx < 8 ? "p" : electronIdx < 18 ? "d" : "f";
  }
  // n=5: in Period 6 it is 5s,5p,5d; in Period 7 it is 5s,5p,5d,5f
  if (shellIdx === 4) {
    if (period === 6) {
      return electronIdx < 2 ? "s" : electronIdx < 8 ? "p" : "d";
    }
    return electronIdx < 2 ? "s" : electronIdx < 8 ? "p" : electronIdx < 18 ? "d" : "f";
  }
  // n=6: in Period 6 it is 6s; in Period 7 it is 6s,6p,6d
  if (shellIdx === 5) {
    if (period === 6) return "s";
    return electronIdx < 2 ? "s" : electronIdx < 8 ? "p" : "d";
  }
  // n=7: 7s
  return "s";
}

interface ElectronTracker {
  mesh: THREE.Mesh;
  angle: number;
  radius: number;
  speed: number;
}

interface TooltipState {
  title: string;
  detail: string;
  extra: string;
  x: number;
  y: number;
}

function makeSphere(radius: number, color: number, rough = 0.35): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius, 18, 14),
    new THREE.MeshStandardMaterial({
      color,
      roughness: rough,
      metalness: 0.12,
    })
  );
}

function clearGroup(group: THREE.Group): void {
  while (group.children.length > 0) {
    const child = group.children.pop();
    if (!child) continue;
    disposeObject(child);
    group.remove(child);
  }
}

export default function FBlockElectronVisualizer({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  const [selected, setSelected] = useState<FElementKey>("Gd");
  const [running, setRunning] = useState(true);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [cursorHelp, setCursorHelp] = useState(false);

  const runningRef = useRef(running);
  runningRef.current = running;

  const sceneObjectsRef = useRef<{
    paths: THREE.Group;
    electrons: THREE.Group;
    nucleus: THREE.Group;
    interactive: ElectronTracker[];
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
  } | null>(null);

  const buildAtom = (key: FElementKey) => {
    const refs = sceneObjectsRef.current;
    if (!refs) return;
    const { paths, electrons, nucleus, interactive } = refs;
    const info = F_ELEMENT_DATA[key];

    // Build nucleus (tight red & grey nucleon cluster)
    clearGroup(nucleus);
    const count = Math.min(40, info.z);
    for (let i = 0; i < count; i++) {
      const a = i * 2.399;
      const yy = (i / count) * 2 - 1;
      const rr = Math.sqrt(Math.max(0, 1 - yy * yy));
      const m = makeSphere(0.27, i % 2 ? 0x737373 : 0xef4444, 0.32);
      m.position.set(
        Math.cos(a) * rr * 0.54,
        yy * 0.54,
        Math.sin(a) * rr * 0.54
      );
      nucleus.add(m);
    }

    // Build concentric coplanar shells & electrons (6 shells for Lanthanoids, 7 for Actinoids)
    clearGroup(paths);
    clearGroup(electrons);
    interactive.length = 0;

    const outerIdx = info.sh.length - 1;

    info.sh.forEach((shellCount, idx) => {
      const style = SHELL_STYLE[idx];
      const radius = style.radius;
      const speed = style.speed;

      const track = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.016, 8, 180),
        new THREE.MeshBasicMaterial({
          color: 0xd4d4d8,
          transparent: true,
          opacity: 0.85,
        })
      );
      track.rotation.x = Math.PI / 2;
      paths.add(track);

      for (let i = 0; i < shellCount; i++) {
        const plane = new THREE.Group();
        plane.rotation.x = -Math.PI / 2;
        electrons.add(plane);

        const angle = (Math.PI * 2 * i) / shellCount + idx * 0.35;
        const subType = getSubshellType(info.period, idx, i);
        const mesh = makeSphere(0.115, style.color, 0.22);
        mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);

        const sub = `${idx + 1}${subType}`;
        mesh.userData = {
          title: `${sub} electron`,
          detail: `Shell n = ${idx + 1} · ${sub} subshell`,
          extra:
            subType === "f" && idx === outerIdx - 2
              ? "f electron in the (n−2)f anti-penultimate shell"
              : subType === "d" && idx === outerIdx - 1
                ? "d electron in the penultimate shell"
                : idx === outerIdx
                  ? "s electron in the outermost shell"
                  : "Inner-shell electron",
        };

        plane.add(mesh);
        interactive.push({
          mesh,
          angle,
          radius,
          speed,
        });
      }
    });
  };

  // Initialize Three.js scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;

    const renderer = new LiteRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 10.2, 13.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 8;
    controls.maxDistance = 28;
    controls.enableZoom = !preview;

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(5, 8, 10);
    scene.add(light);

    const atom = new THREE.Group();
    scene.add(atom);
    const paths = new THREE.Group();
    const electrons = new THREE.Group();
    const nucleus = new THREE.Group();
    atom.add(paths, electrons, nucleus);

    const interactive: ElectronTracker[] = [];
    sceneObjectsRef.current = {
      paths,
      electrons,
      nucleus,
      interactive,
      camera,
      controls,
    };

    buildAtom(selected);

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onPointerMove = (e: PointerEvent) => {
      if (preview) return;
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(
        interactive.map((x) => x.mesh),
        false
      );

      if (hits.length === 0) {
        setTooltip(null);
        setCursorHelp(false);
        return;
      }

      const u = hits[0].object.userData as {
        title: string;
        detail: string;
        extra: string;
      };
      setTooltip({
        title: u.title,
        detail: u.detail,
        extra: u.extra,
        x: Math.min(e.clientX - rect.left + 14, rect.width - 245),
        y: Math.min(e.clientY - rect.top + 14, rect.height - 96),
      });
      setCursorHelp(true);
    };

    const onPointerLeave = () => {
      setTooltip(null);
      setCursorHelp(false);
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.04);
      if (runningRef.current) {
        for (const item of interactive) {
          item.angle += dt * item.speed;
          item.mesh.position.set(
            Math.cos(item.angle) * item.radius,
            Math.sin(item.angle) * item.radius,
            0
          );
        }
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      controls.dispose();
      disposeObject(atom);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneObjectsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview]);

  // Rebuild atom when element changes
  useEffect(() => {
    buildAtom(selected);
    setTooltip(null);
  }, [selected]);

  const info = F_ELEMENT_DATA[selected];

  return (
    <SolutionsModelShell
      title="f-Block Elements (Inner Transition Elements)"
      badge="4f & 5f Series · Periods 6 & 7"
      preview={preview}
      mountRef={mountRef}
      minHeightClass="min-h-[640px]"
      hint="DRAG TO ROTATE · SCROLL TO ZOOM · HOVER AN ELECTRON"
      toolbarLeft={
        <button
          type="button"
          onClick={() => setRunning((prev) => !prev)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            running
              ? "border-[#C0222E] bg-[#C0222E] text-white hover:bg-[#a61c27]"
              : "border-neutral-200 bg-white text-neutral-700 hover:border-[#C0222E]/40 hover:text-[#C0222E]"
          }`}
        >
          {running ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause electrons</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Resume electrons</span>
            </>
          )}
        </button>
      }
      canvasOverlay={
        <>
          <div
            className={`pointer-events-none absolute inset-0 ${
              cursorHelp ? "cursor-help" : "cursor-grab"
            }`}
          />

          {/* Top-left configuration pill */}
          <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-[#C0222E]/25 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-neutral-900 shadow-xs backdrop-blur-xs">
            <span className="text-[#C0222E]">{selected}</span> &middot;{" "}
            {info.cfg}
          </div>

          {/* Electron hover tooltip */}
          {tooltip && (
            <div
              className="pointer-events-none absolute z-20 max-w-[235px] rounded-xl border border-[#C0222E] bg-white px-3 py-2.5 text-xs shadow-lg"
              style={{ left: tooltip.x, top: tooltip.y }}
            >
              <strong className="block text-[13px] font-bold text-[#C0222E]">
                {tooltip.title}
              </strong>
              <span className="mt-0.5 block text-neutral-700">
                {tooltip.detail}
              </span>
              <span className="mt-0.5 block text-neutral-500">
                {tooltip.extra}
              </span>
            </div>
          )}
        </>
      }
      sidePanel={
        <div className="flex flex-col gap-4">
          {/* Element header tile */}
          <div className="border-b border-neutral-200 pb-3.5">
            <div className="flex items-start gap-2.5">
              <div className="flex flex-col items-end pt-1 leading-tight">
                <span className="text-sm font-bold text-neutral-900">
                  {info.mass}
                </span>
                <span className="text-xs font-medium text-neutral-500">
                  {info.z}
                </span>
              </div>
              <span className="text-4xl font-extrabold leading-none text-[#C0222E]">
                {selected}
              </span>
            </div>
            <p className="mt-1.5 text-lg font-bold text-neutral-900">
              {info.name}
            </p>
          </div>

          {/* Element selector */}
          <div>
            <label
              htmlFor="f-block-element-select"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500"
            >
              Select an f-block element
            </label>
            <select
              id="f-block-element-select"
              value={selected}
              onChange={(e) => setSelected(e.target.value as FElementKey)}
              className="w-full cursor-pointer rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-neutral-900 outline-none transition-colors focus:border-[#C0222E]"
            >
              <optgroup label="4f Series — Lanthanoids">
                {LANTHANOIDS.map((sym) => (
                  <option key={sym} value={sym}>
                    {sym} &mdash; {F_ELEMENT_DATA[sym].name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="5f Series — Actinoids">
                {ACTINOIDS.map((sym) => (
                  <option key={sym} value={sym}>
                    {sym} &mdash; {F_ELEMENT_DATA[sym].name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Element stats card */}
          <div className="rounded-2xl border border-[#C0222E]/15 bg-[#C0222E]/[0.04] px-4 py-1.5 text-[13px]">
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Type</span>
              <span className="font-semibold text-neutral-900">
                {info.series}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Group / Period</span>
              <span className="font-semibold text-neutral-900">
                3 / {info.period}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Phase @ STP</span>
              <span className="font-semibold text-neutral-900">Solid</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Electron block</span>
              <span className="font-semibold text-neutral-900">f</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Atomic number</span>
              <span className="font-semibold text-neutral-900">{info.z}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-neutral-600">Electrons</span>
              <span className="font-semibold text-neutral-900">{info.z}</span>
            </div>
          </div>

          {/* Electron configuration */}
          <div>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Electron configuration
            </h3>
            <div className="rounded-xl border border-[#C0222E]/20 bg-white px-4 py-3 text-[15px] font-semibold text-neutral-900">
              {info.cfg}
            </div>
          </div>

          {/* Electrons in each shell (with colour legend) */}
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Electrons in each shell
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {info.sh.map((count, idx) => {
                const shell = SHELL_STYLE[idx];
                return (
                  <div
                    key={shell.n}
                    className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-3 py-2 text-[13px]"
                  >
                    <div className="flex items-center gap-2 text-neutral-600">
                      <span
                        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: shell.hex }}
                      />
                      <span>n = {shell.n}</span>
                    </div>
                    <strong className="font-semibold text-neutral-900">
                      {count}e⁻
                    </strong>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      }
    />
  );
}
