"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  Sparkles,
  Info,
} from "lucide-react";

export type SimulationStage = 1 | 2 | 3; // 1 = Before dissolution, 2 = Dissolution in progress, 3 = Dynamic equilibrium
export type SoluteMode = "nacl" | "sugar";

export function DissolutionSimulation3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<SimulationStage>(2);
  const [soluteMode, setSoluteMode] = useState<SoluteMode>("nacl");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1.0);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [webGlSupported, setWebGlSupported] = useState<boolean>(true);

  // References for Three.js objects
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Meshes & groups
  const beakerGroupRef = useRef<THREE.Group | null>(null);
  const crystalMeshGroupRef = useRef<THREE.Group | null>(null);
  const dissolvedGroupRef = useRef<THREE.Group | null>(null);

  // Particles data array
  const dissolvedParticlesRef = useRef<
    {
      mesh: THREE.Mesh;
      vx: number;
      vy: number;
      vz: number;
      type: "na" | "cl" | "sugar";
      state: "dissolved" | "exchanging";
    }[]
  >([]);

  // Build Three.js Scene once on mount
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 420;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color("#FAFAFA");

    // 2. Camera: Centered on origin
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 4.3);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. WebGL Renderer with graceful fallback
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        failIfMajorPerformanceCaveat: false,
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;
    } catch (err) {
      console.warn("WebGL not available. Using SVG simulation.", err);
      setWebGlSupported(false);
      return;
    }

    // 4. OrbitControls centered on (0, 0, 0)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.1;
    controls.minDistance = 2.4;
    controls.maxDistance = 6.5;
    controls.target.set(0, 0, 0);
    controlsRef.current = controls;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight1.position.set(3, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
    dirLight2.position.set(-3, -2, -3);
    scene.add(dirLight2);

    // 6. Complete Beaker Group centered at (0, 0, 0)
    const beakerGroup = new THREE.Group();
    scene.add(beakerGroup);
    beakerGroupRef.current = beakerGroup;

    const beakerHeight = 2.4;
    const beakerRadius = 1.0;

    // Transparent Glass Cylinder (y extends from -1.2 to +1.2)
    const glassGeo = new THREE.CylinderGeometry(
      beakerRadius,
      beakerRadius,
      beakerHeight,
      48,
      1,
      true
    );
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.85,
      ior: 1.5,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.set(0, 0, 0);
    beakerGroup.add(glassMesh);

    // Glass Bottom
    const bottomGeo = new THREE.CircleGeometry(beakerRadius, 48);
    const bottomMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const bottomMesh = new THREE.Mesh(bottomGeo, bottomMat);
    bottomMesh.rotation.x = -Math.PI / 2;
    bottomMesh.position.y = -beakerHeight / 2 + 0.005;
    beakerGroup.add(bottomMesh);

    // Glass Rim Ring
    const rimGeo = new THREE.TorusGeometry(beakerRadius, 0.025, 16, 64);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.2,
      metalness: 0.3,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = beakerHeight / 2;
    beakerGroup.add(rimMesh);

    // Liquid Cylinder (Water)
    const liquidH = 1.7;
    const liquidGeo = new THREE.CylinderGeometry(
      beakerRadius * 0.98,
      beakerRadius * 0.98,
      liquidH,
      48
    );
    const liquidMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0284C7"),
      transparent: true,
      opacity: 0.22,
      roughness: 0.15,
    });
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.y = -beakerHeight / 2 + liquidH / 2;
    beakerGroup.add(liquidMesh);

    // Liquid Meniscus Surface
    const surfaceGeo = new THREE.CircleGeometry(beakerRadius * 0.98, 48);
    const surfaceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0284C7"),
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
      side: THREE.DoubleSide,
    });
    const surfaceMesh = new THREE.Mesh(surfaceGeo, surfaceMat);
    surfaceMesh.rotation.x = -Math.PI / 2;
    surfaceMesh.position.y = -beakerHeight / 2 + liquidH;
    beakerGroup.add(surfaceMesh);

    // Groups for Crystals and Dissolved Particles
    const crystalGroup = new THREE.Group();
    beakerGroup.add(crystalGroup);
    crystalMeshGroupRef.current = crystalGroup;

    const dissolvedGroup = new THREE.Group();
    beakerGroup.add(dissolvedGroup);
    dissolvedGroupRef.current = dissolvedGroup;

    // Animation Loop
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      if (controlsRef.current) {
        controlsRef.current.update();
      }

      // Animate dissolved particles inside liquid column
      if (dissolvedGroupRef.current) {
        const particles = dissolvedParticlesRef.current;
        const maxR = beakerRadius * 0.85;
        const minY = -beakerHeight / 2 + 0.1;
        const maxY = -beakerHeight / 2 + liquidH - 0.08;

        particles.forEach((p) => {
          p.mesh.position.x += p.vx;
          p.mesh.position.y += p.vy;
          p.mesh.position.z += p.vz;

          // Radial bounce
          const r = Math.sqrt(p.mesh.position.x ** 2 + p.mesh.position.z ** 2);
          if (r > maxR) {
            p.vx *= -1;
            p.vz *= -1;
          }

          // Height bounce
          if (p.mesh.position.y < minY) {
            p.mesh.position.y = minY;
            p.vy *= -1;
          }
          if (p.mesh.position.y > maxY) {
            p.mesh.position.y = maxY;
            p.vy *= -1;
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      renderer.dispose();
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  // Update Crystal Lattice & Dissolved Particles based on Stage & Solute
  useEffect(() => {
    const crystalGroup = crystalMeshGroupRef.current;
    const dissolvedGroup = dissolvedGroupRef.current;
    if (!crystalGroup || !dissolvedGroup) return;

    // Clear previous objects
    while (crystalGroup.children.length > 0) {
      crystalGroup.remove(crystalGroup.children[0]);
    }
    while (dissolvedGroup.children.length > 0) {
      dissolvedGroup.remove(dissolvedGroup.children[0]);
    }
    dissolvedParticlesRef.current = [];

    const beakerBaseY = -1.2;

    // 1. Render Undissolved Crystal at Bottom
    // In Stage 1: large solid crystal; In Stage 2: smaller/shrinking; In Stage 3: stable equilibrium bed
    const crystalSphereGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const naMat = new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.1 });
    const clMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.1 });
    const sugarMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.2 });

    const crystalRows = stage === 1 ? 4 : stage === 2 ? 2 : 3;
    const spacing = 0.11;

    for (let x = -crystalRows; x <= crystalRows; x++) {
      for (let z = -crystalRows; z <= crystalRows; z++) {
        for (let y = 0; y < (stage === 1 ? 3 : stage === 2 ? 1 : 2); y++) {
          if (Math.sqrt(x * x + z * z) <= crystalRows) {
            const isNa = (x + y + z) % 2 === 0;
            const mesh = new THREE.Mesh(
              crystalSphereGeo,
              soluteMode === "nacl" ? (isNa ? naMat : clMat) : sugarMat
            );
            mesh.position.set(
              x * spacing + (Math.random() - 0.5) * 0.02,
              beakerBaseY + 0.05 + y * spacing,
              z * spacing + (Math.random() - 0.5) * 0.02
            );
            crystalGroup.add(mesh);
          }
        }
      }
    }

    // 2. Render Dissolved Particles in Bulk Liquid
    // In Stage 1: 0 particles. Stage 2: 25 particles. Stage 3: 50 particles.
    const dissolvedCount = stage === 1 ? 0 : stage === 2 ? 30 : 60;
    const dissolvedGeo = new THREE.SphereGeometry(0.05, 12, 12);

    for (let i = 0; i < dissolvedCount; i++) {
      const isNa = i % 2 === 0;
      const mesh = new THREE.Mesh(
        dissolvedGeo,
        soluteMode === "nacl" ? (isNa ? naMat : clMat) : sugarMat
      );

      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 0.8;
      mesh.position.set(
        Math.cos(angle) * dist,
        beakerBaseY + 0.2 + Math.random() * 1.3,
        Math.sin(angle) * dist
      );

      dissolvedGroup.add(mesh);

      const baseSpeed = 0.006 * speedMultiplier;
      dissolvedParticlesRef.current.push({
        mesh,
        vx: (Math.random() - 0.5) * baseSpeed,
        vy: (Math.random() - 0.5) * baseSpeed,
        vz: (Math.random() - 0.5) * baseSpeed,
        type: soluteMode === "nacl" ? (isNa ? "na" : "cl") : "sugar",
        state: "dissolved",
      });
    }
  }, [stage, soluteMode, speedMultiplier]);

  const handleResetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 0.2, 4.3);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Core 3D Chemistry Simulation
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Dissolution, Crystallisation & Dynamic Equilibrium Simulator
          </h3>
          <p className="text-xs text-slate-600">
            Observe solid solute detachment, ionic hydration shells, and the transition to dynamic saturation equilibrium.
          </p>
        </div>

        {/* Solute Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start sm:self-auto border border-slate-200">
          <button
            onClick={() => setSoluteMode("nacl")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              soluteMode === "nacl"
                ? "bg-white text-slate-900 shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sodium Chloride (NaCl)
          </button>
          <button
            onClick={() => setSoluteMode("sugar")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              soluteMode === "sugar"
                ? "bg-white text-slate-900 shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sugar (Molecular C₁₂H₂₂O₁₁)
          </button>
        </div>
      </div>

      {/* Main Simulation Workspace Grid: 3D Canvas (Left/Center 68%) + Interactive Stage Controller (Right 32%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[68fr_32fr] gap-4 items-stretch">
        {/* 3D Beaker Viewport */}
        <div className="relative w-full h-[380px] sm:h-[420px] bg-[#FAFAFA] rounded-2xl border border-slate-200/80 overflow-hidden shadow-inner flex items-center justify-center">
          <div
            ref={mountRef}
            className={`w-full h-full cursor-grab active:cursor-grabbing ${
              webGlSupported ? "block" : "hidden"
            }`}
          />

          {/* Fallback SVG representation */}
          {!webGlSupported && (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
              <svg viewBox="0 0 300 380" className="w-48 h-56 max-h-[300px]">
                <rect x="70" y="160" width="160" height="180" fill="#0284C7" opacity="0.25" />
                <path
                  d="M 52 40 Q 60 45 68 50 L 68 340 L 232 340 L 232 50 Q 240 45 248 40"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2.5"
                />
                {/* Crystal Bed */}
                <ellipse cx="150" cy="336" rx="50" ry="10" fill={soluteMode === "nacl" ? "#6366f1" : "#d97706"} />
              </svg>
              <span className="text-xs text-slate-500 font-mono mt-2">
                Stage {stage}: {stage === 1 ? "Before Dissolution" : stage === 2 ? "Dissolution in Progress" : "Dynamic Equilibrium"}
              </span>
            </div>
          )}

          {/* Floating Solute Badge */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-300 shadow-2xs flex items-center gap-2 pointer-events-none z-10">
            <span
              className="w-3 h-3 rounded-sm shadow-2xs"
              style={{ backgroundColor: soluteMode === "nacl" ? "#6366F1" : "#D97706" }}
            />
            <span className="text-xs font-bold text-slate-800">
              {soluteMode === "nacl" ? "NaCl (Ionic Crystal)" : "Sugar (Molecular Solute)"}
            </span>
          </div>

          {/* Stage Status Badge */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm pointer-events-none z-10">
            {stage === 1 && "Stage 1: Before Dissolution (Pure Solid Bed)"}
            {stage === 2 && "Stage 2: Active Dissolution (R_dissolution > R_crystallisation)"}
            {stage === 3 && "Stage 3: Dynamic Equilibrium (R_dissolution = R_crystallisation)"}
          </div>

          {/* Ion/Molecule Legend (when showLabels is true) */}
          {showLabels && (
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200 text-[11px] font-sans space-y-1 shadow-2xs pointer-events-none z-10">
              <span className="font-bold text-slate-700 block text-[10px] uppercase">
                Particle Key
              </span>
              {soluteMode === "nacl" ? (
                <>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />
                    <span className="text-slate-700">Na⁺ cation (Hydrated)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                    <span className="text-slate-700">Cl⁻ anion (Hydrated)</span>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                  <span className="text-slate-700">Intact sugar molecule</span>
                </div>
              )}
            </div>
          )}

          {/* Camera Reset & Controls */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 z-20">
            <button
              onClick={() => setShowLabels(!showLabels)}
              className="p-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-600 hover:text-black border border-slate-200 shadow-2xs transition-colors cursor-pointer"
              title={showLabels ? "Hide Particle Labels" : "Show Particle Labels"}
            >
              {showLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={handleResetCamera}
              className="p-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-600 hover:text-black border border-slate-200 shadow-2xs transition-colors cursor-pointer"
              title="Reset 3D Camera View"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Drag to rotate footer note */}
          <div className="absolute bottom-2 right-4 text-[10px] font-mono text-slate-400 select-none pointer-events-none">
            Drag to rotate 3D beaker • Scroll to zoom
          </div>
        </div>

        {/* Right Controller Panel: Stages & Explanations */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Simulation Stages
              </span>
              <span className="text-xs font-mono font-bold text-[#C0222E]">
                {stage} of 3
              </span>
            </div>

            {/* Stage Selector Buttons */}
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { s: 1, label: "1. Initial" },
                { s: 2, label: "2. Dissolving" },
                { s: 3, label: "3. Equilibrium" },
              ].map((item) => (
                <button
                  key={item.s}
                  onClick={() => setStage(item.s as SimulationStage)}
                  className={`py-2 px-1 text-center rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    stage === item.s
                      ? "bg-[#C0222E] text-white border-[#C0222E] shadow-2xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Detailed Stage Explanation Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
              <span className="text-xs font-bold text-slate-900 block">
                {stage === 1 && "Stage 1: Solid Solute Added to Pure Solvent"}
                {stage === 2 && "Stage 2: Active Dissolution in Progress"}
                {stage === 3 && "Stage 3: State of Dynamic Equilibrium"}
              </span>

              <p className="text-xs text-slate-600 leading-relaxed">
                {stage === 1 &&
                  "A solid crystal lattice rests at the bottom of the beaker. Water molecules bombard the crystal faces, preparing to overcome lattice enthalpy via solvation forces."}
                {stage === 2 &&
                  soluteMode === "nacl"
                    ? "Polar water dipoles detach Na⁺ and Cl⁻ ions from the lattice surface. Hydration shells surround each ion, and dissolved ion concentration continuously increases."
                    : "Intact neutral glucose/sugar molecules detach from the molecular crystal via hydrogen-bonding with water, dispersing evenly into solution."}
                {stage === 3 &&
                  "The rate of particles dissolving exactly equals the rate of dissolved particles colliding with solid crystals and separating out (crystallisation). Solute concentration remains constant."}
              </p>

              {/* Chemical Equation Badge */}
              <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg text-center font-mono text-xs font-semibold text-slate-800">
                {stage === 1 && "Solute(solid) + Solvent ⟶ Dissolution begins"}
                {stage === 2 && "Rate(dissolution) > Rate(crystallisation)"}
                {stage === 3 && "Solute + Solvent ⇌ Solution (Equilibrium)"}
              </div>
            </div>

            {/* Educational Note */}
            <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-amber-900 flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
              <span className="text-[11px] leading-tight">
                * Note: Particle count and motion are simplified educational models to demonstrate Le Chatelier dynamic behavior.
              </span>
            </div>
          </div>

          {/* Stepper Navigation Buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
            <button
              onClick={() => setStage((prev) => (prev > 1 ? ((prev - 1) as SimulationStage) : prev))}
              disabled={stage === 1}
              className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              onClick={() => setStage((prev) => (prev < 3 ? ((prev + 1) as SimulationStage) : prev))}
              disabled={stage === 3}
              className="flex-1 py-2 px-3 rounded-lg text-xs font-bold text-white bg-[#C0222E] hover:bg-[#a61a24] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
            >
              <span>Next Stage</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
