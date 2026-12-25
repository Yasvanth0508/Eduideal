"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LiteRenderer } from "@/lib/three-lite";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  SolutionsModelShell,
  disposeObject,
} from "../../solutions/3d-models/model-ui";
import { Slider } from "../formulas/formula-ui";

type Props = { preview?: boolean };
const red = "#C0222E";
const blue = "#0284c7";
const violet = "#7441bd";
const count = 180;
const R = 0.008314462618;

// Stratified Maxwell energy quantiles: integrate the density of E/(RT).
function energySamples() {
  const samples: number[] = [];
  let cumulative = 0;
  for (let z = 0.0005; z < 20 && samples.length < count; z += 0.001) {
    cumulative += 0.002 * Math.sqrt(z / Math.PI) * Math.exp(-z);
    if (cumulative >= (samples.length + 0.5) / count) samples.push(z);
  }
  return samples;
}
const energies = energySamples();
const height = (p: number) =>
  Math.sin(Math.PI * p) ** 2 * (p < 0.5 ? 60 : 70) - (p < 0.5 ? 0 : 10);
type Settings = {
  progress: number;
  temperature: number;
  threshold: number;
  playing: boolean;
};

function pathway(scene: THREE.Scene) {
  const path = (p: number) =>
    new THREE.Vector3(8 * p - 4, height(p) / 24 - 1.3, 0);
  const points = Array.from({ length: 101 }, (_, i) => path(i / 100));
  const track = new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(points),
      120,
      0.065,
      12,
      false,
    ),
    new THREE.MeshStandardMaterial({ color: red }),
  );
  scene.add(track);
  for (const p of [0, 0.5, 1]) {
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.07, 36),
      new THREE.MeshStandardMaterial({
        color: p === 0.5 ? "#f59e0b" : "#64748b",
      }),
    );
    pedestal.position.copy(path(p));
    scene.add(pedestal);
  }
  const cluster = new THREE.Group();
  scene.add(cluster);
  const atoms = [blue, blue, violet, violet].map((color, i) => {
    const atom = new THREE.Mesh(
      new THREE.SphereGeometry(i < 2 ? 0.24 : 0.35, 32, 24),
      new THREE.MeshStandardMaterial({ color, roughness: 0.28 }),
    );
    cluster.add(atom);
    return atom;
  });
  const links = [
    [0, 1],
    [2, 3],
    [0, 2],
    [1, 3],
  ].map(([a, b], i) => {
    const bond = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 1, 16),
      new THREE.MeshStandardMaterial({
        color: i < 2 ? "#64748b" : "#059669",
        transparent: true,
      }),
    );
    cluster.add(bond);
    return (p: number) => {
      const from = atoms[a].position;
      const to = atoms[b].position;
      const strength = THREE.MathUtils.smoothstep(p, 0.27, 0.73);
      bond.material.opacity = i < 2 ? 1 - strength : strength;
      bond.visible = bond.material.opacity > 0.01;
      bond.position.lerpVectors(from, to, 0.5);
      bond.scale.y = from.distanceTo(to);
      bond.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        to.clone().sub(from).normalize(),
      );
    };
  });
  return ({ progress }: Settings) => {
    const p = progress / 100;
    cluster.position.copy(path(p));
    cluster.position.y += 1.15;
    const gap = 1.17 - 0.74 * THREE.MathUtils.smoothstep(p, 0, 0.65);
    const width = 0.48 + 0.64 * THREE.MathUtils.smoothstep(p, 0.4, 1);
    atoms.forEach((atom, i) =>
      atom.position.set(
        i % 2 ? width : -width,
        i < 2 ? gap : -gap,
        i % 2 ? 0.14 : -0.14,
      ),
    );
    links.forEach((update) => update(p));
  };
}

