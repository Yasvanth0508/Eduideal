"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { AldehydesModelShell, disposeObject } from "./model-ui";
import type {
  ArrowDef,
  AtomDef,
  BondDef,
  BondHighlight,
  LabelDef,
  ReactionSpec,
  Vec3,
} from "./molecule-kit";

const ELEMENT_STYLE: Record<
  string,
  { name: string; color: number; hex: string; radius: number }
> = {
  C: { name: "Carbon (C)", color: 0x343b45, hex: "#343b45", radius: 0.24 },
  H: { name: "Hydrogen (H)", color: 0x38bdf8, hex: "#38bdf8", radius: 0.16 },
  O: { name: "Oxygen (O)", color: 0xe94b50, hex: "#e94b50", radius: 0.23 },
  Cl: { name: "Chlorine (Cl)", color: 0x22c55e, hex: "#22c55e", radius: 0.26 },
  Cr: { name: "Chromium (Cr)", color: 0x94a3b8, hex: "#94a3b8", radius: 0.29 },
  N: { name: "Nitrogen (N)", color: 0x6366f1, hex: "#6366f1", radius: 0.23 },
  Br: { name: "Bromine (Br)", color: 0xa16207, hex: "#a16207", radius: 0.28 },
};

const LABEL_TONE: Record<
  string,
  { color: string; bg: string; border: string }
> = {
  mol: { color: "#1e293b", bg: "rgba(255,255,255,0.94)", border: "#cbd5e1" },
  reag: { color: "#92400e", bg: "rgba(254,243,199,0.94)", border: "#f59e0b" },
  cond: { color: "#991b1b", bg: "rgba(254,242,242,0.94)", border: "#fca5a5" },
  prod: { color: "#166534", bg: "rgba(240,253,244,0.94)", border: "#86efac" },
  warn: { color: "#b45309", bg: "rgba(255,251,235,0.94)", border: "#fcd34d" },
};

interface StepSnapshot {
  atoms: Record<string, AtomDef>;
  bonds: Record<string, BondDef>;
  labels: Record<string, LabelDef>;
  arrows: Record<string, ArrowDef>;
}

function buildSnapshots(spec: ReactionSpec): StepSnapshot[] {
  const snaps: StepSnapshot[] = [];
  let curAtoms: Record<string, AtomDef> = Object.fromEntries(
    Object.entries(spec.atoms).map(([k, v]) => [k, { ...v, p: [...v.p] as Vec3 }])
  );
  let curBonds: Record<string, BondDef> = Object.fromEntries(
    Object.entries(spec.bonds).map(([k, v]) => [k, { ...v }])
  );
  let curLabels: Record<string, LabelDef> = Object.fromEntries(
    Object.entries(spec.labels).map(([k, v]) => [
      k,
      { ...v, p: [...v.p] as [number, number] },
    ])
  );
  let curArrows: Record<string, ArrowDef> = Object.fromEntries(
    Object.entries(spec.arrows).map(([k, v]) => [k, { ...v }])
  );

  for (const s of spec.steps) {
    const nextAtoms = { ...curAtoms };
    if (s.patch.atoms) {
      for (const [id, p] of Object.entries(s.patch.atoms)) {
        if (!nextAtoms[id]) continue;
        nextAtoms[id] = {
          ...nextAtoms[id],
          p: p.p ? ([...p.p] as Vec3) : nextAtoms[id].p,
          o: p.o !== undefined ? p.o : nextAtoms[id].o,
        };
      }
    }

    const nextBonds = { ...curBonds };
    if (s.patch.bonds) {
      for (const [id, b] of Object.entries(s.patch.bonds)) {
        if (!nextBonds[id]) continue;
        nextBonds[id] = {
          ...nextBonds[id],
          ord: b.ord !== undefined ? b.ord : nextBonds[id].ord,
          c: b.c !== undefined ? b.c : nextBonds[id].c,
        };
      }
    }

    const nextLabels = { ...curLabels };
    if (s.patch.labels) {
      for (const [id, l] of Object.entries(s.patch.labels)) {
        if (!nextLabels[id]) continue;
        nextLabels[id] = {
          ...nextLabels[id],
          p: l.p ? ([...l.p] as [number, number]) : nextLabels[id].p,
          o: l.o !== undefined ? l.o : nextLabels[id].o,
        };
      }
    }

    const nextArrows = { ...curArrows };
    if (s.patch.arrows) {
      for (const [id, a] of Object.entries(s.patch.arrows)) {
        if (!nextArrows[id]) continue;
        nextArrows[id] = {
          ...nextArrows[id],
          o: a.o !== undefined ? a.o : nextArrows[id].o,
        };
      }
    }

    curAtoms = nextAtoms;
    curBonds = nextBonds;
    curLabels = nextLabels;
    curArrows = nextArrows;
    snaps.push({
      atoms: curAtoms,
      bonds: curBonds,
      labels: curLabels,
      arrows: curArrows,
    });
  }

  return snaps;
}

