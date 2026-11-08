"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import {
  Plus,
  RotateCcw,
  Play,
  Pause,
  Thermometer,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Info,
  Flame,
  Snowflake,
} from "lucide-react";

interface FallingParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: "falling" | "dispersing" | "dissolved" | "settling" | "settled";
  radius: number;
  opacity: number;
  color: string;
}

export function SaturationComparisonSimulator() {
  // State: Solute mass & Temperature
  const [temperature, setTemperature] = useState<number>(25); // 20°C to 80°C
  const [totalAddedMass, setTotalAddedMass] = useState<number>(15); // grams added to 100g water
  const [isSpoonAnimating, setIsSpoonAnimating] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [justReachedSaturation, setJustReachedSaturation] = useState<boolean>(false);
  const [temperatureNote, setTemperatureNote] = useState<string>("");

  // Animation normalized progress (0.0 to 1.0)
  const [spoonProgress, setSpoonProgress] = useState<number>(0);
  const [spoonActiveAmount, setSpoonActiveAmount] = useState<number>(0);

  // Dynamic particles inside the beaker
  const [beakerParticles, setBeakerParticles] = useState<FallingParticle[]>([]);

  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);
  const prevTempRef = useRef<number>(25);

  // Saturation solubility limit as function of temperature for standard conceptual endothermic solid:
  // Formula: 25.0 + (T - 20) * 0.5 g per 100g water (e.g. 25g at 20°C, 40g at 50°C, 55g at 80°C)
  const saturationLimit = Math.round((25 + (temperature - 20) * 0.5) * 10) / 10;
  const dissolvedMass = Math.min(totalAddedMass, saturationLimit);
  const undissolvedMass = Math.max(0, Math.round((totalAddedMass - dissolvedMass) * 10) / 10);
  const isSaturated = totalAddedMass >= saturationLimit;
  const hasExcessSolid = undissolvedMass > 0;

  // Initialize baseline dissolved particles inside beaker on mount
  useEffect(() => {
    const initialCount = Math.min(30, Math.round(dissolvedMass * 1.5));
    const initParticles: FallingParticle[] = [];
    for (let i = 0; i < initialCount; i++) {
      initParticles.push({
        id: i,
        x: 360 + Math.random() * 160,
        y: 225 + Math.random() * 105,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3,
        phase: "dissolved",
        radius: 2.2,
        opacity: 0.85,
        color: "#6366F1",
      });
    }
    setBeakerParticles(initParticles);
  }, []);

  // Handle temperature changes and dissolution/crystallisation feedback
  const handleTemperatureChange = (newTemp: number) => {
    const oldTemp = prevTempRef.current;
    prevTempRef.current = newTemp;
    setTemperature(newTemp);

    const oldLimit = Math.round((25 + (oldTemp - 20) * 0.5) * 10) / 10;
    const newLimit = Math.round((25 + (newTemp - 20) * 0.5) * 10) / 10;

    if (newTemp > oldTemp) {
      if (undissolvedMass > 0) {
        const dissolvedExtra = Math.min(undissolvedMass, Math.round((newLimit - oldLimit) * 10) / 10);
        setTemperatureNote(
          `Heating to ${newTemp}°C raised solubility limit to ${newLimit} g. Dissolved ${dissolvedExtra} g of previously undissolved sediment!`
        );
      } else {
        setTemperatureNote(
          `Heating to ${newTemp}°C expanded solubility limit from ${oldLimit} g to ${newLimit} g per 100 g H₂O.`
        );
      }
    } else if (newTemp < oldTemp) {
      if (totalAddedMass > newLimit) {
        const crystallised = Math.round((Math.min(totalAddedMass, oldLimit) - newLimit) * 10) / 10;
        if (crystallised > 0) {
          setTemperatureNote(
            `Cooling to ${newTemp}°C lowered solubility limit to ${newLimit} g. Precipitated ${crystallised} g as crystals at the bottom.`
          );
        }
      } else {
        setTemperatureNote(
          `Cooling to ${newTemp}°C reduced solubility limit to ${newLimit} g per 100 g H₂O.`
        );
      }
    }
  };

  // Run the full physical spoon addition animation
  const startSpoonAddition = useCallback(
    (amountToAdd: number) => {
      if (isSpoonAnimating) return;

      setIsSpoonAnimating(true);
      setIsPaused(false);
      setSpoonActiveAmount(amountToAdd);
      setSpoonProgress(0);

      // Animation duration: 2400ms for +1g, 2700ms for +2g, 3200ms for +5g
      const DURATION = 2200 + amountToAdd * 180;
      startTimeRef.current = performance.now();

      let particlesSpawned = false;

      const animate = (now: number) => {
        if (isPaused) {
          animFrameRef.current = requestAnimationFrame(animate);
          return;
        }

        const elapsed = now - startTimeRef.current;
        const progress = Math.min(1, elapsed / DURATION);
        setSpoonProgress(progress);

        // At progress 0.68 to 0.78, spoon tilts and drops particles into beaker
        if (progress >= 0.68 && !particlesSpawned) {
          particlesSpawned = true;
          // Spawn falling particles from spoon tip (x ~ 420, y ~ 130)
          const particleCount = amountToAdd * 6; // 6, 12, or 30 particles
          const newParticles: FallingParticle[] = [];

          for (let i = 0; i < particleCount; i++) {
            newParticles.push({
              id: Date.now() + i,
              x: 418 + (Math.random() - 0.5) * 16,
              y: 135 + Math.random() * 8,
              vx: (Math.random() - 0.5) * 1.2,
              vy: 2.2 + Math.random() * 1.5,
              phase: "falling",
              radius: 2.4,
              opacity: 0.95,
              color: "#6366F1",
            });
          }

          setBeakerParticles((prev) => [...prev, ...newParticles]);
        }

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(animate);
        } else {
          // Finished addition
          setIsSpoonAnimating(false);
          setSpoonProgress(0);

          // Update total mass
          setTotalAddedMass((prev) => {
            const nextTotal = Math.round((prev + amountToAdd) * 10) / 10;
            // Check if this addition crossed saturation
            if (prev < saturationLimit && nextTotal >= saturationLimit) {
              setJustReachedSaturation(true);
              setTimeout(() => setJustReachedSaturation(false), 3500);
            }
            return nextTotal;
          });
        }
      };

      animFrameRef.current = requestAnimationFrame(animate);
    },
    [isSpoonAnimating, isPaused, saturationLimit]
  );

  // Physics update for particles in beaker (falling through air, then dispersing or settling in water)
  useEffect(() => {
    let frameId: number;

    const updateParticles = () => {
      setBeakerParticles((prev) =>
        prev
          .map((p): FallingParticle => {
            if (p.phase === "falling") {
              const nextY = p.y + p.vy;
              const nextX = p.x + p.vx;
              // Water surface is at y = 210
              if (nextY >= 210) {
                // Determine whether it will dissolve or settle based on saturation
                const willDissolve = !hasExcessSolid && totalAddedMass < saturationLimit;
                return {
                  ...p,
                  x: nextX,
                  y: nextY,
                  vy: 0.8 + Math.random() * 0.6, // Slows down in liquid
                  phase: willDissolve ? ("dispersing" as const) : ("settling" as const),
                };
              }
              return { ...p, x: nextX, y: nextY, vy: p.vy + 0.18 }; // Gravitational acceleration
            } else if (p.phase === "dispersing") {
              const nextY = p.y + p.vy * 0.6;
              const nextX = p.x + p.vx * 0.8;
              const nextOpacity = Math.max(0.2, p.opacity - 0.008);
              const nextRadius = Math.max(1.8, p.radius - 0.006);

              if (nextY > 320 || nextOpacity <= 0.25) {
                return {
                  ...p,
                  x: nextX,
                  y: Math.min(325, nextY),
                  phase: "dissolved",
                  opacity: 0.8,
                  radius: 2.0,
                };
              }
              return {
                ...p,
                x: nextX,
                y: nextY,
                radius: nextRadius,
                opacity: nextOpacity,
              };
            } else if (p.phase === "settling") {
              const nextY = p.y + p.vy;
              // Beaker bottom is at y = 340
              if (nextY >= 340) {
                return {
                  ...p,
                  y: 340 + (Math.random() - 0.5) * 4,
                  vx: 0,
                  vy: 0,
                  phase: "settled",
                  opacity: 0.95,
                  radius: 2.2,
                };
              }
              return { ...p, y: nextY };
            } else if (p.phase === "dissolved") {
              // Gentle thermal brownian oscillation inside solution
              return {
                ...p,
                x: p.x + (Math.random() - 0.5) * 0.4,
                y: Math.max(215, Math.min(330, p.y + (Math.random() - 0.5) * 0.3)),
              };
            }
            return p;
          })
          .filter((p) => p.opacity > 0.1)
      );

      frameId = requestAnimationFrame(updateParticles);
    };

    frameId = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(frameId);
  }, [hasExcessSolid, totalAddedMass, saturationLimit]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const handleReset = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    setIsSpoonAnimating(false);
    setIsPaused(false);
    setSpoonProgress(0);
    setTotalAddedMass(15);
    setTemperature(25);
    prevTempRef.current = 25;
    setTemperatureNote("");
    setJustReachedSaturation(false);

    // Reinitialize baseline particles
    const initParticles: FallingParticle[] = [];
    for (let i = 0; i < 22; i++) {
      initParticles.push({
        id: i,
        x: 360 + Math.random() * 160,
        y: 225 + Math.random() * 105,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3,
        phase: "dissolved",
        radius: 2.2,
        opacity: 0.85,
        color: "#6366F1",
      });
    }
    setBeakerParticles(initParticles);
  };

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  // =========================================================================
  // SPOON PARAMETRIC TRAJECTORY (Smooth Laboratory Scoop & Pour)
  // =========================================================================
  let spoonX = 135;
  let spoonY = 210;
  let spoonAngle = 15;
  let hasPowderInSpoon = false;

  if (isSpoonAnimating) {
    const t = spoonProgress;
    if (t < 0.2) {
      // Step 1 & 2: Dips into solute container powder
      const p = t / 0.2;
      spoonX = 135 - 15 * Math.sin((p * Math.PI) / 2);
      spoonY = 210 + 75 * Math.sin((p * Math.PI) / 2);
      spoonAngle = 15 - 25 * p;
      hasPowderInSpoon = false;
    } else if (t < 0.35) {
      // Step 3: Rises out of container carrying powder
      const p = (t - 0.2) / 0.15;
      spoonX = 120 + 12 * p;
      spoonY = 285 - 135 * p;
      spoonAngle = -10 + 15 * p;
      hasPowderInSpoon = true;
    } else if (t < 0.65) {
      // Step 4 & 5: Glides towards the beaker mouth
      const p = (t - 0.35) / 0.3;
      spoonX = 132 + (412 - 132) * p;
      spoonY = 150 - 32 * Math.sin(p * Math.PI);
      spoonAngle = 5;
      hasPowderInSpoon = true;
    } else if (t < 0.82) {
      // Step 6 & 7: Tilts over beaker mouth to pour particles
      const p = (t - 0.65) / 0.17;
      spoonX = 412;
      spoonY = 118;
      spoonAngle = 5 + 55 * Math.sin(p * Math.PI);
      hasPowderInSpoon = p < 0.35; // Powder empties into beaker
    } else {
      // Step 10: Smoothly returns upright to original rest position
      const p = (t - 0.82) / 0.18;
      spoonX = 412 + (135 - 412) * p;
      spoonY = 118 + (210 - 118) * p;
      spoonAngle = 5 + (15 - 5) * p;
      hasPowderInSpoon = false;
    }
  }

  // Visual status details
  const statusType: "unsaturated" | "saturated" | "excess" = !isSaturated
    ? "unsaturated"
    : hasExcessSolid
    ? "excess"
    : "saturated";

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4 sm:p-6 space-y-6 shadow-xs max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Interactive Laboratory Experiment
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Saturated vs Unsaturated Solution Simulator
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Scoop solid solute into water, observe dynamic dissolution and crystallisation equilibrium, and explore how temperature alters the saturation threshold.
          </p>
        </div>

        {/* Experiment action controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {isSpoonAnimating && (
            <button
              onClick={togglePause}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-semibold text-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-600" /> : <Pause className="w-3.5 h-3.5 text-amber-600" />}
              <span>{isPaused ? "Resume" : "Pause"}</span>
            </button>
          )}

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset Experiment</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. MAIN LABORATORY SCENE (SOLUTE CONTAINER + SPOON + BEAKER) */}
      {/* ============================================================== */}
      <div
        className={`relative w-full bg-[#FAFAFA] border rounded-2xl p-2 sm:p-4 overflow-hidden flex flex-col items-center justify-center transition-all duration-300 ${
          justReachedSaturation
            ? "border-amber-400 ring-4 ring-amber-100 shadow-md"
            : "border-slate-200/90"
        }`}
      >
        {/* Subtle lab bench grid background */}
        <div
          className="absolute inset-0 opacity-[0.25] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#94a3b8 1px, transparent 1px), radial-gradient(#94a3b8 1px, #fafafa 1px)",
            backgroundSize: "24px 24px",
            backgroundPosition: "0 0, 12px 12px",
          }}
        />

        {/* Saturation Flash Banner */}
        {justReachedSaturation && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-2 animate-bounce">
            <AlertCircle className="w-4 h-4 text-white" />
            <span>SATURATION REACHED: Maximum solubility reached at {temperature}°C!</span>
          </div>
        )}

        {/* SVG Laboratory Stage */}
        <svg
          viewBox="0 0 800 420"
          className="w-full h-auto max-h-[420px] drop-shadow-xs relative z-10"
        >
          <defs>
            {/* Laboratory Bench Surface */}
            <linearGradient id="benchGradSat" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="35%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            {/* Glass Sheen */}
            <linearGradient id="glassSheenSat" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
              <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
            </linearGradient>

            {/* Solution Water Fill */}
            <linearGradient id="waterFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                stopColor="#38BDF8"
                stopOpacity={0.25 + Math.min(0.35, (dissolvedMass / 60) * 0.4)}
              />
              <stop
                offset="100%"
                stopColor="#0284C7"
                stopOpacity={0.4 + Math.min(0.4, (dissolvedMass / 60) * 0.45)}
              />
            </linearGradient>

            {/* Solute Powder Fill in Jar */}
            <linearGradient id="powderGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EEF2F6" />
              <stop offset="50%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            {/* Metal Spoon Gradient */}
            <linearGradient id="spoonMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="40%" stopColor="#CBD5E1" />
              <stop offset="70%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
          </defs>

          {/* Laboratory Bench Surface */}
          <rect x="30" y="356" width="740" height="10" rx="3" fill="url(#benchGradSat)" />
          <line x1="15" y1="356" x2="785" y2="356" stroke="#94A3B8" strokeWidth="1.5" />

          {/* ========================================================== */}
          {/* 1. SOLUTE CONTAINER (Left, centered at x=120) */}
          {/* ========================================================== */}
          <g id="solute-container">
            {/* Container Base Shadow */}
            <ellipse cx="120" cy="354" rx="46" ry="6" fill="#000000" opacity="0.12" />

            {/* Glass Jar Body */}
            <rect
              x="76"
              y="245"
              width="88"
              height="105"
              rx="6"
              fill="url(#glassSheenSat)"
              stroke="#64748B"
              strokeWidth="2"
            />

            {/* Solid Powder Fill */}
            <path
              d="M 78,280 Q 120,272 162,280 L 162,346 Q 162,349 156,349 L 84,349 Q 78,349 78,346 Z"
              fill="url(#powderGrad)"
              stroke="#94A3B8"
              strokeWidth="1"
            />

            {/* Powder Surface Texture */}
            <ellipse cx="120" cy="278" rx="42" ry="6" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
            {Array.from({ length: 18 }).map((_, i) => (
              <circle
                key={i}
                cx={88 + (i * 13) % 64}
                cy={285 + (i * 11) % 55}
                r="1.4"
                fill="#6366F1"
                opacity="0.45"
              />
            ))}

            {/* Jar Neck and Rim */}
            <rect x="88" y="235" width="64" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.8" />
            <ellipse cx="120" cy="235" rx="32" ry="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />

            {/* Jar Label */}
            <rect
              x="84"
              y="298"
              width="72"
              height="26"
              rx="4"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1"
              opacity="0.95"
            />
            <text
              x="120"
              y="310"
              textAnchor="middle"
              fontSize="9"
              fontWeight="bold"
              fill="#1E293B"
            >
              SOLID SOLUTE
            </text>
            <text
              x="120"
              y="320"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="bold"
              fill="#C0222E"
            >
              KNO₃ (Pure Solid)
            </text>
          </g>

          {/* ========================================================== */}
          {/* 2. CENTRAL TRANSPARENT BEAKER (Centered at x=440) */}
          {/* ========================================================== */}
          <g id="central-water-beaker">
            {/* Beaker Shadow */}
            <ellipse cx="440" cy="354" rx="100" ry="8" fill="#000000" opacity="0.14" />

            {/* Subtle Heat Waves / Thermal Shimmer when T >= 50°C */}
            {temperature >= 50 && (
              <g opacity={(temperature - 40) / 80} className="animate-pulse">
                <path
                  d="M 380,185 Q 390,170 380,155 Q 370,140 380,125"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                  opacity="0.6"
                />
                <path
                  d="M 440,180 Q 450,165 440,150 Q 430,135 440,120"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                  opacity="0.7"
                />
                <path
                  d="M 500,185 Q 510,170 500,155 Q 490,140 500,125"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                  opacity="0.6"
                />
              </g>
            )}

            {/* Water Liquid Fill (Height: y=210 to y=348) */}
            <g id="beaker-liquid">
              <clipPath id="beakerWaterClip">
                <path d="M 342,210 L 342,336 Q 342,350 360,350 L 520,350 Q 538,350 538,336 L 538,210 Z" />
              </clipPath>

              {/* Liquid Body */}
              <rect
                x="340"
                y="210"
                width="200"
                height="140"
                fill="url(#waterFillGrad)"
                clipPath="url(#beakerWaterClip)"
              />

              {/* Water Surface Meniscus */}
              <ellipse
                cx="440"
                cy="210"
                rx="98"
                ry="8"
                fill="#38BDF8"
                stroke="#0284C7"
                strokeWidth="1.2"
                opacity="0.6"
              />

              {/* Dissolved Solute Floating Particles in Solution */}
              {beakerParticles
                .filter((p) => p.phase === "dissolved" || p.phase === "dispersing")
                .map((p) => (
                  <circle
                    key={p.id}
                    cx={p.x}
                    cy={p.y}
                    r={p.radius}
                    fill={p.color}
                    opacity={p.opacity}
                  />
                ))}

              {/* Undissolved Solid Sediment Bed at Bottom */}
              {undissolvedMass > 0 && (
                <g id="undissolved-sediment">
                  {/* Sediment Mound */}
                  <ellipse
                    cx="440"
                    cy="344"
                    rx={Math.min(84, 30 + undissolvedMass * 2.8)}
                    ry={Math.min(9, 3 + undissolvedMass * 0.35)}
                    fill="#4F46E5"
                    opacity="0.85"
                  />
                  <ellipse
                    cx="440"
                    cy="342"
                    rx={Math.min(72, 22 + undissolvedMass * 2.4)}
                    ry={Math.min(7, 2.5 + undissolvedMass * 0.28)}
                    fill="#818CF8"
                    opacity="0.9"
                  />

                  {/* Settled crystal specks */}
                  {Array.from({ length: Math.min(35, Math.round(undissolvedMass * 3)) }).map(
                    (_, i) => (
                      <circle
                        key={i}
                        cx={390 + (i * 19) % 100}
                        cy={340 + (i * 7) % 6}
                        r="1.8"
                        fill="#FFFFFF"
                        opacity="0.95"
                      />
                    )
                  )}

                  {/* Visual sediment tag */}
                  <rect
                    x="375"
                    y="322"
                    width="130"
                    height="18"
                    rx="3"
                    fill="#FFFFFF"
                    stroke="#C7D2FE"
                    strokeWidth="1"
                    opacity="0.95"
                  />
                  <text
                    x="440"
                    y="334"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="bold"
                    fill="#C0222E"
                  >
                    Undissolved: {undissolvedMass} g
                  </text>
                </g>
              )}
            </g>

            {/* Falling Particles In-flight from Spoon */}
            {beakerParticles
              .filter((p) => p.phase === "falling" || p.phase === "settling")
              .map((p) => (
                <circle
                  key={p.id}
                  cx={p.x}
                  cy={p.y}
                  r={p.radius}
                  fill={p.color}
                  opacity={p.opacity}
                  stroke="#312E81"
                  strokeWidth="0.4"
                />
              ))}

            {/* Beaker Glass Body */}
            {/* Outline with Spout on top-left (x=332, y=140) */}
            <path
              d="M 332,140 Q 341,140 342,148 L 342,336 Q 342,352 360,352 L 520,352 Q 538,352 538,336 L 538,146 Q 538,140 530,140 L 342,140 Z"
              fill="url(#glassSheenSat)"
              stroke="#64748B"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Beaker Top Rim Ellipse */}
            <ellipse
              cx="440"
              cy="140"
              rx="98"
              ry="9"
              fill="none"
              stroke="#64748B"
              strokeWidth="2.8"
            />

            {/* Measurement Graduations */}
            <g stroke="#94A3B8" strokeWidth="1.2" fontSize="9.5" fill="#64748B" fontFamily="monospace">
              <line x1="352" y1="310" x2="372" y2="310" strokeWidth="1.8" />
              <text x="378" y="313">50 mL</text>

              <line x1="352" y1="275" x2="380" y2="275" strokeWidth="1.8" />
              <text x="386" y="278">100 mL (Water)</text>

              <line x1="352" y1="240" x2="372" y2="240" strokeWidth="1.8" />
              <text x="378" y="243">150 mL</text>

              <line x1="352" y1="205" x2="380" y2="205" strokeWidth="1.8" />
              <text x="386" y="208">200 mL</text>
            </g>

            {/* Central Water Quantity Label */}
            <rect
              x="395"
              y="152"
              width="90"
              height="20"
              rx="4"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1"
              opacity="0.95"
            />
            <text
              x="440"
              y="166"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="bold"
              fill="#334155"
              letterSpacing="0.4"
            >
              100 g H₂O SOLVENT
            </text>
          </g>

          {/* ========================================================== */}
          {/* 3. ANIMATED LABORATORY SPOON */}
          {/* ========================================================== */}
          <g
            id="laboratory-spoon"
            transform={`translate(${spoonX}, ${spoonY}) rotate(${spoonAngle})`}
            style={{
              transition: isPaused ? "none" : "transform 0.05s linear",
            }}
          >
            {/* Spoon Long Handle */}
            <path
              d="M -75,-3 L -10,-1.5 L -10,1.5 L -75,3 Q -80,3 -80,0 Q -80,-3 -75,-3 Z"
              fill="url(#spoonMetal)"
              stroke="#64748B"
              strokeWidth="1.2"
            />

            {/* Spoon Scooped Bowl */}
            <ellipse
              cx="8"
              cy="0"
              rx="20"
              ry="7"
              fill="url(#spoonMetal)"
              stroke="#475569"
              strokeWidth="1.5"
            />
            <ellipse
              cx="8"
              cy="-1"
              rx="16"
              ry="5"
              fill="#E2E8F0"
              opacity="0.6"
            />

            {/* Solute Powder Mound Resting inside Spoon Bowl */}
            {hasPowderInSpoon && (
              <g id="spoon-powder">
                <ellipse cx="9" cy="-2.5" rx="14" ry="4.5" fill="#EEF2F6" stroke="#CBD5E1" strokeWidth="0.8" />
                <circle cx="5" cy="-3" r="1.5" fill="#6366F1" />
                <circle cx="10" cy="-3.5" r="1.8" fill="#6366F1" />
                <circle cx="14" cy="-2.5" r="1.4" fill="#6366F1" />
                <circle cx="8" cy="-1.5" r="1.2" fill="#818CF8" />
              </g>
            )}
          </g>
        </svg>

        {/* Live Status Badge overlay on Beaker */}
        <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20">
          <div
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border shadow-xs flex items-center gap-2 ${
              statusType === "unsaturated"
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : statusType === "saturated"
                ? "bg-amber-50 text-amber-900 border-amber-300"
                : "bg-red-50 text-[#C0222E] border-red-300"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                statusType === "unsaturated"
                  ? "bg-emerald-600"
                  : statusType === "saturated"
                  ? "bg-amber-600"
                  : "bg-[#C0222E]"
              }`}
            />
            <span>
              {statusType === "unsaturated" && "UNSATURATED SOLUTION (Capacity Available)"}
              {statusType === "saturated" && "EXACT SATURATION REACHED (Dynamic Equilibrium)"}
              {statusType === "excess" && "SATURATED WITH EXCESS UNDISSOLVED SOLUTE"}
            </span>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. STUDENT SPOON ADDITION CONTROLS & REPLAY ROW */}
      {/* ============================================================== */}
      <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Spoon Addition Buttons */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
            SCOOP SOLID SOLUTE WITH SPOON:
          </span>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => startSpoonAddition(1)}
              disabled={isSpoonAnimating}
              className="px-4 py-2 bg-white hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-300 rounded-lg text-xs font-bold text-slate-800 transition-colors cursor-pointer shadow-2xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-[#C0222E]" />
              <span>+1 g Solute</span>
            </button>

            <button
              onClick={() => startSpoonAddition(2)}
              disabled={isSpoonAnimating}
              className="px-4 py-2 bg-white hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-300 rounded-lg text-xs font-bold text-slate-800 transition-colors cursor-pointer shadow-2xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-[#C0222E]" />
              <span>+2 g Solute</span>
            </button>

            <button
              onClick={() => startSpoonAddition(5)}
              disabled={isSpoonAnimating}
              className="px-4 py-2 bg-white hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-300 rounded-lg text-xs font-bold text-slate-800 transition-colors cursor-pointer shadow-2xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-[#C0222E]" />
              <span>+5 g Solute</span>
            </button>
          </div>
        </div>

        {/* Spoon Status / Instruction Text */}
        <div className="text-xs text-slate-600 max-w-sm">
          {isSpoonAnimating ? (
            <span className="text-[#C0222E] font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C0222E] animate-ping" />
              Spoon scooping +{spoonActiveAmount} g solute into beaker...
            </span>
          ) : (
            <span>
              Click <strong>+1 g</strong>, <strong>+2 g</strong> or <strong>+5 g</strong> to animate the laboratory spoon scooping solute and pouring it into the beaker.
            </span>
          )}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. LIVE EXPERIMENT SCIENTIFIC DATA PANEL (4 EXACT VALUES) */}
      {/* ============================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Card 1: Total Solute Added */}
        <div className="p-3.5 bg-[#FAFAFA] border border-slate-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
            TOTAL SOLUTE ADDED
          </span>
          <span className="font-mono text-lg sm:text-xl font-bold text-slate-900 block">
            {totalAddedMass} g
          </span>
          <span className="text-[10px] text-slate-500 block">in 100 g water solvent</span>
        </div>

        {/* Card 2: Dissolved Solute */}
        <div className="p-3.5 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
            DISSOLVED SOLUTE
          </span>
          <span className="font-mono text-lg sm:text-xl font-bold text-emerald-900 block">
            {dissolvedMass} g
          </span>
          <span className="text-[10px] text-emerald-700 block">actively solvated in solution</span>
        </div>

        {/* Card 3: Undissolved Solute */}
        <div
          className={`p-3.5 rounded-xl space-y-1 border ${
            hasExcessSolid
              ? "bg-amber-50 border-amber-300"
              : "bg-slate-50 border-slate-200"
          }`}
        >
          <span
            className={`text-[10px] font-bold uppercase tracking-wider block ${
              hasExcessSolid ? "text-amber-900" : "text-slate-500"
            }`}
          >
            UNDISSOLVED SOLUTE
          </span>
          <span
            className={`font-mono text-lg sm:text-xl font-bold block ${
              hasExcessSolid ? "text-amber-900" : "text-slate-700"
            }`}
          >
            {undissolvedMass} g
          </span>
          <span className="text-[10px] text-slate-500 block">
            {hasExcessSolid ? "sediment bed at bottom" : "zero excess sediment"}
          </span>
        </div>

        {/* Card 4: Solubility Limit */}
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
            SOLUBILITY LIMIT ({temperature}°C)
          </span>
          <span className="font-mono text-lg sm:text-xl font-bold text-[#C0222E] block">
            {saturationLimit} g
          </span>
          <span className="text-[10px] text-slate-500 block">per 100 g H₂O at {temperature}°C</span>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 5. REDESIGNED SCIENTIFIC TEMPERATURE CONTROL INSTRUMENT */}
      {/* ============================================================== */}
      <div className="bg-[#FAFAFA] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-[#C0222E]" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Laboratory Solution Thermostat (20°C — 80°C)
            </span>
          </div>

          {/* Quick Temperature Preset Controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleTemperatureChange(20)}
              className={`px-3 py-1 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                temperature === 20
                  ? "bg-sky-100 text-sky-900 border-sky-300 shadow-2xs font-bold"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <Snowflake className="w-3 h-3 inline mr-1 text-sky-600" />
              Room (20°C)
            </button>

            <button
              onClick={() => handleTemperatureChange(50)}
              className={`px-3 py-1 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                temperature === 50
                  ? "bg-amber-100 text-amber-900 border-amber-300 shadow-2xs font-bold"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              Warm (50°C)
            </button>

            <button
              onClick={() => handleTemperatureChange(80)}
              className={`px-3 py-1 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                temperature === 80
                  ? "bg-red-100 text-[#C0222E] border-red-300 shadow-2xs font-bold"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <Flame className="w-3 h-3 inline mr-1 text-[#C0222E]" />
              Hot (80°C)
            </button>
          </div>
        </div>

        {/* Continuous Slider with Thermometer Bar */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-600">
              Adjust Heat Input:
            </span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-lg font-extrabold text-[#C0222E]">
                {temperature}°C
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                (Capacity: {saturationLimit} g / 100 g H₂O)
              </span>
            </div>
          </div>

          <div className="relative pt-1 pb-1">
            <input
              type="range"
              min="20"
              max="80"
              step="1"
              value={temperature}
              onChange={(e) => handleTemperatureChange(parseInt(e.target.value, 10))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#C0222E]"
            />
          </div>

          {/* Scale Labels */}
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>20°C (Limit: 25.0 g)</span>
            <span>35°C</span>
            <span>50°C (Limit: 40.0 g)</span>
            <span>65°C</span>
            <span>80°C (Limit: 55.0 g)</span>
          </div>
        </div>

        {/* Dynamic Temperature Effect Feedback Message */}
        {temperatureNote && (
          <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-[#C0222E] shrink-0 mt-0.5" />
            <p className="leading-relaxed">{temperatureNote}</p>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 6. CONCEPTUAL SUMMARY CARD */}
      {/* ============================================================== */}
      <div className="p-4 bg-white border border-slate-200 rounded-xl flex items-start gap-3 text-xs text-slate-700">
        <Info className="w-4 h-4 text-[#C0222E] shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <span className="font-bold text-slate-900 block">
            NCERT Section 1.3.1 Conceptual Takeaway:
          </span>
          <p>
            An <strong>unsaturated solution</strong> can dissolve more solute at the specified temperature. Once solute addition reaches the solubility limit, the solution becomes <strong>saturated</strong>, and any excess solute remains undissolved in dynamic equilibrium with the solution (<MathFormula expression="\text{Solute} + \text{Solvent} \rightleftharpoons \text{Solution}" display={false} />). For endothermic dissolution (<MathFormula expression="\Delta_{\text{sol}} H > 0" display={false} />), heating raises solubility and dissolves bottom sediment.
          </p>
        </div>
      </div>
    </div>
  );
}