function chambers(scene: THREE.Scene) {
  const matrix = new THREE.Matrix4();
  const hot = new THREE.Color(red);
  const cold = new THREE.Color(blue);
  const samples = [-2.4, 2.4].map((center) => {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(4.25, 4.25, 4.25),
      new THREE.MeshBasicMaterial({
        color: "#dbeafe",
        transparent: true,
        opacity: 0.15,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    frame.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(frame.geometry),
        new THREE.LineBasicMaterial({ color: "#94a3b8" }),
      ),
    );
    frame.position.x = center;
    scene.add(frame);
    const cloud = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.093, 12, 10),
      new THREE.MeshStandardMaterial(),
      count,
    );
    cloud.position.x = center;
    cloud.frustumCulled = false;
    scene.add(cloud);
    const particles = energies.map((energy, i) => {
      const y = (2 * (((i * 73) % count) + 0.5)) / count - 1;
      const radial = Math.sqrt(1 - y * y);
      const direction = new THREE.Vector3(
        radial * Math.cos(i * 2.4),
        y,
        radial * Math.sin(i * 2.4),
      );
      const position = new THREE.Vector3(
        Math.sin(i * 32),
        Math.cos(i * 11),
        Math.sin(i * 7),
      ).multiplyScalar(1.9);
      return { energy, direction, position };
    });
    return (t: number, threshold: number, dt: number) => {
      particles.forEach(({ energy, direction, position }, i) => {
        const e = energy * R * t;
        position.addScaledVector(direction, Math.sqrt(e) * dt);
        for (const axis of ["x", "y", "z"] as const) {
          if (Math.abs(position[axis]) > 2) {
            position[axis] = Math.sign(position[axis]) * 4 - position[axis];
            direction[axis] *= -1;
          }
        }
        cloud.setMatrixAt(
          i,
          matrix.makeTranslation(position.x, position.y, position.z),
        );
        cloud.setColorAt(i, e >= threshold ? hot : cold);
      });
      cloud.instanceMatrix.needsUpdate = true;
      if (cloud.instanceColor) cloud.instanceColor.needsUpdate = true;
    };
  });
  return ({ temperature, threshold, playing }: Settings, dt: number) => {
    samples.forEach((update, i) =>
      update(temperature + 10 * i, threshold, playing ? dt : 0),
    );
  };
}

