"use client";

import React, { useEffect, useRef } from "react";

const COLOURS = ["#C0222E", "#FFD25E", "#2F9E6E", "#3B82F6", "#F97316", "#A855F7"];

interface Paper {
  /** Where the piece has spread to, measured from the centre. */
  reachX: number;
  reachY: number;
  width: number;
  height: number;
  angle: number;
  spin: number;
  flip: number;
  flipSpeed: number;
  fall: number;
  /** Seconds before this piece starts to fade. */
  life: number;
  colour: string;
}

/**
 * Paper pieces that burst from the centre, cover the whole screen, drift down and
 * disappear. Decorative only. With reduced motion there are fewer pieces, they
 * spread more slowly and do not spin.
 */
export function PaperConfetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.scale(ratio, ratio);

    const count = Math.round((width < 640 ? 150 : 280) * (isCalm ? 0.6 : 1));
    const spreadRate = isCalm ? 1.6 : 3.2;
    const spin = isCalm ? 0 : 1;
    const papers: Paper[] = Array.from({ length: count }, (_, index) => {
      // Aim at a random point of the screen, a little past its edges.
      return {
        reachX: (Math.random() - 0.5) * width * 1.12,
        reachY: (Math.random() - 0.5) * height * 1.12 - height * 0.08,
        width: 7 + Math.random() * 6,
        height: 10 + Math.random() * 8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 8 * spin,
        flip: Math.random() * Math.PI * 2 * spin,
        flipSpeed: (5 + Math.random() * 5) * spin,
        fall: height * (0.1 + Math.random() * 0.12),
        life: 1.5 + Math.random() * 1.3,
        colour: COLOURS[index % COLOURS.length],
      };
    });

    let frame = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const time = Math.max(0, (now - start) / 1000);
      const spread = 1 - Math.exp(-spreadRate * time);
      let isVisible = false;
      context.clearRect(0, 0, width, height);

      for (const paper of papers) {
        const opacity = Math.min(1, 1 - (time - paper.life) / 0.8);
        if (opacity <= 0) continue;
        isVisible = true;
        const drop = paper.fall * Math.max(0, time - 0.35) ** 1.3;

        context.save();
        context.globalAlpha = opacity;
        context.translate(
          width / 2 + paper.reachX * spread,
          height / 2 + paper.reachY * spread + drop
        );
        context.rotate(paper.angle + paper.spin * time);
        context.scale(1, Math.cos(paper.flip + paper.flipSpeed * time));
        context.fillStyle = paper.colour;
        context.fillRect(-paper.width / 2, -paper.height / 2, paper.width, paper.height);
        context.restore();
      }

      if (isVisible) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
