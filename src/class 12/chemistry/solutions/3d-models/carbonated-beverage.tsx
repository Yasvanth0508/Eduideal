"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SolutionsModelShell, disposeObject } from "./model-ui";

interface InnerBubble {
  mesh: THREE.Mesh;
  speed: number;
  baseR: number;
  angle: number;
  radius: number;
  y: number;
}

interface PlumePuff {
  mesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
  age: number;
  life: number;
  vx: number;
  vy: number;
  vz: number;
  baseScale: number;
}

interface SplashDrop {
  mesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  active: boolean;
}

function createBottleLabelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 512, 192);
    grad.addColorStop(0, "#f8fbff");
    grad.addColorStop(0.5, "#e6f2f8");
    grad.addColorStop(1, "#d9ebf4");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 192);

    // Top & bottom red stripes
    ctx.fillStyle = "#C0222E";
    ctx.fillRect(0, 0, 512, 14);
    ctx.fillRect(0, 178, 512, 14);

    // Inner border
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 22, 492, 148);

    // Brand text
    ctx.fillStyle = "#1e3a5f";
    ctx.font = "bold 54px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("FIZZ POP", 256, 82);

    ctx.fillStyle = "#C0222E";
    ctx.font = "bold 20px Arial, sans-serif";
    ctx.fillText("CARBONATED SODA • CO₂", 256, 132);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function CarbonatedBeverageModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);

  const stateRef = useRef({
    opened: false,
    openElapsed: 0,
    liquidLevel: 1.0, // 1.0 = 72% full, 0.94 = 68% full
    capFlyT: 0,
  });

  const sceneRefs = useRef<{
    bottleGroup: THREE.Group;
    capGroup: THREE.Group;
    liquid: THREE.Mesh;
    liquidSurface: THREE.Mesh;
    foamGroup: THREE.Group;
    plumeGroup: THREE.Group;
    splashGroup: THREE.Group;
    innerBubbles: InnerBubble[];
    plumePuffs: PlumePuff[];
    splashDrops: SplashDrop[];
  } | null>(null);

  const openBottle = useCallback(() => {
    if (stateRef.current.opened) return;
    stateRef.current.opened = true;
    stateRef.current.openElapsed = 0;
    stateRef.current.capFlyT = 0;
    setOpened(true);

    const refs = sceneRefs.current;
    if (refs) {
      // Trigger initial splash burst
      refs.splashDrops.forEach((drop) => {
        drop.active = true;
        drop.age = Math.random() * 0.15;
        drop.mesh.position.set(
          (Math.random() - 0.5) * 0.16,
          2.72,
          (Math.random() - 0.5) * 0.16
        );
        const angle = Math.random() * Math.PI * 2;
        const horiz = 0.55 + Math.random() * 0.95;
        drop.vx = Math.cos(angle) * horiz;
        drop.vz = Math.sin(angle) * horiz;
        drop.vy = 1.8 + Math.random() * 1.9;
        drop.mesh.visible = true;
      });
    }
  }, []);

  const resetExperiment = useCallback(() => {
    stateRef.current = {
      opened: false,
      openElapsed: 0,
      liquidLevel: 1.0,
      capFlyT: 0,
    };
    setOpened(false);

    const refs = sceneRefs.current;
    if (refs) {
      refs.bottleGroup.position.set(0, 0, 0);
      refs.bottleGroup.rotation.set(0, 0, 0);

      refs.capGroup.position.set(0, 2.74, 0);
      refs.capGroup.rotation.set(0, 0, 0);
      refs.capGroup.visible = true;

      refs.liquid.scale.y = 1.0;
      refs.liquid.position.y = 0.86;
      refs.liquidSurface.position.y = 1.65;

      refs.foamGroup.visible = false;
      refs.foamGroup.scale.set(0.1, 0.1, 0.1);

      refs.plumePuffs.forEach((p) => {
        p.mesh.visible = false;
        p.age = 0;
      });
      refs.splashDrops.forEach((d) => {
        d.active = false;
        d.mesh.visible = false;
      });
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
    camera.position.set(0.35, 2.35, 6.2);

    // Lighting
    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c6d4, 2.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xe5f4ff, 1.3);
    fillLight.position.set(-4, 3, -3);
    scene.add(fillLight);

    // Subtle tabletop / floor shadow disc
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.2, 64),
      new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    const contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.92, 48),
      new THREE.MeshBasicMaterial({
        color: 0x1e293b,
        transparent: true,
        opacity: 0.08,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -0.01;
    scene.add(contactShadow);

    // Bottle root group (for pressure tremble)
    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);

    // Contoured 3D soda bottle via LatheGeometry
    const bottleProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.62, 0.0),
      new THREE.Vector2(0.72, 0.1),
      new THREE.Vector2(0.73, 1.62),
      new THREE.Vector2(0.66, 1.82),
      new THREE.Vector2(0.42, 2.08),
      new THREE.Vector2(0.24, 2.28),
      new THREE.Vector2(0.24, 2.66),
      new THREE.Vector2(0.28, 2.7),
      new THREE.Vector2(0.24, 2.74),
    ];
    const bottleGeo = new THREE.LatheGeometry(bottleProfile, 64);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9eff7,
      transparent: true,
      opacity: 0.28,
      roughness: 0.08,
      metalness: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const bottleMesh = new THREE.Mesh(bottleGeo, glassMat);
    bottleMesh.renderOrder = 3;
    bottleGroup.add(bottleMesh);

    // Neck ring collar
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.255, 0.022, 12, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0xbfe3ef,
        transparent: true,
        opacity: 0.55,
        roughness: 0.15,
      })
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 2.58;
    bottleGroup.add(collar);

    // Printed Soda Label around body
    const labelTex = createBottleLabelTexture();
    const labelMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.738, 0.738, 0.68, 56, 1, true),
      new THREE.MeshStandardMaterial({
        map: labelTex,
        roughness: 0.35,
        metalness: 0.02,
      })
    );
    labelMesh.position.y = 0.98;
    labelMesh.rotation.y = -Math.PI / 2;
    labelMesh.renderOrder = 4;
    bottleGroup.add(labelMesh);

    // Carbonated Liquid inside bottle (y: 0.07 to 1.65 => height 1.58, center 0.86)
    const liquidHeight = 1.58;
    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.685, 0.68, liquidHeight, 56),
      new THREE.MeshPhysicalMaterial({
        color: 0xb45309,
        transparent: true,
        opacity: 0.84,
        roughness: 0.16,
        metalness: 0.02,
      })
    );
    liquid.position.y = 0.86;
    liquid.renderOrder = 1;
    bottleGroup.add(liquid);

    const liquidSurface = new THREE.Mesh(
      new THREE.CircleGeometry(0.685, 56),
      new THREE.MeshStandardMaterial({
        color: 0xd98a3c,
        transparent: true,
        opacity: 0.9,
        roughness: 0.2,
      })
    );
    liquidSurface.rotation.x = -Math.PI / 2;
    liquidSurface.position.y = 1.65;
    liquidSurface.renderOrder = 2;
    bottleGroup.add(liquidSurface);

    // 3D Red Fluted Cap
    const capGroup = new THREE.Group();
    capGroup.position.set(0, 2.74, 0);
    scene.add(capGroup);

    const capMat = new THREE.MeshStandardMaterial({
      color: 0xd92d2d,
      roughness: 0.32,
      metalness: 0.12,
    });
    const capBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.285, 0.295, 0.22, 32),
      capMat
    );
    capBody.position.y = 0.05;
    capGroup.add(capBody);

    const capTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.275, 0.285, 0.04, 32),
      capMat
    );
    capTop.position.y = 0.17;
    capGroup.add(capTop);

    // Fluted grip ribs on cap
    const ribGeo = new THREE.BoxGeometry(0.024, 0.2, 0.024);
    const ribMat = new THREE.MeshStandardMaterial({
      color: 0xb41d1d,
      roughness: 0.4,
    });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rib = new THREE.Mesh(ribGeo, ribMat);
      rib.position.set(Math.cos(a) * 0.29, 0.05, Math.sin(a) * 0.29);
      rib.rotation.y = -a;
      capGroup.add(rib);
    }

    // Inner CO2 Bubbles inside liquid
    const innerBubbles: InnerBubble[] = [];
    const bubbleGeo = new THREE.SphereGeometry(1, 12, 10);
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: 0xf0fbff,
      emissive: 0xbbeeff,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.78,
      roughness: 0.1,
    });
    for (let i = 0; i < 55; i++) {
      const baseR = 0.016 + Math.random() * 0.022;
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      m.scale.setScalar(baseR);
      const radius = Math.sqrt(Math.random()) * 0.6;
      const angle = Math.random() * Math.PI * 2;
      const y = 0.12 + Math.random() * 1.48;
      m.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      m.renderOrder = 2;
      bottleGroup.add(m);
      innerBubbles.push({
        mesh: m,
        speed: 0.22 + Math.random() * 0.35,
        baseR,
        angle,
        radius,
        y,
      });
    }

    // Foam cluster at bottle mouth (appears when opened)
    const foamGroup = new THREE.Group();
    foamGroup.position.set(0, 2.7, 0);
    foamGroup.visible = false;
    scene.add(foamGroup);
    const foamMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe6f8ff,
      emissiveIntensity: 0.25,
      roughness: 0.35,
    });
    const foamOffsets: [number, number, number, number][] = [
      [0, 0.06, 0, 0.16],
      [0.12, 0.02, 0.08, 0.13],
      [-0.12, 0.03, -0.07, 0.14],
      [0.05, 0.01, -0.13, 0.12],
      [-0.08, 0.02, 0.12, 0.12],
      [0.02, 0.14, 0.02, 0.11],
    ];
    for (const [fx, fy, fz, fr] of foamOffsets) {
      const fm = new THREE.Mesh(new THREE.SphereGeometry(fr, 16, 12), foamMat);
      fm.position.set(fx, fy, fz);
      foamGroup.add(fm);
    }

    // Continuous CO2 Gas Plume emerging from bottle mouth
    const plumeGroup = new THREE.Group();
    scene.add(plumeGroup);
    const plumePuffs: PlumePuff[] = [];
    const puffGeo = new THREE.SphereGeometry(1, 14, 12);
    for (let i = 0; i < 36; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xe8f9ff,
        emissive: 0xa5e4f7,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0,
        roughness: 0.3,
      });
      const mesh = new THREE.Mesh(puffGeo, mat);
      mesh.visible = false;
      plumeGroup.add(mesh);
      const life = 1.1 + Math.random() * 0.8;
      plumePuffs.push({
        mesh,
        mat,
        age: (i / 36) * life,
        life,
        vx: (Math.random() - 0.5) * 0.45,
        vy: 1.35 + Math.random() * 0.75,
        vz: (Math.random() - 0.5) * 0.45,
        baseScale: 0.06 + Math.random() * 0.07,
      });
    }

    // Fizz splash droplets
    const splashGroup = new THREE.Group();
    scene.add(splashGroup);
    const splashDrops: SplashDrop[] = [];
    const dropGeo = new THREE.SphereGeometry(0.028, 10, 8);
    for (let i = 0; i < 24; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xdff6ff,
        emissive: 0x9be2f7,
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(dropGeo, mat);
      mesh.visible = false;
      splashGroup.add(mesh);
      splashDrops.push({
        mesh,
        mat,
        vx: 0,
        vy: 0,
        vz: 0,
        age: 0,
        life: 0.85 + Math.random() * 0.4,
        active: false,
      });
    }

    sceneRefs.current = {
      bottleGroup,
      capGroup,
      liquid,
      liquidSurface,
      foamGroup,
      plumeGroup,
      splashGroup,
      innerBubbles,
      plumePuffs,
      splashDrops,
    };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0, 1.55, 0);
    controls.minDistance = 3.2;
    controls.maxDistance = 11;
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

      // Sealed tremble vs opened calm
      if (!st.opened) {
        bottleGroup.position.x = Math.sin(t * 28) * 0.008;
        bottleGroup.rotation.z = Math.sin(t * 22) * 0.009;
        capGroup.position.x = bottleGroup.position.x;
        capGroup.rotation.z = bottleGroup.rotation.z;
      } else {
        st.openElapsed += dt;
        bottleGroup.position.x *= 0.88;
        bottleGroup.rotation.z *= 0.88;

        // Cap fly-off animation
        if (st.capFlyT < 1) {
          st.capFlyT = Math.min(1, st.capFlyT + dt * 1.9);
          const p = st.capFlyT;
          capGroup.position.set(
            p * 1.4,
            2.74 + Math.sin(p * Math.PI) * 1.15 - p * 0.4,
            p * 0.5
          );
          capGroup.rotation.set(p * 2.2, p * 1.5, -p * 3.4);
          if (p >= 0.95) capGroup.visible = false;
        }

        // Liquid level drops slightly from 1.0 to 0.94
        st.liquidLevel += (0.94 - st.liquidLevel) * Math.min(1, dt * 3.5);
        liquid.scale.y = st.liquidLevel;
        const currentTopY = 0.07 + liquidHeight * st.liquidLevel;
        liquid.position.y = 0.07 + (liquidHeight * st.liquidLevel) / 2;
        liquidSurface.position.y = currentTopY;

        // Foam swell at mouth (strongest in first 2.5s, then settles gently)
        foamGroup.visible = true;
        const foamTarget =
          st.openElapsed < 2.2
            ? Math.min(1.15, st.openElapsed * 1.4)
            : Math.max(0.55, 1.15 - (st.openElapsed - 2.2) * 0.15);
        foamGroup.scale.lerp(
          new THREE.Vector3(foamTarget, foamTarget, foamTarget),
          Math.min(1, dt * 6)
        );
        foamGroup.rotation.y += dt * 0.6;
      }

      // Inner bubbles rising inside liquid
      const topY = 0.07 + liquidHeight * st.liquidLevel - 0.04;
      const speedMult = st.opened ? 3.4 : 1.0;
      for (const b of innerBubbles) {
        b.y += b.speed * speedMult * dt;
        if (b.y > topY) {
          b.y = 0.12;
          b.radius = Math.sqrt(Math.random()) * 0.6;
          b.angle = Math.random() * Math.PI * 2;
        }
        const wobble = Math.sin(t * 4 + b.angle) * 0.025;
        b.mesh.position.set(
          Math.cos(b.angle) * (b.radius + wobble),
          b.y,
          Math.sin(b.angle) * (b.radius + wobble)
        );
        const s = b.baseR * (st.opened ? 1.35 : 1.0);
        b.mesh.scale.setScalar(s);
      }

      // Continuous CO2 plume when opened
      if (st.opened) {
        for (const puff of plumePuffs) {
          puff.age += dt;
          if (puff.age >= puff.life) {
            puff.age = 0;
            puff.vx = (Math.random() - 0.5) * 0.5;
            puff.vz = (Math.random() - 0.5) * 0.5;
          }
          const frac = puff.age / puff.life;
          puff.mesh.visible = true;
          puff.mesh.position.set(
            puff.vx * puff.age,
            2.74 + puff.vy * puff.age,
            puff.vz * puff.age
          );
          const scale = puff.baseScale * (0.6 + frac * 1.6);
          puff.mesh.scale.setScalar(scale);
          puff.mat.opacity = Math.sin(frac * Math.PI) * 0.72;
        }
      }

      // Splash droplets parabolic burst
      for (const drop of splashDrops) {
        if (!drop.active) continue;
        drop.age += dt;
        if (drop.age >= drop.life) {
          drop.active = false;
          drop.mesh.visible = false;
          continue;
        }
        drop.vy -= 5.2 * dt; // gravity
        drop.mesh.position.x += drop.vx * dt;
        drop.mesh.position.y += drop.vy * dt;
        drop.mesh.position.z += drop.vz * dt;
        drop.mat.opacity = Math.max(0, 1 - drop.age / drop.life);
      }

      if (preview) {
        bottleGroup.rotation.y += dt * 0.35;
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
      labelTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, [preview]);

  const toolbarLeft = (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={openBottle}
        disabled={opened}
        className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
          opened
            ? "bg-neutral-100 text-neutral-400 cursor-not-allowed"
            : "bg-[#C0222E] text-white hover:bg-[#a61c27] shadow-sm"
        }`}
      >
        {opened ? "Bottle Opened" : "Press Cap to Open"}
      </button>
      <button
        type="button"
        onClick={resetExperiment}
        className="cursor-pointer rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E]"
      >
        Reset Experiment
      </button>
    </div>
  );

  const sidePanel = (
    <div className="space-y-4">
      <div
        className={`rounded-xl border p-3.5 ${
          opened
            ? "border-amber-200 bg-amber-50/70"
            : "border-sky-200 bg-sky-50/70"
        }`}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
          Current State
        </div>
        <div className="mt-1 text-sm font-bold text-neutral-900">
          {opened ? "Cap opened — CO₂ escapes!" : "Sealed under high pressure"}
        </div>
        <p className="mt-1.5 text-xs leading-5 text-neutral-700">
          {opened
            ? "Opening the cap drops the partial pressure above the soda to atmospheric pressure. Dissolved CO₂ rapidly escapes as fizzing bubbles and foam."
            : "High CO₂ pressure inside the sealed bottle keeps carbon dioxide dissolved in the liquid. The bottle trembles slightly under pressure."}
        </p>
      </div>

      <div className="space-y-3 rounded-xl border border-neutral-200 bg-white p-3.5">
        <div>
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-neutral-600">Gas Pressure (p)</span>
            <span className={opened ? "text-amber-600" : "text-[#C0222E]"}>
              {opened ? "Low (~1 atm)" : "High (~3–4 atm)"}
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                opened ? "w-[25%] bg-amber-500" : "w-[92%] bg-[#C0222E]"
              }`}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-neutral-600">Dissolved CO₂ (x)</span>
            <span className={opened ? "text-amber-600" : "text-sky-600"}>
              {opened ? "Decreasing (escaping)" : "High solubility"}
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                opened ? "w-[30%] bg-amber-500" : "w-[90%] bg-sky-500"
              }`}
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-5 text-neutral-700">
        <div className="font-bold text-neutral-900">Henry&apos;s Law Principle</div>
        <p className="mt-1 font-mono text-[11px] font-semibold text-[#C0222E]">
          p = Kₕ · x  ⇒  x = p / Kₕ
        </p>
        <p className="mt-1">
          At constant temperature, solubility (<span className="font-semibold">x</span>) is
          directly proportional to the partial pressure (<span className="font-semibold">p</span>)
          of the gas above the liquid.
        </p>
      </div>
    </div>
  );

  return (
    <SolutionsModelShell
      title="Carbonated Beverage (Henry's Law)"
      badge="APPLICATION OF HENRY'S LAW"
      toolbarLeft={toolbarLeft}
      mountRef={mountRef}
      sidePanel={sidePanel}
      preview={preview}
    />
  );
}
