"use client";

import React, { useState, useId } from "react";
import { useSearchParams } from "next/navigation";
import { PageShell, Block, Slider } from "./formula-ui";
import { experiments, fmt, type Experiment } from "./index";

function Plot({
  item,
  values,
  update,
}: {
  item: Experiment;
  values: number[];
  update: (index: number, value: number) => void;
}) {
  const id = useId();
  const [point, ...params] = values;
  const left = item.start ?? 0;
  const right = item.limit?.(...params) ?? item.fields[0][2];
  const samples = Array.from(
    { length: 201 },
    (_, i) => left + ((right - left) * i) / 200,
  );
  const f = (x: number) => item.curve(x, ...params);
  const g = (x: number) => item.other?.(x, ...params) ?? 0;
  const ys = [...samples.map(f), ...samples.map(g), 0];
  const bottom = Math.min(...ys);
  const ceiling = Math.max(...ys);
  const span = ceiling - bottom || 1;
  const X = (x: number) => 86 + (488 * (x - left)) / (right - left);
  const Y = (y: number) => 310 - (265 * (y - bottom)) / span;
  const line = (fn: (x: number) => number) =>
    samples.map((x) => `${X(x)},${Y(fn(x))}`).join(" ");
  const rate = item.slug === "average-rate" || item.slug === "product-rate";
  const profile = item.fields[0][0] === "Reaction coordinate";
  const t = rate ? params[2] : 0;
  const slope =
    (item.slug === "average-rate" ? -1 : 1) *
    params[0] *
    params[1] *
    Math.exp(-params[1] * t);
  const drag = (event: React.PointerEvent<SVGSVGElement>) => {
    const svg = event.currentTarget;
    const bounds = svg.getScreenCTM();
    if (!bounds) return;
    const x = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      bounds.inverse(),
    ).x;
    update(0, left + ((x - 86) * (right - left)) / 488);
  };
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  return (
    <div className="overflow-x-auto">
      <svg
        viewBox="0 0 610 380"
        role="img"
        aria-label={item.graph}
        className="w-full min-w-[390px] cursor-crosshair touch-none text-[13px]"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e);
        }}
      >
        <defs>
          <clipPath id={id}>
            <rect x="86" y="20" width="488" height="291" />
          </clipPath>
        </defs>
        <text x="86" y="16" fontWeight="600">
          {item.y}
        </text>
        <text x="330" y="368" textAnchor="middle">
          {rate
            ? "Time (s)"
            : item.slug === "distribution"
              ? "Kinetic energy (kJ/mol)"
              : item.fields[0][0]}
        </text>
        {ticks.map((p) => {
          const x = left + (right - left) * p;
          const y = bottom + p * span;
          return (
            <g key={p} fill="#525252">
              <path d={`M86 ${Y(y)}H574 M${X(x)} 45V310`} stroke="#e5e5e5" />
              <text x="78" y={Y(y) + 4} textAnchor="end">
                {Number(y.toPrecision(3))}
              </text>
              <text x={X(x)} y="333" textAnchor="middle">
                {fmt(x)}
              </text>
            </g>
          );
        })}
        <path d={`M86 25V310 M86 ${Y(0)}H574`} stroke="#525252" fill="none" />
        <polyline
          points={line(f)}
          fill="none"
          stroke="#C0222E"
          strokeWidth="3"
        />
        {item.other && (
          <polyline
            points={line(g)}
            fill="none"
            stroke="#047857"
            strokeWidth="2.5"
            strokeDasharray="6 3"
          />
        )}
        {item.slug === "distribution" && (
          <>
            <polygon
              points={`${X(point)},310 ${X(point)},${Y(f(point))} ${samples
                .filter((x) => x >= point)
                .map((x) => `${X(x)},${Y(f(x))}`)
                .join(" ")} 574,310`}
              fill="#C0222E"
              opacity="0.14"
            />
            <path
              d={`M${X(point)} 45V310`}
              stroke="#0284c7"
              strokeDasharray="5 4"
            />
            <text x={X(point)} y="37" textAnchor="middle">
              Eₐ
            </text>
          </>
        )}
        {profile && (
          <g fill="#525252">
            <path
              d={`M86 ${Y(f(0))}H330V${Y(f(0.5))} M574 ${Y(f(1))}H495V${Y(f(0))}H330`}
              fill="none"
              stroke="#525252"
              strokeDasharray="4 3"
            />
            <text x="339" y={(Y(f(0)) + Y(f(0.5))) / 2}>
              Eₐ
            </text>
            <text x="480" y={Y(f(1)) + 16}>
              ΔH
            </text>
            <text x="92" y={Y(f(0)) - 9}>
              Eᵣ
            </text>
            <text x="550" y={Y(f(1)) - 9}>
              Eₚ
            </text>
          </g>
        )}
        {rate && (
          <g clipPath={`url(#${id})`}>
            <polyline
              points={line((x) => f(t) + slope * (x - t))}
              fill="none"
              stroke="#047857"
              strokeWidth="2"
            />
            <path
              d={`M86 ${Y(f(t))}H${X(t)}V310`}
              stroke="#64748b"
              fill="none"
              strokeDasharray="5 3"
            />
            <path
              d={`M${X(t)} ${Y(f(t))} L${X(point)} ${Y(f(point))}`}
              stroke="#0284c7"
              strokeWidth="2"
            />
            <circle cx={X(t)} cy={Y(f(t))} r="5" fill="#047857" />
          </g>
        )}
        <path
          d={`M86 ${Y(f(point))}H${X(point)}V310`}
          fill="none"
          stroke="#0284c7"
          strokeDasharray="5 4"
        />
        <circle
          cx={X(point)}
          cy={Y(f(point))}
          r="9"
          fill="#0EA5E9"
          stroke="white"
          strokeWidth="2.5"
        />
      </svg>
      <p className="text-xs text-neutral-600">
        Drag the blue point or use the sliders.{" "}
        {rate
          ? "Blue: secant · Green: tangent at t₁."
          : item.other
            ? `Green dashed curve: ${item.legend}.`
            : ""}
      </p>
    </div>
  );
}

