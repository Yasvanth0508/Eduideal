"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  RotateCcw,
  Play,
  Pause,
  Box,
  Sparkles,
  Layers,
  Info,
  Maximize2,
} from "lucide-react";
import { SubsectionTitle, CaptionText, MetadataText } from "@/components/ui/typography";

type StateMode = "gas" | "liquid" | "solid" | "solution";

interface ModeInfo {
  id: StateMode;
  label: string;
  badge: string;
  badgeColor: string;
  arrangement: string;
  movement: string;
  intermolecular: string;
  particleCount: number;
}

const MODES: Record<StateMode, ModeInfo> = {
  gas: {
    id: "gas",
    label: "Gas Phase",
    badge: "GAS STATE",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
    arrangement: "Particles are distributed far apart with large empty spaces.",
    movement: "High translational kinetic energy; rapid, random 3D motion in straight paths until colliding.",
    intermolecular: "Negligible attractive forces; particles overcome intermolecular bonds.",
    particleCount: 28,
  },
  liquid: {
    id: "liquid",
    label: "Liquid Phase",
    badge: "LIQUID STATE",
    badgeColor: "bg-sky-100 text-sky-800 border-sky-300",
    arrangement: "Particles are relatively close together with short-range order.",
    movement: "Moderate kinetic energy; particles slide, roll, and tumble over one another continuously.",
    intermolecular: "Intermediate attractive forces; strong enough to maintain a fixed volume, but fluid.",
    particleCount: 64,
  },
  solid: {
    id: "solid",
    label: "Solid Phase",
    badge: "SOLID STATE",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
    arrangement: "Closely packed particles in a highly ordered 3D crystalline lattice.",
    movement: "Low kinetic energy; particles only vibrate around their fixed lattice equilibrium positions.",
    intermolecular: "Maximum attractive forces; holds particles in fixed positions with definite shape and volume.",
    particleCount: 64, // 4x4x4 lattice
  },
  solution: {
    id: "solution",
    label: "Solution (Homogeneous Mixture)",
    badge: "HOMOGENEOUS BINARY SOLUTION",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-300",
    arrangement: "Two distinct particle species (Solvent = Cyan, Solute = Ruby Red) uniformly intermixed.",
    movement: "Solute particles are solvated and dispersed evenly throughout the fluid solvent matrix.",
    intermolecular: "Favorable solute-solvent intermolecular attractions overcome solute-solute lattice forces.",
    particleCount: 72,
  },
};

