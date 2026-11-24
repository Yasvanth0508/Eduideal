"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
  Layers,
  Sparkles,
} from "lucide-react";

// ─── Atom colours and radii (CPK) ────────────────────────────────────────────
const CPK: Record<string, { color: number; radius: number }> = {
  C: { color: 0x3f3f46, radius: 0.38 }, // Zinc charcoal
  H: { color: 0xf4f4f5, radius: 0.25 }, // Off-white
  O: { color: 0xef4444, radius: 0.35 }, // Red
};

// ─── Geometry helpers ─────────────────────────────────────────────────────────
function makeSphere(
  radius: number,
  color: number,
  segments = 32
): THREE.Mesh {
  const geo = new THREE.SphereGeometry(radius, segments, segments);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.3,
    metalness: 0.15,
  });
  return new THREE.Mesh(geo, mat);
}

function makeCylinder(
  from: THREE.Vector3,
  to: THREE.Vector3,
  color: number,
  radius = 0.075
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, 16);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.35,
    metalness: 0.05,
  });
  const mesh = new THREE.Mesh(geo, mat);
  const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
  mesh.position.copy(mid);
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    dir.clone().normalize()
  );
  return mesh;
}

/** Double bond: two parallel cylinders offset perpendicular to the bond axis. */
function makeDoubleBond(
  from: THREE.Vector3,
  to: THREE.Vector3,
  color: number,
  group: THREE.Group
) {
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  let perp = new THREE.Vector3().crossVectors(dir, up).normalize();
  if (perp.lengthSq() < 0.001) {
    perp = new THREE.Vector3(1, 0, 0);
  }
  const offset = perp.multiplyScalar(0.08);

  group.add(makeCylinder(from.clone().add(offset), to.clone().add(offset), color, 0.055));
  group.add(makeCylinder(from.clone().sub(offset), to.clone().sub(offset), color, 0.055));
}

