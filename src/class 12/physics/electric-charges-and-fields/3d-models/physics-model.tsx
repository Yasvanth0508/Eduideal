"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play } from "lucide-react";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SolutionsModelShell, disposeObject } from "../../../chemistry/solutions/3d-models/model-ui";

export type PhysicsModelVariant = "force" | "fieldLines" | "dipoleField" | "torque" | "gauss" | "superposition";

const RED = 0xc62828;
const BLUE = 0x2563eb;
const GOLD = 0xf59e0b;
const GREEN = 0x059669;

function sphere(radius: number, color: number) {
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.08 }));
}

function charge(group: THREE.Group, value: number, position: THREE.Vector3, scale = 0.38) {
  const mesh = sphere(scale, value >= 0 ? RED : BLUE);
  mesh.position.copy(position);
  group.add(mesh);
  return mesh;
}

function arrow(group: THREE.Group, origin: THREE.Vector3, direction: THREE.Vector3, color = GOLD, length = 1.2) {
  const dir = direction.clone().normalize();
  group.add(new THREE.ArrowHelper(dir, origin, length, color, 0.2, 0.12));
}

function line(group: THREE.Group, points: THREE.Vector3[], color = GOLD, opacity = 0.8) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  group.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity })));
}

function clear(group: THREE.Group) {
  while (group.children.length) {
    const child = group.children.pop();
    if (child) disposeObject(child);
  }
}

