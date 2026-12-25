"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  SolutionsModelShell,
  disposeObject,
} from "./model-ui";

type CrystalMethod = "cool" | "evap";

const METHODS: { key: CrystalMethod; label: string }[] = [
  { key: "cool", label: "Cooling" },
  { key: "evap", label: "Evaporation" },
];

const R = 1.08;
const LOW = 0.14;
const BASE_TOP = 1.85;

interface SoluteDot {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
}

interface VapourBubble {
  mesh: THREE.Mesh;
  speed: number;
  phase: number;
}

function makeLabStudent(): THREE.Group {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xe8b48d, roughness: 0.55 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0x293c55, roughness: 0.5 });
  const hair = new THREE.MeshStandardMaterial({ color: 0x38271e, roughness: 0.65 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

  for (const dx of [-0.11, 0.11]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.065, 0.52, 12),
      pants
    );
    leg.position.set(dx, 0.26, 0);
    g.add(leg);
  }

  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.2, 0.48, 6, 12),
    shirt
  );
  torso.position.y = 0.88;
  g.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), skin);
  head.position.y = 1.38;
  g.add(head);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.206, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hair
  );
  hairCap.position.set(0, 1.43, 0.015);
  g.add(hairCap);

  const arm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.052, 0.48, 12),
    skin
  );
  arm.position.set(-0.28, 0.96, 0.04);
  arm.rotation.z = 0.85;
  g.add(arm);

  g.position.set(1.95, 0, 0);
  g.rotation.y = -0.25;
  return g;
}

