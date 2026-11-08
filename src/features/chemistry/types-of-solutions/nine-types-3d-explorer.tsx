"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  RotateCcw,
  Play,
  Pause,
  Box,
  CheckCircle2,
  Layers,
  Sparkles,
} from "lucide-react";
import { SubsectionTitle, CaptionText, MetadataText } from "@/components/ui/typography";

type MatterState = "Gas" | "Liquid" | "Solid";

interface CombinationDetail {
  example: string;
  chemicalFormula: string;
  explanation: string;
  solventRole: string;
  soluteColor: number; // hex
  solventColor: number; // hex
  soluteLabel: string;
  solventLabel: string;
}

const COMBINATIONS: Record<string, CombinationDetail> = {
  "Gas-Gas": {
    example: "Mixture of Oxygen (O₂) and Nitrogen (N₂) gases (Air)",
    chemicalFormula: "O₂ + N₂",
    explanation:
      "Two gases mix spontaneously in all proportions. Large intermolecular distances allow complete and uniform interpenetration of both gas species.",
    solventRole: "Nitrogen (N₂) forms ~78% of the gas mixture and serves as the continuous gaseous solvent.",
    soluteColor: 0xef4444, // Red (O₂)
    solventColor: 0x38bdf8, // Sky Blue (N₂)
    soluteLabel: "Oxygen (O₂) Gas",
    solventLabel: "Nitrogen (N₂) Solvent",
  },
  "Liquid-Gas": {
    example: "Chloroform (CHCl₃) mixed with Nitrogen (N₂) gas",
    chemicalFormula: "CHCl₃(vap) in N₂(g)",
    explanation:
      "Volatile chloroform liquid evaporates into nitrogen gas, creating a gaseous solution where chloroform molecules are dispersed as vapor.",
    solventRole: "Nitrogen gas is present in excess and determines the gaseous state of the final solution.",
    soluteColor: 0xf59e0b, // Amber (CHCl₃ vapor)
    solventColor: 0x38bdf8, // Sky Blue (N₂)
    soluteLabel: "Chloroform Vapor (Liquid Origin)",
    solventLabel: "Nitrogen (N₂) Gas Solvent",
  },
  "Solid-Gas": {
    example: "Camphor in Nitrogen (N₂) gas",
    chemicalFormula: "C₁₀H₁₆O in N₂(g)",
    explanation:
      "Camphor undergoes sublimation (solid to vapor directly). Individual camphor molecules become dispersed evenly in the nitrogen gas stream.",
    solventRole: "Nitrogen gas carries and solvates the sublimated organic camphor molecules.",
    soluteColor: 0xa855f7, // Purple (Camphor)
    solventColor: 0x38bdf8, // Sky Blue (N₂)
    soluteLabel: "Camphor Molecules (Solid Origin)",
    solventLabel: "Nitrogen (N₂) Gas Solvent",
  },
  "Gas-Liquid": {
    example: "Oxygen (O₂) dissolved in Water (H₂O)",
    chemicalFormula: "O₂(aq) in H₂O(l)",
    explanation:
      "Gas molecules occupy intermolecular voids between liquid water molecules, stabilized by dipole-induced dipole interactions (vital for aquatic respiration).",
    solventRole: "Water is the liquid solvent and dissolves O₂ under Henry's Law equilibrium.",
    soluteColor: 0xef4444, // Red (O₂)
    solventColor: 0x0284c7, // Deep Blue (Water)
    soluteLabel: "Dissolved O₂ Gas Molecules",
    solventLabel: "Water (H₂O) Liquid Solvent",
  },
  "Liquid-Liquid": {
    example: "Ethanol (C₂H₅OH) dissolved in Water (H₂O)",
    chemicalFormula: "C₂H₅OH + H₂O",
    explanation:
      "Miscible liquids that form strong intermolecular hydrogen bonds with each other across all volume fractions.",
    solventRole: "Water is present in larger volume and acts as the bulk polar solvent.",
    soluteColor: 0xf59e0b, // Amber (Ethanol)
    solventColor: 0x0284c7, // Deep Blue (Water)
    soluteLabel: "Ethanol (Liquid Solute)",
    solventLabel: "Water (Liquid Solvent)",
  },
  "Solid-Liquid": {
    example: "Glucose (C₆H₁₂O₆) dissolved in Water (H₂O)",
    chemicalFormula: "C₆H₁₂O₆(aq)",
    explanation:
      "Crystalline solid glucose dissolves as its polar hydroxyl (-OH) groups form extensive hydrogen bonds with surrounding water molecules.",
    solventRole: "Water provides the continuous liquid medium and builds hydration shells around each glucose ring.",
    soluteColor: 0x10b981, // Emerald (Glucose)
    solventColor: 0x0284c7, // Deep Blue (Water)
    soluteLabel: "Glucose (Solid Solute)",
    solventLabel: "Water (Liquid Solvent)",
  },
  "Gas-Solid": {
    example: "Solution of Hydrogen (H₂) in Palladium (Pd)",
    chemicalFormula: "H₂ in Pd (Interstitial Alloy)",
    explanation:
      "Hydrogen molecules dissociate at the palladium surface into hydrogen atoms, which occlude and fit into tetrahedral/octahedral interstices of the Pd metal lattice.",
    solventRole: "Solid palladium metal lattice serves as the host matrix for the interstitial gas atoms.",
    soluteColor: 0xf43f5e, // Rose (Atomic H)
    solventColor: 0x94a3b8, // Silver/Slate (Palladium Lattice)
    soluteLabel: "Hydrogen Atoms (Gas Solute)",
    solventLabel: "Palladium (Pd) Solid Solvent",
  },
  "Liquid-Solid": {
    example: "Amalgam of Mercury (Hg) with Sodium (Na)",
    chemicalFormula: "Na-Hg (Amalgam)",
    explanation:
      "Liquid mercury dissolves into solid sodium metal to form an intermetallic solid solution with metallic bonding.",
    solventRole: "Solid sodium provides the metallic framework hosting dispersed mercury atoms.",
    soluteColor: 0x06b6d4, // Cyan (Mercury)
    solventColor: 0xe2e8f0, // Metallic (Sodium)
    soluteLabel: "Mercury (Liquid Solute)",
    solventLabel: "Sodium (Solid Solvent)",
  },
  "Solid-Solid": {
    example: "Copper (Cu) dissolved in Gold (Au) — 22-Carat Gold",
    chemicalFormula: "Cu in Au (Substitutional Alloy)",
    explanation:
      "Substitutional solid solution where copper atoms replace gold atoms directly in the face-centered cubic crystal lattice, increasing metal hardness.",
    solventRole: "Gold constitutes ~91.6% of the crystal lattice and acts as the solid solvent.",
    soluteColor: 0xb45309, // Copper Bronze
    solventColor: 0xfacc15, // Golden Yellow
    soluteLabel: "Copper (Solid Solute)",
    solventLabel: "Gold (Solid Solvent)",
  },
};

