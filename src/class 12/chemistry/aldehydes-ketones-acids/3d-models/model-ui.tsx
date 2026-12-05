"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Maximize2, Minimize2 } from "lucide-react";

/**
 * Recursively disposes geometries and materials inside a Three.js object tree.
 */
export function disposeObject(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => m?.dispose());
    }
  });
}

export interface AldehydesModelShellProps {
  title: string;
  badge: string;
  toolbarLeft?: React.ReactNode;
  mountRef: React.RefObject<HTMLDivElement | null>;
  canvasOverlay?: React.ReactNode;
  bottomBar?: React.ReactNode;
  hint?: string;
  sidePanel: React.ReactNode;
  minHeightClass?: string;
  preview?: boolean;
}

/**
 * Shared light white-and-red 3D Model Shell matching the Solutions 3D models theme.
 */
export function AldehydesModelShell({
  title,
  badge,
  toolbarLeft,
  mountRef,
  canvasOverlay,
  bottomBar,
  hint = "DRAG TO ROTATE · SCROLL TO ZOOM",
  sidePanel,
  minHeightClass = "min-h-[620px]",
  preview = false,
}: AldehydesModelShellProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    if (!document.fullscreenElement) {
      wrapper.requestFullscreen?.().catch(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen?.().catch(() => undefined);
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  if (preview) {
    return (
      <div
        ref={wrapperRef}
        className="relative h-full w-full overflow-hidden bg-white"
      >
        <div ref={mountRef} className="h-full w-full" />
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-900 shadow-sm transition-all ${
        isFullscreen
          ? "fixed inset-0 z-50 h-screen w-screen rounded-none border-0"
          : `h-full ${minHeightClass} w-full`
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50/70 px-5 pb-3 pt-4">
        <div>
          <span className="inline-block rounded border border-neutral-200 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-[#C0222E]">
            {badge}
          </span>
          <h2 className="mt-1 text-base font-bold tracking-tight text-neutral-900 sm:text-lg">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="cursor-pointer rounded-xl border border-neutral-200 bg-white p-2 text-neutral-600 transition-colors hover:border-[#C0222E]/40 hover:text-[#C0222E]"
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          aria-label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Toolbar */}
      {toolbarLeft && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-white px-5 py-2.5">
          {toolbarLeft}
        </div>
      )}

      {/* Main Split: 3D Canvas (Left) + Side Panel (Right) */}
      <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-h-[400px] flex-col overflow-hidden bg-white">
          <div className="relative flex-1 min-h-[340px] w-full overflow-hidden">
            {canvasOverlay}
            <div ref={mountRef} className="h-full w-full" />
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-neutral-200 bg-white/90 px-3 py-1 text-[10px] tracking-wider text-neutral-500 backdrop-blur-xs">
              {hint}
            </div>
          </div>
          {bottomBar && (
            <div className="border-t border-neutral-200 bg-neutral-50/60 px-4 py-2.5">
              {bottomBar}
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-4 overflow-y-auto border-t border-neutral-200 bg-neutral-50/40 p-5 lg:border-l lg:border-t-0">
          {sidePanel}
        </aside>
      </div>
    </div>
  );
}