function Lab({ gas, preview = false }: Props & { gas: boolean }) {
  const mount = useRef<HTMLDivElement>(null);
  const controls = useRef<OrbitControls | null>(null);
  const [progress, setProgress] = useState(preview ? 50 : 0);
  const [temperature, setTemperature] = useState(300);
  const [threshold, setThreshold] = useState(6);
  const [playing, setPlaying] = useState(gas);
  const [error, setError] = useState(false);
  const current = useRef({ progress, temperature, threshold, playing });
  useEffect(() => {
    current.current = { progress, temperature, threshold, playing };
  }, [progress, temperature, threshold, playing]);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer: LiteRenderer;
    try {
      renderer = new LiteRenderer({ antialias: true, alpha: true });
    } catch {
      const frame = requestAnimationFrame(() => setError(true));
      return () => cancelAnimationFrame(frame);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, preview ? 1 : 2));
    renderer.domElement.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%";
    host.style.position = "relative";
    host.append(renderer.domElement);
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 2));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(3, 6, 5);
    scene.add(sun);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 140);
    const orbit = new OrbitControls(camera, renderer.domElement);
    controls.current = orbit;
    orbit.enabled = !preview;
    orbit.enableDamping = true;
    orbit.enablePan = false;
    const fit = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const distance = Math.max(11, 18 / camera.aspect) + 1;
      camera.position.set(0, gas ? 2.6 : 1.6, distance);
      orbit.target.set(0, gas ? 0 : 0.7, 0);
      orbit.update();
      orbit.saveState();
    };
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(host);
    const draw = gas ? chambers(scene) : pathway(scene);
    let last = performance.now();
    let visible = true;
    const visibility = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });
    visibility.observe(host);
    renderer.setAnimationLoop((now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      const params = current.current;
      if (!gas && params.playing) {
        const next = Math.min(100, params.progress + dt * 12);
        setProgress(next);
        if (next >= 100) setPlaying(false);
      }
      draw(params, dt);
      orbit.update();
      renderer.render(scene, camera);
    });
    return () => {
      renderer.setAnimationLoop(null);
      visibility.disconnect();
      resize.disconnect();
      orbit.dispose();
      controls.current = null;
      scene.traverse((obj) => {
        if (obj instanceof THREE.InstancedMesh) obj.dispose();
      });
      disposeObject(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [gas, preview]);
  const jump = (value: number) => {
    setProgress(value);
    setPlaying(false);
  };
  const button =
    "rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold hover:border-red-400";
  const toolbar = (
    <>
      <button
        className="rounded-lg bg-[#C0222E] px-4 py-2 text-xs font-semibold text-white"
        onClick={() => {
          if (progress === 100) setProgress(0);
          setPlaying(!playing);
        }}
      >
        {playing ? "Pause" : progress === 100 ? "Replay" : "Play"}
      </button>
      <button className={button} onClick={() => controls.current?.reset()}>
        Reset view
      </button>
      <button
        className={button}
        onClick={() => {
          setTemperature(300);
          setThreshold(6);
          jump(0);
          controls.current?.reset();
        }}
      >
        Reset experiment
      </button>
    </>
  );
  const panel = (
    <div className="space-y-5 text-sm leading-6">
      {gas ? (
        <>
          <Slider
            label="Temperature"
            unit="K"
            min={250}
            max={600}
            step={1}
            value={temperature}
            onChange={setTemperature}
          />
          <Slider
            label="Energy threshold"
            unit="kJ/mol"
            min={1}
            max={15}
            step={0.1}
            value={threshold}
            onChange={setThreshold}
          />
          <p>
            <strong className="text-[#C0222E]">Red molecules</strong> meet or
            exceed the threshold. Blue molecules are below it.
          </p>
          {[temperature, temperature + 10].map((t, i) => {
            const above = energies.filter((z) => z * R * t >= threshold).length;
            return (
              <div
                key={i}
                className="rounded-xl border border-neutral-200 bg-white p-3"
              >
                <strong>
                  {i ? "Right" : "Left"} · {t} K
                </strong>
                <p>
                  {above} of {count} above or at the threshold
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded bg-sky-500">
                  <div
                    className="h-full bg-[#C0222E]"
                    style={{ width: `${(100 * above) / count}%` }}
                  />
                </div>
              </div>
            );
          })}
          <p>
            Compare the two samples. Higher temperature shifts more molecules
            above a fixed barrier. With a finite sample, counts can tie.
          </p>
        </>
      ) : (
        <>
          <Slider
            label="Reaction progress"
            unit="%"
            min={0}
            max={100}
            step={1}
            value={Math.round(progress)}
            onChange={jump}
          />
          <div className="flex flex-wrap gap-2">
            {["Reactants", "Peak", "Products"].map((label, i) => (
              <button
                className={button}
                key={label}
                onClick={() => jump(i * 50)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-4">
            <strong>
              {progress < 45
                ? "Approaching the barrier"
                : progress <= 55
                  ? "Transition region"
                  : "Forming hydrogen iodide"}
            </strong>
            <p className="mt-1 text-xl font-bold text-[#C0222E]">
              {height(progress / 100).toFixed(1)} kJ/mol
            </p>
            <p>Energy relative to the reactants</p>
          </div>
          <p>
            <strong className="text-sky-700">Hydrogen</strong> ·{" "}
            <strong className="text-violet-700">Iodine</strong>
          </p>
          <p>
            Stop at the peak. The original bonds are weakening as two new H–I
            bonds form. At the end, the products lie below the reactants.
          </p>
          <p className="text-xs text-neutral-500">
            Schematic pathway, not a measured mechanism. Illustrative activation
            energy: 60 kJ/mol. Energy change: −10 kJ/mol.
          </p>
        </>
      )}
    </div>
  );
  const overlay = (
    <div className="pointer-events-none absolute inset-x-0 top-4 z-10 flex justify-around text-sm font-semibold">
      {error ? (
        "WebGL is unavailable. Enable hardware acceleration."
      ) : gas ? (
        <>
          <span>{temperature} K</span>
          <span>{temperature + 10} K</span>
        </>
      ) : (
        <span>H₂ + I₂ → 2HI</span>
      )}
    </div>
  );
  return (
    <SolutionsModelShell
      preview={preview}
      title={gas ? "Molecular motion" : "Reaction pathway"}
      badge={gas ? "9.3 · Kinetic energy" : "9.2 · Energy profile"}
      toolbarLeft={toolbar}
      mountRef={mount}
      canvasOverlay={overlay}
      sidePanel={panel}
    />
  );
}
export function Pathway(props: Props) {
  return <Lab {...props} gas={false} />;
}
export function Gas(props: Props) {
  return <Lab {...props} gas />;
}