function makeLabelSprite(def: LabelDef): THREE.Sprite {
  const tone = LABEL_TONE[def.tone] ?? LABEL_TONE.mol;
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 640, 128);
    ctx.font = "bold 32px Arial, sans-serif";
    const textW = Math.min(580, Math.max(180, ctx.measureText(def.text).width + 54));
    const x0 = (640 - textW) / 2;
    ctx.fillStyle = tone.bg;
    ctx.strokeStyle = tone.border;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(x0, 20, textW, 88, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = tone.color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(def.text, 320, 65);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity: 0,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(3.2, 0.64, 1);
  return sprite;
}

function orientBond(
  mesh: THREE.Mesh,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  radius: number,
  offset = 0
) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  if (len < 0.001) {
    mesh.visible = false;
    return;
  }
  const n = dir.clone().normalize();
  const perp = new THREE.Vector3(-n.y, n.x, 0);
  if (perp.lengthSq() < 0.001) perp.set(0, 0, 1);
  perp.normalize().multiplyScalar(offset);

  mesh.position.copy(p1).add(p2).multiplyScalar(0.5).add(perp);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
  mesh.scale.set(radius, len, radius);
}

function highlightColor(c: BondHighlight): number {
  if (c === "break") return 0xf59e0b;
  if (c === "form") return 0x16a34a;
  return 0x94a3b8;
}