/** Label sprite using canvas texture. */
function makeLabel(text: string, color: string, fontSize = 52): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 256, 128);
  ctx.fillStyle = color;
  ctx.font = `bold ${fontSize}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 64);
  const tex = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.0, 0.5, 1);
  return sprite;
}

// ─── Atom positions (Å, manually placed for clarity) ─────────────────────────
//  3-hydroxybutanal = CH₃ - C4 - C3(OH) - C2(H₂) - C1(HO)
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// Carbon backbone (in the xz plane with slight zig-zag)
const C1 = V(1.6, 0.0, 0.0);    // CHO carbon
const C2 = V(0.3, 0.0, 0.5);    // alpha-CH₂
const C3 = V(-0.95, 0.0, -0.1); // beta-CH(OH)
const C4 = V(-2.2, 0.0, 0.5);   // CH₃

// Aldehyde oxygen (C=O, sp² → in plane)
const O_ald = V(2.1, 0.75, -0.65);
// Aldehyde H
const H_ald = V(2.55, -0.5, 0.35);
// OH oxygen on C3
const O_oh = V(-1.0, 1.1, -0.85);
// H on the OH
const H_oh = V(-0.5, 1.75, -1.1);

// H atoms on C2 (two H)
const H2a = V(0.3, 0.9, 1.1);
const H2b = V(0.3, -0.85, 1.05);
// H on C3
const H3 = V(-1.0, -0.9, -0.75);
// 3 H on C4 (methyl)
const H4a = V(-2.2, 0.9, 1.15);
const H4b = V(-2.2, -0.9, 1.1);
const H4c = V(-3.1, 0.0, -0.1);

// Highlight centers for labels
const alphaCenter = C2;
const betaCenter = C3;

type ViewMode = "full" | "dehydration" | "labels";

export default function AldolProduct3Hydroxybutanal({
  preview = false,
}: {
  preview?: boolean;
} = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const moleculeRef = useRef<THREE.Group | null>(null);
  const frameRef = useRef<number>(0);

  const [mode, setMode] = useState<ViewMode>("full");
  const [rotating, setRotating] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // ── Build molecule group ───────────────────────────────────────────────────
  const buildMolecule = useCallback((currentMode: ViewMode): THREE.Group => {
    const group = new THREE.Group();

    // Backbone bonds
    group.add(makeCylinder(C4, C3, 0x64748b)); // C4–C3 single
    group.add(makeCylinder(C3, C2, 0x64748b)); // C3–C2 single
    // C2–C1 single — highlight alpha position in labels mode
    group.add(makeCylinder(C2, C1, currentMode === "labels" ? 0x3b82f6 : 0x64748b, 0.09));
    // C1=O double bond (aldehyde)
    makeDoubleBond(C1, O_ald, 0xef4444, group);
    // C1–H aldehyde
    group.add(makeCylinder(C1, H_ald, 0x94a3b8, 0.06));

    // C3–OH
    if (currentMode !== "dehydration") {
      group.add(makeCylinder(C3, O_oh, 0xef4444, 0.08));
      group.add(makeCylinder(O_oh, H_oh, 0x94a3b8, 0.06));
    }

    // H on C2
    group.add(makeCylinder(C2, H2a, 0x94a3b8, 0.06));
    group.add(makeCylinder(C2, H2b, 0x94a3b8, 0.06));
    // H on C3
    group.add(makeCylinder(C3, H3, 0x94a3b8, 0.06));
    // Methyl H
    group.add(makeCylinder(C4, H4a, 0x94a3b8, 0.06));
    group.add(makeCylinder(C4, H4b, 0x94a3b8, 0.06));
    group.add(makeCylinder(C4, H4c, 0x94a3b8, 0.06));

    // In dehydration mode: draw the new C2=C3 double bond in emerald green
    if (currentMode === "dehydration") {
      makeDoubleBond(C2, C3, 0x10b981, group);
      // Water leaving visual indicator
      const waterHint = makeSphere(0.18, 0xf59e0b);
      waterHint.position.copy(O_oh.clone().add(V(0, 0.4, 0)));
      group.add(waterHint);
    }

    // Atoms
    const atoms: { pos: THREE.Vector3; type: string; highlight?: number }[] = [
      { pos: C1, type: "C" },
      { pos: C2, type: "C", highlight: currentMode === "labels" ? 0x3b82f6 : undefined },
      { pos: C3, type: "C", highlight: currentMode === "labels" ? 0xf59e0b : undefined },
      { pos: C4, type: "C" },
      { pos: O_ald, type: "O" },
      { pos: H_ald, type: "H" },
      { pos: H2a, type: "H" },
      { pos: H2b, type: "H" },
      { pos: H3, type: "H" },
      { pos: H4a, type: "H" },
      { pos: H4b, type: "H" },
      { pos: H4c, type: "H" },
    ];

    if (currentMode !== "dehydration") {
      atoms.push({ pos: O_oh, type: "O" });
      atoms.push({ pos: H_oh, type: "H" });
    }

    atoms.forEach(({ pos, type, highlight }) => {
      const { color, radius } = CPK[type];
      const sphere = makeSphere(radius, highlight !== undefined ? highlight : color);
      sphere.position.copy(pos);
      group.add(sphere);
    });

    // Labels in label mode
    if (currentMode === "labels") {
      const alphaLabel = makeLabel("α", "#3b82f6", 64);
      alphaLabel.position.copy(alphaCenter.clone().add(V(0, 0.75, 0)));
      group.add(alphaLabel);

      const betaLabel = makeLabel("β", "#f59e0b", 64);
      betaLabel.position.copy(betaCenter.clone().add(V(0, 0.75, 0)));
      group.add(betaLabel);

      const ohLabel = makeLabel("β-OH", "#ef4444", 48);
      ohLabel.position.copy(O_oh.clone().add(V(0.5, 0.55, 0)));
      group.add(ohLabel);

      const aldLabel = makeLabel("CHO", "#ef4444", 48);
      aldLabel.position.copy(O_ald.clone().add(V(0.5, 0.4, 0)));
      group.add(aldLabel);
    }

    if (currentMode === "dehydration") {
      const newBondLabel = makeLabel("new C=C", "#10b981", 46);
      newBondLabel.position.copy(V(-0.3, 0.95, 0.3));
      group.add(newBondLabel);

      const waterLabel = makeLabel("H₂O leaves", "#f59e0b", 44);
      waterLabel.position.copy(O_oh.clone().add(V(0.65, 0.65, 0)));
      group.add(waterLabel);
    }

    return group;
  }, []);

  // ── Scene setup with OrbitControls ─────────────────────────────────────────
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const w = el.clientWidth || 600;
    const h = el.clientHeight || 450;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x0f172a, 1); // Deep slate darkroom
    el.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 1.5, 7.5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));

    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(6, 8, 7);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x94a3b8, 1.0);
    fill.position.set(-6, -4, -4);
    scene.add(fill);

    const rim = new THREE.PointLight(0xa855f7, 1.5, 20);
    rim.position.set(0, 5, -6);
    scene.add(rim);

    // Subtle coordinate plane grid
    const grid = new THREE.GridHelper(10, 20, 0x334155, 0x1e293b);
    grid.position.y = -2.0;
    scene.add(grid);

    // OrbitControls for professional interaction & zoom
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = rotating;
    controls.autoRotateSpeed = 1.5;
    controls.minDistance = 2.5;
    controls.maxDistance = 18;
    controlsRef.current = controls;

    // Add molecule
    const mol = buildMolecule(mode);
    scene.add(mol);
    moleculeRef.current = mol;

    // Render loop
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Resize observer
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
      renderer.dispose();
      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []); // Initial setup

  // ── Sync rotating state with OrbitControls ─────────────────────────────────
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = rotating;
    }
  }, [rotating]);

  // ── Rebuild molecule when mode changes without losing camera orientation ───
  useEffect(() => {
    const scene = sceneRef.current;
    const old = moleculeRef.current;
    if (!scene || !old) return;

    scene.remove(old);
    old.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });

    const mol = buildMolecule(mode);
    scene.add(mol);
    moleculeRef.current = mol;
  }, [mode, buildMolecule]);

  // ── Fullscreen handler ─────────────────────────────────────────────────────
  const toggleFullscreen = () => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    if (!document.fullscreenElement) {
      if (wrapper.requestFullscreen) {
        wrapper.requestFullscreen().catch(() => {
          setIsFullscreen(true);
        });
      } else {
        setIsFullscreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // ── Zoom Controls ──────────────────────────────────────────────────────────
  const handleZoomIn = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.multiplyScalar(0.85);
    controls.update();
  };

  const handleZoomOut = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.multiplyScalar(1.18);
    controls.update();
  };

  const handleResetView = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.set(0, 1.5, 7.5);
    controls.target.set(0, 0, 0);
    controls.update();
  };

  const modeButtons: { key: ViewMode; label: string }[] = [
    { key: "full", label: "3-Hydroxybutanal" },
    { key: "labels", label: "α / β Labels" },
    { key: "dehydration", label: "Dehydration → But-2-enal" },
  ];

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
      className={`relative flex flex-col bg-slate-950 text-white rounded-2xl overflow-hidden border border-slate-800 shadow-2xl transition-all ${
        isFullscreen ? "fixed inset-0 z-50 rounded-none border-none h-screen w-screen" : "w-full h-full min-h-[580px]"
      }`}
    >
      {/* Header bar */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[11px] font-bold tracking-wider uppercase flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>Interactive 3D Simulation</span>
            </span>
            <span className="font-mono text-xs text-slate-300 font-semibold px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
              CH₃CH(OH)CH₂CHO
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Aldol Product: 3-Hydroxybutanal
          </h2>
        </div>

        {/* Fullscreen Button */}
        <button
          type="button"
          onClick={toggleFullscreen}
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          aria-label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Control Actions Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-2.5 border-b border-slate-800/60 bg-slate-900/40 backdrop-blur-sm">
        {/* Mode Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          {modeButtons.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === key
                  ? "bg-purple-600 text-white shadow-xs"
                  : "bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* View / Zoom Controls Toolbar */}
        <div className="flex items-center gap-1.5">
          {/* Rotate Toggle */}
          <button
            type="button"
            onClick={() => setRotating((r) => !r)}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all border cursor-pointer ${
              rotating
                ? "bg-purple-950/80 border-purple-500/50 text-purple-200"
                : "bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white"
            }`}
            title={rotating ? "Pause Auto-Rotation" : "Start Auto-Rotation"}
          >
            {rotating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{rotating ? "Pause" : "Rotate"}</span>
          </button>

          <div className="h-4 w-px bg-slate-800 mx-1" />

          {/* Zoom In */}
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors cursor-pointer"
            title="Zoom In"
            aria-label="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {/* Zoom Out */}
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors cursor-pointer"
            title="Zoom Out"
            aria-label="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          {/* Reset View */}
          <button
            type="button"
            onClick={handleResetView}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors cursor-pointer"
            title="Reset View"
            aria-label="Reset View"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Atom & Bond Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-2 border-b border-slate-800/60 bg-slate-900/30 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-purple-400" />
            <span>Element Legend:</span>
          </span>

          {/* Carbon */}
          <span className="inline-flex items-center gap-1.5 text-slate-200">
            <span className="w-3 h-3 rounded-full bg-[#3f3f46] border border-slate-600 inline-block shadow-xs" />
            <span>Carbon (C)</span>
          </span>

          {/* Oxygen */}
          <span className="inline-flex items-center gap-1.5 text-slate-200">
            <span className="w-3 h-3 rounded-full bg-[#ef4444] border border-red-400 inline-block shadow-xs" />
            <span>Oxygen (O)</span>
          </span>

          {/* Hydrogen */}
          <span className="inline-flex items-center gap-1.5 text-slate-200">
            <span className="w-3 h-3 rounded-full bg-[#f4f4f5] border border-slate-300 inline-block shadow-xs" />
            <span>Hydrogen (H)</span>
          </span>

          {/* Mode-specific Highlights */}
          {mode === "labels" && (
            <>
              <div className="h-3 w-px bg-slate-800 hidden sm:block" />
              <span className="inline-flex items-center gap-1.5 text-blue-300">
                <span className="w-3 h-3 rounded-full bg-[#3b82f6] border border-blue-400 inline-block shadow-xs" />
                <span>α-Carbon (C2)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <span className="w-3 h-3 rounded-full bg-[#f59e0b] border border-amber-400 inline-block shadow-xs" />
                <span>β-Carbon (C3)</span>
              </span>
            </>
          )}

          {mode === "dehydration" && (
            <>
              <div className="h-3 w-px bg-slate-800 hidden sm:block" />
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className="w-4 h-1.5 rounded-full bg-[#10b981] inline-block shadow-xs" />
                <span>New C=C Bond</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <span className="w-3 h-3 rounded-full bg-[#f59e0b] border border-amber-400 inline-block shadow-xs" />
                <span>H₂O Leaving Group</span>
              </span>
            </>
          )}
        </div>

        <span className="text-[11px] text-slate-400 hidden md:inline">
          Scroll / pinch to zoom • Drag to rotate
        </span>
      </div>

      {/* Interactive 3D Canvas Mount */}
      <div
        ref={mountRef}
        className="flex-1 w-full relative cursor-grab active:cursor-grabbing min-h-[380px]"
      />

      {/* Explanation Footer Panel */}
      <div className="border-t border-slate-800/80 bg-slate-900/80 px-5 py-3.5 text-xs">
        {mode === "full" && (
          <div className="space-y-1 text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">Structure: </strong>
              The aldol product formed when two molecules of ethanal react in dilute{" "}
              <span className="font-mono text-purple-300">NaOH</span> at 273 K.
            </p>
            <p>
              <strong className="text-white">Key atoms: </strong>
              Red = Oxygen. Charcoal = Carbon. Off-white = Hydrogen. Rotate to inspect the zig-zag carbon backbone.
            </p>
            <p>
              <strong className="text-white">Mechanism Focus: </strong>
              The β-OH on C3 and the aldehyde C=O on C1 are separated by the α-CH₂ bridge, enabling facile dehydration.
            </p>
          </div>
        )}
        {mode === "labels" && (
          <div className="space-y-1 text-slate-300 leading-relaxed">
            <p>
              <strong className="text-blue-400">α-Carbon (C2, Blue): </strong>
              Adjacent to the carbonyl group. Its hydrogens are acidic — the enolate nucleophile forms here and attacks the second aldehyde.
            </p>
            <p>
              <strong className="text-amber-400">β-Carbon (C3, Amber): </strong>
              The electrophilic carbonyl carbon of the second molecule where the new C–C bond formed and the –OH group resides.
            </p>
            <p>
              <strong className="text-white">Rule: </strong>
              In aldol condensation, the α-carbon of the nucleophilic partner always links directly to the former carbonyl carbon (now β-carbon) of the electrophilic partner.
            </p>
          </div>
        )}
        {mode === "dehydration" && (
          <div className="space-y-1 text-slate-300 leading-relaxed">
            <p>
              <strong className="text-emerald-400">New C=C Double Bond (Green): </strong>
              Heating causes β-elimination of water. The β-OH and an α-H leave together, forming the conjugated C2=C3 double bond.
            </p>
            <p>
              <strong className="text-amber-400">Leaving Group (Amber Sphere): </strong>
              The –OH from C3 and an H from C2 combine to eliminate as <span className="font-mono text-amber-300">H₂O</span>.
            </p>
            <p>
              <strong className="text-white">Product: </strong>
              <strong>But-2-enal (crotonaldehyde)</strong> — <span className="font-mono text-slate-200">CH₃CH=CHCHO</span> — an α,β-unsaturated aldehyde stabilized by extended π-conjugation with C=O.
            </p>
          </div>
        )}

        <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
          <span>Left-click drag to rotate • Right-click drag to pan • Scroll / pinch to zoom</span>
          <span className="hidden sm:inline">OrbitControls 3D Engine</span>
        </div>
      </div>
    </div>
  );
}