export default function Widget({ slug }: { slug: string }) {
  const item = experiments.find((entry) => entry.slug === slug)!;
  const search = useSearchParams();
  const [tab, setTab] = useState<"formula" | "graph">(
    search.get("eq") === "graph" ? "graph" : "formula",
  );
  const defaults = item.fields.map((field) => field[4]);
  const [values, setValues] = useState(defaults);
  const rate = slug === "average-rate" || slug === "product-rate";
  const limit = (v: number[]) =>
    Math.min(item.fields[0][2], item.limit?.(...v.slice(1)) ?? Infinity);
  const update = (index: number, value: number) => {
    const next = [...values];
    const [, lo, hi, step] = item.fields[index];
    next[index] = Math.min(
      hi,
      Math.max(lo, Number((Math.round(value / step) * step).toFixed(6))),
    );
    next[0] = Math.min(next[0], limit(next));
    if (rate) {
      if (index === 3) next[3] = Math.min(next[3], next[0] - 1);
      else next[0] = Math.max(next[0], next[3] + 1);
    }
    setValues(next);
  };
  const controls = (
    <div className="space-y-5">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
        Controls
      </h2>
      {item.fields.map(([label, min, max, step], i) => (
        <div key={label}>
          <Slider
            label={label}
            min={min}
            max={i === 0 ? limit(values) : max}
            step={step}
            value={values[i]}
            onChange={(v) => update(i, v)}
          />
        </div>
      ))}
      <button
        className="rounded-lg border border-neutral-200 px-3 py-2 text-sm font-semibold hover:bg-neutral-50"
        onClick={() => setValues(defaults)}
      >
        Reset values
      </button>
    </div>
  );
  const [x, ...params] = values;
  const result = item.curve(x, ...params);
  const content = (
    <div className="space-y-4">
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <Block tex={item.formula} />
        {tab === "graph" ? (
          <Plot item={item} values={values} update={update} />
        ) : (
          <dl className="divide-y divide-neutral-100 text-sm">
            {item.fields.map(([label], i) => (
              <div className="flex justify-between py-2" key={label}>
                <dt>{label}</dt>
                <dd>{fmt(values[i])}</dd>
              </div>
            ))}
          </dl>
        )}
        <output
          aria-live="polite"
          className="block rounded-xl bg-red-50 p-3 font-semibold text-[#C0222E]"
        >
          {item.y}: {fmt(result)}
        </output>
      </section>
      <section className="space-y-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-sm leading-6 sm:p-5">
        <h2 className="font-semibold uppercase tracking-wider text-neutral-500">
          Observe the changes
        </h2>
        <p className="font-medium">{item.explain(x, ...params)}</p>
        <p>{item.observe}</p>
      </section>
    </div>
  );
  return (
    <PageShell
      title={item.title}
      subtitle={item.graph}
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={content}
    />
  );
}
