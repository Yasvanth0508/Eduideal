"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  SolutionsModelShell,
  disposeObject,
  useCameraControls,
} from "./model-ui";

interface SoluteParticle {
  mesh: THREE.Mesh;
  start: THREE.Vector3;
  target: THREE.Vector3;
  progress: number;
  phase: number;
  drift: THREE.Vector3;
}

const MAX_SOLUTE = 60;

function randInside(): THREE.Vector3 {
  const a = Math.random() * Math.PI * 2;
  const r = Math.sqrt(Math.random()) * 0.82;
  return new THREE.Vector3(
    Math.cos(a) * r,
    0.15 + Math.random() * 1.52,
    Math.sin(a) * r
  );
}

export default function DissolutionModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [rotating, setRotating] = useState(false);
  const [totalAdded, setTotalAdded] = useState(0);
  const [dissolvedCount, setDissolvedCount] = useState(0);
  const [autoAdd, setAutoAdd] = useState(false);
  const [statusMsg, setStatusMsg] = useState(
    "Use Add Solute to introduce particles, or Start Auto-Add to add them continuously."
  );

  const autoAddRef = useRef(autoAdd);
  autoAddRef.current = autoAdd;

  const totalAddedRef = useRef(0);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  const sceneRefs = useRef<{
    soluteGroup: THREE.Group;
    crystalGroup: THREE.Group;
    soluteGeo: THREE.SphereGeometry;
    soluteMat: THREE.MeshStandardMaterial;
    crystalMat: THREE.MeshStandardMaterial;
    solutes: SoluteParticle[];
  } | null>(null);

  const { zoomIn, zoomOut, resetView } = useCameraControls(
    cameraRef,
    controlsRef,
    [5.4, 4.2, 7.1],
    [0, 1.25, 0]
  );

  const updateCrystals = useCallback((added: number) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    disposeObject(refs.crystalGroup);
    while (refs.crystalGroup.children.length) {
      refs.crystalGroup.remove(refs.crystalGroup.children[0]);
    }
    const excess = Math.max(0, added - 24);
    const count = Math.min(excess, 45);
    for (let i = 0; i < count; i++) {
      const spread = 0.22 + count * 0.012;
      const m = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.075, 0),
        refs.crystalMat
      );
      m.position.set(
        (Math.random() - 0.5) * spread,
        0.12 + (i % 4) * 0.07,
        (Math.random() - 0.5) * spread
      );
      m.rotation.set(Math.random(), Math.random(), Math.random());
      refs.crystalGroup.add(m);
    }
  }, []);

  const addSolute = useCallback(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    if (totalAddedRef.current >= MAX_SOLUTE) {
      setAutoAdd(false);
      setStatusMsg(
        "This model has reached its display limit. Reset to explore again."
      );
      return;
    }

    const batch = Math.min(5, MAX_SOLUTE - totalAddedRef.current);
    for (let i = 0; i < batch; i++) {
      const mesh = new THREE.Mesh(refs.soluteGeo, refs.soluteMat);
      const start = new THREE.Vector3(
        (Math.random() - 0.5) * 0.55,
        2.75 + Math.random() * 0.35,
        (Math.random() - 0.5) * 0.55
      );
      mesh.position.copy(start);
      const target = randInside();
      refs.soluteGroup.add(mesh);
      refs.solutes.push({
        mesh,
        start,
        target,
        progress: 0,
        phase: Math.random() * 6.28,
        drift: new THREE.Vector3(
          (Math.random() - 0.5) * 0.18,
          (Math.random() - 0.5) * 0.12,
          (Math.random() - 0.5) * 0.18
        ),
      });
    }

    totalAddedRef.current += batch;
    setTotalAdded(totalAddedRef.current);
    setStatusMsg(
      `${batch} solute particles added. Watch them disperse through the solvent.`
    );
    updateCrystals(totalAddedRef.current);
  }, [updateCrystals]);

  const resetModel = useCallback(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    while (refs.soluteGroup.children.length) {
      refs.soluteGroup.remove(refs.soluteGroup.children[0]);
    }
    refs.solutes = [];
    totalAddedRef.current = 0;
    setTotalAdded(0);
    setDissolvedCount(0);
    setAutoAdd(false);
    setStatusMsg(
      "Use Add Solute to introduce particles, or Start Auto-Add to add them continuously."
    );
    updateCrystals(0);
  }, [updateCrystals]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const w = el.clientWidth || 640;
    const h = el.clientHeight || 420;

    const renderer = new LiteRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setSize(w, h);
    renderer.setClearColor(0xffffff, 1);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
    camera.position.set(5.4, 4.2, 7.1);
    cameraRef.current = camera;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xaab5c0, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 3.0);
    key.position.set(4, 7, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe8f4ff, 1.4);
    fill.position.set(-5, 3, -4);
    scene.add(fill);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.5, 64),
      new THREE.MeshStandardMaterial({ color: 0xf7f8f8, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.04;
    scene.add(floor);

    const beaker = new THREE.Group();
    scene.add(beaker);

    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(1.08, 1.08, 2.55, 72, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xdcebf1,
        transparent: true,
        opacity: 0.22,
        roughness: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    wall.position.y = 1.29;
    beaker.add(wall);

    const base = new THREE.Mesh(
      new THREE.CircleGeometry(1.08, 72),
      new THREE.MeshPhysicalMaterial({
        color: 0xeaf3f7,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      })
    );
    base.rotation.x = -Math.PI / 2;
    base.position.y = 0.015;
    beaker.add(base);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.08, 0.035, 12, 72),
      new THREE.MeshStandardMaterial({
        color: 0xb7cbd4,
        metalness: 0.2,
        roughness: 0.2,
      })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 2.56;
    beaker.add(rim);

    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(1.015, 1.015, 1.78, 72, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0x8dc9df,
        transparent: true,
        opacity: 0.43,
        roughness: 0.17,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    liquid.position.y = 0.92;
    beaker.add(liquid);

    const surface = new THREE.Mesh(
      new THREE.CircleGeometry(1.015, 72),
      new THREE.MeshPhysicalMaterial({
        color: 0xb3e1ed,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
      })
    );
    surface.rotation.x = -Math.PI / 2;
    surface.position.y = 1.82;
    beaker.add(surface);

    const waterGroup = new THREE.Group();
    const soluteGroup = new THREE.Group();
    const crystalGroup = new THREE.Group();
    beaker.add(waterGroup);
    beaker.add(soluteGroup);
    beaker.add(crystalGroup);

    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x62b5d6,
      roughness: 0.3,
    });
    const soluteMat = new THREE.MeshStandardMaterial({
      color: 0xc0222e,
      roughness: 0.28,
      metalness: 0.02,
    });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xd7a64c,
      roughness: 0.48,
    });
    const waterGeo = new THREE.SphereGeometry(0.035, 12, 10);
    const soluteGeo = new THREE.SphereGeometry(0.065, 16, 14);

    const waterParticles: { mesh: THREE.Mesh; base: THREE.Vector3; phase: number; speed: number }[] = [];
    for (let i = 0; i < 105; i++) {
      const m = new THREE.Mesh(waterGeo, waterMat);
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 0.86;
      m.position.set(
        Math.cos(a) * r,
        0.12 + Math.random() * 1.58,
        Math.sin(a) * r
      );
      waterGroup.add(m);
      waterParticles.push({
        mesh: m,
        base: m.position.clone(),
        phase: Math.random() * 6.28,
        speed: 0.5 + Math.random() * 0.7,
      });
    }

    const solutes: SoluteParticle[] = [];
    if (preview) {
      for (let i = 0; i < 18; i++) {
        const mesh = new THREE.Mesh(soluteGeo, soluteMat);
        const target = randInside();
        mesh.position.copy(target);
        soluteGroup.add(mesh);
        solutes.push({
          mesh,
          start: target,
          target,
          progress: 1,
          phase: 0,
          drift: new THREE.Vector3(),
        });
      }
    }

    sceneRefs.current = {
      soluteGroup,
      crystalGroup,
      soluteGeo,
      soluteMat,
      crystalMat,
      solutes,
    };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.autoRotate = rotating;
    controls.autoRotateSpeed = 1.0;
    controls.minDistance = 5.5;
    controls.maxDistance = 10;
    controls.target.set(0, 1.25, 0);
    controlsRef.current = controls;

    const clock = new THREE.Clock();
    let lastAuto = 0;
    let lastDissolved = 0;
    let frameId = 0;

    const animate = () => {
      if (!preview) {
        frameId = requestAnimationFrame(animate);
      }
      const dt = Math.min(clock.getDelta(), 0.04);
      const t = clock.elapsedTime;

      if (!preview && autoAddRef.current && t - lastAuto > 1.25) {
        addSolute();
        lastAuto = t;
      }

      for (const wp of waterParticles) {
        wp.mesh.position.y =
          wp.base.y + Math.sin(t * wp.speed + wp.phase) * 0.025;
        wp.mesh.position.x = wp.base.x + Math.sin(t * 0.45 + wp.phase) * 0.012;
      }

      const refs = sceneRefs.current;
      if (refs) {
        let nowDissolved = 0;
        for (const s of refs.solutes) {
          if (s.progress < 1) {
            s.progress = Math.min(1, s.progress + dt * 0.55);
          }
          const eased = 1 - Math.pow(1 - s.progress, 3);
          s.mesh.position.lerpVectors(s.start, s.target, eased);

          if (s.progress >= 1) {
            nowDissolved++;
            s.mesh.position.x += Math.sin(t * 0.8 + s.phase) * dt * s.drift.x;
            s.mesh.position.y += Math.sin(t * 1.1 + s.phase) * dt * s.drift.y;
            s.mesh.position.z += Math.cos(t * 0.7 + s.phase) * dt * s.drift.z;
            const r = Math.hypot(s.mesh.position.x, s.mesh.position.z);
            if (r > 0.86) {
              s.mesh.position.x *= 0.86 / r;
              s.mesh.position.z *= 0.86 / r;
            }
            s.mesh.position.y = THREE.MathUtils.clamp(
              s.mesh.position.y,
              0.12,
              1.72
            );
          }
        }
        if (nowDissolved !== lastDissolved) {
          lastDissolved = nowDissolved;
          setDissolvedCount(nowDissolved);
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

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
      cancelAnimationFrame(frameId);
      controls.dispose();
      disposeObject(scene);
      soluteGeo.dispose();
      soluteMat.dispose();
      crystalMat.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
      cameraRef.current = null;
      controlsRef.current = null;
      sceneRefs.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = rotating;
    }
  }, [rotating]);

  const concentration = Math.min(
    100,
    Math.round((totalAdded / MAX_SOLUTE) * 100)
  );
  const concLabel =
    concentration < 20
      ? "Very dilute"
      : concentration < 50
        ? "Dilute"
        : concentration < 80
          ? "More concentrated"
          : "Highly concentrated";

  return (
    <SolutionsModelShell
      title="Dissolution Explorer"
      badge={`6.2 · SOLUTE: ${totalAdded} UNITS`}
      rotating={rotating}
      onRotatingChange={setRotating}
      onZoomIn={zoomIn}
      onZoomOut={zoomOut}
      onResetView={resetView}
      mountRef={mountRef}
      minHeightClass="min-h-[620px]"
      preview={preview}
      canvasOverlay={
        <div className="pointer-events-none absolute left-4 top-3 z-10 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-neutral-700 shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {totalAdded === 0 ? "SOLUTION READY" : "SOLUTE ADDED"}
          </span>
        </div>
      }
      toolbarLeft={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={totalAdded >= MAX_SOLUTE}
            onClick={addSolute}
            className="cursor-pointer rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61d28] disabled:cursor-not-allowed disabled:bg-neutral-300"
          >
            + Add Solute
          </button>
          <button
            type="button"
            disabled={totalAdded >= MAX_SOLUTE}
            onClick={() => {
              const next = !autoAdd;
              setAutoAdd(next);
              setStatusMsg(
                next
                  ? "Solute is being added continuously."
                  : "Automatic addition stopped."
              );
            }}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              autoAdd
                ? "border-[#C0222E] bg-[#C0222E]/10 text-[#C0222E]"
                : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            {autoAdd ? "Stop Auto-Add" : "Start Auto-Add"}
          </button>
          <button
            type="button"
            onClick={resetModel}
            className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:bg-neutral-50"
          >
            Reset
          </button>
        </div>
      }
      sidePanel={
        <>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C0222E]">
            6.2 · DISSOLUTION
          </p>
          <h3 className="text-xl font-bold leading-tight tracking-tight text-neutral-900">
            Adding solute increases concentration
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-neutral-600">
            Dissolution is the process in which a solute dissolves in a solvent
            to form a solution. Add more solute to see particles disperse
            through water.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-neutral-200 bg-white p-3">
              <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-400">
                Dissolved Solute
              </p>
              <p className="mt-1 text-lg font-extrabold text-neutral-900">
                {dissolvedCount}{" "}
                <span className="text-[11px] font-medium text-neutral-500">
                  units
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-white p-3">
              <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-400">
                Concentration
              </p>
              <p className="mt-1 text-lg font-extrabold text-neutral-900">
                {concentration}{" "}
                <span className="text-[11px] font-medium text-neutral-500">
                  / 100
                </span>
              </p>
            </div>
          </div>

          <div className="mt-3.5">
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="text-neutral-500">Concentration indicator</span>
              <span className="font-semibold text-neutral-800">{concLabel}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
              <div
                className="h-full rounded-full bg-[#C0222E] transition-all duration-300"
                style={{ width: `${concentration}%` }}
              />
            </div>
          </div>

          <ul className="mt-4 space-y-1.5">
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#62b5d6]" />
              <span>Water (solvent)</span>
            </li>
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C0222E]" />
              <span>Solute particles</span>
            </li>
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d7a64c]" />
              <span>Undissolved solid (&gt; 24 units)</span>
            </li>
          </ul>

          <p className="mt-3 text-[11px] leading-relaxed text-neutral-500">
            {statusMsg}
          </p>

          <div className="mt-auto pt-4">
            <div className="border-l-2 border-[#C0222E] pl-3 text-xs leading-relaxed text-neutral-700">
              <strong>Observe:</strong>{" "}
              {totalAdded === 0
                ? "No solute has been added yet. Introduce solute to observe how its concentration increases."
                : "Red solute particles spread between blue water particles. Beyond 24 units, excess solid settles at the bottom."}
            </div>
          </div>
        </>
      }
    />
  );
}
