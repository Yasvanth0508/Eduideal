"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { SolutionsModelShell } from "../../solutions/3d-models/model-ui";
import { Slider } from "../../chemical-kinetics/formulas/formula-ui";
import { Kit, type Frame, type V3 } from "./kit";

export interface View {
  position: V3;
  target: V3;
}
export interface Step {
  title: string;
  text: string;
  /** Half reaction or relation shown under the text. */
  equation?: string;
  view?: View;
  /** Slider values this step demonstrates. */
  set?: Record<string, number>;
}
export interface Control {
  id: string;
  label: string;
  unit?: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  display?: (value: number) => string;
}
export interface Mode {
  id: string;
  label: string;
  steps: Step[];
  legend: [color: string, label: string][];
  /** Overall camera for this mode, when it differs from the lab view. */
  view?: View;
  takeaway: string;
}
type Values = Record<string, number>;
export interface Lab {
  title: string;
  badge: string;
  view: View;
  modes: Mode[];
  controls?: Control[];
  readouts?: (values: Values, mode: string) => [label: string, value: string][];
  /** Builds the scene and returns the per-frame update. */
  build: (kit: Kit, mode: string) => (frame: Frame) => void;
}

const plainButton =
  "cursor-pointer rounded-xl border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E] disabled:cursor-default disabled:opacity-40";
const TOUR_SECONDS = 8;
const MAX_ATTEMPTS = 4;

/** Lighting, reflections and bench shared by the viewer and the gallery stills. */
function furnish(renderer: THREE.WebGLRenderer) {
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const generator = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = generator.fromScene(room, 0.04);
  room.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.75;
  const sun = new THREE.DirectionalLight("#ffffff", 1.9);
  sun.position.set(4, 9, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, {
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
    far: 30,
  });
  scene.add(sun);
  const bench = new THREE.Mesh(
    new THREE.CircleGeometry(7, 96),
    new THREE.MeshStandardMaterial({ color: "#EEF2F6", roughness: 0.95 }),
  );
  bench.rotation.x = -Math.PI / 2;
  bench.position.y = -0.015;
  bench.receiveShadow = true;
  scene.add(bench);
  return {
    scene,
    dispose() {
      bench.geometry.dispose();
      bench.material.dispose();
      sun.dispose();
      environment.dispose();
      generator.dispose();
    },
  };
}

const STILL = { width: 640, height: 400 };
let studio:
  | { renderer: THREE.WebGLRenderer; set: ReturnType<typeof furnish> }
  | undefined;
let closing: ReturnType<typeof setTimeout> | undefined;
let queue: Promise<unknown> = Promise.resolve();

/** Draws one gallery still. Every card shares a single graphics context. */
function drawStill(lab: Lab, canvas: HTMLCanvasElement) {
  clearTimeout(closing);
  if (!studio) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(STILL.width, STILL.height, false);
    studio = { renderer, set: furnish(renderer) };
  }
  const { renderer, set } = studio;
  const mode = lab.modes[0];
  const view = mode.view ?? lab.view;
  const camera = new THREE.PerspectiveCamera(
    34,
    STILL.width / STILL.height,
    0.1,
    80,
  );
  camera.position.set(...view.position);
  camera.lookAt(...view.target);
  camera.updateMatrixWorld();
  const kit = new Kit(document.createElement("div"), true);
  const draw = lab.build(kit, mode.id);
  const last = mode.steps.length - 1;
  const v: Values = Object.fromEntries(
    (lab.controls ?? []).map((control) => [control.id, control.initial]),
  );
  // Let deposits, colours and particles settle into a typical moment.
  for (let i = 1; i <= 60; i++) draw({ t: i * 0.05, dt: 0.05, v, step: last });
  set.scene.add(kit.root);
  kit.sync(camera, STILL.width, STILL.height, last, false);
  renderer.render(set.scene, camera);
  canvas.width = STILL.width;
  canvas.height = STILL.height;
  canvas.getContext("2d")?.drawImage(renderer.domElement, 0, 0);
  kit.dispose();
  closing = setTimeout(() => {
    set.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    studio = undefined;
  }, 4000);
}

