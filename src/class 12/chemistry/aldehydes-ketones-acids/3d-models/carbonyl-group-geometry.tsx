"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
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

type ViewMode = "geometry" | "pi" | "polarity";

const CPK: Record<string, { color: number; radius: number }> = {
  C: { color: 0x3f3f46, radius: 0.38 },
  O: { color: 0xef4444, radius: 0.36 },
  R: { color: 0x64748b, radius: 0.34 },
  H: { color: 0xf4f4f5, radius: 0.24 },
};

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function makeSphere(
  radius: number,
  color: number,
  transparent = false,
  opacity = 1
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 32, 24),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.32,
      metalness: 0.08,
      transparent,
      opacity,
      depthWrite: !transparent,
    })
  );
  return mesh;
}

function makeBond(
  from: THREE.Vector3,
  to: THREE.Vector3,
  color = 0x94a3b8,
  radius = 0.065
): THREE.Mesh {
  const direction = new THREE.Vector3().subVectors(to, from);
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, direction.length(), 16),
    new THREE.MeshStandardMaterial({ color, roughness: 0.4 })
  );
  mesh.position.copy(from).add(to).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(V(0, 1, 0), direction.normalize());
  return mesh;
}

function makeDoubleBond(
  from: THREE.Vector3,
  to: THREE.Vector3,
  group: THREE.Group,
  color = 0xe2e8f0
) {
  const direction = new THREE.Vector3().subVectors(to, from).normalize();
  const perpendicular = new THREE.Vector3(-direction.y, direction.x, 0).normalize();
  const offset = perpendicular.multiplyScalar(0.085);
  group.add(makeBond(from.clone().add(offset), to.clone().add(offset), color, 0.045));
  group.add(makeBond(from.clone().sub(offset), to.clone().sub(offset), color, 0.045));
}