export function NineTypes3DExplorer() {
  const [solventState, setSolventState] = useState<MatterState>("Liquid");
  const [soluteState, setSoluteState] = useState<MatterState>("Solid");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animIdRef = useRef<number | null>(null);

  const particlesGroupRef = useRef<THREE.Group | null>(null);
  const itemsRef = useRef<
    {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      velocity: THREE.Vector3;
      phase: number;
      isSolute: boolean;
    }[]
  >([]);

  const comboKey = `${soluteState}-${solventState}`;
  const combo = COMBINATIONS[comboKey] || COMBINATIONS["Solid-Liquid"];

  // Initialize Three Scene
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = container.clientWidth || 580;
    const height = 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#090d16");
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.8, 7.8);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3;
    controls.maxDistance = 18;
    controlsRef.current = controls;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight1.position.set(5, 10, 8);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.8);
    dirLight2.position.set(-6, -6, -6);
    scene.add(dirLight2);

    // Box bounds
    const boxGeo = new THREE.BoxGeometry(4.2, 4.2, 4.2);
    const boxMat = new THREE.LineBasicMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.5,
    });
    const wireframe = new THREE.LineSegments(new THREE.WireframeGeometry(boxGeo), boxMat);
    scene.add(wireframe);

    const group = new THREE.Group();
    scene.add(group);
    particlesGroupRef.current = group;

    let clock = new THREE.Clock();

    const animate = () => {
      animIdRef.current = requestAnimationFrame(animate);
      controls.update();

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      if (isPlaying && itemsRef.current.length > 0) {
        const bounds = 1.9;

        itemsRef.current.forEach((item) => {
          if (solventState === "Gas") {
            // Rapid high-mobility 3D gas dispersal
            item.mesh.position.addScaledVector(item.velocity, delta * 3);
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
          } else if (solventState === "Liquid") {
            // Fluid rolling motion
            item.mesh.position.x += Math.sin(time * 2 + item.phase) * delta * 0.7;
            item.mesh.position.y += Math.cos(time * 2.3 + item.phase) * delta * 0.5;
            item.mesh.position.z += Math.sin(time * 1.8 + item.phase) * delta * 0.7;

            if (item.mesh.position.y > 0.8) item.mesh.position.y = 0.8;
            if (item.mesh.position.y < -bounds) item.mesh.position.y = -bounds;
            if (Math.abs(item.mesh.position.x) > bounds) item.mesh.position.x *= 0.98;
            if (Math.abs(item.mesh.position.z) > bounds) item.mesh.position.z *= 0.98;
          } else {
            // Solid matrix: slight harmonic vibration
            const amp = item.isSolute && soluteState === "Gas" ? 0.12 : 0.04;
            item.mesh.position.x = item.basePos.x + Math.sin(time * 10 + item.phase) * amp;
            item.mesh.position.y = item.basePos.y + Math.cos(time * 11 + item.phase) * amp;
            item.mesh.position.z = item.basePos.z + Math.sin(time * 12 + item.phase) * amp;
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      camera.aspect = container.clientWidth / height;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, height);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      ro.disconnect();
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
      controls.dispose();
      boxGeo.dispose();
      boxMat.dispose();
      renderer.dispose();
    };
  }, []);

  // Rebuild particles when soluteState or solventState changes
  useEffect(() => {
    const group = particlesGroupRef.current;
    if (!group) return;

    while (group.children.length > 0) {
      const child = group.children[0] as THREE.Mesh;
      group.remove(child);
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }

    const sphereGeo = new THREE.SphereGeometry(1, 24, 24);
    const soluteMat = new THREE.MeshStandardMaterial({
      color: combo.soluteColor,
      roughness: 0.25,
      metalness: 0.3,
    });
    const solventMat = new THREE.MeshStandardMaterial({
      color: combo.solventColor,
      roughness: 0.35,
      metalness: 0.2,
    });

    const newItems: {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      velocity: THREE.Vector3;
      phase: number;
      isSolute: boolean;
    }[] = [];

    if (solventState === "Solid") {
      // Solid crystal lattice matrix (4x4x4)
      const spacing = 0.85;
      for (let x = 0; x < 4; x++) {
        for (let y = 0; y < 4; y++) {
          for (let z = 0; z < 4; z++) {
            // Determine if lattice position or interstice is solute
            let isSolute = false;
            let pos = new THREE.Vector3(
              (x - 1.5) * spacing,
              (y - 1.5) * spacing,
              (z - 1.5) * spacing
            );

            if (soluteState === "Gas") {
              // Gas in Solid (e.g. H in Pd): Solute sits in interstitial spaces
              const isInterstice = (x + y + z) % 3 === 0 && x < 3 && y < 3 && z < 3;
              if (isInterstice) {
                // Add tiny interstitial solute particle
                const soluteMesh = new THREE.Mesh(sphereGeo, soluteMat);
                soluteMesh.scale.setScalar(0.14); // Very small H atom
                const intersticePos = pos.clone().addScalar(spacing * 0.5);
                soluteMesh.position.copy(intersticePos);
                group.add(soluteMesh);
                newItems.push({
                  mesh: soluteMesh,
                  basePos: intersticePos.clone(),
                  velocity: new THREE.Vector3(),
                  phase: Math.random() * 10,
                  isSolute: true,
                });
              }
            } else if (soluteState === "Liquid" || soluteState === "Solid") {
              // Substitutional: replace ~20% of lattice points with solute
              isSolute = (x * 7 + y * 13 + z * 19) % 5 === 0;
            }

            const mesh = new THREE.Mesh(sphereGeo, isSolute ? soluteMat : solventMat);
            mesh.scale.setScalar(isSolute ? 0.26 : 0.28);
            mesh.position.copy(pos);

            group.add(mesh);
            newItems.push({
              mesh,
              basePos: pos.clone(),
              velocity: new THREE.Vector3(),
              phase: (x + y + z) * 0.6,
              isSolute,
            });
          }
        }
      }
    } else {
      // Gas or Liquid solvent: fluid particles
      const count = solventState === "Gas" ? 36 : 64;
      for (let i = 0; i < count; i++) {
        const isSolute = i % 4 === 0; // 25% solute
        const mesh = new THREE.Mesh(sphereGeo, isSolute ? soluteMat : solventMat);
        mesh.scale.setScalar(isSolute ? 0.28 : 0.22);

        const ySpread = solventState === "Gas" ? 3.4 : 2.4;
        const yBase = solventState === "Gas" ? 0 : -0.6;

        mesh.position.set(
          (Math.random() - 0.5) * 3.4,
          yBase + (Math.random() - 0.5) * ySpread,
          (Math.random() - 0.5) * 3.4
        );

        const velocity = new THREE.Vector3(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2
        ).normalize();

        group.add(mesh);
        newItems.push({
          mesh,
          basePos: mesh.position.clone(),
          velocity,
          phase: Math.random() * Math.PI * 2,
          isSolute,
        });
      }
    }

    itemsRef.current = newItems;
  }, [soluteState, solventState, combo]);

  const handleResetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(0, 2.8, 7.8);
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
            <Layers className="w-3.5 h-3.5" />
            <span>UNIVERSAL 3D COMBINATION MATRIX</span>
          </span>
          <MetadataText className="font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-[#555555] border border-[#E5E5E5]">
            9 of 9 State Permutations
          </MetadataText>
        </div>
        <SubsectionTitle className="text-black">
          3D Model 2: Nine Types of Solutions 3D Visualizer
        </SubsectionTitle>
        <CaptionText className="text-[#555555] mt-1 max-w-2xl">
          Select any <strong>Solvent State</strong> and <strong>Solute State</strong> to watch the 3D atomic/molecular interaction adapt in real time to match NCERT Table 1.1.
        </CaptionText>

        {/* 2-Axis Selector Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          {/* Solvent Selector */}
          <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs">
            <label className="type-metadata font-bold text-sky-900 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <span>1. Choose Solvent Physical State (Determines Solution Phase)</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["Gas", "Liquid", "Solid"] as MatterState[]).map((state) => {
                const isSelected = solventState === state;
                return (
                  <button
                    key={state}
                    onClick={() => setSolventState(state)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-sky-600 text-white shadow-xs"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    {state} Solvent
                  </button>
                );
              })}
            </div>
          </div>

          {/* Solute Selector */}
          <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs">
            <label className="type-metadata font-bold text-purple-900 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
              <span>2. Choose Solute Physical State (Dissolved Species)</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["Gas", "Liquid", "Solid"] as MatterState[]).map((state) => {
                const isSelected = soluteState === state;
                return (
                  <button
                    key={state}
                    onClick={() => setSoluteState(state)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-purple-600 text-white shadow-xs"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    {state} Solute
                  </button>
                );
              })}
            </div>
          </div>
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
              title={isPlaying ? "Pause Simulation" : "Play Simulation"}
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

          {/* Dynamic Combination Badge */}
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-slate-950/85 backdrop-blur-md p-3.5 rounded-xl border border-slate-800 text-white text-xs space-y-2 max-w-sm">
            <div className="font-bold text-white text-sm">
              {soluteState} in {solventState} Solution
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1.5">
                <span
                  className="w-3 h-3 rounded-full inline-block"
                  style={{ background: `#${combo.soluteColor.toString(16).padStart(6, "0")}` }}
                />
                <span>{combo.soluteLabel}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className="w-3 h-3 rounded-full inline-block"
                  style={{ background: `#${combo.solventColor.toString(16).padStart(6, "0")}` }}
                />
                <span>{combo.solventLabel}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Combination Description Card */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="type-metadata font-bold px-3 py-1 rounded-full bg-red-100 text-[#C0222E]">
              NCERT Table 1.1 Case: {soluteState} in {solventState}
            </span>
            <span className="font-mono text-xs font-semibold text-[#555555]">
              Formula / System: {combo.chemicalFormula}
            </span>
          </div>

          <h4 className="type-h4 font-bold text-black">{combo.example}</h4>
          <p className="type-body text-[#555555]">{combo.explanation}</p>

          <div className="p-3 rounded-xl bg-white border border-[#E5E5E5] text-xs text-slate-700 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C0222E] shrink-0 mt-0.5" />
            <span>
              <strong>Continuous Medium Role:</strong> {combo.solventRole}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
