"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

type SeriesKey = "3d" | "4d" | "5d";

interface ElementPoint {
  symbol: string;
  dh: number;
  group: number;
  special: boolean;
}

interface SeriesData {
  series: SeriesKey;
  color: string;
  items: ElementPoint[];
}

const RAW_DATA: SeriesData[] = [
  {
    series: "3d",
    color: "#C0222E",
    items: (
      [
        ["Sc", 326],
        ["Ti", 473],
        ["V", 515],
        ["Cr", 397],
        ["Mn", 281],
        ["Fe", 416],
        ["Co", 425],
        ["Ni", 430],
        ["Cu", 339],
        ["Zn", 130],
      ] as const
    ).map(([symbol, dh], i) => ({
      symbol,
      dh,
      group: 3 + i,
      special: ["Mn", "Zn", "Cd", "Hg"].includes(symbol),
    })),
  },
  {
    series: "4d",
    color: "#2563eb",
    items: (
      [
        ["Y", 422],
        ["Zr", 609],
        ["Nb", 726],
        ["Mo", 658],
        ["Tc", 677],
        ["Ru", 643],
        ["Rh", 556],
        ["Pd", 378],
        ["Ag", 285],
        ["Cd", 112],
      ] as const
    ).map(([symbol, dh], i) => ({
      symbol,
      dh,
      group: 3 + i,
      special: ["Mn", "Zn", "Cd", "Hg"].includes(symbol),
    })),
  },
  {
    series: "5d",
    color: "#16a34a",
    items: (
      [
        ["La", 431],
        ["Hf", 619],
        ["Ta", 782],
        ["W", 849],
        ["Re", 775],
        ["Os", 791],
        ["Ir", 665],
        ["Pt", 565],
        ["Au", 366],
        ["Hg", 61],
      ] as const
    ).map(([symbol, dh], i) => ({
      symbol,
      dh,
      group: 3 + i,
      special: ["Mn", "Zn", "Cd", "Hg"].includes(symbol),
    })),
  },
];

const X0 = 58;
const X1 = 855;
const Y0 = 28;
const Y1 = 370;
const MAX_DH = 900;

const toX = (group: number) => X0 + ((group - 3) * (X1 - X0)) / 9;
const toY = (dh: number) => Y1 - (dh / MAX_DH) * (Y1 - Y0);

