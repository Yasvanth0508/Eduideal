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

type ElementKey =
  | "Sc"
  | "Ti"
  | "V"
  | "Cr"
  | "Mn"
  | "Fe"
  | "Co"
  | "Ni"
  | "Cu"
  | "Zn";

interface ElementInfo {
  name: string;
  mass: number;
  z: number;
  g: number;
  d: number;
  s: number;
  sh: [number, number, number, number];
  cfg: string;
  type: string;
}

const ELEMENT_DATA: Record<ElementKey, ElementInfo> = {
  Sc: { name: "Scandium", mass: 45, z: 21, g: 3, d: 1, s: 2, sh: [2, 8, 9, 2], cfg: "[Ar] 3d¹ 4s²", type: "Transition metal" },
  Ti: { name: "Titanium", mass: 48, z: 22, g: 4, d: 2, s: 2, sh: [2, 8, 10, 2], cfg: "[Ar] 3d² 4s²", type: "Transition metal" },
  V: { name: "Vanadium", mass: 51, z: 23, g: 5, d: 3, s: 2, sh: [2, 8, 11, 2], cfg: "[Ar] 3d³ 4s²", type: "Transition metal" },
  Cr: { name: "Chromium", mass: 52, z: 24, g: 6, d: 5, s: 1, sh: [2, 8, 13, 1], cfg: "[Ar] 3d⁵ 4s¹", type: "Transition metal" },
  Mn: { name: "Manganese", mass: 55, z: 25, g: 7, d: 5, s: 2, sh: [2, 8, 13, 2], cfg: "[Ar] 3d⁵ 4s²", type: "Transition metal" },
  Fe: { name: "Iron", mass: 56, z: 26, g: 8, d: 6, s: 2, sh: [2, 8, 14, 2], cfg: "[Ar] 3d⁶ 4s²", type: "Transition metal" },
  Co: { name: "Cobalt", mass: 59, z: 27, g: 9, d: 7, s: 2, sh: [2, 8, 15, 2], cfg: "[Ar] 3d⁷ 4s²", type: "Transition metal" },
  Ni: { name: "Nickel", mass: 59, z: 28, g: 10, d: 8, s: 2, sh: [2, 8, 16, 2], cfg: "[Ar] 3d⁸ 4s²", type: "Transition metal" },
  Cu: { name: "Copper", mass: 64, z: 29, g: 11, d: 10, s: 1, sh: [2, 8, 18, 1], cfg: "[Ar] 3d¹⁰ 4s¹", type: "Transition metal" },
  Zn: { name: "Zinc", mass: 65, z: 30, g: 12, d: 10, s: 2, sh: [2, 8, 18, 2], cfg: "[Ar] 3d¹⁰ 4s²", type: "Pseudo-transition" },
};

const ELEMENT_ORDER: ElementKey[] = [
  "Sc",
  "Ti",
  "V",
  "Cr",
  "Mn",
  "Fe",
  "Co",
  "Ni",
  "Cu",
  "Zn",
];

const SHELL_STYLE = [
  { n: 1, color: 0xc62828, hex: "#c62828", radius: 1.5, speed: 0.95 },
  { n: 2, color: 0x2563eb, hex: "#2563eb", radius: 2.6, speed: 0.72 },
  { n: 3, color: 0xea580c, hex: "#ea580c", radius: 3.75, speed: 0.52 },
  { n: 4, color: 0x0d9488, hex: "#0d9488", radius: 4.9, speed: 0.36 },
] as const;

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
    new THREE.SphereGeometry(radius, 20, 16),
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

export default function DBlockElectronVisualizer({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  const [selected, setSelected] = useState<ElementKey>("Fe");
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

  const buildAtom = (key: ElementKey) => {
    const refs = sceneObjectsRef.current;
    if (!refs) return;
    const { paths, electrons, nucleus, interactive } = refs;
    const info = ELEMENT_DATA[key];

    // Build nucleus (tight red & grey nucleon cluster)
    clearGroup(nucleus);
    const count = Math.min(34, info.z);
    for (let i = 0; i < count; i++) {
      const a = i * 2.399;
      const yy = (i / count) * 2 - 1;
      const rr = Math.sqrt(Math.max(0, 1 - yy * yy));
      const m = makeSphere(0.28, i % 2 ? 0x737373 : 0xef4444, 0.32);
      m.position.set(
        Math.cos(a) * rr * 0.52,
        yy * 0.52,
        Math.sin(a) * rr * 0.52
      );
      nucleus.add(m);
    }

    // Build concentric coplanar shells & electrons (4 shells: n = 1, 2, 3, 4)
    clearGroup(paths);
    clearGroup(electrons);
    interactive.length = 0;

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
        // All electrons orbit in the horizontal XZ plane on concentric rings.
        const plane = new THREE.Group();
        plane.rotation.x = -Math.PI / 2;
        electrons.add(plane);

        const angle = (Math.PI * 2 * i) / shellCount + idx * 0.35;
        const subType: "s" | "p" | "d" =
          idx === 0
            ? "s"
            : idx === 1
              ? i < 2
                ? "s"
                : "p"
              : idx === 2
                ? i < 2
                  ? "s"
                  : i < 8
                    ? "p"
                    : "d"
                : "s";

        const mesh = makeSphere(0.135, style.color, 0.22);
        mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);

        const sub = `${idx + 1}${subType}`;
        mesh.userData = {
          title: `${sub} electron`,
          detail: `Shell n = ${idx + 1} · ${sub} subshell`,
          extra:
            subType === "d"
              ? "d electron in the penultimate shell"
              : idx === 3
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
    camera.position.set(0, 7.8, 10.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 7;
    controls.maxDistance = 24;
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

  const info = ELEMENT_DATA[selected];

  return (
    <SolutionsModelShell
      title="d-Block Elements (Transition Elements)"
      badge="3d Series · Period 4"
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
              htmlFor="d-block-element-select"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500"
            >
              Select a d-block element
            </label>
            <select
              id="d-block-element-select"
              value={selected}
              onChange={(e) => setSelected(e.target.value as ElementKey)}
              className="w-full cursor-pointer rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-neutral-900 outline-none transition-colors focus:border-[#C0222E]"
            >
              {ELEMENT_ORDER.map((sym) => (
                <option key={sym} value={sym}>
                  {sym} &mdash; {ELEMENT_DATA[sym].name}
                </option>
              ))}
            </select>
          </div>

          {/* Element stats card */}
          <div className="rounded-2xl border border-[#C0222E]/15 bg-[#C0222E]/[0.04] px-4 py-1.5 text-[13px]">
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Type</span>
              <span className="font-semibold text-neutral-900">
                {info.type}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Group / Period</span>
              <span className="font-semibold text-neutral-900">
                {info.g} / 4
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Phase @ STP</span>
              <span className="font-semibold text-neutral-900">Solid</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#C0222E]/10 py-2">
              <span className="text-neutral-600">Electron block</span>
              <span className="font-semibold text-neutral-900">d</span>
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
              {SHELL_STYLE.map((shell, idx) => (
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
                    {info.sh[idx]}e⁻
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
}
