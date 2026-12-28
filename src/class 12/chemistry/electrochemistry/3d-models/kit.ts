import * as THREE from "three";

export type V3 = [number, number, number];

export interface Frame {
  /** Simulation time in seconds. Stops while paused. */
  t: number;
  dt: number;
  /** Smoothed slider values. */
  v: Record<string, number>;
  step: number;
}

interface LabelEntry {
  el: HTMLDivElement;
  anchor: THREE.Object3D;
  line?: THREE.Object3D;
  steps?: number[];
  /** Measured width, so a label near the edge can stay in the picture. */
  width?: number;
  /** How far the label moved up or down to stay clear of other labels. */
  shift?: number;
}

export const COLORS = {
  brand: "#C0222E",
  electron: "#FACC15",
  zinc: "#8A97A8",
  zincIon: "#64748B",
  copper: "#C8713A",
  copperIon: "#1D74D8",
  sulphate: "#D9A514",
  chloride: "#2E9E5B",
  sodium: "#8B5CF6",
  potassium: "#A855F7",
  hydrogen: "#E2557A",
  oxygen: "#E0413A",
  hydroxide: "#0E9AA7",
  graphite: "#3B4048",
  water: "#7CC4F5",
};

/** Equation box above or below the model. A thin arrow leads to its line. */
interface CalloutEntry {
  box: HTMLDivElement;
  formula: HTMLSpanElement;
  arrow: SVGGElement;
  row: Row;
  from: THREE.Vector3;
  to: THREE.Vector3;
  /** Left edge of the box. It slides with its line. */
  left?: number;
  /** Place of the arrow inside the box, from 0 to 1. */
  place?: number;
  html: string;
}
export type Row = "top" | "bottom";
type Point = [x: number, y: number];
const crossing = (a: Point, b: Point, c: Point, d: Point) => {
  const side = (p: Point, q: Point, r: Point) =>
    (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
};
const PLACES = [0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92];

const ease = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};
export const smooth = (x: number, from = 0, to = 1) =>
  ease((x - from) / (to - from));
export const wrap = (x: number) => ((x % 1) + 1) % 1;

/** 0.0122 → "1.22 × 10⁻²" */
export const scientific = (value: number) => {
  const [digits, power] = value.toExponential(2).split("e");
  const raised = String(Number(power)).replace(
    /[-\d]/g,
    (c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)],
  );
  return `${digits} × 10${raised}`;
};

/** Deterministic scatter, so every student sees the same arrangement. */
export const noise = (i: number, salt = 0) =>
  wrap(Math.sin(i * 127.1 + salt * 311.7 + 1.3) * 43758.5453);

type Finish = "matte" | "satin" | "gloss" | "metal" | "glass";
/** Brightness at the light, middle and edge, then highlight strength and size. */
const FINISHES: Record<Finish, [number, number, number, number, number]> = {
  matte: [252, 226, 150, 0, 1],
  satin: [255, 232, 146, 0.2, 34],
  gloss: [255, 236, 140, 0.85, 26],
  metal: [255, 226, 140, 0.7, 34],
  glass: [255, 246, 196, 0.8, 30],
};
/** The same for models with the studio look: deeper edges and a clear light. */
const STUDIO: typeof FINISHES = {
  matte: [255, 232, 158, 0.12, 46],
  satin: [255, 234, 138, 0.42, 30],
  gloss: [255, 236, 124, 0.95, 22],
  metal: [255, 224, 126, 0.85, 30],
  glass: [255, 248, 190, 0.9, 26],
};

/** Builders for the apparatus shared by the Electrochemistry models. */
export class Kit {
  readonly root = new THREE.Group();
  private billboards: THREE.Object3D[] = [];
  private labels: LabelEntry[] = [];
  private textures: THREE.Texture[] = [];
  private textCache = new Map<string, THREE.Texture>();

  private finishes = new Map<Finish, THREE.Texture>();
  private callouts: CalloutEntry[] = [];
  /** Run before every picture, for parts that follow other parts. */
  readonly before: (() => void)[] = [];
  private board?: HTMLDivElement;
  /** Room below the lower boxes. */
  private get foot() {
    return 8 + Number(this.layer.dataset.foot ?? 0);
  }

  constructor(
    private layer: HTMLElement,
    /** Studio look: rim light, sharper texts and labels that keep apart. */
    readonly studio = false,
  ) {}

