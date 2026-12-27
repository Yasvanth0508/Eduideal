"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Maximize2, Minimize2, Pause, Play } from "lucide-react";
import { DeviceLook, useLook } from "./device";
import type { PlainLayouts, PlainSpec } from "./plain-frame";
import { Slider } from "../../chemistry/chemical-kinetics/formulas/formula-ui";

/** The one slider of a picture. */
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
/** A picture with a story: one slider moves everything in it. */
export interface Story {
  title: string;
  control: Control;
  readouts: (value: number) => [label: string, value: string][];
  /** Drawing inside a 640 × 380 picture. */
  scene?: (props: { v: number }) => ReactNode;
  /** Part of the drawing for a phone, and how much larger its texts are. */
  phone?: { view: [number, number, number, number]; text?: number };
  /** How long the picture plays. */
  seconds?: number;
  /** One easy sentence that tells what happens now. */
  caption?: (v: number) => string;
  /** What a calm picture shows and where its cards stand, for the test. */
  spec?: PlainSpec;
  layouts?: PlainLayouts;
  /** A calm picture with its own layout for computers and phones. */
  plain?: React.ComponentType<{
    v: number;
    onMove: (v: number) => void;
    full: boolean;
  }>;
  /** Or a 3D model that is moved by the same slider. */
  model?: React.ComponentType<{ value: number }>;
  /** Area behind the picture, so that a test can check it. */
  area?: {
    f: (x: number) => number;
    range: [number, number];
    /** Area from the beginning up to v. */
    upTo: (v: number) => number;
  };
  /** Pairs of functions that must be equal everywhere, for the test. */
  facts?: {
    range: [number, number];
    pairs: [name: string, a: (x: number) => number, b: (x: number) => number][];
  };
  /** Function behind the picture, so that a test can check it. */
  curve?: {
    f: (x: number) => number;
    d: (x: number) => number;
    range: [number, number];
    turns: { x: number; name: string; kind?: string; tag?: string }[];
  };
}

/** Short number with a real minus sign. */
export const num = (value: number, digits = 2) =>
  (Number(value.toFixed(digits)) || 0)
    .toLocaleString("en-IN")
    .replace("-", "−");
/** Server and browser must write the same digits. */
export const px = (value: number) => Math.round(value * 100) / 100;

function useGlide(goal: number) {
  const [shown, setShown] = useState(goal);
  const now = useRef(goal);
  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const move = (time: number) => {
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      const gap = goal - now.current;
      now.current =
        Math.abs(gap) < 1e-3
          ? goal
          : now.current + gap * (1 - Math.exp(-dt * 9));
      setShown(now.current);
      if (now.current !== goal) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [goal]);
  return shown;
}

const PLAY_SECONDS = 7;

