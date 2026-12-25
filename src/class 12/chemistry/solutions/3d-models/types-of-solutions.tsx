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

type PhysicalState = "Gas" | "Liquid" | "Solid";

const STATES: PhysicalState[] = ["Gas", "Liquid", "Solid"];

interface SolutionInfo {
  type: string;
  example: string;
  desc: string;
  visual: string;
}

const SOLUTION_DATA: Record<`${PhysicalState}|${PhysicalState}`, SolutionInfo> = {
  "Gas|Gas": {
    type: "Gaseous solution",
    example: "Mixture of oxygen and nitrogen gases.",
    desc: "A gas dissolved in another gas.",
    visual: "Both gases spread uniformly and fill the entire container.",
  },
  "Liquid|Gas": {
    type: "Gaseous solution",
    example: "Chloroform mixed with nitrogen gas.",
    desc: "A liquid solute mixed into a gaseous solvent.",
    visual: "Liquid droplets evaporate and disperse through the gas.",
  },
  "Solid|Gas": {
    type: "Gaseous solution",
    example: "Camphor in nitrogen gas.",
    desc: "A solid solute dispersed in a gaseous solvent.",
    visual: "Camphor particles vaporise and spread through the gas.",
  },
  "Gas|Liquid": {
    type: "Liquid solution",
    example: "Oxygen dissolved in water.",
    desc: "A gas solute dissolved in a liquid solvent.",
    visual: "Gas particles enter the water and distribute throughout the liquid.",
  },
  "Liquid|Liquid": {
    type: "Liquid solution",
    example: "Ethanol dissolved in water.",
    desc: "Two liquids combine to form a uniform liquid solution.",
    visual: "The two liquids blend, with particles distributed throughout.",
  },
  "Solid|Liquid": {
    type: "Liquid solution",
    example: "Glucose dissolved in water.",
    desc: "A solid solute dissolves in a liquid solvent.",
    visual: "Solid particles dissolve and spread uniformly through the water.",
  },
  "Gas|Solid": {
    type: "Solid solution",
    example: "Solution of hydrogen in palladium.",
    desc: "A gas solute is absorbed by a solid solvent.",
    visual:
      "Hydrogen particles move into spaces within the solid palladium structure.",
  },
  "Liquid|Solid": {
    type: "Solid solution",
    example: "Amalgam of mercury with sodium.",
    desc: "A liquid solute combines with a solid solvent.",
    visual: "Liquid mercury disperses into the solid metal structure.",
  },
  "Solid|Solid": {
    type: "Solid solution",
    example: "Copper dissolved in gold.",
    desc: "A solid solute is distributed through a solid solvent.",
    visual: "Copper atoms occupy positions within the gold metal structure.",
  },
};

function clearGroup(group: THREE.Group) {
  disposeObject(group);
  while (group.children.length) group.remove(group.children[0]);
}

function makeStudent(x: number, shirt: number, hair: number): THREE.Group {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xdca77e });
  const clothes = new THREE.MeshStandardMaterial({ color: shirt });
  const hairMat = new THREE.MeshStandardMaterial({ color: hair });
  const dark = new THREE.MeshStandardMaterial({ color: 0x30343a });

  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.16, 0.42, 4, 8),
    clothes
  );
  torso.position.y = 0.85;
  g.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), skin);
  head.position.y = 1.25;
  g.add(head);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.165, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hairMat
  );
  hairCap.position.set(0, 1.31, -0.015);
  g.add(hairCap);

  const legs: THREE.Mesh[] = [];
  for (const dx of [-0.09, 0.09]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.055, 0.42, 10),
      dark
    );
    leg.position.set(dx, 0.28, 0);
    g.add(leg);
    legs.push(leg);
  }

  const arms: THREE.Mesh[] = [];
  for (const dx of [-0.22, 0.22]) {
    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.045, 0.42, 10),
      skin
    );
    arm.position.set(dx, 0.88, 0.02);
    arm.rotation.z = dx < 0 ? -0.5 : 0.5;
    g.add(arm);
    arms.push(arm);
  }

  const cup = new THREE.Group();
  cup.add(
    new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.075, 0.22, 20, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xb8dce8,
        transparent: true,
        opacity: 0.82,
        roughness: 0.1,
        side: THREE.DoubleSide,
      })
    )
  );
  const jarTop = new THREE.Mesh(
    new THREE.CircleGeometry(0.082, 20),
    new THREE.MeshStandardMaterial({ color: 0xc0222e, roughness: 0.3 })
  );
  jarTop.rotation.x = -Math.PI / 2;
  jarTop.position.y = 0.11;
  cup.add(jarTop);

  cup.position.set(0.28, 0.99, 0.16);
  g.add(cup);

  g.position.set(x, 0, 0);
  g.scale.setScalar(0.85);
  g.userData = { legs, arms, cup };
  return g;
}

