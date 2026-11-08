"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  Sparkles,
  Info,
  Maximize2,
  Gauge,
  ArrowDown,
  ArrowUp,
  Layers,
} from "lucide-react";

interface GasParticle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  state: "gas" | "dissolved";
}

export function PistonCompressionSimulation3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Simulation State
  const [pressureAtm, setPressureAtm] = useState<number>(1.0); // 1 to 50 atm
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isSlowMo, setIsSlowMo] = useState<boolean>(false);
  const [showParticleLabels, setShowParticleLabels] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<"interactive" | "comparison">("interactive");

  // Three.js Scene References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Scene Objects
  const pistonGroupRef = useRef<THREE.Group | null>(null);
  const weightsGroupRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<GasParticle[]>([]);
  const targetPistonYRef = useRef<number>(2.4);

  // Derived metrics based on Henry's law (x proportional to p)
  // At 1 atm: ~10 dissolved, ~40 gas
  // At 50 atm: ~42 dissolved, ~8 gas
  const dissolvedFraction = Math.min(0.9, 0.18 + (pressureAtm - 1) * 0.015);
  const dissolvedCount = Math.round(50 * dissolvedFraction);
  const gasCount = 50 - dissolvedCount;
  const collisionRateIndex = Math.round(pressureAtm * 1.8);

  // Update target piston height when pressure changes
  // Initial height at 1 atm = 2.4, compressed height at 50 atm = 0.7
  useEffect(() => {
    // Height inversely related to pressure (Boyle's law conceptual volume compression)
    const normalizedCompression = Math.log10(pressureAtm) / Math.log10(50);
    const targetY = 2.5 - normalizedCompression * 1.7; // 2.5 down to 0.8
    targetPistonYRef.current = targetY;

    // Dynamically update weights representation on top of piston:
    if (weightsGroupRef.current) {
      weightsGroupRef.current.clear();
      const numWeights = Math.min(5, Math.max(1, Math.ceil(pressureAtm / 10)));
      for (let i = 0; i < numWeights; i++) {
        const weightGeo = new THREE.CylinderGeometry(0.55 - i * 0.04, 0.58 - i * 0.04, 0.22, 24);
        const weightMat = new THREE.MeshStandardMaterial({
          color: 0x475569,
          metalness: 0.85,
          roughness: 0.25,
        });
        const weightMesh = new THREE.Mesh(weightGeo, weightMat);
        weightMesh.position.y = 0.15 + i * 0.24;
        weightsGroupRef.current.add(weightMesh);
      }
    }

    // Update particle states based on target dissolved count
    const particles = particlesRef.current;
    let currentDissolved = 0;
    particles.forEach((p, idx) => {
      if (idx < dissolvedCount) {
        p.state = "dissolved";
        (p.mesh.material as THREE.MeshStandardMaterial).color.setHex(0x0284c7); // deep dissolved blue
      } else {
        p.state = "gas";
        (p.mesh.material as THREE.MeshStandardMaterial).color.setHex(0xc0222e); // vibrant gas particle red
      }
    });
  }, [pressureAtm, dissolvedCount]);

  // Initialize Three.js scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = 400;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 6.2);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3.5;
    controls.maxDistance = 10;
    controls.maxPolarAngle = Math.PI / 2 + 0.1;
    controlsRef.current = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 10, 7);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const backLight = new THREE.DirectionalLight(0x94a3b8, 0.6);
    backLight.position.set(-5, -2, -5);
    scene.add(backLight);

    // =========================================================================
    // CYLINDER VESSEL & LIQUID SOLUTION (NCERT Figure 1.1)
    // =========================================================================
    const vesselRadius = 1.4;
    const vesselHeight = 4.0;

    // Outer Glass Cylinder (Transparent)
    const glassGeo = new THREE.CylinderGeometry(vesselRadius, vesselRadius, vesselHeight, 32, 1, true);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.28,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9,
      ior: 1.5,
      side: THREE.DoubleSide,
    });
    const glassCylinder = new THREE.Mesh(glassGeo, glassMat);
    scene.add(glassCylinder);

    // Glass Base Bottom
    const bottomGeo = new THREE.CylinderGeometry(vesselRadius, vesselRadius, 0.08, 32);
    const bottomMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.3,
      roughness: 0.4,
    });
    const bottomMesh = new THREE.Mesh(bottomGeo, bottomMat);
    bottomMesh.position.y = -vesselHeight / 2;
    scene.add(bottomMesh);

    // Lower Liquid Solution (Constant volume between y = -2.0 and y = 0.0)
    const liquidHeight = 2.0;
    const liquidGeo = new THREE.CylinderGeometry(vesselRadius * 0.98, vesselRadius * 0.98, liquidHeight, 32);
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
      transmission: 0.7,
      ior: 1.33,
    });
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.y = -vesselHeight / 2 + liquidHeight / 2;
    scene.add(liquidMesh);

    // Liquid Meniscus Surface Ring
    const surfaceGeo = new THREE.RingGeometry(0.1, vesselRadius * 0.97, 32);
    const surfaceMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
    });
    const surfaceRing = new THREE.Mesh(surfaceGeo, surfaceMat);
    surfaceRing.rotation.x = Math.PI / 2;
    surfaceRing.position.y = 0.0;
    scene.add(surfaceRing);

    // =========================================================================
    // MOVABLE PISTON GROUP (Disk + Central Rod + Weight Blocks)
    // =========================================================================
    const pistonGroup = new THREE.Group();
    pistonGroup.position.y = targetPistonYRef.current;

    // Piston Head Disk
    const pistonHeadGeo = new THREE.CylinderGeometry(vesselRadius * 0.98, vesselRadius * 0.98, 0.15, 32);
    const pistonHeadMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.9,
      roughness: 0.2,
    });
    const pistonHead = new THREE.Mesh(pistonHeadGeo, pistonHeadMat);
    pistonGroup.add(pistonHead);

    // Piston Shaft / Rod
    const rodGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.6, 16);
    const rodMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.3 });
    const rodMesh = new THREE.Mesh(rodGeo, rodMat);
    rodMesh.position.y = 0.85;
    pistonGroup.add(rodMesh);

    // Dynamic Weights Group (W1, W2, W3 as in NCERT Fig 1.1)
    const weightsGroup = new THREE.Group();
    pistonGroup.add(weightsGroup);
    weightsGroupRef.current = weightsGroup;

    scene.add(pistonGroup);
    pistonGroupRef.current = pistonGroup;

    // =========================================================================
    // GAS & DISSOLVED PARTICLES (50 Total Particles)
    // =========================================================================
    const particleRadius = 0.055;
    const particleGeo = new THREE.SphereGeometry(particleRadius, 16, 16);
    const particles: GasParticle[] = [];

    for (let i = 0; i < 50; i++) {
      const isInitialDissolved = i < 10;
      const mat = new THREE.MeshStandardMaterial({
        color: isInitialDissolved ? 0x0284c7 : 0xc0222e,
        roughness: 0.3,
        metalness: 0.2,
      });
      const mesh = new THREE.Mesh(particleGeo, mat);

      // Random position inside cylinder
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * (vesselRadius * 0.8);
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = isInitialDissolved
        ? -1.8 + Math.random() * 1.6 // inside liquid (-2.0 to 0.0)
        : 0.1 + Math.random() * (targetPistonYRef.current - 0.3); // in gas phase (0.0 to piston)

      mesh.position.set(x, y, z);
      scene.add(mesh);

      particles.push({
        mesh,
        vx: (Math.random() - 0.5) * 0.04,
        vy: (Math.random() - 0.5) * 0.04,
        vz: (Math.random() - 0.5) * 0.04,
        state: isInitialDissolved ? "dissolved" : "gas",
      });
    }
    particlesRef.current = particles;

    // Grid Floor
    const grid = new THREE.GridHelper(10, 10, 0xe2e8f0, 0xf1f5f9);
    grid.position.y = -vesselHeight / 2 - 0.05;
    scene.add(grid);

    // =========================================================================
    // ANIMATION LOOP
    // =========================================================================
    let lastTime = performance.now();

    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      controls.update();

      // Smooth piston motion toward target height
      if (pistonGroupRef.current) {
        const curY = pistonGroupRef.current.position.y;
        const targetY = targetPistonYRef.current;
        pistonGroupRef.current.position.y += (targetY - curY) * 0.08;
      }

      const activePistonY = pistonGroupRef.current ? pistonGroupRef.current.position.y : 2.4;
      const speedFactor = isPlaying ? (isSlowMo ? 0.3 : 1.0) : 0;

      // Update particle physics
      if (speedFactor > 0) {
        const rBound = vesselRadius * 0.85;

        particlesRef.current.forEach((p) => {
          p.mesh.position.x += p.vx * speedFactor;
          p.mesh.position.y += p.vy * speedFactor;
          p.mesh.position.z += p.vz * speedFactor;

          // Radial boundary check
          const distFromCenter = Math.sqrt(
            p.mesh.position.x * p.mesh.position.x + p.mesh.position.z * p.mesh.position.z
          );
          if (distFromCenter > rBound) {
            p.vx *= -1;
            p.vz *= -1;
            // nudge inwards
            p.mesh.position.x *= 0.98;
            p.mesh.position.z *= 0.98;
          }

          // Vertical boundaries depend on state
          if (p.state === "dissolved") {
            // Constrained within liquid: -1.95 < y < -0.05
            if (p.mesh.position.y < -1.95) {
              p.mesh.position.y = -1.95;
              p.vy = Math.abs(p.vy);
            } else if (p.mesh.position.y > -0.05) {
              p.mesh.position.y = -0.05;
              p.vy = -Math.abs(p.vy);
            }
          } else {
            // Constrained within gas headspace: 0.05 < y < activePistonY - 0.1
            if (p.mesh.position.y < 0.05) {
              p.mesh.position.y = 0.05;
              p.vy = Math.abs(p.vy);
            } else if (p.mesh.position.y > activePistonY - 0.1) {
              p.mesh.position.y = activePistonY - 0.1;
              p.vy = -Math.abs(p.vy);
            }
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const newWidth = container.clientWidth;
      cameraRef.current.aspect = newWidth / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      if (rendererRef.current?.domElement && container) {
        container.removeChild(rendererRef.current.domElement);
      }
      rendererRef.current?.dispose();
    };
  }, [isPlaying, isSlowMo]);

  // Adjust pressure handler
  const handlePressureChange = (newVal: number) => {
    setPressureAtm(Math.max(1, Math.min(50, Math.round(newVal))));
  };

  const handleReset = () => {
    setPressureAtm(1.0);
    setIsPlaying(true);
    setIsSlowMo(false);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* Top Banner & Header */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              NCERT Figure 1.1 • Interactive 3D Experiment
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Dynamic Piston Compression & Gas Solubility
          </h3>
          <p className="text-xs text-slate-600">
            Compress the gas above the solution phase to observe increased molecular collision rates and proportional dissolution into the liquid.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            onClick={() => setViewMode(viewMode === "interactive" ? "comparison" : "interactive")}
            className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-[#C0222E]" />
            <span>{viewMode === "interactive" ? "NCERT (a) vs (b) View" : "3D Piston View"}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title="Reset to 1 atm"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Simulation Area */}
      {viewMode === "interactive" ? (
        <div className="px-4 sm:px-6 space-y-4">
          {/* 3D Canvas Container */}
          <div className="relative w-full h-[380px] bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

            {/* In-Canvas Floating Metric Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
              <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs text-xs font-mono">
                <span className="text-slate-500 font-sans block text-[10px] font-bold uppercase">
                  Applied Pressure
                </span>
                <span className="text-slate-900 font-bold text-sm">
                  {pressureAtm.toFixed(1)} atm ({Math.round(pressureAtm * 1.013)} bar)
                </span>
              </div>
              <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs text-xs">
                <span className="text-slate-500 text-[10px] font-bold uppercase block">
                  Dynamic State
                </span>
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Rate(in) = Rate(out)
                </span>
              </div>
            </div>

            {/* In-Canvas Legend */}
            <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md p-2.5 rounded-lg border border-slate-200 shadow-2xs text-[11px] space-y-1.5 pointer-events-none">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C0222E]" />
                <span className="text-slate-700 font-medium">Gas Phase ({gasCount} particles)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7]" />
                <span className="text-slate-700 font-medium">Dissolved in Liquid ({dissolvedCount} particles)</span>
              </div>
              <div className="text-[10px] text-slate-500 pt-0.5 border-t border-slate-200">
                Rotate: Drag • Zoom: Scroll
              </div>
            </div>
          </div>

          {/* Interactive Controls Bar */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
            {/* Slider & Quick Adjust Buttons */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 flex items-center gap-1.5">
                  <Gauge className="w-4 h-4 text-[#C0222E]" />
                  External Pressure Applied by Piston:
                </span>
                <span className="font-mono font-bold text-[#C0222E] text-sm">
                  {pressureAtm} atm
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handlePressureChange(pressureAtm - 5)}
                  disabled={pressureAtm <= 1}
                  className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Decrease Pressure"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>

                <input
                  type="range"
                  min="1"
                  max="50"
                  step="1"
                  value={pressureAtm}
                  onChange={(e) => handlePressureChange(Number(e.target.value))}
                  className="flex-1 accent-[#C0222E] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />

                <button
                  type="button"
                  onClick={() => handlePressureChange(pressureAtm + 5)}
                  disabled={pressureAtm >= 50}
                  className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Increase Pressure"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>1 atm (Initial State a)</span>
                <span>25 atm (Moderate)</span>
                <span>50 atm (Compressed State b)</span>
              </div>
            </div>

            {/* Action Bar: Play/Pause, Slow-mo, Preset Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>

                <button
                  onClick={() => setIsSlowMo(!isSlowMo)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    isSlowMo
                      ? "bg-amber-50 border-amber-300 text-amber-900"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Slow-Motion
                </button>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-semibold text-slate-500 mr-1">Presets:</span>
                <button
                  onClick={() => handlePressureChange(1)}
                  className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                    pressureAtm === 1
                      ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Fig 1.1(a) [1 atm]
                </button>
                <button
                  onClick={() => handlePressureChange(25)}
                  className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                    pressureAtm === 25
                      ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  25 atm
                </button>
                <button
                  onClick={() => handlePressureChange(50)}
                  className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                    pressureAtm === 50
                      ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Fig 1.1(b) [50 atm]
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Side-by-Side NCERT Comparison (Fig 1.1a vs Fig 1.1b) */
        <div className="p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* State (a): Initial Pressure */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="text-xs font-bold text-slate-900 font-mono">
                  Fig 1.1 (a) Initial Condition: P = 1 atm
                </span>
                <span className="text-[11px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-bold">
                  Weight W₁
                </span>
              </div>
              <div className="h-44 bg-white border border-slate-200 rounded-lg flex flex-col justify-between p-3 relative overflow-hidden">
                {/* Piston at top */}
                <div className="w-full h-4 bg-slate-600 rounded flex items-center justify-center text-[10px] text-white font-bold">
                  Piston (W₁)
                </div>
                {/* Gas Area */}
                <div className="flex-1 flex flex-wrap gap-2 items-center justify-center p-2 opacity-80">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <span key={i} className="w-2 h-2 rounded-full bg-[#C0222E]" />
                  ))}
                </div>
                {/* Liquid Area */}
                <div className="w-full h-20 bg-sky-100 border-t border-sky-300 rounded-b p-2 flex flex-wrap gap-2 items-center justify-center">
                  <span className="text-[10px] text-sky-800 font-bold absolute bottom-1 left-2">
                    Solution Phase
                  </span>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span key={i} className="w-2 h-2 rounded-full bg-[#0284C7]" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dynamic equilibrium exists where rate of gas molecules entering the solution equals rate of molecules leaving. Dissolved concentration is low.
              </p>
            </div>

            {/* State (b): Compressed Pressure */}
            <div className="p-4 bg-red-50/40 border border-red-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-red-200">
                <span className="text-xs font-bold text-slate-900 font-mono">
                  Fig 1.1 (b) Compressed: P &gt;&gt; 1 atm
                </span>
                <span className="text-[11px] bg-[#C0222E] text-white px-2 py-0.5 rounded font-bold">
                  Weights W₁ + W₂ + W₃
                </span>
              </div>
              <div className="h-44 bg-white border border-slate-200 rounded-lg flex flex-col justify-between p-3 relative overflow-hidden">
                {/* Compressed Piston */}
                <div className="w-full h-5 bg-slate-800 rounded flex items-center justify-center text-[10px] text-white font-bold mt-8">
                  Piston Compressed (W₁ + W₂ + W₃)
                </div>
                {/* Gas Area (small volume, dense) */}
                <div className="h-10 flex flex-wrap gap-1 items-center justify-center p-1 bg-red-50/60">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className="w-2 h-2 rounded-full bg-[#C0222E]" />
                  ))}
                </div>
                {/* Liquid Area with more dissolved particles */}
                <div className="w-full h-20 bg-sky-100 border-t border-sky-300 rounded-b p-2 flex flex-wrap gap-2 items-center justify-center">
                  <span className="text-[10px] text-sky-800 font-bold absolute bottom-1 left-2">
                    Solution Phase (High Concentration)
                  </span>
                  {Array.from({ length: 22 }).map((_, i) => (
                    <span key={i} className="w-2 h-2 rounded-full bg-[#0284C7]" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Compressing gas into smaller volume increases collision frequency against liquid surface. More gas enters solution until higher equilibrium concentration is established.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 4 Quantitative Data Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-4 sm:px-6 pb-6">
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
            Applied Pressure
          </span>
          <span className="text-base font-bold text-slate-900 font-mono">
            {pressureAtm} atm
          </span>
          <span className="text-[11px] text-slate-500 block">
            {pressureAtm === 1 ? "Standard atmospheric" : `${pressureAtm}x compressed`}
          </span>
        </div>

        <div className="p-3 bg-sky-50/60 border border-sky-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">
            Dissolved Gas Count
          </span>
          <span className="text-base font-bold text-sky-950 font-mono">
            {dissolvedCount} particles
          </span>
          <span className="text-[11px] text-sky-700 block">
            {(dissolvedFraction * 100).toFixed(0)}% in liquid phase
          </span>
        </div>

        <div className="p-3 bg-red-50/60 border border-red-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-red-800 block">
            Surface Collision Rate
          </span>
          <span className="text-base font-bold text-red-950 font-mono">
            {collisionRateIndex} Z-units
          </span>
          <span className="text-[11px] text-red-700 block">
            Proportional to pressure
          </span>
        </div>

        <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
            Equilibrium Status
          </span>
          <span className="text-sm font-bold text-emerald-950 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Dynamic Balance
          </span>
          <span className="text-[11px] text-emerald-700 block">
            Rate(in) = Rate(out)
          </span>
        </div>
      </div>
    </div>
  );
}