function makeLabel(text: string, color: string, fontSize = 54): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.Sprite();
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.font = `700 ${fontSize}px system-ui, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = color;
  context.shadowColor = "rgba(0,0,0,.7)";
  context.shadowBlur = 8;
  context.fillText(text, 160, 64);
  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false })
  );
  sprite.scale.set(1.05, 0.42, 1);
  return sprite;
}

function addPiCloud(group: THREE.Group, carbon: THREE.Vector3, oxygen: THREE.Vector3) {
  const midpoint = carbon.clone().add(oxygen).multiplyScalar(0.5);
  const axis = new THREE.Vector3().subVectors(oxygen, carbon).normalize();
  const length = carbon.distanceTo(oxygen) * 0.78;

  // Stylised p-orbital lobes: one above and one below the molecular plane.
  [1, -1].forEach((sign) => {
    const lobe = makeSphere(1, 0x8b5cf6, true, 0.26);
    lobe.scale.set(length * 0.52, 0.48, 0.34);
    lobe.position.set(midpoint.x, midpoint.y, sign * 0.48);
    lobe.rotation.z = Math.atan2(axis.y, axis.x);
    group.add(lobe);

    const inner = makeSphere(1, 0xc4b5fd, true, 0.18);
    inner.scale.set(length * 0.36, 0.31, 0.25);
    inner.position.set(midpoint.x, midpoint.y, sign * 0.48);
    inner.rotation.z = Math.atan2(axis.y, axis.x);
    group.add(inner);
  });
}

function addDipoleArrow(group: THREE.Group, from: THREE.Vector3, to: THREE.Vector3) {
  const direction = new THREE.Vector3().subVectors(to, from).normalize();
  const start = from.clone().lerp(to, 0.24).add(V(0, 0, 0.28));
  const end = to.clone().lerp(from, 0.2).add(V(0, 0, 0.28));
  const arrow = new THREE.ArrowHelper(direction, start, start.distanceTo(end), 0xf59e0b, 0.22, 0.13);
  group.add(arrow);
  const plus = makeLabel("δ+", "#60a5fa", 48);
  plus.position.copy(from.clone().add(V(-0.05, -0.55, 0.35)));
  group.add(plus);
  const minus = makeLabel("δ−", "#f87171", 48);
  minus.position.copy(to.clone().add(V(0.15, -0.55, 0.35)));
  group.add(minus);
}

export default function CarbonylGroupGeometry({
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

  const [mode, setMode] = useState<ViewMode>("geometry");
  const [rotating, setRotating] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const buildMolecule = useCallback((currentMode: ViewMode) => {
    const group = new THREE.Group();

    // Generic carbonyl group: R₂C=O. The molecular framework lies in the XY plane.
    const carbon = V(0, 0, 0);
    const oxygen = V(1.35, 0, 0);
    const r1 = V(-0.78, 1.35, 0);
    const r2 = V(-0.78, -1.35, 0);

    group.add(makeBond(carbon, r1, 0x94a3b8, 0.07));
    group.add(makeBond(carbon, r2, 0x94a3b8, 0.07));
    makeDoubleBond(carbon, oxygen, group, currentMode === "polarity" ? 0xf59e0b : 0xe2e8f0);

    const r1Atom = makeSphere(CPK.R.radius, CPK.R.color);
    r1Atom.position.copy(r1);
    group.add(r1Atom);
    const r2Atom = makeSphere(CPK.R.radius, CPK.R.color);
    r2Atom.position.copy(r2);
    group.add(r2Atom);

    const cAtom = makeSphere(CPK.C.radius, currentMode === "polarity" ? 0x2563eb : CPK.C.color);
    cAtom.position.copy(carbon);
    group.add(cAtom);
    const oAtom = makeSphere(CPK.O.radius, currentMode === "polarity" ? 0xf87171 : CPK.O.color);
    oAtom.position.copy(oxygen);
    group.add(oAtom);

    if (currentMode === "pi") {
      addPiCloud(group, carbon, oxygen);
      const pLabel = makeLabel("π electron cloud", "#c4b5fd", 42);
      pLabel.position.set(0.7, 0.15, 1.1);
      group.add(pLabel);
      const planeLabel = makeLabel("Molecular plane", "#cbd5e1", 38);
      planeLabel.position.set(-0.3, -1.55, 0.05);
      group.add(planeLabel);
    }

    if (currentMode === "polarity") {
      addDipoleArrow(group, carbon, oxygen);
      const bondLabel = makeLabel("Cδ+ = Oδ−", "#fbbf24", 44);
      bondLabel.position.set(0.72, 0.55, 0.3);
      group.add(bondLabel);
    }

    if (currentMode === "geometry") {
      const cLabel = makeLabel("sp² carbon", "#93c5fd", 42);
      cLabel.position.set(-0.05, -0.58, 0.2);
      group.add(cLabel);
      const oLabel = makeLabel("oxygen", "#fca5a5", 42);
      oLabel.position.set(1.55, -0.55, 0.2);
      group.add(oLabel);
      const rLabel1 = makeLabel("R", "#cbd5e1", 42);
      rLabel1.position.copy(r1.clone().add(V(-0.15, 0.45, 0.1)));
      group.add(rLabel1);
      const rLabel2 = makeLabel("R", "#cbd5e1", 42);
      rLabel2.position.copy(r2.clone().add(V(-0.15, -0.45, 0.1)));
      group.add(rLabel2);
    }

    return group;
  }, []);

  useEffect(() => {
    const element = mountRef.current;
    if (!element) return;

    const width = element.clientWidth || 600;
    const height = element.clientHeight || 420;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x0f172a, 1);
    element.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0.25, 0.2, 7.8);
    camera.lookAt(0.2, 0, 0);
    cameraRef.current = camera;

    scene.add(new THREE.AmbientLight(0xffffff, 1.45));
    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(5, 7, 8);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x94a3b8, 0.9);
    fill.position.set(-5, -3, -5);
    scene.add(fill);
    const rim = new THREE.PointLight(0xa855f7, 1.25, 18);
    rim.position.set(0, 4, -4);
    scene.add(rim);

    const grid = new THREE.GridHelper(10, 20, 0x334155, 0x1e293b);
    grid.position.y = -2.1;
    scene.add(grid);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.autoRotate = rotating;
    controls.autoRotateSpeed = 1.1;
    controls.minDistance = 3;
    controls.maxDistance = 16;
    controls.target.set(0.2, 0, 0);
    controlsRef.current = controls;

    const molecule = buildMolecule(mode);
    scene.add(molecule);
    moleculeRef.current = molecule;

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const nextWidth = entry.contentRect.width;
      const nextHeight = entry.contentRect.height;
      if (nextWidth > 0 && nextHeight > 0) {
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(nextWidth, nextHeight);
      }
    });
    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(frameRef.current);
      controls.dispose();
      molecule.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            if ("map" in material && material.map) material.map.dispose();
            material.dispose();
          });
        }
        if (object instanceof THREE.Sprite) {
          const material = object.material as THREE.SpriteMaterial;
          material.map?.dispose();
          material.dispose();
        }
      });
      renderer.dispose();
      if (element.contains(renderer.domElement)) element.removeChild(renderer.domElement);
      rendererRef.current = null;
      sceneRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      moleculeRef.current = null;
    };
    // The scene is intentionally created once; mode changes rebuild only the molecule.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = rotating;
  }, [rotating]);

  useEffect(() => {
    const scene = sceneRef.current;
    const previous = moleculeRef.current;
    if (!scene || !previous) return;

    scene.remove(previous);
    previous.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => {
          if ("map" in material && material.map) material.map.dispose();
          material.dispose();
        });
      }
      if (object instanceof THREE.Sprite) {
        const material = object.material as THREE.SpriteMaterial;
        material.map?.dispose();
        material.dispose();
      }
    });

    const next = buildMolecule(mode);
    scene.add(next);
    moleculeRef.current = next;
  }, [mode, buildMolecule]);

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
    const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const zoom = (factor: number) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.sub(controls.target).multiplyScalar(factor).add(controls.target);
    controls.update();
  };

  const resetView = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.set(0.25, 0.2, 7.8);
    controls.target.set(0.2, 0, 0);
    controls.update();
  };

  const modeButtons: { key: ViewMode; label: string }[] = [
    { key: "geometry", label: "sp² Geometry" },
    { key: "pi", label: "π Bond & Orbital" },
    { key: "polarity", label: "Bond Polarity" },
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
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-2xl ${
        isFullscreen ? "fixed inset-0 z-50 h-screen w-screen rounded-none border-0" : "h-full min-h-[580px] w-full"
      }`}
    >
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 px-5 pb-3 pt-4 backdrop-blur-md">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-purple-300">
              <Sparkles className="h-3 w-3 text-purple-400" />
              Interactive 3D Simulation
            </span>
            <span className="rounded border border-slate-700 bg-slate-800 px-2 py-0.5 font-mono text-xs font-semibold text-slate-300">
              R₂C=O
            </span>
          </div>
          <h2 className="text-base font-bold tracking-tight text-white sm:text-lg">
            Carbonyl Group Geometry &amp; Polarity
          </h2>
        </div>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800/80 p-2 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          aria-label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/60 bg-slate-900/40 px-5 py-2.5 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          {modeButtons.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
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
            type="button"
            onClick={() => setRotating((value) => !value)}
            className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
              rotating
                ? "border-purple-500/50 bg-purple-950/80 text-purple-200"
                : "border-slate-700 bg-slate-800/80 text-slate-400 hover:text-white"
            }`}
            title={rotating ? "Pause Auto-Rotation" : "Start Auto-Rotation"}
          >
            {rotating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{rotating ? "Pause" : "Rotate"}</span>
          </button>
          <div className="mx-1 h-4 w-px bg-slate-800" />
          <button type="button" onClick={() => zoom(0.85)} className="cursor-pointer rounded-xl border border-slate-700/60 bg-slate-800/80 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white" title="Zoom In" aria-label="Zoom In">
            <ZoomIn className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => zoom(1.18)} className="cursor-pointer rounded-xl border border-slate-700/60 bg-slate-800/80 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white" title="Zoom Out" aria-label="Zoom Out">
            <ZoomOut className="h-4 w-4" />
          </button>
          <button type="button" onClick={resetView} className="cursor-pointer rounded-xl border border-slate-700/60 bg-slate-800/80 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white" title="Reset View" aria-label="Reset View">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/60 bg-slate-900/30 px-5 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <Layers className="h-3.5 w-3.5 text-purple-400" />
            Element Legend:
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-200"><span className="inline-block h-3 w-3 rounded-full border border-slate-600 bg-[#3f3f46]" /> Carbon (C)</span>
          <span className="inline-flex items-center gap-1.5 text-slate-200"><span className="inline-block h-3 w-3 rounded-full border border-red-400 bg-[#ef4444]" /> Oxygen (O)</span>
          <span className="inline-flex items-center gap-1.5 text-slate-200"><span className="inline-block h-3 w-3 rounded-full border border-slate-500 bg-[#64748b]" /> Generic group (R)</span>
          {mode === "pi" && <span className="inline-flex items-center gap-1.5 text-purple-200"><span className="inline-block h-3 w-3 rounded-full bg-purple-400/70" /> π electron cloud</span>}
          {mode === "polarity" && <span className="inline-flex items-center gap-1.5 text-amber-200"><span className="inline-block h-1 w-4 rounded bg-amber-400" /> Dipole direction</span>}
        </div>
        <span className="hidden text-[11px] text-slate-400 md:inline">Scroll / pinch to zoom • Drag to rotate</span>
      </div>

      <div ref={mountRef} className="relative min-h-[380px] w-full flex-1 cursor-grab active:cursor-grabbing" />

      <div className="border-t border-slate-800/80 bg-slate-900/80 px-5 py-3.5 text-xs">
        {mode === "geometry" && (
          <div className="space-y-1 leading-relaxed text-slate-300">
            <p><strong className="text-white">Shape around carbonyl carbon: </strong>The carbonyl carbon is <span className="font-mono text-purple-300">sp² hybridised</span> and has a trigonal planar arrangement. The three σ bonds lie in one plane.</p>
            <p><strong className="text-white">Bond angle: </strong>The angles around the carbonyl carbon are approximately 120°. The model uses two generic R groups to represent the groups attached to C.</p>
            <p><strong className="text-white">Explore: </strong>Drag the model to view the same planar framework from different directions. The apparent shape changes with your viewing angle, but the atoms remain in one plane.</p>
          </div>
        )}
        {mode === "pi" && (
          <div className="space-y-1 leading-relaxed text-slate-300">
            <p><strong className="text-purple-300">π bond: </strong>The unhybridised p orbitals on carbon and oxygen overlap sideways. The shared π electron density is shown as translucent lobes above and below the molecular plane.</p>
            <p><strong className="text-white">Remember: </strong>The C=O double bond consists of one σ bond and one π bond. The π cloud is not a separate atom or a solid object; it represents a region where π-electron probability is high.</p>
            <p><strong className="text-white">Why 3D matters: </strong>Orbit the structure to see that the π electron cloud extends on both sides of the plane containing the atoms.</p>
          </div>
        )}
        {mode === "polarity" && (
          <div className="space-y-1 leading-relaxed text-slate-300">
            <p><strong className="text-blue-300">Carbon (δ+): </strong>Oxygen is more electronegative than carbon, so the C=O bond is polarised towards oxygen. The carbonyl carbon carries a partial positive charge.</p>
            <p><strong className="text-red-300">Oxygen (δ−): </strong>The oxygen atom carries a partial negative charge. This makes the carbonyl carbon an important site for nucleophilic attack in aldehydes and ketones.</p>
            <p><strong className="text-white">Dipole arrow: </strong>The amber arrow points towards the more electronegative oxygen atom (the negative end of the bond).</p>
          </div>
        )}
        <div className="mt-3 flex items-center justify-between border-t border-slate-800/60 pt-2 text-[11px] text-slate-500">
          <span>Left-click drag to rotate • Right-click drag to pan • Scroll / pinch to zoom</span>
          <span className="hidden sm:inline">OrbitControls 3D Engine</span>
        </div>
      </div>
    </div>
  );
}