export default function TypesOfSolutionsModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [solute, setSolute] = useState<PhysicalState>("Gas");
  const [solvent, setSolvent] = useState<PhysicalState>("Gas");
  const [rotating, setRotating] = useState(false);
  const [mixPhase, setMixPhase] = useState<
    "ready" | "adding" | "pouring" | "stirring" | "done"
  >("ready");

  const solventRef = useRef<PhysicalState>(solvent);
  solventRef.current = solvent;

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animStateRef = useRef({ running: false, hasMixed: false, animStart: 0 });

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    liquid: THREE.Mesh;
    liquidSurface: THREE.Mesh;
    lattice: THREE.Group;
    particles: THREE.Group;
    studentGroup: THREE.Group;
    boy: THREE.Group;
    girl: THREE.Group;
    actionGroup: THREE.Group;
    payloads: THREE.Mesh[];
    stirRod: THREE.Group | null;
  } | null>(null);

  const { zoomIn, zoomOut, resetView } = useCameraControls(
    cameraRef,
    controlsRef,
    [5.8, 4.2, 7.5],
    [0, 1.4, 0]
  );

  const populateParticles = useCallback(
    (curSolvent: PhysicalState, mixed: boolean) => {
      const refs = sceneRefs.current;
      if (!refs) return;
      clearGroup(refs.particles);
      clearGroup(refs.lattice);

      const solMat = new THREE.MeshStandardMaterial({
        color: 0xc0222e,
        roughness: 0.32,
        metalness: 0.04,
      });
      const solvMat = new THREE.MeshStandardMaterial({
        color: 0x62b5d6,
        roughness: 0.3,
        metalness: 0.02,
      });
      const atomGeo = new THREE.SphereGeometry(0.065, 16, 14);

      const liquidSolvent = curSolvent === "Liquid";
      refs.liquid.visible = liquidSolvent;
      refs.liquidSurface.visible = liquidSolvent;

      if (curSolvent === "Solid") {
        const cubeGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
        for (let x = -0.72; x <= 0.72; x += 0.24) {
          for (let y = 0.28; y <= 2.15; y += 0.24) {
            for (let z = -0.72; z <= 0.72; z += 0.24) {
              if (x * x + z * z < 0.78) {
                const m = new THREE.Mesh(cubeGeo, solvMat);
                m.position.set(x, y, z);
                refs.lattice.add(m);
              }
            }
          }
        }
      }

      for (let i = 0; i < 105; i++) {
        const isSolute = i % 5 === 0;
        const mesh = new THREE.Mesh(atomGeo, isSolute ? solMat : solvMat);
        let x = (Math.random() - 0.5) * 1.55;
        let z = (Math.random() - 0.5) * 1.55;
        let y = 0.2 + Math.random() * 2.05;

        if (curSolvent === "Liquid") y = 0.15 + Math.random() * 1.35;
        if (curSolvent === "Solid") {
          x = (Math.random() - 0.5) * 1.4;
          z = (Math.random() - 0.5) * 1.4;
          y = 0.3 + Math.random() * 1.8;
        }
        if (!mixed && isSolute) {
          y = 2.9 + Math.random() * 0.6;
          x = (Math.random() - 0.5) * 1.8;
          z = (Math.random() - 0.5) * 1.8;
        }

        mesh.position.set(x, y, z);
        mesh.userData = {
          base: new THREE.Vector3(x, y, z),
          phase: Math.random() * 6.28,
          speed: 0.35 + Math.random() * 0.5,
        };
        refs.particles.add(mesh);
      }
    },
    []
  );

  const resetActionProps = useCallback(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    clearGroup(refs.actionGroup);
    refs.payloads = [];
    if (refs.stirRod) {
      refs.scene.remove(refs.stirRod);
      disposeObject(refs.stirRod);
      refs.stirRod = null;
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
    renderer.toneMappingExposure = 1.12;
    renderer.setSize(w, h);
    renderer.setClearColor(0xffffff, 1);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(5.8, 4.2, 7.5);
    cameraRef.current = camera;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xaab5c0, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 3.0);
    key.position.set(4, 7, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe8f1ff, 1.5);
    fill.position.set(-5, 3, -4);
    scene.add(fill);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(4, 64),
      new THREE.MeshStandardMaterial({ color: 0xf7f8f8, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.03;
    scene.add(floor);

    const beaker = new THREE.Group();
    scene.add(beaker);

    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.05, 2.5, 64, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xdcebf1,
        transparent: true,
        opacity: 0.22,
        roughness: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    body.position.y = 1.25;
    beaker.add(body);

    const base = new THREE.Mesh(
      new THREE.CircleGeometry(1.05, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0xeaf3f7,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      })
    );
    base.rotation.x = -Math.PI / 2;
    base.position.y = 0.03;
    beaker.add(base);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.035, 12, 64),
      new THREE.MeshStandardMaterial({
        color: 0xb7cbd4,
        metalness: 0.2,
        roughness: 0.2,
      })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 2.5;
    beaker.add(rim);

    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.99, 0.99, 1.55, 64, 1, false),
      new THREE.MeshPhysicalMaterial({
        color: 0x8dc9df,
        transparent: true,
        opacity: 0.55,
        roughness: 0.18,
      })
    );
    liquid.position.y = 0.8;
    liquid.visible = false;
    beaker.add(liquid);

    const liquidSurface = new THREE.Mesh(
      new THREE.CircleGeometry(0.99, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0xb3e1ed,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
      })
    );
    liquidSurface.rotation.x = -Math.PI / 2;
    liquidSurface.position.y = 1.58;
    liquidSurface.visible = false;
    beaker.add(liquidSurface);

    const lattice = new THREE.Group();
    const particles = new THREE.Group();
    beaker.add(lattice);
    beaker.add(particles);

    const studentGroup = new THREE.Group();
    const boy = makeStudent(-2.55, 0x477da8, 0x49352b);
    const girl = makeStudent(2.55, 0xc0222e, 0x382a25);
    studentGroup.add(boy);
    studentGroup.add(girl);
    studentGroup.visible = false;
    scene.add(studentGroup);

    const actionGroup = new THREE.Group();
    scene.add(actionGroup);

    sceneRefs.current = {
      scene,
      liquid,
      liquidSurface,
      lattice,
      particles,
      studentGroup,
      boy,
      girl,
      actionGroup,
      payloads: [],
      stirRod: null,
    };

    populateParticles(solventRef.current, preview);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.autoRotate = preview || rotating;
    controls.autoRotateSpeed = 1.0;
    controls.minDistance = 5.5;
    controls.maxDistance = 12;
    controls.target.set(0, 1.4, 0);
    controlsRef.current = controls;

    let frameId = 0;
    const animate = (now: number) => {
      if (!preview) {
        frameId = requestAnimationFrame(animate);
      }
      const t = now * 0.001;
      const st = animStateRef.current;
      const refs = sceneRefs.current;

      if (refs && st.running) {
        const elapsed = now - st.animStart;
        const walk = Math.min(elapsed / 900, 1);
        const pour = Math.max(0, Math.min((elapsed - 900) / 850, 1));
        const stir = Math.max(0, Math.min((elapsed - 1750) / 1550, 1));

        refs.boy.position.x = -2.55 + 1.15 * walk;
        refs.girl.position.x = 2.55 - 1.15 * walk;

        [refs.boy, refs.girl].forEach((s, i) => {
          const ud = s.userData as {
            legs: THREE.Mesh[];
            arms: THREE.Mesh[];
          };
          ud.legs.forEach((leg, j) => {
            leg.rotation.x =
              Math.sin(t * 9 + j * Math.PI) * 0.48 * (walk < 1 ? 1 : 0);
          });
          ud.arms.forEach((arm, j) => {
            arm.rotation.z =
              (j === 0 ? -0.5 : 0.5) + Math.sin(t * 5 + i) * 0.1;
          });
        });

        if (elapsed > 900) {
          setMixPhase(elapsed < 1750 ? "pouring" : "stirring");
          (refs.boy.userData as { cup: THREE.Group }).cup.rotation.z =
            -0.9 * pour;
          (refs.girl.userData as { cup: THREE.Group }).cup.rotation.z =
            0.9 * pour;

          refs.payloads.forEach((orb, i) => {
            const sx = i === 0 ? -1.4 : 1.4;
            const ex = i === 0 ? -0.22 : 0.22;
            orb.visible = pour < 1;
            orb.position.set(
              THREE.MathUtils.lerp(sx, ex, pour),
              THREE.MathUtils.lerp(1.12, 1.75, pour) +
                Math.sin(pour * Math.PI) * 0.32,
              THREE.MathUtils.lerp(0.3, 0.1, pour)
            );
            orb.scale.setScalar(1 - 0.35 * pour);
          });
        }

        if (elapsed > 1750) {
          if (refs.stirRod) {
            refs.stirRod.visible = true;
            refs.stirRod.position.set(0, 2.55, 0.28);
            refs.stirRod.rotation.z = 0.22 + Math.sin(t * 5) * 0.18;
            refs.stirRod.rotation.y = Math.sin(t * 4) * 0.22;
          }
          refs.particles.children.forEach((m, i) => {
            const d = m.userData as { base: THREE.Vector3; phase: number };
            const angle = t * 3.1 + d.phase;
            const radius = 0.18 + (i % 9) * 0.075;
            const curSolvent = solventRef.current;
            const targetY =
              curSolvent === "Gas"
                ? 1.2 + Math.sin(angle) * 0.7
                : curSolvent === "Liquid"
                  ? 0.22 + (i % 13) * 0.095
                  : 0.3 + (i % 8) * 0.22;
            m.position.x = radius * Math.cos(angle);
            m.position.z = radius * Math.sin(angle);
            m.position.y = THREE.MathUtils.lerp(d.base.y, targetY, stir);
          });
        }

        if (elapsed >= 3300) {
          st.running = false;
          st.hasMixed = true;
          refs.studentGroup.visible = false;
          if (refs.stirRod) refs.stirRod.visible = false;
          refs.payloads.forEach((o) => {
            o.visible = false;
          });
          setMixPhase("done");
        }
      }

      if (refs) {
        const curSolvent = solventRef.current;
        refs.particles.children.forEach((m) => {
          const d = m.userData as {
            base: THREE.Vector3;
            phase: number;
            speed: number;
          };
          if (st.hasMixed || preview) {
            const angle = t * 2.2 + d.phase;
            if (curSolvent === "Gas") {
              m.position.y = 1.25 + Math.sin(angle) * 0.72;
              m.position.x = d.base.x + Math.sin(t * 0.6 + d.phase) * 0.2;
              m.position.z = d.base.z + Math.cos(t * 0.5 + d.phase) * 0.2;
            } else if (curSolvent === "Liquid") {
              m.position.y =
                0.18 +
                Math.abs((d.base.y + Math.sin(t * d.speed + d.phase) * 0.45) % 1.3);
              m.position.x = d.base.x + Math.sin(t * 0.5 + d.phase) * 0.12;
              m.position.z = d.base.z + Math.cos(t * 0.5 + d.phase) * 0.12;
            } else {
              m.position.x = d.base.x + Math.sin(t * 0.45 + d.phase) * 0.018;
              m.position.y = d.base.y + Math.cos(t * 0.45 + d.phase) * 0.018;
              m.position.z = d.base.z + Math.sin(t * 0.4 + d.phase) * 0.018;
            }
          } else if (!st.running) {
            m.position.y = d.base.y + Math.sin(t * 0.7 + d.phase) * 0.018;
          }
        });
      }

      controls.update();
      renderer.render(scene, camera);
    };
    frameId = requestAnimationFrame(animate);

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
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
      cameraRef.current = null;
      controlsRef.current = null;
      sceneRefs.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [populateParticles, preview]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = preview || rotating;
    }
  }, [rotating, preview]);

  const handleStateChange = (kind: "solute" | "solvent", val: PhysicalState) => {
    const nextSolvent = kind === "solvent" ? val : solvent;
    if (kind === "solute") setSolute(val);
    else setSolvent(val);

    animStateRef.current.running = false;
    animStateRef.current.hasMixed = false;
    setMixPhase("ready");
    if (sceneRefs.current) sceneRefs.current.studentGroup.visible = false;
    resetActionProps();
    populateParticles(nextSolvent, false);
  };

  const startMix = () => {
    const refs = sceneRefs.current;
    if (!refs || animStateRef.current.running) return;

    animStateRef.current.running = true;
    animStateRef.current.hasMixed = false;
    animStateRef.current.animStart = performance.now();

    refs.studentGroup.visible = true;
    refs.boy.position.x = -2.55;
    refs.girl.position.x = 2.55;
    (refs.boy.userData as { cup: THREE.Group }).cup.rotation.set(0, 0, 0);
    (refs.girl.userData as { cup: THREE.Group }).cup.rotation.set(0, 0, 0);

    resetActionProps();
    for (let i = 0; i < 2; i++) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.105, 18, 14),
        new THREE.MeshStandardMaterial({
          color: i === 0 ? 0xc0222e : 0x62b5d6,
          roughness: 0.3,
        })
      );
      orb.position.set(i === 0 ? -1.95 : 1.95, 1.0, 0.25);
      refs.actionGroup.add(orb);
      refs.payloads.push(orb);
    }

    const rodMat = new THREE.MeshStandardMaterial({
      color: 0x9ca7ae,
      metalness: 0.65,
      roughness: 0.25,
    });
    const rod = new THREE.Group();
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.55, 12),
      rodMat
    );
    shaft.position.y = 0.78;
    rod.add(shaft);
    const end = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 14, 12),
      new THREE.MeshStandardMaterial({ color: 0xc0222e })
    );
    end.position.y = 0.08;
    rod.add(end);
    rod.position.set(0, 2.95, 0.35);
    rod.rotation.z = 0.28;
    refs.scene.add(rod);
    refs.stirRod = rod;

    populateParticles(solvent, false);
    setMixPhase("adding");
  };

  const info = SOLUTION_DATA[`${solute}|${solvent}`];
  const isMixing =
    mixPhase === "adding" || mixPhase === "pouring" || mixPhase === "stirring";

  const stageLabel =
    mixPhase === "ready"
      ? "READY TO MIX"
      : mixPhase === "adding"
        ? "ADDING INGREDIENTS"
        : mixPhase === "pouring"
          ? "POURING INGREDIENTS"
          : mixPhase === "stirring"
            ? "STIRRING"
            : "SOLUTION FORMED";

  const stageHint =
    mixPhase === "ready"
      ? "SELECT SOLUTE + SOLVENT, THEN START MIXING"
      : mixPhase === "adding"
        ? "BOTH STUDENTS ADD THEIR INGREDIENTS"
        : mixPhase === "pouring"
          ? "WATCH BOTH INGREDIENTS ENTER THE BEAKER"
          : mixPhase === "stirring"
            ? "THE MIXTURE IS BEING STIRRED"
            : "FINAL SOLUTION — OBSERVE THE RESULT";

  return (
    <SolutionsModelShell
      title="Types of Solutions Studio"
      badge={`9 COMBINATIONS · ${solute.toUpperCase()} + ${solvent.toUpperCase()}`}
      rotating={rotating}
      onRotatingChange={setRotating}
      onZoomIn={zoomIn}
      onZoomOut={zoomOut}
      onResetView={resetView}
      mountRef={mountRef}
      hint={stageHint}
      minHeightClass="min-h-[640px]"
      preview={preview}
      canvasOverlay={
        <div className="pointer-events-none absolute left-4 top-3 z-10 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-neutral-700 shadow-2xs">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isMixing || mixPhase === "done"
                  ? "bg-emerald-500"
                  : "bg-neutral-300"
              }`}
            />
            {stageLabel}
          </span>
        </div>
      }
      toolbarLeft={
        <>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              01 Solute
            </span>
            <div className="inline-flex rounded-xl bg-neutral-100 p-1">
              {STATES.map((s) => (
                <button
                  key={`solute-${s}`}
                  type="button"
                  onClick={() => handleStateChange("solute", s)}
                  className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-all ${
                    solute === s
                      ? "bg-[#C0222E] text-white shadow-sm"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              02 Solvent
            </span>
            <div className="inline-flex rounded-xl bg-neutral-100 p-1">
              {STATES.map((s) => (
                <button
                  key={`solvent-${s}`}
                  type="button"
                  onClick={() => handleStateChange("solvent", s)}
                  className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-all ${
                    solvent === s
                      ? "bg-[#C0222E] text-white shadow-sm"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </>
      }
      sidePanel={
        <>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C0222E]">
            YOUR COMBINATION
          </p>
          <h3 className="text-2xl font-bold leading-tight tracking-tight text-neutral-900">
            {info.type}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            {info.desc}
          </p>

          <div
            className={`mt-5 rounded-xl border p-3.5 transition-all ${
              mixPhase === "done"
                ? "border-[#C0222E]/35 bg-[#C0222E]/5"
                : "border-neutral-200 bg-white"
            }`}
          >
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-500">
              Common Example
            </p>
            <p className="text-sm font-semibold text-neutral-900">
              {info.example}
            </p>
          </div>

          <div className="mt-3 rounded-xl border border-neutral-200 bg-white p-3.5">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-500">
              What You Will See
            </p>
            <p className="text-xs leading-relaxed text-neutral-700">
              {info.visual}
            </p>
          </div>

          <div className="mt-auto pt-5">
            <button
              type="button"
              disabled={isMixing}
              onClick={startMix}
              className="w-full cursor-pointer rounded-xl bg-[#C0222E] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#a61d28] disabled:cursor-not-allowed disabled:bg-neutral-300"
            >
              {isMixing
                ? "Adding Ingredients…"
                : mixPhase === "done"
                  ? "Mix Again"
                  : "Start Mixing"}
            </button>
          </div>
        </>
      }
    />
  );
}
