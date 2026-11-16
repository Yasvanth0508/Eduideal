"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MathFormula } from "@/components/ui/math-formula";
import {
  Mountain,
  Gauge,
  Activity,
  AlertTriangle,
  RotateCcw,
  Info,
  CheckCircle2,
  ShieldAlert,
  Play,
  Pause,
  ArrowUp,
  ArrowDown,
  Wind,
  ShieldCheck,
  Eye,
  Crosshair,
} from "lucide-react";

// Standard Atmosphere Barometric Formula:
// P = P0 * (1 - 2.25577e-5 * h)^5.2558 (P in atm, h in meters)
export function calcAtmosphericPressureAtm(h: number): number {
  const clamped = Math.max(0, Math.min(10000, h));
  const base = 1 - 2.25577e-5 * clamped;
  if (base <= 0) return 0;
  return Math.pow(base, 5.2558);
}

export function calcAtmosphericPressureKPa(pAtm: number): number {
  return pAtm * 101.325;
}

export function calcAmbientPO2Atm(pAtm: number): number {
  return 0.209 * pAtm;
}

export function calcAmbientPO2KPa(pAtm: number): number {
  return calcAmbientPO2Atm(pAtm) * 101.325;
}

export function calcAmbientPO2mmHg(pAtm: number): number {
  return calcAmbientPO2Atm(pAtm) * 760;
}

interface Landmark {
  id: string;
  name: string;
  altitudeMeters: number;
  altitudeFeet: number;
  pAtm: number;
  pO2Atm: number;
  category: "Sea Level" | "Moderate Altitude" | "High Altitude" | "Extreme Altitude";
  description: string;
}

const LANDMARKS: Landmark[] = [
  {
    id: "sea-level",
    name: "Sea Level",
    altitudeMeters: 0,
    altitudeFeet: 0,
    pAtm: 1.0,
    pO2Atm: 0.209,
    category: "Sea Level",
    description: "Standard atmospheric pressure (1.00 atm / 101.3 kPa). High alveolar pO2 driving gradient solvates optimal oxygen into blood hemoglobin.",
  },
  {
    id: "shimla",
    name: "Shimla / Boulder",
    altitudeMeters: 2200,
    altitudeFeet: 7218,
    pAtm: 0.768,
    pO2Atm: 0.161,
    category: "Moderate Altitude",
    description: "Mild reduction in atmospheric pressure (0.77 atm). Minor hyperventilation and slight pulse increase maintain full oxygen saturation.",
  },
  {
    id: "everest-base",
    name: "Everest Base Camp",
    altitudeMeters: 5364,
    altitudeFeet: 17598,
    pAtm: 0.505,
    pO2Atm: 0.106,
    category: "High Altitude",
    description: "Atmospheric pressure is roughly half of sea level (0.51 atm / 51.2 kPa). Marked reduction in oxygen driving gradient; causes fatigue and rapid breathing.",
  },
  {
    id: "everest-summit",
    name: "Everest Summit",
    altitudeMeters: 8848,
    altitudeFeet: 29029,
    pAtm: 0.31,
    pO2Atm: 0.065,
    category: "Extreme Altitude",
    description: "Severe anoxia zone (Death Zone). Atmospheric pressure is only 0.31 atm (31.4 kPa). Driving gradient is insufficient to sustain consciousness without supplemental O2.",
  },
];

