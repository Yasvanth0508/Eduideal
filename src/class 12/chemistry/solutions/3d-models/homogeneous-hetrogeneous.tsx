"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  SolutionsModelShell,
  disposeObject,
  useCameraControls,
} from "./model-ui";

type MixtureMode = "homo" | "hetero";

const MODES: { key: MixtureMode; label: string }[] = [
  { key: "homo", label: "Homogeneous" },
  { key: "hetero", label: "Heterogeneous" },
];

const R = 1.15;
const LOW = 0.18;
const HIGH = 2.5;
const MID = 1.34;
const MOTION_SPEED = 1.2;

interface ParticleData {
  velocity: THREE.Vector3;
  low: number;
  high: number;
}

function randomPosition(yMin: number, yMax: number): THREE.Vector3 {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.sqrt(Math.random()) * R * 0.79;
  return new THREE.Vector3(
    Math.cos(angle) * radius,
    yMin + Math.random() * (yMax - yMin),
    Math.sin(angle) * radius
  );
}

function populateMixture(
  mode: MixtureMode,
  liquidGroup: THREE.Group,
  particleGroup: THREE.Group
): THREE.Mesh[] {
  disposeObject(liquidGroup);
  while (liquidGroup.children.length) liquidGroup.remove(liquidGroup.children[0]);
  disposeObject(particleGroup);
  while (particleGroup.children.length) particleGroup.remove(particleGroup.children[0]);

  if (mode === "homo") {
    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(R * 0.985, R * 0.985, HIGH - LOW - 0.03, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0x9bd8e9,
        transparent: true,
        opacity: 0.24,
        roughness: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    liquid.position.y = (HIGH + LOW) / 2;
    liquidGroup.add(liquid);
  } else {
    const lower = new THREE.Mesh(
      new THREE.CylinderGeometry(R * 0.985, R * 0.985, MID - LOW, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0x8dcde2,
        transparent: true,
        opacity: 0.34,
        roughness: 0.2,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    lower.position.y = (MID + LOW) / 2;
    liquidGroup.add(lower);

    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(R * 0.985, R * 0.985, HIGH - MID, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0xf3d7ad,
        transparent: true,
        opacity: 0.48,
        roughness: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    upper.position.y = (HIGH + MID) / 2;
    liquidGroup.add(upper);

    const boundary = new THREE.Mesh(
      new THREE.TorusGeometry(R * 0.98, 0.014, 8, 64),
      new THREE.MeshStandardMaterial({
        color: 0xd5b88e,
        transparent: true,
        opacity: 0.75,
      })
    );
    boundary.rotation.x = Math.PI / 2;
    boundary.position.y = MID;
    liquidGroup.add(boundary);
  }

  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x62b5d6,
    roughness: 0.28,
    metalness: 0.02,
  });
  const soluteMat = new THREE.MeshStandardMaterial({
    color: 0xc0222e,
    roughness: 0.25,
    metalness: 0.03,
  });
  const oilMat = new THREE.MeshStandardMaterial({
    color: 0xe2a34d,
    roughness: 0.3,
    metalness: 0.02,
  });
  const particleGeo = new THREE.SphereGeometry(0.054, 16, 16);

  const particles: THREE.Mesh[] = [];
  for (let i = 0; i < 150; i++) {
    const kind =
      mode === "homo"
        ? i % 5 === 0
          ? "solute"
          : "water"
        : i % 2 === 0
          ? "oil"
          : "water";

    const mat =
      kind === "solute" ? soluteMat : kind === "oil" ? oilMat : waterMat;
    const mesh = new THREE.Mesh(particleGeo, mat);

    const low = mode === "hetero" && kind === "oil" ? MID + 0.08 : LOW + 0.08;
    const high =
      mode === "hetero" && kind === "water" ? MID - 0.08 : HIGH - 0.08;

    mesh.position.copy(randomPosition(low, high));
    mesh.userData = {
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.65,
        (Math.random() - 0.5) * 0.55,
        (Math.random() - 0.5) * 0.65
      ),
      low,
      high,
    } satisfies ParticleData;

    particleGroup.add(mesh);
    particles.push(mesh);
  }

  return particles;
}

const SIDE_CONTENT: Record<
  MixtureMode,
  {
    index: string;
    phaseBadge: string;
    heading: string;
    description: string;
    legend: { color: string; label: string }[];
    observation: string;
  }
> = {
  homo: {
    index: "01 / MIXTURE TYPE",
    phaseBadge: "ONE PHASE · uniform throughout",
    heading: "Homogeneous mixture",
    description:
      "The particles are evenly distributed. Any small sample has the same composition as the rest.",
    legend: [
      { color: "#C0222E", label: "Dissolved solute particles" },
      { color: "#62b5d6", label: "Water molecules" },
    ],
    observation:
      "Notice: red solute particles move between blue water molecules and remain distributed throughout the liquid, not gathered in one region.",
  },
  hetero: {
    index: "02 / MIXTURE TYPE",
    phaseBadge: "TWO PHASES · visibly separate",
    heading: "Heterogeneous mixture",
    description:
      "The substances occupy visibly different regions. A sample from one region can have a different composition from another.",
    legend: [
      { color: "#e2a34d", label: "Oil molecules · upper layer" },
      { color: "#62b5d6", label: "Water molecules · lower layer" },
    ],
    observation:
      "Notice: oil and water molecules keep moving, but remain in separate layers. The boundary between the two phases stays visible.",
  },
};

export default function HomogeneousHetrogeneousModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const urlMode =
    !preview && searchParams.get("mode") === "hetero" ? "hetero" : "homo";
  const [mode, setMode] = useState<MixtureMode>(urlMode);
  const [rotating, setRotating] = useState(true);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const liquidGroupRef = useRef<THREE.Group | null>(null);
  const particleGroupRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<THREE.Mesh[]>([]);

  const { zoomIn, zoomOut, resetView } = useCameraControls(
    cameraRef,
    controlsRef,
    [5.4, 4.2, 6.8],
    [0, 1.35, 0]
  );

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const w = el.clientWidth || 640;
    const h = el.clientHeight || 420;

    const renderer = new LiteRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setSize(w, h);
    renderer.setClearColor(0xffffff, 1);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
    camera.position.set(5.4, 4.2, 6.8);
    cameraRef.current = camera;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xaab5bd, 2));
    const key = new THREE.DirectionalLight(0xffffff, 2.5);
    key.position.set(4, 7, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe5f4ff, 1.4);
    fill.position.set(-5, 3, -3);
    scene.add(fill);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.4, 64),
      new THREE.MeshStandardMaterial({ color: 0xf7f8f8, roughness: 1 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.02;
    scene.add(floor);

    const beakerGroup = new THREE.Group();
    scene.add(beakerGroup);

    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, HIGH - LOW, 72, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xdcebf1,
        transparent: true,
        opacity: 0.22,
        roughness: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    wall.position.y = (HIGH + LOW) / 2;
    beakerGroup.add(wall);

    const rimMesh = new THREE.Mesh(
      new THREE.TorusGeometry(R, 0.035, 12, 72),
      new THREE.MeshStandardMaterial({
        color: 0xbacbd3,
        metalness: 0.25,
        roughness: 0.2,
      })
    );
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = HIGH;
    beakerGroup.add(rimMesh);

    const base = new THREE.Mesh(
      new THREE.CircleGeometry(R, 72),
      new THREE.MeshPhysicalMaterial({
        color: 0xeaf3f7,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
      })
    );
    base.rotation.x = -Math.PI / 2;
    base.position.y = LOW;
    beakerGroup.add(base);

    const liquidGroup = new THREE.Group();
    const particleGroup = new THREE.Group();
    beakerGroup.add(liquidGroup);
    beakerGroup.add(particleGroup);
    liquidGroupRef.current = liquidGroup;
    particleGroupRef.current = particleGroup;

    particlesRef.current = populateMixture(mode, liquidGroup, particleGroup);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.autoRotate = rotating;
    controls.autoRotateSpeed = 1.0;
    controls.target.set(0, 1.35, 0);
    controls.minDistance = 4.5;
    controls.maxDistance = 11;
    controls.maxPolarAngle = Math.PI * 0.82;
    controlsRef.current = controls;

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      if (!preview) {
        frameId = requestAnimationFrame(animate);
      }
      const dt = Math.min(clock.getDelta(), 0.04);

      for (const p of particlesRef.current) {
        const d = p.userData as ParticleData;
        const v = d.velocity;

        p.position.addScaledVector(v, dt * MOTION_SPEED);
        v.x += (Math.random() - 0.5) * dt * 0.65;
        v.y += (Math.random() - 0.5) * dt * 0.6;
        v.z += (Math.random() - 0.5) * dt * 0.65;
        v.clampLength(0, 0.58);

        const radial = Math.hypot(p.position.x, p.position.z);
        const limit = R * 0.81;
        if (radial > limit) {
          const nx = p.position.x / radial;
          const nz = p.position.z / radial;
          p.position.x = nx * limit;
          p.position.z = nz * limit;
          const dot = v.x * nx + v.z * nz;
          v.x -= 2 * dot * nx;
          v.z -= 2 * dot * nz;
        }

        if (p.position.y < d.low) {
          p.position.y = d.low;
          v.y = Math.abs(v.y);
        }
        if (p.position.y > d.high) {
          p.position.y = d.high;
          v.y = -Math.abs(v.y);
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
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
      cameraRef.current = null;
      controlsRef.current = null;
      liquidGroupRef.current = null;
      particleGroupRef.current = null;
      particlesRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = rotating;
    }
  }, [rotating]);

  useEffect(() => {
    if (!liquidGroupRef.current || !particleGroupRef.current) return;
    particlesRef.current = populateMixture(
      mode,
      liquidGroupRef.current,
      particleGroupRef.current
    );
  }, [mode]);

  const info = SIDE_CONTENT[mode];

  return (
    <SolutionsModelShell
      title="Homogeneous & Heterogeneous Mixtures"
      badge={info.phaseBadge}
      rotating={rotating}
      onRotatingChange={setRotating}
      onZoomIn={zoomIn}
      onZoomOut={zoomOut}
      onResetView={resetView}
      mountRef={mountRef}
      preview={preview}
      toolbarLeft={
        <div className="inline-flex rounded-xl bg-neutral-100 p-1">
          {MODES.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => setMode(m.key)}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                mode === m.key
                  ? "bg-[#C0222E] text-white shadow-sm"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      }
      sidePanel={
        <div className="my-auto">
          <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C0222E]">
            {info.index}
          </p>
          <h3 className="text-2xl font-bold leading-tight tracking-tight text-neutral-900">
            {info.heading}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            {info.description}
          </p>

          <div className="my-5 h-px bg-neutral-200" />

          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
            What you are seeing
          </p>
          <ul className="space-y-2.5">
            {info.legend.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2.5 text-xs text-neutral-700"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-black/5"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-l-2 border-[#C0222E] pl-3.5 text-xs leading-relaxed text-neutral-700">
            {info.observation}
          </div>
        </div>
      }
    />
  );
}
