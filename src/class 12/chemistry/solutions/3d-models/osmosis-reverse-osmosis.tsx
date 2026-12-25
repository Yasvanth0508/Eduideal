"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SolutionsModelShell, disposeObject } from "./model-ui";

type OsmosisMode = "normal" | "reverse";

interface Particle3D {
  mesh: THREE.Mesh;
  type: "water" | "salt";
  basePos: THREE.Vector3;
  phase: number;
  crossing: boolean;
  crossProgress: number;
}

export default function OsmosisReverseOsmosisModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<OsmosisMode>("normal");
  const [paused, setPaused] = useState<boolean>(false);

  const stateRef = useRef({
    mode: "normal" as OsmosisMode,
    paused: false,
    elapsed: 0,
  });

  const sceneRefs = useRef<{
    leftLiquid: THREE.Mesh;
    rightLiquid: THREE.Mesh;
    pistonGroup: THREE.Group;
    flowArrow: THREE.Group;
    particles: Particle3D[];
  } | null>(null);

  const populateParticles = useCallback(
    (
      nextMode: OsmosisMode,
      parent: THREE.Group,
      existing: Particle3D[]
    ): Particle3D[] => {
      for (const p of existing) {
        parent.remove(p.mesh);
      }

      const list: Particle3D[] = [];
      const waterGeo = new THREE.SphereGeometry(0.055, 14, 12);
      const waterMat = new THREE.MeshStandardMaterial({
        color: 0x1598ed,
        emissive: 0x0284c7,
        emissiveIntensity: 0.25,
        roughness: 0.2,
      });

      const saltGeo = new THREE.SphereGeometry(0.075, 14, 12);
      const saltMat = new THREE.MeshStandardMaterial({
        color: 0x15965b,
        emissive: 0x059669,
        emissiveIntensity: 0.2,
        roughness: 0.25,
      });

      // 44 water molecules distributed on both sides
      for (let i = 0; i < 44; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const x = side * (0.22 + Math.random() * 1.48);
        const y = 0.22 + Math.random() * 1.32;
        const z = (Math.random() - 0.5) * 1.15;
        const mesh = new THREE.Mesh(waterGeo, waterMat);
        mesh.position.set(x, y, z);
        parent.add(mesh);
        list.push({
          mesh,
          type: "water",
          basePos: new THREE.Vector3(x, y, z),
          phase: i * 1.37,
          crossing: i < 10, // 10 molecules actively stream through membrane
          crossProgress: (i / 10) % 1,
        });
      }

      // 24 salt particles strictly in the concentrated/feed compartment
      // Normal: Right (+x); Reverse: Left (-x)
      const saltSide = nextMode === "normal" ? 1 : -1;
      for (let i = 0; i < 24; i++) {
        const x = saltSide * (0.26 + Math.random() * 1.42);
        const y = 0.24 + Math.random() * 1.28;
        const z = (Math.random() - 0.5) * 1.1;
        const mesh = new THREE.Mesh(saltGeo, saltMat);
        mesh.position.set(x, y, z);
        parent.add(mesh);
        list.push({
          mesh,
          type: "salt",
          basePos: new THREE.Vector3(x, y, z),
          phase: i * 1.9,
          crossing: false,
          crossProgress: 0,
        });
      }

      return list;
    },
    []
  );

  const particleGroupRef = useRef<THREE.Group | null>(null);

  const applyMode = useCallback(
    (nextMode: OsmosisMode) => {
      stateRef.current.mode = nextMode;
      stateRef.current.elapsed = 0;
      setMode(nextMode);

      const refs = sceneRefs.current;
      const pGroup = particleGroupRef.current;
      if (refs && pGroup) {
        refs.pistonGroup.visible = nextMode === "reverse";
        refs.particles = populateParticles(nextMode, pGroup, refs.particles);
      }
    },
    [populateParticles]
  );

  const togglePause = useCallback(() => {
    const next = !stateRef.current.paused;
    stateRef.current.paused = next;
    setPaused(next);
  }, []);

  const resetModel = useCallback(() => {
    stateRef.current.paused = false;
    stateRef.current.elapsed = 0;
    setPaused(false);
    applyMode(stateRef.current.mode);
  }, [applyMode]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const w = el.clientWidth || 640;
    const h = el.clientHeight || 420;

    const renderer = new LiteRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setSize(w, h);
    renderer.setClearColor(0xffffff, 1);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(0.15, 2.35, 6.2);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c6d4, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 1.3);
    fillLight.position.set(-5, 3, -3);
    scene.add(fillLight);

    // Subtle tabletop disc
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.8, 64),
      new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    const tankGroup = new THREE.Group();
    scene.add(tankGroup);

    const tankW = 3.8;
    const tankH = 2.1;
    const tankD = 1.5;

    // Outer glass walls
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.2,
      roughness: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const tankWall = new THREE.Mesh(
      new THREE.BoxGeometry(tankW, tankH, tankD),
      glassMat
    );
    tankWall.position.y = tankH / 2;
    tankWall.renderOrder = 4;
    tankGroup.add(tankWall);

    const tankEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(tankW, tankH, tankD)),
      new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.65 })
    );
    tankEdges.position.y = tankH / 2;
    tankGroup.add(tankEdges);

    // Central Semipermeable Membrane (SPM) at x = 0
    const spmGroup = new THREE.Group();
    tankGroup.add(spmGroup);

    const spmCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, tankH - 0.02, tankD - 0.04),
      new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        transparent: true,
        opacity: 0.65,
        roughness: 0.4,
      })
    );
    spmCore.position.y = tankH / 2;
    spmGroup.add(spmCore);

    // Horizontal micro-pore bands on SPM
    const poreMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5 });
    for (let i = 0; i < 8; i++) {
      const slat = new THREE.Mesh(
        new THREE.BoxGeometry(0.085, 0.035, tankD - 0.06),
        poreMat
      );
      slat.position.y = 0.22 + i * 0.24;
      spmGroup.add(slat);
    }

    // Left & Right liquid compartments
    const compW = tankW / 2 - 0.06;
    const baseLiquidH = 1.55;
    const liquidGeo = new THREE.BoxGeometry(compW, baseLiquidH, tankD - 0.06);

    const leftLiquid = new THREE.Mesh(
      liquidGeo,
      new THREE.MeshPhysicalMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.24,
        roughness: 0.15,
        depthWrite: false,
      })
    );
    leftLiquid.position.set(-tankW / 4 - 0.01, baseLiquidH / 2 + 0.02, 0);
    leftLiquid.renderOrder = 2;
    tankGroup.add(leftLiquid);

    const rightLiquid = new THREE.Mesh(
      liquidGeo,
      new THREE.MeshPhysicalMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.28,
        roughness: 0.15,
        depthWrite: false,
      })
    );
    rightLiquid.position.set(tankW / 4 + 0.01, baseLiquidH / 2 + 0.02, 0);
    rightLiquid.renderOrder = 2;
    tankGroup.add(rightLiquid);

    // 3D External Pressure Piston (above left compartment, visible in Reverse Osmosis)
    const pistonGroup = new THREE.Group();
    pistonGroup.position.set(-tankW / 4 - 0.01, 1.68, 0);
    pistonGroup.visible = false;
    tankGroup.add(pistonGroup);

    const pistonPlate = new THREE.Mesh(
      new THREE.BoxGeometry(compW - 0.06, 0.1, tankD - 0.1),
      new THREE.MeshStandardMaterial({ color: 0xc0222e, roughness: 0.35 })
    );
    pistonGroup.add(pistonPlate);

    const pistonRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 0.72, 18),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5, roughness: 0.3 })
    );
    pistonRod.position.y = 0.4;
    pistonGroup.add(pistonRod);

    // Downward pressure arrow on piston
    const pShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.32, 12),
      new THREE.MeshStandardMaterial({ color: 0xef4444 })
    );
    pShaft.position.set(0.32, 0.52, 0);
    pistonGroup.add(pShaft);
    const pHead = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.2, 16),
      new THREE.MeshStandardMaterial({ color: 0xef4444 })
    );
    pHead.rotation.x = Math.PI;
    pHead.position.set(0.32, 0.32, 0);
    pistonGroup.add(pHead);

    // 3D Net Water Flow Arrow across SPM (pointing +x: Left -> Right)
    const flowArrow = new THREE.Group();
    flowArrow.position.set(0, 2.28, 0);
    tankGroup.add(flowArrow);

    const arrowMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.25,
    });
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.75, 16),
      arrowMat
    );
    shaft.rotation.z = -Math.PI / 2;
    shaft.position.x = -0.1;
    flowArrow.add(shaft);

    const head = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 18), arrowMat);
    head.rotation.z = -Math.PI / 2;
    head.position.x = 0.35;
    flowArrow.add(head);

    // Particle Group
    const particleGroup = new THREE.Group();
    tankGroup.add(particleGroup);
    particleGroupRef.current = particleGroup;

    const particles = populateParticles("normal", particleGroup, []);

    sceneRefs.current = {
      leftLiquid,
      rightLiquid,
      pistonGroup,
      flowArrow,
      particles,
    };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0, 1.05, 0);
    controls.minDistance = 4.2;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.enablePan = false;
    controls.update();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const st = stateRef.current;

      if (!st.paused) {
        st.elapsed += dt;
      }
      const t = st.elapsed;

      // Subtle liquid level shift showing net water transfer Left -> Right
      const shift = Math.min(0.14, t * 0.02);
      const leftScaleY = 1 - shift * 0.55;
      const rightScaleY = 1 + shift * 0.55;

      leftLiquid.scale.y = leftScaleY;
      leftLiquid.position.y = (baseLiquidH * leftScaleY) / 2 + 0.02;

      rightLiquid.scale.y = rightScaleY;
      rightLiquid.position.y = (baseLiquidH * rightScaleY) / 2 + 0.02;

      if (st.mode === "reverse") {
        pistonGroup.position.y =
          0.02 + baseLiquidH * leftScaleY + 0.06 + Math.sin(t * 3) * 0.015;
      }

      flowArrow.position.x = Math.sin(t * 2.5) * 0.08;

      // Animate water and salt particles
      for (const p of sceneRefs.current?.particles ?? []) {
        if (p.type === "water") {
          if (p.crossing) {
            if (!st.paused) {
              p.crossProgress = (p.crossProgress + dt * 0.35) % 1;
            }
            const x = -1.45 + p.crossProgress * 2.9;
            const y = p.basePos.y + Math.sin(t * 2.5 + p.phase) * 0.06;
            const z = p.basePos.z + Math.cos(t * 2.0 + p.phase) * 0.05;
            p.mesh.position.set(x, y, z);
          } else {
            p.mesh.position.set(
              p.basePos.x + Math.sin(t * 1.8 + p.phase) * 0.08,
              p.basePos.y + Math.cos(t * 2.1 + p.phase) * 0.07,
              p.basePos.z + Math.sin(t * 1.5 + p.phase) * 0.06
            );
          }
        } else {
          // Salt particles stay strictly within their compartment (blocked by SPM)
          const rawX = p.basePos.x + Math.sin(t * 1.4 + p.phase) * 0.07;
          const clampedX =
            st.mode === "normal"
              ? Math.max(0.18, Math.min(1.75, rawX))
              : Math.min(-0.18, Math.max(-1.75, rawX));
          p.mesh.position.set(
            clampedX,
            p.basePos.y + Math.cos(t * 1.6 + p.phase) * 0.06,
            p.basePos.z + Math.sin(t * 1.3 + p.phase) * 0.06
          );
        }
      }

      if (preview) {
        tankGroup.rotation.y = Math.sin(t * 0.35) * 0.2;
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
  }, [populateParticles, preview]);

  const toolbarLeft = (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="inline-flex rounded-xl bg-neutral-100 p-1">
        <button
          type="button"
          onClick={() => applyMode("normal")}
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
            mode === "normal"
              ? "bg-[#C0222E] text-white shadow-xs"
              : "text-neutral-700 hover:bg-white/70"
          }`}
        >
          Normal Osmosis
        </button>
        <button
          type="button"
          onClick={() => applyMode("reverse")}
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
            mode === "reverse"
              ? "bg-[#C0222E] text-white shadow-xs"
              : "text-neutral-700 hover:bg-white/70"
          }`}
        >
          Reverse Osmosis
        </button>
      </div>

      <button
        type="button"
        onClick={togglePause}
        className="cursor-pointer rounded-xl border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E]"
      >
        {paused ? "Play Animation" : "Pause"}
      </button>
      <button
        type="button"
        onClick={resetModel}
        className="cursor-pointer rounded-xl border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E]"
      >
        Reset Model
      </button>
    </div>
  );

  const canvasOverlay = (
    <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex justify-between text-[11px] font-bold">
      <span className="rounded-lg border border-neutral-200 bg-white/90 px-2.5 py-1 text-neutral-800 shadow-xs">
        {mode === "normal" ? "Left: Dilute Solution" : "Left: Salt Water (Feed + P > π)"}
      </span>
      <span className="rounded-lg border border-neutral-200 bg-white/90 px-2.5 py-1 text-neutral-800 shadow-xs">
        {mode === "normal" ? "Right: Concentrated Solution" : "Right: Purified Water (Permeate)"}
      </span>
    </div>
  );

  const sidePanel = (
    <div className="space-y-4">
      <div
        className={`rounded-xl border p-3.5 ${
          mode === "normal"
            ? "border-sky-200 bg-sky-50/70"
            : "border-red-200 bg-red-50/70"
        }`}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
          {mode === "normal" ? "Natural Water Movement" : "Pressure-Driven Filtration"}
        </div>
        <div className="mt-1 text-sm font-bold text-neutral-900">
          {mode === "normal"
            ? "Water moves towards concentrated side"
            : "Water forced through; salt blocked"}
        </div>
        <p className="mt-1.5 text-xs leading-5 text-neutral-700">
          {mode === "normal"
            ? "Water naturally crosses the semipermeable membrane (SPM) from the dilute side to the concentrated side. Salt particles cannot pass."
            : "External pressure greater than osmotic pressure (P > π) is applied to the salt-water feed side, forcing pure water through the SPM while salt remains behind."}
        </p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-3.5 space-y-2.5 text-xs">
        <div className="font-bold text-neutral-900">3D Legend</div>
        <div className="flex items-center gap-2 text-neutral-700">
          <span className="h-3 w-3 rounded-full bg-[#1598ed]" />
          <span>Water molecules — pass through SPM</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-700">
          <span className="h-3 w-3 rounded-full bg-[#15965b]" />
          <span>Salt particles — blocked by SPM</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-700">
          <span className="h-3 w-3 rounded bg-slate-400" />
          <span>Semipermeable Membrane (SPM)</span>
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-5 text-neutral-700">
        <span className="font-bold text-neutral-900">Result:</span>{" "}
        {mode === "normal"
          ? "Water moves toward the side with higher solute concentration until osmotic equilibrium is reached."
          : "Purified water (permeate) collects on the right while dissolved salts remain in the concentrated feed (brine)."}
      </div>
    </div>
  );

  return (
    <SolutionsModelShell
      title="Osmosis & Reverse Osmosis"
      badge="COLLIGATIVE PROPERTIES • SPM"
      toolbarLeft={toolbarLeft}
      mountRef={mountRef}
      canvasOverlay={canvasOverlay}
      sidePanel={sidePanel}
      preview={preview}
    />
  );
}
