"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  RotateCcw,
  Sparkles,
  Gauge,
  Lock,
  Unlock,
  Volume2,
  Info,
} from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";

interface BubbleParticle {
  mesh: THREE.Mesh;
  vy: number;
  vx: number;
  vz: number;
  baseY: number;
}

export function SodaBottleSimulation3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Simulation State
  const [isSealed, setIsSealed] = useState<boolean>(true);
  const [internalPressure, setInternalPressure] = useState<number>(3.8); // atm
  const [isFizzing, setIsFizzing] = useState<boolean>(false);

  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const capMeshRef = useRef<THREE.Mesh | null>(null);
  const bubblesRef = useRef<BubbleParticle[]>([]);
  const animFrameIdRef = useRef<number | null>(null);

  // Toggle Cap / Pressure release
  const handleToggleCap = () => {
    if (isSealed) {
      // Unseal bottle
      setIsSealed(false);
      setInternalPressure(1.0);
      setIsFizzing(true);
      if (capMeshRef.current) {
        capMeshRef.current.position.y = 2.6; // cap floats off
        capMeshRef.current.rotation.z = 0.3;
      }
    } else {
      // Reseal bottle & repressurize
      setIsSealed(true);
      setInternalPressure(3.8);
      setIsFizzing(false);
      if (capMeshRef.current) {
        capMeshRef.current.position.y = 1.95;
        capMeshRef.current.rotation.z = 0;
      }
    }
  };

  const handleReset = () => {
    setIsSealed(true);
    setInternalPressure(3.8);
    setIsFizzing(false);
    if (capMeshRef.current) {
      capMeshRef.current.position.y = 1.95;
      capMeshRef.current.rotation.z = 0;
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 450;
    const height = 350;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 5.0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 3.0;
    controls.maxDistance = 8.0;

    // Lights
    const ambLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.3);
    dirLight.position.set(4, 8, 5);
    scene.add(dirLight);

    const fillLight = new THREE.PointLight(0xe0e7ff, 0.8);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    // =========================================================================
    // 3D SODA BOTTLE GEOMETRY
    // =========================================================================
    const bottleRadius = 0.85;
    const bottleHeight = 2.4;

    // Glass Bottle Body (Cylinder + Neck Cone)
    const bottleGroup = new THREE.Group();

    // Main Lower Body
    const bodyGeo = new THREE.CylinderGeometry(bottleRadius, bottleRadius, 1.8, 32);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.32,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9,
      ior: 1.52,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, glassMat);
    bodyMesh.position.y = -0.3;
    bottleGroup.add(bodyMesh);

    // Shoulder Cone to Neck
    const neckGeo = new THREE.CylinderGeometry(0.35, bottleRadius, 0.9, 32);
    const neckMesh = new THREE.Mesh(neckGeo, glassMat);
    neckMesh.position.y = 1.05;
    bottleGroup.add(neckMesh);

    // Top Lip
    const lipGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.2, 32);
    const lipMesh = new THREE.Mesh(lipGeo, glassMat);
    lipMesh.position.y = 1.6;
    bottleGroup.add(lipMesh);

    // Carbonated Liquid (Deep rich amber soda / cola)
    const liquidGeo = new THREE.CylinderGeometry(bottleRadius * 0.96, bottleRadius * 0.96, 1.7, 32);
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x7c2d12, // dark cola reddish-brown
      transparent: true,
      opacity: 0.72,
      roughness: 0.1,
      transmission: 0.5,
    });
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.y = -0.35;
    bottleGroup.add(liquidMesh);

    // Bottle Metal Crown Cap (Red)
    const capGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.15, 24);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xc0222e,
      metalness: 0.85,
      roughness: 0.25,
    });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.y = 1.95;
    bottleGroup.add(capMesh);
    capMeshRef.current = capMesh;

    scene.add(bottleGroup);

    // =========================================================================
    // CARBON DIOXIDE BUBBLE PARTICLES
    // =========================================================================
    const bubbleGeo = new THREE.SphereGeometry(0.035, 12, 12);
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85,
    });

    const bubbles: BubbleParticle[] = [];
    for (let i = 0; i < 45; i++) {
      const bMesh = new THREE.Mesh(bubbleGeo, bubbleMat);
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * (bottleRadius * 0.8);
      const y = -1.1 + Math.random() * 1.5;
      bMesh.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      bMesh.visible = !isSealed; // only visible when unsealed & fizzing
      scene.add(bMesh);

      bubbles.push({
        mesh: bMesh,
        vy: 0.02 + Math.random() * 0.035,
        vx: (Math.random() - 0.5) * 0.005,
        vz: (Math.random() - 0.5) * 0.005,
        baseY: -1.1,
      });
    }
    bubblesRef.current = bubbles;

    // Base Floor Plate
    const floorGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.05, 32);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -1.25;
    scene.add(floorMesh);

    // Animation Loop
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);
      controls.update();

      // Animate bubbles when unsealed
      if (!isSealed) {
        bubblesRef.current.forEach((b) => {
          b.mesh.visible = true;
          b.mesh.position.y += b.vy;
          b.mesh.position.x += b.vx;
          b.mesh.position.z += b.vz;

          // Surface reached at y = 0.5
          if (b.mesh.position.y > 0.5) {
            b.mesh.position.y = b.baseY + Math.random() * 0.2;
            const angle = Math.random() * Math.PI * 2;
            const r = Math.random() * (bottleRadius * 0.75);
            b.mesh.position.x = Math.cos(angle) * r;
            b.mesh.position.z = Math.sin(angle) * r;
          }
        });
      } else {
        bubblesRef.current.forEach((b) => {
          b.mesh.visible = false;
        });
      }

      renderer.render(scene, camera);
    };

    animate();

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
  }, [isSealed]);

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* Header */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Application 1 • Carbonated Beverages
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Sealed Bottle Pressure &amp; Dynamic Effervescence
          </h3>
          <p className="text-xs text-slate-600">
            Soft drinks are sealed under high CO2 pressure to maximize dissolved concentration. Opening releases pressure, causing sudden bubbling.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
          title="Reset Bottle"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* 3D Canvas + Controls */}
      <div className="px-4 sm:px-6 space-y-4">
        <div className="relative w-full h-[320px] bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Floating Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
            <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs text-xs font-mono">
              <span className="text-slate-500 font-sans block text-[10px] font-bold uppercase">
                Bottle Cap State
              </span>
              <span
                className={`font-bold text-xs flex items-center gap-1.5 ${
                  isSealed ? "text-emerald-700" : "text-[#C0222E]"
                }`}
              >
                {isSealed ? (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    Sealed Under High Pressure
                  </>
                ) : (
                  <>
                    <Unlock className="w-3.5 h-3.5" />
                    Cap Open • Effervescing!
                  </>
                )}
              </span>
            </div>

            <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs text-xs">
              <span className="text-slate-500 text-[10px] font-bold uppercase block">
                Headspace Pressure
              </span>
              <span className="text-slate-900 font-mono font-bold text-sm">
                {internalPressure.toFixed(1)} atm
              </span>
            </div>
          </div>

          {/* Quick Tip */}
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded text-[10px] text-slate-500 border border-slate-200 pointer-events-none">
            Drag to Rotate • Click Button to Pop Cap
          </div>
        </div>

        {/* Action Controls */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-700">
            <span className="font-bold block">Interactive Laboratory Action:</span>
            <span>
              {isSealed
                ? "Bottle is currently sealed at ~3.8 atm. Click below to unseal and release head-space pressure."
                : "Bottle is open at 1.0 atm. Dissolved CO2 is supersaturated and bubbles vigorously."}
            </span>
          </div>

          <button
            onClick={handleToggleCap}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer ${
              isSealed
                ? "bg-[#C0222E] hover:bg-[#a61a24] text-white"
                : "bg-slate-900 hover:bg-slate-800 text-white"
            }`}
          >
            {isSealed ? (
              <>
                <Unlock className="w-4 h-4" />
                <span>Open Bottle (Release Pressure)</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Reseal &amp; Pressurize</span>
              </>
            )}
          </button>
        </div>

        {/* Scientific Explanation Box */}
        <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-1.5 text-xs text-slate-700 leading-relaxed mb-6">
          <span className="font-bold uppercase tracking-wider text-[11px] text-[#C0222E] block">
            NCERT Section 1.3.2 Application Analysis:
          </span>
          <p>
            To increase the solubility of <MathFormula expression="\text{CO}_2" display={false} /> in soft drinks and soda water, the bottle is sealed under high pressure (<MathFormula expression="p \approx 3.5\text{--}4.0\text{ atm}" display={false} />).
            By Henry&apos;s law (<MathFormula expression="p = K_{\text{H}} \cdot x" display={false} />), high partial pressure drives a high mole fraction of dissolved carbon dioxide into the beverage.
            When the cap is removed, the partial pressure above the liquid drops abruptly to atmospheric pressure (<MathFormula expression="1.0\text{ atm}" display={false} />), significantly lowering solubility. The excess dissolved <MathFormula expression="\text{CO}_2" display={false} /> immediately effervesces as escaping bubbles.
          </p>
        </div>
      </div>
    </div>
  );
}
