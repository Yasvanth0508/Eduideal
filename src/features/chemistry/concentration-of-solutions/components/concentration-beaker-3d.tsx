"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RotateCcw, Eye, EyeOff, Maximize2, Sparkles } from "lucide-react";

interface ConcentrationBeaker3DProps {
  liquidLevel: number; // 0.1 to 1.0 (relative beaker volume)
  concentrationRatio: number; // 0.0 to 1.0 (relative color saturation / particle density)
  soluteColor: string; // Hex color for liquid/particles (e.g. #C0222E)
  soluteName: string;
  showValues: boolean;
  valueLabel?: string;
  isBinary?: boolean; // When mole fraction mode, show both A and B particles
  moleFractionA?: number;
  isCalculated?: boolean;
  emptyMessage?: string;
  isIllustrative?: boolean;
  illustrativeNote?: string;
  isOutdated?: boolean;
}

export function ConcentrationBeaker3D({
  liquidLevel,
  concentrationRatio,
  soluteColor,
  soluteName,
  showValues,
  valueLabel,
  isBinary = false,
  moleFractionA = 0.4,
  isCalculated = true,
  emptyMessage = "Enter values and press = to visualise your solution.",
  isIllustrative = false,
  illustrativeNote,
  isOutdated = false,
}: ConcentrationBeaker3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [showParticles, setShowParticles] = useState<boolean>(true);
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [webGlSupported, setWebGlSupported] = useState<boolean>(true);

  // References to dynamic Three.js objects
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const liquidMeshRef = useRef<THREE.Mesh | null>(null);
  const liquidSurfaceRef = useRef<THREE.Mesh | null>(null);
  const particlesGroupRef = useRef<THREE.Group | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Solute particles state
  const particlesDataRef = useRef<
    { mesh: THREE.Mesh; vx: number; vy: number; vz: number; type: "A" | "B" }[]
  >([]);

  // Setup Three.js scene once on mount
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 420;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color("#FAFAFA");

    // 2. Camera: Centered on the geometric origin (0, 0, 0)
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 4.3);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. Renderer with graceful WebGL fallback
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, failIfMajorPerformanceCaveat: false });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;
    } catch (err) {
      console.warn("WebGL not supported or context lost. Using SVG Beaker representation.", err);
      setWebGlSupported(false);
      return;
    }

    // 4. OrbitControls centered exactly at (0, 0, 0)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.1; // Don't flip under ground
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

    const beakerHeight = 2.4;
    const beakerRadius = 1.0;

    // Transparent Glass Cylinder (Open Top) centered at y = 0 (extends from -1.2 to +1.2)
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

    // Glass Bottom at y = -beakerHeight / 2 (-1.2)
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

    // Glass Rim Ring at Top at y = beakerHeight / 2 (+1.2)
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

    // Measurement Tick Rings along beaker height (from bottom -1.2 up to +1.2)
    const tickLevels = [0.25, 0.5, 0.75, 1.0];
    tickLevels.forEach((pct) => {
      const ringGeo = new THREE.RingGeometry(beakerRadius - 0.01, beakerRadius + 0.005, 48);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x64748b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -beakerHeight / 2 + pct * (beakerHeight * 0.85) + 0.1;
      beakerGroup.add(ring);
    });

    // 7. Liquid Volume Mesh inside beakerGroup
    const liquidGeo = new THREE.CylinderGeometry(
      beakerRadius * 0.98,
      beakerRadius * 0.98,
      1.0,
      48
    );
    const liquidMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(soluteColor),
      transparent: true,
      opacity: 0.55,
      roughness: 0.2,
      metalness: 0.1,
    });
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.y = -beakerHeight / 2 + 0.5;
    beakerGroup.add(liquidMesh);
    liquidMeshRef.current = liquidMesh;

    // Liquid Top Meniscus Surface
    const surfaceGeo = new THREE.CircleGeometry(beakerRadius * 0.98, 48);
    const surfaceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(soluteColor),
      transparent: true,
      opacity: 0.75,
      roughness: 0.1,
      side: THREE.DoubleSide,
    });
    const surfaceMesh = new THREE.Mesh(surfaceGeo, surfaceMat);
    surfaceMesh.rotation.x = -Math.PI / 2;
    surfaceMesh.position.y = -beakerHeight / 2 + 1.0;
    beakerGroup.add(surfaceMesh);
    liquidSurfaceRef.current = surfaceMesh;

    // 8. Solute Particles Group inside beakerGroup
    const particlesGroup = new THREE.Group();
    beakerGroup.add(particlesGroup);
    particlesGroupRef.current = particlesGroup;

    // Animation Loop
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      if (controlsRef.current) {
        controlsRef.current.update();
      }

      // Gentle Brownian floating of solute particles inside liquid column
      if (particlesGroupRef.current) {
        const particles = particlesDataRef.current;
        const currentLiquidH = liquidMeshRef.current ? liquidMeshRef.current.scale.y : 1.0;
        const maxR = beakerRadius * 0.88;
        const minParticleY = -beakerHeight / 2 + 0.08;
        const maxParticleY = -beakerHeight / 2 + currentLiquidH - 0.05;

        particles.forEach((p) => {
          p.mesh.position.x += p.vx;
          p.mesh.position.y += p.vy;
          p.mesh.position.z += p.vz;

          // Radial boundary bounce
          const r = Math.sqrt(p.mesh.position.x ** 2 + p.mesh.position.z ** 2);
          if (r > maxR) {
            p.vx *= -1;
            p.vz *= -1;
          }

          // Height boundary bounce within current liquid height
          if (p.mesh.position.y < minParticleY) {
            p.mesh.position.y = minParticleY;
            p.vy *= -1;
          }
          if (p.mesh.position.y > maxParticleY) {
            p.mesh.position.y = maxParticleY;
            p.vy *= -1;
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Window Resize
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

  // Update Liquid Height and Color when props change
  useEffect(() => {
    if (!liquidMeshRef.current || !liquidSurfaceRef.current) return;

    if (!isCalculated) {
      liquidMeshRef.current.visible = false;
      liquidSurfaceRef.current.visible = false;
      return;
    }

    liquidMeshRef.current.visible = true;
    liquidSurfaceRef.current.visible = true;

    const beakerMaxHeight = 2.4;
    // Map liquidLevel (0.1 to 1.0) to physical height (0.2 to 2.1)
    const targetHeight = Math.max(0.2, Math.min(2.1, liquidLevel * (beakerMaxHeight * 0.88)));

    // Scale liquid cylinder and position relative to centered beaker base (y = -1.2)
    liquidMeshRef.current.scale.set(1, targetHeight, 1);
    liquidMeshRef.current.position.y = -beakerMaxHeight / 2 + targetHeight / 2;

    // Position meniscus surface at top of liquid column
    liquidSurfaceRef.current.position.y = -beakerMaxHeight / 2 + targetHeight;

    // Dynamic liquid color saturation based on concentration
    const baseColor = new THREE.Color(soluteColor);
    // Darken/intensify color with concentration ratio (0.1 to 1.0)
    const effectiveAlpha = Math.min(0.85, Math.max(0.2, 0.2 + concentrationRatio * 0.65));

    const liquidMat = liquidMeshRef.current.material as THREE.MeshStandardMaterial;
    liquidMat.color = baseColor;
    liquidMat.opacity = effectiveAlpha;

    const surfaceMat = liquidSurfaceRef.current.material as THREE.MeshStandardMaterial;
    surfaceMat.color = baseColor;
    surfaceMat.opacity = effectiveAlpha + 0.1;
  }, [liquidLevel, concentrationRatio, soluteColor, isCalculated]);

  // Update Particles inside liquid
  useEffect(() => {
    const group = particlesGroupRef.current;
    if (!group) return;

    // Clear existing particle meshes
    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }
    particlesDataRef.current = [];

    if (!isCalculated || !showParticles) return;

    // Particle count: scaled between 15 and 80 based on concentration
    const particleCount = isBinary
      ? 50
      : Math.max(8, Math.min(90, Math.round(concentrationRatio * 80)));

    const sphereGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const matA = new THREE.MeshStandardMaterial({
      color: new THREE.Color(soluteColor),
      roughness: 0.1,
      metalness: 0.2,
    });
    const matB = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0284C7"), // Sky blue for component B in mole fraction
      roughness: 0.1,
      metalness: 0.2,
    });

    const beakerRadius = 0.8;
    const currentHeight = Math.max(0.3, liquidLevel * 2.0);

    for (let i = 0; i < particleCount; i++) {
      const isTypeA = isBinary ? i < Math.round(particleCount * moleFractionA) : true;
      const mesh = new THREE.Mesh(sphereGeo, isTypeA ? matA : matB);

      // Random position inside cylinder relative to centered beaker base (y = -1.2)
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * beakerRadius;
      mesh.position.x = Math.cos(angle) * dist;
      mesh.position.z = Math.sin(angle) * dist;
      mesh.position.y = -1.2 + 0.1 + Math.random() * (currentHeight - 0.2);

      group.add(mesh);

      particlesDataRef.current.push({
        mesh,
        vx: (Math.random() - 0.5) * 0.008,
        vy: (Math.random() - 0.5) * 0.008,
        vz: (Math.random() - 0.5) * 0.008,
        type: isTypeA ? "A" : "B",
      });
    }
  }, [concentrationRatio, liquidLevel, showParticles, soluteColor, isBinary, moleFractionA, isCalculated]);

  const resetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 0.15, 4.3);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const liquidFillHeight = Math.max(35, Math.min(260, liquidLevel * 260));
  const liquidY = 340 - liquidFillHeight;
  const liquidOpacity = Math.max(0.25, Math.min(0.88, 0.2 + concentrationRatio * 0.7));

  return (
    <div className="relative w-full h-[370px] sm:h-[400px] bg-[#FAFAFA] rounded-2xl border border-slate-200/80 overflow-hidden shadow-inner flex items-center justify-center">
      {/* Three.js Canvas Container (Active if WebGL is available) */}
      <div
        ref={mountRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing ${
          webGlSupported ? "block" : "hidden"
        }`}
      />

      {/* SVG Beaker Fallback (Active if WebGL is unavailable or headless) */}
      {!webGlSupported && (
        <div className="relative w-full h-full flex items-center justify-center p-3">
          <svg
            viewBox="0 0 300 380"
            className="w-full h-full max-h-[360px] drop-shadow-sm select-none"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="glassShine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="20%" stopColor="#ffffff" stopOpacity="0.2" />
                <stop offset="80%" stopColor="#ffffff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.6" />
              </linearGradient>

              <clipPath id="beakerInnerClip">
                <path d="M 68 46 L 68 322 C 68 334 78 340 90 340 L 210 340 C 222 340 232 334 232 322 L 232 46 Z" />
              </clipPath>
            </defs>

            {/* Beaker Shadow on Table */}
            <ellipse cx="150" cy="345" rx="90" ry="10" fill="#000000" opacity="0.06" />

            {/* Liquid Group clipped inside beaker (only when calculated) */}
            {isCalculated && (
              <g clipPath="url(#beakerInnerClip)">
                {/* Liquid Body */}
                <rect
                  x="65"
                  y={liquidY}
                  width="170"
                  height={liquidFillHeight + 20}
                  fill={soluteColor}
                  opacity={liquidOpacity}
                  className="transition-all duration-300 ease-out"
                />

                {/* Liquid Surface Ellipse (Meniscus) */}
                <ellipse
                  cx="150"
                  cy={liquidY}
                  rx="82"
                  ry="9"
                  fill={soluteColor}
                  opacity={Math.min(1.0, liquidOpacity + 0.15)}
                  className="transition-all duration-300 ease-out"
                />

                {/* Floating Solute Particles inside liquid */}
                {showParticles &&
                  Array.from({
                    length: isBinary ? 36 : Math.max(6, Math.min(48, Math.round(concentrationRatio * 44))),
                  }).map((_, i) => {
                    const seed = (i * 9301 + 49297) % 233280;
                    const rndX = (seed / 233280);
                    const seedY = (i * 49297 + 9301) % 233280;
                    const rndY = (seedY / 233280);
                    const px = 82 + rndX * 136;
                    const py = liquidY + 12 + rndY * Math.max(10, liquidFillHeight - 20);
                    const isA = isBinary ? i < Math.round(36 * moleFractionA) : true;
                    return (
                      <circle
                        key={i}
                        cx={px}
                        cy={py}
                        r={isBinary ? 3.5 : 3.0}
                        fill={isA ? (isBinary ? soluteColor : "#ffffff") : "#0284C7"}
                        opacity={isA ? (isBinary ? 0.9 : 0.85) : 0.9}
                        stroke={isBinary ? "#ffffff" : "none"}
                        strokeWidth={isBinary ? 0.8 : 0}
                      />
                    );
                  })}
              </g>
            )}

            {/* Glass Beaker Body Outline */}
            <path
              d="M 52 40 Q 60 45 68 50 L 68 322 Q 68 340 88 340 L 212 340 Q 232 340 232 322 L 232 50 Q 240 45 248 40 L 232 40 L 232 46 L 68 46 L 52 40 Z"
              fill="url(#glassShine)"
              stroke="#94a3b8"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Measurement Tick Rings on Left Wall */}
            <line x1="70" y1="285" x2="95" y2="285" stroke="#64748b" strokeWidth="1.8" />
            <line x1="70" y1="245" x2="88" y2="245" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="70" y1="205" x2="95" y2="205" stroke="#64748b" strokeWidth="1.8" />
            <line x1="70" y1="165" x2="88" y2="165" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="70" y1="125" x2="95" y2="125" stroke="#64748b" strokeWidth="1.8" />
            <line x1="70" y1="85" x2="88" y2="85" stroke="#94a3b8" strokeWidth="1.2" />
          </svg>
        </div>
      )}

      {/* Floating Solute Badge on Beaker (After calculation) - Perfectly Centered */}
      {isCalculated ? (
        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-xl border border-slate-300 shadow-sm flex items-center gap-2 pointer-events-none z-10">
          <span
            className="w-3.5 h-3.5 rounded-sm shadow-2xs shrink-0"
            style={{ backgroundColor: soluteColor }}
          />
          <span className="text-xs sm:text-sm font-bold font-sans text-slate-800 tracking-wide select-none">
            {soluteName}
          </span>
        </div>
      ) : (
        /* Empty / Before calculation State Overlay */
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none z-10">
          <div className="bg-white/95 backdrop-blur-md px-5 py-4 rounded-2xl border border-slate-200/90 shadow-sm max-w-[250px] space-y-2">
            <div className="w-8 h-8 rounded-full bg-red-50 text-[#C0222E] flex items-center justify-center mx-auto border border-red-100">
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-slate-800 leading-snug">
              {emptyMessage}
            </p>
            <span className="text-[10px] text-slate-500 block">
              Enter quantities on the left & click <span className="font-mono font-bold text-[#C0222E] bg-slate-100 px-1 py-0.5 rounded">=</span>
            </span>
          </div>
        </div>
      )}

      {/* Inputs Modified Warning Badge */}
      {isCalculated && isOutdated && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-[10px] font-semibold shadow-xs flex items-center gap-1.5 z-20 pointer-events-none">
          <span>⚠️ Inputs modified — click = to recalculate</span>
        </div>
      )}

      {/* Illustrative particle density footnote */}
      {isCalculated && isIllustrative && (
        <div className="absolute bottom-6 right-3 bg-white/90 backdrop-blur-xs text-slate-600 border border-slate-200/80 px-2 py-0.5 rounded text-[9px] font-sans z-10 pointer-events-none shadow-2xs">
          {illustrativeNote || "* Particle display is illustrative"}
        </div>
      )}

      {/* Liquid Measurement Readings (when "Solution Values" is checked) */}
      {isCalculated && showValues && valueLabel && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md px-4 py-1.5 rounded-full text-white font-mono text-xs font-semibold shadow-md pointer-events-none z-10 select-none">
          {valueLabel}
        </div>
      )}

      {/* 3D Viewport Controls (Top Right) */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
        <button
          onClick={() => setShowParticles(!showParticles)}
          className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-slate-600 hover:text-black border border-slate-200 shadow-2xs transition-colors"
          title={showParticles ? "Hide Solute Particles" : "Show Solute Particles"}
        >
          {showParticles ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        </button>

        {webGlSupported && (
          <button
            onClick={resetCamera}
            className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-slate-600 hover:text-black border border-slate-200 shadow-2xs transition-colors"
            title="Reset 3D Camera View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Hint Footer inside viewer */}
      <div className="absolute bottom-2 left-4 text-[10px] font-mono text-slate-400 select-none pointer-events-none">
        {webGlSupported
          ? "Drag to rotate 3D beaker • Scroll to zoom"
          : "Interactive SVG Beaker Simulation"}
      </div>
    </div>
  );
}
