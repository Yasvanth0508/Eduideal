"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, X } from "lucide-react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  SolutionsModelShell,
  disposeObject,
  useCameraControls,
} from "./model-ui";

type SatMode = "unsat" | "sat";

const MODES: { key: SatMode; label: string }[] = [
  { key: "unsat", label: "Unsaturated" },
  { key: "sat", label: "Saturated" },
];

const MAX_ADDITIONS = 5;
const R = 1.05;
const LOW = 0.14;
const LIQ_TOP = 1.72;

interface MovingParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
}

interface FallingDrop {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  settled: boolean;
}

function makeLabBoy(): {
  group: THREE.Group;
  armGroup: THREE.Group;
} {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xe8b48d, roughness: 0.55 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0x293c55, roughness: 0.5 });
  const hair = new THREE.MeshStandardMaterial({ color: 0x38271e, roughness: 0.65 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
  const metal = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.65,
    roughness: 0.25,
  });

  // Legs
  for (const dx of [-0.11, 0.11]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.065, 0.52, 12),
      pants
    );
    leg.position.set(dx, 0.26, 0);
    g.add(leg);
  }

  // Torso
  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.2, 0.48, 6, 12),
    shirt
  );
  torso.position.y = 0.88;
  g.add(torso);

  // Head + hair
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), skin);
  head.position.y = 1.38;
  g.add(head);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.206, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hair
  );
  hairCap.position.set(0, 1.43, 0.015);
  g.add(hairCap);

  // Right arm (relaxed)
  const rightArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.052, 0.48, 12),
    skin
  );
  rightArm.position.set(0.27, 0.9, 0);
  rightArm.rotation.z = 0.32;
  g.add(rightArm);

  // Left arm + spoon (pivots at shoulder toward beaker)
  const armGroup = new THREE.Group();
  armGroup.position.set(-0.24, 1.08, 0.04);

  const leftArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.052, 0.48, 12),
    skin
  );
  leftArm.position.set(-0.14, -0.1, 0.06);
  leftArm.rotation.z = 1.05;
  armGroup.add(leftArm);

  const spoonHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.52, 10),
    metal
  );
  spoonHandle.position.set(-0.42, 0.05, 0.08);
  spoonHandle.rotation.z = 0.9;
  armGroup.add(spoonHandle);

  const spoonBowl = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    metal
  );
  spoonBowl.position.set(-0.62, 0.22, 0.08);
  spoonBowl.rotation.x = Math.PI;
  armGroup.add(spoonBowl);

  g.add(armGroup);
  g.position.set(1.95, 0, 0);
  g.rotation.y = -0.25;

  return { group: g, armGroup };
}

export default function SaturatedUnsaturatedModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const urlMode: SatMode =
    !preview && searchParams.get("mode") === "sat" ? "sat" : "unsat";

  const [mode, setMode] = useState<SatMode>(urlMode);
  const [additions, setAdditions] = useState(urlMode === "sat" ? MAX_ADDITIONS : 0);
  const [rotating, setRotating] = useState(false);
  const [warningOpen, setWarningOpen] = useState(false);
  const [speech, setSpeech] = useState(
    urlMode === "sat"
      ? "No more solute can be added! The solution is already saturated."
      : "This solution is unsaturated. I can add more solute!"
  );

  const modeRef = useRef<SatMode>(mode);
  modeRef.current = mode;

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  const animRef = useRef({
    shake: 0,
    spoonTilt: 0,
  });

  const sceneRefs = useRef<{
    beaker: THREE.Group;
    soluteGroup: THREE.Group;
    crystalGroup: THREE.Group;
    dropsGroup: THREE.Group;
    armGroup: THREE.Group;
    soluteGeo: THREE.SphereGeometry;
    soluteMat: THREE.MeshStandardMaterial;
    crystalMat: THREE.MeshStandardMaterial;
    dissolved: MovingParticle[];
    drops: FallingDrop[];
  } | null>(null);

  const { zoomIn, zoomOut, resetView } = useCameraControls(
    cameraRef,
    controlsRef,
    [0.6, 3.3, 6.8],
    [0.35, 1.15, 0]
  );

  const syncCrystals = useCallback((showExcess: boolean, count = 16) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    disposeObject(refs.crystalGroup);
    while (refs.crystalGroup.children.length) {
      refs.crystalGroup.remove(refs.crystalGroup.children[0]);
    }
    if (!showExcess) return;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.075, 0),
        refs.crystalMat
      );
      m.position.set(
        (Math.random() - 0.5) * 0.65,
        0.1 + (i % 3) * 0.065,
        (Math.random() - 0.5) * 0.65
      );
      m.rotation.set(Math.random(), Math.random(), Math.random());
      refs.crystalGroup.add(m);
    }
  }, []);

  const handleModeChange = (next: SatMode) => {
    setMode(next);
    setWarningOpen(false);
    if (next === "sat") {
      setAdditions(MAX_ADDITIONS);
      setSpeech(
        "No more solute can be added! The solution is already saturated."
      );
      syncCrystals(true, 16);
    } else {
      setAdditions(0);
      setSpeech("This solution is unsaturated. I can add more solute!");
      if (sceneRefs.current) {
        disposeObject(sceneRefs.current.soluteGroup);
        while (sceneRefs.current.soluteGroup.children.length) {
          sceneRefs.current.soluteGroup.remove(
            sceneRefs.current.soluteGroup.children[0]
          );
        }
        sceneRefs.current.dissolved = [];
      }
      syncCrystals(false);
    }
  };

  const handleAddSolute = () => {
    const refs = sceneRefs.current;
    if (!refs) return;

    animRef.current.shake = 0.45;
    animRef.current.spoonTilt = 0.65;

    if (mode === "sat") {
      setWarningOpen(true);
      setSpeech(
        "No more solute can dissolve! Extra solid settles undissolved at the bottom."
      );
      syncCrystals(true, 26);
      return;
    }

    const nextAdd = additions + 1;
    setAdditions(nextAdd);

    for (let i = 0; i < 8; i++) {
      const mesh = new THREE.Mesh(refs.soluteGeo, refs.soluteMat);
      mesh.position.set(
        1.1 + (Math.random() - 0.5) * 0.16,
        1.42 + (Math.random() - 0.5) * 0.12,
        (Math.random() - 0.5) * 0.16
      );
      refs.dropsGroup.add(mesh);
      refs.drops.push({
        mesh,
        vel: new THREE.Vector3(
          -1.5 - Math.random() * 0.45,
          1.3 + Math.random() * 0.4,
          (Math.random() - 0.5) * 0.4
        ),
        settled: false,
      });
    }

    if (nextAdd >= MAX_ADDITIONS) {
      setMode("sat");
      setSpeech(
        "Maximum capacity reached! The solution is now saturated."
      );
      syncCrystals(true, 10);
    } else {
      setSpeech(
        `Added solute batch ${nextAdd}/${MAX_ADDITIONS}. Watch the particles travel from the spoon and dissolve!`
      );
    }
  };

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
    camera.position.set(0.6, 3.3, 6.8);
    cameraRef.current = camera;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xaab5c0, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.8);
    key.position.set(4, 7, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe5f4ff, 1.4);
    fill.position.set(-5, 3, -3);
    scene.add(fill);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 64),
      new THREE.MeshStandardMaterial({ color: 0xf7f8f8, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    const beaker = new THREE.Group();
    scene.add(beaker);

    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, 2.45, 72, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xdcebf1,
        transparent: true,
        opacity: 0.22,
        roughness: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    wall.position.y = 1.24;
    beaker.add(wall);

    const base = new THREE.Mesh(
      new THREE.CircleGeometry(R, 72),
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
      new THREE.TorusGeometry(R, 0.035, 12, 72),
      new THREE.MeshStandardMaterial({
        color: 0xb7cbd4,
        metalness: 0.2,
        roughness: 0.2,
      })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 2.46;
    beaker.add(rim);

    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(R * 0.95, R * 0.95, LIQ_TOP - LOW, 64, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0x8dc9df,
        transparent: true,
        opacity: 0.42,
        roughness: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    liquid.position.y = (LIQ_TOP + LOW) / 2;
    beaker.add(liquid);

    const surface = new THREE.Mesh(
      new THREE.CircleGeometry(R * 0.95, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0xb3e1ed,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
      })
    );
    surface.rotation.x = -Math.PI / 2;
    surface.position.y = LIQ_TOP;
    beaker.add(surface);

    const solventGroup = new THREE.Group();
    const soluteGroup = new THREE.Group();
    const crystalGroup = new THREE.Group();
    const dropsGroup = new THREE.Group();
    beaker.add(solventGroup);
    beaker.add(soluteGroup);
    beaker.add(crystalGroup);
    scene.add(dropsGroup);

    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x62b5d6,
      roughness: 0.3,
    });
    const soluteMat = new THREE.MeshStandardMaterial({
      color: 0xc0222e,
      roughness: 0.26,
    });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xd7a64c,
      roughness: 0.45,
    });
    const waterGeo = new THREE.SphereGeometry(0.042, 12, 10);
    const soluteGeo = new THREE.SphereGeometry(0.062, 16, 14);

    const solventParticles: MovingParticle[] = [];
    for (let i = 0; i < 85; i++) {
      const m = new THREE.Mesh(waterGeo, waterMat);
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 0.84;
      m.position.set(
        Math.cos(a) * r,
        LOW + 0.08 + Math.random() * (LIQ_TOP - LOW - 0.16),
        Math.sin(a) * r
      );
      solventGroup.add(m);
      solventParticles.push({
        mesh: m,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.45,
          (Math.random() - 0.5) * 0.35,
          (Math.random() - 0.5) * 0.45
        ),
      });
    }

    const { group: boyGroup, armGroup } = makeLabBoy();
    scene.add(boyGroup);

    const dissolved: MovingParticle[] = [];
    if (preview || modeRef.current === "sat") {
      const initialSolute = modeRef.current === "sat" ? 28 : 10;
      for (let i = 0; i < initialSolute; i++) {
        const m = new THREE.Mesh(soluteGeo, soluteMat);
        const a = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * 0.8;
        m.position.set(
          Math.cos(a) * r,
          LOW + 0.1 + Math.random() * (LIQ_TOP - LOW - 0.2),
          Math.sin(a) * r
        );
        soluteGroup.add(m);
        dissolved.push({
          mesh: m,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 0.55,
            (Math.random() - 0.5) * 0.45,
            (Math.random() - 0.5) * 0.55
          ),
        });
      }
    }

    sceneRefs.current = {
      beaker,
      soluteGroup,
      crystalGroup,
      dropsGroup,
      armGroup,
      soluteGeo,
      soluteMat,
      crystalMat,
      dissolved,
      drops: [],
    };

    if (modeRef.current === "sat") {
      syncCrystals(true, 16);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.autoRotate = rotating;
    controls.autoRotateSpeed = 0.9;
    controls.minDistance = 4.5;
    controls.maxDistance = 11;
    controls.target.set(0.35, 1.15, 0);
    controlsRef.current = controls;

    const clock = new THREE.Clock();
    let frameId = 0;

    const stepParticles = (list: MovingParticle[], dt: number) => {
      for (const p of list) {
        p.mesh.position.addScaledVector(p.vel, dt);
        p.vel.x += (Math.random() - 0.5) * dt * 0.5;
        p.vel.y += (Math.random() - 0.5) * dt * 0.4;
        p.vel.z += (Math.random() - 0.5) * dt * 0.5;
        p.vel.clampLength(0, 0.55);

        const rad = Math.hypot(p.mesh.position.x, p.mesh.position.z);
        const lim = 0.84;
        if (rad > lim) {
          const nx = p.mesh.position.x / rad;
          const nz = p.mesh.position.z / rad;
          p.mesh.position.x = nx * lim;
          p.mesh.position.z = nz * lim;
          const dot = p.vel.x * nx + p.vel.z * nz;
          p.vel.x -= 2 * dot * nx;
          p.vel.z -= 2 * dot * nz;
        }
        if (p.mesh.position.y < LOW + 0.08) {
          p.mesh.position.y = LOW + 0.08;
          p.vel.y = Math.abs(p.vel.y);
        }
        if (p.mesh.position.y > LIQ_TOP - 0.08) {
          p.mesh.position.y = LIQ_TOP - 0.08;
          p.vel.y = -Math.abs(p.vel.y);
        }
      }
    };

    const animate = () => {
      if (!preview) {
        frameId = requestAnimationFrame(animate);
      }
      const dt = Math.min(clock.getDelta(), 0.04);

      stepParticles(solventParticles, dt);

      const refs = sceneRefs.current;
      if (refs) {
        stepParticles(refs.dissolved, dt);

        // Spoon & beaker shake animation
        if (animRef.current.spoonTilt > 0) {
          animRef.current.spoonTilt = Math.max(0, animRef.current.spoonTilt - dt * 1.4);
          refs.armGroup.rotation.z = Math.sin(animRef.current.spoonTilt * Math.PI) * 0.45;
        } else {
          refs.armGroup.rotation.z = 0;
        }

        if (animRef.current.shake > 0) {
          animRef.current.shake = Math.max(0, animRef.current.shake - dt);
          refs.beaker.rotation.z =
            Math.sin(clock.elapsedTime * 35) * 0.025 * animRef.current.shake;
        } else {
          refs.beaker.rotation.z = 0;
        }

        // Falling solute drops from spoon into beaker
        for (let i = refs.drops.length - 1; i >= 0; i--) {
          const d = refs.drops[i];
          d.vel.y -= 5.5 * dt;
          d.mesh.position.addScaledVector(d.vel, dt);
          if (d.mesh.position.y <= LIQ_TOP - 0.08) {
            refs.dropsGroup.remove(d.mesh);
            d.mesh.position.x = THREE.MathUtils.clamp(d.mesh.position.x, -0.7, 0.7);
            d.mesh.position.z = THREE.MathUtils.clamp(d.mesh.position.z, -0.7, 0.7);
            d.mesh.position.y = LIQ_TOP - 0.12;
            refs.soluteGroup.add(d.mesh);
            refs.dissolved.push({
              mesh: d.mesh,
              vel: new THREE.Vector3(
                (Math.random() - 0.5) * 0.65,
                -0.3 - Math.random() * 0.35,
                (Math.random() - 0.5) * 0.65
              ),
            });
            refs.drops.splice(i, 1);
          }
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
  }, [preview, syncCrystals]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = rotating;
    }
  }, [rotating]);

  const capacityPct = Math.min(
    100,
    Math.round((additions / MAX_ADDITIONS) * 100)
  );

  return (
    <SolutionsModelShell
      title="Saturated vs Unsaturated Solution"
      badge={
        mode === "sat"
          ? "SATURATED · MAX CAPACITY"
          : `UNSATURATED · ${additions}/${MAX_ADDITIONS} BATCHES`
      }
      rotating={rotating}
      onRotatingChange={setRotating}
      onZoomIn={zoomIn}
      onZoomOut={zoomOut}
      onResetView={resetView}
      mountRef={mountRef}
      minHeightClass="min-h-[620px]"
      preview={preview}
      canvasOverlay={
        warningOpen ? (
          <div
            role="alertdialog"
            aria-modal="false"
            aria-labelledby="sat-warning-title"
            className="absolute inset-x-4 top-4 z-20 mx-auto max-w-md rounded-xl border border-[#C0222E]/35 bg-white/95 p-4 shadow-lg backdrop-blur-xs"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C0222E]/10 text-[#C0222E]">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <h4
                  id="sat-warning-title"
                  className="text-sm font-bold text-neutral-900"
                >
                  Solution Already Saturated
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  No more solute can dissolve at this temperature and pressure.
                  Any extra solute settles undissolved at the bottom.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWarningOpen(false)}
                aria-label="Dismiss warning"
                className="cursor-pointer rounded-lg p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : null
      }
      toolbarLeft={
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl bg-neutral-100 p-1">
            {MODES.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => handleModeChange(m.key)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  mode === m.key
                    ? "bg-[#C0222E] text-white shadow-sm"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddSolute}
            className="cursor-pointer rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61d28]"
          >
            + Add Solute
          </button>

          <button
            type="button"
            onClick={() => handleModeChange("unsat")}
            className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:bg-neutral-50"
          >
            Reset
          </button>
        </div>
      }
      sidePanel={
        <>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C0222E]">
            6.4 – 6.5 · SATURATION
          </p>
          <h3 className="text-xl font-bold leading-tight tracking-tight text-neutral-900">
            {mode === "sat" ? "Saturated solution" : "Unsaturated solution"}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-neutral-600">
            {mode === "sat"
              ? "The solution has reached its maximum dissolving capacity at this temperature and pressure."
              : "More solute can still dissolve at this temperature and pressure."}
          </p>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="text-neutral-500">Dissolving capacity</span>
              <span className="font-semibold text-neutral-800">
                {capacityPct}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
              <div
                className="h-full rounded-full bg-[#C0222E] transition-all duration-300"
                style={{ width: `${capacityPct}%` }}
              />
            </div>
          </div>

          <ul className="mt-4 space-y-1.5">
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#62b5d6]" />
              <span>Solvent (water)</span>
            </li>
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C0222E]" />
              <span>Dissolved solute</span>
            </li>
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d7a64c]" />
              <span>Undissolved excess solid</span>
            </li>
          </ul>

          <div className="mt-auto pt-5">
            <div className="border-l-2 border-[#C0222E] bg-white/80 py-2 pl-3 text-xs leading-relaxed text-neutral-700">
              <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C0222E]">
                Lab Assistant
              </p>
              <p>{speech}</p>
            </div>
          </div>
        </>
      }
    />
  );
}
