"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SolutionsModelShell, disposeObject } from "./model-ui";

type GasMix = "air" | "heliox";

interface BloodCell {
  mesh: THREE.Mesh;
  y: number;
  xOff: number;
  zOff: number;
  speed: number;
  rotSpeed: number;
}

interface DissolvedGas {
  mesh: THREE.Mesh;
  y: number;
  xOff: number;
  zOff: number;
  speed: number;
}

interface N2Bubble {
  mesh: THREE.Mesh;
  y: number;
  xOff: number;
  zOff: number;
  speed: number;
  baseScale: number;
}

interface WaterBubble {
  mesh: THREE.Mesh;
  y: number;
  xOff: number;
  zOff: number;
  speed: number;
}

function makeScubaDiver(): {
  group: THREE.Group;
  leftFin: THREE.Mesh;
  rightFin: THREE.Mesh;
  tankMesh: THREE.Mesh;
  tankMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();

  const suitMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.55,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    roughness: 0.4,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xe8b48d,
    roughness: 0.55,
  });
  const visorMat = new THREE.MeshPhysicalMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.78,
    roughness: 0.1,
    metalness: 0.1,
  });
  const tankMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.3,
    metalness: 0.45,
  });

  // Torso (tilted slightly forward in swimming pose)
  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.14, 0.36, 8, 16),
    suitMat
  );
  torso.rotation.z = 0.25;
  group.add(torso);

  // Chest accent stripe
  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.144, 0.144, 0.12, 16),
    accentMat
  );
  stripe.rotation.z = 0.25;
  stripe.position.set(-0.02, 0.06, 0);
  group.add(stripe);

  // Head + Diving Mask
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 16), suitMat);
  head.position.set(-0.1, 0.36, 0);
  group.add(head);

  const face = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skinMat);
  face.position.set(-0.13, 0.35, 0);
  group.add(face);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.15), visorMat);
  visor.position.set(-0.2, 0.37, 0);
  group.add(visor);

  // Scuba Tank on back
  const tankMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.38, 18),
    tankMat
  );
  tankMesh.rotation.z = 0.25;
  tankMesh.position.set(0.16, 0.06, 0);
  group.add(tankMesh);

  // Arms
  for (const dz of [-0.14, 0.14]) {
    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.035, 0.32, 10),
      suitMat
    );
    arm.position.set(-0.14, 0.1, dz);
    arm.rotation.z = 0.85;
    group.add(arm);
  }

  // Legs + Fins
  const legGeo = new THREE.CylinderGeometry(0.048, 0.042, 0.34, 12);
  const finGeo = new THREE.BoxGeometry(0.18, 0.02, 0.1);

  const leftLeg = new THREE.Mesh(legGeo, suitMat);
  leftLeg.position.set(0.12, -0.32, -0.07);
  leftLeg.rotation.z = 0.28;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, suitMat);
  rightLeg.position.set(0.12, -0.32, 0.07);
  rightLeg.rotation.z = 0.28;
  group.add(rightLeg);

  const leftFin = new THREE.Mesh(finGeo, accentMat);
  leftFin.position.set(0.22, -0.49, -0.07);
  leftFin.rotation.z = 0.15;
  group.add(leftFin);

  const rightFin = new THREE.Mesh(finGeo, accentMat);
  rightFin.position.set(0.22, -0.49, 0.07);
  rightFin.rotation.z = 0.15;
  group.add(rightFin);

  group.scale.setScalar(0.95);
  return { group, leftFin, rightFin, tankMesh, tankMat };
}