export default function PhysicsModel({ variant, preview = false }: { variant: PhysicsModelVariant; preview?: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [q1, setQ1] = useState(2);
  const [q2, setQ2] = useState(-2);
  const [distance, setDistance] = useState(2);
  const [running, setRunning] = useState(true);
  const [angle, setAngle] = useState(35);
  const [geometry, setGeometry] = useState<"axial" | "equatorial">("axial");
  const [surface, setSurface] = useState<"line" | "sheet" | "shell" | "sphere">("shell");
  const stateRef = useRef({ q1, q2, distance, running, angle, geometry, surface });
  const dirtyRef = useRef(true);
  useEffect(() => { stateRef.current = { q1, q2, distance, running, angle, geometry, surface }; dirtyRef.current = true; }, [angle, distance, geometry, q1, q2, running, surface]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const renderer = new LiteRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 4.8, 8.8);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 4;
    controls.maxDistance = 18;
    controls.enableZoom = !preview;
    scene.add(new THREE.AmbientLight(0xffffff, 1.7));
    const light = new THREE.DirectionalLight(0xffffff, 2.2);
    light.position.set(4, 7, 8);
    scene.add(light);
    const objects = new THREE.Group();
    scene.add(objects);

    const draw = () => {
      clear(objects);
      const s = stateRef.current;
      const d = Math.max(1.1, Math.min(3.4, s.distance));
      if (variant === "force") {
        const left = new THREE.Vector3(-d / 2, 0, 0), right = new THREE.Vector3(d / 2, 0, 0);
        charge(objects, s.q1, left); charge(objects, s.q2, right);
        const same = s.q1 * s.q2 > 0;
        arrow(objects, left, new THREE.Vector3(same ? -1 : 1, 0, 0), GOLD, 1.15);
        arrow(objects, right, new THREE.Vector3(same ? 1 : -1, 0, 0), GOLD, 1.15);
        line(objects, [left, right], 0x9ca3af, 0.45);
      } else if (variant === "fieldLines") {
        const left = new THREE.Vector3(-1.25, 0, 0), right = new THREE.Vector3(1.25, 0, 0);
        charge(objects, 1, left); charge(objects, -1, right);
        for (let i = -3; i <= 3; i++) {
          const y = i * 0.32;
          const start = new THREE.Vector3(-1.25, y * 0.72, 0);
          const end = new THREE.Vector3(1.25, y * 0.72, 0);
          const mid = new THREE.Vector3(0, y * 1.35, 0);
          const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
          line(objects, curve.getPoints(32), GOLD, 0.72);
        }
        arrow(objects, new THREE.Vector3(-0.25, 0.75, 0), new THREE.Vector3(1, 0.2, 0), GOLD, 0.45);
        arrow(objects, new THREE.Vector3(0.25, -0.75, 0), new THREE.Vector3(1, -0.2, 0), GOLD, 0.45);
      } else if (variant === "dipoleField") {
        const plus = new THREE.Vector3(-0.85, 0, 0), minus = new THREE.Vector3(0.85, 0, 0);
        charge(objects, 1, plus); charge(objects, -1, minus);
        const axial = s.geometry === "axial";
        const point = axial ? new THREE.Vector3(2.25, 0, 0) : new THREE.Vector3(0, 2.25, 0);
        arrow(objects, point, axial ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, -1, 0), GREEN, 1.0);
        line(objects, [plus, minus], 0x9ca3af, 0.5);
      } else if (variant === "torque") {
        const theta = (s.running ? s.angle + performance.now() * 0.018 : s.angle) * Math.PI / 180;
        const p1 = new THREE.Vector3(-Math.cos(theta), -Math.sin(theta), 0);
        const p2 = new THREE.Vector3(Math.cos(theta), Math.sin(theta), 0);
        charge(objects, -1, p1); charge(objects, 1, p2);
        arrow(objects, new THREE.Vector3(-2.7, 1.7, 0), new THREE.Vector3(1, 0, 0), GREEN, 1.1);
        arrow(objects, new THREE.Vector3(-2.7, 1.3, 0), new THREE.Vector3(1, 0, 0), GREEN, 1.1);
        line(objects, [p1, p2], GOLD, 0.9);
      } else if (variant === "gauss") {
        const center = new THREE.Vector3(0, 0, 0);
        charge(objects, 3, center, 0.32);
        if (s.surface === "shell") {
          objects.add(new THREE.Mesh(new THREE.SphereGeometry(1.65, 32, 20), new THREE.MeshBasicMaterial({ color: BLUE, wireframe: true, transparent: true, opacity: 0.5 })));
          for (let i = 0; i < 8; i++) arrow(objects, new THREE.Vector3(Math.cos(i * Math.PI / 4) * 1.7, Math.sin(i * Math.PI / 4) * 1.7, 0), new THREE.Vector3(Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4), 0), GOLD, 0.45);
        } else if (s.surface === "sphere") {
          objects.add(new THREE.Mesh(new THREE.SphereGeometry(1.65, 32, 20), new THREE.MeshBasicMaterial({ color: BLUE, wireframe: true, transparent: true, opacity: 0.5 })));
          for (let i = 0; i < 8; i++) arrow(objects, new THREE.Vector3(Math.cos(i * Math.PI / 4) * 1.7, Math.sin(i * Math.PI / 4) * 1.7, 0), new THREE.Vector3(Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4), 0), GOLD, 0.45);
        } else if (s.surface === "line") {
          line(objects, [new THREE.Vector3(-2.8, 0, 0), new THREE.Vector3(2.8, 0, 0)], BLUE, 0.8);
          for (let i = -2; i <= 2; i++) arrow(objects, new THREE.Vector3(i, 0, 0), new THREE.Vector3(0, 1, 0), GOLD, 0.55);
        } else {
          const plane = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 3.2), new THREE.MeshBasicMaterial({ color: BLUE, side: THREE.DoubleSide, transparent: true, opacity: 0.16, wireframe: true }));
          plane.rotation.x = Math.PI / 2; objects.add(plane);
          for (let i = -2; i <= 2; i++) arrow(objects, new THREE.Vector3(i, 0, 0), new THREE.Vector3(0, 1, 0), GOLD, 0.55);
        }
      } else {
        const p1 = new THREE.Vector3(-1.6, 0, 0), p2 = new THREE.Vector3(1.3, 0.35, 0), test = new THREE.Vector3(0.2, 1.8, 0);
        charge(objects, s.q1, p1); charge(objects, s.q2, p2); objects.add(sphere(0.12, GREEN)).position.copy(test);
        arrow(objects, test, new THREE.Vector3(0.35, 1, 0), GOLD, 1.05);
        line(objects, [p1, test], 0x9ca3af, 0.45); line(objects, [p2, test], 0x9ca3af, 0.45);
      }
    };
    draw();
    const resize = () => { const w = container.clientWidth || 640, h = container.clientHeight || 480; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    const observer = new ResizeObserver(resize); observer.observe(container); resize();
    let raf = 0;
    const animate = () => { raf = requestAnimationFrame(animate); if (variant === "torque" && stateRef.current.running) draw(); else if (dirtyRef.current) { draw(); dirtyRef.current = false; } controls.update(); renderer.render(scene, camera); };
    animate();
    return () => { cancelAnimationFrame(raf); observer.disconnect(); controls.dispose(); disposeObject(objects); renderer.dispose(); if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement); };
  }, [preview, variant]);

  const title = { force: "Coulomb-force vectors", fieldLines: "Electric-field lines", dipoleField: "Dipole axial/equatorial field", torque: "Dipole torque", gauss: "Gaussian surfaces", superposition: "Electric-field superposition" }[variant];
  const badge = { force: "VECTOR MODEL", fieldLines: "FIELD LINES", dipoleField: "DIPOLE FIELD", torque: "TORQUE MODEL", gauss: "GAUSS LAW", superposition: "SUPERPOSITION" }[variant];
  const control = (label: string, value: number, set: (v: number) => void, min: number, max: number, step = 1) => <label className="block text-xs text-neutral-600">{label}<input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="mt-1 w-full accent-[#C0222E]"/><span className="font-semibold text-neutral-900">{value}</span></label>;
  return <SolutionsModelShell title={title} badge={badge} preview={preview} mountRef={mountRef} minHeightClass="min-h-[620px]" hint="DRAG TO ROTATE · SCROLL TO ZOOM" toolbarLeft={variant === "torque" ? <button type="button" onClick={() => setRunning((v) => !v)} className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700">{running ? <Pause className="h-3.5 w-3.5"/> : <Play className="h-3.5 w-3.5"/>}{running ? "Pause rotation" : "Animate torque"}</button> : undefined} sidePanel={<div className="space-y-5"><div><p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Controls</p><p className="mt-1 text-sm leading-6 text-neutral-600">Adjust the model to see the direction and geometry change.</p></div>{(variant === "force" || variant === "superposition") && <div className="space-y-4">{control("Charge 1 (μC)", q1, setQ1, -5, 5)}{control("Charge 2 (μC)", q2, setQ2, -5, 5)}{control("Separation (m)", distance, setDistance, 1, 3.4, 0.1)}</div>}{variant === "dipoleField" && <div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => setGeometry("axial")} className={`rounded-lg border px-3 py-2 text-xs font-semibold ${geometry === "axial" ? "border-[#C0222E] bg-[#C0222E] text-white" : "border-neutral-200 bg-white text-neutral-700"}`}>Axial</button><button type="button" onClick={() => setGeometry("equatorial")} className={`rounded-lg border px-3 py-2 text-xs font-semibold ${geometry === "equatorial" ? "border-[#C0222E] bg-[#C0222E] text-white" : "border-neutral-200 bg-white text-neutral-700"}`}>Equatorial</button></div>}{variant === "torque" && control("Initial angle (°)", angle, setAngle, 0, 180)}{variant === "gauss" && <div className="grid grid-cols-2 gap-2">{(["line", "sheet", "shell", "sphere"] as const).map((item) => <button key={item} type="button" onClick={() => setSurface(item)} className={`rounded-lg border px-2.5 py-2 text-xs font-semibold capitalize ${surface === item ? "border-[#C0222E] bg-[#C0222E] text-white" : "border-neutral-200 bg-white text-neutral-700"}`}>{item === "sphere" ? "Solid sphere" : item + " charge"}</button>)}</div>}<div className="border-t border-neutral-200 pt-4 text-sm leading-6 text-neutral-700">{variant === "force" && <><strong>Vector rule:</strong> like charges repel and unlike charges attract. Both forces have equal magnitude and opposite direction.</>}{variant === "fieldLines" && <><strong>Field lines:</strong> they start on positive charge and end on negative charge; tangent direction gives the electric-field direction.</>}{variant === "dipoleField" && <><strong>Dipole:</strong> axial and equatorial points have different exact-field expressions.</>}{variant === "torque" && <><strong>Torque:</strong> the dipole rotates toward alignment with the electric field.</>}{variant === "gauss" && <><strong>Gaussian surface:</strong> symmetry makes the field direction and magnitude easy to compare over the chosen surface.</>}{variant === "superposition" && <><strong>Superposition:</strong> the net field is the vector sum of the field due to each charge.</>}</div></div>} />;
}
