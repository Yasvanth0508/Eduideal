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
  ArrowRight,
} from "lucide-react";

export type SpoonAnimationStage =
  | "idle"
  | "scooping"
  | "lifting"
  | "moving"
  | "pouring"
  | "dissolving"
  | "returning";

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
  const [animStage, setAnimStage] = useState<SpoonAnimationStage>("idle");
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [justReachedSaturation, setJustReachedSaturation] = useState<boolean>(false);
  const [temperatureNote, setTemperatureNote] = useState<string>("");

  // Animation normalized progress (0.0 to 1.0)
  const [spoonProgress, setSpoonProgress] = useState<number>(0);
  const [spoonActiveAmount, setSpoonActiveAmount] = useState<number>(1);

  // Dynamic particles inside the beaker
  const [beakerParticles, setBeakerParticles] = useState<FallingParticle[]>([]);

  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);
  const prevTempRef = useRef<number>(25);

  const isSpoonAnimating = animStage !== "idle";

  // Saturation solubility limit as function of temperature for standard conceptual endothermic solid:
  // Formula: 25.0 + (T - 20) * 0.5 g per 100g water (e.g. 25g at 20°C, 40g at 50°C, 55g at 80°C)
  const saturationLimit = Math.round((25 + (temperature - 20) * 0.5) * 10) / 10;
  const dissolvedMass = Math.min(totalAddedMass, saturationLimit);
  const undissolvedMass = Math.max(0, Math.round((totalAddedMass - dissolvedMass) * 10) / 10);
  const isSaturated = totalAddedMass >= saturationLimit;
  const hasExcessSolid = undissolvedMass > 0;

  // Initialize baseline dissolved particles inside beaker on mount
  useEffect(() => {
    const initialCount = Math.min(28, Math.round(dissolvedMass * 1.4));
    const initParticles: FallingParticle[] = [];
    for (let i = 0; i < initialCount; i++) {
      initParticles.push({
        id: i,
        x: 375 + Math.random() * 150,
        y: 175 + Math.random() * 70,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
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

  // =========================================================================
  // REALISTIC SPOON ADDITION ANIMATION TIMELINE (~4.0 SECONDS TOTAL)
  // Step 1: Spoon collects solute (500 ms)
  // Step 2: Spoon lifts (400 ms)
  // Step 3: Spoon travels towards beaker (800 ms)
  // Step 4: Spoon pours solute (700 ms / 850 ms for +5g)
  // Step 5: Particles dissolve or settle (900 ms)
  // Step 6: Spoon returns (700 ms)
  // =========================================================================
  const startSpoonAddition = useCallback(
    (amountToAdd: number) => {
      if (isSpoonAnimating) return;

      setIsPaused(false);
      setSpoonActiveAmount(amountToAdd);
      setSpoonProgress(0);
      setAnimStage("scooping");

      const D_SCOOP = 500;
      const D_LIFT = 400;
      const D_MOVE = 800;
      const D_POUR = amountToAdd === 1 ? 650 : amountToAdd === 2 ? 750 : 900;
      const D_DISSOLVE = 900;
      const D_RETURN = 700;

      const T1 = D_SCOOP;
      const T2 = T1 + D_LIFT;
      const T3 = T2 + D_MOVE;
      const T4 = T3 + D_POUR;
      const T5 = T4 + D_DISSOLVE;
      const TOTAL_DURATION = T5 + D_RETURN;

      startTimeRef.current = performance.now();
      let particlesSpawned = false;

      const animate = (now: number) => {
        if (isPaused) {
          animFrameRef.current = requestAnimationFrame(animate);
          return;
        }

        const elapsed = now - startTimeRef.current;
        const progress = Math.min(1, elapsed / TOTAL_DURATION);
        setSpoonProgress(progress);

        // Determine exact stage
        if (elapsed < T1) {
          setAnimStage("scooping");
        } else if (elapsed < T2) {
          setAnimStage("lifting");
        } else if (elapsed < T3) {
          setAnimStage("moving");
        } else if (elapsed < T4) {
          setAnimStage("pouring");
          // Spawn falling particles during pouring stage
          if (!particlesSpawned && elapsed >= T3 + 120) {
            particlesSpawned = true;
            // Particle count proportional to amount: 1g -> 8, 2g -> 18, 5g -> 40 particles
            const count = amountToAdd === 1 ? 8 : amountToAdd === 2 ? 18 : 40;
            const newParticles: FallingParticle[] = [];

            for (let i = 0; i < count; i++) {
              newParticles.push({
                id: Date.now() + i,
                x: 442 + (Math.random() - 0.5) * 16,
                y: 92 + Math.random() * 8,
                vx: (Math.random() - 0.5) * 1.1,
                vy: 2.0 + Math.random() * 1.6,
                phase: "falling",
                radius: 2.2,
                opacity: 0.95,
                color: "#6366F1",
              });
            }

            setBeakerParticles((prev) => [...prev, ...newParticles]);
          }
        } else if (elapsed < T5) {
          setAnimStage("dissolving");
        } else if (elapsed < TOTAL_DURATION) {
          setAnimStage("returning");
        }

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(animate);
        } else {
          // Completed
          setAnimStage("idle");
          setSpoonProgress(0);

          // Update mass calculations
          setTotalAddedMass((prev) => {
            const nextTotal = Math.round((prev + amountToAdd) * 10) / 10;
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
              // Water surface is at y = 165
              if (nextY >= 165) {
                // Determine whether it will dissolve or settle based on saturation
                const willDissolve = !hasExcessSolid && totalAddedMass < saturationLimit;
                return {
                  ...p,
                  x: nextX,
                  y: nextY,
                  vy: 0.65 + Math.random() * 0.45, // Decelerates in water
                  phase: willDissolve ? ("dispersing" as const) : ("settling" as const),
                };
              }
              return { ...p, x: nextX, y: nextY, vy: p.vy + 0.17 }; // Gravitational acceleration
            } else if (p.phase === "dispersing") {
              const nextY = p.y + p.vy * 0.55;
              const nextX = p.x + p.vx * 0.75;
              const nextOpacity = Math.max(0.2, p.opacity - 0.009);
              const nextRadius = Math.max(1.8, p.radius - 0.007);

              if (nextY > 235 || nextOpacity <= 0.25) {
                return {
                  ...p,
                  x: nextX,
                  y: Math.min(238, nextY),
                  phase: "dissolved" as const,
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
              // Beaker bottom is at y = 248
              if (nextY >= 248) {
                return {
                  ...p,
                  y: 248 + (Math.random() - 0.5) * 3,
                  vx: 0,
                  vy: 0,
                  phase: "settled" as const,
                  opacity: 0.95,
                  radius: 2.2,
                };
              }
              return { ...p, y: nextY };
            } else if (p.phase === "dissolved") {
              // Gentle thermal brownian oscillation inside solution
              return {
                ...p,
                x: p.x + (Math.random() - 0.5) * 0.35,
                y: Math.max(170, Math.min(242, p.y + (Math.random() - 0.5) * 0.25)),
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
    setAnimStage("idle");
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
        x: 375 + Math.random() * 150,
        y: 175 + Math.random() * 70,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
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
  // CONTINUOUS SPOON PARAMETRIC FLIGHT PATH
  // Solute jar: x = 115. Beaker mouth: x = 450, y = 95.
  // Stage sequence: scooping -> lifting -> moving -> pouring -> dissolving -> returning -> idle
  // =========================================================================
  let spoonX = 120;
  let spoonY = 142;
  let spoonAngle = 10;
  let hasPowderInSpoon = false;

  if (isSpoonAnimating) {
    if (animStage === "scooping") {
      // Step 1: Dips into solute powder (progress in stage 0..1)
      // Duration 500 ms (out of ~4000 ms total, progress 0 to 0.125)
      const p = Math.min(1, spoonProgress / 0.125);
      const ease = Math.sin((p * Math.PI) / 2);
      spoonX = 120 - 6 * ease;
      spoonY = 142 + 65 * ease; // y: 142 -> 207 (into powder)
      spoonAngle = 10 - 24 * ease; // 10 deg -> -14 deg
      hasPowderInSpoon = p > 0.6; // Powder begins loading into bowl
    } else if (animStage === "lifting") {
      // Step 2: Raises out of jar holding powder
      // Duration 400 ms (progress 0.125 to 0.225)
      const p = Math.min(1, (spoonProgress - 0.125) / 0.1);
      spoonX = 114 + 6 * p;
      spoonY = 207 - 120 * p; // y: 207 -> 87 (clear of jar rim)
      spoonAngle = -14 + 20 * p; // -14 deg -> +6 deg (levels off to hold powder)
      hasPowderInSpoon = true;
    } else if (animStage === "moving") {
      // Step 3: Flies high across the air towards beaker
      // Duration 800 ms (progress 0.225 to 0.425)
      const p = Math.min(1, (spoonProgress - 0.225) / 0.2);
      spoonX = 120 + (445 - 120) * p; // x: 120 -> 445
      spoonY = 87 - 38 * Math.sin(p * Math.PI); // Arches up gracefully to y = 49
      spoonAngle = 6; // Level during flight
      hasPowderInSpoon = true;
    } else if (animStage === "pouring") {
      // Step 4: Tilts bowl downwards over beaker mouth and pours
      // Duration ~700-900 ms (progress 0.425 to 0.625)
      const p = Math.min(1, (spoonProgress - 0.425) / 0.2);
      spoonX = 445;
      spoonY = 87;
      spoonAngle = 6 + 68 * Math.sin(p * Math.PI); // Tilts +74 deg down
      hasPowderInSpoon = p < 0.35; // Powder empties into beaker
    } else if (animStage === "dissolving") {
      // Step 5: Holds briefly while particles dissolve in liquid
      // Duration 900 ms (progress 0.625 to 0.825)
      const p = Math.min(1, (spoonProgress - 0.625) / 0.2);
      spoonX = 445;
      spoonY = 87;
      spoonAngle = 6 + (10 - 6) * p; // Returns level
      hasPowderInSpoon = false;
    } else if (animStage === "returning") {
      // Step 6: Glides back to resting position above jar
      // Duration 700 ms (progress 0.825 to 1.0)
      const p = Math.min(1, (spoonProgress - 0.825) / 0.175);
      spoonX = 445 + (120 - 445) * p; // x: 445 -> 120
      spoonY = 87 + (142 - 87) * p - 18 * Math.sin(p * Math.PI); // Arches back smoothly
      spoonAngle = 6 + (10 - 6) * p;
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
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E5E5]">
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
            Click the spoon or buttons to scoop solid solute and watch it fly into the beaker. Observe dynamic dissolution, saturation limit, and crystallisation.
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
      {/* 2. MAIN LABORATORY SCENE (SOLUTE JAR + FLYING SPOON + BEAKER) */}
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
          className="absolute inset-0 opacity-[0.22] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#94a3b8 1px, transparent 1px), radial-gradient(#94a3b8 1px, #fafafa 1px)",
            backgroundSize: "24px 24px",
            backgroundPosition: "0 0, 12px 12px",
          }}
        />

        {/* Saturation Flash Banner */}
        {justReachedSaturation && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-2 animate-bounce">
            <AlertCircle className="w-4 h-4 text-white" />
            <span>SATURATION REACHED: Maximum solubility reached at {temperature}°C!</span>
          </div>
        )}

        {/* Active Stage Indicator Pill */}
        {isSpoonAnimating && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 bg-[#C0222E] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-2 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span>
              {animStage === "scooping" && `Spoon scooping ${spoonActiveAmount} g powder from container...`}
              {animStage === "lifting" && `Spoon lifting ${spoonActiveAmount} g solute...`}
              {animStage === "moving" && `Spoon flying across to central beaker...`}
              {animStage === "pouring" && `Spoon pouring ${spoonActiveAmount} g solute into water...`}
              {animStage === "dissolving" && `Solute particles dispersing & dissolving...`}
              {animStage === "returning" && `Spoon returning to initial position...`}
            </span>
          </div>
        )}

        {/* SVG Laboratory Stage */}
        <svg
          viewBox="0 0 760 300"
          className="w-full h-auto max-h-[300px] drop-shadow-xs relative z-10"
        >
          <defs>
            {/* Laboratory Bench Surface */}
            <linearGradient id="benchGradSat3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="35%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            {/* Glass Sheen */}
            <linearGradient id="glassSheenSat3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
              <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.12" />
              <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.5" />
            </linearGradient>

            {/* Solution Water Fill */}
            <linearGradient id="waterFillGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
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
            <linearGradient id="powderGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EEF2F6" />
              <stop offset="50%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            {/* Metal Spoon Gradient */}
            <linearGradient id="spoonMetal3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="35%" stopColor="#CBD5E1" />
              <stop offset="70%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>

            {/* Flying Flight Trail Arc Marker */}
            <linearGradient id="flightTrailGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C0222E" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#C0222E" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C0222E" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Laboratory Bench Surface */}
          <rect x="25" y="254" width="710" height="9" rx="3" fill="url(#benchGradSat3)" />
          <line x1="10" y1="254" x2="750" y2="254" stroke="#94A3B8" strokeWidth="1.5" />

          {/* Spoon Flight Trajectory Guide Line (Subtle dotted arc) */}
          <path
            d="M 120,135 Q 275,30 445,87"
            fill="none"
            stroke="url(#flightTrailGrad3)"
            strokeWidth="2"
            strokeDasharray="4,5"
            opacity={isSpoonAnimating ? 0.8 : 0.35}
          />

          {/* ========================================================== */}
          {/* 1. SOLUTE CONTAINER (Left, centered at x=115) */}
          {/* Clickable: triggers scoop & pour! */}
          {/* ========================================================== */}
          <g
            id="solute-container"
            className="cursor-pointer group"
            onClick={() => !isSpoonAnimating && startSpoonAddition(spoonActiveAmount || 1)}
          >
            <title>Click to Scoop & Pour Solute!</title>

            {/* Container Base Shadow */}
            <ellipse cx="115" cy="252" rx="42" ry="5" fill="#000000" opacity="0.12" />

            {/* Glass Jar Body */}
            <rect
              x="75"
              y="160"
              width="80"
              height="92"
              rx="6"
              fill="url(#glassSheenSat3)"
              stroke="#64748B"
              strokeWidth="2"
              className="group-hover:stroke-[#C0222E] transition-colors"
            />

            {/* Solid Powder Fill inside Jar */}
            <path
              d="M 77,192 Q 115,185 153,192 L 153,248 Q 153,251 147,251 L 83,251 Q 77,251 77,248 Z"
              fill="url(#powderGrad3)"
              stroke="#94A3B8"
              strokeWidth="0.8"
            />

            {/* Powder Surface Texture */}
            <ellipse cx="115" cy="190" rx="38" ry="5.5" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.8" />
            {Array.from({ length: 14 }).map((_, i) => (
              <circle
                key={i}
                cx={86 + (i * 12) % 58}
                cy={196 + (i * 9) % 48}
                r="1.4"
                fill="#6366F1"
                opacity="0.45"
              />
            ))}

            {/* Jar Neck and Rim */}
            <rect x="85" y="152" width="60" height="9" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.8" />
            <ellipse cx="115" cy="152" rx="30" ry="3.5" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />

            {/* Jar Label */}
            <rect
              x="82"
              y="208"
              width="66"
              height="24"
              rx="3"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="0.9"
              opacity="0.95"
            />
            <text
              x="115"
              y="219"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="bold"
              fill="#1E293B"
            >
              SOLID SOLUTE
            </text>
            <text
              x="115"
              y="228"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="bold"
              fill="#C0222E"
            >
              KNO₃ (Pure Solid)
            </text>
          </g>

          {/* ========================================================== */}
          {/* 2. CENTRAL TRANSPARENT BEAKER (Centered at x=450) */}
          {/* ========================================================== */}
          <g id="central-water-beaker">
            {/* Beaker Shadow */}
            <ellipse cx="450" cy="252" rx="92" ry="7" fill="#000000" opacity="0.14" />

            {/* Heat Waves / Thermal Shimmer when T >= 50°C */}
            {temperature >= 50 && (
              <g opacity={(temperature - 40) / 80} className="animate-pulse">
                <path
                  d="M 395,145 Q 405,130 395,115 Q 385,100 395,85"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.4"
                  strokeDasharray="4,4"
                  opacity="0.6"
                />
                <path
                  d="M 450,140 Q 460,125 450,110 Q 440,95 450,80"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.4"
                  strokeDasharray="4,4"
                  opacity="0.7"
                />
                <path
                  d="M 505,145 Q 515,130 505,115 Q 495,100 505,85"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.4"
                  strokeDasharray="4,4"
                  opacity="0.6"
                />
              </g>
            )}

            {/* Water Liquid Fill (Height: y=165 to y=250) */}
            <g id="beaker-liquid">
              <clipPath id="beakerWaterClip3">
                <path d="M 358,165 L 358,238 Q 358,250 376,250 L 524,250 Q 542,250 542,238 L 542,165 Z" />
              </clipPath>

              {/* Liquid Body */}
              <rect
                x="356"
                y="165"
                width="190"
                height="90"
                fill="url(#waterFillGrad3)"
                clipPath="url(#beakerWaterClip3)"
              />

              {/* Water Surface Meniscus */}
              <ellipse
                cx="450"
                cy="165"
                rx="91"
                ry="7.5"
                fill="#38BDF8"
                stroke="#0284C7"
                strokeWidth="1.2"
                opacity="0.6"
              />

              {/* Surface Ripple waves when spoon is pouring */}
              {animStage === "pouring" && (
                <ellipse
                  cx="445"
                  cy="165"
                  rx="32"
                  ry="4"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity="0.85"
                  className="animate-ping"
                />
              )}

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
                    cx="450"
                    cy="246"
                    rx={Math.min(78, 25 + undissolvedMass * 2.5)}
                    ry={Math.min(8, 2.5 + undissolvedMass * 0.3)}
                    fill="#4F46E5"
                    opacity="0.85"
                  />
                  <ellipse
                    cx="450"
                    cy="244"
                    rx={Math.min(68, 18 + undissolvedMass * 2.2)}
                    ry={Math.min(6, 2 + undissolvedMass * 0.24)}
                    fill="#818CF8"
                    opacity="0.9"
                  />

                  {/* Settled crystal specks */}
                  {Array.from({ length: Math.min(30, Math.round(undissolvedMass * 2.5)) }).map(
                    (_, i) => (
                      <circle
                        key={i}
                        cx={405 + (i * 17) % 90}
                        cy={242 + (i * 7) % 5}
                        r="1.6"
                        fill="#FFFFFF"
                        opacity="0.95"
                      />
                    )
                  )}

                  {/* Visual sediment tag */}
                  <rect
                    x="390"
                    y="226"
                    width="120"
                    height="16"
                    rx="3"
                    fill="#FFFFFF"
                    stroke="#C7D2FE"
                    strokeWidth="0.9"
                    opacity="0.95"
                  />
                  <text
                    x="450"
                    y="237"
                    textAnchor="middle"
                    fontSize="8.5"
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
            {/* Outline with Spout on top-left (x=350, y=95) */}
            <path
              d="M 350,95 Q 357,95 358,103 L 358,238 Q 358,252 376,252 L 524,252 Q 542,252 542,238 L 542,101 Q 542,95 534,95 L 358,95 Z"
              fill="url(#glassSheenSat3)"
              stroke="#64748B"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Beaker Top Rim Ellipse */}
            <ellipse
              cx="450"
              cy="95"
              rx="91"
              ry="8"
              fill="none"
              stroke="#64748B"
              strokeWidth="2.5"
            />

            {/* Measurement Graduations */}
            <g stroke="#94A3B8" strokeWidth="1" fontSize="9" fill="#64748B" fontFamily="monospace">
              <line x1="365" y1="220" x2="382" y2="220" strokeWidth="1.5" />
              <text x="388" y="223">50 mL</text>

              <line x1="365" y1="192" x2="390" y2="192" strokeWidth="1.5" />
              <text x="396" y="195">100 mL (Water)</text>

              <line x1="365" y1="165" x2="382" y2="165" strokeWidth="1.5" />
              <text x="388" y="168">150 mL</text>

              <line x1="365" y1="138" x2="390" y2="138" strokeWidth="1.5" />
              <text x="396" y="141">200 mL</text>
            </g>

            {/* Central Water Quantity Label */}
            <rect
              x="405"
              y="105"
              width="90"
              height="18"
              rx="3"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="0.9"
              opacity="0.95"
            />
            <text
              x="450"
              y="117"
              textAnchor="middle"
              fontSize="9"
              fontWeight="bold"
              fill="#334155"
              letterSpacing="0.4"
            >
              100 g H₂O SOLVENT
            </text>
          </g>

          {/* ========================================================== */}
          {/* 3. ANIMATED FLYING LABORATORY SPOON */}
          {/* Directly clickable: triggers default +1 g addition */}
          {/* ========================================================== */}
          <g
            id="laboratory-spoon"
            className="cursor-pointer group"
            onClick={() => !isSpoonAnimating && startSpoonAddition(1)}
            transform={`translate(${spoonX}, ${spoonY}) rotate(${spoonAngle})`}
            style={{
              transition: isPaused ? "none" : "transform 0.04s linear",
            }}
          >
            <title>Click Spoon to Scoop +1 g & Pour into Beaker!</title>

            {/* Spoon Long Handle */}
            <path
              d="M -72,-2.5 L -10,-1.2 L -10,1.2 L -72,2.5 Q -76,2.5 -76,0 Q -76,-2.5 -72,-2.5 Z"
              fill="url(#spoonMetal3)"
              stroke="#64748B"
              strokeWidth="1.2"
              className="group-hover:stroke-[#C0222E] transition-colors"
            />

            {/* Spoon Scooped Bowl */}
            <ellipse
              cx="8"
              cy="0"
              rx="19"
              ry="6.5"
              fill="url(#spoonMetal3)"
              stroke="#475569"
              strokeWidth="1.4"
              className="group-hover:stroke-[#C0222E] transition-colors"
            />
            <ellipse
              cx="8"
              cy="-0.8"
              rx="15"
              ry="4.5"
              fill="#E2E8F0"
              opacity="0.6"
            />

            {/* Solute Powder Mound Resting inside Spoon Bowl */}
            {hasPowderInSpoon && (
              <g id="spoon-powder">
                <ellipse
                  cx="9"
                  cy="-2.2"
                  rx={spoonActiveAmount === 1 ? 10 : spoonActiveAmount === 2 ? 13 : 16}
                  ry={spoonActiveAmount === 1 ? 3.2 : spoonActiveAmount === 2 ? 4.2 : 5.2}
                  fill="#EEF2F6"
                  stroke="#CBD5E1"
                  strokeWidth="0.8"
                />
                <circle cx="5" cy="-2.8" r="1.4" fill="#6366F1" />
                <circle cx="9" cy="-3.2" r="1.6" fill="#6366F1" />
                <circle cx="13" cy="-2.4" r="1.3" fill="#6366F1" />
                <circle cx="8" cy="-1.4" r="1.1" fill="#818CF8" />
                {spoonActiveAmount >= 2 && (
                  <>
                    <circle cx="11" cy="-4.2" r="1.3" fill="#6366F1" />
                    <circle cx="6" cy="-4.0" r="1.2" fill="#818CF8" />
                  </>
                )}
                {spoonActiveAmount >= 5 && (
                  <>
                    <circle cx="7" cy="-5.2" r="1.5" fill="#4338CA" />
                    <circle cx="12" cy="-5.0" r="1.4" fill="#6366F1" />
                    <circle cx="15" cy="-3.5" r="1.2" fill="#818CF8" />
                  </>
                )}
              </g>
            )}

            {/* Interactive Spoon Click Hint Badge (shown when idle) */}
            {!isSpoonAnimating && (
              <g transform="translate(18, -16)">
                <rect
                  x="0"
                  y="0"
                  width="104"
                  height="16"
                  rx="3"
                  fill="#C0222E"
                  opacity="0.9"
                />
                <text
                  x="52"
                  y="11"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="bold"
                  fill="#FFFFFF"
                >
                  CLICK SPOON TO POUR
                </text>
              </g>
            )}
          </g>
        </svg>

        {/* Live Status Badge overlay on Beaker */}
        <div className="mt-2 mb-1 z-20">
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
      {/* 3. STUDENT SPOON ADDITION CONTROLS & SCOOP BUTTONS */}
      {/* ============================================================== */}
      <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Spoon Addition Buttons */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block">
              ANIMATED SPOON CONTROLS:
            </span>
            <span className="text-[10px] text-slate-500 font-medium">
              (Click spoon or buttons to scoop & fly into beaker)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => startSpoonAddition(1)}
              disabled={isSpoonAnimating}
              className="px-4 py-2 bg-white hover:bg-red-50 hover:border-[#C0222E] disabled:opacity-50 disabled:cursor-not-allowed border border-slate-300 rounded-xl text-xs font-bold text-slate-900 transition-all cursor-pointer shadow-2xs flex items-center gap-2 group"
            >
              <Plus className="w-4 h-4 text-[#C0222E] group-hover:scale-110 transition-transform" />
              <span>Scoop +1 g & Pour</span>
            </button>

            <button
              onClick={() => startSpoonAddition(2)}
              disabled={isSpoonAnimating}
              className="px-4 py-2 bg-white hover:bg-red-50 hover:border-[#C0222E] disabled:opacity-50 disabled:cursor-not-allowed border border-slate-300 rounded-xl text-xs font-bold text-slate-900 transition-all cursor-pointer shadow-2xs flex items-center gap-2 group"
            >
              <Plus className="w-4 h-4 text-[#C0222E] group-hover:scale-110 transition-transform" />
              <span>Scoop +2 g & Pour</span>
            </button>

            <button
              onClick={() => startSpoonAddition(5)}
              disabled={isSpoonAnimating}
              className="px-4 py-2 bg-[#C0222E] hover:bg-[#a01c26] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-2 group"
            >
              <Plus className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              <span>Scoop +5 g & Pour</span>
            </button>
          </div>
        </div>

        {/* Spoon Status / Instruction Text */}
        <div className="text-xs text-slate-600 max-w-sm">
          {isSpoonAnimating ? (
            <span className="text-[#C0222E] font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C0222E] animate-ping" />
              {animStage === "scooping" && `Scooping ${spoonActiveAmount} g powder...`}
              {animStage === "lifting" && `Lifting ${spoonActiveAmount} g solute from jar...`}
              {animStage === "moving" && `Flying across to beaker mouth...`}
              {animStage === "pouring" && `Pouring ${spoonActiveAmount} g crystals into water...`}
              {animStage === "dissolving" && `Particles dispersing & dissolving...`}
              {animStage === "returning" && `Spoon returning to initial position...`}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-slate-600">
              <ArrowRight className="w-3.5 h-3.5 text-[#C0222E] shrink-0" />
              <span>
                Click the <strong>Spoon</strong> (defaults to +1 g) or buttons to watch the spoon scoop powder, fly high, and pour into the beaker!
              </span>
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