  /**
   * Pre-shaded material. The light is painted into one tiny picture, so there
   * are no lamps, shadow maps or reflections to calculate.
   */
  material(
    color: string,
    options: {
      opacity?: number;
      roughness?: number;
      metalness?: number;
      clearcoat?: number;
      side?: THREE.Side;
    } = {},
  ) {
    const {
      opacity = 1,
      roughness = 0.45,
      metalness = 0,
      clearcoat = 0,
    } = options;
    const finish: Finish =
      metalness > 0.3
        ? "metal"
        : opacity < 1
          ? "glass"
          : clearcoat || roughness < 0.36
            ? "gloss"
            : roughness > 0.75
              ? "matte"
              : "satin";
    const material = new THREE.MeshMatcapMaterial({
      color,
      matcap: this.finish(finish),
      opacity,
      transparent: opacity < 1,
      depthWrite: opacity === 1,
      side: options.side ?? THREE.FrontSide,
    });
    material.userData.metal = finish === "metal";
    material.userData.studio = this.studio;
    return material;
  }

  private finish(name: Finish) {
    let texture = this.finishes.get(name);
    if (!texture) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 128;
      const context = canvas.getContext("2d")!;
      const [bright, middle, dark, shine, spread] = (
        this.studio ? STUDIO : FINISHES
      )[name];
      const grey = (v: number) => `rgb(${v},${v},${Math.min(255, v + 3)})`;
      context.fillStyle = grey(dark);
      context.fillRect(0, 0, 128, 128);
      // The light comes from above, so faces that look up are bright.
      const body = this.studio
        ? context.createRadialGradient(72, 34, 8, 66, 50, 82)
        : context.createRadialGradient(80, 40, 6, 64, 64, 66);
      body.addColorStop(0, grey(bright));
      body.addColorStop(0.55, grey(middle));
      body.addColorStop(1, grey(dark));
      context.fillStyle = body;
      context.fillRect(0, 0, 128, 128);
      if (name === "metal") {
        // A soft horizon line is what makes a surface read as metal.
        const band = context.createLinearGradient(0, 0, 0, 128);
        band.addColorStop(0, "rgba(255,255,255,0.3)");
        band.addColorStop(0.42, "rgba(255,255,255,0.05)");
        band.addColorStop(0.56, "rgba(20,28,40,0.16)");
        band.addColorStop(0.78, "rgba(255,255,255,0.14)");
        band.addColorStop(1, "rgba(20,28,40,0.12)");
        context.fillStyle = band;
        context.fillRect(0, 0, 128, 128);
      }
      const spot = context.createRadialGradient(82, 34, 0, 82, 34, spread);
      spot.addColorStop(0, `rgba(255,255,255,${shine})`);
      spot.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = spot;
      context.fillRect(0, 0, 128, 128);
      if (this.studio && name !== "matte") {
        // Cool light from behind draws a thin bright edge at the lower left.
        const rim = context.createRadialGradient(74, 54, 52, 64, 64, 65);
        rim.addColorStop(0, "rgba(214,232,255,0)");
        rim.addColorStop(1, "rgba(214,232,255,0.62)");
        context.fillStyle = rim;
        context.fillRect(0, 0, 128, 128);
      }
      texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      this.textures.push(texture);
      this.finishes.set(name, texture);
    }
    return texture;
  }

  metal(color: string, roughness = 0.34) {
    return this.material(color, { metalness: 0.85, roughness });
  }

  /** Soft contact shadow painted under an object. */
  shadow(
    x: number,
    z: number,
    width: number,
    depth: number,
    parent: THREE.Object3D = this.root,
  ) {
    let texture = this.textCache.get("shadow");
    if (!texture) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 64;
      const context = canvas.getContext("2d")!;
      const fade = context.createRadialGradient(32, 32, 6, 32, 32, 32);
      fade.addColorStop(0, "rgba(51,65,85,0.34)");
      fade.addColorStop(0.55, "rgba(51,65,85,0.16)");
      fade.addColorStop(1, "rgba(51,65,85,0)");
      context.fillStyle = fade;
      context.fillRect(0, 0, 64, 64);
      texture = new THREE.CanvasTexture(canvas);
      this.textures.push(texture);
      this.textCache.set("shadow", texture);
    }
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(width, depth),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
      }),
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(x, 0.004, z);
    plane.userData.lift = -20;
    parent.add(plane);
  }

  mesh(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    at: V3 = [0, 0, 0],
    parent: THREE.Object3D = this.root,
  ) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...at);
    parent.add(mesh);
    return mesh;
  }

  box(size: V3, material: THREE.Material, at: V3, parent?: THREE.Object3D) {
    return this.mesh(new THREE.BoxGeometry(...size), material, at, parent);
  }

  cylinder(
    radius: number,
    height: number,
    material: THREE.Material,
    at: V3,
    parent?: THREE.Object3D,
    top = radius,
  ) {
    return this.mesh(
      new THREE.CylinderGeometry(top, radius, height, 26),
      material,
      at,
      parent,
    );
  }

  group(at: V3 = [0, 0, 0], parent: THREE.Object3D = this.root) {
    const group = new THREE.Group();
    group.position.set(...at);
    parent.add(group);
    return group;
  }

  private textTexture(text: string, color: string) {
    const key = `${text}|${color}`;
    const cached = this.textCache.get(key);
    if (cached) return cached;
    const canvas = document.createElement("canvas");
    const sharp = this.studio ? 1.75 : 1;
    canvas.width = 128 * sharp;
    canvas.height = 64 * sharp;
    const context = canvas.getContext("2d")!;
    context.scale(sharp, sharp);
    let size = 46;
    const font = () => `700 ${size}px "Segoe UI", Inter, Arial, sans-serif`;
    context.font = font();
    while (context.measureText(text).width > 118 && size > 15) {
      size -= 2;
      context.font = font();
    }
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = color;
    context.fillText(text, 64, 34);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(texture);
    this.textCache.set(key, texture);
    return texture;
  }

  /** Text that always faces the camera. */
  text(
    text: string,
    width: number,
    color: string,
    at: V3,
    parent: THREE.Object3D = this.root,
  ) {
    const holder = this.group(at, parent);
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(width, width / 2),
      new THREE.MeshBasicMaterial({
        map: this.textTexture(text, color),
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    plane.renderOrder = 6;
    holder.add(plane);
    this.billboards.push(holder);
    return { holder, plane };
  }

  /** A single labelled particle. */
  ion(
    text: string,
    color: string,
    radius = 0.2,
    parent: THREE.Object3D = this.root,
    ink = "#ffffff",
  ) {
    const group = this.group([0, 0, 0], parent);
    this.mesh(
      this.studio
        ? new THREE.SphereGeometry(radius, 26, 18)
        : new THREE.SphereGeometry(radius, 20, 14),
      this.material(color, {
        roughness: 0.3,
        clearcoat: 0.6,
      }),
      [0, 0, 0],
      group,
    );
    if (text) {
      const { plane } = this.text(text, radius * 1.85, ink, [0, 0, 0], group);
      plane.position.z = radius * 1.04;
    }
    return group;
  }

  electron(parent?: THREE.Object3D) {
    const group = this.ion("−", COLORS.electron, 0.1, parent, "#713f12");
    return group;
  }

  electrons(count: number, parent?: THREE.Object3D) {
    return Array.from({ length: count }, () => this.electron(parent));
  }

  path(points: V3[], tension = 0.5) {
    return new THREE.CatmullRomCurve3(
      points.map((point) => new THREE.Vector3(...point)),
      false,
      "catmullrom",
      tension,
    );
  }

  /** Straight wire runs with softly rounded corners. */
  wire(points: V3[], color = "#475569", radius = 0.045) {
    const corners = points.map((point) => new THREE.Vector3(...point));
    const curve = new THREE.CurvePath<THREE.Vector3>();
    let start = corners[0];
    for (let i = 1; i < corners.length - 1; i++) {
      const corner = corners[i];
      const before = corner.clone().sub(corners[i - 1]);
      const after = corners[i + 1].clone().sub(corner);
      const bend = Math.min(0.28, before.length() / 2, after.length() / 2);
      const enter = corner.clone().sub(before.setLength(bend));
      const leave = corner.clone().add(after.setLength(bend));
      curve.add(new THREE.LineCurve3(start, enter));
      curve.add(new THREE.QuadraticBezierCurve3(enter, corner, leave));
      start = leave;
    }
    curve.add(new THREE.LineCurve3(start, corners[corners.length - 1]));
    this.mesh(
      new THREE.TubeGeometry(curve, points.length * 12, radius, 7, false),
      this.material(color, { roughness: 0.5 }),
    );
    return curve;
  }

  /** Moves particles along a curve, growing in and shrinking out at the ends. */
  travel(
    items: THREE.Object3D[],
    curve: THREE.Curve<THREE.Vector3>,
    phase: number,
    visible = true,
    edge = 0.07,
  ) {
    items.forEach((item, i) => {
      item.visible = visible;
      if (!visible) return;
      const u = wrap(phase + i / items.length);
      curve.getPointAt(u, item.position);
      const scale = ease(u / edge) * ease((1 - u) / edge);
      item.scale.setScalar(Math.max(0.001, scale));
    });
  }

  beaker(at: V3, radius: number, height: number, color: string, level: number) {
    const group = this.group(at);
    this.shadow(0, 0, radius * 2.9, radius * 2.9, group);
    const profile = [
      [0.001, 0],
      [radius - 0.08, 0],
      [radius, 0.08],
      [radius, height - 0.06],
      [radius + 0.07, height],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const glass = this.mesh(
      new THREE.LatheGeometry(profile, 40),
      this.material("#DCEBF7", {
        opacity: 0.2,
        roughness: 0.05,
        side: THREE.DoubleSide,
      }),
      [0, 0, 0],
      group,
    );
    glass.renderOrder = 4;
    const rim = this.mesh(
      new THREE.TorusGeometry(radius + 0.06, 0.022, 5, 48),
      this.material("#B7CCDD", { opacity: 0.75, roughness: 0.1 }),
      [0, height, 0],
      group,
    );
    rim.rotation.x = Math.PI / 2;
    return { group, liquid: this.liquid(group, radius - 0.05, color, level) };
  }

  liquid(
    parent: THREE.Object3D,
    radius: number,
    color: string,
    level: number,
    opacity = 0.3,
  ) {
    const body = this.material(color, { opacity, roughness: 0.15 });
    const skin = this.material(color, {
      opacity: Math.min(0.9, opacity + 0.14),
      roughness: 0.06,
    });
    const column = this.mesh(
      new THREE.CylinderGeometry(radius, radius, 1, 36, 1, true),
      body,
      [0, 0, 0],
      parent,
    );
    const surface = this.mesh(
      new THREE.CircleGeometry(radius, 40),
      skin,
      [0, 0, 0],
      parent,
    );
    surface.rotation.x = -Math.PI / 2;
    column.renderOrder = 2;
    surface.renderOrder = 3;
    const setLevel = (value: number) => {
      column.scale.y = value;
      column.position.y = value / 2 + 0.03;
      surface.position.y = value + 0.03;
    };
    setLevel(level);
    return {
      setLevel,
      setColor(value: THREE.Color, alpha = opacity) {
        body.color.copy(value);
        skin.color.copy(value);
        body.opacity = alpha;
        skin.opacity = Math.min(0.9, alpha + 0.14);
      },
    };
  }

  bubbles(count: number, color = "#ffffff", radius = 0.075) {
    const material = this.material(color, {
      opacity: 0.62,
      roughness: 0.05,
      clearcoat: 1,
    });
    const geometry = new THREE.SphereGeometry(radius, 10, 8);
    const items = Array.from({ length: count }, () => {
      const bubble = this.mesh(geometry, material);
      bubble.renderOrder = 5;
      return bubble;
    });
    return (
      t: number,
      origin: V3,
      rise: number,
      spread: V3,
      visible = true,
      speed = 0.32,
    ) =>
      items.forEach((bubble, i) => {
        bubble.visible = visible;
        const u = wrap(t * speed * (0.8 + 0.4 * noise(i, 4)) + noise(i));
        bubble.position.set(
          origin[0] + (noise(i, 1) - 0.5) * spread[0],
          origin[1] +
            noise(i, 2) * spread[1] +
            u * rise * (1 - 0.3 * noise(i, 2)),
          origin[2] + (noise(i, 3) - 0.5) * spread[2],
        );
        bubble.position.x += Math.sin(t * 3 + i) * 0.03;
        bubble.scale.setScalar(
          Math.max(
            0.001,
            (0.45 + 0.55 * u) * ease((1 - u) / 0.1) * ease(u / 0.1),
          ),
        );
      });
  }

  /** Soft glow that always faces the viewer. */
  halo(
    color: string,
    size: number,
    at: V3 = [0, 0, 0],
    parent: THREE.Object3D = this.root,
  ) {
    const key = `halo|${color}`;
    let texture = this.textCache.get(key);
    if (!texture) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 64;
      const context = canvas.getContext("2d")!;
      const rgb = new THREE.Color(color).getStyle().replace(/rgb\(|\)/g, "");
      const fade = context.createRadialGradient(32, 32, 0, 32, 32, 32);
      fade.addColorStop(0, "rgba(255,255,255,1)");
      fade.addColorStop(0.14, "rgba(255,255,255,0.9)");
      fade.addColorStop(0.3, `rgba(${rgb},0.6)`);
      fade.addColorStop(1, `rgba(${rgb},0)`);
      context.fillStyle = fade;
      context.fillRect(0, 0, 64, 64);
      texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      this.textures.push(texture);
      this.textCache.set(key, texture);
    }
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    sprite.position.set(...at);
    sprite.scale.setScalar(size);
    parent.add(sprite);
    return sprite;
  }

  bulb(at: V3) {
    const group = this.group(at);
    const glass = this.mesh(
      new THREE.SphereGeometry(0.34, 20, 14),
      this.material("#FFF7D6", {
        opacity: 0.38,
        roughness: 0.04,
      }),
      [0, 0.42, 0],
      group,
    );
    glass.renderOrder = 4;
    this.cylinder(0.17, 0.26, this.metal("#94A3B8"), [0, 0.02, 0], group, 0.19);
    const filament = new THREE.MeshBasicMaterial({ color: "#7C5A1E" });
    const cold = new THREE.Color("#7C5A1E");
    const hot = new THREE.Color("#FFB520");
    const coil = this.mesh(
      new THREE.TorusGeometry(0.1, 0.022, 6, 20),
      filament,
      [0, 0.42, 0],
      group,
    );
    const halo = document.createElement("canvas");
    halo.width = halo.height = 128;
    const context = halo.getContext("2d")!;
    const gradient = context.createRadialGradient(64, 64, 4, 64, 64, 64);
    gradient.addColorStop(0, "rgba(255,196,40,0.95)");
    gradient.addColorStop(0.4, "rgba(255,208,70,0.4)");
    gradient.addColorStop(1, "rgba(255,220,120,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    const texture = new THREE.CanvasTexture(halo);
    texture.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(texture);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    glow.position.y = 0.42;
    group.add(glow);
    return {
      group,
      set(value: number) {
        filament.color.copy(cold).lerp(hot, Math.min(1, value * 1.5));
        glow.material.opacity = value;
        glow.scale.setScalar(0.8 + 1.7 * value);
        coil.scale.setScalar(1 + value * 0.1);
      },
    };
  }

  /** Bench meter with a live display. */
  meter(at: V3) {
    const group = this.group(at);
    this.box(
      [1.5, 0.82, 0.34],
      this.material("#1F2937", { roughness: 0.4 }),
      [0, 0, 0],
      group,
    );
    this.box(
      [1.62, 0.94, 0.24],
      this.material(COLORS.brand, { roughness: 0.4 }),
      [0, 0, -0.04],
      group,
    );
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 150;
    const context = canvas.getContext("2d")!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(texture);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 0.61),
      new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
    );
    screen.position.z = 0.176;
    group.add(screen);
    let shown = "";
    return {
      group,
      set(text: string) {
        if (text === shown) return;
        shown = text;
        context.fillStyle = "#0B1F17";
        context.fillRect(0, 0, 320, 150);
        context.fillStyle = "#6EF3B0";
        context.font = '700 78px Consolas, "Courier New", monospace';
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(text, 160, 80, 300);
        texture.needsUpdate = true;
      },
    };
  }

  /** DC supply. The right terminal is positive unless flipped. */
  supply(at: V3, positiveRight = true) {
    const group = this.group(at);
    this.box(
      [1.9, 0.72, 0.6],
      this.material("#273142", { roughness: 0.42 }),
      [0, 0, 0],
      group,
    );
    const side = positiveRight ? 1 : -1;
    for (const sign of [1, -1]) {
      const x = 0.6 * sign * side;
      const color = sign > 0 ? COLORS.brand : "#2563EB";
      this.cylinder(0.11, 0.2, this.material(color), [x, 0.44, 0], group);
      this.text(sign > 0 ? "+" : "−", 0.62, "#ffffff", [x, 0, 0.32], group);
    }
    return group;
  }

  arrow(from: V3, to: V3, color: string, radius = 0.05) {
    const start = new THREE.Vector3(...from);
    const direction = new THREE.Vector3(...to).sub(start);
    const length = direction.length();
    const group = this.group(from);
    group.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize(),
    );
    const material = this.material(color, { roughness: 0.4 });
    const head = Math.min(0.3, length * 0.4);
    this.cylinder(
      radius,
      length - head,
      material,
      [0, (length - head) / 2, 0],
      group,
    );
    this.mesh(
      new THREE.ConeGeometry(radius * 2.7, head, 16),
      material,
      [0, length - head / 2, 0],
      group,
    );
    return group;
  }

  /**
   * Crisp HTML label pinned to a 3D point. `to` adds a leader line to the part.
   * `steps` limits the label to the tour steps where it matters.
   */
  label(
    text: string,
    at: V3,
    options: {
      to?: V3;
      steps?: number[];
      tone?: string;
      parent?: THREE.Object3D;
    } = {},
  ) {
    const parent = options.parent ?? this.root;
    const anchor = this.group(at, parent);
    const el = document.createElement("div");
    el.className = `absolute left-0 top-0 whitespace-nowrap rounded-md border px-2 py-0.5 font-semibold leading-4 shadow-sm ${
      this.studio ? "text-[11px] sm:text-[13px]" : "text-xs"
    } ${
      this.layer.dataset.night
        ? "border-[var(--label-edge)] bg-[var(--label-fill)] text-slate-50"
        : "border-neutral-200 bg-white/95 text-neutral-800"
    }`;
    if (options.tone) {
      el.style.borderLeft = `3px solid ${options.tone}`;
    }
    el.textContent = text;
    this.layer.append(el);
    let line: THREE.Object3D | undefined;
    if (options.to) {
      line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(...at),
          new THREE.Vector3(...options.to),
        ]),
        new THREE.LineBasicMaterial({ color: "#94A3B8" }),
      );
      parent.add(line);
    }
    const entry: LabelEntry = { el, anchor, line, steps: options.steps };
    this.labels.push(entry);
    /** Changes the text, for values that move with a slider. */
    return (next: string) => {
      if (el.textContent === next) return;
      el.textContent = next;
      entry.width = undefined;
    };
  }

  /**
   * Name and equation of a line in a box above or below the model. All boxes
   * have one size. Returns a function that moves the line and can change the
   * equation.
   */
  callout(row: Row, name: string, tone: string) {
    const svg = "http://www.w3.org/2000/svg";
    if (!this.board) {
      this.board = document.createElement("div");
      this.board.className = "absolute inset-0";
      this.board.style.containerType = "inline-size";
      const sheet = document.createElementNS(svg, "svg");
      sheet.setAttribute("class", "absolute inset-0 h-full w-full");
      this.board.append(sheet);
      this.layer.append(this.board);
    }
    const arrow = document.createElementNS(svg, "g");
    arrow.setAttribute("fill", "#0F172A");
    arrow.setAttribute("stroke", "#0F172A");
    arrow.append(
      document.createElementNS(svg, "line"),
      document.createElementNS(svg, "path"),
    );
    this.board.firstElementChild!.append(arrow);
    const box = document.createElement("div");
    box.className =
      "absolute left-0 flex flex-col items-center justify-center overflow-hidden rounded-lg bg-white text-center text-slate-900";
    Object.assign(box.style, {
      [row]: `${row === "top" ? 8 : this.foot}px`,
      width: "min(48%, 262px)",
      height: "clamp(46px, 10.4cqw, 60px)",
      boxShadow: `inset 0 4px 0 ${tone}, inset 0 0 0 1px #CBD5E1`,
      paddingTop: "3px",
    });
    const title = document.createElement("span");
    title.className = "font-bold leading-tight";
    title.style.fontSize = "clamp(9.5px, 1.95cqw, 13px)";
    title.style.color = tone;
    title.textContent = name;
    const formula = document.createElement("span");
    formula.className =
      "whitespace-nowrap leading-tight [&_.katex]:!text-[1em]";
    formula.style.fontSize = "min(15px, max(min(11px, 2.8cqw), 2.2cqw))";
    box.append(title, formula);
    this.board.append(box);
    const entry: CalloutEntry = {
      box,
      formula,
      arrow,
      row,
      from: new THREE.Vector3(),
      to: new THREE.Vector3(),
      html: "",
    };
    this.callouts.push(entry);
    return (from: V3, to: V3, html: string) => {
      entry.from.set(...from);
      entry.to.set(...to);
      if (entry.html === html) return;
      entry.html = html;
      formula.innerHTML = html;
    };
  }

  /** Slides each box over its line and draws a vertical arrow to it. */
  private point(camera: THREE.Camera, width: number, height: number) {
    const spot = new THREE.Vector3();
    const flat = (from: THREE.Vector3): Point => {
      spot.copy(from);
      this.root.localToWorld(spot).project(camera);
      return [((spot.x + 1) / 2) * width, ((1 - spot.y) / 2) * height];
    };
    const ends = this.callouts.map(({ from, to }) => [flat(from), flat(to)]);
    const keep = (x: number, low: number, high: number) =>
      Math.min(Math.max(low, high), Math.max(low, x));
    for (const row of ["top", "bottom"] as const) {
      const items = this.callouts
        .map((entry, i) => ({ entry, i, wide: entry.box.offsetWidth }))
        .filter(({ entry }) => entry.row === row)
        .map((item) => {
          const [[x0], [x1]] = ends[item.i];
          return { ...item, middle: (x0 + x1) / 2 };
        })
        .sort((a, b) => a.middle - b.middle);
      // Each box wants to stand in the middle of its line, next to the others.
      const lefts = items.map(({ middle, wide }) =>
        keep(middle - wide / 2, 8, width - 8 - wide),
      );
      for (let n = 1; n < items.length; n++) {
        const over = lefts[n - 1] + items[n - 1].wide + 8 - lefts[n];
        if (over <= 0) continue;
        lefts[n - 1] = Math.max(8, lefts[n - 1] - over / 2);
        lefts[n] = lefts[n - 1] + items[n - 1].wide + 8;
        const out = lefts[n] + items[n].wide + 8 - width;
        if (out > 0) {
          lefts[n] -= out;
          lefts[n - 1] -= out;
        }
      }
      items.forEach(({ entry, i, wide }, n) => {
        const gap = lefts[n] - (entry.left ?? lefts[n]);
        entry.left = Math.abs(gap) < 0.5 ? lefts[n] : lefts[n] - gap * 0.8;
        const { left, box, arrow } = entry;
        box.style.transform = `translateX(${left.toFixed(1)}px)`;
        const [a, b] = ends[i];
        const high = box.offsetHeight;
        const y0 = row === "top" ? 8 + high : height - this.foot - high;
        /** Vertical way from the box to the line, if there is one. */
        const way = (place: number): [Point, Point] | null => {
          const x = left + wide * place;
          const t = (x - a[0]) / (b[0] - a[0] || 1e-9);
          if (t < 0.03 || t > 0.97) return null;
          const y = a[1] + (b[1] - a[1]) * t;
          if ((row === "top" ? y - y0 : y0 - y) < 14) return null;
          return [
            [x, y0],
            [x, y],
          ];
        };
        const cost = (place: number) => {
          const line = way(place);
          if (!line) return Infinity;
          let sum = Math.abs(line[1][1] - y0);
          ends.forEach(([c, d], j) => {
            if (j !== i && crossing(line[0], line[1], c, d))
              sum += height * 0.8;
          });
          return sum;
        };
        // The best place on a line that is short in this view.
        const own = [0.25, 0.5, 0.75].map(
          (t) => (a[0] + (b[0] - a[0]) * t - left) / wide,
        );
        const places = [...PLACES, ...own.filter((p) => p > 0.05 && p < 0.95)];
        const best = places.reduce((p, q) => (cost(q) < cost(p) ? q : p));
        // Stay at the old place while it is nearly as good. No jumping.
        if (
          entry.place === undefined ||
          !(cost(entry.place) < cost(best) * 1.35 + 8)
        )
          entry.place = best;
        const line = way(entry.place);
        arrow.style.display = line ? "" : "none";
        if (!line) return;
        const [x, tip] = line[1];
        const s = row === "top" ? 1 : -1;
        const end = tip - s * 4;
        const [stem, head] = arrow.children;
        stem.setAttribute("x1", x.toFixed(1));
        stem.setAttribute("x2", x.toFixed(1));
        stem.setAttribute("y1", y0.toFixed(1));
        stem.setAttribute("y2", (end - s * 8).toFixed(1));
        stem.setAttribute("stroke-width", "1.4");
        head.setAttribute(
          "d",
          `M${x.toFixed(1)} ${end.toFixed(1)}l-4 ${-s * 10}h8Z`,
        );
      });
    }
  }

  /** Runs after the scene update: faces text to the viewer and places labels. */
  sync(
    camera: THREE.Camera,
    width: number,
    height: number,
    step: number,
    showLabels: boolean,
  ) {
    // Turn each text towards the camera itself, so it stays centred on its ball
    // even near the edge of the picture.
    for (const follow of this.before) follow();
    const parentTurn = new THREE.Quaternion();
    const swing = new THREE.Quaternion();
    const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(
      camera.quaternion,
    );
    const toCamera = new THREE.Vector3();
    for (const board of this.billboards) {
      board.parent!.getWorldQuaternion(parentTurn);
      board.getWorldPosition(toCamera);
      toCamera.subVectors(camera.position, toCamera).normalize();
      swing.setFromUnitVectors(forward, toCamera);
      board.quaternion
        .copy(parentTurn.invert())
        .multiply(swing)
        .multiply(camera.quaternion);
    }
    if (this.board) {
      this.board.style.display = showLabels ? "" : "none";
      if (showLabels) this.point(camera, width, height);
    }
    const point = new THREE.Vector3();
    const placed: { entry: LabelEntry; x: number; y: number; home: number }[] =
      [];
    for (const entry of this.labels) {
      const { el, anchor, line, steps } = entry;
      let shown =
        showLabels && el.textContent !== "" && (!steps || steps.includes(step));
      for (
        let node: THREE.Object3D | null = anchor;
        node && shown;
        node = node.parent
      ) {
        shown = node.visible;
      }
      if (line) line.visible = shown;
      if (shown) {
        anchor.getWorldPosition(point).project(camera);
        shown = point.z < 1;
        let x = ((point.x + 1) / 2) * width;
        const y = ((1 - point.y) / 2) * height;
        el.style.display = "";
        entry.width ??= el.offsetWidth;
        const half = entry.width / 2 + 3;
        if (x > 0 && x < width && width > entry.width)
          x = Math.min(width - half, Math.max(half, x));
        if (this.studio && shown) placed.push({ entry, x, y, home: y });
        else
          el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      }
      el.style.display = shown ? "" : "none";
    }
    this.spread(placed, height);
  }

  /** Moves labels up or down until none of them covers another one. */
  private spread(
    placed: { entry: LabelEntry; x: number; y: number; home: number }[],
    height: number,
  ) {
    if (!placed.length) return;
    const gap = 25;
    const top = Number(this.layer.dataset.head ?? 0) + gap / 2 + 2;
    const bottom = height - Number(this.layer.dataset.foot ?? 0) - gap / 2;
    for (const item of placed)
      item.y = Math.min(bottom, Math.max(top, item.home));
    for (let round = 0; round < 8; round++) {
      let calm = true;
      for (let i = 0; i < placed.length; i++)
        for (let k = i + 1; k < placed.length; k++) {
          const a = placed[i];
          const b = placed[k];
          const wide = (a.entry.width! + b.entry.width!) / 2 + 6;
          const over = gap - Math.abs(a.y - b.y);
          if (over <= 0.5 || Math.abs(a.x - b.x) >= wide) continue;
          calm = false;
          const [upper, lower] =
            a.home < b.home || (a.home === b.home && i < k) ? [a, b] : [b, a];
          const push = lower.y >= upper.y ? over / 2 : (gap + over) / 2;
          upper.y = Math.max(top, upper.y - push);
          lower.y = Math.min(bottom, lower.y + push);
          if (lower.y - upper.y < gap) {
            if (upper.y === top) lower.y = top + gap;
            else if (lower.y === bottom) upper.y = bottom - gap;
          }
        }
      if (calm) break;
    }
    for (const { entry, x, y, home } of placed) {
      const goal = y - home;
      const before = entry.shift ?? goal;
      entry.shift =
        Math.abs(goal - before) < 0.4 ? goal : before + (goal - before) * 0.3;
      entry.el.style.transform = `translate(${x.toFixed(1)}px, ${(home + entry.shift).toFixed(1)}px) translate(-50%, -50%)`;
    }
  }

  dispose() {
    this.root.traverse((object) => {
      if (
        object instanceof THREE.Mesh ||
        object instanceof THREE.Line ||
        object instanceof THREE.Sprite
      ) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        materials.forEach((material: THREE.Material) => material.dispose());
      }
    });
    this.textures.forEach((texture) => texture.dispose());
    this.labels.forEach(({ el }) => el.remove());
    this.board?.remove();
    this.root.removeFromParent();
  }
}
