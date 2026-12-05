"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { AldehydesModelShell, disposeObject } from "./model-ui";

interface StepDef {
  label: string;
  title: string;
  text: string;
  hint: string;
  note: string;
}

const STEPS: StepDef[] = [
  {
    label: "Step 1 · Starting material",
    title: "Meet benzoyl chloride",
    text: "The starting compound is benzoyl chloride (C₆H₅COCl). It contains a benzene ring attached to an acyl chloride group (–COCl).",
    hint: "Reactant: benzoyl chloride",
    note: "Identify the acyl chloride group: the carbonyl carbon is bonded to chlorine.",
  },
  {
    label: "Step 2 · Add hydrogen",
    title: "Hydrogen (H₂) approaches",
    text: "Hydrogen gas (H₂) approaches the reaction site. The two hydrogen atoms are joined by a covalent H–H bond.",
    hint: "Hydrogen (H₂) approaches",
    note: "Hydrogen acts as the reducing agent in the Rosenmund reduction.",
  },
  {
    label: "Step 3 · Catalyst activation",
    title: "Pd / BaSO₄ dissociates H₂",
    text: "Palladium supported on barium sulfate (BaSO₄) adsorbs H₂ and cleaves the H–H bond. The poisoned catalyst moderates reactivity so reduction stops at the aldehyde.",
    hint: "Catalyst: Pd / BaSO₄ cleaves H–H",
    note: "BaSO₄ acts as a support/poison to prevent over-reduction to a primary alcohol.",
  },
  {
    label: "Step 4 · Bond breaking & forming",
    title: "C–Cl breaks, C–H & H–Cl form",
    text: "The C–Cl bond stretches and breaks as chlorine leaves. Simultaneously, one hydrogen atom attaches to the carbonyl carbon (forming C–H), while the other pairs with Cl to form HCl.",
    hint: "Bond breaking (C–Cl) & bond forming (C–H, H–Cl)",
    note: "Notice how –COCl is selectively converted into –CHO while HCl is released.",
  },
  {
    label: "Step 5 · Product formed",
    title: "Benzaldehyde is obtained",
    text: "Benzaldehyde (C₆H₅CHO) is formed cleanly as HCl escapes. Under controlled Rosenmund conditions, reduction stops at the aldehyde stage.",
    hint: "Product: benzaldehyde (C₆H₅CHO)",
    note: "Key transformation: acyl chloride → aldehyde using H₂ and Pd/BaSO₄.",
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec(a: THREE.Vector3, b: THREE.Vector3, t: number): THREE.Vector3 {
  return new THREE.Vector3().lerpVectors(a, b, t);
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function orientCylinder(
  mesh: THREE.Mesh,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  scaleRadius = 1
) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  if (len < 0.001) {
    mesh.visible = false;
    return;
  }
  mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    dir.normalize()
  );
  mesh.scale.set(scaleRadius, len, scaleRadius);
}

export default function RosenmundReductionModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<number>(preview ? 3 : 0);
  const [playing, setPlaying] = useState<boolean>(false);

  // Continuous animation timeline: 0.0 to 4.0
  const animRef = useRef({
    currentT: preview ? 2.8 : 0,
    targetT: preview ? 2.8 : 0,
    playing: false,
  });

  const goToStep = useCallback((nextStep: number) => {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, nextStep));
    animRef.current.playing = false;
    animRef.current.targetT = clamped;
    setPlaying(false);
    setStep(clamped);
  }, []);

  const togglePlay = useCallback(() => {
    if (animRef.current.playing) {
      animRef.current.playing = false;
      setPlaying(false);
      return;
    }
    // If at the end, restart smoothly from 0
    if (animRef.current.currentT >= 3.95) {
      animRef.current.currentT = 0;
      animRef.current.targetT = 0;
      setStep(0);
    }
    animRef.current.playing = true;
    setPlaying(true);
  }, []);

  const restart = useCallback(() => {
    animRef.current.playing = false;
    animRef.current.currentT = 0;
    animRef.current.targetT = 0;
    setPlaying(false);
    setStep(0);
  }, []);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const w = el.clientWidth || 640;
    const h = el.clientHeight || 420;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setSize(w, h);
    renderer.setClearColor(0xffffff, 1);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(1.2, 2.8, 9.6);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c6d4, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 1.3);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(5.2, 64),
      new THREE.MeshStandardMaterial({ color: 0xf7f8fa, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.45;
    scene.add(floor);

    const root = new THREE.Group();
    scene.add(root);

    const sphereGeo = new THREE.SphereGeometry(1, 24, 18);
    const unitCylGeo = new THREE.CylinderGeometry(0.085, 0.085, 1, 14);

    const mats = {
      C: new THREE.MeshStandardMaterial({ color: 0x343b45, roughness: 0.35 }),
      O: new THREE.MeshStandardMaterial({ color: 0xe94b50, roughness: 0.28 }),
      H: new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.15,
        roughness: 0.25,
      }),
      Cl: new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        roughness: 0.3,
        transparent: true,
        opacity: 1,
      }),
      Pd: new THREE.MeshStandardMaterial({
        color: 0xd8dce4,
        metalness: 0.85,
        roughness: 0.2,
      }),
      Ba: new THREE.MeshStandardMaterial({
        color: 0xe6bd68,
        metalness: 0.25,
        roughness: 0.35,
      }),
      S: new THREE.MeshStandardMaterial({ color: 0xf2dc78, roughness: 0.35 }),
      bond: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4 }),
      piBond: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45 }),
      oBond: new THREE.MeshStandardMaterial({ color: 0xfca5a5, roughness: 0.4 }),
    };

    const addSphere = (
      parent: THREE.Object3D,
      mat: THREE.Material,
      pos: THREE.Vector3,
      r: number
    ) => {
      const m = new THREE.Mesh(sphereGeo, mat);
      m.position.copy(pos);
      m.scale.setScalar(r);
      parent.add(m);
      return m;
    };

    const addStaticBond = (
      parent: THREE.Object3D,
      p1: THREE.Vector3,
      p2: THREE.Vector3,
      radiusScale: number,
      mat: THREE.Material
    ) => {
      const m = new THREE.Mesh(unitCylGeo, mat);
      orientCylinder(m, p1, p2, radiusScale);
      parent.add(m);
      return m;
    };

    // ---------------- BENZOYL CORE (Static Ring + C=O) ----------------
    const ringCenterX = -1.35;
    const ringPts: THREE.Vector3[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      ringPts.push(
        new THREE.Vector3(
          ringCenterX + Math.cos(a) * 1.45,
          0.25 + Math.sin(a) * 1.45,
          0
        )
      );
    }
    ringPts.forEach((p) => addSphere(root, mats.C, p, 0.32));
    for (let i = 0; i < 6; i++) {
      addStaticBond(root, ringPts[i], ringPts[(i + 1) % 6], 0.9, mats.bond);
    }
    for (const i of [0, 2, 4]) {
      const a = ringPts[i];
      const b = ringPts[(i + 1) % 6];
      const q1 = new THREE.Vector3(
        ringCenterX + (a.x - ringCenterX) * 0.82,
        0.25 + (a.y - 0.25) * 0.82,
        -0.11
      );
      const q2 = new THREE.Vector3(
        ringCenterX + (b.x - ringCenterX) * 0.82,
        0.25 + (b.y - 0.25) * 0.82,
        -0.11
      );
      addStaticBond(root, q1, q2, 0.45, mats.piBond);
    }

    const posCc = new THREE.Vector3(0.95, 0.25, 0);
    const posO = new THREE.Vector3(1.75, 0.96, 0);
    addSphere(root, mats.C, posCc, 0.35);
    addStaticBond(root, ringPts[0], posCc, 0.95, mats.bond);
    addSphere(root, mats.O, posO, 0.31);
    addStaticBond(root, posCc, posO, 0.8, mats.bond);
    addStaticBond(
      root,
      new THREE.Vector3(posCc.x, posCc.y + 0.09, -0.09),
      new THREE.Vector3(posO.x, posO.y + 0.09, -0.09),
      0.45,
      mats.oBond
    );

    // ---------------- DYNAMIC ATOMS & BONDS ----------------
    // Cl atom
    const clMat = mats.Cl.clone();
    const clMesh = addSphere(root, clMat, new THREE.Vector3(1.82, -0.62, 0), 0.36);

    // H_a (attaches to C_c) & H_b (pairs with Cl)
    const haMat = mats.H.clone();
    haMat.transparent = true;
    const haMesh = addSphere(root, haMat, new THREE.Vector3(1.4, 2.4, 0), 0.23);

    const hbMat = mats.H.clone();
    hbMat.transparent = true;
    const hbMesh = addSphere(root, hbMat, new THREE.Vector3(2.2, 2.4, 0), 0.23);

    // Dynamic bond: C_c - Cl (breaks)
    const cClBondMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.4,
      transparent: true,
      opacity: 1,
    });
    const cClBond = new THREE.Mesh(unitCylGeo, cClBondMat);
    root.add(cClBond);

    // Dynamic bond: H_a - H_b (breaks on catalyst)
    const hhBondMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      roughness: 0.35,
      transparent: true,
      opacity: 1,
    });
    const hhBond = new THREE.Mesh(unitCylGeo, hhBondMat);
    root.add(hhBond);

    // Dynamic bond: C_c - H_a (forms)
    const cHBondMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.35,
      transparent: true,
      opacity: 0,
    });
    const cHBond = new THREE.Mesh(unitCylGeo, cHBondMat);
    root.add(cHBond);

    // Dynamic bond: H_b - Cl (forms HCl)
    const hClBondMat = new THREE.MeshStandardMaterial({
      color: 0x86efac,
      roughness: 0.35,
      transparent: true,
      opacity: 0,
    });
    const hClBond = new THREE.Mesh(unitCylGeo, hClBondMat);
    root.add(hClBond);

    // ---------------- CATALYST SURFACE (Pd / BaSO4) ----------------
    const catalystGroup = new THREE.Group();
    root.add(catalystGroup);

    const slabMat = new THREE.MeshStandardMaterial({
      color: 0xb08b4f,
      metalness: 0.15,
      roughness: 0.72,
      transparent: true,
      opacity: 0.9,
    });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.38, 2.8), slabMat);
    slab.position.set(0.2, -1.95, 0);
    catalystGroup.add(slab);

    for (let i = 0; i < 14; i++) {
      const x = 0.2 + ((i * 37) % 100 - 50) * 0.045;
      const z = ((i * 53) % 100 - 50) * 0.022;
      addSphere(catalystGroup, mats.Ba, new THREE.Vector3(x, -1.66, z), 0.11);
      addSphere(
        catalystGroup,
        mats.S,
        new THREE.Vector3(x + 0.15, -1.65, z + 0.11),
        0.075
      );
    }
    for (let i = 0; i < 8; i++) {
      const x = -1.6 + i * 0.52;
      const z = (i % 2 === 0 ? 1 : -1) * 0.42;
      addSphere(catalystGroup, mats.Pd, new THREE.Vector3(x, -1.58, z), 0.19);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0.3, 0.0, 0);
    controls.minDistance = 5.5;
    controls.maxDistance = 18;
    controls.enablePan = false;
    controls.update();

    // Keyframe positions
    const clAttached = new THREE.Vector3(1.82, -0.62, 0);
    const clLeaving = new THREE.Vector3(3.05, -0.88, 0.15);
    const clAway = new THREE.Vector3(4.35, -0.25, 0.25);

    const haStart = new THREE.Vector3(1.25, 2.6, 0);
    const haApproach = new THREE.Vector3(1.45, 1.55, 0);
    const haCat = new THREE.Vector3(1.32, -1.25, 0.15);
    const haProduct = new THREE.Vector3(1.82, -0.62, 0);

    const hbStart = new THREE.Vector3(2.05, 2.6, 0);
    const hbApproach = new THREE.Vector3(2.25, 1.55, 0);
    const hbCat = new THREE.Vector3(2.15, -1.25, 0.15);
    const hbWithCl = new THREE.Vector3(3.65, -0.88, 0.15);
    const hbAway = new THREE.Vector3(4.95, -0.25, 0.25);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const st = animRef.current;

      if (preview) {
        // Gentle continuous loop in preview card
        st.currentT = 1.5 + Math.sin(elapsed * 0.8) * 1.4;
        root.rotation.y = Math.sin(elapsed * 0.35) * 0.25;
      } else if (st.playing) {
        st.currentT = Math.min(4, st.currentT + dt * 0.58);
        const nearest = Math.min(4, Math.floor(st.currentT + 0.05));
        setStep((prev) => (prev !== nearest ? nearest : prev));
        if (st.currentT >= 4) {
          st.playing = false;
          setPlaying(false);
          setStep(4);
        }
      } else {
        const diff = st.targetT - st.currentT;
        if (Math.abs(diff) > 0.002) {
          st.currentT += diff * Math.min(1, dt * 4.2);
        } else {
          st.currentT = st.targetT;
        }
      }

      const T = st.currentT;

      // 1. Catalyst vertical slide & visibility (active during T in [1.1, 3.8])
      let catVis = 0;
      if (T >= 1.0 && T <= 2.0) {
        catVis = smoothstep(T - 1.0);
      } else if (T > 2.0 && T <= 3.3) {
        catVis = 1;
      } else if (T > 3.3 && T <= 4.0) {
        catVis = 1 - smoothstep((T - 3.3) / 0.7);
      }
      catalystGroup.visible = catVis > 0.02;
      catalystGroup.position.y = lerp(-1.2, 0, catVis);
      slabMat.opacity = 0.9 * catVis;

      // 2. Hydrogen positions (Ha, Hb) & H-H bond
      const bob = Math.sin(elapsed * 2.2) * 0.05;
      let posHa = haStart.clone();
      let posHb = hbStart.clone();
      let hOpacity = 0;
      let hhBondOpacity = 0;

      if (T < 1.0) {
        const u = smoothstep(T);
        posHa = lerpVec(haStart, haApproach, u);
        posHb = lerpVec(hbStart, hbApproach, u);
        hOpacity = u;
        hhBondOpacity = u;
      } else if (T < 2.0) {
        const u = smoothstep(T - 1.0);
        posHa = lerpVec(haApproach, haCat, u);
        posHb = lerpVec(hbApproach, hbCat, u);
        hOpacity = 1;
        // H-H bond stretches and breaks as it lands on Pd
        hhBondOpacity = 1 - smoothstep((u - 0.35) / 0.65);
      } else if (T < 3.0) {
        const u = smoothstep(T - 2.0);
        posHa = lerpVec(haCat, haProduct, u);
        posHb = lerpVec(hbCat, hbWithCl, u);
        hOpacity = 1;
        hhBondOpacity = 0;
      } else {
        const u = smoothstep(T - 3.0);
        posHa = haProduct.clone();
        posHb = lerpVec(hbWithCl, hbAway, u);
        hOpacity = 1;
      }

      if (T >= 0.4 && T < 1.4) {
        posHa.y += bob;
        posHb.y += bob;
      }

      haMesh.position.copy(posHa);
      haMesh.visible = hOpacity > 0.02;
      haMat.opacity = hOpacity;

      const hbFadeOut = T >= 3.0 ? 1 - smoothstep((T - 3.2) / 0.8) : hOpacity;
      hbMesh.position.copy(posHb);
      hbMesh.visible = hbFadeOut > 0.02;
      hbMat.opacity = hbFadeOut;

      // H-H bond cylinder
      if (hhBondOpacity > 0.02) {
        hhBond.visible = true;
        orientCylinder(hhBond, posHa, posHb, 0.85 * hhBondOpacity);
        hhBondMat.opacity = hhBondOpacity;
      } else {
        hhBond.visible = false;
      }

      // 3. Chlorine position & C-Cl bond breaking
      let posCl = clAttached.clone();
      let clOpacity = 1;
      let cClOpacity = 1;

      if (T >= 2.0 && T < 3.0) {
        const u = smoothstep(T - 2.0);
        posCl = lerpVec(clAttached, clLeaving, u);
        // C-Cl bond stretches, glows red/amber briefly, and snaps
        cClOpacity = 1 - smoothstep(u / 0.55);
        cClBondMat.color.setHex(u < 0.45 ? 0xf59e0b : 0x94a3b8);
      } else if (T >= 3.0) {
        const u = smoothstep(T - 3.0);
        posCl = lerpVec(clLeaving, clAway, u);
        clOpacity = 1 - smoothstep((u - 0.2) / 0.8);
        cClOpacity = 0;
      } else {
        cClBondMat.color.setHex(0x94a3b8);
      }

      clMesh.position.copy(posCl);
      clMesh.visible = clOpacity > 0.02;
      clMat.opacity = clOpacity;

      if (cClOpacity > 0.02) {
        cClBond.visible = true;
        orientCylinder(cClBond, posCc, posCl, 0.9 * cClOpacity);
        cClBondMat.opacity = cClOpacity;
      } else {
        cClBond.visible = false;
      }

      // 4. New C-Ha bond forming (T in [2.35, 3.0] -> stays 1 for T >= 3.0)
      let cHOpacity = 0;
      if (T >= 2.35 && T < 3.0) {
        cHOpacity = smoothstep((T - 2.35) / 0.65);
      } else if (T >= 3.0) {
        cHOpacity = 1;
      }

      if (cHOpacity > 0.02) {
        cHBond.visible = true;
        const bondTip = lerpVec(posCc, posHa, cHOpacity);
        orientCylinder(cHBond, posCc, bondTip, 0.85);
        cHBondMat.opacity = cHOpacity;
      } else {
        cHBond.visible = false;
      }

      // 5. New Hb-Cl bond forming HCl (T in [2.45, 3.0], fades away with HCl in [3.2, 4.0])
      let hClOpacity = 0;
      if (T >= 2.45 && T < 3.0) {
        hClOpacity = smoothstep((T - 2.45) / 0.55);
      } else if (T >= 3.0) {
        hClOpacity = 1 - smoothstep((T - 3.2) / 0.8);
      }

      if (hClOpacity > 0.02) {
        hClBond.visible = true;
        orientCylinder(hClBond, posCl, posHb, 0.8 * hClOpacity);
        hClBondMat.opacity = hClOpacity;
      } else {
        hClBond.visible = false;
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

  const currentStep = STEPS[step];

  const toolbarLeft = (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C0222E] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
        >
          {playing ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              {step === STEPS.length - 1 ? "Play Again" : "Play Animation"}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => goToStep(step - 1)}
          disabled={step === 0}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back
        </button>

        <button
          type="button"
          onClick={() =>
            step === STEPS.length - 1 ? restart() : goToStep(step + 1)
          }
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E]"
        >
          {step === STEPS.length - 1 ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </>
          ) : (
            <>
              Next Step
              <ChevronRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Step progress dots */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          {STEPS.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => goToStep(idx)}
              title={s.title}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                idx === step
                  ? "w-7 bg-[#C0222E]"
                  : idx < step
                  ? "w-2.5 bg-[#C0222E]/40"
                  : "w-2.5 bg-neutral-200 hover:bg-neutral-300"
              }`}
            />
          ))}
        </div>
        <span className="ml-1 text-xs font-semibold tabular-nums text-neutral-500">
          {step + 1} / {STEPS.length}
        </span>
      </div>
    </>
  );

  const canvasOverlay = (
    <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex flex-wrap items-start justify-between gap-2">
      <div className="rounded-xl border border-neutral-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-neutral-800 shadow-xs backdrop-blur-xs">
        {currentStep.hint}
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white/95 px-3 py-2 shadow-xs backdrop-blur-xs">
        <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
          Atom &amp; Catalyst Key
        </div>
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-1 text-[11px] font-medium text-neutral-700 sm:grid-cols-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#343b45]" />
            Carbon (C)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#e94b50]" />
            Oxygen (O)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#38bdf8]" />
            Hydrogen (H)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#22c55e]" />
            Chlorine (Cl)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-neutral-400 bg-[#cbd5e1]" />
            Palladium (Pd)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#e6bd68]" />
            BaSO₄ support
          </span>
        </div>
      </div>
    </div>
  );

  const sidePanel = (
    <>
      <div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
          {currentStep.label}
        </div>
        <h3 className="mt-1 text-lg font-bold tracking-tight text-neutral-900">
          {currentStep.title}
        </h3>
        <p className="mt-2 text-xs leading-5 text-neutral-700">
          {currentStep.text}
        </p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-3.5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
          Overall Reaction
        </div>
        <div className="mt-2 font-mono text-xs leading-6 text-neutral-800">
          <span className="font-bold text-amber-700">C₆H₅COCl</span> + H₂
          <br />
          <span className="text-neutral-400">── Pd / BaSO₄ ──→</span>
          <br />
          <span className="font-bold text-emerald-700">C₆H₅CHO</span> + HCl
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-neutral-200 bg-white p-2.5">
          <div className="text-[11px] font-bold text-neutral-900">
            Starting material
          </div>
          <div className="mt-0.5 text-[11px] text-neutral-500">
            Benzoyl chloride
          </div>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-2.5">
          <div className="text-[11px] font-bold text-neutral-900">Product</div>
          <div className="mt-0.5 text-[11px] text-neutral-500">
            Benzaldehyde
          </div>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-2.5">
          <div className="text-[11px] font-bold text-neutral-900">
            Reducing gas
          </div>
          <div className="mt-0.5 text-[11px] text-neutral-500">
            Hydrogen (H₂)
          </div>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-2.5">
          <div className="text-[11px] font-bold text-neutral-900">Catalyst</div>
          <div className="mt-0.5 text-[11px] text-neutral-500">
            Pd on BaSO₄
          </div>
        </div>
      </div>

      <div className="mt-auto rounded-xl border-l-4 border-[#C0222E] bg-red-50/50 p-3 text-xs leading-5 text-neutral-700">
        {currentStep.note}
      </div>
    </>
  );

  return (
    <AldehydesModelShell
      title="Rosenmund Reduction"
      badge="PREPARATION OF ALDEHYDES • 3D SIMULATION"
      toolbarLeft={toolbarLeft}
      mountRef={mountRef}
      canvasOverlay={canvasOverlay}
      sidePanel={sidePanel}
      preview={preview}
    />
  );
}
