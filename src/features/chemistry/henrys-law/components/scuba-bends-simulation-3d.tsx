"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MathFormula } from "@/components/ui/math-formula";
import {
  Play,
  Pause,
  RotateCcw,
  Gauge,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Info,
  ArrowDown,
  ArrowUp,
  Clock,
  Compass,
} from "lucide-react";

export type DiverState =
  | "normal"
  | "descending"
  | "ascending_safe"
  | "ascending_rapid"
  | "emergency"
  | "saturated";
export type TissueCompartment = "fast" | "slow";

interface Bubble {
  mesh: THREE.Mesh;
  vy: number;
  wobbleSpeed: number;
  wobbleAmp: number;
  initialY: number;
}

interface KelpPlant {
  group: THREE.Group;
  segments: THREE.Mesh[];
  phase: number;
}

export function ScubaBendsSimulation3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // ==============================================================
  // SIMULATION STATE (OCEAN SCUBA DIVER & DECOMPRESSION)
  // ==============================================================
  const [depthMeters, setDepthMeters] = useState<number>(15); // 0 to 50 m
  const [exposureMinutes, setExposureMinutes] = useState<number>(15); // 0 to 60 min
  const [tissueCompartment, setTissueCompartment] = useState<TissueCompartment>("fast");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [diverStatus, setDiverStatus] = useState<DiverState>("normal");
  const [ascentRate, setAscentRate] = useState<number>(0); // m/min
  const [activeAscentType, setActiveAscentType] = useState<"none" | "safe" | "rapid">("none");

  // Three.js Core References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Scene Hierarchy Groups
  const oceanGroupRef = useRef<THREE.Group | null>(null);
  const diverGroupRef = useRef<THREE.Group | null>(null);

  // Diver Rigging References
  const leftHipRef = useRef<THREE.Group | null>(null);
  const rightHipRef = useRef<THREE.Group | null>(null);
  const leftKneeRef = useRef<THREE.Group | null>(null);
  const rightKneeRef = useRef<THREE.Group | null>(null);
  const leftFinRef = useRef<THREE.Group | null>(null);
  const rightFinRef = useRef<THREE.Group | null>(null);
  const leftShoulderRef = useRef<THREE.Group | null>(null);
  const rightShoulderRef = useRef<THREE.Group | null>(null);
  const oceanBubblesRef = useRef<Bubble[]>([]);
  const lastOceanBubbleTimeRef = useRef<number>(0);
  const kelpPlantsRef = useRef<KelpPlant[]>([]);
  const planktonParticlesRef = useRef<THREE.Points | null>(null);
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const waterFogRef = useRef<THREE.FogExp2 | null>(null);

  // Calibrated Depth & Kinematics Refs
  // 1m depth = 0.5 units down (so 15m = -7.5 units)
  const initialY = -(15 / 50) * 25.0; // -7.5
  const currentDiverYRef = useRef<number>(initialY);
  const lastTimestampRef = useRef<number>(performance.now());
  const elapsedAnimTimeRef = useRef<number>(0);

  // Synchronised State Mirror Ref for 60 FPS animation loop
  const stateMirrorRef = useRef({
    depthMeters: 15,
    exposureMinutes: 15,
    tissueCompartment: "fast" as TissueCompartment,
    isPlaying: true,
    diverStatus: "normal" as DiverState,
    activeAscentType: "none" as "none" | "safe" | "rapid",
  });

  useEffect(() => {
    stateMirrorRef.current = {
      depthMeters,
      exposureMinutes,
      tissueCompartment,
      isPlaying,
      diverStatus,
      activeAscentType,
    };
  }, [
    depthMeters,
    exposureMinutes,
    tissueCompartment,
    isPlaying,
    diverStatus,
    activeAscentType,
  ]);

  // ==============================================================
  // SCIENTIFIC FORMULAS & KINETICS (Henry's & Dalton's Laws)
  // ==============================================================
  // 1. Seawater Hydrostatic Pressure: P = 1 + d / 10
  const ambientPressureAtm = Math.round((1 + depthMeters / 10) * 100) / 100;
  const ambientPressureKPa = Math.round(ambientPressureAtm * 101.325);

  // 2. Inspired Nitrogen Partial Pressure (Dalton's Law for Air: 78% N2)
  const pN2Atm = Math.round(ambientPressureAtm * 0.78 * 100) / 100;

  // 3. First-Order Tissue Compartment Loading Model (Haldane kinetics)
  const halfTimeMinutes = tissueCompartment === "fast" ? 5 : 45;
  const timeConstantK = Math.LN2 / halfTimeMinutes;

  const bloodLoading =
    Math.round(
      (0.78 + (pN2Atm - 0.78) * (1 - Math.exp(-exposureMinutes / 1.5))) * 100
    ) / 100;

  const tissueLoading =
    Math.round(
      (0.78 + (pN2Atm - 0.78) * (1 - Math.exp(-timeConstantK * exposureMinutes))) *
        100
    ) / 100;

  const relativeBloodSaturation = Math.round((bloodLoading / 0.78) * 10) / 10;
  const relativeTissueSaturation = Math.round((tissueLoading / 0.78) * 10) / 10;

  const supersaturationRatio =
    Math.round((tissueLoading / ambientPressureAtm) * 100) / 100;
  const isSupersaturated =
    supersaturationRatio > 1.35 && activeAscentType === "rapid";

  const isDangerZone =
    depthMeters >= 30 || (depthMeters >= 20 && exposureMinutes >= 25);

  // ==============================================================
  // THREE.JS SCENE SETUP (LIFECYCLE RUNS ONCE ON MOUNT)
  // ==============================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- Scene, Renderer & Camera ---
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const initialFogColor = new THREE.Color(0x0e7490);
    const fog = new THREE.FogExp2(initialFogColor, 0.02);
    scene.fog = fog;
    waterFogRef.current = fog;
    scene.background = initialFogColor;

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      120
    );
    camera.position.set(0.2, initialY + 0.3, 5.2);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    rendererRef.current = renderer;
    container.replaceChildren(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2.6;
    controls.maxDistance = 14;
    controls.maxPolarAngle = Math.PI * 0.75;
    controls.minPolarAngle = Math.PI * 0.15;
    controls.target.set(0, initialY, 0);
    controlsRef.current = controls;

    // --- 1. GLOBAL LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0x38bdf8, 1.8);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
    sunLight.position.set(4, 15, 6);
    scene.add(sunLight);
    sunLightRef.current = sunLight;

    // ==============================================================
    // 3D OCEAN DIVER ENVIRONMENT GROUP
    // ==============================================================
    const oceanGroup = new THREE.Group();
    scene.add(oceanGroup);
    oceanGroupRef.current = oceanGroup;

    // Sea Surface Plane (at y = 2.0)
    const surfaceGeo = new THREE.PlaneGeometry(60, 60, 16, 16);
    const surfaceMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
    });
    const surfaceWater = new THREE.Mesh(surfaceGeo, surfaceMat);
    surfaceWater.rotation.x = Math.PI / 2;
    surfaceWater.position.y = 2.0;
    oceanGroup.add(surfaceWater);

    // Sunlight God-Rays
    const rayGroup = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const rayGeo = new THREE.CylinderGeometry(0.1, 1.8, 28, 12, 1, true);
      const rayMat = new THREE.MeshBasicMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const ray = new THREE.Mesh(rayGeo, rayMat);
      ray.position.set(-6 + i * 2.5, -10, -3 + (i % 3) * 2.5);
      ray.rotation.z = 0.15;
      rayGroup.add(ray);
    }
    oceanGroup.add(rayGroup);

    // Seabed Floor (at y = -27.5 for 50m depth)
    const seabedGeo = new THREE.PlaneGeometry(70, 70, 24, 24);
    const seabedMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.85,
    });
    const seabed = new THREE.Mesh(seabedGeo, seabedMat);
    seabed.rotation.x = -Math.PI / 2;
    seabed.position.y = -27.5;
    oceanGroup.add(seabed);

    // Seabed Boulders
    for (let i = 0; i < 12; i++) {
      const rockRadius = 0.6 + Math.random() * 1.2;
      const rockGeo = new THREE.DodecahedronGeometry(rockRadius, 1);
      const rockMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.9,
      });
      const rock = new THREE.Mesh(rockGeo, rockMat);
      rock.position.set(
        -10 + Math.random() * 20,
        -27.5 + rockRadius * 0.5,
        -8 + Math.random() * 16
      );
      oceanGroup.add(rock);
    }

    // Kelp Seaweed Forest
    const kelpPlants: KelpPlant[] = [];
    const kelpMat = new THREE.MeshStandardMaterial({
      color: 0x065f46,
      roughness: 0.7,
      side: THREE.DoubleSide,
    });
    for (let k = 0; k < 10; k++) {
      const plantGroup = new THREE.Group();
      const segments: THREE.Mesh[] = [];
      const plantHeight = 7 + Math.random() * 4;
      const segHeight = plantHeight / 5;

      for (let s = 0; s < 5; s++) {
        const segGeo = new THREE.CylinderGeometry(0.05, 0.07, segHeight, 6);
        const segMesh = new THREE.Mesh(segGeo, kelpMat);
        segMesh.position.y = s * segHeight + segHeight / 2;
        plantGroup.add(segMesh);
        segments.push(segMesh);
      }

      plantGroup.position.set(
        -8 + Math.random() * 16,
        -27.5,
        -6 + Math.random() * 12
      );
      oceanGroup.add(plantGroup);
      kelpPlants.push({ group: plantGroup, segments, phase: Math.random() * Math.PI * 2 });
    }
    kelpPlantsRef.current = kelpPlants;

    // Floating Plankton Motes
    const planktonCount = 160;
    const planktonGeo = new THREE.BufferGeometry();
    const planktonPos = new Float32Array(planktonCount * 3);
    for (let i = 0; i < planktonCount * 3; i += 3) {
      planktonPos[i] = -12 + Math.random() * 24;
      planktonPos[i + 1] = -26 + Math.random() * 28;
      planktonPos[i + 2] = -10 + Math.random() * 20;
    }
    planktonGeo.setAttribute("position", new THREE.BufferAttribute(planktonPos, 3));
    const planktonMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.08,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const plankton = new THREE.Points(planktonGeo, planktonMat);
    oceanGroup.add(plankton);
    planktonParticlesRef.current = plankton;

    // --- 3D HUMAN SCUBA DIVER MODEL ---
    const diverGroup = new THREE.Group();
    oceanGroup.add(diverGroup);
    diverGroupRef.current = diverGroup;

    // Key Spotlight attached to diver
    const diverKeyLight = new THREE.PointLight(0xffffff, 2.2, 10);
    diverKeyLight.position.set(1.2, 1.5, 2.5);
    diverGroup.add(diverKeyLight);

    const diverBackLight = new THREE.PointLight(0x38bdf8, 1.5, 8);
    diverBackLight.position.set(-1.5, 1.2, -2.0);
    diverGroup.add(diverBackLight);

    const wetsuitMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.5,
      metalness: 0.1,
    });
    const wetsuitAccentMat = new THREE.MeshStandardMaterial({
      color: 0xc0222e, // Learnova Red
      roughness: 0.4,
      metalness: 0.2,
    });
    const bcdMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      roughness: 0.6,
      metalness: 0.15,
    });
    const maskGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.55,
      roughness: 0.05,
      reflectivity: 0.9,
    });
    const maskFrameMat = new THREE.MeshStandardMaterial({
      color: 0xc0222e,
      roughness: 0.35,
    });
    const tankMetalMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.25,
      metalness: 0.7,
    });
    const chromeValveMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.15,
      metalness: 0.9,
    });
    const finMat = new THREE.MeshStandardMaterial({
      color: 0xc0222e,
      roughness: 0.35,
      metalness: 0.1,
    });

    diverGroup.scale.set(1.4, 1.4, 1.4);

    const bodyContainer = new THREE.Group();
    diverGroup.add(bodyContainer);
    bodyContainer.rotation.z = -Math.PI / 2; // Horizontal swimming posture
    bodyContainer.rotation.x = -Math.PI / 3;

    // Torso & BCD
    const chestGeo = new THREE.BoxGeometry(0.55, 0.65, 0.35);
    const chest = new THREE.Mesh(chestGeo, wetsuitMat);
    bodyContainer.add(chest);

    const stripeGeo = new THREE.BoxGeometry(0.57, 0.12, 0.36);
    const stripe = new THREE.Mesh(stripeGeo, wetsuitAccentMat);
    stripe.position.set(0, 0.15, 0);
    bodyContainer.add(stripe);

    const bcdGeo = new THREE.BoxGeometry(0.58, 0.52, 0.38);
    const bcd = new THREE.Mesh(bcdGeo, bcdMat);
    bcd.position.set(0, 0.04, 0.03);
    bodyContainer.add(bcd);

    // Scuba Tank
    const tankGroup = new THREE.Group();
    tankGroup.position.set(0, 0.05, -0.28);
    bodyContainer.add(tankGroup);

    const tankCylinderGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.72, 18);
    const tankCylinder = new THREE.Mesh(tankCylinderGeo, tankMetalMat);
    tankGroup.add(tankCylinder);

    const tankTopGeo = new THREE.SphereGeometry(0.12, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const tankTop = new THREE.Mesh(tankTopGeo, tankMetalMat);
    tankTop.position.y = 0.36;
    tankGroup.add(tankTop);

    const tankBootGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.1, 16);
    const tankBoot = new THREE.Mesh(tankBootGeo, wetsuitMat);
    tankBoot.position.y = -0.36;
    tankGroup.add(tankBoot);

    const valveGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.08, 10);
    const valve = new THREE.Mesh(valveGeo, chromeValveMat);
    valve.position.y = 0.48;
    tankGroup.add(valve);

    const firstStageGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const firstStage = new THREE.Mesh(firstStageGeo, chromeValveMat);
    firstStage.position.set(0, 0.49, 0.06);
    tankGroup.add(firstStage);

    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.49, -0.22),
      new THREE.Vector3(0.22, 0.45, -0.1),
      new THREE.Vector3(0.24, 0.42, 0.15),
      new THREE.Vector3(0.08, 0.46, 0.28),
    ]);
    const hoseGeo = new THREE.TubeGeometry(hoseCurve, 16, 0.018, 8, false);
    const hoseMesh = new THREE.Mesh(hoseGeo, wetsuitMat);
    bodyContainer.add(hoseMesh);

    // Head & Mask
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.5, 0);
    bodyContainer.add(headGroup);

    const headGeo = new THREE.SphereGeometry(0.19, 18, 18);
    const headMesh = new THREE.Mesh(headGeo, wetsuitMat);
    headGroup.add(headMesh);

    const maskFaceGeo = new THREE.BoxGeometry(0.24, 0.18, 0.12);
    const maskFrame = new THREE.Mesh(maskFaceGeo, maskFrameMat);
    maskFrame.position.set(0, 0.03, 0.14);
    headGroup.add(maskFrame);

    const maskGlassGeo = new THREE.PlaneGeometry(0.2, 0.12);
    const maskGlass = new THREE.Mesh(maskGlassGeo, maskGlassMat);
    maskGlass.position.set(0, 0.03, 0.205);
    headGroup.add(maskGlass);

    const regGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.06, 10);
    const regMesh = new THREE.Mesh(regGeo, wetsuitAccentMat);
    regMesh.rotation.x = Math.PI / 2;
    regMesh.position.set(0, -0.07, 0.22);
    headGroup.add(regMesh);

    // Limbs & Rigging
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(0.35, 0.24, 0);
    bodyContainer.add(leftShoulder);
    leftShoulderRef.current = leftShoulder;

    const leftUpperArmGeo = new THREE.CylinderGeometry(0.07, 0.06, 0.32, 10);
    const leftUpperArm = new THREE.Mesh(leftUpperArmGeo, wetsuitMat);
    leftUpperArm.position.y = -0.16;
    leftShoulder.add(leftUpperArm);

    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(-0.35, 0.24, 0);
    bodyContainer.add(rightShoulder);
    rightShoulderRef.current = rightShoulder;

    const rightUpperArm = new THREE.Mesh(leftUpperArmGeo, wetsuitMat);
    rightUpperArm.position.y = -0.16;
    rightShoulder.add(rightUpperArm);

    // Legs & Fins
    const leftHip = new THREE.Group();
    leftHip.position.set(0.18, -0.35, 0);
    bodyContainer.add(leftHip);
    leftHipRef.current = leftHip;

    const leftThighGeo = new THREE.CylinderGeometry(0.095, 0.08, 0.45, 10);
    const leftThigh = new THREE.Mesh(leftThighGeo, wetsuitMat);
    leftThigh.position.y = -0.22;
    leftHip.add(leftThigh);

    const leftKnee = new THREE.Group();
    leftKnee.position.set(0, -0.45, 0);
    leftHip.add(leftKnee);
    leftKneeRef.current = leftKnee;

    const leftCalfGeo = new THREE.CylinderGeometry(0.08, 0.065, 0.42, 10);
    const leftCalf = new THREE.Mesh(leftCalfGeo, wetsuitMat);
    leftCalf.position.y = -0.21;
    leftKnee.add(leftCalf);

    const leftFinGroup = new THREE.Group();
    leftFinGroup.position.set(0, -0.42, 0);
    leftKnee.add(leftFinGroup);
    leftFinRef.current = leftFinGroup;

    const finShape = new THREE.Shape();
    finShape.moveTo(-0.1, 0);
    finShape.lineTo(0.1, 0);
    finShape.lineTo(0.15, -0.65);
    finShape.lineTo(-0.15, -0.65);
    finShape.closePath();
    const finBladeGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.015, bevelEnabled: false });
    const leftFinBlade = new THREE.Mesh(finBladeGeo, finMat);
    leftFinBlade.rotation.x = -0.15;
    leftFinBlade.position.set(0, -0.08, 0.12);
    leftFinGroup.add(leftFinBlade);

    const rightHip = new THREE.Group();
    rightHip.position.set(-0.18, -0.35, 0);
    bodyContainer.add(rightHip);
    rightHipRef.current = rightHip;

    const rightThigh = new THREE.Mesh(leftThighGeo, wetsuitMat);
    rightThigh.position.y = -0.22;
    rightHip.add(rightThigh);

    const rightKnee = new THREE.Group();
    rightKnee.position.set(0, -0.45, 0);
    rightHip.add(rightKnee);
    rightKneeRef.current = rightKnee;

    const rightCalf = new THREE.Mesh(leftCalfGeo, wetsuitMat);
    rightCalf.position.y = -0.21;
    rightKnee.add(rightCalf);

    const rightFinGroup = new THREE.Group();
    rightFinGroup.position.set(0, -0.42, 0);
    rightKnee.add(rightFinGroup);
    rightFinRef.current = rightFinGroup;

    const rightFinBlade = new THREE.Mesh(finBladeGeo, finMat);
    rightFinBlade.rotation.x = -0.15;
    rightFinBlade.position.set(0, -0.08, 0.12);
    rightFinGroup.add(rightFinBlade);

    diverGroup.position.set(0, initialY, 0);

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // ==============================================================
    // 60 FPS MAIN ANIMATION LOOP
    // ==============================================================
    const animate = (timestamp: number) => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      const delta = Math.min((timestamp - lastTimestampRef.current) / 1000, 0.1);
      lastTimestampRef.current = timestamp;

      const state = stateMirrorRef.current;
      if (!state.isPlaying) {
        renderer.render(scene, camera);
        return;
      }

      elapsedAnimTimeRef.current += delta;
      const time = elapsedAnimTimeRef.current;

      // Smooth physical depth tracking (no teleportation)
      const targetDiverY = -(state.depthMeters / 50) * 25.0;
      currentDiverYRef.current = THREE.MathUtils.lerp(
        currentDiverYRef.current,
        targetDiverY,
        0.05
      );
      const actualDiverY = currentDiverYRef.current;

      // Position Diver
      if (diverGroupRef.current) {
        diverGroupRef.current.position.y = actualDiverY;
        diverGroupRef.current.position.y += Math.sin(time * 1.6) * 0.035;
        diverGroupRef.current.position.x = Math.sin(time * 0.8) * 0.1;

        // Swimming pitch
        const verticalDiff = targetDiverY - actualDiverY;
        let targetPitchZ = 0;
        if (state.diverStatus === "emergency") {
          targetPitchZ = -0.4 + Math.sin(time * 2.5) * 0.15;
        } else if (verticalDiff < -0.1) {
          targetPitchZ = -0.25;
        } else if (verticalDiff > 0.1) {
          targetPitchZ = 0.25;
        }
        diverGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          diverGroupRef.current.rotation.z,
          targetPitchZ,
          0.08
        );
      }

      // Camera tracks diver
      if (controlsRef.current && cameraRef.current) {
        controlsRef.current.target.y = THREE.MathUtils.lerp(
          controlsRef.current.target.y,
          actualDiverY,
          0.05
        );
        cameraRef.current.position.y = THREE.MathUtils.lerp(
          cameraRef.current.position.y,
          actualDiverY + 0.3,
          0.05
        );
        controlsRef.current.update();
      }

      // Depth lighting transition
      const depthRatio = Math.min(1.0, Math.max(0.0, -actualDiverY / 25.0));
      const lightFog = new THREE.Color(0x0e7490);
      const deepFog = new THREE.Color(0x02162e);
      const currentFogColor = lightFog.clone().lerp(deepFog, depthRatio);
      scene.background = currentFogColor;
      if (waterFogRef.current) {
        waterFogRef.current.color.copy(currentFogColor);
        waterFogRef.current.density = 0.02 + depthRatio * 0.022;
      }
      if (sunLightRef.current) {
        sunLightRef.current.intensity = Math.max(0.5, 2.5 * (1.0 - depthRatio * 0.65));
      }

      // Kicking Fins
      const isMoving = Math.abs(targetDiverY - actualDiverY) > 0.1;
      const kickSpeed = state.diverStatus === "emergency" ? 1.0 : isMoving ? 5.2 : 2.5;
      const kickAmp = state.diverStatus === "emergency" ? 0.08 : isMoving ? 0.4 : 0.2;

      if (leftHipRef.current && rightHipRef.current) {
        leftHipRef.current.rotation.x = Math.sin(time * kickSpeed) * kickAmp;
        rightHipRef.current.rotation.x = -Math.sin(time * kickSpeed) * kickAmp;
      }
      if (leftKneeRef.current && rightKneeRef.current) {
        leftKneeRef.current.rotation.x = Math.max(0, -Math.sin(time * kickSpeed - 0.5) * (kickAmp * 0.85));
        rightKneeRef.current.rotation.x = Math.max(0, Math.sin(time * kickSpeed - 0.5) * (kickAmp * 0.85));
      }
      if (leftFinRef.current && rightFinRef.current) {
        leftFinRef.current.rotation.x = Math.sin(time * kickSpeed - 1.0) * (kickAmp * 0.75);
        rightFinRef.current.rotation.x = -Math.sin(time * kickSpeed - 1.0) * (kickAmp * 0.75);
      }

      // Kelp & Plankton
      kelpPlantsRef.current.forEach((kp) => {
        kp.segments.forEach((seg, sIdx) => {
          seg.rotation.z = Math.sin(time * 1.2 + kp.phase + sIdx * 0.4) * 0.06;
        });
      });
      if (planktonParticlesRef.current) {
        planktonParticlesRef.current.rotation.y = time * 0.015;
      }

      // Breathing Bubbles Physics from Regulator
      if (timestamp - lastOceanBubbleTimeRef.current > 2600) {
        lastOceanBubbleTimeRef.current = timestamp;
        const clusterSize = 3 + Math.floor(Math.random() * 3);
        for (let b = 0; b < clusterSize; b++) {
          const bGeo = new THREE.SphereGeometry(0.04 + Math.random() * 0.03, 8, 8);
          const bMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.7,
            roughness: 0.1,
          });
          const bMesh = new THREE.Mesh(bGeo, bMat);
          const spawnY = actualDiverY + 0.35;
          bMesh.position.set(0.55 + (Math.random() - 0.5) * 0.1, spawnY, 0.1 + (Math.random() - 0.5) * 0.1);
          oceanGroup.add(bMesh);

          oceanBubblesRef.current.push({
            mesh: bMesh,
            vy: 0.8 + Math.random() * 0.5,
            wobbleSpeed: 4 + Math.random() * 3,
            wobbleAmp: 0.05 + Math.random() * 0.03,
            initialY: spawnY,
          });
        }
      }

      for (let i = oceanBubblesRef.current.length - 1; i >= 0; i--) {
        const bub = oceanBubblesRef.current[i];
        bub.mesh.position.y += bub.vy * delta;
        bub.mesh.position.x += Math.sin(time * bub.wobbleSpeed) * bub.wobbleAmp * delta;

        const currentP = 1 + Math.max(0, -bub.mesh.position.y * 2) / 10;
        const initialP = 1 + Math.max(0, -bub.initialY * 2) / 10;
        const expansionRatio = Math.min(2.5, Math.pow(initialP / currentP, 0.33));
        bub.mesh.scale.setScalar(expansionRatio);

        if (bub.mesh.position.y >= 2.0) {
          oceanGroup.remove(bub.mesh);
          bub.mesh.geometry.dispose();
          oceanBubblesRef.current.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      if (rendererRef.current?.domElement && container) {
        container.removeChild(rendererRef.current.domElement);
      }
      const ext = rendererRef.current?.getContext().getExtension("WEBGL_lose_context");
      ext?.loseContext();
      rendererRef.current?.dispose();
    };
  }, []);

  // ==============================================================
  // CONTROLLER LOGIC (Safe Ascent vs Rapid Ascent vs Exposure)
  // ==============================================================
  const ascentIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const stopActiveAscent = () => {
    if (ascentIntervalRef.current) {
      clearInterval(ascentIntervalRef.current);
      ascentIntervalRef.current = null;
    }
    setActiveAscentType("none");
    setAscentRate(0);
  };

  // Safe Controlled Ascent (~9 m/min slow decompression)
  const handleSafeAscent = () => {
    stopActiveAscent();
    setActiveAscentType("safe");
    setDiverStatus("ascending_safe");
    setAscentRate(9);

    ascentIntervalRef.current = setInterval(() => {
      setDepthMeters((prev) => {
        if (prev <= 1) {
          stopActiveAscent();
          setDiverStatus("normal");
          return 0;
        }
        return Math.max(0, prev - 1);
      });
      // Nitrogen elimination towards lungs
      setExposureMinutes((prev) => Math.max(1, prev - 1));
    }, 400);
  };

  // Rapid Ascent (The Bends Demonstration ~35 m/min)
  const handleRapidAscent = () => {
    stopActiveAscent();
    setActiveAscentType("rapid");
    setDiverStatus("ascending_rapid");
    setAscentRate(35);

    ascentIntervalRef.current = setInterval(() => {
      setDepthMeters((prev) => {
        if (prev <= 2) {
          stopActiveAscent();
          setDiverStatus("emergency");
          return 0;
        }
        return Math.max(0, prev - 4);
      });
    }, 250);
  };

  // Stepper controls
  const handleDescendStep = () => {
    stopActiveAscent();
    setDepthMeters((prev) => Math.min(50, prev + 5));
    setDiverStatus("descending");
    setExposureMinutes((prev) => prev + 5);
  };

  const handleAscendStep = () => {
    stopActiveAscent();
    setDepthMeters((prev) => Math.max(0, prev - 5));
    setDiverStatus("ascending_safe");
  };

  // Reset Experiment
  const handleReset = () => {
    stopActiveAscent();
    setDepthMeters(15);
    setExposureMinutes(15);
    setTissueCompartment("fast");
    setDiverStatus("normal");
    setAscentRate(0);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* Simulation Header */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Application 2 • Henry&apos;s Law in Scuba Diving
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            3D Ocean Scuba Diving &amp; Decompression Sickness Simulator
          </h3>
          <p className="text-xs text-slate-600">
            Directly control the diver&apos;s physical depth to observe seawater hydrostatic pressure, inspired nitrogen partial pressure, and decompression risks.
          </p>
        </div>

        {/* Global Action Tools */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title={isPlaying ? "Pause Simulation" : "Resume Simulation"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 text-emerald-600" />
            )}
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title="Reset Experiment"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="px-4 sm:px-6 space-y-4">
        {/* ============================================================== */}
        {/* 3D OCEAN DIVER SIMULATION CANVAS */}
        {/* ============================================================== */}
        <div className="relative w-full h-[370px] sm:h-[450px] bg-slate-950 rounded-2xl border border-slate-200 overflow-hidden shadow-inner">
          {/* Mount Three.js WebGL Canvas */}
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Top-Left HUD: Mode Indicator & Parameters */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 pointer-events-none">
            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-white shadow-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider">
                3D Ocean Dive Environment
              </span>
            </div>

            {/* Depth & Pressure Live Card */}
            <div className="bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-white/10 text-white shadow-lg space-y-1 w-52 sm:w-56">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Current Depth:</span>
                <span className="font-mono font-bold text-sky-400 text-sm">
                  {depthMeters} m
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Ambient Pressure:</span>
                <span className="font-mono font-bold text-emerald-400">
                  {ambientPressureAtm} atm
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1 border-t border-white/10">
                <span>Inspired pN₂:</span>
                <span className="text-sky-300 font-bold">{pN2Atm} atm</span>
              </div>
            </div>
          </div>

          {/* Top-Right HUD: Tissue Loading Metric */}
          <div className="absolute top-3 right-3 flex flex-col items-end gap-2 pointer-events-none">
            <div
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold shadow-lg flex items-center gap-1.5 backdrop-blur-md ${
                diverStatus === "emergency" || isSupersaturated
                  ? "bg-red-950/90 border-red-500 text-red-200 animate-pulse"
                  : isDangerZone
                  ? "bg-amber-950/90 border-amber-500 text-amber-200"
                  : "bg-slate-900/85 border-white/10 text-slate-200"
              }`}
            >
              {diverStatus === "emergency" || isSupersaturated ? (
                <>
                  <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                  <span>EMBOLISM RISK: Gas Bubbles in Venous Flow</span>
                </>
              ) : isDangerZone ? (
                <>
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>HIGH NITROGEN TENSION: Decompression Obligation</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Normal Tissue Dissolution</span>
                </>
              )}
            </div>

            {/* Tissue Loading Gauge Card */}
            <div className="bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-white/10 text-white shadow-lg w-56 sm:w-64 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-300">
                <span>
                  {tissueCompartment === "fast" ? "Fast Tissue" : "Slow Tissue"} N₂ Tension
                </span>
                <span className="font-mono text-sky-400">{relativeTissueSaturation}x</span>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-white/10">
                <div
                  className={`h-full transition-all duration-300 ${
                    relativeTissueSaturation > 4.0
                      ? "bg-red-500"
                      : relativeTissueSaturation > 2.5
                      ? "bg-amber-400"
                      : "bg-sky-400"
                  }`}
                  style={{ width: `${Math.min(100, (tissueLoading / 4.68) * 100)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>Blood: {relativeBloodSaturation}x</span>
                <span>Time: {exposureMinutes} min</span>
              </div>
            </div>
          </div>

          {/* Bottom Depth Reference Line & Camera Hint */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white/90 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 pointer-events-none">
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-sky-400" />
              <span>Orbit with cursor • Scroll to zoom</span>
            </span>
            <span className="font-mono text-sky-300">
              Formula: <MathFormula expression="P = 1 + \frac{d}{10}\text{ atm}" display={false} />
            </span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* EXPERIMENT CONTROLS: DEPTH & EXPOSURE TIME */}
        {/* ============================================================== */}
        <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Control 1: Diving Depth Slider (0 m to 50 m) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 flex items-center gap-1.5">
                  <Gauge className="w-4 h-4 text-[#C0222E]" />
                  Diving Depth (Hydrostatic Pressure):
                </span>
                <span className="font-mono font-bold text-[#C0222E] text-sm">
                  {depthMeters} m ({ambientPressureAtm} atm)
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={depthMeters}
                onChange={(e) => {
                  stopActiveAscent();
                  setDepthMeters(Number(e.target.value));
                  setDiverStatus(Number(e.target.value) >= 30 ? "saturated" : "normal");
                }}
                className="w-full accent-[#C0222E] cursor-pointer h-2 bg-slate-200 rounded-lg"
              />

              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0 m (1.0 atm)</span>
                <span>20 m (3.0 atm)</span>
                <span>40 m (5.0 atm)</span>
                <span>50 m (6.0 atm)</span>
              </div>
            </div>

            {/* Control 2: Dive Exposure Time Slider (0 to 60 mins) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-600" />
                  Dive Exposure Time (Tissue Loading):
                </span>
                <span className="font-mono font-bold text-sky-700 text-sm">
                  {exposureMinutes} minutes
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="60"
                step="1"
                value={exposureMinutes}
                onChange={(e) => {
                  stopActiveAscent();
                  setExposureMinutes(Number(e.target.value));
                }}
                className="w-full accent-sky-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />

              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0 min</span>
                <span>15 min</span>
                <span>30 min</span>
                <span>45 min</span>
                <span>60 min</span>
              </div>
            </div>
          </div>

          {/* Stepper Buttons & Compartment Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
            {/* Quick Step Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDescendStep}
                disabled={depthMeters >= 50}
                className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-50 text-slate-700 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
              >
                <ArrowDown className="w-3.5 h-3.5 text-sky-600" />
                <span>Descend (+5m)</span>
              </button>

              <button
                type="button"
                onClick={handleAscendStep}
                disabled={depthMeters <= 0}
                className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-50 text-slate-700 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
              >
                <ArrowUp className="w-3.5 h-3.5 text-emerald-600" />
                <span>Ascend (-5m)</span>
              </button>
            </div>

            {/* Tissue Compartment Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700">Compartment:</span>
              <div className="flex items-center bg-white p-0.5 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setTissueCompartment("fast")}
                  className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                    tissueCompartment === "fast"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  title="Fast Tissue (Brain, Blood, Kidneys - Half-time: 5 min)"
                >
                  Fast (T½ = 5m)
                </button>
                <button
                  type="button"
                  onClick={() => setTissueCompartment("slow")}
                  className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                    tissueCompartment === "slow"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  title="Slow Tissue (Fat, Cartilage, Dense Connective - Half-time: 45 min)"
                >
                  Slow (T½ = 45m)
                </button>
              </div>
            </div>

            {/* Safe vs Rapid Ascent Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSafeAscent}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeAscentType === "safe"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Safe Controlled Ascent</span>
              </button>

              <button
                type="button"
                onClick={handleRapidAscent}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeAscentType === "rapid"
                    ? "bg-[#C0222E] text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-red-50 hover:text-[#C0222E]"
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                <span>Rapid Ascent Demonstration</span>
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* LIVE SCIENTIFIC DATA PANEL */}
        {/* ============================================================== */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
              Current Depth
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold text-slate-900 block">
              {depthMeters} m
            </span>
            <span className="text-[9px] text-slate-500">Hydrostatic zone</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
              Ambient Pressure
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold text-emerald-700 block">
              {ambientPressureAtm} atm
            </span>
            <span className="text-[9px] text-slate-500">{ambientPressureKPa} kPa</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
              Inspired pN₂
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold text-sky-700 block">
              {pN2Atm} atm
            </span>
            <span className="text-[9px] text-slate-500">78% inspired mix</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
              Exposure Time
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold text-slate-900 block">
              {exposureMinutes} min
            </span>
            <span className="text-[9px] text-slate-500">Underwater time</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
              Blood N₂ Loading
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold text-indigo-700 block">
              {relativeBloodSaturation}x
            </span>
            <span className="text-[9px] text-slate-500">{bloodLoading} atm eq.</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
              Tissue N₂ Loading
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold text-purple-700 block">
              {relativeTissueSaturation}x
            </span>
            <span className="text-[9px] text-slate-500">{tissueLoading} atm eq.</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
              Ascent Rate
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold text-slate-900 block">
              {ascentRate > 0 ? `+${ascentRate} m/min` : "0 m/min"}
            </span>
            <span className="text-[9px] text-slate-500">Safe limit: &lt;9 m/min</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
              Status
            </span>
            <span
              className={`text-[11px] font-bold block truncate ${
                isSupersaturated || diverStatus === "emergency"
                  ? "text-red-700"
                  : isDangerZone
                  ? "text-amber-700"
                  : "text-emerald-700"
              }`}
            >
              {isSupersaturated || diverStatus === "emergency"
                ? "Embolism Risk"
                : isDangerZone
                ? "High Loading"
                : "Equilibrium"}
            </span>
            <span className="text-[9px] text-slate-500">
              {activeAscentType === "safe" ? "Controlled" : activeAscentType === "rapid" ? "Rapid" : "Stationary"}
            </span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* DYNAMIC SCIENTIFIC STATUS BANNERS */}
        {/* ============================================================== */}
        {activeAscentType === "safe" && (
          <div className="p-4 rounded-xl border bg-emerald-50/90 border-emerald-200 text-emerald-950 space-y-1 text-xs">
            <div className="flex items-center gap-2 font-bold text-[11px] uppercase tracking-wider text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Controlled Decompression</span>
            </div>
            <p className="leading-relaxed">
              Nitrogen is gradually eliminated from the body through the lungs as ambient pressure decreases. The reversed pressure gradient allows dissolved <MathFormula expression="\text{N}_2" display={false} /> to leave tissues into blood and diffuse across the alveolar-capillary membrane without forming bubbles.
            </p>
          </div>
        )}

        {activeAscentType === "rapid" && (
          <div className="p-4 rounded-xl border bg-red-50/90 border-red-200 text-red-950 space-y-1 text-xs">
            <div className="flex items-center gap-2 font-bold text-[11px] uppercase tracking-wider text-red-800">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <span>Decompression Sickness Risk</span>
            </div>
            <p className="leading-relaxed">
              Rapid pressure reduction causes dissolved nitrogen to form bubbles in tissues and circulation, potentially interfering with blood flow. When ambient hydrostatic pressure drops faster than nitrogen can diffuse through the lungs, tissues become supersaturated, causing nitrogen gas to nucleate into bubbles.
            </p>
          </div>
        )}

        {/* NCERT Principles Reference */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <Info className="w-4 h-4 text-sky-600" />
            <span>Class 12 Chemistry NCERT Principle:</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            According to Henry&apos;s law (<MathFormula expression="p = K_{\text{H}} x" display={false} />), at constant temperature, the amount of gas dissolved in a liquid increases with its partial pressure. Modern deep-sea divers breathe air diluted with helium (<MathFormula expression="11.7\%\text{ He}, 56.2\%\text{ N}_2, 32.1\%\text{ O}_2" display={false} />) because helium has very low blood solubility, mitigating both toxic nitrogen narcosis and the bends.
          </p>
        </div>
      </div>
    </div>
  );
}