export default function CrystallizationModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [method, setMethod] = useState<CrystalMethod>("cool");
  const [progress, setProgress] = useState(preview ? 75 : 0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  const stateRef = useRef({
    method: "cool" as CrystalMethod,
    progress: preview ? 75 : 0,
    running: false,
    finished: false,
    lastCrystalStep: 0,
  });

  const sceneRefs = useRef<{
    liquid: THREE.Mesh;
    surface: THREE.Mesh;
    soluteGroup: THREE.Group;
    crystalGroup: THREE.Group;
    vapourGroup: THREE.Group;
    crystalGeo: THREE.OctahedronGeometry;
    crystalMat: THREE.MeshPhysicalMaterial;
    vapourGeo: THREE.SphereGeometry;
    vapourMat: THREE.MeshBasicMaterial;
    soluteGeo: THREE.SphereGeometry;
    soluteMat: THREE.MeshStandardMaterial;
    dots: SoluteDot[];
    bubbles: VapourBubble[];
  } | null>(null);

  const addCrystalMesh = useCallback((scaleFactor = 1) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const m = new THREE.Mesh(refs.crystalGeo, refs.crystalMat);
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 0.68;
    const s = (0.7 + Math.random() * 0.7) * scaleFactor;
    m.scale.set(s, s * 1.35, s);
    m.position.set(
      Math.cos(a) * r,
      LOW + 0.06 + Math.random() * 0.14,
      Math.sin(a) * r
    );
    m.rotation.set(Math.random(), Math.random(), Math.random());
    refs.crystalGroup.add(m);
  }, []);

  const populateSolutes = useCallback((count: number) => {
    const refs = sceneRefs.current;
    if (!refs) return;
    while (refs.soluteGroup.children.length) {
      refs.soluteGroup.remove(refs.soluteGroup.children[0]);
    }
    refs.dots = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(refs.soluteGeo, refs.soluteMat);
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 0.82;
      m.position.set(
        Math.cos(a) * r,
        LOW + 0.1 + Math.random() * (BASE_TOP - LOW - 0.2),
        Math.sin(a) * r
      );
      refs.soluteGroup.add(m);
      refs.dots.push({
        mesh: m,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.5
        ),
      });
    }
  }, []);

  const resetExperiment = useCallback(
    (nextMethod?: CrystalMethod) => {
      const m = nextMethod ?? stateRef.current.method;
      stateRef.current = {
        method: m,
        progress: 0,
        running: false,
        finished: false,
        lastCrystalStep: 0,
      };
      setProgress(0);
      setRunning(false);
      setFinished(false);

      const refs = sceneRefs.current;
      if (refs) {
        while (refs.crystalGroup.children.length) {
          refs.crystalGroup.remove(refs.crystalGroup.children[0]);
        }
        while (refs.vapourGroup.children.length) {
          refs.vapourGroup.remove(refs.vapourGroup.children[0]);
        }
        refs.bubbles = [];
        refs.liquid.scale.y = 1;
        refs.liquid.position.y = (BASE_TOP + LOW) / 2;
        refs.surface.position.y = BASE_TOP;
        populateSolutes(90);
      }
    },
    [populateSolutes]
  );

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
      new THREE.CylinderGeometry(R, R, 2.5, 72, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xdcebf1,
        transparent: true,
        opacity: 0.22,
        roughness: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    wall.position.y = 1.26;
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
    rim.position.y = 2.51;
    beaker.add(rim);

    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(R * 0.95, R * 0.95, BASE_TOP - LOW, 64, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0x7ac3e0,
        transparent: true,
        opacity: 0.38,
        roughness: 0.16,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    liquid.position.y = (BASE_TOP + LOW) / 2;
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
    surface.position.y = BASE_TOP;
    beaker.add(surface);

    const soluteGroup = new THREE.Group();
    const crystalGroup = new THREE.Group();
    const vapourGroup = new THREE.Group();
    beaker.add(soluteGroup);
    beaker.add(crystalGroup);
    beaker.add(vapourGroup);

    scene.add(makeLabStudent());

    const soluteGeo = new THREE.SphereGeometry(0.045, 14, 12);
    const soluteMat = new THREE.MeshStandardMaterial({
      color: 0xd8873c,
      roughness: 0.3,
    });
    const crystalGeo = new THREE.OctahedronGeometry(0.095, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      emissive: 0x0284c7,
      emissiveIntensity: 0.15,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 0.92,
    });
    const vapourGeo = new THREE.SphereGeometry(0.032, 10, 8);
    const vapourMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.45,
    });

    sceneRefs.current = {
      liquid,
      surface,
      soluteGroup,
      crystalGroup,
      vapourGroup,
      crystalGeo,
      crystalMat,
      vapourGeo,
      vapourMat,
      soluteGeo,
      soluteMat,
      dots: [],
      bubbles: [],
    };

    populateSolutes(90);
    if (preview) {
      for (let i = 0; i < 22; i++) addCrystalMesh(1);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 4.5;
    controls.maxDistance = 11;
    controls.target.set(0.35, 1.15, 0);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      if (!preview) {
        frameId = requestAnimationFrame(animate);
      }
      const dt = Math.min(clock.getDelta(), 0.04);
      const st = stateRef.current;
      const refs = sceneRefs.current;

      if (refs) {
        if (st.running && !st.finished) {
          st.progress = Math.min(100, st.progress + dt * 11);
          setProgress(Math.round(st.progress));

          if (
            st.progress > 12 &&
            st.progress - st.lastCrystalStep >= 3.2 &&
            refs.crystalGroup.children.length < 32
          ) {
            st.lastCrystalStep = st.progress;
            addCrystalMesh();
          }

          if (st.method === "evap") {
            const frac = 1 - (st.progress / 100) * 0.42;
            const newTop = LOW + (BASE_TOP - LOW) * frac;
            refs.liquid.scale.y = frac;
            refs.liquid.position.y = (newTop + LOW) / 2;
            refs.surface.position.y = newTop;

            if (Math.random() < 0.3 && refs.bubbles.length < 22) {
              const b = new THREE.Mesh(refs.vapourGeo, refs.vapourMat);
              b.position.set(
                (Math.random() - 0.5) * 1.2,
                newTop + 0.05,
                (Math.random() - 0.5) * 1.2
              );
              refs.vapourGroup.add(b);
              refs.bubbles.push({
                mesh: b,
                speed: 0.45 + Math.random() * 0.4,
                phase: Math.random() * 6.28,
              });
            }
          }

          if (st.progress >= 100) {
            st.running = false;
            st.finished = true;
            setRunning(false);
            setFinished(true);
          }
        }

        const currentTop = refs.surface.position.y;

        // Animate dissolved solute particles inside current liquid bounds
        for (const p of refs.dots) {
          p.mesh.position.addScaledVector(p.vel, dt);
          const rad = Math.hypot(p.mesh.position.x, p.mesh.position.z);
          if (rad > 0.84) {
            const nx = p.mesh.position.x / rad;
            const nz = p.mesh.position.z / rad;
            p.mesh.position.x = nx * 0.84;
            p.mesh.position.z = nz * 0.84;
            const dot = p.vel.x * nx + p.vel.z * nz;
            p.vel.x -= 2 * dot * nx;
            p.vel.z -= 2 * dot * nz;
          }
          if (p.mesh.position.y < LOW + 0.08) {
            p.mesh.position.y = LOW + 0.08;
            p.vel.y = Math.abs(p.vel.y);
          }
          if (p.mesh.position.y > currentTop - 0.08) {
            p.mesh.position.y = currentTop - 0.08;
            p.vel.y = -Math.abs(p.vel.y);
          }
        }

        // Animate rising vapour bubbles
        for (let i = refs.bubbles.length - 1; i >= 0; i--) {
          const b = refs.bubbles[i];
          b.mesh.position.y += b.speed * dt;
          b.mesh.position.x += Math.sin(clock.elapsedTime * 3 + b.phase) * 0.004;
          if (b.mesh.position.y > 2.85) {
            refs.vapourGroup.remove(b.mesh);
            refs.bubbles.splice(i, 1);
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
      crystalGeo.dispose();
      crystalMat.dispose();
      vapourGeo.dispose();
      vapourMat.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
      sceneRefs.current = null;
    };
  }, [addCrystalMesh, populateSolutes, preview]);

  const handleMethodChange = (m: CrystalMethod) => {
    setMethod(m);
    resetExperiment(m);
  };

  const handleStartPause = () => {
    if (finished) {
      resetExperiment(method);
      stateRef.current.running = true;
      setRunning(true);
      return;
    }
    const next = !running;
    stateRef.current.running = next;
    setRunning(next);
  };

  const stageTitle = finished
    ? "Crystals formed"
    : progress === 0
      ? "Before crystallization"
      : progress < 35
        ? "Process beginning"
        : progress < 70
          ? "Crystal nuclei forming"
          : "Crystals growing";

  const explanation = finished
    ? method === "cool"
      ? "As the hot saturated solution cools, solubility decreases. Excess dissolved solute comes out as pure solid crystals."
      : "As solvent evaporates, the solution becomes concentrated. Solute separates out and forms pure solid crystals."
    : progress === 0
      ? "The solution contains dissolved solute particles mixed uniformly with the solvent. Start the experiment to observe crystal formation."
      : method === "cool"
        ? "Cooling lowers solubility, causing dissolved solute particles to nucleate and grow into solid crystals."
        : "Evaporation lowers the solvent level, concentrating the solution so dissolved solute separates into solid crystals.";

  return (
    <SolutionsModelShell
      title="Crystallization Laboratory"
      badge={`6.3 · ${method === "cool" ? "COOLING" : "EVAPORATION"}`}
      mountRef={mountRef}
      minHeightClass="min-h-[620px]"
      preview={preview}
      canvasOverlay={
        <div className="pointer-events-none absolute left-4 top-3 z-10 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-neutral-700 shadow-2xs">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                finished
                  ? "bg-emerald-500"
                  : running
                    ? "bg-amber-500"
                    : "bg-neutral-300"
              }`}
            />
            {finished ? "CRYSTALS FORMED" : running ? "IN PROGRESS" : "READY"}
          </span>
        </div>
      }
      toolbarLeft={
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl bg-neutral-100 p-1">
            {METHODS.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => handleMethodChange(m.key)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  method === m.key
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
            onClick={handleStartPause}
            className="cursor-pointer rounded-lg bg-[#C0222E] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61d28]"
          >
            {finished
              ? "Run Again"
              : running
                ? "Pause Experiment"
                : progress > 0
                  ? "Resume"
                  : "Start Experiment"}
          </button>

          <button
            type="button"
            onClick={() => resetExperiment(method)}
            className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:bg-neutral-50"
          >
            Reset
          </button>
        </div>
      }
      sidePanel={
        <>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C0222E]">
            6.3 · CRYSTALLIZATION
          </p>
          <h3 className="text-xl font-bold leading-tight tracking-tight text-neutral-900">
            {stageTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-neutral-600">
            {explanation}
          </p>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="text-neutral-500">Crystallization progress</span>
              <span className="font-semibold text-neutral-800">{progress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
              <div
                className="h-full rounded-full bg-[#C0222E] transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="mt-4 space-y-1.5">
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7ac3e0]" />
              <span>Liquid solvent</span>
            </li>
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d8873c]" />
              <span>Dissolved solute</span>
            </li>
            <li className="flex items-center gap-2 text-xs text-neutral-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7dd3fc] ring-1 ring-[#0284c7]/40" />
              <span>Pure solid crystals</span>
            </li>
          </ul>

          <div className="mt-auto pt-5">
            <div className="border-l-2 border-[#C0222E] bg-white/80 py-2 pl-3 text-xs leading-relaxed text-neutral-700">
              <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C0222E]">
                Lab Assistant
              </p>
              <p>
                {finished
                  ? "Pure solid crystals have separated from the solution!"
                  : running
                    ? method === "cool"
                      ? "Cooling has started—watch tiny crystal nuclei appear and grow."
                      : "Evaporation is lowering the solvent level as crystals form."
                    : "Choose Cooling or Evaporation and click Start Experiment."}
              </p>
            </div>
          </div>
        </>
      }
    />
  );
}
