"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Maximize2, Minimize2, ZoomIn, ZoomOut,
  RotateCcw, Play, Pause, Layers, Sparkles,
} from "lucide-react";

// ─── CPK palette ──────────────────────────────────────────────────────────────
export const CPK: Record<string, { color: number; radius: number }> = {
  C:  { color: 0x3f3f46, radius: 0.38 },
  H:  { color: 0xf4f4f5, radius: 0.25 },
  O:  { color: 0xef4444, radius: 0.35 },
  N:  { color: 0x3b82f6, radius: 0.34 },
  Cl: { color: 0x22c55e, radius: 0.40 },
  Br: { color: 0xa16207, radius: 0.44 },
  I:  { color: 0x7c3aed, radius: 0.50 },
  S:  { color: 0xeab308, radius: 0.40 },
  R:  { color: 0x64748b, radius: 0.34 },
  Mg: { color: 0x86efac, radius: 0.42 },
  Al: { color: 0x93c5fd, radius: 0.38 },
};

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ─── Geometry factories ───────────────────────────────────────────────────────
export function makeSphere(
  radius: number,
  color: number,
  transparent = false,
  opacity = 1.0,
  segments = 32,
): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius, segments, segments),
    new THREE.MeshStandardMaterial({
      color, roughness: 0.30, metalness: 0.10,
      transparent, opacity, depthWrite: !transparent,
    }),
  );
}

export function makeBond(
  from: THREE.Vector3,
  to: THREE.Vector3,
  color = 0x94a3b8,
  radius = 0.07,
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, len, 16),
    new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.05 }),
  );
  mesh.position.copy(from.clone().add(to).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
  return mesh;
}

export function makeDoubleBond(
  from: THREE.Vector3,
  to: THREE.Vector3,
  group: THREE.Group,
  color = 0xe2e8f0,
  radius = 0.052,
) {
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  let perp = new THREE.Vector3().crossVectors(dir, V(0, 1, 0)).normalize();
  if (perp.lengthSq() < 0.001) perp = V(1, 0, 0);
  const off = perp.multiplyScalar(0.085);
  group.add(makeBond(from.clone().add(off), to.clone().add(off), color, radius));
  group.add(makeBond(from.clone().sub(off), to.clone().sub(off), color, radius));
}

export function makeTripleBond(
  from: THREE.Vector3,
  to: THREE.Vector3,
  group: THREE.Group,
  color = 0xe2e8f0,
) {
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  let perp = new THREE.Vector3().crossVectors(dir, V(0, 1, 0)).normalize();
  if (perp.lengthSq() < 0.001) perp = V(1, 0, 0);
  const perp2 = new THREE.Vector3().crossVectors(dir, perp).normalize();
  group.add(makeBond(from, to, color, 0.048));
  [perp, perp.clone().negate()].forEach((p) => {
    const off = p.clone().multiplyScalar(0.13);
    group.add(makeBond(from.clone().add(off), to.clone().add(off), color, 0.040));
  });
  void perp2;
}

