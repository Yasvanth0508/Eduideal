"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  RotateCcw,
  Sparkles,
  Eye,
  Layers,
  Play,
  Pause,
  CheckCircle2,
} from "lucide-react";
import { SubsectionTitle, CaptionText } from "@/components/ui/typography";

type SoluteType = "salt" | "sugar" | "glucose";

interface SoluteInfo {
  id: SoluteType;
  name: string;
  formula: string;
  color: string;
  ionNameA?: string;
  ionColorA?: string;
  ionNameB?: string;
  ionColorB?: string;
  description: string;
}

const SOLUTES: Record<SoluteType, SoluteInfo> = {
  salt: {
    id: "salt",
    name: "Table Salt",
    formula: "NaCl",
    color: "#9333ea",
    ionNameA: "Na⁺ (Sodium ion)",
    ionColorA: "#a855f7",
    ionNameB: "Cl⁻ (Chloride ion)",
    ionColorB: "#22c55e",
    description: "When dissolved in water, it separates into sodium ions (Na⁺) and chloride ions (Cl⁻).",
  },
  sugar: {
    id: "sugar",
    name: "Cane Sugar",
    formula: "C₁₂H₂₂O₁₁",
    color: "#f59e0b",
    ionNameA: "Sucrose Molecule",
    ionColorA: "#fbbf24",
    description: "Sugar molecules spread throughout the water. Sugar does not break into ions when it dissolves.",
  },
  glucose: {
    id: "glucose",
    name: "Glucose",
    formula: "C₆H₁₂O₆",
    color: "#06b6d4",
    ionNameA: "Glucose Monomer",
    ionColorA: "#22d3ee",
    description: "Glucose molecules spread throughout the water.",
  },
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  type: "soluteA" | "soluteB" | "solvent";
  dissolved: boolean;
  baseY: number;
}

