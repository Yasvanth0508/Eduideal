"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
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
    label: "Step 1 · Reactant",
    title: "Benzoyl chloride (C₆H₅COCl)",
    text: "The reaction begins on the left with benzoyl chloride — a benzene ring bonded to an acyl chloride group (–COCl).",
    hint: "Reactant: C₆H₅COCl",
    note: "Nothing is hidden as the reaction progresses — each stage builds the full 3D reaction line.",
  },
  {
    label: "Step 2 · Add H₂",
    title: "Hydrogen gas (+ H₂) is added",
    text: "Hydrogen (H₂) appears beside benzoyl chloride on the reactant side of the equation.",
    hint: "Reactants: C₆H₅COCl + H₂",
    note: "Hydrogen acts as the reducing agent.",
  },
  {
    label: "Step 3 · Catalyst & Arrow",
    title: "Pd / BaSO₄ controls the reduction",
    text: "The reaction arrow extends with the Pd / BaSO₄ catalyst. Golden BaSO₄ particles physically cover and block excess Pd active sites, moderating Pd's reactivity so it cleaves H₂ without over-reducing the aldehyde.",
    hint: "BaSO₄ blocks excess Pd sites → stops at aldehyde",
    note: "Without BaSO₄, unpoisoned Pd is too active and would over-reduce benzaldehyde all the way to benzyl alcohol (C₆H₅CH₂OH).",
  },
  {
    label: "Step 4 · Bond breaking & forming",
    title: "C–Cl breaks; C–H and H–Cl form",
    text: "On the product side, the C–Cl bond stretches and breaks as chlorine leaves. One H attaches to the carbonyl carbon (forming C–H), while the other pairs with Cl to form HCl.",
    hint: "Bond breaking (C–Cl) & forming (C–H, H–Cl)",
    note: "Watch the C–Cl bond break while the new C–H and H–Cl bonds grow in 3D.",
  },
  {
    label: "Step 5 · Complete reaction line",
    title: "C₆H₅COCl + H₂ → C₆H₅CHO + HCl",
    text: "The full textbook reaction is now visible in 3D from left to right: benzoyl chloride + H₂ over Pd/BaSO₄ yields benzaldehyde + HCl.",
    hint: "C₆H₅COCl + H₂ → C₆H₅CHO + HCl",
    note: "Both reactants, the Pd/BaSO₄ arrow, and both products remain visible along the line.",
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

function makeTextSprite(
  text: string,
  color = "#1e293b",
  bg = "rgba(255,255,255,0.92)",
  border = "#cbd5e1",
  fontSize = 34
): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 512, 128);
    if (bg !== "transparent") {
      ctx.fillStyle = bg;
      ctx.strokeStyle = border;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(16, 16, 480, 96, 24);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = color;
    ctx.font = `bold ${fontSize}px Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 66);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.3, 0.58, 1);
  return sprite;
}

export default function RosenmundReductionModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<number>(preview ? 4 : 0);
  const [playing, setPlaying] = useState<boolean>(false);

  // Continuous timeline: 0.0 (Step 1) -> 4.0 (Step 5)
  const animRef = useRef({
    currentT: preview ? 4.0 : 0,
    targetT: preview ? 4.0 : 0,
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
    camera.position.set(0.2, 1.9, 15.2);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c6d4, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 1.3);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const root = new THREE.Group();
    scene.add(root);

    const sphereGeo = new THREE.SphereGeometry(1, 22, 16);
    const unitCylGeo = new THREE.CylinderGeometry(0.075, 0.075, 1, 12);

    const mats = {
      C: new THREE.MeshStandardMaterial({ color: 0x343b45, roughness: 0.35 }),
      O: new THREE.MeshStandardMaterial({ color: 0xe94b50, roughness: 0.28 }),
      H: new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.15,
        roughness: 0.25,
      }),
      Cl: new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.3 }),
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
      arrow: new THREE.MeshStandardMaterial({ color: 0xc0222e, roughness: 0.3 }),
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

    const buildBenzoylCore = (parent: THREE.Group) => {
      const ringPts: THREE.Vector3[] = [];
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i;
        ringPts.push(new THREE.Vector3(Math.cos(a) * 1.05, Math.sin(a) * 1.05, 0));
      }
      ringPts.forEach((p) => addSphere(parent, mats.C, p, 0.23));
      for (let i = 0; i < 6; i++) {
        addStaticBond(parent, ringPts[i], ringPts[(i + 1) % 6], 0.8, mats.bond);
      }
      for (const i of [0, 2, 4]) {
        const a = ringPts[i];
        const b = ringPts[(i + 1) % 6];
        addStaticBond(
          parent,
          new THREE.Vector3(a.x * 0.82, a.y * 0.82, -0.09),
          new THREE.Vector3(b.x * 0.82, b.y * 0.82, -0.09),
          0.42,
          mats.piBond
        );
      }
      const posCc = new THREE.Vector3(1.65, 0, 0);
      const posO = new THREE.Vector3(2.22, 0.56, 0);
      addSphere(parent, mats.C, posCc, 0.25);
      addStaticBond(parent, ringPts[0], posCc, 0.85, mats.bond);
      addSphere(parent, mats.O, posO, 0.23);
      addStaticBond(parent, posCc, posO, 0.72, mats.bond);
      addStaticBond(
        parent,
        new THREE.Vector3(posCc.x, posCc.y + 0.07, -0.08),
        new THREE.Vector3(posO.x, posO.y + 0.07, -0.08),
        0.4,
        mats.oBond
      );
      return posCc;
    };

    // =========================================================================
    // 1. LEFT: REACTANT 1 — BENZOYL CHLORIDE (Always visible, never hidden)
    // =========================================================================
    const reactantGroup = new THREE.Group();
    reactantGroup.position.set(-5.0, 0.15, 0);
    root.add(reactantGroup);

    const rCc = buildBenzoylCore(reactantGroup);
    const rCl = new THREE.Vector3(2.26, -0.6, 0);
    addSphere(reactantGroup, mats.Cl, rCl, 0.26);
    addStaticBond(reactantGroup, rCc, rCl, 0.82, mats.bond);

    const rLabel = makeTextSprite("C₆H₅COCl", "#1e293b");
    rLabel.position.set(0.6, -1.55, 0);
    reactantGroup.add(rLabel);

    // =========================================================================
    // 2. REACTANT 2: "+" AND H₂ MOLECULE (Appears Step 2, stays visible)
    // =========================================================================
    const plusLeft = makeTextSprite("+", "#C0222E", "transparent", "transparent", 56);
    plusLeft.position.set(-2.05, 0.15, 0);
    plusLeft.visible = false;
    root.add(plusLeft);

    const h2ReactantGroup = new THREE.Group();
    h2ReactantGroup.position.set(-1.35, 0.15, 0);
    h2ReactantGroup.visible = false;
    root.add(h2ReactantGroup);

    const h2p1 = new THREE.Vector3(-0.28, 0, 0);
    const h2p2 = new THREE.Vector3(0.28, 0, 0);
    addSphere(h2ReactantGroup, mats.H, h2p1, 0.18);
    addSphere(h2ReactantGroup, mats.H, h2p2, 0.18);
    addStaticBond(h2ReactantGroup, h2p1, h2p2, 0.72, mats.bond);

    const h2Label = makeTextSprite("H₂", "#0284c7");
    h2Label.position.set(0, -1.55, 0);
    h2ReactantGroup.add(h2Label);

    // =========================================================================
    // 3. MIDDLE: 3D REACTION ARROW & Pd / BaSO₄ CATALYST (Appears Step 3)
    // =========================================================================
    const arrowGroup = new THREE.Group();
    arrowGroup.position.set(0.05, 0.15, 0);
    arrowGroup.visible = false;
    root.add(arrowGroup);

    const arrowShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 1.35, 14),
      mats.arrow
    );
    arrowShaft.rotation.z = -Math.PI / 2;
    arrowShaft.position.x = -0.15;
    arrowGroup.add(arrowShaft);

    const arrowHead = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.34, 16),
      mats.arrow
    );
    arrowHead.rotation.z = -Math.PI / 2;
    arrowHead.position.x = 0.62;
    arrowGroup.add(arrowHead);

    const catLabel = makeTextSprite("Pd / BaSO₄", "#92400e", "#fef3c7", "#f59e0b", 32);
    catLabel.position.set(0.05, 0.72, 0);
    arrowGroup.add(catLabel);

    // Compact Pd / BaSO₄ Catalyst below the arrow:
    // Shows silver Pd active sites, with golden BaSO₄ crystals physically covering/blocking excess Pd sites
    const catalystGroup = new THREE.Group();
    catalystGroup.position.set(0.05, -0.82, 0);
    catalystGroup.visible = false;
    root.add(catalystGroup);

    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.14, 1.25),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.35,
        roughness: 0.45,
      })
    );
    catalystGroup.add(basePlate);

    // 9 Pd active sites on the plate
    const baso4Blockers: THREE.Mesh[] = [];
    const blockerGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.16, 12);
    const blockerMat = new THREE.MeshStandardMaterial({
      color: 0xe6bd68,
      metalness: 0.15,
      roughness: 0.55,
    });

    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const px = -0.58 + col * 0.58;
        const pz = -0.34 + row * 0.34;
        // Pd site sphere
        addSphere(catalystGroup, mats.Pd, new THREE.Vector3(px, 0.14, pz), 0.14);

        // Leave center-front Pd site open for controlled H2 reaction;
        // cover the surrounding Pd sites with BaSO4 blocker caps!
        const isOpenSite = row === 1 && col === 1;
        if (!isOpenSite) {
          const cap = new THREE.Mesh(blockerGeo, blockerMat);
          cap.position.set(px, 0.25, pz);
          catalystGroup.add(cap);
          baso4Blockers.push(cap);
        }
      }
    }

    const catSupportLabel = makeTextSprite(
      "BaSO₄ blocks excess Pd",
      "#92400e",
      "#fef3c7",
      "#f59e0b",
      26
    );
    catSupportLabel.scale.set(2.2, 0.5, 1);
    catSupportLabel.position.set(0, -0.52, 0);
    catalystGroup.add(catSupportLabel);

    // =========================================================================
    // 4. RIGHT: PRODUCT SIDE — ANIMATED BOND BREAKING & FORMING (Step 4 -> 5)
    // =========================================================================
    const productGroup = new THREE.Group();
    productGroup.position.set(2.35, 0.15, 0);
    productGroup.visible = false;
    root.add(productGroup);

    const pCc = buildBenzoylCore(productGroup);

    // Dynamic Cl atom on product side (detaches from C_c and pairs with Hb)
    const pClMat = mats.Cl.clone();
    pClMat.transparent = true;
    const pClAttached = new THREE.Vector3(2.26, -0.6, 0);
    const pClFinal = new THREE.Vector3(4.15, 0, 0);
    const pClMesh = addSphere(productGroup, pClMat, pClAttached, 0.26);

    // Dynamic Ha (attaches to C_c) & Hb (attaches to Cl)
    const pHaMat = mats.H.clone();
    pHaMat.transparent = true;
    const pHaStart = new THREE.Vector3(0.4, 1.55, 0);
    const pHaFinal = new THREE.Vector3(2.24, -0.56, 0);
    const pHaMesh = addSphere(productGroup, pHaMat, pHaStart, 0.17);

    const pHbMat = mats.H.clone();
    pHbMat.transparent = true;
    const pHbStart = new THREE.Vector3(0.95, 1.55, 0);
    const pHbFinal = new THREE.Vector3(3.62, 0, 0);
    const pHbMesh = addSphere(productGroup, pHbMat, pHbStart, 0.17);

    // Dynamic bonds on product side
    const pCClBondMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.4,
      transparent: true,
      opacity: 1,
    });
    const pCClBond = new THREE.Mesh(unitCylGeo, pCClBondMat);
    productGroup.add(pCClBond);

    const pHHBondMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      roughness: 0.35,
      transparent: true,
      opacity: 1,
    });
    const pHHBond = new THREE.Mesh(unitCylGeo, pHHBondMat);
    productGroup.add(pHHBond);

    const pCHBondMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.35,
      transparent: true,
      opacity: 0,
    });
    const pCHBond = new THREE.Mesh(unitCylGeo, pCHBondMat);
    productGroup.add(pCHBond);

    const pHClBondMat = new THREE.MeshStandardMaterial({
      color: 0x86efac,
      roughness: 0.35,
      transparent: true,
      opacity: 0,
    });
    const pHClBond = new THREE.Mesh(unitCylGeo, pHClBondMat);
    productGroup.add(pHClBond);

    const plusRight = makeTextSprite("+", "#C0222E", "transparent", "transparent", 56);
    plusRight.position.set(2.95, 0, 0);
    plusRight.visible = false;
    productGroup.add(plusRight);

    const pLabel = makeTextSprite("C₆H₅CHO", "#15803d", "#f0fdf4", "#86efac", 34);
    pLabel.position.set(0.6, -1.55, 0);
    productGroup.add(pLabel);

    const hclLabel = makeTextSprite("HCl", "#15803d", "#f0fdf4", "#86efac", 34);
    hclLabel.position.set(3.88, -1.55, 0);
    hclLabel.visible = false;
    productGroup.add(hclLabel);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0.1, -0.1, 0);
    controls.minDistance = 7;
    controls.maxDistance = 24;
    controls.enablePan = true;
    controls.update();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const st = animRef.current;

      if (preview) {
        st.currentT = 2.6 + Math.sin(elapsed * 0.7) * 1.4;
        root.rotation.y = Math.sin(elapsed * 0.3) * 0.14;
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

      // Step 2 (T >= 0.3): "+" and H₂ appear on the left without hiding C₆H₅COCl
      const h2Vis = smoothstep((T - 0.2) / 0.6);
      plusLeft.visible = h2Vis > 0.05;
      h2ReactantGroup.visible = h2Vis > 0.02;
      h2ReactantGroup.scale.setScalar(lerp(0.3, 1, h2Vis));

      // Step 3 (T >= 1.2): Arrow & Pd/BaSO₄ appear in the middle
      const arrowVis = smoothstep((T - 1.1) / 0.65);
      arrowGroup.visible = arrowVis > 0.02;
      arrowGroup.scale.set(lerp(0.1, 1, arrowVis), 1, 1);
      catalystGroup.visible = arrowVis > 0.02;
      catalystGroup.position.y = lerp(-1.4, -0.82, arrowVis);
      // Animate BaSO4 blocker caps descending onto excess Pd sites to shield them
      const blockT = smoothstep((T - 1.35) / 0.55);
      baso4Blockers.forEach((cap, idx) => {
        cap.position.y = lerp(0.75 + (idx % 3) * 0.08, 0.25, blockT);
      });

      // Step 4 -> 5 (T >= 2.0): Product side appears & animates bond breaking/forming
      const prodAppear = smoothstep((T - 1.95) / 0.45);
      productGroup.visible = prodAppear > 0.02;

      if (productGroup.visible) {
        // u goes 0 -> 1 across T in [2.15, 3.7]
        const u = smoothstep((T - 2.15) / 1.55);

        // Cl detaches from C_c and moves to HCl position
        const posCl = lerpVec(pClAttached, pClFinal, u);
        pClMesh.position.copy(posCl);

        // Ha moves to C_c (forming C-H), Hb moves to Cl (forming H-Cl)
        const posHa = lerpVec(pHaStart, pHaFinal, u);
        const posHb = lerpVec(pHbStart, pHbFinal, u);
        pHaMesh.position.copy(posHa);
        pHbMesh.position.copy(posHb);

        // 1) Breaking C-Cl bond
        const cClOpacity = 1 - smoothstep(u / 0.5);
        if (cClOpacity > 0.02) {
          pCClBond.visible = true;
          orientCylinder(pCClBond, pCc, posCl, 0.82 * cClOpacity);
          pCClBondMat.opacity = cClOpacity;
          pCClBondMat.color.setHex(u < 0.4 ? 0xf59e0b : 0x94a3b8);
        } else {
          pCClBond.visible = false;
        }

        // 2) Breaking H-H bond
        const hhOpacity = 1 - smoothstep(u / 0.45);
        if (hhOpacity > 0.02) {
          pHHBond.visible = true;
          orientCylinder(pHHBond, posHa, posHb, 0.72 * hhOpacity);
          pHHBondMat.opacity = hhOpacity;
        } else {
          pHHBond.visible = false;
        }

        // 3) Forming C-Ha bond
        const cHOpacity = smoothstep((u - 0.35) / 0.55);
        if (cHOpacity > 0.02) {
          pCHBond.visible = true;
          const tip = lerpVec(pCc, posHa, cHOpacity);
          orientCylinder(pCHBond, pCc, tip, 0.78);
          pCHBondMat.opacity = cHOpacity;
        } else {
          pCHBond.visible = false;
        }

        // 4) Forming Hb-Cl bond
        const hClOpacity = smoothstep((u - 0.45) / 0.55);
        if (hClOpacity > 0.02) {
          pHClBond.visible = true;
          const tip = lerpVec(posCl, posHb, hClOpacity);
          orientCylinder(pHClBond, posCl, tip, 0.75);
          pHClBondMat.opacity = hClOpacity;
        } else {
          pHClBond.visible = false;
        }

        plusRight.visible = u > 0.65;
        hclLabel.visible = u > 0.75;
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

      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs leading-5 text-neutral-700">
        <span className="font-bold text-amber-900">Role of BaSO₄:</span>{" "}
        Pure Pd is too reactive and would reduce benzaldehyde further to{" "}
        <span className="font-semibold">benzyl alcohol</span>. Golden BaSO₄
        covers excess Pd active sites, slowing the catalyst so reduction stops at{" "}
        <span className="font-semibold">C₆H₅CHO</span>.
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