export function makeLabel(
  text: string,
  color: string,
  fontSize = 54,
  canvasW = 320,
  canvasH = 128,
): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, canvasW, canvasH);
  ctx.font = `700 ${fontSize}px system-ui,-apple-system,sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.shadowColor = "rgba(0,0,0,.75)";
  ctx.shadowBlur = 10;
  ctx.fillText(text, canvasW / 2, canvasH / 2);
  const tex = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }),
  );
  sprite.scale.set(canvasW / 256, canvasH / 256, 1);
  return sprite;
}

export function disposeMolecule(group: THREE.Group) {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => {
        if ("map" in m && (m as THREE.MeshStandardMaterial).map)
          (m as THREE.MeshStandardMaterial).map!.dispose();
        m.dispose();
      });
    }
    if (obj instanceof THREE.Sprite) {
      const sm = obj.material as THREE.SpriteMaterial;
      sm.map?.dispose();
      sm.dispose();
    }
  });
}

export function addDipoleArrow(
  group: THREE.Group,
  from: THREE.Vector3,
  to: THREE.Vector3,
  offset = V(0, 0, 0.3),
) {
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  const start = from.clone().lerp(to, 0.22).add(offset);
  const end   = to.clone().lerp(from, 0.18).add(offset);
  const len   = start.distanceTo(end);
  group.add(new THREE.ArrowHelper(dir, start, len, 0xf59e0b, 0.22, 0.13));
  const plus  = makeLabel("δ+", "#60a5fa", 48);
  plus.position.copy(from.clone().add(V(-0.05, -0.55, 0.38)));
  group.add(plus);
  const minus = makeLabel("δ−", "#f87171", 48);
  minus.position.copy(to.clone().add(V(0.12, -0.55, 0.38)));
  group.add(minus);
}

// ─── Legend item type ─────────────────────────────────────────────────────────
export interface LegendItem {
  color: string;
  label: string;
  shape?: "circle" | "rect";
}

// ─── Shared shell props ───────────────────────────────────────────────────────
export interface ModelShellProps<TMode extends string> {
  title: string;
  formula: string;
  modes: { key: TMode; label: string }[];
  mode: TMode;
  onModeChange: (m: TMode) => void;
  rotating: boolean;
  onRotatingChange: (r: boolean) => void;
  mountRef: React.RefObject<HTMLDivElement | null>;
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  legend: LegendItem[];
  children: React.ReactNode;      // the footer info panel
  preview?: boolean;
}

// ─── ModelShell UI ────────────────────────────────────────────────────────────
export function ModelShell<TMode extends string>({
  title, formula, modes, mode, onModeChange,
  rotating, onRotatingChange,
  mountRef, wrapperRef,
  onZoomIn, onZoomOut, onResetView,
  legend, children, preview = false,
}: ModelShellProps<TMode>) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    if (!document.fullscreenElement) {
      wrapper.requestFullscreen?.().catch(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen?.().catch(() => undefined);
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const fn = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", fn);
    return () => document.removeEventListener("fullscreenchange", fn);
  }, []);

  if (preview) {
    return (
      <div className="relative w-full h-full min-h-[180px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden select-none">
        <div ref={mountRef} className="w-full h-full min-h-[180px]" />
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-2xl transition-all ${
        isFullscreen
          ? "fixed inset-0 z-50 h-screen w-screen rounded-none border-0"
          : "h-full min-h-[580px] w-full"
      }`}
    >
      {/* ── Header ── */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 px-5 pb-3 pt-4 backdrop-blur-md">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-purple-300">
              <Sparkles className="h-3 w-3 text-purple-400" />
              Interactive 3D Simulation
            </span>
            <span className="rounded border border-slate-700 bg-slate-800 px-2 py-0.5 font-mono text-xs font-semibold text-slate-300">
              {formula}
            </span>
          </div>
          <h2 className="text-base font-bold tracking-tight text-white sm:text-lg">{title}</h2>
        </div>
        <button
          type="button" onClick={toggleFullscreen}
          className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800/80 p-2 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          aria-label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>
      </div>

      {/* ── Controls row ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/60 bg-slate-900/40 px-5 py-2.5 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          {modes.map(({ key, label }) => (
            <button
              key={key} type="button" onClick={() => onModeChange(key)}
              className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === key
                  ? "bg-purple-600 text-white shadow-sm"
                  : "border border-slate-700/60 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button" onClick={() => onRotatingChange(!rotating)}
            className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
              rotating
                ? "border-purple-500/50 bg-purple-950/80 text-purple-200"
                : "border-slate-700 bg-slate-800/80 text-slate-400 hover:text-white"
            }`}
          >
            {rotating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{rotating ? "Pause" : "Rotate"}</span>
          </button>
          <div className="mx-1 h-4 w-px bg-slate-800" />
          <button type="button" onClick={onZoomIn} className="cursor-pointer rounded-xl border border-slate-700/60 bg-slate-800/80 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white" title="Zoom In" aria-label="Zoom In"><ZoomIn className="h-4 w-4" /></button>
          <button type="button" onClick={onZoomOut} className="cursor-pointer rounded-xl border border-slate-700/60 bg-slate-800/80 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white" title="Zoom Out" aria-label="Zoom Out"><ZoomOut className="h-4 w-4" /></button>
          <button type="button" onClick={onResetView} className="cursor-pointer rounded-xl border border-slate-700/60 bg-slate-800/80 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white" title="Reset View" aria-label="Reset View"><RotateCcw className="h-4 w-4" /></button>
        </div>
      </div>

      {/* ── Legend row ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/60 bg-slate-900/30 px-5 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <Layers className="h-3.5 w-3.5 text-purple-400" />
            Legend:
          </span>
          {legend.map(({ color, label, shape = "circle" }) => (
            <span key={label} className="inline-flex items-center gap-1.5 text-slate-200">
              {shape === "circle"
                ? <span className="inline-block h-3 w-3 rounded-full border border-slate-600 shadow-sm" style={{ background: color }} />
                : <span className="inline-block h-1.5 w-4 rounded shadow-sm" style={{ background: color }} />
              }
              <span>{label}</span>
            </span>
          ))}
        </div>
        <span className="hidden text-[11px] text-slate-400 md:inline">Scroll/pinch to zoom · Drag to rotate</span>
      </div>

      {/* ── 3D Canvas ── */}
      <div ref={mountRef} className="relative min-h-[380px] w-full flex-1 cursor-grab active:cursor-grabbing" />

      {/* ── Footer ── */}
      <div className="border-t border-slate-800/80 bg-slate-900/80 px-5 py-3.5 text-xs">
        {children}
        <div className="mt-3 flex items-center justify-between border-t border-slate-800/60 pt-2 text-[11px] text-slate-500">
          <span>Left-click drag to rotate · Right-click drag to pan · Scroll to zoom</span>
          <span className="hidden sm:inline">OrbitControls 3D Engine</span>
        </div>
      </div>
    </div>
  );
}

