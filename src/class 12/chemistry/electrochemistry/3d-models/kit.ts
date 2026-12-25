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

/** Builders for the apparatus shared by the Electrochemistry models. */
export class Kit {
  readonly root = new THREE.Group();
  private billboards: THREE.Object3D[] = [];
  private labels: LabelEntry[] = [];
  private textures: THREE.Texture[] = [];
  private textCache = new Map<string, THREE.Texture>();

  constructor(
    private layer: HTMLElement,
    readonly preview: boolean,
  ) {}

  material(
    color: string,
    options: THREE.MeshPhysicalMaterialParameters = {},
  ): THREE.MeshPhysicalMaterial {
    const clear = options.opacity !== undefined && options.opacity < 1;
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.45,
      transparent: clear,
      depthWrite: !clear,
      ...options,
    });
  }

  metal(color: string, roughness = 0.34) {
    return this.material(color, { metalness: 0.85, roughness });
  }

  mesh(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    at: V3 = [0, 0, 0],
    parent: THREE.Object3D = this.root,
  ) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...at);
    const solid = !material.transparent;
    mesh.castShadow = solid;
    mesh.receiveShadow = solid;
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
      new THREE.CylinderGeometry(top, radius, height, 48),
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
    canvas.width = 256;
    canvas.height = 128;
    const context = canvas.getContext("2d")!;
    let size = 92;
    const font = () => `700 ${size}px "Segoe UI", Inter, Arial, sans-serif`;
    context.font = font();
    while (context.measureText(text).width > 236 && size > 30) {
      size -= 4;
      context.font = font();
    }
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = color;
    context.fillText(text, 128, 68);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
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
      new THREE.SphereGeometry(radius, 32, 24),
      this.material(color, {
        roughness: 0.3,
        clearcoat: 0.6,
        clearcoatRoughness: 0.25,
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
    const ball = group.children[0] as THREE.Mesh;
    (ball.material as THREE.MeshPhysicalMaterial).emissive.set("#F59E0B");
    (ball.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.45;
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
      new THREE.TubeGeometry(curve, points.length * 28, radius, 12, false),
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
    const profile = [
      [0.001, 0],
      [radius - 0.08, 0],
      [radius, 0.08],
      [radius, height - 0.06],
      [radius + 0.07, height],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const glass = this.mesh(
      new THREE.LatheGeometry(profile, 72),
      this.material("#DCEBF7", {
        opacity: 0.2,
        roughness: 0.05,
        side: THREE.DoubleSide,
        envMapIntensity: 1.6,
      }),
      [0, 0, 0],
      group,
    );
    glass.renderOrder = 4;
    const rim = this.mesh(
      new THREE.TorusGeometry(radius + 0.06, 0.022, 10, 72),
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
      new THREE.CylinderGeometry(radius, radius, 1, 64, 1, true),
      body,
      [0, 0, 0],
      parent,
    );
    const surface = this.mesh(
      new THREE.CircleGeometry(radius, 64),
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
      envMapIntensity: 1.8,
    });
    const geometry = new THREE.SphereGeometry(radius, 18, 14);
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

  bulb(at: V3) {
    const group = this.group(at);
    const glass = this.mesh(
      new THREE.SphereGeometry(0.34, 32, 24),
      this.material("#FFF7D6", {
        opacity: 0.38,
        roughness: 0.04,
        envMapIntensity: 1.8,
      }),
      [0, 0.42, 0],
      group,
    );
    glass.renderOrder = 4;
    this.cylinder(0.17, 0.26, this.metal("#94A3B8"), [0, 0.02, 0], group, 0.19);
    const filament = this.material("#7C5A1E", {
      emissive: "#FFB020",
      emissiveIntensity: 0,
    });
    const coil = this.mesh(
      new THREE.TorusGeometry(0.1, 0.022, 10, 32),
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
        filament.emissiveIntensity = value * 5;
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
      new THREE.ConeGeometry(radius * 2.7, head, 28),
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
    if (this.preview) return;
    const parent = options.parent ?? this.root;
    const anchor = this.group(at, parent);
    const el = document.createElement("div");
    el.className =
      "absolute left-0 top-0 whitespace-nowrap rounded-md border border-neutral-200 bg-white/95 px-2 py-0.5 text-[11px] font-semibold leading-4 text-neutral-800 shadow-sm";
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
    this.labels.push({ el, anchor, line, steps: options.steps });
  }

  /** Runs after the scene update: faces text to the viewer and places labels. */
  sync(
    camera: THREE.Camera,
    width: number,
    height: number,
    step: number,
    showLabels: boolean,
  ) {
    const parentTurn = new THREE.Quaternion();
    for (const board of this.billboards) {
      board.parent!.getWorldQuaternion(parentTurn);
      board.quaternion.copy(parentTurn.invert()).multiply(camera.quaternion);
    }
    const point = new THREE.Vector3();
    for (const { el, anchor, line, steps } of this.labels) {
      let shown = showLabels && (!steps || steps.includes(step));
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
        const x = ((point.x + 1) / 2) * width;
        const y = ((1 - point.y) / 2) * height;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      }
      el.style.display = shown ? "" : "none";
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
    this.root.removeFromParent();
  }
}
