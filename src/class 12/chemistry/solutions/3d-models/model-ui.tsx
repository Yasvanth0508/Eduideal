"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
} from "lucide-react";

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

/**
 * Provides standardized Zoom In, Zoom Out, and Reset View callbacks for OrbitControls.
 */
export function useCameraControls(
  cameraRef: React.RefObject<THREE.PerspectiveCamera | null>,
  controlsRef: React.RefObject<OrbitControls | null>,
  defaultPosition: [number, number, number],
  defaultTarget: [number, number, number]
) {
  const zoomIn = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const dir = new THREE.Vector3().subVectors(cam.position, ctrl.target);
    dir.multiplyScalar(0.8);
    if (dir.length() >= ctrl.minDistance) {
      cam.position.copy(ctrl.target).add(dir);
    }
  }, [cameraRef, controlsRef]);

  const zoomOut = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const dir = new THREE.Vector3().subVectors(cam.position, ctrl.target);
    dir.multiplyScalar(1.25);
    if (dir.length() <= ctrl.maxDistance) {
      cam.position.copy(ctrl.target).add(dir);
    }
  }, [cameraRef, controlsRef]);

  const resetView = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.set(...defaultPosition);
    ctrl.target.set(...defaultTarget);
    ctrl.update();
  }, [cameraRef, controlsRef, defaultPosition, defaultTarget]);

  return { zoomIn, zoomOut, resetView };
}

export interface SolutionsModelShellProps {
  title: string;
  badge: string;
  toolbarLeft: React.ReactNode;
  rotating: boolean;
  onRotatingChange: (r: boolean) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  mountRef: React.RefObject<HTMLDivElement | null>;
  canvasOverlay?: React.ReactNode;
  hint?: string;
  sidePanel: React.ReactNode;
  minHeightClass?: string;
  preview?: boolean;
}

/**
 * Shared light white-and-red 3D Model Shell for the Solutions chapter.
 */
export function SolutionsModelShell({
  title,
  badge,
  toolbarLeft,
  rotating,
  onRotatingChange,
  onZoomIn,
  onZoomOut,
  onResetView,
  mountRef,
  canvasOverlay,
  hint = "DRAG TO ROTATE · SCROLL TO ZOOM",
  sidePanel,
  minHeightClass = "min-h-[600px]",
  preview = false,
}: SolutionsModelShellProps) {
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
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-white px-5 py-2.5">
        <div className="flex flex-wrap items-center gap-3">{toolbarLeft}</div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onRotatingChange(!rotating)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100"
            title={rotating ? "Pause Rotation" : "Auto-Rotate"}
          >
            {rotating ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {rotating ? "Pause" : "Rotate"}
            </span>
          </button>
          <button
            type="button"
            onClick={onZoomIn}
            className="cursor-pointer rounded-lg border border-neutral-200 bg-neutral-50 p-1.5 text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100"
            title="Zoom In"
            aria-label="Zoom In"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onZoomOut}
            className="cursor-pointer rounded-lg border border-neutral-200 bg-neutral-50 p-1.5 text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100"
            title="Zoom Out"
            aria-label="Zoom Out"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onResetView}
            className="cursor-pointer rounded-lg border border-neutral-200 bg-neutral-50 p-1.5 text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100"
            title="Reset View"
            aria-label="Reset View"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Split: 3D Canvas (Left) + Side Panel (Right) */}
      <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="relative min-h-[380px] w-full overflow-hidden bg-white">
          {canvasOverlay}
          <div ref={mountRef} className="h-full w-full" />
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-neutral-200 bg-white/90 px-3 py-1 text-[10px] tracking-wider text-neutral-500 backdrop-blur-xs">
            {hint}
          </div>
        </div>

        <aside className="flex flex-col border-t border-neutral-200 bg-neutral-50/50 px-6 py-6 lg:border-l lg:border-t-0">
          {sidePanel}
        </aside>
      </div>
    </div>
  );
}