// ─── useModel3D hook — sets up renderer, scene, camera, OrbitControls ─────────
export interface UseModel3DOptions {
  cameraPosition?: THREE.Vector3;
  cameraTarget?: THREE.Vector3;
  autoRotateSpeed?: number;
  minDistance?: number;
  maxDistance?: number;
  ambientIntensity?: number;
  keyIntensity?: number;
  showGrid?: boolean;
}

export function useModel3D(
  mountRef: React.RefObject<HTMLDivElement | null>,
  buildFn: () => THREE.Group,
  rotating: boolean,
  options: UseModel3DOptions = {},
) {
  const rendererRef  = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef     = useRef<THREE.Scene | null>(null);
  const cameraRef    = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef  = useRef<OrbitControls | null>(null);
  const moleculeRef  = useRef<THREE.Group | null>(null);
  const frameRef     = useRef<number>(0);

  const {
    cameraPosition    = V(0, 1.5, 7.5),
    cameraTarget      = V(0, 0, 0),
    autoRotateSpeed   = 1.5,
    minDistance       = 2.5,
    maxDistance       = 18,
    ambientIntensity  = 1.4,
    keyIntensity      = 2.0,
    showGrid          = true,
  } = options;

  // Initial setup — runs once
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const w = el.clientWidth  || 600;
    const h = el.clientHeight || 450;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x0f172a, 1);
    el.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.copy(cameraPosition);
    camera.lookAt(cameraTarget);
    cameraRef.current = camera;

    scene.add(new THREE.AmbientLight(0xffffff, ambientIntensity));
    const key = new THREE.DirectionalLight(0xffffff, keyIntensity);
    key.position.set(6, 8, 7);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x94a3b8, 0.9);
    fill.position.set(-6, -4, -4);
    scene.add(fill);
    const rim = new THREE.PointLight(0xa855f7, 1.4, 20);
    rim.position.set(0, 5, -6);
    scene.add(rim);

    if (showGrid) {
      const grid = new THREE.GridHelper(10, 20, 0x334155, 0x1e293b);
      grid.position.y = -2.1;
      scene.add(grid);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping   = true;
    controls.dampingFactor   = 0.055;
    controls.autoRotate      = rotating;
    controls.autoRotateSpeed = autoRotateSpeed;
    controls.minDistance     = minDistance;
    controls.maxDistance     = maxDistance;
    controls.target.copy(cameraTarget);
    controlsRef.current = controls;

    const mol = buildFn();
    scene.add(mol);
    moleculeRef.current = mol;

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const nw = entry.contentRect.width;
      const nh = entry.contentRect.height;
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(frameRef.current);
      controls.dispose();
      disposeMolecule(mol);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
      rendererRef.current = null;
      sceneRef.current    = null;
      cameraRef.current   = null;
      controlsRef.current = null;
      moleculeRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync rotation
  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = rotating;
  }, [rotating]);

  // Rebuild molecule
  const rebuildMolecule = useCallback((newBuildFn: () => THREE.Group) => {
    const scene = sceneRef.current;
    const old   = moleculeRef.current;
    if (!scene || !old) return;
    scene.remove(old);
    disposeMolecule(old);
    const mol = newBuildFn();
    scene.add(mol);
    moleculeRef.current = mol;
  }, []);

  // Zoom helpers
  const zoomIn = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.sub(ctrl.target).multiplyScalar(0.85).add(ctrl.target);
    ctrl.update();
  }, []);

  const zoomOut = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.sub(ctrl.target).multiplyScalar(1.18).add(ctrl.target);
    ctrl.update();
  }, []);

  const resetView = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.copy(cameraPosition);
    ctrl.target.copy(cameraTarget);
    ctrl.update();
  }, [cameraPosition, cameraTarget]);

  return { rendererRef, sceneRef, cameraRef, controlsRef, moleculeRef, rebuildMolecule, zoomIn, zoomOut, resetView };
}