export function ReactionSimulation({
  spec,
  preview = false,
}: {
  spec: ReactionSpec;
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const maxStep = spec.steps.length - 1;
  const [step, setStep] = useState<number>(preview ? Math.min(3, maxStep) : 0);
  const [playing, setPlaying] = useState<boolean>(false);

  const snapshots = useMemo(() => buildSnapshots(spec), [spec]);

  const animRef = useRef({
    currentT: preview ? Math.min(3, maxStep) : 0,
    targetT: preview ? Math.min(3, maxStep) : 0,
    playing: false,
  });

  const goToStep = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(maxStep, next));
      animRef.current.playing = false;
      animRef.current.targetT = clamped;
      setPlaying(false);
      setStep(clamped);
    },
    [maxStep]
  );

  const togglePlay = useCallback(() => {
    if (animRef.current.playing) {
      animRef.current.playing = false;
      setPlaying(false);
      return;
    }
    if (animRef.current.currentT >= maxStep - 0.05) {
      animRef.current.currentT = 0;
      animRef.current.targetT = 0;
      setStep(0);
    }
    animRef.current.playing = true;
    setPlaying(true);
  }, [maxStep]);

  const restart = useCallback(() => {
    animRef.current.playing = false;
    animRef.current.currentT = 0;
    animRef.current.targetT = 0;
    setPlaying(false);
    setStep(0);
  }, []);

  const legendElements = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ el: string; name: string; hex: string }> = [];
    for (const a of Object.values(spec.atoms)) {
      if (seen.has(a.el)) continue;
      seen.add(a.el);
      const st = ELEMENT_STYLE[a.el] ?? {
        name: a.el,
        hex: "#64748b",
      };
      list.push({ el: a.el, name: st.name, hex: st.hex });
    }
    return list;
  }, [spec.atoms]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const w = el.clientWidth || 640;
    const h = el.clientHeight || 420;

    const renderer = new LiteRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setSize(w, h);
    renderer.setClearColor(0xffffff, 1);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 120);
    camera.position.set(spec.cam.tx, spec.cam.ty + 1.2, spec.cam.z);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c6d4, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 1.3);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const root = new THREE.Group();
    scene.add(root);

    const sphereGeo = new THREE.SphereGeometry(1, 22, 16);
    const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 12);

    // Build Atom Meshes
    const atomMeshes: Record<
      string,
      { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial }
    > = {};
    for (const [id, def] of Object.entries(spec.atoms)) {
      const style = ELEMENT_STYLE[def.el] ?? {
        color: 0x64748b,
        radius: 0.24,
      };
      const mat = new THREE.MeshStandardMaterial({
        color: style.color,
        metalness: def.el === "Cr" ? 0.45 : 0.08,
        roughness: 0.34,
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.set(...def.p);
      mesh.scale.setScalar(style.radius);
      mesh.visible = false;
      root.add(mesh);
      atomMeshes[id] = { mesh, mat };
    }

    // Build Bond Meshes (2 cylinders per bond to support double bonds)
    const bondMeshes: Record<
      string,
      {
        m1: THREE.Mesh;
        m2: THREE.Mesh;
        mat: THREE.MeshStandardMaterial;
      }
    > = {};
    for (const id of Object.keys(spec.bonds)) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        roughness: 0.4,
        transparent: true,
        opacity: 0,
      });
      const m1 = new THREE.Mesh(cylGeo, mat);
      const m2 = new THREE.Mesh(cylGeo, mat);
      m1.visible = false;
      m2.visible = false;
      root.add(m1, m2);
      bondMeshes[id] = { m1, m2, mat };
    }

    // Build Label Sprites
    const labelSprites: Record<string, THREE.Sprite> = {};
    for (const [id, def] of Object.entries(spec.labels)) {
      const sp = makeLabelSprite(def);
      sp.position.set(def.p[0], def.p[1], 0.2);
      sp.visible = false;
      root.add(sp);
      labelSprites[id] = sp;
    }

    // Build Arrow Groups
    const arrowGroups: Record<
      string,
      { group: THREE.Group; mat: THREE.MeshStandardMaterial }
    > = {};
    for (const [id, def] of Object.entries(spec.arrows)) {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: 0xc0222e,
        roughness: 0.3,
        transparent: true,
        opacity: 0,
      });
      const len = Math.max(0.5, Math.abs(def.x2 - def.x1) - 0.3);
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, len, 12),
        mat
      );
      shaft.rotation.z = -Math.PI / 2;
      shaft.position.set((def.x1 + def.x2) / 2 - 0.12, def.y, 0);
      g.add(shaft);

      const head = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.32, 14), mat);
      head.rotation.z = -Math.PI / 2;
      head.position.set(def.x2 - 0.05, def.y, 0);
      g.add(head);

      g.visible = false;
      root.add(g);
      arrowGroups[id] = { group: g, mat };
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(spec.cam.tx, spec.cam.ty, 0);
    controls.minDistance = 6;
    controls.maxDistance = 30;
    controls.enablePan = true;
    controls.update();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const st = animRef.current;

      if (preview) {
        st.currentT =
          (maxStep / 2) + Math.sin(elapsed * 0.65) * (maxStep / 2);
        root.rotation.y = Math.sin(elapsed * 0.3) * 0.1;
      } else if (st.playing) {
        st.currentT = Math.min(maxStep, st.currentT + dt * 0.55);
        const nearest = Math.min(maxStep, Math.floor(st.currentT + 0.05));
        setStep((prev) => (prev !== nearest ? nearest : prev));
        if (st.currentT >= maxStep) {
          st.playing = false;
          setPlaying(false);
          setStep(maxStep);
        }
      } else {
        const diff = st.targetT - st.currentT;
        if (Math.abs(diff) > 0.002) {
          st.currentT += diff * Math.min(1, dt * 4.2);
        } else {
          st.currentT = st.targetT;
        }
      }

      const T = Math.max(0, Math.min(maxStep, st.currentT));
      const idx0 = Math.min(maxStep, Math.floor(T));
      const idx1 = Math.min(maxStep, idx0 + 1);
      const frac = T - idx0;
      const u = frac * frac * (3 - 2 * frac);

      const s0 = snapshots[idx0];
      const s1 = snapshots[idx1];

      // Interpolate Atoms
      const atomPos: Record<string, THREE.Vector3> = {};
      const atomOp: Record<string, number> = {};
      for (const id of Object.keys(spec.atoms)) {
        const a0 = s0.atoms[id];
        const a1 = s1.atoms[id];
        const p = new THREE.Vector3(
          a0.p[0] + (a1.p[0] - a0.p[0]) * u,
          a0.p[1] + (a1.p[1] - a0.p[1]) * u,
          a0.p[2] + (a1.p[2] - a0.p[2]) * u
        );
        const o = a0.o + (a1.o - a0.o) * u;
        atomPos[id] = p;
        atomOp[id] = o;

        const entry = atomMeshes[id];
        entry.mesh.position.copy(p);
        entry.mesh.visible = o > 0.02;
        entry.mat.opacity = o;
      }

      // Interpolate Bonds
      for (const id of Object.keys(spec.bonds)) {
        const b0 = s0.bonds[id];
        const b1 = s1.bonds[id];
        const ord = b0.ord + (b1.ord - b0.ord) * u;
        const endOp = Math.min(atomOp[b0.a] ?? 0, atomOp[b0.b] ?? 0);
        const entry = bondMeshes[id];

        if (ord <= 0.03 || endOp <= 0.02) {
          entry.m1.visible = false;
          entry.m2.visible = false;
          continue;
        }

        const p1 = atomPos[b0.a];
        const p2 = atomPos[b0.b];
        const highlight = u > 0.35 ? b1.c : b0.c;
        entry.mat.color.setHex(highlightColor(highlight));
        entry.mat.opacity = Math.min(1, ord) * endOp;

        if (ord > 1.35) {
          const doubleSep = 0.095;
          entry.m1.visible = true;
          entry.m2.visible = true;
          orientBond(entry.m1, p1, p2, 0.055, doubleSep);
          orientBond(entry.m2, p1, p2, 0.055, -doubleSep);
        } else {
          entry.m1.visible = true;
          entry.m2.visible = false;
          orientBond(entry.m1, p1, p2, 0.068 * Math.min(1, ord), 0);
        }
      }

      // Interpolate Labels
      for (const id of Object.keys(spec.labels)) {
        const l0 = s0.labels[id];
        const l1 = s1.labels[id];
        const o = l0.o + (l1.o - l0.o) * u;
        const sp = labelSprites[id];
        sp.position.set(
          l0.p[0] + (l1.p[0] - l0.p[0]) * u,
          l0.p[1] + (l1.p[1] - l0.p[1]) * u,
          0.2
        );
        sp.visible = o > 0.02;
        (sp.material as THREE.SpriteMaterial).opacity = o;
      }

      // Interpolate Arrows
      for (const id of Object.keys(spec.arrows)) {
        const a0 = s0.arrows[id];
        const a1 = s1.arrows[id];
        const o = a0.o + (a1.o - a0.o) * u;
        const entry = arrowGroups[id];
        entry.group.visible = o > 0.02;
        entry.mat.opacity = o;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const ro = new ResizeObserver(([entry]) => {
      const nw = Math.floor(entry.contentRect.width);
      const nh = Math.floor(entry.contentRect.height);
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    });
    ro.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      disposeObject(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, [spec, snapshots, maxStep, preview]);

  const currentStep = spec.steps[step];

  const toolbarLeft = (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C0222E] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
        >
          {playing ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              {step === maxStep ? "Play Again" : "Play Animation"}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => goToStep(step - 1)}
          disabled={step === 0}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back
        </button>

        <button
          type="button"
          onClick={() => (step === maxStep ? restart() : goToStep(step + 1))}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E]"
        >
          {step === maxStep ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </>
          ) : (
            <>
              Next Step
              <ChevronRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          {spec.steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => goToStep(idx)}
              title={s.title}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                idx === step
                  ? "w-7 bg-[#C0222E]"
                  : idx < step
                  ? "w-2.5 bg-[#C0222E]/40"
                  : "w-2.5 bg-neutral-200 hover:bg-neutral-300"
              }`}
            />
          ))}
        </div>
        <span className="ml-1 text-xs font-semibold tabular-nums text-neutral-500">
          {step + 1} / {spec.steps.length}
        </span>
      </div>
    </>
  );

  const canvasOverlay = (
    <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex flex-wrap items-start justify-between gap-2">
      <div className="rounded-xl border border-neutral-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-neutral-800 shadow-xs backdrop-blur-xs">
        {currentStep.hint}
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white/95 px-3 py-2 shadow-xs backdrop-blur-xs">
        <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
          Atom &amp; Bond Key
        </div>
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-1 text-[11px] font-medium text-neutral-700 sm:grid-cols-3">
          {legendElements.map((item) => (
            <span key={item.el} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.hex }}
              />
              {item.name}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3 shrink-0 rounded bg-[#f59e0b]" />
            Breaking bond
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3 shrink-0 rounded bg-[#16a34a]" />
            Forming bond
          </span>
        </div>
      </div>
    </div>
  );

  const sidePanel = (
    <>
      <div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
          {currentStep.label}
        </div>
        <h3 className="mt-1 text-lg font-bold tracking-tight text-neutral-900">
          {currentStep.title}
        </h3>
        <p className="mt-2 text-xs leading-5 text-neutral-700">
          {currentStep.text}
        </p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-3.5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
          Overall Reaction
        </div>
        <div className="mt-2 font-mono text-xs leading-6 text-neutral-800">
          <span className="font-bold text-amber-700">{spec.equation.left}</span>
          <br />
          <span className="text-neutral-400">── {spec.equation.cond} ──→</span>
          <br />
          <span className="font-bold text-emerald-700">{spec.equation.right}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {spec.facts.map((f) => (
          <div
            key={f.label}
            className="rounded-xl border border-neutral-200 bg-white p-2.5"
          >
            <div className="text-[11px] font-bold text-neutral-900">
              {f.label}
            </div>
            <div className="mt-0.5 text-[11px] text-neutral-500">{f.value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs leading-5 text-neutral-700">
        <span className="font-bold text-amber-900">{spec.key.title}:</span>{" "}
        {spec.key.text}
      </div>

      {spec.memory && (
        <div className="rounded-xl border border-neutral-200 bg-white p-3 text-xs leading-5 text-neutral-700">
          <span className="font-bold text-neutral-900">Memory tip:</span>{" "}
          {spec.memory}
        </div>
      )}

      <div className="mt-auto rounded-xl border-l-4 border-[#C0222E] bg-red-50/50 p-3 text-xs leading-5 text-neutral-700">
        {currentStep.note}
        {spec.footnote && (
          <div className="mt-1.5 text-[11px] text-neutral-500">
            {spec.footnote}
          </div>
        )}
      </div>
    </>
  );

  return (
    <AldehydesModelShell
      title={spec.title}
      badge={spec.badge}
      toolbarLeft={toolbarLeft}
      mountRef={mountRef}
      canvasOverlay={canvasOverlay}
      sidePanel={sidePanel}
      preview={preview}
    />
  );
}
