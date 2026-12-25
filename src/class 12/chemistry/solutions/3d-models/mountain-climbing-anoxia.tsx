"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SolutionsModelShell, disposeObject } from "./model-ui";

interface StageInfo {
  alt: number;
  o2Pct: number;
  pos: [number, number, number];
  state: "normal" | "climbing" | "tired" | "weak" | "fallen";
  speech: string;
  conditionTitle: string;
  conditionText: string;
}

const STAGES: StageInfo[] = [
  {
    alt: 0,
    o2Pct: 100,
    pos: [-1.45, 0.24, 1.05],
    state: "normal",
    speech:
      "I am at the foot of the mountain. There is plenty of oxygen available in each breath here.",
    conditionTitle: "Normal (Ground Level)",
    conditionText: "Normal breathing and full oxygen saturation in blood and tissues.",
  },
  {
    alt: 1500,
    o2Pct: 83,
    pos: [-0.95, 0.72, 0.85],
    state: "climbing",
    speech:
      "I am climbing higher. Air pressure is falling, so oxygen partial pressure is also decreasing.",
    conditionTitle: "Mild Elevation",
    conditionText:
      "The climber begins to breathe faster as atmospheric O₂ partial pressure decreases.",
  },
  {
    alt: 3000,
    o2Pct: 68,
    pos: [-0.52, 1.26, 0.62],
    state: "tired",
    speech:
      "This is getting harder. Less oxygen is available in each breath, and I am becoming tired.",
    conditionTitle: "Moderate Altitude",
    conditionText:
      "Fatigue and breathlessness occur as less O₂ dissolves into the blood.",
  },
  {
    alt: 4500,
    o2Pct: 55,
    pos: [-0.18, 1.78, 0.42],
    state: "weak",
    speech:
      "I feel dizzy and weak. I cannot think clearly. I need to stop and rest!",
    conditionTitle: "High Altitude (Early Anoxia)",
    conditionText:
      "Low O₂ concentration in blood and tissues impairs coordination and clear thinking.",
  },
  {
    alt: 6000,
    o2Pct: 45,
    pos: [0.06, 2.26, 0.24],
    state: "fallen",
    speech:
      "I have become too weak to continue and slipped onto the ledge due to severe oxygen deprivation.",
    conditionTitle: "Severe Anoxia",
    conditionText:
      "Severe low blood O₂ causes confusion, loss of coordination, and collapse. Urgent descent is needed.",
  },
];

interface O2Particle {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  phase: number;
  speed: number;
}

function makeClimber(): {
  group: THREE.Group;
  bodyPivot: THREE.Group;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
} {
  const group = new THREE.Group();
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xc98b61, roughness: 0.55 });
  const helmetMat = new THREE.MeshStandardMaterial({ color: 0xf0c52f, roughness: 0.35 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0xe65b39, roughness: 0.5 });
  const packMat = new THREE.MeshStandardMaterial({ color: 0x315e7c, roughness: 0.55 });
  const pantMat = new THREE.MeshStandardMaterial({ color: 0x283f58, roughness: 0.6 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0xe9b52f, roughness: 0.5 });

  // Torso
  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.11, 0.22, 6, 12),
    jacketMat
  );
  torso.position.y = 0.34;
  bodyPivot.add(torso);

  // Backpack
  const pack = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.22, 0.14),
    packMat
  );
  pack.position.set(-0.11, 0.36, 0);
  bodyPivot.add(pack);

  // Head + Helmet
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 14), skinMat);
  head.position.y = 0.58;
  bodyPivot.add(head);

  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.106, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    helmetMat
  );
  helmet.position.y = 0.6;
  bodyPivot.add(helmet);

  // Arms
  const armGeo = new THREE.CylinderGeometry(0.032, 0.028, 0.24, 10);
  const leftArm = new THREE.Mesh(armGeo, jacketMat);
  leftArm.position.set(0.02, 0.36, -0.13);
  leftArm.rotation.z = 0.45;
  bodyPivot.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, jacketMat);
  rightArm.position.set(0.02, 0.36, 0.13);
  rightArm.rotation.z = -0.45;
  bodyPivot.add(rightArm);

  // Legs + Boots
  const legGeo = new THREE.CylinderGeometry(0.04, 0.036, 0.24, 10);
  const leftLeg = new THREE.Mesh(legGeo, pantMat);
  leftLeg.position.set(0, 0.14, -0.055);
  bodyPivot.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, pantMat);
  rightLeg.position.set(0, 0.14, 0.055);
  bodyPivot.add(rightLeg);

  const bootGeo = new THREE.BoxGeometry(0.11, 0.05, 0.065);
  const leftBoot = new THREE.Mesh(bootGeo, bootMat);
  leftBoot.position.set(0.02, 0.025, -0.055);
  bodyPivot.add(leftBoot);

  const rightBoot = new THREE.Mesh(bootGeo, bootMat);
  rightBoot.position.set(0.02, 0.025, 0.055);
  bodyPivot.add(rightBoot);

  group.scale.setScalar(0.88);
  return { group, bodyPivot, leftArm, rightArm, leftLeg, rightLeg };
}

export default function MountainClimbingAnoxiaModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [stageIndex, setStageIndex] = useState<number>(preview ? 3 : 0);
  const [running, setRunning] = useState<boolean>(false);

  const stateRef = useRef({
    stageIndex: preview ? 3 : 0,
    targetPos: new THREE.Vector3(...STAGES[preview ? 3 : 0].pos),
    running: false,
  });

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const sceneRefs = useRef<{
    climberGroup: THREE.Group;
    bodyPivot: THREE.Group;
    leftArm: THREE.Mesh;
    rightArm: THREE.Mesh;
    leftLeg: THREE.Mesh;
    rightLeg: THREE.Mesh;
    o2Particles: O2Particle[];
    mountainGroup: THREE.Group;
  } | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const goToStage = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(STAGES.length - 1, idx));
    stateRef.current.stageIndex = clamped;
    stateRef.current.targetPos.set(...STAGES[clamped].pos);
    setStageIndex(clamped);
  }, []);

  const startClimb = useCallback(() => {
    if (stateRef.current.running) return;
    clearTimers();
    stateRef.current.running = true;
    setRunning(true);
    goToStage(0);

    for (let i = 1; i < STAGES.length; i++) {
      const t = setTimeout(() => {
        goToStage(i);
        if (i === STAGES.length - 1) {
          stateRef.current.running = false;
          setRunning(false);
        }
      }, i * 2200);
      timersRef.current.push(t);
    }
  }, [clearTimers, goToStage]);

  const resetMountain = useCallback(() => {
    clearTimers();
    stateRef.current.running = false;
    setRunning(false);
    goToStage(0);
  }, [clearTimers, goToStage]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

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
    camera.position.set(0.2, 2.35, 7.1);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c6d4, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xdbeafe, 1.3);
    fillLight.position.set(-5, 3, -3);
    scene.add(fillLight);

    // Base ground disc
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.8, 64),
      new THREE.MeshStandardMaterial({ color: 0xeef3f6, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    // Mountain Group
    const mountainGroup = new THREE.Group();
    scene.add(mountainGroup);

    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x81766e,
      roughness: 0.88,
      flatShading: true,
    });
    const darkRockMat = new THREE.MeshStandardMaterial({
      color: 0x625a55,
      roughness: 0.9,
      flatShading: true,
    });
    const snowMat = new THREE.MeshStandardMaterial({
      color: 0xf4f9fc,
      roughness: 0.65,
      flatShading: true,
    });

    // Main peak
    const mainPeak = new THREE.Mesh(new THREE.ConeGeometry(2.05, 2.7, 8), rockMat);
    mainPeak.position.set(0.15, 1.35, -0.2);
    mountainGroup.add(mainPeak);

    // Snow cap on main peak
    const snowCap = new THREE.Mesh(new THREE.ConeGeometry(1.06, 1.4, 8), snowMat);
    snowCap.position.set(0.15, 2.02, -0.2);
    mountainGroup.add(snowCap);

    // Left foothill ridge
    const leftRidge = new THREE.Mesh(new THREE.ConeGeometry(1.35, 1.5, 7), darkRockMat);
    leftRidge.position.set(-1.35, 0.75, -0.45);
    mountainGroup.add(leftRidge);

    // Right shoulder ridge
    const rightRidge = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.7, 7), darkRockMat);
    rightRidge.position.set(1.45, 0.85, -0.55);
    mountainGroup.add(rightRidge);

    // Climbing trail markers along the slope
    const trailCurve = new THREE.CatmullRomCurve3(
      STAGES.map((s) => new THREE.Vector3(s.pos[0], s.pos[1] - 0.04, s.pos[2]))
    );
    const trailMesh = new THREE.Mesh(
      new THREE.TubeGeometry(trailCurve, 32, 0.045, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xe8d9c5, roughness: 0.85 })
    );
    mountainGroup.add(trailMesh);

    // 3D Climber
    const { group: climberGroup, bodyPivot, leftArm, rightArm, leftLeg, rightLeg } =
      makeClimber();
    climberGroup.position.set(...STAGES[stateRef.current.stageIndex].pos);
    climberGroup.rotation.y = 0.4;
    mountainGroup.add(climberGroup);

    // 3D Oxygen (O2) Molecules floating in air
    const o2Particles: O2Particle[] = [];
    const o2Geo = new THREE.SphereGeometry(0.055, 12, 10);
    const o2Mat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.45,
      roughness: 0.2,
    });
    for (let i = 0; i < 42; i++) {
      const mesh = new THREE.Mesh(o2Geo, o2Mat);
      const basePos = new THREE.Vector3(
        (Math.random() - 0.5) * 4.4,
        0.35 + Math.random() * 2.75,
        0.4 + (Math.random() - 0.5) * 1.8
      );
      mesh.position.copy(basePos);
      mountainGroup.add(mesh);
      o2Particles.push({
        mesh,
        basePos,
        phase: Math.random() * Math.PI * 2,
        speed: 1.0 + Math.random() * 1.4,
      });
    }

    sceneRefs.current = {
      climberGroup,
      bodyPivot,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      o2Particles,
      mountainGroup,
    };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0, 1.35, 0);
    controls.minDistance = 4.0;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.enablePan = false;
    controls.update();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const st = stateRef.current;
      const stage = STAGES[st.stageIndex];

      // Smoothly move climber to current stage waypoint
      climberGroup.position.lerp(st.targetPos, Math.min(1, dt * 3.2));

      // Climber posture & animation based on physiological state
      if (stage.state === "fallen") {
        bodyPivot.rotation.z += (-1.25 - bodyPivot.rotation.z) * Math.min(1, dt * 4);
        bodyPivot.position.y += (-0.15 - bodyPivot.position.y) * Math.min(1, dt * 4);
        leftArm.rotation.z = 1.2;
        rightArm.rotation.z = -1.1;
      } else if (stage.state === "weak") {
        bodyPivot.position.y += (0 - bodyPivot.position.y) * Math.min(1, dt * 5);
        bodyPivot.rotation.z = Math.sin(t * 4.5) * 0.16;
        leftArm.rotation.z = 0.45 + Math.sin(t * 3) * 0.15;
        rightArm.rotation.z = -0.45 - Math.sin(t * 3) * 0.15;
      } else {
        bodyPivot.position.y += (0 - bodyPivot.position.y) * Math.min(1, dt * 5);
        const speed = stage.state === "tired" ? 3.5 : 6.0;
        bodyPivot.rotation.z = Math.sin(t * speed) * 0.06;
        leftArm.rotation.z = 0.45 + Math.sin(t * speed) * 0.22;
        rightArm.rotation.z = -0.45 + Math.sin(t * speed) * 0.22;
        leftLeg.rotation.z = Math.sin(t * speed) * 0.18;
        rightLeg.rotation.z = -Math.sin(t * speed) * 0.18;
      }

      // Update visible O2 particles based on relative O2 availability
      const visibleCount = Math.round((o2Particles.length * stage.o2Pct) / 100);
      o2Particles.forEach((p, idx) => {
        p.mesh.visible = idx < visibleCount;
        if (p.mesh.visible) {
          p.mesh.position.y = p.basePos.y + Math.sin(t * p.speed + p.phase) * 0.08;
          p.mesh.position.x = p.basePos.x + Math.cos(t * 0.8 + p.phase) * 0.05;
        }
      });

      if (preview) {
        mountainGroup.rotation.y = Math.sin(t * 0.35) * 0.18;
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

  const currentStage = STAGES[stageIndex];

  const toolbarLeft = (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={startClimb}
        disabled={running}
        className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
          running
            ? "bg-neutral-100 text-neutral-400 cursor-not-allowed"
            : "bg-[#C0222E] text-white hover:bg-[#a61c27] shadow-xs"
        }`}
      >
        {running
          ? "Climbing..."
          : stageIndex === STAGES.length - 1
          ? "Replay Climb"
          : "Start Climbing"}
      </button>

      <button
        type="button"
        onClick={resetMountain}
        className="cursor-pointer rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E]"
      >
        Reset Mountain
      </button>

      <div className="inline-flex flex-wrap gap-1 rounded-xl bg-neutral-100 p-1">
        {STAGES.map((s, idx) => (
          <button
            key={s.alt}
            type="button"
            onClick={() => {
              clearTimers();
              stateRef.current.running = false;
              setRunning(false);
              goToStage(idx);
            }}
            className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
              stageIndex === idx
                ? "bg-white text-[#C0222E] shadow-xs"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            {s.alt.toLocaleString()} m
          </button>
        ))}
      </div>
    </div>
  );

  const canvasOverlay = (
    <>
      <div className="pointer-events-none absolute right-3 top-3 z-10 rounded-xl bg-sky-900/85 px-3 py-1.5 text-xs font-bold text-white shadow-xs backdrop-blur-xs">
        Altitude: {currentStage.alt.toLocaleString()} m
      </div>
      <div className="pointer-events-none absolute bottom-11 left-3 z-10 max-w-[78%] rounded-xl border border-neutral-200 bg-white/95 px-3.5 py-2 text-xs leading-relaxed text-neutral-800 shadow-sm backdrop-blur-xs">
        {currentStage.speech}
      </div>
    </>
  );

  const sidePanel = (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Altitude
          </span>
          <div className="mt-1 text-lg font-bold tabular-nums text-neutral-900">
            {currentStage.alt.toLocaleString()} m
          </div>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Relative O₂
          </span>
          <div className="mt-1 text-lg font-bold tabular-nums text-sky-600">
            {currentStage.o2Pct}%
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-3.5">
        <div className="flex justify-between text-xs font-semibold text-neutral-700">
          <span>Oxygen Availability (p_O₂)</span>
          <span className="tabular-nums text-sky-600">{currentStage.o2Pct}%</span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-neutral-100">
          <div
            className="h-full rounded-full bg-sky-500 transition-all duration-700"
            style={{ width: `${currentStage.o2Pct}%` }}
          />
        </div>
        <p className="mt-2 text-[11px] leading-4 text-neutral-500">
          Blue spheres represent O₂ partial pressure in the same volume of air (atmospheric O₂
          remains ~21%, but total air pressure drops with altitude).
        </p>
      </div>

      <div
        className={`rounded-xl border p-3.5 ${
          stageIndex >= 3
            ? "border-red-200 bg-red-50/80"
            : stageIndex === 2
            ? "border-amber-200 bg-amber-50/70"
            : "border-emerald-200 bg-emerald-50/70"
        }`}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
          Climber&apos;s Condition
        </div>
        <div className="mt-1 text-sm font-bold text-neutral-900">
          {currentStage.conditionTitle}
        </div>
        <p className="mt-1.5 text-xs leading-5 text-neutral-700">
          {currentStage.conditionText}
        </p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-5 text-neutral-700">
        <div className="font-bold text-neutral-900">Henry&apos;s Law &amp; Anoxia</div>
        <p className="mt-1 font-mono text-[11px] font-semibold text-[#C0222E]">
          p_O₂ ↓ ⇒ x_O₂ (blood) ↓
        </p>
        <p className="mt-1">
          At high altitude, lower partial pressure of O₂ leads to low O₂ concentration in blood and
          tissues, causing <span className="font-semibold">anoxia</span> (weakness and impaired
          thinking).
        </p>
      </div>
    </div>
  );

  return (
    <SolutionsModelShell
      title="Mountain Climbing — Anoxia (Henry's Law)"
      badge="APPLICATION 3 • HENRY'S LAW"
      toolbarLeft={toolbarLeft}
      mountRef={mountRef}
      canvasOverlay={canvasOverlay}
      sidePanel={sidePanel}
      preview={preview}
    />
  );
}