export function StoryFrame({
  story,
  value,
  onChange,
}: {
  story: Story;
  value: number;
  onChange: (value: number) => void;
}) {
  const {
    control,
    scene: Scene,
    plain: Plain,
    model: Model,
    caption,
    seconds = PLAY_SECONDS,
    phone = { view: [0, 0, 640, 380] },
  } = story;
  const [playing, setPlaying] = useState(false);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    if (!wide) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setWide(false);
    };
    window.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [wide]);
  const shown = useGlide(value);
  const live = useRef({ value, onChange });
  useEffect(() => {
    live.current = { value, onChange };
  });
  useEffect(() => {
    if (!playing) return;
    const { min, max } = control;
    let frame = 0;
    let last = performance.now();
    let at = live.current.value;
    if (at > max - (max - min) * 0.02) at = min;
    const move = (time: number) => {
      at += ((max - min) * Math.min(0.05, (time - last) / 1000)) / seconds;
      last = time;
      live.current.onChange(Math.min(max, at));
      if (at < max) frame = requestAnimationFrame(move);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [playing, control, seconds]);
  // A narrow place gets the drawing for phones.
  const box = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const host = box.current;
    if (!host) return;
    const measure = () => setNarrow(host.clientWidth < 520);
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(host);
    return () => resize.disconnect();
  }, []);
  const view = narrow ? phone.view : [0, 0, 640, 380];
  const digits = Math.max(0, Math.ceil(-Math.log10(control.step)));
  return (
    <figure
      className={
        wide
          ? "fixed inset-0 z-[90] flex flex-col bg-white"
          : "overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-xs"
      }
    >
      {Model ? (
        <div className={wide ? "min-h-0 flex-1" : "h-[350px] sm:h-[430px]"}>
          <Model value={value} />
        </div>
      ) : Plain ? (
        <div
          className={
            wide ? "flex min-h-0 flex-1 items-center justify-center" : ""
          }
          style={wide ? { containerType: "size" } : undefined}
        >
          <Plain
            v={shown}
            full={wide}
            onMove={(next) => {
              setPlaying(false);
              onChange(next);
            }}
          />
        </div>
      ) : (
        Scene && (
          <>
            <div
              ref={box}
              className={
                wide ? "flex min-h-0 flex-1 items-center justify-center" : ""
              }
              style={wide ? { containerType: "size" } : undefined}
            >
              <svg
                viewBox={view.join(" ")}
                className="mx-auto block select-none"
                style={{
                  width: wide
                    ? `min(100cqw, ${((100 * view[2]) / view[3]).toFixed(2)}cqh)`
                    : "100%",
                }}
                role="img"
                aria-label={story.title}
                fontFamily="inherit"
              >
                <DeviceLook
                  value={{
                    phone: narrow,
                    text: narrow ? (phone.text ?? 1) : 1,
                  }}
                >
                  <Scene v={shown} />
                </DeviceLook>
              </svg>
            </div>
            {caption && (
              <p className="border-t border-[#E5E5E5] bg-white px-4 py-3 text-center text-[15px] font-semibold leading-6 text-neutral-900">
                {caption(shown)}
              </p>
            )}
          </>
        )
      )}
      <figcaption
        className={`border-t border-[#E5E5E5] p-4 ${wide ? "mx-auto w-full max-w-4xl shrink-0" : ""}`}
      >
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? "Pause" : "Play"}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#C0222E] text-white transition-colors hover:bg-[#a61c27]"
          >
            {playing ? (
              <Pause className="h-4 w-4 text-white" />
            ) : (
              <Play className="h-4 w-4 text-white" />
            )}
          </button>
          <div className="min-w-0 flex-1">
            <Slider
              label={control.label}
              unit={control.unit}
              min={control.min}
              max={control.max}
              step={control.step}
              value={value}
              display={control.display?.(value) ?? num(value, digits)}
              onChange={(next) => {
                setPlaying(false);
                onChange(next);
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => setWide(!wide)}
            aria-label={
              wide ? "Make the picture small" : "Make the picture large"
            }
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-black transition-colors hover:border-black"
          >
            {wide ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
        <dl className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-3 [@media(max-height:480px)]:hidden">
          {story.readouts(value).map(([label, text]) => (
            <div key={label} className="rounded-lg bg-neutral-50 px-3 py-2">
              <dt className="text-[11px] leading-4 text-neutral-600">
                {label}
              </dt>
              <dd className="text-sm font-bold tabular-nums text-neutral-900">
                {text}
              </dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}

/** Picture that keeps its own slider value, for the lesson pages. */
export function LessonFrame({ story, tip }: { story: Story; tip?: string }) {
  const [value, setValue] = useState(story.control.initial);
  return (
    <div className="mx-auto max-w-2xl py-2">
      {tip && (
        <p className="mb-2 text-center text-sm font-semibold text-neutral-900">
          {tip}
        </p>
      )}
      <StoryFrame story={story} value={value} onChange={setValue} />
    </div>
  );
}

/* ---------- Parts for the drawings ---------- */

export function Person({
  x,
  y,
  size = 1,
  shirt = "#C0222E",
  pants = "#334155",
  hair = "#2B211C",
  skin = "#E0A878",
  girl = false,
  left = 20,
  right = -20,
  flip = false,
}: {
  /** Place of the feet. */
  x: number;
  y: number;
  size?: number;
  shirt?: string;
  pants?: string;
  hair?: string;
  skin?: string;
  girl?: boolean;
  /** Angles of the arms: 0 hangs down, 90 points outwards. */
  left?: number;
  right?: number;
  flip?: boolean;
}) {
  const arm = (side: 1 | -1, angle: number) => (
    <g transform={`translate(${side * 15} -86) rotate(${-side * angle})`}>
      <path d="M0 0V22" stroke={shirt} strokeWidth="10" strokeLinecap="round" />
      <path d="M0 22V40" stroke={skin} strokeWidth="8" strokeLinecap="round" />
    </g>
  );
  return (
    <g
      transform={`translate(${px(x)} ${px(y)}) scale(${flip ? -size : size} ${size})`}
    >
      <ellipse cy="1" rx="26" ry="5" fill="#0F172A" opacity="0.16" />
      {girl && (
        <path d="M-17 -118Q-24 -92 -17 -82H17Q24 -92 17 -118Z" fill={hair} />
      )}
      <path
        d="M-8 -42V-3M8 -42V-3"
        stroke={pants}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M-8 -2H-15M8 -2H15"
        stroke="#1E293B"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {arm(-1, Math.abs(left))}
      <path
        d={
          girl
            ? "M-14 -92H14L22 -36H-22Z"
            : "M-17 -84Q-17 -93 -8 -93H8Q17 -93 17 -84V-40H-17Z"
        }
        fill={shirt}
        strokeLinejoin="round"
      />
      {arm(1, Math.abs(right))}
      <rect x="-5" y="-101" width="10" height="11" fill={skin} />
      <circle cy="-114" r="16" fill={skin} />
      <path
        d="M-17 -114Q-18 -133 0 -133Q18 -133 17 -114Q10 -124 0 -123Q-10 -124 -17 -114Z"
        fill={hair}
      />
      <circle cx="-5.5" cy="-113" r="2" fill="#1E293B" />
      <circle cx="5.5" cy="-113" r="2" fill="#1E293B" />
      <path
        d="M-5 -106Q0 -101 5 -106"
        fill="none"
        stroke="#8A3B2A"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Speech bubble. The tail points to (tx, ty). */
export function Bubble({
  x,
  y,
  lines,
  to,
}: {
  x: number;
  y: number;
  lines: string[];
  to: [number, number];
}) {
  // A phone shows the sentence below the picture instead.
  const { phone } = useLook();
  const wide = Math.max(...lines.map(({ length }) => length)) * 7.4 + 24;
  const high = lines.length * 18 + 16;
  const [tx, ty] = to;
  const root = Math.min(x + wide - 26, Math.max(x + 12, tx - 7));
  const base = ty > y ? y + high - 1 : y + 1;
  if (phone) return null;
  return (
    <g>
      <path
        d={`M${root} ${base}L${tx} ${ty}L${root + 16} ${base}Z`}
        fill="#fff"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      <rect
        x={x}
        y={y}
        width={wide}
        height={high}
        rx="12"
        fill="#fff"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      <path
        d={`M${root + 1.5} ${base}H${root + 14.5}`}
        stroke="#fff"
        strokeWidth="3"
      />
      {lines.map((line, i) => (
        <text
          key={i}
          x={x + wide / 2}
          y={y + 21 + i * 18}
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="600"
          fill="#1E293B"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** Small label with a coloured edge. */
export function Tag({
  x,
  y,
  children,
  color = "#C0222E",
}: {
  x: number;
  y: number;
  children: string;
  color?: string;
}) {
  const { text } = useLook();
  const wide = children.length * 7.6 + 18;
  const at = Math.min(
    636 - (wide * text) / 2,
    Math.max(4 + (wide * text) / 2, x),
  );
  return (
    <g transform={`translate(${px(at)} ${px(y)}) scale(${text})`}>
      <rect
        x={-wide / 2}
        y="-13"
        width={wide}
        height="26"
        rx="8"
        fill="#fff"
        stroke={color}
        strokeWidth="1.8"
      />
      <text
        textAnchor="middle"
        y="4.8"
        fontSize="13.5"
        fontWeight="700"
        fill="#111827"
      >
        {children}
      </text>
    </g>
  );
}

export function Arrow({
  from,
  to,
  color = "#C0222E",
  width = 5,
}: {
  from: [number, number];
  to: [number, number];
  color?: string;
  width?: number;
}) {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const far = Math.hypot(dx, dy);
  if (far < 4) return null;
  const [ux, uy] = [dx / far, dy / far];
  const head = Math.min(width * 2.9, far * 0.7);
  const [bx, by] = [to[0] - ux * head, to[1] - uy * head];
  const side = width * 1.6;
  return (
    <g fill={color} stroke={color}>
      <line
        x1={px(from[0])}
        y1={px(from[1])}
        x2={px(bx)}
        y2={px(by)}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <path
        d={`M${px(to[0])} ${px(to[1])}L${px(bx - uy * side)} ${px(by + ux * side)}L${px(bx + uy * side)} ${px(by - ux * side)}Z`}
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Sky with sun, clouds and hills. The ground begins at `ground`. */
export function Outdoors({ ground, id }: { ground: number; id: string }) {
  const cloud = (x: number, y: number, s: number) => (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      fill="#fff"
      opacity="0.92"
    >
      <circle r="16" />
      <circle cx="20" cy="-7" r="20" />
      <circle cx="42" r="15" />
      <rect x="-14" y="-2" width="70" height="17" rx="8" />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FD0FF" />
          <stop offset="1" stopColor="#EAF7FF" />
        </linearGradient>
        <linearGradient id={`${id}-grass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8BD26B" />
          <stop offset="1" stopColor="#4FA34A" />
        </linearGradient>
      </defs>
      <rect width="640" height="380" fill={`url(#${id}-sky)`} />
      <circle cx="575" cy="52" r="40" fill="#FFE27A" opacity="0.35" />
      <circle cx="575" cy="52" r="26" fill="#FFD23F" />
      {cloud(180, 44, 1)}
      {cloud(400, 62, 0.75)}
      <path
        d={`M0 ${ground}Q90 ${ground - 62} 210 ${ground - 14}T430 ${ground - 22}T640 ${ground - 34}V${ground}Z`}
        fill="#A9DDA0"
      />
      <rect
        y={ground}
        width="640"
        height={380 - ground}
        fill={`url(#${id}-grass)`}
      />
    </g>
  );
}
