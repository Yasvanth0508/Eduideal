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
  Sparkles,
  Sliders,
  CheckCircle2,
  AlertCircle,
  Unlock,
  Lock,
  ArrowRight,
  Info,
  Layers,
  Activity,
  Flame,
} from "lucide-react";

export type MachinePhase =
  | "BOTTLE_ENTERING"
  | "CHAMBER_SEALING"
  | "CO2_INJECTION"
  | "DISSOLUTION_EQUILIBRIUM"
  | "CHAMBER_OPENING"
  | "BOTTLE_EXITING"
  | "PRESSURE_RELEASE";

export type OperationMode = "standard" | "low_pressure" | "high_pressure" | "release";

interface ConveyorBottle {
  id: number;
  x: number;
  group: THREE.Group;
  liquidMesh: THREE.Mesh;
  particlesGroup: THREE.Group;
  particles: {
    mesh: THREE.Mesh;
    baseY: number;
    vy: number;
    vx: number;
    vz: number;
    isDissolved: boolean;
  }[];
  carbonationLevel: number; // 0 to 1
  isProcessed: boolean;
}

export function SodaBottleSimulation3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Machine & Simulation Controls
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedPressure, setSelectedPressure] = useState<number>(4.2); // atm (1.0 to 6.0)
  const [currentHeadspaceP, setCurrentHeadspaceP] = useState<number>(1.0); // live pressure inside active bottle
  const [machinePhase, setMachinePhase] = useState<MachinePhase>("BOTTLE_ENTERING");
  const machinePhaseRef = useRef<MachinePhase>("BOTTLE_ENTERING");
  const selectedPressureRef = useRef<number>(4.2);
  const isPlayingRef = useRef<boolean>(true);

  const updatePhase = (phase: MachinePhase) => {
    machinePhaseRef.current = phase;
    setMachinePhase(phase);
  };

  useEffect(() => {
    selectedPressureRef.current = selectedPressure;
  }, [selectedPressure]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);
  const [opMode, setOpMode] = useState<OperationMode>("high_pressure");
  const [bottlesProcessedCount, setBottlesProcessedCount] = useState<number>(14);

  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Mechanical Parts Refs
  const chamberDoorRef = useRef<THREE.Mesh | null>(null);
  const nozzleHeadRef = useRef<THREE.Group | null>(null);
  const pipeGasParticlesRef = useRef<THREE.Mesh[]>([]);
  const bottlesRef = useRef<ConveyorBottle[]>([]);

  // Simulation Timing Tracker Refs
  const phaseStartTimeRef = useRef<number>(performance.now());
  const activeBottleIdRef = useRef<number | null>(null);

  // Henry's Law Constants for CO2 in water at 298 K (25°C):
  // KH = 1.67 kbar = 1670 bar = 1648 atm
  // x = p / KH
  const khAtm = 1648;
  const dissolvedMoleFraction = Number((currentHeadspaceP / khAtm).toPrecision(3));

  // Change operation mode preset
  const handleSelectMode = (mode: OperationMode) => {
    setOpMode(mode);
    if (mode === "low_pressure") {
      setSelectedPressure(1.8);
    } else if (mode === "high_pressure") {
      setSelectedPressure(4.5);
    } else if (mode === "release") {
      setSelectedPressure(1.0);
      setMachinePhase("PRESSURE_RELEASE");
      phaseStartTimeRef.current = performance.now();
    }
  };

  const handleReset = () => {
    setSelectedPressure(4.2);
    setCurrentHeadspaceP(1.0);
    setMachinePhase("BOTTLE_ENTERING");
    setOpMode("high_pressure");
    setIsPlaying(true);
    phaseStartTimeRef.current = performance.now();
  };

  // Build 3D Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    // Slightly elevated front industrial perspective
    camera.position.set(0, 1.9, 5.8);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3.5;
    controls.maxDistance = 10;
    controls.maxPolarAngle = Math.PI / 2; // prevent going under floor
    controlsRef.current = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight1.position.set(5, 10, 7);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x94a3b8, 0.6);
    dirLight2.position.set(-5, 4, -4);
    scene.add(dirLight2);

    // Spotlight directly illuminating active chamber
    const chamberSpot = new THREE.SpotLight(0x38bdf8, 1.5, 8, Math.PI / 4, 0.3);
    chamberSpot.position.set(0, 3.2, 0.5);
    chamberSpot.target.position.set(0, 0, 0);
    scene.add(chamberSpot);
    scene.add(chamberSpot.target);

    // =========================================================================
    // 1. CONVEYOR BELT ASSEMBLY
    // =========================================================================
    const conveyorGroup = new THREE.Group();

    // Metallic frame bed
    const frameGeo = new THREE.BoxGeometry(10.5, 0.25, 1.1);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x334155, // slate-700
      metalness: 0.85,
      roughness: 0.3,
    });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.position.y = -0.92;
    conveyorGroup.add(frameMesh);

    // Moving Rubber Belt Top
    const beltGeo = new THREE.BoxGeometry(10.5, 0.06, 0.95);
    const beltMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // slate-800
      roughness: 0.85,
      metalness: 0.1,
    });
    const beltMesh = new THREE.Mesh(beltGeo, beltMat);
    beltMesh.position.y = -0.77;
    conveyorGroup.add(beltMesh);

    // Conveyor Legs / Stands
    for (const legX of [-4.2, -1.8, 1.8, 4.2]) {
      const legGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.2, 16);
      const legMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.4 });
      const legMesh = new THREE.Mesh(legGeo, legMat);
      legMesh.position.set(legX, -1.45, 0);
      conveyorGroup.add(legMesh);

      // Foot plate
      const footGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.05, 16);
      const footMesh = new THREE.Mesh(footGeo, legMat);
      footMesh.position.set(legX, -2.03, 0);
      conveyorGroup.add(footMesh);
    }

    scene.add(conveyorGroup);

    // =========================================================================
    // 2. CENTRAL PRESSURIZATION ENCLOSURE CHAMBER (at x = 0)
    // =========================================================================
    const chamberGroup = new THREE.Group();

    // Steel Structural Columns (4 corner columns)
    const colGeo = new THREE.CylinderGeometry(0.07, 0.07, 2.4, 16);
    const colMat = new THREE.MeshStandardMaterial({ color: 0xc0222e, metalness: 0.5, roughness: 0.3 }); // Learnova brand red columns

    const colOffsets = [
      [-0.8, -0.4],
      [0.8, -0.4],
      [-0.8, 0.4],
      [0.8, 0.4],
    ];
    colOffsets.forEach(([cx, cz]) => {
      const colMesh = new THREE.Mesh(colGeo, colMat);
      colMesh.position.set(cx, 0.35, cz);
      chamberGroup.add(colMesh);
    });

    // Top Header & Bottom Base of Chamber
    const headerGeo = new THREE.BoxGeometry(1.8, 0.25, 1.1);
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.2 });
    const headerMesh = new THREE.Mesh(headerGeo, steelMat);
    headerMesh.position.set(0, 1.5, 0);
    chamberGroup.add(headerMesh);

    // Transparent Safety Glass Inspection Front Shield
    const windowGeo = new THREE.BoxGeometry(1.6, 1.8, 0.04);
    const windowMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.92,
      ior: 1.5,
    });
    const windowMesh = new THREE.Mesh(windowGeo, windowMat);
    windowMesh.position.set(0, 0.45, 0.48);
    chamberGroup.add(windowMesh);

    // Sliding Pneumatic Chamber Door / Shield (descends to seal, rises to unseal)
    const doorGeo = new THREE.BoxGeometry(1.58, 1.5, 0.05);
    const doorMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      transparent: true,
      opacity: 0.65,
      metalness: 0.7,
      roughness: 0.3,
    });
    const doorMesh = new THREE.Mesh(doorGeo, doorMat);
    doorMesh.position.set(0, 2.2, 0); // initial retracted above
    chamberGroup.add(doorMesh);
    chamberDoorRef.current = doorMesh;

    scene.add(chamberGroup);

    // =========================================================================
    // 3. OVERHEAD CO2 INJECTION MACHINE & PNEUMATIC NOZZLE
    // =========================================================================
    const machineGroup = new THREE.Group();

    // High-Pressure Compressor Housing
    const compGeo = new THREE.BoxGeometry(1.4, 0.7, 0.9);
    const compMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // dark slate
      metalness: 0.8,
      roughness: 0.25,
    });
    const compMesh = new THREE.Mesh(compGeo, compMat);
    compMesh.position.set(0, 2.05, 0);
    machineGroup.add(compMesh);

    // CO2 Gas Cylinder / Reservoir on machine top
    const tankGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.9, 24);
    const tankMat = new THREE.MeshStandardMaterial({
      color: 0xc0222e, // red CO2 tank
      metalness: 0.6,
      roughness: 0.3,
    });
    const tankMesh = new THREE.Mesh(tankGeo, tankMat);
    tankMesh.rotation.z = Math.PI / 2;
    tankMesh.position.set(0, 2.58, 0);
    machineGroup.add(tankMesh);

    // Gas Delivery Downpipe (Steel pipe running into chamber)
    const pipeGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.0, 16);
    const pipeMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 });
    const pipeMesh = new THREE.Mesh(pipeGeo, pipeMat);
    pipeMesh.position.set(0, 1.15, 0);
    machineGroup.add(pipeMesh);

    // Pressure Gauge on Pipe
    const gaugeBaseGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.06, 24);
    const gaugeBaseMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.3 }); // bronze/brass gauge
    const gaugeBase = new THREE.Mesh(gaugeBaseGeo, gaugeBaseMat);
    gaugeBase.rotation.x = Math.PI / 2;
    gaugeBase.position.set(0.24, 1.25, 0.08);
    machineGroup.add(gaugeBase);

    // Pneumatic Downward Injection Nozzle Head
    const nozzleGroup = new THREE.Group();
    nozzleGroup.position.set(0, 0.78, 0); // initial up position

    const nozzleCollarGeo = new THREE.CylinderGeometry(0.12, 0.08, 0.22, 24);
    const nozzleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9, roughness: 0.15 });
    const nozzleCollar = new THREE.Mesh(nozzleCollarGeo, nozzleMat);
    nozzleGroup.add(nozzleCollar);

    // Rubber sealing gasket on nozzle tip
    const gasketGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.05, 24);
    const gasketMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 });
    const gasketMesh = new THREE.Mesh(gasketGeo, gasketMat);
    gasketMesh.position.y = -0.12;
    nozzleGroup.add(gasketMesh);

    machineGroup.add(nozzleGroup);
    nozzleHeadRef.current = nozzleGroup;

    scene.add(machineGroup);

    // CO2 Gas Stream Particles inside Pipe (moving down during injection)
    const pipeGasParticles: THREE.Mesh[] = [];
    const gasPartGeo = new THREE.SphereGeometry(0.025, 8, 8);
    const gasPartMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 }); // bright cyan CO2 gas

    for (let i = 0; i < 14; i++) {
      const p = new THREE.Mesh(gasPartGeo, gasPartMat);
      p.position.set((Math.random() - 0.5) * 0.04, 0.7 + Math.random() * 0.9, (Math.random() - 0.5) * 0.04);
      p.visible = false;
      scene.add(p);
      pipeGasParticles.push(p);
    }
    pipeGasParticlesRef.current = pipeGasParticles;

    // =========================================================================
    // 4. MULTIPLE SODA BOTTLES ON THE CONVEYOR
    // Spaced by 1.8 units along x: -3.6, -1.8, 0.0, 1.8, 3.6
    // =========================================================================
    const bottles: ConveyorBottle[] = [];
    const initialPositions = [-3.6, -1.8, 0.0, 1.8, 3.6];

    // Shared Bottle Materials
    const bottleGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.92,
      ior: 1.52,
    });

    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x78350f, // amber cola
      transparent: true,
      opacity: 0.75,
      roughness: 0.12,
      transmission: 0.45,
    });

    const dissolvedPartGeo = new THREE.SphereGeometry(0.022, 8, 8);
    const dissolvedPartMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.2,
      metalness: 0.4,
    });

    initialPositions.forEach((posX, idx) => {
      const bottleGroup = new THREE.Group();
      bottleGroup.position.set(posX, -0.28, 0);

      // Glass Lower Body
      const bBodyGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.55, 24);
      const bBody = new THREE.Mesh(bBodyGeo, bottleGlassMat);
      bottleGroup.add(bBody);

      // Glass Shoulder Cone
      const bShoulderGeo = new THREE.CylinderGeometry(0.1, 0.24, 0.25, 24);
      const bShoulder = new THREE.Mesh(bShoulderGeo, bottleGlassMat);
      bShoulder.position.y = 0.4;
      bottleGroup.add(bShoulder);

      // Glass Neck & Mouth
      const bNeckGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.22, 24);
      const bNeck = new THREE.Mesh(bNeckGeo, bottleGlassMat);
      bNeck.position.y = 0.62;
      bottleGroup.add(bNeck);

      // Inner Liquid (cola)
      const bLiquidGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.52, 24);
      const bLiquid = new THREE.Mesh(bLiquidGeo, liquidMat);
      bLiquid.position.y = -0.02;
      bottleGroup.add(bLiquid);

      // Dissolved & Headspace Particles Group
      const particlesGroup = new THREE.Group();
      const bottleParticles: {
        mesh: THREE.Mesh;
        baseY: number;
        vy: number;
        vx: number;
        vz: number;
        isDissolved: boolean;
      }[] = [];

      // 28 particles per bottle
      const isAlreadyCarbonated = posX > 0;
      for (let i = 0; i < 28; i++) {
        const pMesh = new THREE.Mesh(dissolvedPartGeo, dissolvedPartMat);
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * 0.18;
        const py = -0.25 + Math.random() * 0.45; // inside liquid
        pMesh.position.set(Math.cos(angle) * r, py, Math.sin(angle) * r);

        // Visibility depends on carbonation state
        const initialVisible = isAlreadyCarbonated ? i < 22 : i < 6;
        pMesh.visible = initialVisible;
        particlesGroup.add(pMesh);

        bottleParticles.push({
          mesh: pMesh,
          baseY: -0.25,
          vy: (Math.random() - 0.5) * 0.008,
          vx: (Math.random() - 0.5) * 0.004,
          vz: (Math.random() - 0.5) * 0.004,
          isDissolved: true,
        });
      }
      bottleGroup.add(particlesGroup);

      scene.add(bottleGroup);

      bottles.push({
        id: idx,
        x: posX,
        group: bottleGroup,
        liquidMesh: bLiquid,
        particlesGroup,
        particles: bottleParticles,
        carbonationLevel: isAlreadyCarbonated ? 0.8 : 0.2,
        isProcessed: isAlreadyCarbonated,
      });
    });

    bottlesRef.current = bottles;

    // Floor Grid Plate
    const grid = new THREE.GridHelper(12, 12, 0xe2e8f0, 0xf1f5f9);
    grid.position.y = -2.05;
    scene.add(grid);

    // =========================================================================
    // 5. ANIMATION LOOP & PRODUCTION LINE STATE MACHINE
    // =========================================================================
    let lastTime = performance.now();

    const animate = (now: number) => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      controls.update();

      if (!isPlayingRef.current) {
        renderer.render(scene, camera);
        return;
      }

      const elapsed = (now - phaseStartTimeRef.current) / 1000;

      // Find the bottle closest to the chamber center x = 0
      const activeBottle = bottlesRef.current.find((b) => Math.abs(b.x) < 0.25);

      // State Machine Sequence:
      // BOTTLE_ENTERING (1.6s) -> CHAMBER_SEALING (0.8s) -> CO2_INJECTION (2.5s)
      // -> DISSOLUTION_EQUILIBRIUM (1.5s) -> CHAMBER_OPENING (0.8s) -> BOTTLE_EXITING (1.6s)
      if (machinePhaseRef.current === "BOTTLE_ENTERING") {
        // Move conveyor forward until a bottle reaches exactly x = 0
        const conveyorSpeed = 1.1; // units/sec
        let bottleArrivedAtCenter = false;

        bottlesRef.current.forEach((b) => {
          b.x += conveyorSpeed * dt;
          b.group.position.x = b.x;

          // Recycle off right edge
          if (b.x > 4.6) {
            b.x = -4.4;
            b.group.position.x = b.x;
            b.isProcessed = false;
            b.carbonationLevel = 0.2;
            // reset particle count to low
            b.particles.forEach((p, idx) => {
              p.mesh.visible = idx < 6;
            });
          }

          // Check if arriving at x = 0
          if (Math.abs(b.x) < 0.05 && !b.isProcessed) {
            b.x = 0;
            b.group.position.x = 0;
            bottleArrivedAtCenter = true;
            activeBottleIdRef.current = b.id;
          }
        });

        // Chamber doors open, nozzle retracted up
        if (chamberDoorRef.current) {
          chamberDoorRef.current.position.y += (2.2 - chamberDoorRef.current.position.y) * 0.1;
        }
        if (nozzleHeadRef.current) {
          nozzleHeadRef.current.position.y += (0.78 - nozzleHeadRef.current.position.y) * 0.1;
        }
        setCurrentHeadspaceP(1.0);

        if (bottleArrivedAtCenter || elapsed > 2.0) {
          updatePhase("CHAMBER_SEALING");
          phaseStartTimeRef.current = now;
        }
      } else if (machinePhaseRef.current === "CHAMBER_SEALING") {
        // Chamber door slides down to y = 0.5
        if (chamberDoorRef.current) {
          chamberDoorRef.current.position.y += (0.45 - chamberDoorRef.current.position.y) * 0.15;
        }
        // Nozzle moves down to clamp onto bottle mouth at y = 0.44
        if (nozzleHeadRef.current) {
          nozzleHeadRef.current.position.y += (0.44 - nozzleHeadRef.current.position.y) * 0.15;
        }

        if (elapsed > 0.8) {
          updatePhase("CO2_INJECTION");
          phaseStartTimeRef.current = now;
        }
      } else if (machinePhaseRef.current === "CO2_INJECTION") {
        // Pumping CO2 at high pressure!
        // Pressure rises toward selected target (e.g. 4.2 atm)
        const progress = Math.min(1.0, elapsed / 2.2);
        const liveP = 1.0 + (selectedPressureRef.current - 1.0) * progress;
        setCurrentHeadspaceP(Math.round(liveP * 10) / 10);

        // Animate gas particles rushing through pipe
        pipeGasParticlesRef.current.forEach((gp) => {
          gp.visible = true;
          gp.position.y -= 1.8 * dt;
          if (gp.position.y < 0.4) {
            gp.position.y = 1.6;
          }
        });

        // Gradually reveal more dissolved particles inside active bottle
        if (activeBottle) {
          const targetParticleCount = Math.round(6 + (selectedPressureRef.current / 6.0) * 20 * progress);
          activeBottle.particles.forEach((p, idx) => {
            p.mesh.visible = idx < targetParticleCount;
          });
        }

        if (elapsed > 2.4) {
          updatePhase("DISSOLUTION_EQUILIBRIUM");
          phaseStartTimeRef.current = now;
        }
      } else if (machinePhaseRef.current === "DISSOLUTION_EQUILIBRIUM") {
        // High pressure maintained, dynamic equilibrium reached
        setCurrentHeadspaceP(selectedPressureRef.current);

        // Hide pipe gas stream
        pipeGasParticlesRef.current.forEach((gp) => {
          gp.visible = false;
        });

        // Gentle molecular motion in dissolved phase
        if (activeBottle) {
          activeBottle.particles.forEach((p) => {
            p.mesh.position.y += (Math.random() - 0.5) * 0.003;
            p.mesh.position.x += (Math.random() - 0.5) * 0.003;
          });
        }

        if (elapsed > 1.4) {
          updatePhase("CHAMBER_OPENING");
          phaseStartTimeRef.current = now;
        }
      } else if (machinePhaseRef.current === "CHAMBER_OPENING") {
        // Retract nozzle head up
        if (nozzleHeadRef.current) {
          nozzleHeadRef.current.position.y += (0.78 - nozzleHeadRef.current.position.y) * 0.15;
        }
        // Retract chamber door up
        if (chamberDoorRef.current) {
          chamberDoorRef.current.position.y += (2.2 - chamberDoorRef.current.position.y) * 0.15;
        }

        if (elapsed > 0.8) {
          if (activeBottle) {
            activeBottle.isProcessed = true;
            activeBottle.carbonationLevel = selectedPressureRef.current / 6.0;
          }
          setBottlesProcessedCount((prev) => prev + 1);
          updatePhase("BOTTLE_EXITING");
          phaseStartTimeRef.current = now;
        }
      } else if (machinePhaseRef.current === "BOTTLE_EXITING") {
        // Conveyor moves forward to advance bottles
        const conveyorSpeed = 1.1;
        bottlesRef.current.forEach((b) => {
          b.x += conveyorSpeed * dt;
          b.group.position.x = b.x;

          if (b.x > 4.6) {
            b.x = -4.4;
            b.group.position.x = b.x;
            b.isProcessed = false;
            b.carbonationLevel = 0.2;
            b.particles.forEach((p, idx) => {
              p.mesh.visible = idx < 6;
            });
          }
        });

        if (elapsed > 1.4) {
          updatePhase("BOTTLE_ENTERING");
          phaseStartTimeRef.current = now;
        }
      } else if (machinePhaseRef.current === "PRESSURE_RELEASE") {
        // Special mode: Unsealing / De-capping effect (Effervescence!)
        setCurrentHeadspaceP(1.0);
        if (chamberDoorRef.current) {
          chamberDoorRef.current.position.y = 2.2;
        }
        if (nozzleHeadRef.current) {
          nozzleHeadRef.current.position.y = 0.78;
        }

        // Bubbles rise and escape rapidly to the surface
        if (activeBottle) {
          activeBottle.particles.forEach((p) => {
            p.mesh.position.y += 0.015;
            if (p.mesh.position.y > 0.22) {
              p.mesh.position.y = -0.25 + Math.random() * 0.1;
            }
          });
        }
      }

      renderer.render(scene, camera);
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    // Resize Handler
    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const newWidth = container.clientWidth;
      cameraRef.current.aspect = newWidth / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, height);
    };

    window.addEventListener("resize", handleResize);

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

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs space-y-4">
      {/* Top Header & Production Line Status */}
      <div className="p-5 sm:p-6 pb-3 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Industrial Manufacturing Simulation • Henry&apos;s Law
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Automated Pressurized CO2 Bottling Production Line
          </h3>
          <p className="text-xs text-slate-600">
            Bottles continuously enter an airtight chamber where overhead compressors inject high-pressure CO2, dissolving gas directly into solution.
          </p>
        </div>

        {/* Action Controls & Reset */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
            <span>{isPlaying ? "Pause Line" : "Resume Line"}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title="Reset Production Line"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main 3D Canvas Area */}
      <div className="px-4 sm:px-6 space-y-4">
        <div className="relative w-full h-[380px] bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-inner">
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Floating Live Telemetry HUD */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 pointer-events-none">
            {/* Machine Phase Badge */}
            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-xs shadow-md">
              <span className="text-slate-400 font-sans block text-[9px] font-bold uppercase tracking-wider">
                Active Chamber State
              </span>
              <span className="text-white font-mono font-bold text-xs flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-[#C0222E] animate-ping" />
                {machinePhase.replace(/_/g, " ")}
              </span>
            </div>

            {/* Gauge Reading */}
            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-xs shadow-md">
              <span className="text-slate-400 font-sans block text-[9px] font-bold uppercase tracking-wider">
                Headspace Pressure (p)
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-[#38BDF8] font-mono font-extrabold text-base">
                  {currentHeadspaceP.toFixed(1)}
                </span>
                <span className="text-slate-300 font-mono text-xs">atm</span>
                <span className="text-slate-500 font-mono text-[10px] ml-1">
                  ({Math.round(currentHeadspaceP * 1.013)} bar)
                </span>
              </div>
            </div>

            {/* Dissolved Mole Fraction */}
            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-xs shadow-md">
              <span className="text-slate-400 font-sans block text-[9px] font-bold uppercase tracking-wider">
                Dissolved CO2 (x)
              </span>
              <div className="text-emerald-400 font-mono font-bold text-xs mt-0.5">
                x = {dissolvedMoleFraction} ({Math.round((dissolvedMoleFraction / 0.0025) * 100)}% Saturation)
              </div>
            </div>
          </div>

          {/* Upper Right Production Counter */}
          <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-xs shadow-md pointer-events-none text-right">
            <span className="text-slate-400 font-sans block text-[9px] font-bold uppercase tracking-wider">
              Bottles Carbonated
            </span>
            <span className="text-white font-mono font-bold text-sm">
              {bottlesProcessedCount} units
            </span>
          </div>

          {/* Bottom Right Controls Help */}
          <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded text-[10px] text-slate-400 border border-slate-700 pointer-events-none">
            Drag to Rotate Camera • Scroll to Zoom
          </div>
        </div>

        {/* Interactive Experiment Mode Selectors & Pressure Controls */}
        <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
          {/* Mode Selector Tabs (Modes A, B, C) */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              Industrial Experiment Modes:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* Mode A */}
              <button
                type="button"
                onClick={() => handleSelectMode("low_pressure")}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  opMode === "low_pressure"
                    ? "bg-white border-[#C0222E] ring-1 ring-[#C0222E] shadow-2xs"
                    : "bg-white/70 border-slate-200 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C0222E]">
                    Mode A
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">1.8 atm</span>
                </div>
                <span className="text-xs font-bold text-slate-900 block mt-0.5">
                  Low Pressure Injection
                </span>
                <span className="text-[11px] text-slate-600 block leading-tight mt-0.5">
                  Fewer CO2 particles dissolve; comparatively light carbonation.
                </span>
              </button>

              {/* Mode B */}
              <button
                type="button"
                onClick={() => handleSelectMode("high_pressure")}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  opMode === "high_pressure"
                    ? "bg-white border-[#C0222E] ring-1 ring-[#C0222E] shadow-2xs"
                    : "bg-white/70 border-slate-200 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C0222E]">
                    Mode B (Standard)
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">4.5 atm</span>
                </div>
                <span className="text-xs font-bold text-slate-900 block mt-0.5">
                  High Pressure Packaging
                </span>
                <span className="text-[11px] text-slate-600 block leading-tight mt-0.5">
                  High CO2 partial pressure forces high mole fraction into solution.
                </span>
              </button>

              {/* Mode C */}
              <button
                type="button"
                onClick={() => handleSelectMode("release")}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  opMode === "release"
                    ? "bg-white border-[#C0222E] ring-1 ring-[#C0222E] shadow-2xs"
                    : "bg-white/70 border-slate-200 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    Mode C
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">1.0 atm</span>
                </div>
                <span className="text-xs font-bold text-slate-900 block mt-0.5">
                  Pressure Release (Effervescence)
                </span>
                <span className="text-[11px] text-slate-600 block leading-tight mt-0.5">
                  Simulates opening cap: sudden pressure drop triggers vigorous fizzing!
                </span>
              </button>
            </div>
          </div>

          {/* Stepper Slider for Exact Pressure */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-[#C0222E]" />
                Compressor Delivery Pressure (p):
              </span>
              <span className="font-mono font-bold text-[#C0222E] text-sm">
                {selectedPressure.toFixed(1)} atm ({Math.round(selectedPressure * 1.013)} bar)
              </span>
            </div>

            <input
              type="range"
              min="1.0"
              max="6.0"
              step="0.1"
              value={selectedPressure}
              onChange={(e) => {
                setSelectedPressure(parseFloat(e.target.value));
                setOpMode("standard");
              }}
              className="w-full accent-[#C0222E] cursor-pointer h-2 bg-slate-200 rounded-lg"
            />

            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>1.0 atm (Atmospheric)</span>
              <span>3.0 atm (Medium)</span>
              <span>4.5 atm (NCERT Commercial Standard)</span>
              <span>6.0 atm (Extreme)</span>
            </div>
          </div>
        </div>

        {/* Real-Time Henry's Law Mathematical Card */}
        <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Henry&apos;s Law Quantitative Balance
            </span>
            <span className="text-[10px] bg-red-50 text-[#C0222E] font-bold px-2 py-0.5 rounded border border-red-200 font-mono">
              p = KH × x
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">
                Applied Partial Pressure
              </span>
              <span className="font-mono text-base font-bold text-slate-900 block mt-0.5">
                p = {currentHeadspaceP.toFixed(1)} atm
              </span>
              <span className="text-[10px] text-slate-500">Compressor injection state</span>
            </div>

            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">
                Henry&apos;s Constant (CO2, 298 K)
              </span>
              <span className="font-mono text-base font-bold text-slate-900 block mt-0.5">
                KH = 1.67 kbar
              </span>
              <span className="text-[10px] text-slate-500">1,648 atm in water</span>
            </div>

            <div className="p-2.5 bg-sky-50 rounded-lg border border-sky-200">
              <span className="text-[10px] font-bold uppercase text-sky-800 block">
                Dissolved Mole Fraction
              </span>
              <span className="font-mono text-base font-bold text-sky-950 block mt-0.5">
                x = {dissolvedMoleFraction}
              </span>
              <span className="text-[10px] text-sky-700">Calculated: x = p / KH</span>
            </div>
          </div>
        </div>

        {/* Scientific Explanation Panel as requested */}
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs leading-relaxed mb-6">
          <span className="font-bold uppercase tracking-wider text-[11px] text-[#C0222E] block">
            Application of Henry&apos;s Law – Carbonated Drinks
          </span>
          <p className="text-slate-800 font-semibold text-sm">
            To increase the solubility of <MathFormula expression="\text{CO}_2" display={false} /> in soft drinks and soda water, the bottle is sealed under high pressure.
          </p>
          <p className="text-slate-700">
            At higher <MathFormula expression="\text{CO}_2" display={false} /> partial pressure, more <MathFormula expression="\text{CO}_2" display={false} /> dissolves in the liquid in accordance with Henry&apos;s law (<MathFormula expression="p = K_{\text{H}} \cdot x" display={false} />).
            When the bottle is opened, pressure decreases abruptly to atmospheric pressure (<MathFormula expression="1.0\text{ atm}" display={false} />) and dissolved <MathFormula expression="\text{CO}_2" display={false} /> escapes as rising effervescent bubbles.
          </p>
          <div className="p-2.5 bg-white rounded-lg border border-slate-200 font-bold text-[#C0222E] text-xs">
            KEY CONCEPT: Higher <MathFormula expression="\text{CO}_2" display={false} /> partial pressure → Higher dissolved <MathFormula expression="\text{CO}_2" display={false} /> concentration at constant temperature.
          </div>
        </div>
      </div>
    </div>
  );
}