function Still({ lab }: { lab: Lab }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let wanted = true;
    // One per frame keeps the page responsive while the gallery fills.
    queue = queue
      .then(() => new Promise(requestAnimationFrame))
      .then(() => {
        if (wanted && canvasRef.current) drawStill(lab, canvasRef.current);
      })
      .catch(() => undefined);
    return () => {
      wanted = false;
    };
  }, [lab]);
  return (
    <div className="h-full w-full bg-white">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={lab.title}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function Stage({ lab, preview }: { lab: Lab; preview?: boolean }) {
  return preview ? <Still lab={lab} /> : <Viewer lab={lab} />;
}

function Viewer({ lab }: { lab: Lab }) {
  const search = useSearchParams();
  const [modeId, setModeId] = useState(() => {
    const wanted = search.get("mode");
    return lab.modes.some(({ id }) => id === wanted)
      ? wanted!
      : lab.modes[0].id;
  });
  const mode = lab.modes.find(({ id }) => id === modeId)!;
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries((lab.controls ?? []).map((c) => [c.id, c.initial])),
  );
  const [playing, setPlaying] = useState(true);
  const [labels, setLabels] = useState(true);
  const [tour, setTour] = useState(false);
  const [run, setRun] = useState(0);
  const [error, setError] = useState(false);
  /** Counts rebuilds after the browser drops the graphics context. */
  const [attempt, setAttempt] = useState(0);

  const mountRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<{ reset: () => void } | null>(null);
  const live = useRef({ modeId, step, values, playing, labels, run });
  useEffect(() => {
    live.current = { modeId, step, values, playing, labels, run };
  }, [modeId, step, values, playing, labels, run]);

  useEffect(() => {
    if (!tour) return;
    const timer = setTimeout(() => {
      const next = mode.steps[step + 1];
      if (!next) {
        setTour(false);
        return;
      }
      setStep(step + 1);
      if (next.set) setValues((before) => ({ ...before, ...next.set }));
    }, TOUR_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [tour, step, mode]);

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      const retry = setTimeout(
        () =>
          attempt < MAX_ATTEMPTS ? setAttempt(attempt + 1) : setError(true),
        1500,
      );
      return () => clearTimeout(retry);
    }
    let rebuild: ReturnType<typeof setTimeout> | undefined;
    const onLost = () => {
      if (attempt < MAX_ATTEMPTS) {
        rebuild = setTimeout(() => setAttempt(attempt + 1), 1500);
      } else {
        setError(true);
      }
    };
    renderer.domElement.addEventListener("webglcontextlost", onLost);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.domElement.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%";
    host.style.position = "relative";
    host.append(renderer.domElement);
    const layer = document.createElement("div");
    layer.className = "pointer-events-none absolute inset-0 overflow-hidden";
    host.append(layer);

    const set = furnish(renderer);
    const { scene } = set;
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    const orbit = new OrbitControls(camera, renderer.domElement);
    orbit.enableDamping = true;
    orbit.enablePan = false;
    orbit.minDistance = 3;
    orbit.maxDistance = 22;
    orbit.maxPolarAngle = Math.PI * 0.51;

    let width = 1;
    let height = 1;
    const goalPosition = new THREE.Vector3();
    const goalTarget = new THREE.Vector3();
    let gliding = false;
    const aim = (view: View, instantly: boolean) => {
      goalTarget.set(...view.target);
      goalPosition
        .set(...view.position)
        .sub(goalTarget)
        .multiplyScalar(Math.max(1, 1.5 / camera.aspect))
        .add(goalTarget);
      gliding = !instantly;
      if (instantly) {
        camera.position.copy(goalPosition);
        orbit.target.copy(goalTarget);
        orbit.update();
      }
    };
    orbit.addEventListener("start", () => {
      gliding = false;
    });
    viewRef.current = { reset: () => aim(fullView(), false) };

    const fullView = () =>
      lab.modes.find((entry) => entry.id === live.current.modeId)!.view ??
      lab.view;
    const currentView = () => {
      const { modeId: id, step: index } = live.current;
      const { steps } = lab.modes.find((entry) => entry.id === id)!;
      return steps[index]?.view ?? fullView();
    };
    const fit = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      aim(currentView(), true);
    };
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(host);
    let visible = true;
    const visibility = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });
    visibility.observe(host);

    let kit: Kit | null = null;
    let draw: (frame: Frame) => void = () => undefined;
    let builtFor = "";
    let shownStep = live.current.step;
    let time = 0;
    let last = performance.now();
    let eased: Values = { ...live.current.values };

    renderer.setAnimationLoop((now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      const state = live.current;
      const key = `${state.modeId}:${state.run}`;
      if (key !== builtFor) {
        kit?.dispose();
        kit = new Kit(layer, false);
        draw = lab.build(kit, state.modeId);
        scene.add(kit.root);
        if (builtFor) aim(currentView(), false);
        builtFor = key;
        shownStep = state.step;
        time = 0;
        eased = { ...state.values };
      }
      if (state.step !== shownStep) {
        shownStep = state.step;
        aim(currentView(), false);
      }
      const follow = 1 - Math.exp(-dt * 7);
      for (const [id, value] of Object.entries(state.values)) {
        eased[id] += (value - eased[id]) * follow;
      }
      const tick = state.playing ? dt : 0;
      time += tick;
      if (gliding) {
        const glide = 1 - Math.exp(-dt * 3.2);
        camera.position.lerp(goalPosition, glide);
        orbit.target.lerp(goalTarget, glide);
        if (camera.position.distanceTo(goalPosition) < 0.01) gliding = false;
      }
      orbit.update();
      draw({ t: time, dt: tick, v: eased, step: state.step });
      camera.updateMatrixWorld();
      kit!.sync(camera, width, height, state.step, state.labels);
      renderer.render(scene, camera);
    });

    return () => {
      clearTimeout(rebuild);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      renderer.setAnimationLoop(null);
      visibility.disconnect();
      resize.disconnect();
      orbit.dispose();
      kit?.dispose();
      set.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      layer.remove();
      viewRef.current = null;
    };
  }, [lab, attempt]);

  const go = (index: number, steps = mode.steps) => {
    setTour(false);
    setStep(index);
    const demo = steps[index].set;
    if (demo) setValues((before) => ({ ...before, ...demo }));
  };
  const current = mode.steps[Math.min(step, mode.steps.length - 1)];

  const toolbar = (
    <div className="flex flex-wrap items-center gap-2.5">
      {lab.modes.length > 1 && (
        <div className="inline-flex flex-wrap rounded-xl bg-neutral-100 p-1">
          {lab.modes.map(({ id, label, steps }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === modeId}
              onClick={() => {
                setModeId(id);
                go(0, steps);
              }}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                id === modeId
                  ? "bg-[#C0222E] text-white shadow-xs"
                  : "text-neutral-700 hover:bg-white/70"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        className={plainButton}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? "Pause" : "Play"}
      </button>
      <button
        type="button"
        className={plainButton}
        aria-pressed={labels}
        onClick={() => setLabels(!labels)}
      >
        {labels ? "Hide labels" : "Show labels"}
      </button>
      <button
        type="button"
        className={plainButton}
        onClick={() => viewRef.current?.reset()}
      >
        Full view
      </button>
      <button
        type="button"
        className={plainButton}
        onClick={() => {
          setValues(
            Object.fromEntries(
              (lab.controls ?? []).map((c) => [c.id, c.initial]),
            ),
          );
          setPlaying(true);
          setRun(run + 1);
          go(0);
        }}
      >
        Restart
      </button>
    </div>
  );

  const panel = (
    <div className="space-y-3.5 lg:-mr-3 lg:h-[530px] lg:overflow-y-auto lg:pr-3">
      <div className="rounded-xl border border-red-200 bg-red-50/60 p-3.5">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-neutral-500">
          <span>
            Step {step + 1} of {mode.steps.length}
          </span>
          <button
            type="button"
            className="cursor-pointer text-[#C0222E]"
            onClick={() => {
              if (!tour && step === mode.steps.length - 1) setStep(0);
              setPlaying(true);
              setTour(!tour);
            }}
          >
            {tour ? "Stop tour" : "Play tour"}
          </button>
        </div>
        <div className="mt-1 text-sm font-bold text-neutral-900">
          {current.title}
        </div>
        <p className="mt-1.5 text-xs leading-5 text-neutral-700">
          {current.text}
        </p>
        {current.equation && (
          <p className="mt-2 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-center text-[13px] font-semibold text-neutral-900">
            {current.equation}
          </p>
        )}
        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            type="button"
            className={plainButton}
            disabled={step === 0}
            onClick={() => go(step - 1)}
          >
            Back
          </button>
          <div className="flex gap-1.5">
            {mode.steps.map(({ title }, i) => (
              <button
                key={title}
                type="button"
                aria-label={`Step ${i + 1}: ${title}`}
                onClick={() => go(i)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  i === step ? "w-5 bg-[#C0222E]" : "w-2 bg-neutral-300"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            className="cursor-pointer rounded-xl bg-[#C0222E] px-3.5 py-1.5 text-xs font-semibold text-white disabled:cursor-default disabled:opacity-40"
            disabled={step === mode.steps.length - 1}
            onClick={() => go(step + 1)}
          >
            Next
          </button>
        </div>
      </div>

      {lab.controls && (
        <div className="space-y-3.5 rounded-xl border border-neutral-200 bg-white p-3.5">
          {lab.controls.map((control) => (
            <Slider
              key={control.id}
              label={control.label}
              unit={control.unit}
              min={control.min}
              max={control.max}
              step={control.step}
              value={values[control.id]}
              display={control.display?.(values[control.id])}
              onChange={(value) =>
                setValues({ ...values, [control.id]: value })
              }
            />
          ))}
        </div>
      )}
      {lab.readouts && (
        <dl className="divide-y divide-neutral-100 rounded-xl border border-neutral-200 bg-white px-3.5 py-1 text-xs">
          {lab.readouts(values, modeId).map(([label, value]) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-3 py-2"
            >
              <dt className="text-neutral-600">{label}</dt>
              <dd className="text-right text-sm font-bold tabular-nums text-neutral-900">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <div className="flex flex-wrap gap-x-4 gap-y-2 rounded-xl border border-neutral-200 bg-white p-3.5 text-xs text-neutral-700">
        {mode.legend.map(([color, label]) => (
          <div key={label} className="flex items-center gap-2">
            <span
              className="h-3 w-3 shrink-0 rounded-full border border-neutral-300"
              style={{ backgroundColor: color }}
            />
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-5 text-neutral-700">
        <span className="font-bold text-neutral-900">Remember:</span>{" "}
        {mode.takeaway}
      </div>
    </div>
  );

  return (
    <SolutionsModelShell
      title={lab.title}
      badge={lab.badge}
      mountRef={mountRef}
      toolbarLeft={toolbar}
      sidePanel={panel}
      canvasOverlay={
        error ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white p-6 text-center">
            <p className="text-sm font-bold text-neutral-900">
              The browser stopped its 3D graphics
            </p>
            <p className="max-w-sm text-xs leading-5 text-neutral-600">
              This usually happens when the computer runs low on memory. Save
              your work, close other tabs, then close every browser window and
              open it again. If it still fails, check that graphics (hardware)
              acceleration is on in the browser settings.
            </p>
            <button
              type="button"
              className={plainButton}
              onClick={() => {
                setError(false);
                setAttempt(0);
                setRun(run + 1);
              }}
            >
              Try again
            </button>
          </div>
        ) : undefined
      }
    />
  );
}