export function SolutionSimulator() {
  const [selectedSolute, setSelectedSolute] = useState<SoluteType>("salt");
  const [hasAdded, setHasAdded] = useState(false);
  const [isStirring, setIsStirring] = useState(false);
  const [dissolutionProgress, setDissolutionProgress] = useState(0); // 0 to 100
  const [molecularView, setMolecularView] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);

  const solute = SOLUTES[selectedSolute];

  // Initialize particles whenever solute or added status changes
  const initParticles = () => {
    const particles: Particle[] = [];
    const width = 360;
    const height = 300;
    const waterTop = 90;
    const waterBottom = 285;

    // 40 Solvent particles (Water dipoles - soft blue)
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: 35 + Math.random() * (width - 70),
        y: waterTop + Math.random() * (waterBottom - waterTop - 10),
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: 4,
        color: "#38bdf8",
        type: "solvent",
        dissolved: true,
        baseY: waterTop + 20,
      });
    }

    // Solute particles if added
    if (hasAdded) {
      const isSalt = selectedSolute === "salt";
      const totalSolute = 32;

      for (let i = 0; i < totalSolute; i++) {
        const isA = !isSalt || i % 2 === 0;
        const color = isA ? (solute.ionColorA || solute.color) : (solute.ionColorB || "#22c55e");
        // Initially at the bottom of the beaker in cluster
        const startX = width / 2 + (Math.random() - 0.5) * 80;
        const startY = waterBottom - 15 - Math.random() * 20;

        particles.push({
          x: startX,
          y: startY,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: isA ? 5.5 : 6.5,
          color,
          type: isA ? "soluteA" : "soluteB",
          dissolved: false,
          baseY: startY,
        });
      }
    }

    particlesRef.current = particles;
  };

  useEffect(() => {
    initParticles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasAdded, selectedSolute]);

  // Handle dissolving simulation timer
  useEffect(() => {
    if (!hasAdded) {
      setDissolutionProgress(0);
      return;
    }

    if (dissolutionProgress >= 100) return;

    const rate = isStirring ? 2.5 : 0.4;
    const interval = setInterval(() => {
      setDissolutionProgress((prev) => {
        const next = Math.min(100, prev + rate);
        // Gradually mark particles as dissolved
        const fraction = next / 100;
        const soluteParticles = particlesRef.current.filter((p) => p.type !== "solvent");
        const countToDissolve = Math.floor(soluteParticles.length * fraction);

        soluteParticles.forEach((p, idx) => {
          if (idx < countToDissolve) {
            p.dissolved = true;
          }
        });

        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [hasAdded, isStirring, dissolutionProgress]);

  // Animation Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;

    const render = () => {
      time += 0.03;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const waterTop = 90;
      const waterBottom = 285;
      const beakerLeft = 30;
      const beakerRight = width - 30;

      // 1. Draw Beaker Outline
      ctx.save();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";

      // Beaker lip and body
      ctx.beginPath();
      ctx.moveTo(beakerLeft - 10, 45); // Pour spout
      ctx.lineTo(beakerLeft, 55);
      ctx.lineTo(beakerLeft, waterBottom + 5);
      ctx.arcTo(beakerLeft, waterBottom + 12, beakerLeft + 12, waterBottom + 12, 10);
      ctx.lineTo(beakerRight - 12, waterBottom + 12);
      ctx.arcTo(beakerRight, waterBottom + 12, beakerRight, waterBottom + 5, 10);
      ctx.lineTo(beakerRight, 55);
      ctx.stroke();

      // Measurement graduation lines
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#94a3b8";
      ctx.fillStyle = "#64748b";
      ctx.font = "10px sans-serif";
      const markings = [
        { y: 240, label: "50 mL" },
        { y: 190, label: "100 mL" },
        { y: 140, label: "150 mL" },
        { y: 100, label: "200 mL" },
      ];
      markings.forEach((m) => {
        ctx.beginPath();
        ctx.moveTo(beakerLeft + 2, m.y);
        ctx.lineTo(beakerLeft + 16, m.y);
        ctx.stroke();
        ctx.fillText(m.label, beakerLeft + 20, m.y + 3);
      });

      // 2. Water / Liquid Fill
      const dissolvedRatio = dissolutionProgress / 100;
      let liquidColor = "rgba(186, 230, 253, 0.45)"; // default pure water
      if (hasAdded) {
        if (selectedSolute === "salt") {
          liquidColor = `rgba(186, 230, 253, ${0.45 + dissolvedRatio * 0.25})`;
        } else if (selectedSolute === "sugar") {
          liquidColor = `rgba(254, 240, 138, ${0.15 + dissolvedRatio * 0.4})`;
        } else {
          liquidColor = `rgba(165, 243, 252, ${0.25 + dissolvedRatio * 0.35})`;
        }
      }

      ctx.fillStyle = liquidColor;
      ctx.beginPath();
      // Meniscus / slight surface wave
      ctx.moveTo(beakerLeft + 2, waterTop);
      const waveOffset = isStirring ? Math.sin(time * 5) * 4 : Math.sin(time) * 1.5;
      ctx.quadraticCurveTo(width / 2, waterTop + waveOffset, beakerRight - 2, waterTop);
      ctx.lineTo(beakerRight - 2, waterBottom + 5);
      ctx.arcTo(beakerRight - 2, waterBottom + 10, beakerRight - 12, waterBottom + 10, 8);
      ctx.lineTo(beakerLeft + 12, waterBottom + 10);
      ctx.arcTo(beakerLeft + 2, waterBottom + 10, beakerLeft + 2, waterBottom + 5, 8);
      ctx.closePath();
      ctx.fill();

      // 3. Stirring Rod / Vortex Animation
      if (isStirring) {
        // Stirring glass rod
        ctx.save();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.75)";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        const rodSway = Math.sin(time * 4) * 12;
        ctx.beginPath();
        ctx.moveTo(width / 2 + 30 + rodSway, 20);
        ctx.lineTo(width / 2 - 10 + rodSway * 0.5, waterBottom - 25);
        ctx.stroke();

        // Vortex lines in water
        ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 3; i++) {
          const cy = waterTop + 40 + i * 45;
          const rx = 35 - i * 6 + Math.sin(time * 5 + i) * 6;
          ctx.beginPath();
          ctx.ellipse(width / 2, cy, rx, 7, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 4. Render Particles or Macro View
      if (molecularView) {
        // Draw Molecular View
        particlesRef.current.forEach((p) => {
          if (p.type === "solvent") {
            // Solvent movement
            if (isStirring) {
              p.x += Math.sin(time * 2 + p.y * 0.05) * 1.8;
              p.y += p.vy * 2;
            } else {
              p.x += p.vx;
              p.y += p.vy;
            }

            // Solvent bounds
            if (p.x < beakerLeft + 10) p.x = beakerRight - 10;
            if (p.x > beakerRight - 10) p.x = beakerLeft + 10;
            if (p.y < waterTop + 10) p.y = waterBottom - 15;
            if (p.y > waterBottom - 10) p.y = waterTop + 15;

            // Draw water molecule (oxygen core + 2 small hydrogens)
            ctx.fillStyle = "rgba(56, 189, 248, 0.55)";
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();

            // Hydrogen ears
            ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
            ctx.beginPath();
            ctx.arc(p.x - 3, p.y - 2, 2, 0, Math.PI * 2);
            ctx.arc(p.x + 3, p.y - 2, 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Solute particle
            if (p.dissolved) {
              // Freely diffusing in 2D
              if (isStirring) {
                p.x += (Math.random() - 0.5) * 3 + Math.sin(time * 3 + p.y * 0.02) * 2;
                p.y += (Math.random() - 0.5) * 3;
              } else {
                p.x += p.vx * 1.2;
                p.y += p.vy * 1.2;
              }

              // Constrain to liquid volume
              if (p.x < beakerLeft + 12) p.x = beakerLeft + 12;
              if (p.x > beakerRight - 12) p.x = beakerRight - 12;
              if (p.y < waterTop + 12) p.y = waterTop + 12;
              if (p.y > waterBottom - 8) p.y = waterBottom - 8;

              // Draw hydrated solute ion/molecule
              ctx.beginPath();
              ctx.fillStyle = p.color;
              ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
              ctx.fill();

              // Hydration shell ring
              ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
              ctx.lineWidth = 1;
              ctx.stroke();
            } else {
              // Undissolved, clustered near the bottom with minor thermal jitter
              p.x += (Math.random() - 0.5) * 0.3;
              p.y = p.baseY + Math.sin(time * 3 + p.x) * 1.5;

              ctx.beginPath();
              ctx.fillStyle = p.color;
              ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        });
      } else {
        // Macro view: draw undissolved solute crystals if not fully dissolved
        if (hasAdded && dissolutionProgress < 100) {
          const remainingFactor = 1 - dissolutionProgress / 100;
          const count = Math.floor(28 * remainingFactor);

          ctx.fillStyle = solute.color;
          for (let i = 0; i < count; i++) {
            const cx = width / 2 + (Math.sin(i * 13) * 60);
            const cy = waterBottom - 4 - (i % 4) * 3;
            ctx.fillRect(cx, cy, 4, 4);
          }

          // Swirling dissolved cloud trail
          if (dissolutionProgress > 5) {
            ctx.fillStyle = `rgba(${selectedSolute === "salt" ? "147, 51, 234" : "245, 158, 11"}, 0.12)`;
            ctx.beginPath();
            ctx.ellipse(width / 2, (waterTop + waterBottom) / 2, 70, 45, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.restore();
      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [hasAdded, isStirring, dissolutionProgress, molecularView, selectedSolute, solute]);

  const handleAddSolute = () => {
    setHasAdded(true);
    setDissolutionProgress(0);
  };

  const handleReset = () => {
    setHasAdded(false);
    setIsStirring(false);
    setDissolutionProgress(0);
    initParticles();
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-[#E5E5E5] shadow-xs overflow-hidden">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 border-b border-[#E5E5E5] bg-[#FAFAFA] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <SubsectionTitle className="text-black">
            2. Solution Formation Simulator
          </SubsectionTitle>
          <CaptionText className="text-[#555555] mt-1 max-w-2xl">
            Observe how a solute mixes with a solvent to form a solution. When we add a substance to a suitable solvent and stir it, its particles spread throughout the solvent to form an evenly distributed homogeneous solution.
          </CaptionText>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#E5E5E5] shadow-2xs shrink-0">
          <button
            onClick={() => setMolecularView(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              !molecularView
                ? "bg-[#C0222E] text-white shadow-xs"
                : "text-[#555555] hover:text-black hover:bg-slate-50"
            }`}
          >
            Macroscopic View
          </button>
          <button
            onClick={() => setMolecularView(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              molecularView
                ? "bg-[#C0222E] text-white shadow-xs"
                : "text-[#555555] hover:text-black hover:bg-slate-50"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Molecular View</span>
          </button>
        </div>
      </div>

      {/* Main Simulator Grid */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Beaker Canvas */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center bg-[#FAFAFA] rounded-xl p-4 sm:p-5 border border-[#E5E5E5] relative">
          {/* Beaker Container */}
          <div className="relative w-full max-w-[340px] flex justify-center">
            <canvas
              ref={canvasRef}
              width={340}
              height={300}
              className="w-full h-auto block"
            />
          </div>

          {/* Canvas Bottom Legend */}
          <div className="w-full mt-4 pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-sky-400 inline-block" />
              <span className="text-[#555555] font-medium">Solvent: Water (H₂O)</span>
            </div>
            {hasAdded && (
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full inline-block"
                  style={{ background: solute.ionColorA || solute.color }}
                />
                <span className="text-[#555555] font-medium">
                  {solute.ionNameA || solute.name}
                </span>
                {solute.ionColorB && (
                  <>
                    <span
                      className="w-3 h-3 rounded-full inline-block ml-1"
                      style={{ background: solute.ionColorB }}
                    />
                    <span className="text-[#555555] font-medium">{solute.ionNameB}</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Interactive Controls & Educational Status */}
        <div className="lg:col-span-6 space-y-5">
          {/* Solute Selection */}
          <div>
            <div className="text-xs font-semibold text-[#555555] uppercase tracking-wider mb-2">
              Select Solute
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(SOLUTES) as SoluteType[]).map((key) => {
                const item = SOLUTES[key];
                const isSelected = selectedSolute === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedSolute(key);
                      setDissolutionProgress(0);
                    }}
                    disabled={hasAdded}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#C0222E] bg-red-50/50 shadow-2xs ring-1 ring-[#C0222E]"
                        : "border-[#E5E5E5] bg-white hover:bg-slate-50"
                    } ${hasAdded ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    <div className="font-semibold text-xs sm:text-sm text-black">{item.name}</div>
                    <div className="text-[11px] font-mono text-[#555555]">{item.formula}</div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#555555] mt-1.5">
              {solute.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div>
            <div className="text-xs font-semibold text-[#555555] uppercase tracking-wider mb-2">
              Actions
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={handleAddSolute}
                disabled={hasAdded}
                className={`px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all shadow-2xs cursor-pointer ${
                  hasAdded
                    ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                    : "bg-[#C0222E] text-white hover:bg-[#a61a24] active:scale-95"
                }`}
              >
                {hasAdded ? "Solute Added" : `Add ${solute.name}`}
              </button>

              <button
                onClick={() => setIsStirring(!isStirring)}
                disabled={!hasAdded || dissolutionProgress >= 100}
                className={`px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm flex items-center gap-1.5 border transition-all cursor-pointer ${
                  isStirring
                    ? "bg-amber-50 text-amber-700 border-amber-300 shadow-2xs"
                    : "bg-white text-black border-[#E5E5E5] hover:bg-slate-50 active:scale-95"
                } ${(!hasAdded || dissolutionProgress >= 100) ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {isStirring ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-[#C0222E]" />}
                <span>{isStirring ? "Stop Stirring" : "Stir Mixture"}</span>
              </button>

              <button
                onClick={handleReset}
                className="px-3.5 py-2 rounded-lg font-semibold text-xs sm:text-sm text-[#555555] hover:text-black bg-[#FAFAFA] hover:bg-slate-100 border border-[#E5E5E5] flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Homogeneity Gauge & Live Status */}
          <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-xs text-black">
                Dissolution Progress
              </span>
              <span className="text-xs font-bold tabular-nums text-black">
                {Math.round(dissolutionProgress)}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${dissolutionProgress}%`,
                  background:
                    dissolutionProgress === 100
                      ? "#16a34a"
                      : "linear-gradient(90deg, #C0222E 0%, #f59e0b 100%)",
                }}
              />
            </div>

            {/* Science State Callout */}
            <div className="text-xs space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[#555555]">
                <span>State:</span>
                <span className="font-semibold text-black">
                  {!hasAdded
                    ? "Pure Solvent (Water)"
                    : dissolutionProgress < 100
                    ? isStirring
                      ? "Dissolving actively with stirring..."
                      : "Slow natural diffusion..."
                    : "Fully Homogeneous Solution Achieved"}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#555555]">
                <span>Solvent Component:</span>
                <span className="font-semibold text-black">Water (H₂O) — Liquid State</span>
              </div>
              <div className="flex items-center justify-between text-[#555555]">
                <span>Solute Component:</span>
                <span className="font-semibold text-black">
                  {solute.name} ({solute.formula})
                </span>
              </div>
            </div>

            {dissolutionProgress === 100 && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <strong className="block font-bold">Final Observation:</strong>
                  <p>
                    The solute particles are evenly distributed throughout the solution.
                  </p>
                  <p>
                    This means that a small sample taken from the top, middle or bottom of a properly mixed solution has approximately the same composition.
                  </p>
                  <p className="font-semibold text-emerald-950 pt-1 border-t border-emerald-200/60">
                    Important Concept: A homogeneous solution has uniform composition throughout the mixture.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Explanatory Walkthrough Below Simulator */}
      <div className="p-5 sm:p-6 border-t border-[#E5E5E5] bg-[#FAFAFA] space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Explain the Two Views */}
          <div className="p-4 rounded-xl bg-white border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Explain the Two Views
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-[#444444]">
              <div>
                <strong className="text-black">Macroscopic View:</strong>
                <p className="text-[#555555] mt-0.5">
                  This shows what we can see with our eyes, such as the beaker and the liquid.
                </p>
              </div>
              <div className="pt-1.5 border-t border-slate-100">
                <strong className="text-black">Molecular View:</strong>
                <p className="text-[#555555] mt-0.5">
                  This shows how tiny particles of the solute and solvent are arranged and mixed.
                </p>
              </div>
            </div>
          </div>

          {/* What Happens During Dissolution? */}
          <div className="p-4 rounded-xl bg-white border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              What Happens During Dissolution?
            </h4>
            <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-[#444444]">
              <li>The solute is added to the solvent.</li>
              <li>The solute particles separate from one another.</li>
              <li>Solvent molecules surround the solute particles.</li>
              <li>The solute particles spread throughout the solvent.</li>
              <li>A homogeneous solution is formed.</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