export function AltitudeAnoxiaSimulation3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Simulation State
  const [altitude, setAltitude] = useState<number>(0);
  const [supplementalO2, setSupplementalO2] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isEmergencyActive, setIsEmergencyActive] = useState<boolean>(false);
  const [emergencyStep, setEmergencyStep] = useState<number>(0);
  const [cameraFollow, setCameraFollow] = useState<boolean>(true);

  // References for live 3D animation synchronization without re-rendering WebGL
  const animStateRef = useRef({
    altitude: 0,
    targetAltitude: 0,
    supplementalO2: false,
    isPlaying: false,
    isEmergencyActive: false,
    emergencyStep: 0,
    cameraFollow: true,
  });

  // Keep animStateRef up to date with React state
  useEffect(() => {
    animStateRef.current.altitude = altitude;
    animStateRef.current.targetAltitude = altitude;
    animStateRef.current.supplementalO2 = supplementalO2;
    animStateRef.current.isPlaying = isPlaying;
    animStateRef.current.isEmergencyActive = isEmergencyActive;
    animStateRef.current.emergencyStep = emergencyStep;
    animStateRef.current.cameraFollow = cameraFollow;
  }, [altitude, supplementalO2, isPlaying, isEmergencyActive, emergencyStep, cameraFollow]);

  // Scientific values derived from standard atmosphere model
  const pAtm = calcAtmosphericPressureAtm(altitude);
  const pKPa = calcAtmosphericPressureKPa(pAtm);
  const ambientPO2Atm = calcAmbientPO2Atm(pAtm);
  const ambientPO2KPa = calcAmbientPO2KPa(pAtm);
  const ambientPO2mmHg = calcAmbientPO2mmHg(pAtm);

  // When supplemental oxygen is used:
  // Ambient atmospheric pressure remains strictly P(h)
  // Inspired oxygen fraction FiO2 inside the mask increases from 0.209 to ~0.68
  // Effective inspired pO2 = FiO2 * P_atm -> boosts back to near sea-level equivalent (~0.21 atm)
  const effectiveFiO2 = supplementalO2 ? Math.min(0.95, 0.209 / Math.max(0.22, pAtm)) : 0.209;
  const effectivePO2Atm = effectiveFiO2 * pAtm;
  const effectivePO2mmHg = effectivePO2Atm * 760;

  // Conceptual Oxygen Availability indicator (percentage of sea-level driving force)
  // Base at sea level (159 mmHg) = 100%. At summit ambient (49 mmHg) ~ 31%.
  const conceptualO2Availability = Math.min(
    100,
    Math.max(20, Math.round((effectivePO2Atm / 0.209) * 100))
  );

  // Climber physiological status determination
  const getClimberStatus = () => {
    if (isEmergencyActive) {
      return {
        label: "Severe Acute Hypoxia • Safe Rest Position",
        colorClass: "bg-red-100 text-red-800 border-red-300",
        badgeBg: "bg-red-600",
        desc: "Severe drop in alveolar oxygen partial pressure eliminated the diffusion gradient into pulmonary capillary blood, causing acute cerebral anoxia and loss of motor balance.",
      };
    }
    if (supplementalO2) {
      return {
        label: "Supplemental Oxygen Active • Normoxic Respiration",
        colorClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
        badgeBg: "bg-emerald-600",
        desc: "Oxygen mask delivers high-fraction O2 (FiO2 ≈ 68%), raising inspired pO2 to 0.21 atm (160 mmHg) despite low 0.31 atm ambient barometric pressure.",
      };
    }
    if (altitude < 2000) {
      return {
        label: "Normal Respiration • High Driving Gradient",
        colorClass: "bg-blue-100 text-blue-800 border-blue-300",
        badgeBg: "bg-blue-600",
        desc: "Ambient barometric pressure and pO2 are ample. Henry's law driving gradient drives full hemoglobin oxygenation with effortless breathing.",
      };
    }
    if (altitude < 5000) {
      return {
        label: "Mild Acclimatization • Compensatory Breathing",
        colorClass: "bg-amber-100 text-amber-800 border-amber-300",
        badgeBg: "bg-amber-600",
        desc: "Moderately reduced pO2 reduces dissolved oxygen in blood. Peripheral chemoreceptors stimulate faster breathing rate to maintain arterial oxygen.",
      };
    }
    if (altitude < 7500) {
      return {
        label: "Hypoxia Threshold • Significant Fatigue",
        colorClass: "bg-orange-100 text-orange-800 border-orange-300",
        badgeBg: "bg-orange-600",
        desc: "Barometric pressure is ~0.50 atm. Oxygen partial pressure is halved. Climber experiences heavy shortness of breath, slowed pace, and persistent fatigue.",
      };
    }
    return {
      label: "Extreme Anoxia Zone (Death Zone) • Critical Risk",
      colorClass: "bg-rose-100 text-rose-800 border-rose-300",
      badgeBg: "bg-rose-600",
      desc: "pO2 is < 0.07 atm (< 52 mmHg). Pulmonary diffusion gradient is nearly collapsed. Without supplemental oxygen, arterial blood cannot support sustained exertion.",
    };
  };

  const climberStatus = getClimberStatus();

  // Handlers for student controls
  const handleSelectLandmark = (landmarkAlt: number) => {
    setIsEmergencyActive(false);
    setEmergencyStep(0);
    setAltitude(landmarkAlt);
  };

  const handleStepClimb = (delta: number) => {
    setIsEmergencyActive(false);
    setEmergencyStep(0);
    setAltitude((prev) => Math.min(8848, Math.max(0, prev + delta)));
  };

  const handleTogglePlay = () => {
    setIsEmergencyActive(false);
    setEmergencyStep(0);
    setIsPlaying((prev) => !prev);
  };

  const handleToggleSupplementalO2 = () => {
    setSupplementalO2((prev) => !prev);
    if (isEmergencyActive) {
      // Supplemental oxygen helps climber recover from emergency collapse
      setIsEmergencyActive(false);
      setEmergencyStep(0);
    }
  };

  const handleSimulateEmergency = () => {
    // Bring altitude to extreme level if not already high
    if (altitude < 6000) {
      setAltitude(8200);
    }
    setSupplementalO2(false);
    setIsPlaying(false);
    setIsEmergencyActive(true);
    setEmergencyStep(1);
  };

  const handleRecoverFromEmergency = () => {
    setIsEmergencyActive(false);
    setEmergencyStep(0);
  };

  const handleReset = () => {
    setAltitude(0);
    setSupplementalO2(false);
    setIsPlaying(false);
    setIsEmergencyActive(false);
    setEmergencyStep(0);
  };

  // -------------------------------------------------------------
  // THREE.JS 3D SCENE LIFECYCLE
  // -------------------------------------------------------------
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#93C5FD"); // Initial sky blue

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.2, 3000);
    camera.position.set(-20, 15, 35);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 3.5;
    controls.maxDistance = 120;
    controls.maxPolarAngle = Math.PI / 2 - 0.02;

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.3);
    sunLight.position.set(40, 80, 50);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 250;
    const d = 50;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    // Subtle blue fill light reflecting off snow
    const snowReflectionLight = new THREE.DirectionalLight(0xdbeafe, 0.45);
    snowReflectionLight.position.set(-30, 20, -30);
    scene.add(snowReflectionLight);

    // Dynamic Fog
    const fog = new THREE.FogExp2(0xbfdbfe, 0.007);
    scene.fog = fog;

    // -------------------------------------------------------------
    // 3. 3D Himalayan Terrain & Everest Climbing Route
    // -------------------------------------------------------------
    const mountainGroup = new THREE.Group();
    scene.add(mountainGroup);

    // Key route points from Sea Level valley (0m) to Summit (8848m)
    // Parametrized curve along mountain ridges and snow shelves
    const routeWaypoints = [
      new THREE.Vector3(-36, 0.8, 28),   // Sea level base valley
      new THREE.Vector3(-26, 4.5, 20),   // Lower pine/rock trail (1000m)
      new THREE.Vector3(-18, 9.0, 14),   // Shimla / Alpine ridge (2200m)
      new THREE.Vector3(-10, 14.2, 9),   // Khumbu approach shelf (3800m)
      new THREE.Vector3(-2, 19.5, 3),    // Everest Base Camp plateau (5364m)
      new THREE.Vector3(5, 25.0, -2),    // Lhotse ice face traverse (7100m)
      new THREE.Vector3(12, 30.5, -7),   // South Col high ridge (7900m)
      new THREE.Vector3(17, 34.2, -10),  // Hillary step rock crest (8700m)
      new THREE.Vector3(20, 36.5, -12),  // Mount Everest Peak Horn (8848m)
    ];

    const routeCurve = new THREE.CatmullRomCurve3(routeWaypoints, false, "catmullrom", 0.4);

    // Visible climbing route trail on the snow
    const routePoints = routeCurve.getPoints(150);
    const routeGeometry = new THREE.BufferGeometry().setFromPoints(routePoints);
    const routeMaterial = new THREE.LineDashedMaterial({
      color: 0xef4444,
      dashSize: 0.8,
      gapSize: 0.4,
      linewidth: 2,
    });
    const routeLine = new THREE.Line(routeGeometry, routeMaterial);
    routeLine.computeLineDistances();
    routeLine.position.y += 0.08; // slightly above terrain
    mountainGroup.add(routeLine);

    // Materials for Mountain
    const snowMaterial = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.85,
      metalness: 0.05,
      flatShading: true,
    });

    const rockMaterial = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.95,
      metalness: 0.1,
      flatShading: true,
    });

    const iceMaterial = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      roughness: 0.25,
      metalness: 0.35,
      transparent: true,
      opacity: 0.85,
      flatShading: true,
    });

    // 3a. Everest Main Pyramid Peak
    const peakGeom = new THREE.ConeGeometry(24, 40, 6);
    // Perturb vertices to make realistic jagged ridges
    const posAttr = peakGeom.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      if (y < 18) {
        const noise = Math.sin(posAttr.getX(i) * 0.8) * Math.cos(posAttr.getZ(i) * 0.8) * 2.2;
        posAttr.setX(i, posAttr.getX(i) + noise);
        posAttr.setZ(i, posAttr.getZ(i) + noise * 0.8);
      }
    }
    peakGeom.computeVertexNormals();
    const peakMesh = new THREE.Mesh(peakGeom, snowMaterial);
    peakMesh.position.set(22, 19, -15);
    peakMesh.receiveShadow = true;
    peakMesh.castShadow = true;
    mountainGroup.add(peakMesh);

    // Dark rock strata bands across Everest North Face
    const rockBandGeom = new THREE.CylinderGeometry(15, 19, 5, 6);
    const rockBand = new THREE.Mesh(rockBandGeom, rockMaterial);
    rockBand.position.set(22, 23, -15);
    rockBand.receiveShadow = true;
    mountainGroup.add(rockBand);

    // 3b. Surrounding Ridges and Peaks (Lhotse, Nuptse, Pumori background)
    const backgroundPeak1 = new THREE.Mesh(new THREE.ConeGeometry(20, 32, 5), snowMaterial);
    backgroundPeak1.position.set(-25, 14, -30);
    mountainGroup.add(backgroundPeak1);

    const backgroundPeak2 = new THREE.Mesh(new THREE.ConeGeometry(18, 28, 5), snowMaterial);
    backgroundPeak2.position.set(38, 12, 10);
    mountainGroup.add(backgroundPeak2);

    const backgroundPeak3 = new THREE.Mesh(new THREE.ConeGeometry(26, 35, 6), rockMaterial);
    backgroundPeak3.position.set(-5, 16, -45);
    mountainGroup.add(backgroundPeak3);

    // 3c. Terrain Spine & Mountain Route Platforms (stepping ledges for climber)
    for (let i = 0; i < routeWaypoints.length - 1; i++) {
      const p1 = routeWaypoints[i];
      const p2 = routeWaypoints[i + 1];
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      const dist = p1.distanceTo(p2);

      // Snow shelf ledge
      const shelfGeom = new THREE.BoxGeometry(6.5, 2.5, dist + 2);
      const shelfMesh = new THREE.Mesh(shelfGeom, i % 2 === 0 ? snowMaterial : iceMaterial);
      shelfMesh.position.copy(mid);
      shelfMesh.position.y -= 1.3;
      shelfMesh.lookAt(p2);
      shelfMesh.receiveShadow = true;
      shelfMesh.castShadow = true;
      mountainGroup.add(shelfMesh);

      // Rock outcrops flanking the trail
      const rockOutcrop = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8 + (i % 3) * 0.8), rockMaterial);
      rockOutcrop.position.copy(mid);
      rockOutcrop.position.x += (i % 2 === 0 ? 3.5 : -3.5);
      rockOutcrop.position.y -= 0.3;
      mountainGroup.add(rockOutcrop);
    }

    // 3d. Base Valley Floor (Sea Level)
    const valleyGeom = new THREE.PlaneGeometry(160, 160, 24, 24);
    valleyGeom.rotateX(-Math.PI / 2);
    const valleyMesh = new THREE.Mesh(
      valleyGeom,
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 })
    );
    valleyMesh.position.set(0, 0, 0);
    valleyMesh.receiveShadow = true;
    mountainGroup.add(valleyMesh);

    // Tibetan Prayer Flags at Everest Base Camp (5,364m waypoint #4)
    const bcPoint = routeWaypoints[4];
    const flagPole1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2), rockMaterial);
    flagPole1.position.set(bcPoint.x - 2.5, bcPoint.y + 1.6, bcPoint.z - 1.5);
    mountainGroup.add(flagPole1);

    const flagPole2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2), rockMaterial);
    flagPole2.position.set(bcPoint.x + 2.5, bcPoint.y + 1.6, bcPoint.z + 1.5);
    mountainGroup.add(flagPole2);

    // Colorful flag banners between poles
    const flagColors = [0xef4444, 0x3b82f6, 0xeab308, 0x10b981, 0xffffff];
    for (let f = 0; f < 8; f++) {
      const alpha = f / 7;
      const fx = (bcPoint.x - 2.5) * (1 - alpha) + (bcPoint.x + 2.5) * alpha;
      const fz = (bcPoint.z - 1.5) * (1 - alpha) + (bcPoint.z + 1.5) * alpha;
      const sag = Math.sin(alpha * Math.PI) * 0.4;
      const fy = bcPoint.y + 2.6 - sag;

      const flagMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.4, 0.35),
        new THREE.MeshBasicMaterial({ color: flagColors[f % flagColors.length], side: THREE.DoubleSide })
      );
      flagMesh.position.set(fx, fy, fz);
      flagMesh.rotation.y = Math.PI / 4;
      mountainGroup.add(flagMesh);
    }

    // Summit Triangulation Survey Marker & NCERT Landmark Flag at Everest Peak (8,848m)
    const summitPoint = routeWaypoints[routeWaypoints.length - 1];
    const summitPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 2.5),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 })
    );
    summitPole.position.set(summitPoint.x, summitPoint.y + 1.25, summitPoint.z);
    mountainGroup.add(summitPole);

    const summitFlag = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 0.7),
      new THREE.MeshBasicMaterial({ color: 0xc0222e, side: THREE.DoubleSide })
    );
    summitFlag.position.set(summitPoint.x + 0.6, summitPoint.y + 2.1, summitPoint.z);
    mountainGroup.add(summitFlag);

    // -------------------------------------------------------------
    // 4. Moving Atmospheric Clouds & Himalayan Snow Particle System
    // -------------------------------------------------------------
    // Floating clouds
    const cloudsGroup = new THREE.Group();
    scene.add(cloudsGroup);
    const cloudGeom = new THREE.DodecahedronGeometry(4.5, 1);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 1.0,
      transparent: true,
      opacity: 0.55,
      flatShading: true,
    });

    const cloudPuffs: THREE.Mesh[] = [];
    for (let c = 0; c < 12; c++) {
      const puff = new THREE.Mesh(cloudGeom, cloudMat);
      puff.position.set(
        (Math.random() - 0.5) * 90,
        14 + Math.random() * 12,
        (Math.random() - 0.5) * 80
      );
      puff.scale.set(1.4 + Math.random(), 0.5 + Math.random() * 0.4, 1.2 + Math.random());
      cloudsGroup.add(puff);
      cloudPuffs.push(puff);
    }

    // Snow particle system
    const snowCount = 650;
    const snowGeom = new THREE.BufferGeometry();
    const snowPositions = new Float32Array(snowCount * 3);
    const snowVelocities = new Float32Array(snowCount * 3);

    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 70;
      snowPositions[i * 3 + 1] = Math.random() * 45;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 70;

      snowVelocities[i * 3] = -0.05 - Math.random() * 0.12; // blowing with westerly wind
      snowVelocities[i * 3 + 1] = -0.03 - Math.random() * 0.05; // falling
      snowVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.04;
    }
    snowGeom.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3));

    const snowPointsMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.22,
      transparent: true,
      opacity: 0.75,
    });
    const snowPoints = new THREE.Points(snowGeom, snowPointsMat);
    scene.add(snowPoints);

    // -------------------------------------------------------------
    // 5. Procedural 3D Human Mountaineer Character
    // -------------------------------------------------------------
    const climber = new THREE.Group();
    scene.add(climber);

    // Expedition suit materials
    const parkaMaterial = new THREE.MeshStandardMaterial({
      color: 0xef4444, // Bright high-altitude red
      roughness: 0.6,
      metalness: 0.1,
    });

    const parkaDarkMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // Slate reinforcements
      roughness: 0.7,
    });

    const bootMaterial = new THREE.MeshStandardMaterial({
      color: 0xeab308, // Yellow high-altitude boots
      roughness: 0.5,
      metalness: 0.2,
    });

    const faceMaterial = new THREE.MeshStandardMaterial({
      color: 0xd97706, // Weathered skin
      roughness: 0.8,
    });

    const goggleMaterial = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Dark reflective glacier lenses
      roughness: 0.1,
      metalness: 0.9,
    });

    const metalMaterial = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.3,
    });

    // 5a. Pelvis / Hips root
    const hips = new THREE.Group();
    climber.add(hips);
    hips.position.y = 1.05;

    const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.32, 0.35, 8), parkaDarkMaterial);
    pelvisMesh.castShadow = true;
    hips.add(pelvisMesh);

    // 5b. Torso & Down Parka
    const torso = new THREE.Group();
    torso.position.y = 0.25;
    hips.add(torso);

    const chestMesh = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.75, 0.52), parkaMaterial);
    chestMesh.position.y = 0.38;
    chestMesh.castShadow = true;
    torso.add(chestMesh);

    // Parka front zipper and harness straps
    const harness = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.4, 0.54), parkaDarkMaterial);
    harness.position.y = 0.22;
    torso.add(harness);

    // 5c. Head, Hood & Glacier Goggles
    const neck = new THREE.Group();
    neck.position.y = 0.8;
    torso.add(neck);

    const hoodMesh = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 12), parkaMaterial);
    hoodMesh.position.y = 0.28;
    hoodMesh.castShadow = true;
    neck.add(hoodMesh);

    const faceMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), faceMaterial);
    faceMesh.position.set(0, 0.26, 0.14);
    neck.add(faceMesh);

    const gogglesMesh = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.14), goggleMaterial);
    gogglesMesh.position.set(0, 0.3, 0.28);
    neck.add(gogglesMesh);

    // 5d. High-Altitude Oxygen Mask & Regulator
    const oxygenMaskGroup = new THREE.Group();
    oxygenMaskGroup.position.set(0, 0.18, 0.28);
    neck.add(oxygenMaskGroup);

    const maskMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.18, 0.2, 8),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.5 })
    );
    maskMesh.rotation.x = Math.PI / 4;
    oxygenMaskGroup.add(maskMesh);

    // Exhalation valve
    const valveMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 8), metalMaterial);
    valveMesh.rotation.z = Math.PI / 2;
    valveMesh.position.set(0.12, 0, 0.04);
    oxygenMaskGroup.add(valveMesh);

    // Corrugated O2 supply tube leading from mask to backpack
    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.05, 0.08),
      new THREE.Vector3(-0.16, -0.22, 0.02),
      new THREE.Vector3(-0.25, -0.45, -0.22),
    ]);
    const hoseMesh = new THREE.Mesh(
      new THREE.TubeGeometry(hoseCurve, 16, 0.035, 8, false),
      new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.5 }) // Green medical O2 hose
    );
    oxygenMaskGroup.add(hoseMesh);

    // 5e. Mountaineering Backpack & Oxygen Cylinders
    const backpack = new THREE.Group();
    backpack.position.set(0, 0.38, -0.36);
    torso.add(backpack);

    const packBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.85, 0.42), parkaDarkMaterial);
    packBody.castShadow = true;
    backpack.add(packBody);

    // Dual lightweight aluminum/carbon fiber oxygen cylinders on backpack
    const cylinderMaterial = new THREE.MeshStandardMaterial({
      color: 0x10b981, // Medical Green O2
      metalness: 0.85,
      roughness: 0.25,
    });

    const o2CylinderLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.65, 10), cylinderMaterial);
    o2CylinderLeft.position.set(-0.24, 0.05, -0.16);
    backpack.add(o2CylinderLeft);

    const o2CylinderRight = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.65, 10), cylinderMaterial);
    o2CylinderRight.position.set(0.24, 0.05, -0.16);
    backpack.add(o2CylinderRight);

    // Regulator gauge on cylinder
    const regGauge = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 8), metalMaterial);
    regGauge.position.set(-0.24, 0.4, -0.16);
    backpack.add(regGauge);

    // 5f. Legs & Boots (Left & Right)
    // Left Leg
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.24, -0.15, 0);
    hips.add(leftLeg);

    const leftThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.55, 8), parkaMaterial);
    leftThigh.position.y = -0.28;
    leftThigh.castShadow = true;
    leftLeg.add(leftThigh);

    const leftKnee = new THREE.Group();
    leftKnee.position.y = -0.55;
    leftLeg.add(leftKnee);

    const leftShin = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.52, 8), parkaDarkMaterial);
    leftShin.position.y = -0.26;
    leftShin.castShadow = true;
    leftKnee.add(leftShin);

    const leftBoot = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.2, 0.42), bootMaterial);
    leftBoot.position.set(0, -0.52, 0.08);
    leftBoot.castShadow = true;
    leftKnee.add(leftBoot);

    // Right Leg
    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.24, -0.15, 0);
    hips.add(rightLeg);

    const rightThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.55, 8), parkaMaterial);
    rightThigh.position.y = -0.28;
    rightThigh.castShadow = true;
    rightLeg.add(rightThigh);

    const rightKnee = new THREE.Group();
    rightKnee.position.y = -0.55;
    rightLeg.add(rightKnee);

    const rightShin = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.52, 8), parkaDarkMaterial);
    rightShin.position.y = -0.26;
    rightShin.castShadow = true;
    rightKnee.add(rightShin);

    const rightBoot = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.2, 0.42), bootMaterial);
    rightBoot.position.set(0, -0.52, 0.08);
    rightBoot.castShadow = true;
    rightKnee.add(rightBoot);

    // 5g. Arms, Gloves & Trekking Poles (Left & Right)
    // Left Arm
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.46, 0.65, 0);
    torso.add(leftArm);

    const leftUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.48, 8), parkaMaterial);
    leftUpperArm.position.y = -0.24;
    leftUpperArm.castShadow = true;
    leftArm.add(leftUpperArm);

    const leftElbow = new THREE.Group();
    leftElbow.position.y = -0.48;
    leftArm.add(leftElbow);

    const leftForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.45, 8), parkaMaterial);
    leftForearm.position.y = -0.22;
    leftForearm.castShadow = true;
    leftElbow.add(leftForearm);

    const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), parkaDarkMaterial);
    leftHand.position.y = -0.45;
    leftElbow.add(leftHand);

    // Left Trekking Pole
    const leftPole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 8), metalMaterial);
    leftPole.position.set(0, -0.3, 0.25);
    leftPole.rotation.x = -Math.PI / 10;
    leftElbow.add(leftPole);

    // Right Arm
    const rightArm = new THREE.Group();
    rightArm.position.set(0.46, 0.65, 0);
    torso.add(rightArm);

    const rightUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.48, 8), parkaMaterial);
    rightUpperArm.position.y = -0.24;
    rightUpperArm.castShadow = true;
    rightArm.add(rightUpperArm);

    const rightElbow = new THREE.Group();
    rightElbow.position.y = -0.48;
    rightArm.add(rightElbow);

    const rightForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.45, 8), parkaMaterial);
    rightForearm.position.y = -0.22;
    rightForearm.castShadow = true;
    rightElbow.add(rightForearm);

    const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), parkaDarkMaterial);
    rightHand.position.y = -0.45;
    rightElbow.add(rightHand);

    // Right Trekking Pole
    const rightPole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 8), metalMaterial);
    rightPole.position.set(0, -0.3, 0.25);
    rightPole.rotation.x = Math.PI / 10;
    rightElbow.add(rightPole);

    // Scale climber suitably in world coordinates
    climber.scale.set(1.1, 1.1, 1.1);

    // -------------------------------------------------------------
    // 6. High-Precision Timing & State Tracker
    // -------------------------------------------------------------
    let lastTime = performance.now();
    let startTime = performance.now();
    let walkPhase = 0;
    let emergencyPhase = 0;
    let currentRenderAlt = animStateRef.current.altitude;

    // -------------------------------------------------------------
    // 7. Render Loop
    // -------------------------------------------------------------
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const now = performance.now();
      const delta = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      const time = (now - startTime) / 1000;
      const state = animStateRef.current;

      // Handle Auto-Climb Play Mode
      if (state.isPlaying && !state.isEmergencyActive) {
        setAltitude((prev) => {
          const next = prev + 180 * delta;
          if (next >= 8848) {
            setIsPlaying(false);
            return 8848;
          }
          return next;
        });
      }

      // Smooth altitude interpolation for 3D mesh
      const targetAlt = state.altitude;
      const altLerpSpeed = 4.0 * delta;
      currentRenderAlt += (targetAlt - currentRenderAlt) * Math.min(1.0, altLerpSpeed);

      // Normalized route progression [0, 1]
      const t = Math.max(0, Math.min(1, currentRenderAlt / 8848));
      const climberPos = routeCurve.getPointAt(t);
      const climberTangent = routeCurve.getTangentAt(t);

      climber.position.copy(climberPos);

      // Align climber facing forward along the climbing route
      const lookTarget = climberPos.clone().add(climberTangent);
      climber.lookAt(lookTarget);

      // Oxygen mask visibility
      oxygenMaskGroup.visible = state.supplementalO2;

      // Dynamic Sky & Fog Color shifting with Altitude
      // Low altitude: bright sky blue; Summit: deep troposphere dark navy/indigo
      const skyFactor = t;
      const lowSky = new THREE.Color(0x93c5fd); // Light blue
      const midSky = new THREE.Color(0x2563eb); // Rich alpine azure
      const summitSky = new THREE.Color(0x0f172a); // Deep near-space navy

      let currentSky: THREE.Color;
      if (skyFactor < 0.5) {
        currentSky = lowSky.clone().lerp(midSky, skyFactor * 2);
      } else {
        currentSky = midSky.clone().lerp(summitSky, (skyFactor - 0.5) * 2);
      }
      scene.background = currentSky;
      if (scene.fog) scene.fog.color = currentSky;

      // -----------------------------------------------------------
      // 8. Climber Skeletal Animation Kinematics
      // -----------------------------------------------------------
      const isMoving = Math.abs(targetAlt - currentRenderAlt) > 15 || state.isPlaying;

      if (state.isEmergencyActive) {
        // High-Altitude Emergency Collapse / Safe Snow Rest Animation
        emergencyPhase += delta * 1.8;
        const progress = Math.min(1.0, emergencyPhase);

        // Step 1: Wobble and lean heavily
        // Step 2: Drop to knees safely
        // Step 3: Settle onto snow shelf in safe recovery position
        hips.position.y = 1.05 - progress * 0.72; // safely lower hips to snow
        climber.rotation.z = Math.sin(time * 3) * 0.12 * (1 - progress); // initial loss of balance wobble
        torso.rotation.x = 0.4 + progress * 0.45; // forward torso slump
        torso.rotation.z = progress * 0.35; // lateral lean against pack
        neck.rotation.x = 0.35 * progress; // head drooping

        // Buckle legs into seated snow posture
        leftLeg.rotation.x = -0.9 * progress;
        leftKnee.rotation.x = 1.4 * progress;
        rightLeg.rotation.x = 0.6 * progress;
        rightKnee.rotation.x = 1.2 * progress;

        // Poles rest on snow
        leftArm.rotation.x = 0.5 * progress;
        rightArm.rotation.x = 0.3 * progress;
      } else {
        emergencyPhase = 0; // reset emergency phase

        // Determine stride cadence based on altitude and supplemental oxygen
        let walkSpeedMultiplier = 4.2;
        if (!state.supplementalO2) {
          if (currentRenderAlt > 7500) walkSpeedMultiplier = 1.6; // heavy slow drag in Death Zone
          else if (currentRenderAlt > 5000) walkSpeedMultiplier = 2.4; // slowed by hypoxia
          else if (currentRenderAlt > 2200) walkSpeedMultiplier = 3.2;
        }

        if (isMoving) {
          walkPhase += delta * walkSpeedMultiplier;
        } else {
          // Standing resting idle animation
          walkPhase = Math.sin(time * 0.8) * 0.05;
        }

        const legSwing = Math.sin(walkPhase);
        const armSwing = Math.cos(walkPhase);

        // Natural leg walking motion
        leftLeg.rotation.x = legSwing * 0.45;
        leftKnee.rotation.x = Math.max(0, -legSwing * 0.6);
        rightLeg.rotation.x = -legSwing * 0.45;
        rightKnee.rotation.x = Math.max(0, legSwing * 0.6);

        // Arm swing counter-balanced with trekking poles
        leftArm.rotation.x = -armSwing * 0.35;
        leftElbow.rotation.x = -0.3 + Math.abs(armSwing) * 0.25;
        rightArm.rotation.x = armSwing * 0.35;
        rightElbow.rotation.x = -0.3 + Math.abs(legSwing) * 0.25;

        // Torso posture: leans forward on steeper slopes and when fatigued
        const fatigueLean = state.supplementalO2
          ? 0.15
          : 0.15 + (currentRenderAlt / 8848) * 0.35;
        torso.rotation.x = fatigueLean;
        torso.rotation.y = Math.sin(walkPhase) * 0.08;

        // Heavy chest breathing expansion (dyspnea) at high altitudes
        const breathRate = state.supplementalO2 ? 2.5 : 2.5 + (currentRenderAlt / 8848) * 4.5;
        const breathExpansion = 1.0 + Math.sin(time * breathRate) * 0.05;
        chestMesh.scale.set(breathExpansion, 1.0, breathExpansion);

        // Slight pelvic bounce during stride
        hips.position.y = 1.05 + Math.abs(Math.sin(walkPhase)) * 0.06;
      }

      // -----------------------------------------------------------
      // 9. Camera Tracking
      // -----------------------------------------------------------
      if (state.cameraFollow) {
        const targetCamLook = climberPos.clone().add(new THREE.Vector3(0, 1.6, 0));
        controls.target.lerp(targetCamLook, 0.08);

        // Cinematic 3/4 offset following the climber
        const camOffset = state.isEmergencyActive
          ? new THREE.Vector3(-4.5, 3.2, 5.5) // closer zoom for emergency inspection
          : new THREE.Vector3(-9.0, 5.5, 12.0); // standard cinematic mountaineering view

        const desiredCamPos = climberPos.clone().add(camOffset);
        camera.position.lerp(desiredCamPos, 0.05);
      }

      // -----------------------------------------------------------
      // 10. Weather, Snow & Cloud Animation
      // -----------------------------------------------------------
      // Clouds drift across Himalayan ridges
      cloudsGroup.children.forEach((cloud, idx) => {
        cloud.position.x += 0.04 * (idx % 2 === 0 ? 1 : 1.3);
        if (cloud.position.x > 60) cloud.position.x = -60;
      });

      // Snow particle drift
      const positions = snowGeom.attributes.position.array as Float32Array;
      for (let i = 0; i < snowCount; i++) {
        positions[i * 3] += snowVelocities[i * 3];
        positions[i * 3 + 1] += snowVelocities[i * 3 + 1];
        positions[i * 3 + 2] += snowVelocities[i * 3 + 2];

        // Reset snowflake if out of bounds
        if (positions[i * 3 + 1] < 0 || positions[i * 3] < -40) {
          positions[i * 3] = climberPos.x + (Math.random() - 0.2) * 40;
          positions[i * 3 + 1] = climberPos.y + 15 + Math.random() * 10;
          positions[i * 3 + 2] = climberPos.z + (Math.random() - 0.5) * 40;
        }
      }
      snowGeom.attributes.position.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Resize listener
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener("resize", handleResize);

    // -------------------------------------------------------------
    // Cleanup with WebGL Context Disposal to Prevent Leaks
    // -------------------------------------------------------------
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);

      // Force lose WebGL context
      const gl = renderer.getContext();
      if (gl) {
        const loseExt = gl.getExtension("WEBGL_lose_context");
        if (loseExt) loseExt.loseContext();
      }

      renderer.dispose();
      controls.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []); // Run once on mount

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* 1. Header Banner */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Application 3 • High Altitude &amp; Tissue Anoxia
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Barometric Pressure, Oxygen Partial Pressure &amp; 3D Himalayan Climber Simulation
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Demonstrate Henry&apos;s law at high altitudes: as total barometric pressure decreases, oxygen partial pressure (<MathFormula expression="p_{\text{O}_2}" display={false} />) drops, diminishing dissolved oxygen in blood and causing anoxia.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleReset}
            className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            title="Reset to Sea Level"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="px-4 sm:px-6 space-y-5">
        {/* 2. Main 3D Mountain Canvas Viewport */}
        <div className="relative w-full h-[460px] sm:h-[500px] bg-slate-900 rounded-2xl border border-slate-300 overflow-hidden shadow-inner">
          {/* WebGL Canvas Container */}
          <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Canvas Floating HUD Overlay (Top-Left): Current Altitude & Pressure */}
          <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-2 max-w-[280px] sm:max-w-[320px] pointer-events-none">
            <div className="bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-slate-200/80 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Mountain className="w-3.5 h-3.5 text-[#C0222E]" />
                  Mountaineer Altitude:
                </span>
                <span className="font-mono text-xs font-bold text-[#C0222E]">
                  {altitude.toLocaleString()} m ({Math.round(altitude * 3.28084).toLocaleString()} ft)
                </span>
              </div>
              <div className="mt-1 pt-1 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-700 font-mono">
                <span>Barometric P:</span>
                <span className="font-bold">
                  {pAtm.toFixed(3)} atm ({pKPa.toFixed(1)} kPa)
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-700 font-mono">
                <span>Ambient pO2:</span>
                <span className="font-bold text-[#C0222E]">
                  {ambientPO2Atm.toFixed(3)} atm ({ambientPO2mmHg.toFixed(1)} mmHg)
                </span>
              </div>
            </div>

            {/* Supplemental O2 Mode Indicator Badge */}
            <div
              className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 shadow-sm ${
                supplementalO2
                  ? "bg-emerald-50/95 border-emerald-300 text-emerald-800 backdrop-blur-sm"
                  : "bg-amber-50/95 border-amber-300 text-amber-900 backdrop-blur-sm"
              }`}
            >
              {supplementalO2 ? (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>MODE B: Supplemental O2 (Mask Active • FiO2 ≈ 68%)</span>
                </>
              ) : (
                <>
                  <Wind className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>MODE A: Ambient Air Only (No Supplemental O2)</span>
                </>
              )}
            </div>
          </div>

          {/* Canvas Floating HUD Overlay (Top-Right): Magnified Alveolar Oxygen Diffusion Inset */}
          <div className="absolute top-3.5 right-3.5 z-10 hidden sm:flex flex-col gap-1.5 w-60 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200/90 shadow-md text-xs pointer-events-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
              <span className="font-bold text-[10px] uppercase tracking-wider text-slate-700 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-[#C0222E]" />
                Alveolar O2 Diffusion
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                20.9% O2 in dry air
              </span>
            </div>

            {/* Particle Chamber Visualization */}
            <div className="h-14 w-full bg-slate-900 rounded-lg p-1.5 flex flex-wrap gap-1 items-center justify-center overflow-hidden border border-slate-700 relative">
              {/* Alveolar membrane divide */}
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-rose-500/80" title="Capillary Membrane" />

              {/* Red particles = O2, Blue particles = N2 */}
              {Array.from({ length: Math.max(6, Math.round(28 * pAtm)) }).map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i % 5 === 0 ? "bg-rose-500 shadow-xs shadow-rose-500" : "bg-sky-400 opacity-60"
                  }`}
                  title={i % 5 === 0 ? "O2 Molecule (20.9%)" : "N2 Molecule (78.1%)"}
                />
              ))}

              {supplementalO2 && (
                <div className="absolute inset-0 bg-emerald-950/70 flex items-center justify-center p-1 text-[10px] font-bold text-emerald-300 text-center">
                  + High FiO2 Cylinder Stream
                </div>
              )}
            </div>

            <div className="space-y-0.5 text-[11px]">
              <div className="flex justify-between text-slate-600">
                <span>Henry&apos;s Driving Gradient:</span>
                <span className="font-mono font-bold text-slate-900">
                  {supplementalO2 ? "Optimal (160 mmHg)" : `${ambientPO2mmHg.toFixed(0)} mmHg`}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Conceptual O2 Availability:</span>
                <span className="font-mono font-bold text-[#C0222E]">
                  {conceptualO2Availability}%
                </span>
              </div>
            </div>
          </div>

          {/* Canvas Floating HUD Overlay (Bottom-Center / Left): Emergency Alert banner */}
          {isEmergencyActive && (
            <div className="absolute bottom-4 left-4 right-4 z-20 bg-red-600/95 text-white p-3.5 rounded-xl shadow-xl backdrop-blur-md border border-red-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fade-in">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-bold text-sm tracking-wide">
                    SIMULATED HIGH-ALTITUDE ANOXIA EMERGENCY
                  </h4>
                  <p className="text-red-100 text-[11px] leading-relaxed mt-0.5">
                    Severe hypoxia scenario: at {altitude.toLocaleString()} m, barometric pressure is only {pAtm.toFixed(2)} atm. Low partial pressure halts sufficient oxygen dissolution across the alveolar-capillary barrier. Climber has collapsed safely onto the snow shelf.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <button
                  onClick={handleToggleSupplementalO2}
                  className="px-3 py-1.5 bg-white text-red-700 hover:bg-red-50 rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  Apply Supplemental O2
                </button>
                <button
                  onClick={handleRecoverFromEmergency}
                  className="px-3 py-1.5 bg-red-800 hover:bg-red-900 text-white rounded-lg text-xs font-semibold transition-all border border-red-500 cursor-pointer"
                >
                  Stand Up &amp; Resume
                </button>
              </div>
            </div>
          )}

          {/* Quick Camera Reset Pill */}
          <button
            onClick={() => setCameraFollow((prev) => !prev)}
            className="absolute bottom-3 right-3 z-10 px-2.5 py-1.5 bg-black/60 hover:bg-black/80 text-white text-[10px] font-semibold rounded-lg backdrop-blur-sm transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Toggle Automatic Climber Tracking"
          >
            <Crosshair className="w-3.5 h-3.5 text-rose-400" />
            <span>{cameraFollow ? "Camera: Tracking Climber" : "Camera: Free Orbit"}</span>
          </button>
        </div>

        {/* 3. Live Information Panel (Required outside 3D Canvas) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
          {/* Metric 1: Current Altitude */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Current Altitude
            </span>
            <span className="text-base font-extrabold text-slate-900 font-mono block mt-0.5">
              {altitude.toLocaleString()} m
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {Math.round(altitude * 3.28084).toLocaleString()} ft ASL
            </span>
          </div>

          {/* Metric 2: Barometric Pressure */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Barometric Pressure
            </span>
            <span className="text-base font-extrabold text-slate-900 font-mono block mt-0.5">
              {pAtm.toFixed(3)} atm
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {pKPa.toFixed(1)} kPa • {Math.round(pAtm * 760)} mmHg
            </span>
          </div>

          {/* Metric 3: Oxygen Partial Pressure */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Oxygen Partial Pressure
            </span>
            <span className="text-base font-extrabold text-[#C0222E] font-mono block mt-0.5">
              {ambientPO2Atm.toFixed(3)} atm
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {ambientPO2mmHg.toFixed(1)} mmHg ({ambientPO2KPa.toFixed(1)} kPa)
            </span>
          </div>

          {/* Metric 4: Oxygen Fraction in Air */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              O2 Fraction In Air
            </span>
            <span className="text-base font-extrabold text-emerald-700 font-mono block mt-0.5">
              20.9%
            </span>
            <span className="text-[10px] text-slate-500 block">
              Constant in troposphere
            </span>
          </div>

          {/* Metric 5: Climber Status */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl col-span-2 sm:col-span-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Climber Status
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className={`w-2 h-2 rounded-full ${climberStatus.badgeBg}`} />
              <span className="text-[11px] font-bold text-slate-800 line-clamp-1">
                {isEmergencyActive
                  ? "Ataxia / Collapse"
                  : altitude >= 8000
                  ? "Death Zone"
                  : altitude >= 5000
                  ? "Hypoxia Threshold"
                  : altitude >= 2000
                  ? "Acclimatized"
                  : "Optimal Respiration"}
              </span>
            </div>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              {supplementalO2 ? "Protected with O2 Mask" : "Breathing Ambient Air"}
            </span>
          </div>

          {/* Metric 6: Conceptual O2 Availability */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl col-span-2 sm:col-span-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Oxygen Availability
            </span>
            <span className="text-base font-extrabold text-[#C0222E] font-mono block mt-0.5">
              {conceptualO2Availability}%
            </span>
            <span className="text-[10px] text-slate-500 block">
              Educational driving force
            </span>
          </div>
        </div>

        {/* 4. Student Controls (Slider, Steps, Emergency, Supplemental O2, Landmarks) */}
        <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
          {/* 4a. Range Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-[#C0222E]" />
                Direct Altitude Control (0 m to 8,848 m):
              </span>
              <span className="font-mono font-bold text-[#C0222E] text-sm">
                {altitude.toLocaleString()} m ({Math.round(altitude * 3.28084).toLocaleString()} ft)
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="8848"
              step="20"
              value={altitude}
              onChange={(e) => {
                setIsEmergencyActive(false);
                setEmergencyStep(0);
                setAltitude(Number(e.target.value));
              }}
              className="w-full accent-[#C0222E] cursor-pointer h-2.5 bg-slate-200 rounded-lg"
            />

            <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-0.5">
              <span>0 m (Sea Level)</span>
              <span>2,200 m (Shimla)</span>
              <span>5,364 m (Everest Base Camp)</span>
              <span>8,848 m (Summit)</span>
            </div>
          </div>

          {/* 4b. Operational Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-200">
            {/* Step climb & Descend */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleStepClimb(500)}
                disabled={altitude >= 8848}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 disabled:opacity-40 border border-slate-200 text-slate-800 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5 text-[#C0222E]" />
                <span>Climb (+500m)</span>
              </button>

              <button
                onClick={() => handleStepClimb(-500)}
                disabled={altitude <= 0}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 disabled:opacity-40 border border-slate-200 text-slate-800 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5 text-blue-600" />
                <span>Descend (-500m)</span>
              </button>

              <button
                onClick={handleTogglePlay}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-amber-600" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Auto Climb</span>
                  </>
                )}
              </button>
            </div>

            {/* Supplemental Oxygen Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleSupplementalO2}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  supplementalO2
                    ? "bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700"
                    : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Supplemental O2: {supplementalO2 ? "ON (Equipped)" : "OFF"}</span>
              </button>

              {/* Emergency Scenario Trigger */}
              <button
                onClick={handleSimulateEmergency}
                className="px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-[#C0222E] border border-red-200 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-[#C0222E]" />
                <span>Simulate High-Altitude Emergency</span>
              </button>
            </div>
          </div>

          {/* 4c. Selectable Landmark Buttons */}
          <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">
              Selectable Mountain Landmarks:
            </span>
            {LANDMARKS.map((lm) => {
              const isSelected = Math.abs(altitude - lm.altitudeMeters) < 30;
              return (
                <button
                  key={lm.id}
                  onClick={() => handleSelectLandmark(lm.altitudeMeters)}
                  className={`px-3 py-1.5 text-xs rounded-lg border transition-all cursor-pointer font-medium ${
                    isSelected
                      ? "bg-[#C0222E] text-white border-[#C0222E] font-bold shadow-xs"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {lm.name} ({lm.altitudeMeters.toLocaleString()}m)
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Scientific Comparison: Mode A (Ambient Air) vs Mode B (Supplemental Oxygen) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mode A Card */}
          <div
            className={`p-4 rounded-xl border transition-all ${
              !supplementalO2
                ? "bg-white border-[#C0222E]/40 ring-1 ring-[#C0222E]/20 shadow-xs"
                : "bg-slate-50/70 border-slate-200 text-slate-600"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                MODE A – Without Supplemental Oxygen
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              The mountaineer inspires natural ambient tropospheric air. Dry air maintains constant{" "}
              <strong>20.9% oxygen</strong>. However, because ambient barometric pressure decreases from{" "}
              <MathFormula expression="1.00\text{ atm}" display={false} /> to{" "}
              <MathFormula expression="0.31\text{ atm}" display={false} /> at the summit, Dalton&apos;s Law dictates that:
            </p>
            <div className="my-2 p-2 bg-slate-50 border border-slate-200 rounded-lg text-center font-mono text-xs">
              <MathFormula
                expression="p_{\text{O}_2} = 0.209 \times P_{\text{total}} = 0.209 \times 0.31\text{ atm} = 0.065\text{ atm} \quad (49.3\text{ mmHg})"
                display={false}
              />
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              By Henry&apos;s law (<MathFormula expression="p = K_{\text{H}} \cdot x" display={false} />), the diminished partial pressure removes the driving force across the alveolar membrane, starving arterial hemoglobin and triggering severe weakness and anoxia.
            </p>
          </div>

          {/* Mode B Card */}
          <div
            className={`p-4 rounded-xl border transition-all ${
              supplementalO2
                ? "bg-white border-emerald-500/40 ring-1 ring-emerald-500/20 shadow-xs"
                : "bg-slate-50/70 border-slate-200 text-slate-600"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                MODE B – With Supplemental Oxygen (Mask &amp; Cylinder)
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              The mountaineer breathes gas enriched by an oxygen cylinder and regulator. The oxygen fraction inside the mask (<MathFormula expression="F_{\text{i}}\text{O}_2" display={false} />) increases from 20.9% to ~68%.
            </p>
            <div className="my-2 p-2 bg-emerald-50/50 border border-emerald-200 rounded-lg text-center font-mono text-xs text-emerald-950">
              <MathFormula
                expression="p_{\text{O}_2,\text{inspired}} = 0.68 \times 0.31\text{ atm} \approx 0.21\text{ atm} \quad (160\text{ mmHg})"
                display={false}
              />
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              <strong>Crucial NCERT Distinction:</strong> Supplemental oxygen does <em>not</em> change or restore atmospheric pressure (<MathFormula expression="P_{\text{amb}} = 0.31\text{ atm}" display={false} /> remains low). Instead, raising the oxygen fraction elevates <MathFormula expression="p_{\text{O}_2}" display={false} /> back to sea-level equivalent, restoring the Henry&apos;s law diffusion gradient into blood!
            </p>
          </div>
        </div>

        {/* 6. Standard Atmosphere Pressure Model & Educational Explanation */}
        <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2.5 text-xs text-slate-700 leading-relaxed">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#C0222E] shrink-0" />
            <span className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
              Standard-Atmosphere Scientific Model &amp; NCERT Principles
            </span>
          </div>

          <p>
            Rather than assuming an oversimplified linear drop in pressure, this simulation computes barometric pressure using the standard-atmosphere tropospheric approximation:
          </p>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-center font-mono text-xs overflow-x-auto">
            <MathFormula
              expression="P = P_0 \left(1 - 2.25577 \times 10^{-5} \cdot h\right)^{5.2558} \quad \text{and} \quad p_{\text{O}_2} = 0.209 \times P"
              display={true}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[11px]">
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <strong className="text-slate-900 block mb-1">Constant Gas Proportion:</strong>
              Air remains composed of approximately 20.9% oxygen, 78.1% nitrogen, and 0.9% argon at all altitudes within the troposphere. The molecular ratio does not change.
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <strong className="text-slate-900 block mb-1">Henry&apos;s Law Diffusion Gradient:</strong>
              Because <MathFormula expression="p = K_{\text{H}} \cdot x" display={false} />, the rate of gas dissolution is directly proportional to partial pressure. When <MathFormula expression="p_{\text{O}_2}" display={false} /> drops from 159 mmHg to 49 mmHg, the chemical driving force into blood collapses, resulting in tissue <strong>anoxia</strong>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
