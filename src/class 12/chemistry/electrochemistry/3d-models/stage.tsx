"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { LiteRenderer } from "@/lib/three-lite";
import { SolutionsModelShell } from "../../solutions/3d-models/model-ui";
import { Slider } from "../../chemical-kinetics/formulas/formula-ui";
import { Kit, type Frame, type V3 } from "./kit";
import { THEMES, type Theme } from "./stage-themes";
import type { ThemeName } from "./stage-themes";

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
  /** Shows the slider only in these modes. */
  modes?: string[];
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
/** What one mode of a model explains, for the sidebar and the picture. */
export interface About {
  /** Exact name of the reaction, law or process. */
  name: string;
  /** For somebody who hears about it for the first time. */
  simple: string;
  /** The same with the words of the textbook. */
  technical: string;
  /** Equation of the reaction or the relation. */
  reaction?: string;
}
export interface ModelAbout {
  /** Heading of the model. The list of models shows the same one. */
  title: string;
  modes: Record<string, About>;
}

type Values = Record<string, number>;
export interface Lab {
  title: string;
  badge: string;
  view: View;
  modes: Mode[];
  controls?: Control[];
  readouts?: (values: Values, mode: string) => [label: string, value: string][];
  /** Dark room where light can glow. A name chooses the room of a chapter. */
  night?: boolean | ThemeName;
  /** Bright background for a day scene, as a CSS value. */
  sky?: string;
  /** Builds the scene and returns the per-frame update. */
  build: (kit: Kit, mode: string) => (frame: Frame) => void;
}

const plainButton =
  "cursor-pointer rounded-xl border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E] disabled:cursor-default disabled:opacity-40";
const TOUR_SECONDS = 8;

/** Sets Z_AB with a subscript and e^(−x) with a superscript. */
const typeset = (text: string) =>
  text
    .split(/(_[A-Za-z]+|\^\([^)]*\))/)
    .map((part, i) =>
      part.startsWith("_") ? (
        <sub key={i}>{part.slice(1)}</sub>
      ) : part.startsWith("^(") ? (
        <sup key={i}>{part.slice(2, -1)}</sup>
      ) : (
        part
      ),
    );

/** Bright room of a model with the studio look. */
const STUDIO_SKY =
  "radial-gradient(115% 95% at 50% 26%, #ffffff 0%, #eff5fb 42%, #d3e0ed 100%)";

/** Bench top as a soft disc that fades into the page. */
function makeBench(theme?: Theme, studio = false) {
  const size = theme ? 512 : studio ? 256 : 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d")!;
  if (theme) theme.floor(context, size);
  else if (studio) {
    const fade = context.createRadialGradient(128, 128, 16, 128, 128, 128);
    fade.addColorStop(0, "rgba(255,255,255,0.95)");
    fade.addColorStop(0.55, "rgba(238,244,250,0.75)");
    fade.addColorStop(1, "rgba(226,235,244,0)");
    context.fillStyle = fade;
    context.fillRect(0, 0, size, size);
    context.strokeStyle = "rgba(120,146,176,0.13)";
    context.lineWidth = 1;
    for (const radius of [52, 82]) {
      context.beginPath();
      context.arc(128, 128, radius, 0, Math.PI * 2);
      context.stroke();
    }
  } else {
    const fade = context.createRadialGradient(64, 64, 10, 64, 64, 64);
    fade.addColorStop(0, "rgba(232,237,243,1)");
    fade.addColorStop(0.6, "rgba(237,242,247,0.85)");
    fade.addColorStop(1, "rgba(241,245,249,0)");
    context.fillStyle = fade;
    context.fillRect(0, 0, size, size);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const bench = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 13),
    new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  bench.rotation.x = -Math.PI / 2;
  bench.position.y = -0.015;
  bench.renderOrder = -2;
  bench.userData.lift = -40;
  return bench;
}