export function Molecular3DExplorer() {
  const [activeMode, setActiveMode] = useState<StateMode>("gas");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Three.js internal refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animIdRef = useRef<number | null>(null);

  // Particles data structure
  const particlesGroupRef = useRef<THREE.Group | null>(null);
  const particleDataRef = useRef<
    {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      velocity: THREE.Vector3;
      phase: number;
      isSolute: boolean;
    }[]
  >([]);

  const modeInfo = MODES[activeMode];

  // Initialize Three.js Scene
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = container.clientWidth || 580;
    const height = 400;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0f172a"); // Deep space slate
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 7.5);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    // 4. OrbitControls
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3;
    controls.maxDistance = 18;
    controlsRef.current = controls;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight1.position.set(6, 12, 8);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.8);
    dirLight2.position.set(-8, -4, -6);
    scene.add(dirLight2);

    // 6. Bounding Wireframe Box
    const boxGeo = new THREE.BoxGeometry(4.2, 4.2, 4.2);
    const boxMat = new THREE.LineBasicMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.6,
    });
    const wireframeBox = new THREE.LineSegments(
      new THREE.WireframeGeometry(boxGeo),
      boxMat
    );
    scene.add(wireframeBox);

    // 7. Group for Particles
    const particlesGroup = new THREE.Group();
    scene.add(particlesGroup);
    particlesGroupRef.current = particlesGroup;

    // 8. Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animIdRef.current = requestAnimationFrame(animate);
      controls.update();

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Animate particles based on current active mode
      if (isPlaying && particleDataRef.current.length > 0) {
        const bounds = 1.9;

        particleDataRef.current.forEach((item) => {
          if (activeMode === "gas") {
            // Rapid linear translational motion with wall bounce
            item.mesh.position.addScaledVector(item.velocity, delta * 3.5);

            if (Math.abs(item.mesh.position.x) > bounds) {
              item.velocity.x *= -1;
              item.mesh.position.x = Math.sign(item.mesh.position.x) * bounds;
            }
            if (Math.abs(item.mesh.position.y) > bounds) {
              item.velocity.y *= -1;
              item.mesh.position.y = Math.sign(item.mesh.position.y) * bounds;
            }
            if (Math.abs(item.mesh.position.z) > bounds) {
              item.velocity.z *= -1;
              item.mesh.position.z = Math.sign(item.mesh.position.z) * bounds;
            }
          } else if (activeMode === "liquid") {
            // Fluid tumbling and rolling within bottom half
            item.mesh.position.x += Math.sin(time * 2 + item.phase) * delta * 0.7;
            item.mesh.position.y += Math.cos(time * 2.2 + item.phase) * delta * 0.5;
            item.mesh.position.z += Math.sin(time * 1.8 + item.phase) * delta * 0.7;

            // Restrict liquid volume
            if (item.mesh.position.y > 0.4) item.mesh.position.y = 0.4;
            if (item.mesh.position.y < -bounds) item.mesh.position.y = -bounds;
            if (Math.abs(item.mesh.position.x) > bounds) item.mesh.position.x *= 0.95;
            if (Math.abs(item.mesh.position.z) > bounds) item.mesh.position.z *= 0.95;
          } else if (activeMode === "solid") {
            // Subtle harmonic lattice vibration around base equilibrium position
            const vib = 0.06;
            item.mesh.position.x = item.basePos.x + Math.sin(time * 12 + item.phase) * vib;
            item.mesh.position.y = item.basePos.y + Math.cos(time * 14 + item.phase) * vib;
            item.mesh.position.z = item.basePos.z + Math.sin(time * 13 + item.phase) * vib;
          } else if (activeMode === "solution") {
            // Homogeneous binary fluid motion (solute & solvent mixing)
            const speed = item.isSolute ? 0.9 : 0.7;
            item.mesh.position.x += Math.sin(time * 2 + item.phase) * delta * speed;
            item.mesh.position.y += Math.cos(time * 2.5 + item.phase) * delta * (speed * 0.7);
            item.mesh.position.z += Math.sin(time * 1.9 + item.phase) * delta * speed;

            // Soft boundaries
            if (Math.abs(item.mesh.position.x) > bounds) item.mesh.position.x *= 0.98;
            if (Math.abs(item.mesh.position.y) > bounds) item.mesh.position.y *= 0.98;
            if (Math.abs(item.mesh.position.z) > bounds) item.mesh.position.z *= 0.98;
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      camera.aspect = newWidth / height;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
      controls.dispose();
      boxGeo.dispose();
      boxMat.dispose();
      renderer.dispose();
    };
  }, []);

  // Rebuild particles whenever activeMode changes
  useEffect(() => {
    const group = particlesGroupRef.current;
    if (!group) return;

    // Clear previous particles
    while (group.children.length > 0) {
      const child = group.children[0] as THREE.Mesh;
      group.remove(child);
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }

    const newParticleData: {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      velocity: THREE.Vector3;
      phase: number;
      isSolute: boolean;
    }[] = [];

    const sphereGeo = new THREE.SphereGeometry(1, 24, 24);

    if (activeMode === "gas") {
      // 28 fast, widely spaced gas spheres
      const mat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8, // Sky Blue
        roughness: 0.2,
        metalness: 0.2,
      });

      for (let i = 0; i < MODES.gas.particleCount; i++) {
        const mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.scale.setScalar(0.18);
        mesh.position.set(
          (Math.random() - 0.5) * 3.6,
          (Math.random() - 0.5) * 3.6,
          (Math.random() - 0.5) * 3.6
        );

        const velocity = new THREE.Vector3(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2
        ).normalize();

        group.add(mesh);
        newParticleData.push({
          mesh,
          basePos: mesh.position.clone(),
          velocity,
          phase: Math.random() * Math.PI * 2,
          isSolute: false,
        });
      }
    } else if (activeMode === "liquid") {
      // 64 particles packed closely in bottom half of box
      const mat = new THREE.MeshStandardMaterial({
        color: 0x0284c7, // Ocean Blue
        roughness: 0.3,
        metalness: 0.1,
      });

      for (let i = 0; i < MODES.liquid.particleCount; i++) {
        const mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.scale.setScalar(0.24);
        mesh.position.set(
          (Math.random() - 0.5) * 3.2,
          -1.8 + Math.random() * 2.0, // bottom half
          (Math.random() - 0.5) * 3.2
        );

        group.add(mesh);
        newParticleData.push({
          mesh,
          basePos: mesh.position.clone(),
          velocity: new THREE.Vector3(),
          phase: Math.random() * Math.PI * 2,
          isSolute: false,
        });
      }
    } else if (activeMode === "solid") {
      // 4 x 4 x 4 crystalline ordered lattice (64 particles)
      const mat = new THREE.MeshStandardMaterial({
        color: 0x10b981, // Emerald Green
        roughness: 0.2,
        metalness: 0.4,
      });

      const spacing = 0.85;
      const offset = 1.5 * spacing * 0.5;

      for (let x = 0; x < 4; x++) {
        for (let y = 0; y < 4; y++) {
          for (let z = 0; z < 4; z++) {
            const mesh = new THREE.Mesh(sphereGeo, mat);
            mesh.scale.setScalar(0.28);
            const pos = new THREE.Vector3(
              (x - 1.5) * spacing,
              (y - 1.5) * spacing,
              (z - 1.5) * spacing
            );
            mesh.position.copy(pos);

            group.add(mesh);
            newParticleData.push({
              mesh,
              basePos: pos.clone(),
              velocity: new THREE.Vector3(),
              phase: (x + y + z) * 0.8,
              isSolute: false,
            });
          }
        }
      }
    } else if (activeMode === "solution") {
      // 72 particles: 54 Solvent (Cyan) + 18 Solute (Ruby Red #C0222E)
      const solventMat = new THREE.MeshStandardMaterial({
        color: 0x0ea5e9, // Cyan Water
        roughness: 0.3,
      });
      const soluteMat = new THREE.MeshStandardMaterial({
        color: 0xc0222e, // Ruby Red Brand
        roughness: 0.2,
        metalness: 0.3,
      });

      const total = MODES.solution.particleCount;
      for (let i = 0; i < total; i++) {
        const isSolute = i % 4 === 0; // ~25% solute, 75% solvent
        const mesh = new THREE.Mesh(sphereGeo, isSolute ? soluteMat : solventMat);
        mesh.scale.setScalar(isSolute ? 0.3 : 0.22);
        mesh.position.set(
          (Math.random() - 0.5) * 3.4,
          (Math.random() - 0.5) * 3.4,
          (Math.random() - 0.5) * 3.4
        );

        group.add(mesh);
        newParticleData.push({
          mesh,
          basePos: mesh.position.clone(),
          velocity: new THREE.Vector3(),
          phase: Math.random() * Math.PI * 2,
          isSolute,
        });
      }
    }

    particleDataRef.current = newParticleData;
  }, [activeMode]);

  const handleResetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(0, 2.5, 7.5);
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 border-b border-[#E5E5E5] bg-[#FAFAFA]">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="type-metadata font-bold px-3 py-1 rounded-full flex items-center gap-1.5"
            style={{
              background: "var(--brand-tint)",
              color: "var(--brand)",
              border: "1px solid var(--brand-border)",
            }}
          >
            <Box className="w-3.5 h-3.5" />
            <span>THREE.JS 3D MOLECULAR LAB</span>
          </span>
          <MetadataText className="font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-[#555555] border border-[#E5E5E5]">
            Kinetic Molecular Theory
          </MetadataText>
        </div>
        <SubsectionTitle className="text-black">
          3D Model 1: Molecular Particle Explorer
        </SubsectionTitle>
        <CaptionText className="text-[#555555] mt-1 max-w-2xl">
          Interact in real-time 3D to observe how particle distance, arrangement, and mobility differ between pure gas, liquid, solid, and a uniform <strong>homogeneous solution</strong>.
        </CaptionText>

        {/* State Mode Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-6">
          {(["gas", "liquid", "solid", "solution"] as StateMode[]).map((m) => {
            const info = MODES[m];
            const isSelected = activeMode === m;
            return (
              <button
                key={m}
                onClick={() => setActiveMode(m)}
                className={`px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left border cursor-pointer ${
                  isSelected
                    ? "bg-[#C0222E] text-white border-[#C0222E] shadow-xs"
                    : "bg-white text-black border-[#E5E5E5] hover:bg-slate-50"
                }`}
              >
                <div className="font-bold text-sm truncate">{info.label}</div>
                <div
                  className={`text-[11px] font-normal truncate ${
                    isSelected ? "text-red-100" : "text-[#555555]"
                  }`}
                >
                  {m === "solution" ? "Solute + Solvent" : `${m.toUpperCase()} state`}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Canvas Area */}
      <div className="p-6 sm:p-8 space-y-6">
        <div
          ref={containerRef}
          className="w-full h-[400px] rounded-2xl overflow-hidden relative border border-slate-800 shadow-inner"
        >
          <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />

          {/* Canvas Floating Controls */}
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md p-1.5 rounded-xl border border-slate-700 text-white text-xs">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              title={isPlaying ? "Pause Animation" : "Play Animation"}
            >
              {isPlaying ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
            </button>
            <button
              onClick={handleResetCamera}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              title="Reset Camera View"
            >
              <RotateCcw className="w-4 h-4 text-slate-300" />
            </button>
          </div>

          {/* Active Mode Legend Overlay */}
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-slate-950/85 backdrop-blur-md p-3.5 rounded-xl border border-slate-800 text-white text-xs space-y-1 max-w-sm">
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${modeInfo.badgeColor}`}>
                {modeInfo.badge}
              </span>
              <span className="text-slate-400 text-[11px]">Orbit: Drag | Zoom: Scroll</span>
            </div>
            {activeMode === "solution" ? (
              <div className="flex items-center gap-3 pt-1 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C0222E] inline-block" />
                  <span>Solute Particles</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
                  <span>Solvent Medium</span>
                </span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Dynamic Educational Analysis Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5">
            <div className="text-[11px] font-bold text-[#C0222E] uppercase tracking-wider">
              Particle Arrangement
            </div>
            <p className="text-xs text-[#555555] leading-relaxed">
              {modeInfo.arrangement}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5">
            <div className="text-[11px] font-bold text-sky-700 uppercase tracking-wider">
              Mobility & Kinetic Energy
            </div>
            <p className="text-xs text-[#555555] leading-relaxed">
              {modeInfo.movement}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5">
            <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
              Intermolecular Forces
            </div>
            <p className="text-xs text-[#555555] leading-relaxed">
              {modeInfo.intermolecular}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
