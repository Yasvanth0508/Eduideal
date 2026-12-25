import * as THREE from "three";
import { SoftRenderer } from "./soft-renderer";

/**
 * Shared renderer for every 3D model.
 *
 * Uses the graphics chip gently when one is available: low-power mode, a capped
 * frame rate and a resolution that drops on slow devices. When WebGL is missing,
 * emulated, blocked or lost while running, it switches to a 2D canvas renderer
 * that works on the processor alone.
 *
 * It offers the parts of THREE.WebGLRenderer that the models use, so it can
 * replace `new THREE.WebGLRenderer()` directly.
 */
export class LiteRenderer {
  readonly domElement = document.createElement("div");
  toneMapping: THREE.ToneMapping = THREE.NoToneMapping;
  toneMappingExposure = 1;
  outputColorSpace: string = THREE.SRGBColorSpace;

  private gl: THREE.WebGLRenderer | null = null;
  private soft: SoftRenderer | null = null;
  private width = 1;
  private height = 1;
  private ratio = 1;
  private clear: [THREE.ColorRepresentation, number] = [0x000000, 0];
  private painted = 0;
  private touched = 0;
  private slow = 0;
  private loop = 0;

  constructor(options: { antialias?: boolean; alpha?: boolean } = {}) {
    this.domElement.style.cssText =
      "display:block;overflow:hidden;touch-action:none";
    // Ask for a context first, so a blocked browser moves on without errors.
    const canvas = document.createElement("canvas");
    const wanted: WebGLContextAttributes = {
      alpha: options.alpha ?? true,
      antialias: options.antialias ?? true,
      depth: true,
      stencil: false,
      powerPreference: "low-power",
      // Software-emulated WebGL is slower than our own 2D renderer.
      failIfMajorPerformanceCaveat: true,
    };
    const context = canvas.getContext("webgl2", wanted);
    try {
      if (context && !context.isContextLost()) {
        this.gl = new THREE.WebGLRenderer({ ...wanted, canvas, context });
        this.show(canvas);
        canvas.addEventListener("webglcontextlost", this.useSoft);
      }
    } catch {
      this.gl = null;
    }
    if (!this.gl) this.useSoft();
    this.domElement.addEventListener("pointerdown", this.touch);
    this.domElement.addEventListener("pointermove", this.touch);
    this.domElement.addEventListener("wheel", this.touch, { passive: true });
  }

  /** True when drawing without WebGL. */
  get isSoft() {
    return this.soft !== null;
  }

  private touch = () => {
    this.touched = performance.now();
  };

  private show(canvas: HTMLCanvasElement) {
    canvas.style.cssText = "display:block;width:100%;height:100%";
    this.domElement.replaceChildren(canvas);
  }

  private useSoft = () => {
    if (this.soft) return;
    this.gl?.domElement.removeEventListener("webglcontextlost", this.useSoft);
    this.gl?.dispose();
    this.gl = null;
    this.soft = new SoftRenderer();
    this.soft.setClearColor(...this.clear);
    this.show(this.soft.canvas);
    this.resize();
  };

  setPixelRatio(ratio: number) {
    const touchScreen = window.matchMedia?.("(pointer: coarse)").matches;
    this.ratio = Math.min(ratio, touchScreen ? 1.25 : 1.5);
    this.resize();
  }

  setSize(width: number, height: number, updateStyle = true) {
    this.width = width;
    this.height = height;
    if (updateStyle) {
      this.domElement.style.width = `${width}px`;
      this.domElement.style.height = `${height}px`;
    }
    this.resize();
  }

  private resize() {
    this.painted = 0;
    if (this.soft) {
      this.soft.setSize(this.width, this.height, Math.min(this.ratio, 1.25));
    } else if (this.gl) {
      this.gl.setPixelRatio(this.ratio);
      this.gl.setSize(this.width, this.height, false);
    }
  }

  setClearColor(color: THREE.ColorRepresentation, alpha = 1) {
    this.clear = [color, alpha];
    this.soft?.setClearColor(color, alpha);
    this.gl?.setClearColor(color, alpha);
  }

  /** Whether a new picture is needed: 60 fps while touched, 30 fps otherwise. */
  due(now = performance.now()) {
    const gap = now - this.touched < 900 ? 14 : 30;
    return now - this.painted >= gap;
  }

  render(scene: THREE.Object3D, camera: THREE.Camera) {
    const now = performance.now();
    if (!this.due(now)) return;
    const gap = now - this.painted;
    this.painted = now;
    if (this.soft) {
      this.soft.render(scene, camera);
      return;
    }
    if (!this.gl) return;
    this.gl.toneMapping = this.toneMapping;
    this.gl.toneMappingExposure = this.toneMappingExposure;
    this.gl.render(scene, camera);
    // Three seconds of slow frames: lower the resolution a step.
    this.slow =
      gap > 55 && gap < 1000 ? this.slow + 1 : Math.max(0, this.slow - 1);
    if (this.slow > 40 && this.ratio > 0.75) {
      this.ratio = Math.max(0.75, this.ratio * 0.8);
      this.slow = 0;
      this.resize();
    }
  }

  setAnimationLoop(step: ((now: number) => void) | null) {
    cancelAnimationFrame(this.loop);
    if (!step) return;
    const next = (now: number) => {
      this.loop = requestAnimationFrame(next);
      step(now);
    };
    this.loop = requestAnimationFrame(next);
  }

  dispose() {
    cancelAnimationFrame(this.loop);
    this.domElement.removeEventListener("pointerdown", this.touch);
    this.domElement.removeEventListener("pointermove", this.touch);
    this.domElement.removeEventListener("wheel", this.touch);
    this.soft?.dispose();
    if (this.gl) {
      this.gl.domElement.removeEventListener("webglcontextlost", this.useSoft);
      this.gl.dispose();
      this.gl.forceContextLoss();
      this.gl = null;
    }
  }
}