export default function ScubaDiversModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [depth, setDepth] = useState<number>(preview ? 35 : 40);
  const [gasMix, setGasMix] = useState<GasMix>("air");
  const [ascendingShock, setAscendingShock] = useState<boolean>(false);

  const stateRef = useRef({
    targetDepth: preview ? 35 : 40,
    currentDepth: preview ? 35 : 40,
    gasMix: "air" as GasMix,
    bendsIntensity: 0, // 0..1 when ascending rapidly with regular air
  });

  const sceneRefs = useRef<{
    diverGroup: THREE.Group;
    leftFin: THREE.Mesh;
    rightFin: THREE.Mesh;
    tankMat: THREE.MeshStandardMaterial;
    bloodCells: BloodCell[];
    dissolvedGases: DissolvedGas[];
    n2Bubbles: N2Bubble[];
    waterBubbles: WaterBubble[];
  } | null>(null);

  const handleDepthChange = useCallback((nextDepth: number) => {
    const prevDepth = stateRef.current.targetDepth;
    stateRef.current.targetDepth = nextDepth;
    setDepth(nextDepth);
    if (nextDepth < prevDepth && nextDepth <= 15 && stateRef.current.gasMix === "air") {
      setAscendingShock(true);
    } else if (nextDepth >= 25 || stateRef.current.gasMix === "heliox") {
      setAscendingShock(false);
    }
  }, []);

  const handleDiveDeep = useCallback(() => {
    stateRef.current.targetDepth = 40;
    setDepth(40);
    setAscendingShock(false);
  }, []);

  const handleAscendSurface = useCallback(() => {
    stateRef.current.targetDepth = 0;
    setDepth(0);
    setAscendingShock(stateRef.current.gasMix === "air");
  }, []);

  const handleGasMixChange = useCallback((mix: GasMix) => {
    stateRef.current.gasMix = mix;
    setGasMix(mix);
    if (mix === "heliox") {
      setAscendingShock(false);
    } else if (stateRef.current.targetDepth <= 15) {
      setAscendingShock(true);
    }
    if (sceneRefs.current) {
      sceneRefs.current.tankMat.color.setHex(mix === "air" ? 0xf59e0b : 0x10b981);
    }
  }, []);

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
    camera.position.set(0.2, 2.2, 7.6);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c6d4, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 1.4);
    fillLight.position.set(-5, 3, -3);
    scene.add(fillLight);

    // Floor base
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 64),
      new THREE.MeshStandardMaterial({ color: 0xf6f8fa, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    // ---------------- LEFT: 3D OCEAN COLUMN ----------------
    const oceanGroup = new THREE.Group();
    oceanGroup.position.set(-1.35, 0, 0);
    scene.add(oceanGroup);

    const colW = 2.0;
    const colH = 3.2;
    const colD = 1.5;

    const waterMesh = new THREE.Mesh(
      new THREE.BoxGeometry(colW, colH, colD),
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.22,
        roughness: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    waterMesh.position.y = colH / 2;
    waterMesh.renderOrder = 3;
    oceanGroup.add(waterMesh);

    const waterEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(colW, colH, colD)),
      new THREE.LineBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.35 })
    );
    waterEdges.position.y = colH / 2;
    oceanGroup.add(waterEdges);

    // Seabed sand at bottom of ocean tank
    const seabed = new THREE.Mesh(
      new THREE.BoxGeometry(colW - 0.04, 0.16, colD - 0.04),
      new THREE.MeshStandardMaterial({ color: 0xe7d3ad, roughness: 0.9 })
    );
    seabed.position.y = 0.08;
    oceanGroup.add(seabed);

    // 3D Scuba Diver inside ocean column
    const { group: diverGroup, leftFin, rightFin, tankMat } = makeScubaDiver();
    oceanGroup.add(diverGroup);

    // Ambient water bubbles from diver
    const waterBubbles: WaterBubble[] = [];
    const wbGeo = new THREE.SphereGeometry(0.032, 10, 8);
    const wbMat = new THREE.MeshStandardMaterial({
      color: 0xe0f7ff,
      transparent: true,
      opacity: 0.75,
      roughness: 0.1,
    });
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(wbGeo, wbMat);
      oceanGroup.add(m);
      waterBubbles.push({
        mesh: m,
        y: 0.4 + Math.random() * 2.6,
        xOff: (Math.random() - 0.5) * 0.4,
        zOff: (Math.random() - 0.5) * 0.3,
        speed: 0.45 + Math.random() * 0.45,
      });
    }

    // ---------------- RIGHT: 3D MAGNIFIED BLOOD VESSEL ----------------
    const vesselGroup = new THREE.Group();
    vesselGroup.position.set(1.55, 0, 0);
    scene.add(vesselGroup);

    const vesselR = 0.72;
    const vesselH = 3.0;

    // Translucent outer vessel wall
    const vesselWall = new THREE.Mesh(
      new THREE.CylinderGeometry(vesselR, vesselR, vesselH, 48, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xfca5a5,
        transparent: true,
        opacity: 0.26,
        roughness: 0.15,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    vesselWall.position.y = vesselH / 2 + 0.1;
    vesselWall.renderOrder = 3;
    vesselGroup.add(vesselWall);

    // Inner plasma cylinder
    const plasmaMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(vesselR - 0.04, vesselR - 0.04, vesselH - 0.04, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0xdc2626,
        transparent: true,
        opacity: 0.18,
        roughness: 0.2,
        depthWrite: false,
      })
    );
    plasmaMesh.position.y = vesselH / 2 + 0.1;
    plasmaMesh.renderOrder = 1;
    vesselGroup.add(plasmaMesh);

    // End rings
    for (const ry of [0.1, vesselH + 0.1]) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(vesselR, 0.03, 12, 48),
        new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.4 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ry;
      vesselGroup.add(ring);
    }

    // Red Blood Cells flowing upward
    const bloodCells: BloodCell[] = [];
    const rbcGeo = new THREE.TorusGeometry(0.085, 0.036, 10, 20);
    const rbcMat = new THREE.MeshStandardMaterial({
      color: 0xc0222e,
      roughness: 0.35,
    });
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(rbcGeo, rbcMat);
      const r = Math.sqrt(Math.random()) * 0.48;
      const a = Math.random() * Math.PI * 2;
      const y = 0.2 + Math.random() * (vesselH - 0.2);
      m.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      vesselGroup.add(m);
      bloodCells.push({
        mesh: m,
        y,
        xOff: Math.cos(a) * r,
        zOff: Math.sin(a) * r,
        speed: 0.35 + Math.random() * 0.2,
        rotSpeed: 0.8 + Math.random() * 1.2,
      });
    }

    // Dissolved gas molecules (tiny blue N2 dots)
    const dissolvedGases: DissolvedGas[] = [];
    const gasGeo = new THREE.SphereGeometry(0.032, 10, 8);
    const gasMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.2,
    });
    for (let i = 0; i < 34; i++) {
      const m = new THREE.Mesh(gasGeo, gasMat);
      const r = Math.sqrt(Math.random()) * 0.56;
      const a = Math.random() * Math.PI * 2;
      const y = 0.2 + Math.random() * (vesselH - 0.2);
      m.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      vesselGroup.add(m);
      dissolvedGases.push({
        mesh: m,
        y,
        xOff: Math.cos(a) * r,
        zOff: Math.sin(a) * r,
        speed: 0.45 + Math.random() * 0.3,
      });
    }

    // Undissolved N2 Gas Bubbles ("Bends") inside blood vessel
    const n2Bubbles: N2Bubble[] = [];
    const n2Geo = new THREE.SphereGeometry(1, 16, 12);
    const n2Mat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      emissive: 0x7dd3fc,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.85,
      roughness: 0.08,
    });
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(n2Geo, n2Mat);
      const r = Math.sqrt(Math.random()) * 0.42;
      const a = Math.random() * Math.PI * 2;
      const y = 0.25 + Math.random() * (vesselH - 0.3);
      m.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      m.visible = false;
      vesselGroup.add(m);
      n2Bubbles.push({
        mesh: m,
        y,
        xOff: Math.cos(a) * r,
        zOff: Math.sin(a) * r,
        speed: 0.28 + Math.random() * 0.25,
        baseScale: 0.08 + Math.random() * 0.075,
      });
    }

    sceneRefs.current = {
      diverGroup,
      leftFin,
      rightFin,
      tankMat,
      bloodCells,
      dissolvedGases,
      n2Bubbles,
      waterBubbles,
    };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0.1, 1.55, 0);
    controls.minDistance = 4.2;
    controls.maxDistance = 13;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.enablePan = false;
    controls.update();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const st = stateRef.current;

      // Smoothly move diver to target depth (0m -> y=2.65, 40m -> y=0.65)
      st.currentDepth += (st.targetDepth - st.currentDepth) * Math.min(1, dt * 4.5);
      const diverY = 2.65 - (st.currentDepth / 40) * 2.0;
      diverGroup.position.y = diverY + Math.sin(t * 2.4) * 0.04;
      leftFin.rotation.z = 0.15 + Math.sin(t * 6) * 0.22;
      rightFin.rotation.z = 0.15 - Math.sin(t * 6) * 0.22;

      // Water bubbles rising above diver
      for (const wb of waterBubbles) {
        wb.y += wb.speed * dt;
        if (wb.y > colH - 0.1) {
          wb.y = diverY + 0.3;
          wb.xOff = (Math.random() - 0.5) * 0.35;
          wb.zOff = (Math.random() - 0.5) * 0.25;
        }
        wb.mesh.position.set(
          wb.xOff + Math.sin(t * 3 + wb.y) * 0.03,
          wb.y,
          wb.zOff
        );
      }

      // Compute bends bubble intensity:
      // High when near surface (depth < 18m) AND using regular air
      const targetBends =
        st.gasMix === "air"
          ? Math.max(0, Math.min(1, (18 - st.currentDepth) / 18))
          : 0;
      st.bendsIntensity += (targetBends - st.bendsIntensity) * Math.min(1, dt * 3.5);

      // Dissolved gas fraction visible (higher at greater depth, reduced if heliox)
      const dissolvedFraction =
        (0.25 + (st.currentDepth / 40) * 0.75) * (st.gasMix === "heliox" ? 0.55 : 1.0);
      const visibleGasCount = Math.round(dissolvedGases.length * dissolvedFraction);

      // Slow blood flow slightly when bends bubbles obstruct vessel
      const flowMult = 1 - st.bendsIntensity * 0.55;

      for (const cell of bloodCells) {
        cell.y += cell.speed * flowMult * dt;
        if (cell.y > vesselH) cell.y = 0.2;
        cell.mesh.position.set(cell.xOff, cell.y, cell.zOff);
        cell.mesh.rotation.x += cell.rotSpeed * dt;
        cell.mesh.rotation.y += cell.rotSpeed * 0.7 * dt;
      }

      dissolvedGases.forEach((g, idx) => {
        g.mesh.visible = idx < visibleGasCount;
        g.y += g.speed * flowMult * dt;
        if (g.y > vesselH) g.y = 0.2;
        g.mesh.position.set(g.xOff, g.y, g.zOff);
      });

      // N2 Bends bubbles
      const activeBubbles = Math.round(n2Bubbles.length * st.bendsIntensity);
      n2Bubbles.forEach((b, idx) => {
        if (idx < activeBubbles) {
          b.mesh.visible = true;
          b.y += b.speed * dt;
          if (b.y > vesselH) b.y = 0.25;
          b.mesh.position.set(
            b.xOff + Math.sin(t * 3 + idx) * 0.02,
            b.y,
            b.zOff
          );
          const s = b.baseScale * (0.65 + 0.35 * st.bendsIntensity);
          b.mesh.scale.setScalar(s);
        } else {
          b.mesh.visible = false;
        }
      });

      if (preview) {
        oceanGroup.rotation.y = Math.sin(t * 0.4) * 0.12;
        vesselGroup.rotation.y = Math.sin(t * 0.4) * 0.12;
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
  }, [preview]);

  const pressureAtm = 1 + depth / 10;

  const toolbarLeft = (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="inline-flex rounded-xl bg-neutral-100 p-1">
        <button
          type="button"
          onClick={() => handleGasMixChange("air")}
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
            gasMix === "air"
              ? "bg-[#C0222E] text-white shadow-xs"
              : "text-neutral-700 hover:bg-white/70"
          }`}
        >
          Regular Air (78% N₂)
        </button>
        <button
          type="button"
          onClick={() => handleGasMixChange("heliox")}
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
            gasMix === "heliox"
              ? "bg-emerald-600 text-white shadow-xs"
              : "text-neutral-700 hover:bg-white/70"
          }`}
        >
          Helium-Diluted Air
        </button>
      </div>

      <button
        type="button"
        onClick={handleDiveDeep}
        className="cursor-pointer rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-sky-500 hover:text-sky-700"
      >
        Dive to 40 m
      </button>
      <button
        type="button"
        onClick={handleAscendSurface}
        className="cursor-pointer rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#C0222E] hover:text-[#C0222E]"
      >
        Ascend to Surface
      </button>
    </div>
  );

  const sidePanel = (
    <div className="space-y-4">
      <div className="rounded-xl border border-neutral-200 bg-white p-3.5">
        <div className="flex items-baseline justify-between text-xs font-semibold">
          <span className="text-neutral-600">Ocean Depth</span>
          <span className="tabular-nums text-neutral-900">
            {depth} m ({pressureAtm.toFixed(1)} atm)
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={40}
          step={1}
          value={depth}
          onChange={(e) => handleDepthChange(Number(e.target.value))}
          className="mt-2 h-1.5 w-full cursor-pointer accent-[#0284C7]"
        />
        <div className="mt-1 flex justify-between text-[10px] text-neutral-400">
          <span>Surface (1 atm)</span>
          <span>Deep (5 atm)</span>
        </div>
      </div>

      <div
        className={`rounded-xl border p-3.5 ${
          ascendingShock || (gasMix === "air" && depth < 15)
            ? "border-red-200 bg-red-50/80"
            : gasMix === "heliox"
            ? "border-emerald-200 bg-emerald-50/70"
            : "border-sky-200 bg-sky-50/70"
        }`}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
          Bloodstream Status
        </div>
        <div className="mt-1 text-sm font-bold text-neutral-900">
          {gasMix === "heliox"
            ? "Safe — Helium-diluted mix"
            : depth < 15
            ? "⚠ Bends! N₂ bubbles forming"
            : "High pressure — N₂ dissolved"}
        </div>
        <p className="mt-1.5 text-xs leading-5 text-neutral-700">
          {gasMix === "heliox"
            ? "Diluting air with Helium lowers N₂ partial pressure and reduces gas solubility in blood, preventing painful N₂ bubbles during ascent."
            : depth < 15
            ? "Pressure dropped toward 1 atm. Excess dissolved N₂ escapes from blood as painful gas bubbles (Decompression Sickness / Bends)."
            : "At depth, high pressure forces more N₂ and O₂ to dissolve in the diver's blood (p = Kₕ · x)."}
        </p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-5 text-neutral-700">
        <div className="font-bold text-neutral-900">Why Helium is Added</div>
        <ul className="mt-1.5 list-disc space-y-1 pl-4">
          <li>
            At depth, <span className="font-semibold">P ↑ ⇒ Solubility ↑</span>.
          </li>
          <li>
            <span className="font-semibold">O₂</span> is used in metabolism, but{" "}
            <span className="font-semibold">N₂</span> forms bubbles on ascent.
          </li>
          <li>
            Cylinders use <span className="font-semibold">11.7% He, 56.2% N₂, 32.1% O₂</span> to
            prevent bends.
          </li>
        </ul>
      </div>
    </div>
  );

  return (
    <SolutionsModelShell
      title="Scuba Divers & Bends (Henry's Law)"
      badge="APPLICATION 2 • HENRY'S LAW"
      toolbarLeft={toolbarLeft}
      mountRef={mountRef}
      sidePanel={sidePanel}
      preview={preview}
    />
  );
}
