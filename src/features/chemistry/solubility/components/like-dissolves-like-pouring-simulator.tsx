"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  SOLUTE_OPTIONS,
  SOLVENT_OPTIONS,
  INTERACTION_MATRIX,
  SoluteData,
  SolventData,
} from "../data/solubility-data";
import { MathFormula } from "@/components/ui/math-formula";
import {
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  FlaskConical,
  Droplets,
  Sparkles,
  Info,
  ChevronDown,
} from "lucide-react";

export type AnimationStage =
  | "idle"
  | "tilting"
  | "pouring"
  | "returning"
  | "stirring"
  | "completed";

interface Particle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  radius: number;
  opacity: number;
  color: string;
  angle: number;
  speed: number;
}

export function LikeDissolvesLikePouringSimulator() {
  const [selectedSoluteId, setSelectedSoluteId] = useState<string>("nacl");
  const [selectedSolventId, setSelectedSolventId] = useState<string>("water");
  const [stage, setStage] = useState<AnimationStage>("idle");

  // Progress metrics (0.0 to 1.0)
  const [tiltProgress, setTiltProgress] = useState<number>(0);
  const [pourProgress, setPourProgress] = useState<number>(0);
  const [stirProgress, setStirProgress] = useState<number>(0);
  const [stirAngle, setStirAngle] = useState<number>(0);

  // Particles state inside the mixing beaker
  const [particles, setParticles] = useState<Particle[]>([]);

  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const stageRef = useRef<AnimationStage>("idle");

  const solute: SoluteData =
    SOLUTE_OPTIONS.find((s) => s.id === selectedSoluteId) || SOLUTE_OPTIONS[0];
  const solvent: SolventData =
    SOLVENT_OPTIONS.find((s) => s.id === selectedSolventId) || SOLVENT_OPTIONS[0];

  const pairKey = `${selectedSoluteId}-${selectedSolventId}`;
  const interaction = INTERACTION_MATRIX[pairKey] || {
    isSoluble: false,
    solubilityCategory: "Practically Insoluble",
    interactionType: "Incompatible Forces",
    scientificExplanation: "Incompatible intermolecular interactions prevent dissolution.",
    molecularReason: "Thermodynamically unfavorable mixing.",
  };

  const isSoluble = interaction.isSoluble;

  // Initialize particles depending on solute
  const generateInitialParticles = useCallback(
    (count = 36) => {
      const pColor =
        solute.id === "nacl"
          ? "#E2E8F0"
          : solute.id === "glucose"
          ? "#F59E0B"
          : solute.id === "naphthalene"
          ? "#CBD5E1"
          : "#FACC15";

      const arr: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radiusDist = Math.random() * 55;
        arr.push({
          id: i,
          x: 400 + Math.cos(angle) * radiusDist,
          y: 280 - Math.random() * 15,
          targetX: 400 + (Math.random() - 0.5) * 110,
          targetY: 282 + Math.random() * 8, // Settled at beaker bottom
          radius: Math.random() * 2 + 1.8,
          opacity: 1,
          color: pColor,
          angle: Math.random() * Math.PI * 2,
          speed: 0.05 + Math.random() * 0.04,
        });
      }
      return arr;
    },
    [solute.id]
  );

  // Animation controller
  const runAnimation = useCallback(() => {
    const DURATION_TILT = 700; // ms
    const DURATION_POUR = 2200; // ms
    const DURATION_RETURN = 600; // ms
    const DURATION_STIR = 2600; // ms

    startTimeRef.current = performance.now();
    stageRef.current = "tilting";
    setStage("tilting");
    setTiltProgress(0);
    setPourProgress(0);
    setStirProgress(0);
    setParticles(generateInitialParticles());

    const animate = (now: number) => {
      const elapsed = now - startTimeRef.current;

      if (elapsed < DURATION_TILT) {
        // Stage 1: Tilting both tubes towards center
        const t = Math.min(1, elapsed / DURATION_TILT);
        // EaseInOutCubic
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setTiltProgress(ease);
        animFrameRef.current = requestAnimationFrame(animate);
      } else if (elapsed < DURATION_TILT + DURATION_POUR) {
        // Stage 2: Pouring liquid stream into beaker
        if (stageRef.current !== "pouring") {
          stageRef.current = "pouring";
          setStage("pouring");
          setTiltProgress(1);
        }
        const pourElapsed = elapsed - DURATION_TILT;
        const t = Math.min(1, pourElapsed / DURATION_POUR);
        setPourProgress(t);
        animFrameRef.current = requestAnimationFrame(animate);
      } else if (elapsed < DURATION_TILT + DURATION_POUR + DURATION_RETURN) {
        // Stage 3: Returning tubes upright
        if (stageRef.current !== "returning") {
          stageRef.current = "returning";
          setStage("returning");
          setPourProgress(1);
        }
        const returnElapsed = elapsed - (DURATION_TILT + DURATION_POUR);
        const t = Math.min(1, returnElapsed / DURATION_RETURN);
        // EaseOutQuad
        const ease = 1 - Math.pow(1 - t, 2);
        setTiltProgress(1 - ease);
        animFrameRef.current = requestAnimationFrame(animate);
      } else if (
        elapsed <
        DURATION_TILT + DURATION_POUR + DURATION_RETURN + DURATION_STIR
      ) {
        // Stage 4: Stirring & Mixing
        if (stageRef.current !== "stirring") {
          stageRef.current = "stirring";
          setStage("stirring");
          setTiltProgress(0);
        }
        const stirElapsed =
          elapsed - (DURATION_TILT + DURATION_POUR + DURATION_RETURN);
        const t = Math.min(1, stirElapsed / DURATION_STIR);
        setStirProgress(t);

        // Circular rod motion
        const currentAngle = (stirElapsed / 1000) * (Math.PI * 4); // 2 full revolutions per second
        setStirAngle(currentAngle);

        // Update particle positions based on dissolution physics
        setParticles((prev) =>
          prev.map((p) => {
            if (isSoluble) {
              // Soluble: Particles swirl in vortex and dissolve (shrink and fade to 0)
              const dissolveRate = Math.max(0, 1 - t * 1.3);
              const swirlSpeed = (1 - t * 0.4) * 0.15;
              const radius = 25 * Math.sin(t * Math.PI) + 15;
              return {
                ...p,
                x: 400 + Math.cos(p.angle + swirlSpeed) * (radius + (p.id % 20)),
                y: 235 + Math.sin(p.angle + swirlSpeed) * 12 + (p.id % 25),
                radius: Math.max(0, p.radius * dissolveRate),
                opacity: Math.max(0, p.opacity * dissolveRate),
                angle: p.angle + swirlSpeed,
              };
            } else {
              // Insoluble: Particles swirl violently, then fall to bottom as sediment
              if (t < 0.6) {
                // Active swirling
                const swirlSpeed = 0.18;
                return {
                  ...p,
                  x: 400 + Math.cos(p.angle + swirlSpeed) * (30 + (p.id % 35)),
                  y: 230 + Math.sin(p.angle + swirlSpeed) * 16 + (p.id % 35),
                  opacity: 1,
                  angle: p.angle + swirlSpeed,
                };
              } else {
                // Settling phase (t between 0.6 and 1.0)
                const settleT = (t - 0.6) / 0.4;
                const easeSettle = settleT * settleT;
                const currentY =
                  p.y + (p.targetY - p.y) * easeSettle * 0.15;
                const currentX =
                  p.x + (p.targetX - p.x) * easeSettle * 0.15;
                return {
                  ...p,
                  x: currentX,
                  y: Math.min(292, currentY),
                  opacity: 1,
                };
              }
            }
          })
        );

        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        // Stage 5: Completed
        stageRef.current = "completed";
        setStage("completed");
        setTiltProgress(0);
        setPourProgress(1);
        setStirProgress(1);

        // Ensure final particle positions for insoluble
        if (!isSoluble) {
          setParticles((prev) =>
            prev.map((p) => ({
              ...p,
              x: p.targetX,
              y: p.targetY,
              opacity: 0.95,
            }))
          );
        } else {
          setParticles([]);
        }
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
  }, [isSoluble, generateInitialParticles]);

  const handlePour = () => {
    if (stage !== "idle" && stage !== "completed") return;
    runAnimation();
  };

  const handleReset = () => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    stageRef.current = "idle";
    setStage("idle");
    setTiltProgress(0);
    setPourProgress(0);
    setStirProgress(0);
    setParticles([]);
  };

  const handleReplay = () => {
    handleReset();
    setTimeout(() => {
      runAnimation();
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  // Compute visual colors and levels
  // Liquid drain in test tubes (1.0 -> 0.0)
  const tubeLiquidLevel = 1.0 - pourProgress;

  // Beaker fill level (0.0 -> 1.0)
  const beakerLiquidFill = pourProgress;
  // Beaker liquid height in SVG: empty is 0px, full is 100px (from y=298 up to y=198)
  const beakerLiquidHeight = beakerLiquidFill * 98;
  const beakerSurfaceY = 298 - beakerLiquidHeight;

  // Stream visibility
  const isStreaming = stage === "pouring" && pourProgress > 0.05 && pourProgress < 0.96;

  // Solute visual properties
  const soluteLiquidColor =
    solute.id === "nacl"
      ? "#E0F2FE"
      : solute.id === "glucose"
      ? "#FEF3C7"
      : solute.id === "naphthalene"
      ? "#F1F5F9"
      : "#FEF08A";

  const soluteBorderColor =
    solute.id === "nacl"
      ? "#38BDF8"
      : solute.id === "glucose"
      ? "#F59E0B"
      : solute.id === "naphthalene"
      ? "#94A3B8"
      : "#EAB308";

  // Solvent visual properties
  const solventLiquidColor =
    solvent.id === "water" ? "#BAE6FD" : "#C7D2FE";
  const solventBorderColor =
    solvent.id === "water" ? "#0284C7" : "#6366F1";

  // Combined mixed liquid color in the beaker
  const mixedLiquidColor =
    stage === "completed" && isSoluble
      ? solute.id === "glucose"
        ? "#FEF3C7"
        : solute.id === "anthracene"
        ? "#FEF9C3"
        : "#E0F2FE"
      : solvent.id === "water"
      ? "#BAE6FD"
      : "#C7D2FE";

  // Tube tilt angles (degrees)
  const tube1Angle = tiltProgress * 62; // Tilts clockwise towards right (+62 deg)
  const tube2Angle = -tiltProgress * 62; // Tilts counter-clockwise towards left (-62 deg)

  // Tube translation towards beaker rim when tilting
  const tube1TranslateX = tiltProgress * 75;
  const tube1TranslateY = tiltProgress * 28;

  const tube2TranslateX = -tiltProgress * 75;
  const tube2TranslateY = tiltProgress * 28;

  // Stirring rod coordinates
  const isStirringActive = stage === "stirring";
  const rodOrbitRadius = 24;
  const rodX = 400 + Math.cos(stirAngle) * rodOrbitRadius;
  const rodTipY = 270 + Math.sin(stirAngle) * 8;
  const rodTiltAngle = Math.sin(stirAngle) * 8;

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
            Like Dissolves Like: Laboratory Pouring Simulation
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Select a solute and solvent to observe realistic pouring, dynamic stirring, and molecular solubility behavior in the central beaker.
          </p>
        </div>

        {/* Quick status pill */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
              stage === "completed"
                ? isSoluble
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-amber-50 text-amber-800 border-amber-200"
                : stage === "idle"
                ? "bg-slate-50 text-slate-700 border-slate-200"
                : "bg-red-50 text-[#C0222E] border-red-200 animate-pulse"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                stage === "completed"
                  ? isSoluble
                    ? "bg-emerald-600"
                    : "bg-amber-600"
                  : stage === "idle"
                  ? "bg-slate-400"
                  : "bg-[#C0222E]"
              }`}
            />
            {stage === "idle" && "Ready to Pour"}
            {stage === "tilting" && "Tilting Vessels..."}
            {stage === "pouring" && "Transferring Liquids..."}
            {stage === "returning" && "Returning Vessels..."}
            {stage === "stirring" && "Stirring & Dissolving..."}
            {stage === "completed" &&
              (isSoluble ? "Dissolution Complete" : "Insoluble: Phase Separation")}
          </span>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. MAIN LABORATORY STAGE (WIDE HORIZONTAL SVG) */}
      {/* ============================================================== */}
      <div className="relative w-full bg-[#FAFAFA] border border-slate-200/90 rounded-2xl p-2 sm:p-4 overflow-hidden flex flex-col items-center justify-center">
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

        {/* SVG Laboratory Scene */}
        <svg
          viewBox="0 0 800 360"
          className="w-full h-auto max-h-[360px] drop-shadow-xs relative z-10"
        >
          <defs>
            {/* Laboratory Bench Surface */}
            <linearGradient id="benchGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="30%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            {/* Glass Sheen Gradient */}
            <linearGradient id="glassSheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
              <stop offset="15%" stopColor="#FFFFFF" stopOpacity="0.15" />
              <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.5" />
            </linearGradient>

            {/* Beaker Liquid Gradient */}
            <linearGradient id="beakerLiquidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={mixedLiquidColor} stopOpacity="0.85" />
              <stop offset="100%" stopColor={mixedLiquidColor} stopOpacity="0.95" />
            </linearGradient>

            {/* Solute Stream Gradient */}
            <linearGradient id="soluteStreamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={soluteBorderColor} stopOpacity="0.9" />
              <stop offset="100%" stopColor={soluteLiquidColor} stopOpacity="0.75" />
            </linearGradient>

            {/* Solvent Stream Gradient */}
            <linearGradient id="solventStreamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={solventBorderColor} stopOpacity="0.9" />
              <stop offset="100%" stopColor={solventLiquidColor} stopOpacity="0.75" />
            </linearGradient>
          </defs>

          {/* Laboratory Bench Surface Line */}
          <rect x="40" y="306" width="720" height="8" rx="3" fill="url(#benchGrad)" />
          <line x1="20" y1="306" x2="780" y2="306" stroke="#94A3B8" strokeWidth="1.5" />

          {/* Test Tube Stands (Base plates) */}
          {/* Left Stand */}
          <rect x="125" y="296" width="70" height="10" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
          <line x1="160" y1="200" x2="160" y2="296" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="145" y="195" width="30" height="6" rx="2" fill="#94A3B8" />

          {/* Right Stand */}
          <rect x="605" y="296" width="70" height="10" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
          <line x1="640" y1="200" x2="640" y2="296" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="625" y="195" width="30" height="6" rx="2" fill="#94A3B8" />

          {/* ========================================================== */}
          {/* CENTRAL BEAKER (Stationary at center 400, base at y=300) */}
          {/* ========================================================== */}
          <g id="central-beaker">
            {/* Beaker Shadow */}
            <ellipse cx="400" cy="304" rx="72" ry="7" fill="#000000" opacity="0.12" />

            {/* Beaker Liquid Fill */}
            {beakerLiquidFill > 0.02 && (
              <g>
                <clipPath id="beakerLiquidClip">
                  <path d="M 324,198 L 324,286 Q 324,298 338,298 L 462,298 Q 476,298 476,286 L 476,198 Z" />
                </clipPath>

                {/* Liquid body */}
                <rect
                  x="320"
                  y={beakerSurfaceY}
                  width="160"
                  height={beakerLiquidHeight + 10}
                  fill="url(#beakerLiquidGrad)"
                  clipPath="url(#beakerLiquidClip)"
                />

                {/* Liquid Surface Meniscus */}
                <ellipse
                  cx="400"
                  cy={beakerSurfaceY}
                  rx="74"
                  ry="6"
                  fill={mixedLiquidColor}
                  stroke={solventBorderColor}
                  strokeWidth="1"
                  opacity="0.8"
                />

                {/* Surface ripples during pouring / stirring */}
                {(isStreaming || isStirringActive) && (
                  <ellipse
                    cx="400"
                    cy={beakerSurfaceY}
                    rx="45"
                    ry="3.5"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    opacity="0.6"
                    className="animate-pulse"
                  />
                )}
              </g>
            )}

            {/* Dissolution Particles / Sediment in the beaker */}
            {particles.map((p) => (
              <circle
                key={p.id}
                cx={p.x}
                cy={p.y}
                r={p.radius}
                fill={p.color}
                opacity={p.opacity}
                stroke="#475569"
                strokeWidth="0.4"
              />
            ))}

            {/* Insoluble Sediment Bed at the Bottom when Completed */}
            {stage === "completed" && !isSoluble && (
              <g>
                <ellipse
                  cx="400"
                  cy="295"
                  rx="60"
                  ry="4.5"
                  fill={soluteBorderColor}
                  opacity="0.85"
                />
                <ellipse
                  cx="400"
                  cy="293"
                  rx="50"
                  ry="3.5"
                  fill={soluteLiquidColor}
                  opacity="0.9"
                />
                {/* Visual label for sediment */}
                <text
                  x="400"
                  y="318"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="bold"
                  fill="#C0222E"
                >
                  Undissolved Solute Sediment
                </text>
              </g>
            )}

            {/* Beaker Glass Body */}
            {/* Outline with Spout on top-left (x=315, y=130) */}
            <path
              d="M 315,130 Q 323,130 324,136 L 324,286 Q 324,300 340,300 L 460,300 Q 476,300 476,286 L 476,134 Q 476,130 470,130 L 324,130 Z"
              fill="url(#glassSheen)"
              stroke="#64748B"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Beaker Top Rim Ellipse */}
            <ellipse
              cx="400"
              cy="130"
              rx="76"
              ry="7"
              fill="none"
              stroke="#64748B"
              strokeWidth="2.5"
            />

            {/* Beaker Measurement Graduations */}
            <g stroke="#94A3B8" strokeWidth="1" fontSize="9" fill="#64748B" fontFamily="monospace">
              <line x1="332" y1="265" x2="348" y2="265" strokeWidth="1.5" />
              <text x="353" y="268">50 mL</text>

              <line x1="332" y1="240" x2="354" y2="240" strokeWidth="1.5" />
              <text x="359" y="243">100 mL</text>

              <line x1="332" y1="215" x2="348" y2="215" strokeWidth="1.5" />
              <text x="353" y="218">150 mL</text>

              <line x1="332" y1="190" x2="354" y2="190" strokeWidth="1.5" />
              <text x="359" y="193">200 mL</text>

              <line x1="332" y1="165" x2="348" y2="165" strokeWidth="1.5" />
              <text x="353" y="168">250 mL</text>
            </g>

            {/* Beaker Central Name Label */}
            <rect
              x="360"
              y="142"
              width="80"
              height="20"
              rx="4"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1"
              opacity="0.9"
            />
            <text
              x="400"
              y="156"
              textAnchor="middle"
              fontSize="10"
              fontWeight="bold"
              fill="#334155"
              letterSpacing="0.5"
            >
              MIXING BEAKER
            </text>
          </g>

          {/* ========================================================== */}
          {/* LIQUID POURING STREAMS (Active during stage === "pouring") */}
          {/* ========================================================== */}
          {isStreaming && (
            <g id="pouring-streams">
              {/* Left Stream: Tube 1 -> Beaker */}
              <path
                d="M 240,118 Q 300,125 365,210"
                fill="none"
                stroke="url(#soluteStreamGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M 240,118 Q 300,125 365,210"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="4,4"
                opacity="0.8"
              />

              {/* Right Stream: Tube 2 -> Beaker */}
              <path
                d="M 560,118 Q 500,125 435,210"
                fill="none"
                stroke="url(#solventStreamGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M 560,118 Q 500,125 435,210"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="4,4"
                opacity="0.8"
              />

              {/* Splash ripples where streams meet liquid */}
              <ellipse cx="365" cy={beakerSurfaceY + 2} rx="8" ry="3" fill={soluteBorderColor} opacity="0.7" />
              <ellipse cx="435" cy={beakerSurfaceY + 2} rx="8" ry="3" fill={solventBorderColor} opacity="0.7" />
            </g>
          )}

          {/* ========================================================== */}
          {/* STIRRING ROD (Active during stage === "stirring") */}
          {/* ========================================================== */}
          {isStirringActive && (
            <g id="stirring-rod" transform={`rotate(${rodTiltAngle}, ${rodX}, 130)`}>
              {/* Glass Stirring Rod */}
              <line
                x1={rodX}
                y1="80"
                x2={rodX}
                y2={rodTipY}
                stroke="#CBD5E1"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.85"
              />
              <line
                x1={rodX - 1.5}
                y1="80"
                x2={rodX - 1.5}
                y2={rodTipY}
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.95"
              />

              {/* Vortex swirl lines */}
              <ellipse
                cx={rodX}
                cy={rodTipY - 4}
                rx="18"
                ry="5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                opacity="0.7"
              />
            </g>
          )}

          {/* ========================================================== */}
          {/* TEST TUBE 1 (Solute Tube on Left) */}
          {/* Centered at 160, pivots to tilt towards center */}
          {/* ========================================================== */}
          <g
            id="test-tube-1"
            transform={`translate(${tube1TranslateX}, ${tube1TranslateY}) rotate(${tube1Angle}, 160, 110)`}
          >
            {/* Liquid Fill in Tube 1 */}
            {tubeLiquidLevel > 0.02 && (
              <g>
                <clipPath id="tube1Clip">
                  <path d="M 139,122 L 139,268 Q 139,286 160,286 Q 181,286 181,268 L 181,122 Z" />
                </clipPath>

                {/* Draining liquid rectangle */}
                <rect
                  x="136"
                  y={286 - tubeLiquidLevel * 155}
                  width="48"
                  height={tubeLiquidLevel * 160}
                  fill={soluteLiquidColor}
                  stroke={soluteBorderColor}
                  strokeWidth="0.5"
                  clipPath="url(#tube1Clip)"
                />

                {/* Liquid Meniscus */}
                <ellipse
                  cx="160"
                  cy={286 - tubeLiquidLevel * 155}
                  rx="20"
                  ry="4"
                  fill={soluteLiquidColor}
                  stroke={soluteBorderColor}
                  strokeWidth="1"
                />

                {/* Solute suspended particles / crystal indications inside tube */}
                {tubeLiquidLevel > 0.15 && (
                  <g fill={soluteBorderColor} opacity="0.75">
                    <circle cx="152" cy="270" r="1.8" />
                    <circle cx="168" cy="272" r="2.2" />
                    <circle cx="158" cy="264" r="1.5" />
                    <circle cx="164" cy="276" r="2.0" />
                    <circle cx="147" cy="274" r="1.6" />
                  </g>
                )}
              </g>
            )}

            {/* Glass Tube Body */}
            <path
              d="M 136,112 L 138,116 L 138,268 Q 138,288 160,288 Q 182,288 182,268 L 182,116 L 184,112 Z"
              fill="url(#glassSheen)"
              stroke="#64748B"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Test Tube Flanged Lip */}
            <ellipse
              cx="160"
              cy="112"
              rx="24"
              ry="4"
              fill="none"
              stroke="#64748B"
              strokeWidth="2.2"
            />

            {/* Tube 1 Label */}
            <rect
              x="134"
              y="180"
              width="52"
              height="18"
              rx="3"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="0.8"
              opacity="0.9"
            />
            <text
              x="160"
              y="192"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="bold"
              fill="#1E293B"
            >
              TEST TUBE 1
            </text>
          </g>

          {/* ========================================================== */}
          {/* TEST TUBE 2 (Solvent Tube on Right) */}
          {/* Centered at 640, pivots to tilt towards center */}
          {/* ========================================================== */}
          <g
            id="test-tube-2"
            transform={`translate(${tube2TranslateX}, ${tube2TranslateY}) rotate(${tube2Angle}, 640, 110)`}
          >
            {/* Liquid Fill in Tube 2 */}
            {tubeLiquidLevel > 0.02 && (
              <g>
                <clipPath id="tube2Clip">
                  <path d="M 619,122 L 619,268 Q 619,286 640,286 Q 661,286 661,268 L 661,122 Z" />
                </clipPath>

                {/* Draining liquid rectangle */}
                <rect
                  x="616"
                  y={286 - tubeLiquidLevel * 155}
                  width="48"
                  height={tubeLiquidLevel * 160}
                  fill={solventLiquidColor}
                  stroke={solventBorderColor}
                  strokeWidth="0.5"
                  clipPath="url(#tube2Clip)"
                />

                {/* Liquid Meniscus */}
                <ellipse
                  cx="640"
                  cy={286 - tubeLiquidLevel * 155}
                  rx="20"
                  ry="4"
                  fill={solventLiquidColor}
                  stroke={solventBorderColor}
                  strokeWidth="1"
                />
              </g>
            )}

            {/* Glass Tube Body */}
            <path
              d="M 616,112 L 618,116 L 618,268 Q 618,288 640,288 Q 662,288 662,268 L 662,116 L 664,112 Z"
              fill="url(#glassSheen)"
              stroke="#64748B"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Test Tube Flanged Lip */}
            <ellipse
              cx="640"
              cy="112"
              rx="24"
              ry="4"
              fill="none"
              stroke="#64748B"
              strokeWidth="2.2"
            />

            {/* Tube 2 Label */}
            <rect
              x="614"
              y="180"
              width="52"
              height="18"
              rx="3"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="0.8"
              opacity="0.9"
            />
            <text
              x="640"
              y="192"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="bold"
              fill="#1E293B"
            >
              TEST TUBE 2
            </text>
          </g>
        </svg>
      </div>

      {/* ============================================================== */}
      {/* 3. EXPERIMENT CONTROLS (HORIZONTALLY ALIGNED BELOW VESSELS) */}
      {/* ============================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-2 items-start">
        {/* Left Column: Test Tube 1 (Solute Selection) */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
              SELECT SOLUTE (TUBE 1)
            </label>
            <span className="text-[10px] font-medium px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-600">
              {solute.type === "ionic"
                ? "Ionic Solid"
                : solute.type === "polar-covalent"
                ? "Polar Covalent"
                : "Non-Polar Aromatic"}
            </span>
          </div>

          <div className="relative">
            <select
              value={selectedSoluteId}
              onChange={(e) => {
                setSelectedSoluteId(e.target.value);
                if (stage === "completed") handleReset();
              }}
              disabled={stage !== "idle" && stage !== "completed"}
              className="w-full appearance-none bg-white border border-slate-300 rounded-lg py-2 pl-3 pr-8 text-xs font-semibold text-slate-800 shadow-2xs hover:border-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#C0222E]/20 focus:border-[#C0222E] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {SOLUTE_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.formula})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-600 bg-white px-2.5 py-1.5 rounded border border-slate-200/80">
            <span>Formula:</span>
            <span className="font-mono font-semibold text-slate-900">
              <MathFormula expression={solute.formulaLatex} display={false} />
            </span>
          </div>
        </div>

        {/* Center Column: Central Beaker Actions */}
        <div className="flex flex-col items-center justify-center space-y-3 p-2">
          {stage === "idle" ? (
            <button
              onClick={handlePour}
              className="w-full sm:w-auto min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#C0222E] hover:bg-[#a01c26] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              POUR CONTENTS
            </button>
          ) : stage === "completed" ? (
            <div className="flex items-center gap-2 w-full justify-center">
              <button
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                REPLAY
              </button>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-semibold text-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                RESET
              </button>
            </div>
          ) : (
            <button
              disabled
              className="w-full sm:w-auto min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-200 text-slate-500 text-xs font-bold uppercase tracking-wider rounded-xl cursor-not-allowed"
            >
              <div className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
              RUNNING EXPERIMENT...
            </button>
          )}

          <span className="text-[11px] text-slate-500 text-center block">
            {stage === "idle" && "Press POUR to tilt vessels and initiate mixing."}
            {stage === "tilting" && "Tilting vessels towards mixing beaker..."}
            {stage === "pouring" && "Liquids flowing into central beaker..."}
            {stage === "returning" && "Vessels returning to stand..."}
            {stage === "stirring" && "Glass rod stirring solute and solvent..."}
            {stage === "completed" && "Experiment finished. Review observation below."}
          </span>
        </div>

        {/* Right Column: Test Tube 2 (Solvent Selection) */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
              SELECT SOLVENT (TUBE 2)
            </label>
            <span className="text-[10px] font-medium px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-600">
              {solvent.polarity === "polar"
                ? "Polar Solvent"
                : "Non-Polar Organic"}
            </span>
          </div>

          <div className="relative">
            <select
              value={selectedSolventId}
              onChange={(e) => {
                setSelectedSolventId(e.target.value);
                if (stage === "completed") handleReset();
              }}
              disabled={stage !== "idle" && stage !== "completed"}
              className="w-full appearance-none bg-white border border-slate-300 rounded-lg py-2 pl-3 pr-8 text-xs font-semibold text-slate-800 shadow-2xs hover:border-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#C0222E]/20 focus:border-[#C0222E] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {SOLVENT_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.formula})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-600 bg-white px-2.5 py-1.5 rounded border border-slate-200/80">
            <span>Formula:</span>
            <span className="font-mono font-semibold text-slate-900">
              <MathFormula expression={solvent.formulaLatex} display={false} />
            </span>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. DISSOLUTION RESULT SECTION (APPEARS UPON COMPLETION) */}
      {/* ============================================================== */}
      {stage === "completed" && (
        <div
          className={`border rounded-xl p-4 sm:p-5 transition-all duration-300 ${
            isSoluble
              ? "bg-emerald-50/60 border-emerald-200"
              : "bg-amber-50/60 border-amber-200"
          }`}
        >
          <div className="space-y-3.5">
            {/* Result Header Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-black/10">
              <div className="flex items-center gap-2">
                {isSoluble ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-700 shrink-0" />
                )}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    OBSERVATION & OUTCOME
                  </span>
                  <span
                    className={`text-base font-extrabold ${
                      isSoluble ? "text-emerald-900" : "text-amber-900"
                    }`}
                  >
                    {isSoluble ? "DISSOLVES READILY" : "PRACTICALLY INSOLUBLE"}
                  </span>
                </div>
              </div>

              {/* Solute & Solvent tags */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="px-2.5 py-1 bg-white rounded-md border border-slate-200 font-medium text-slate-800">
                  Solute: <strong>{solute.name}</strong>
                </span>
                <span className="text-slate-400">+</span>
                <span className="px-2.5 py-1 bg-white rounded-md border border-slate-200 font-medium text-slate-800">
                  Solvent: <strong>{solvent.name}</strong>
                </span>
              </div>
            </div>

            {/* Scientific Explanation & Intermolecular Interactions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
                  INTERMOLECULAR FORCES & MECHANISM:
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {interaction.scientificExplanation}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
                  THERMODYNAMIC RATIONALE:
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {interaction.molecularReason}
                </p>
              </div>
            </div>

            {/* Key Concept Box */}
            <div className="p-3 bg-white/90 border border-slate-200/80 rounded-lg flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#C0222E] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-800 space-y-0.5">
                <span className="font-bold text-slate-900 block">
                  KEY CONCEPT: &quot;Like Dissolves Like&quot;
                </span>
                <p className="text-slate-600">
                  Polar solutes dissolve in polar solvents (forming ion-dipole or hydrogen bonds), while non-polar solutes dissolve in non-polar solvents (via compatible London dispersion forces). Incompatible interactions prevent dissolution.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