/** Shows only the picture. The page around it owns the slider. */
export interface Embed {
  mode: string;
  values: Values;
  className?: string;
}
export function Stage({
  lab,
  about,
  embed,
  theme: bright,
}: {
  lab: Lab;
  /** Explanation of every mode. It also turns on the studio look. */
  about?: ModelAbout;
  embed?: Embed;
  /** Bright room that a group of lessons shares. */
  theme?: Theme;
}) {
  const search = useSearchParams();
  const [modeId, setModeId] = useState(() => {
    const wanted = embed?.mode ?? search.get("mode");
    return lab.modes.some(({ id }) => id === wanted)
      ? wanted!
      : lab.modes[0].id;
  });
  const mode = lab.modes.find(({ id }) => id === modeId)!;
  const meaning = about?.modes[modeId];
  const studio = Boolean(about);
  const dark = !bright && Boolean(lab.night);
  const [step, setStep] = useState(0);
  const [own, setValues] = useState<Values>(() => ({
    ...Object.fromEntries((lab.controls ?? []).map((c) => [c.id, c.initial])),
    ...mode.steps[0].set,
  }));
  const values = embed ? { ...own, ...embed.values } : own;
  const [playing, setPlaying] = useState(true);
  const [labels, setLabels] = useState(true);
  const [tour, setTour] = useState(false);
  const [run, setRun] = useState(0);

  const mountRef = useRef<HTMLDivElement>(null);
  const signRef = useRef<HTMLDivElement>(null);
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
    const renderer = new LiteRenderer();
    renderer.setPixelRatio(window.devicePixelRatio);
    Object.assign(renderer.domElement.style, {
      position: "absolute",
      inset: "0",
    });
    host.style.position = "relative";
    const theme =
      bright ??
      (lab.night ? THEMES[lab.night === true ? "lab" : lab.night] : undefined);
    host.style.background = theme
      ? theme.sky()
      : (lab.sky ?? (studio ? STUDIO_SKY : ""));
    const lights = theme?.lights?.();
    const twinkle = document.createElement("div");
    if (lights) {
      twinkle.className =
        "pointer-events-none absolute inset-0 animate-pulse motion-reduce:animate-none";
      twinkle.style.background = lights;
      twinkle.style.animationDuration = "4.5s";
      host.append(twinkle);
    }
    host.append(renderer.domElement);
    const layer = document.createElement("div");
    layer.className = "pointer-events-none absolute inset-0 overflow-hidden";
    // The full page has a line of help at the bottom.
    if (!embed) layer.dataset.foot = "36";
    if (theme && dark) {
      layer.dataset.night = "true";
      const [fill, edge] = theme.label;
      layer.style.setProperty("--label-fill", fill);
      layer.style.setProperty("--label-edge", edge);
    }
    host.append(layer);

    const scene = new THREE.Scene();
    const bench = makeBench(theme, studio);
    scene.add(bench);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    const orbit = new OrbitControls(camera, renderer.domElement);
    // Swipe up or down scrolls the page. Swipe sideways turns the model.
    renderer.domElement.style.touchAction = "pan-y";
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
    /** The scene moves down a little, so the name does not cover it. */
    const lower = () => {
      const head = Number(layer.dataset.head ?? 0);
      camera.setViewOffset(width, height, 0, -head * 0.55, width, height);
    };
    const fit = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      lower();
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
      if (!visible || !renderer.due(now)) return;
      const dt = Math.max(0, Math.min(0.06, (now - last) / 1000));
      last = now;
      const state = live.current;
      const key = `${state.modeId}:${state.run}`;
      if (key !== builtFor) {
        kit?.dispose();
        kit = new Kit(layer, studio);
        draw = lab.build(kit, state.modeId);
        scene.add(kit.root);
        if (builtFor) aim(currentView(), false);
        builtFor = key;
        shownStep = state.step;
        time = 0;
        eased = { ...state.values };
      }
      // Labels stay below the name of the reaction.
      const head = String(signRef.current?.offsetHeight ?? 0);
      if (layer.dataset.head !== head) {
        layer.dataset.head = head;
        lower();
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
      renderer.setAnimationLoop(null);
      visibility.disconnect();
      resize.disconnect();
      orbit.dispose();
      kit?.dispose();
      bench.geometry.dispose();
      bench.material.map?.dispose();
      bench.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      layer.remove();
      twinkle.remove();
      viewRef.current = null;
    };
    // The place of a model never changes, so `embed` is only read once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lab, bright]);

  if (embed) return <div ref={mountRef} className={embed.className} />;

  const go = (index: number, steps = mode.steps) => {
    setTour(false);
    setStep(index);
    const demo = steps[index].set;
    if (demo) setValues((before) => ({ ...before, ...demo }));
  };
  const current = mode.steps[Math.min(step, mode.steps.length - 1)];
  const controls = (lab.controls ?? []).filter(
    ({ modes }) => !modes || modes.includes(modeId),
  );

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

  /** Name and equation inside the picture. */
  const sign = meaning && labels && (
    <div
      ref={signRef}
      className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center px-2.5 pb-1 pt-2.5"
    >
      <div
        className={`max-w-full rounded-xl border px-3.5 py-1.5 text-center shadow-sm backdrop-blur-xs ${
          dark
            ? "border-white/20 bg-slate-900/70"
            : "border-neutral-200 bg-white/90"
        }`}
      >
        <div
          className={`text-xs font-bold leading-4 sm:text-[13px] ${dark ? "text-red-300" : "text-[#C0222E]"}`}
        >
          {typeset(meaning.name)}
        </div>
        {meaning.reaction && (
          <div
            className={`mt-0.5 text-[11px] font-semibold leading-4 sm:text-[13px] ${dark ? "text-slate-50" : "text-neutral-900"}`}
          >
            {typeset(meaning.reaction)}
          </div>
        )}
      </div>
    </div>
  );

  const panel = (
    <div
      className={`space-y-3.5 lg:-mr-3 lg:overflow-y-auto lg:pr-3 ${studio ? "lg:h-[580px]" : "lg:h-[530px]"}`}
    >
      {meaning && (
        <section className="rounded-xl border border-neutral-200 bg-white p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
            What this model explains
          </div>
          <h3 className="mt-1 text-sm font-bold leading-5 text-neutral-900">
            {typeset(meaning.name)}
          </h3>
          {(
            [
              ["In simple words", meaning.simple],
              ["In technical words", meaning.technical],
            ] as const
          ).map(([label, text]) => (
            <p key={label} className="mt-2 text-xs leading-5 text-neutral-700">
              <span className="font-bold text-neutral-900">{label}:</span>{" "}
              {typeset(text)}
            </p>
          ))}
        </section>
      )}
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
          {typeset(current.text)}
        </p>
        {current.equation && (
          <p className="mt-2 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-center text-[13px] font-semibold text-neutral-900">
            {typeset(current.equation)}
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

      {controls.length > 0 && (
        <div className="space-y-3.5 rounded-xl border border-neutral-200 bg-white p-3.5">
          {controls.map((control) => (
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
              <dt className="text-neutral-600">{typeset(label)}</dt>
              <dd className="text-right text-sm font-bold tabular-nums text-neutral-900">
                {typeset(value)}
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
        {typeset(mode.takeaway)}
      </div>
    </div>
  );

  return (
    <SolutionsModelShell
      title={about?.title ?? lab.title}
      badge={lab.badge}
      mountRef={mountRef}
      canvasOverlay={sign}
      toolbarLeft={toolbar}
      sidePanel={panel}
    />
  );
}