export default function AtomisationEnthalpyExplorerPage() {
  const [filter, setFilter] = useState<"all" | SeriesKey>("all");
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [unpaired, setUnpaired] = useState(5);

  const [hovered, setHovered] = useState<{
    symbol: string;
    series: SeriesKey;
    dh: number;
    special: boolean;
    px: number;
    py: number;
  } | null>(null);

  const [selected, setSelected] = useState<{
    symbol: string;
    series: SeriesKey;
    dh: number;
    group: number;
    special: boolean;
  }>({
    symbol: "W",
    series: "5d",
    dh: 849,
    group: 6,
    special: false,
  });

  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let last = performance.now();
    const durationMs = 4500;

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setProgress((prev) => {
        const next = prev + dt / durationMs;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const handleFilterChange = (next: "all" | SeriesKey) => {
    setFilter(next);
    setProgress(0);
    setPlaying(true);
    setHovered(null);
  };

  const handlePlayToggle = () => {
    if (progress >= 1) {
      setProgress(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  const visibleSeries = useMemo(
    () =>
      RAW_DATA.filter((d) =>
        filter === "all" ? true : d.series === filter
      ),
    [filter]
  );

  // Reach 12.35 at progress = 1 so Group 12 finishes popping in cleanly
  const currentGroupCursor = 3 + progress * 9.35;

  const bondResult =
    unpaired >= 4
      ? "High ΔₐH° (strong metal–metal bonding)"
      : unpaired >= 2
        ? "Moderate ΔₐH° (intermediate bonding)"
        : "Low ΔₐH° (weak metallic bonding)";

  const inspectItem = (
    item: ElementPoint,
    series: SeriesKey,
    e?: React.MouseEvent<SVGCircleElement>
  ) => {
    setSelected({
      symbol: item.symbol,
      series,
      dh: item.dh,
      group: item.group,
      special: item.special,
    });
    if (e && svgRef.current) {
      const rect = svgRef.current.getBoundingClientRect();
      setHovered({
        symbol: item.symbol,
        series,
        dh: item.dh,
        special: item.special,
        px: Math.min(e.clientX - rect.left + 12, rect.width - 155),
        py: Math.max(4, e.clientY - rect.top - 10),
      });
    }
  };

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Enthalpies of Atomisation{" "}
          <span className="text-[#C0222E]">(3d, 4d &amp; 5d)</span>
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Compare enthalpies of atomisation (&Delta;<sub>a</sub>H&deg; in kJ
          mol&#x207B;&sup1;) across Groups 3–12 to observe metallic bond
          strength.
        </p>
      </header>

      {/* Main Chart + Study Summary */}
      <div className="grid items-stretch gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        {/* Chart Card */}
        <section className="flex flex-col rounded-2xl border border-neutral-200 bg-white">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-3.5">
            <div className="inline-flex rounded-lg border border-neutral-200 bg-neutral-50 p-0.5">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "3d", label: "3d" },
                  { id: "4d", label: "4d" },
                  { id: "5d", label: "5d" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                    filter === tab.id
                      ? "bg-white text-[#C0222E] shadow-xs"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePlayToggle}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#a61c27]"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              ) : progress >= 1 ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>

          {/* Plot Area */}
          <div className="relative flex-1 px-4 pb-2 pt-4">
            {hovered && (
              <div
                className="pointer-events-none absolute z-10 min-w-[140px] rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs shadow-md"
                style={{ left: hovered.px, top: hovered.py }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <strong className="text-sm font-bold text-[#C0222E]">
                    {hovered.symbol}
                  </strong>
                  <span className="text-[11px] text-neutral-500">
                    {hovered.series}
                  </span>
                </div>
                <div className="mt-0.5 font-semibold text-neutral-900">
                  {hovered.dh} kJ mol&#x207B;&sup1;
                </div>
              </div>
            )}

            <svg
              ref={svgRef}
              viewBox="0 0 900 435"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="Animated enthalpy of atomisation graph for 3d, 4d, and 5d transition metals"
            >
              {[0, 150, 300, 450, 600, 750, 900].map((v) => {
                const yy = toY(v);
                return (
                  <g key={v}>
                    <line
                      x1={X0}
                      y1={yy}
                      x2={X1}
                      y2={yy}
                      stroke={v === 0 ? "#a3a3a3" : "#f0eded"}
                      strokeWidth="1"
                    />
                    <text
                      x={X0 - 10}
                      y={yy + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="#737373"
                    >
                      {v}
                    </text>
                  </g>
                );
              })}

              <line x1={X0} y1={Y0} x2={X0} y2={Y1} stroke="#a3a3a3" />

              <text x="16" y="16" fontSize="11.5" fontWeight="500" fill="#525252">
                &Delta;H / kJ mol&#x207B;&sup1;
              </text>

              {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((g) => (
                <text
                  key={g}
                  x={toX(g)}
                  y={Y1 + 22}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#525252"
                >
                  {g}
                </text>
              ))}

              <text
                x={(X0 + X1) / 2}
                y="422"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="500"
                fill="#525252"
              >
                Periodic-table group
              </text>

              {visibleSeries.map((seriesObj) => {
                const polyPts: string[] = [];
                const items = seriesObj.items;

                for (let i = 0; i < items.length; i++) {
                  const pt = items[i];
                  if (currentGroupCursor >= pt.group) {
                    polyPts.push(`${toX(pt.group)},${toY(pt.dh)}`);
                  } else if (i > 0 && currentGroupCursor > items[i - 1].group) {
                    const prev = items[i - 1];
                    const frac =
                      (currentGroupCursor - prev.group) /
                      (pt.group - prev.group);
                    const ix =
                      toX(prev.group) + frac * (toX(pt.group) - toX(prev.group));
                    const iy =
                      toY(prev.dh) + frac * (toY(pt.dh) - toY(prev.dh));
                    polyPts.push(`${ix},${iy}`);
                    break;
                  } else {
                    break;
                  }
                }

                return (
                  <g key={seriesObj.series}>
                    {polyPts.length >= 2 && (
                      <polyline
                        points={polyPts.join(" ")}
                        fill="none"
                        stroke={seriesObj.color}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}

                    {items.map((pt) => {
                      if (currentGroupCursor < pt.group) return null;
                      const cx = toX(pt.group);
                      const cy = toY(pt.dh);
                      const pop = Math.min(
                        1,
                        (currentGroupCursor - pt.group) * 3.5 + 0.35
                      );
                      const isSel =
                        selected.symbol === pt.symbol &&
                        selected.series === seriesObj.series;
                      const r = (isSel ? 8.5 : pt.special ? 6 : 5) * pop;

                      const labelDy =
                        filter === "all" && pt.symbol === "Y"
                          ? -11
                          : filter === "all" && pt.symbol === "La"
                            ? 18
                            : filter === "all" && pt.symbol === "Hf"
                              ? -11
                              : filter === "all" && pt.symbol === "Zr"
                                ? 18
                                : -11;

                      return (
                        <g key={pt.symbol}>
                          <circle
                            cx={cx}
                            cy={cy}
                            r={r}
                            fill={pt.special ? "#d97706" : seriesObj.color}
                            stroke="#171717"
                            strokeWidth={isSel ? 2.5 : 1.5}
                            className="cursor-pointer outline-none"
                            tabIndex={0}
                            role="button"
                            aria-label={`${pt.symbol}, ${seriesObj.series} series, atomisation enthalpy ${pt.dh} kJ per mol`}
                            onPointerEnter={(e) =>
                              inspectItem(pt, seriesObj.series, e)
                            }
                            onPointerMove={(e) =>
                              inspectItem(pt, seriesObj.series, e)
                            }
                            onPointerLeave={() => setHovered(null)}
                            onClick={(e) =>
                              inspectItem(pt, seriesObj.series, e)
                            }
                            onFocus={() => inspectItem(pt, seriesObj.series)}
                          />
                          <text
                            x={cx}
                            y={cy + labelDy}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="700"
                            fill={pt.special ? "#b45309" : seriesObj.color}
                            opacity={pop}
                          >
                            {pt.symbol}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-5 border-t border-neutral-100 px-5 py-3 text-xs text-neutral-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C0222E]" />
              3d series (series 1)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
              4d series (series 2)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#16a34a]" />
              5d series (series 3)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d97706]" />
              Notable low values (Mn, Zn, Cd, Hg)
            </span>
          </div>
        </section>

        {/* Right Study Sidebar */}
        <aside className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="space-y-4">
            {/* Selected Element Card */}
            <div className="rounded-xl border border-[#C0222E]/20 bg-[#C0222E]/[0.04] p-4">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <span>Selected element</span>
                <span>
                  {selected.series} &middot; Group {selected.group}
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-[#C0222E]">
                  {selected.symbol}
                </span>
                <span className="text-lg font-bold text-neutral-900">
                  {selected.dh} kJ mol&#x207B;&sup1;
                </span>
              </div>
              {selected.special ? (
                <p className="mt-1.5 text-xs font-medium text-amber-700">
                  Low atomisation enthalpy due to stable d&#x2075; (Mn) or
                  filled d&sup1;&sup0; (Zn, Cd, Hg) subshell.
                </p>
              ) : selected.symbol === "W" ? (
                <p className="mt-1.5 text-xs text-neutral-600">
                  Highest enthalpy of atomisation across all three series.
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-neutral-600">
                  Click or hover any point on the chart to inspect.
                </p>
              )}
            </div>

            {/* 3 Key Points */}
            <div>
              <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Key trend notes
              </h2>
              <div className="divide-y divide-neutral-100 text-xs leading-5">
                <div className="py-2.5">
                  <strong className="text-neutral-900">
                    1. Peaks near the middle
                  </strong>
                  <p className="mt-0.5 text-neutral-600">
                    More unpaired <em>d</em>-electrons give stronger metal–metal
                    bonding and higher &Delta;<sub>a</sub>H&deg;.
                  </p>
                </div>
                <div className="py-2.5">
                  <strong className="text-neutral-900">
                    2. 5d &gt; 4d &gt; 3d series
                  </strong>
                  <p className="mt-0.5 text-neutral-600">
                    Heavier transition metals form stronger metal–metal bonds
                    than 3d elements.
                  </p>
                </div>
                <div className="py-2.5">
                  <strong className="text-neutral-900">
                    3. Sharp drop at Group 12
                  </strong>
                  <p className="mt-0.5 text-neutral-600">
                    Zn, Cd, and Hg lack unpaired <em>d</em>-electrons, resulting
                    in the lowest atomisation enthalpies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs text-neutral-600">
            <strong className="text-neutral-800">Peak value:</strong> Tungsten
            (W) at <strong className="text-neutral-900">849 kJ mol&#x207B;&sup1;</strong>
          </div>
        </aside>
      </div>

      {/* Bottom 2-Column Study Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Unpaired d-electrons &amp; &Delta;<sub>a</sub>H&deg;
            </h2>
            <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-bold text-neutral-900">
              {unpaired} / 5
            </span>
          </div>

          <div className="mt-3 grid grid-cols-6 gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setUnpaired(n)}
                className={`cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition-colors ${
                  unpaired === n
                    ? "border-[#C0222E] bg-[#C0222E] text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                {n}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  className="inline-block h-3 w-3 rounded-full bg-[#C0222E] transition-opacity"
                  style={{ opacity: i < unpaired ? 1 : 0.15 }}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-neutral-800">
              {bondResult}
            </span>
          </div>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Why are 4d &amp; 5d values higher than 3d?
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-neutral-700">
            Metals of the <strong>4d</strong> and <strong>5d</strong> series
            have greater enthalpy of atomisation than corresponding{" "}
            <strong>3d</strong> elements because their more diffuse{" "}
            <em>d</em>-orbitals overlap more effectively to form stronger
            metal–metal bonds.
          </p>
        </section>
      </div>
    </div>
  );
}
