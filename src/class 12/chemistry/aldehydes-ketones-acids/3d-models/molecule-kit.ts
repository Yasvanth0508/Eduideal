export type Vec3 = [number, number, number];
export type BondHighlight = "normal" | "break" | "form";

export const NORMAL: BondHighlight = "normal";
export const BREAK: BondHighlight = "break";
export const FORM: BondHighlight = "form";

export interface AtomDef {
  el: string;
  p: Vec3;
  o: number;
}

export interface BondDef {
  a: string;
  b: string;
  ord: number;
  c: BondHighlight;
}

export interface LabelDef {
  text: string;
  p: [number, number];
  tone: string;
  o: number;
}

export interface ArrowDef {
  x1: number;
  x2: number;
  y: number;
  o: number;
}

export interface AtomPatch {
  p?: Vec3;
  o?: number;
}

export interface BondPatch {
  ord?: number;
  c?: BondHighlight;
}

export interface LabelPatch {
  p?: [number, number];
  o?: number;
}

export interface ArrowPatch {
  o?: number;
}

export interface StepPatch {
  atoms?: Record<string, AtomPatch>;
  bonds?: Record<string, BondPatch>;
  labels?: Record<string, LabelPatch>;
  arrows?: Record<string, ArrowPatch>;
}

export interface ReactionStep {
  label: string;
  title: string;
  text: string;
  hint: string;
  note: string;
  patch: StepPatch;
}

export interface ReactionSpec {
  title: string;
  badge: string;
  equation: {
    left: string;
    cond: string;
    right: string;
  };
  facts: Array<{ label: string; value: string }>;
  key: {
    title: string;
    text: string;
  };
  memory?: string;
  footnote?: string;
  cam: {
    z: number;
    tx: number;
    ty: number;
  };
  atoms: Record<string, AtomDef>;
  bonds: Record<string, BondDef>;
  labels: Record<string, LabelDef>;
  arrows: Record<string, ArrowDef>;
  steps: ReactionStep[];
}

export function sh(p: Vec3, dx: number, dy: number, dz = 0): Vec3 {
  return [p[0] + dx, p[1] + dy, p[2] + dz];
}

export function ringIds(prefix: string): string[] {
  return [0, 1, 2, 3, 4, 5].map((i) => `${prefix}${i}`);
}

export function on(...ids: string[]): Record<string, { o: number }> {
  const out: Record<string, { o: number }> = {};
  for (const id of ids) {
    out[id] = { o: 1 };
  }
  return out;
}

export class SpecBuilder {
  atoms: Record<string, AtomDef> = {};
  bonds: Record<string, BondDef> = {};
  labels: Record<string, LabelDef> = {};
  arrows: Record<string, ArrowDef> = {};

  ring(prefix: string, cx: number, cy: number, r = 1.05): void {
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      this.atom(`${prefix}${i}`, "C", [
        cx + Math.cos(a) * r,
        cy + Math.sin(a) * r,
        0,
      ]);
    }
    for (let i = 0; i < 6; i++) {
      this.bond(`${prefix}${i}`, `${prefix}${(i + 1) % 6}`, i % 2 === 0 ? 2 : 1);
    }
  }

  atom(id: string, el: string, p: Vec3): string {
    this.atoms[id] = { el, p, o: 0 };
    return id;
  }

  bond(a: string, b: string, ord = 1, c: BondHighlight = NORMAL): string {
    const id = `${a}~${b}`;
    this.bonds[id] = { a, b, ord, c };
    return id;
  }

  label(
    id: string,
    text: string,
    p: [number, number],
    tone = "mol"
  ): string {
    this.labels[id] = { text, p, tone, o: 0 };
    return id;
  }

  flow(x1: number, x2: number, condTop: string, condBot?: string): void {
    this.arrows.arrow = { x1, x2, y: 0, o: 0 };
    const mx = (x1 + x2) / 2;
    this.label("cond", condTop, [mx, 0.58], "cond");
    if (condBot) {
      this.label("cond2", condBot, [mx, -0.58], "cond");
    }
  }
}
