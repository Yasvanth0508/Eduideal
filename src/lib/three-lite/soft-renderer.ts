import * as THREE from "three";

/**
 * Draws a Three.js scene on a plain 2D canvas, using only the processor.
 *
 * It recognises the basic shapes our models are built from (balls, rods, boxes,
 * wires, liquids) and paints each one as a shaded 2D figure from back to front.
 * No WebGL, graphics card or driver is needed.
 */

type Point = [x: number, y: number];
interface Item {
  depth: number;
  paint: () => void;
}
interface Look {
  rgb: [number, number, number];
  alpha: number;
  metal: boolean;
  /** Ball with a clear highlight and a thin bright edge. */
  studio?: boolean;
  /** Ignores light, for text, screens and glows. */
  flat: boolean;
  doubleSide: boolean;
}
interface Mesh3 {
  vertices: Float32Array;
  faces: number[][];
}

const LIGHT = new THREE.Vector3(0.38, 0.7, 0.6).normalize();
const SHINE = new THREE.Vector3(0.2, 0.42, 0.88).normalize();
const TAU = Math.PI * 2;

export class SoftRenderer {
  readonly canvas = document.createElement("canvas");
  private context = this.canvas.getContext("2d")!;
  private width = 1;
  private height = 1;
  private ratio = 1;
  private items: Item[] = [];
  private balls = new Map<string, HTMLCanvasElement>();
  private meshes = new WeakMap<THREE.BufferGeometry, Mesh3>();
  private paths = new WeakMap<THREE.BufferGeometry, THREE.Vector3[]>();
  private view = new THREE.Matrix4();
  private modelView = new THREE.Matrix4();
  private scaleX = 1;
  private scaleY = 1;
  private middleX = 0;
  private middleY = 0;
  private near = 0.1;
  private clear: string | null = null;

  setClearColor(color: THREE.ColorRepresentation, alpha: number) {
    this.clear = alpha > 0 ? new THREE.Color(color).getStyle() : null;
  }

  setSize(width: number, height: number, ratio: number) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.ratio = ratio;
    this.canvas.width = Math.round(this.width * ratio);
    this.canvas.height = Math.round(this.height * ratio);
  }

  render(scene: THREE.Object3D, camera: THREE.Camera) {
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    this.view.copy(camera.matrixWorld).invert();
    const projection = camera.projectionMatrix.elements;
    this.scaleX = (projection[0] * this.width) / 2;
    this.scaleY = (projection[5] * this.height) / 2;
    // A shifted view moves the middle of the picture.
    this.middleX = ((1 - projection[8]) * this.width) / 2;
    this.middleY = ((1 + projection[9]) * this.height) / 2;
    this.near = (camera as THREE.PerspectiveCamera).near ?? 0.1;
    this.items.length = 0;
    this.collect(scene);
    this.items.sort((a, b) => b.depth - a.depth);

    const { context } = this;
    context.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    context.clearRect(0, 0, this.width, this.height);
    const background = scene instanceof THREE.Scene ? scene.background : null;
    const fill =
      background instanceof THREE.Color ? background.getStyle() : this.clear;
    if (fill) {
      context.fillStyle = fill;
      context.fillRect(0, 0, this.width, this.height);
    }
    context.lineJoin = "round";
    for (const item of this.items) item.paint();
    context.globalAlpha = 1;
  }

  private collect(object: THREE.Object3D) {
    if (!object.visible) return;
    if (object instanceof THREE.InstancedMesh) this.instances(object);
    else if (object instanceof THREE.Mesh) {
      this.modelView.multiplyMatrices(this.view, object.matrixWorld);
      this.mesh(object, this.modelView, this.look(object.material));
    } else if (object instanceof THREE.Sprite) this.sprite(object);
    else if (object instanceof THREE.Line) this.lines(object);
    for (const child of object.children) this.collect(child);
  }

  private look(
    source: THREE.Material | THREE.Material[],
    tint?: THREE.Color,
  ): Look {
    const material = (
      Array.isArray(source) ? source[0] : source
    ) as THREE.MeshStandardMaterial;
    const color = new THREE.Color(1, 1, 1);
    if (material.color) color.copy(material.color);
    if (tint) color.multiply(tint);
    if (material.emissive && material.emissiveIntensity) {
      const glow = Math.min(1, material.emissiveIntensity);
      color.r = Math.min(1, color.r + material.emissive.r * glow);
      color.g = Math.min(1, color.g + material.emissive.g * glow);
      color.b = Math.min(1, color.b + material.emissive.b * glow);
    }
    color.convertLinearToSRGB();
    return {
      rgb: [color.r * 255, color.g * 255, color.b * 255],
      alpha: material.transparent ? material.opacity : 1,
      metal: material.userData.metal ?? (material.metalness ?? 0) > 0.45,
      studio: material.userData.studio,
      flat: material instanceof THREE.MeshBasicMaterial,
      doubleSide: material.side === THREE.DoubleSide,
    };
  }

  private shade(look: Look, normal: THREE.Vector3) {
    if (look.flat) return css(look.rgb, 0);
    const light = Math.max(0, normal.dot(LIGHT));
    const shine = Math.max(0, normal.dot(SHINE));
    const level = look.metal
      ? 0.6 + 0.46 * light + 0.1 * normal.y
      : 0.76 + 0.3 * light + 0.04 * normal.y;
    const gloss = look.metal ? 0.55 * shine ** 14 : 0.16 * shine ** 18;
    return css(
      [look.rgb[0] * level, look.rgb[1] * level, look.rgb[2] * level],
      gloss,
    );
  }

  private project(p: THREE.Vector3): Point {
    const depth = Math.max(this.near, -p.z);
    return [
      this.middleX + (p.x * this.scaleX) / depth,
      this.middleY - (p.y * this.scaleY) / depth,
    ];
  }

  private add(
    depth: number,
    alpha: number,
    paint: (context: CanvasRenderingContext2D) => void,
  ) {
    if (alpha < 0.01 || depth !== depth) return;
    this.items.push({
      depth,
      paint: () => {
        this.context.globalAlpha = Math.min(1, alpha);
        paint(this.context);
      },
    });
  }

  private instances(mesh: THREE.InstancedMesh) {
    const local = new THREE.Matrix4();
    const matrix = new THREE.Matrix4();
    const base = new THREE.Matrix4().multiplyMatrices(
      this.view,
      mesh.matrixWorld,
    );
    const tint = new THREE.Color();
    const plain = this.look(mesh.material);
    const kind = mesh.geometry.type;
    const chunky = /Icosa|Octa|Dodeca|Sphere/.test(kind);
    if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
    const size = mesh.geometry.boundingSphere!.radius;
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, local);
      const scale = local.getMaxScaleOnAxis();
      if (scale < 0.02) continue;
      matrix.multiplyMatrices(base, local);
      let look = plain;
      if (mesh.instanceColor) {
        mesh.getColorAt(i, tint);
        look = this.look(mesh.material, tint);
      }
      if (!chunky) {
        this.mesh(mesh, matrix, look);
        continue;
      }
      const centre = new THREE.Vector3().setFromMatrixPosition(matrix);
      const radius = size * matrix.getMaxScaleOnAxis() * 0.92;
      if (kind === "SphereGeometry") this.ball(centre, radius, look, mesh);
      else this.chunk(centre, radius, look, i, mesh);
    }
  }

  private mesh(object: THREE.Mesh, matrix: THREE.Matrix4, look: Look) {
    const { geometry } = object;
    const values = (geometry as THREE.BoxGeometry)
      .parameters as unknown as Record<string, number>;
    const map = (object.material as THREE.MeshBasicMaterial).map;
    if (object.userData.silhouette)
      return this.silhouette(object, matrix, look);
    switch (geometry.type) {
      case "SphereGeometry": {
        const whole =
          values.phiLength >= TAU - 0.01 &&
          values.thetaLength >= Math.PI - 0.01;
        const size = new THREE.Vector3().setFromMatrixScale(matrix);
        const even =
          Math.max(size.x, size.y, size.z) - Math.min(size.x, size.y, size.z) <
          size.x * 0.06;
        if (whole && even) {
          return this.ball(
            new THREE.Vector3().setFromMatrixPosition(matrix),
            values.radius * size.x,
            look,
            object,
          );
        }
        return this.hull(object, matrix, look);
      }
      case "CylinderGeometry":
      case "ConeGeometry":
        if (map?.image) return this.wrapped(object, matrix, look, map);
        if (values.thetaLength < TAU - 0.01)
          return this.faces(object, matrix, look);
        if (values.radialSegments > 8)
          return this.rod(object, matrix, look, values);
        return this.faces(object, matrix, look);
      case "CapsuleGeometry":
        return this.hull(object, matrix, look);
      case "TubeGeometry":
      case "TorusGeometry":
        return this.strand(object, matrix, look, values);
      case "CircleGeometry":
      case "ShapeGeometry":
        return this.sheet(object, matrix, look, values);
      case "PlaneGeometry":
        if (map?.image) return this.picture(object, matrix, look, values, map);
        return this.faces(object, matrix, look);
      case "LatheGeometry":
        if (look.alpha < 1) return this.hull(object, matrix, look);
        return this.faces(object, matrix, look);
      case "BoxGeometry":
        if (look.alpha < 1) return this.hull(object, matrix, look);
        return this.faces(object, matrix, look);
      default:
        return this.faces(object, matrix, look);
    }
  }

  private lift(object: THREE.Object3D) {
    const material = (object as THREE.Mesh).material as
      | THREE.Material
      | undefined;
    const onTop =
      material && !Array.isArray(material) && material.depthTest === false
        ? 1000
        : 0;
    return (object.userData.lift ?? 0) + onTop;
  }

  private ball(
    centre: THREE.Vector3,
    radius: number,
    look: Look,
    object: THREE.Object3D,
  ) {
    const depth = -centre.z;
    if (depth - radius < this.near) return;
    const size = (radius * this.scaleY) / depth;
    if (size < 0.3) return;
    const [x, y] = this.project(centre);
    this.add(depth - radius - 0.12 - this.lift(object), 1, (context) =>
      context.drawImage(
        this.ballImage(look),
        x - size,
        y - size,
        size * 2,
        size * 2,
      ),
    );
  }

  /** Shaded ball, painted once per colour and then reused. */
  private ballImage(look: Look) {
    const [r, g, b] = look.rgb.map(
      (value) => Math.round(value / 4) * 4,
    ) as Look["rgb"];
    const alpha = Math.round(look.alpha * 20) / 20;
    const key = `${r},${g},${b},${alpha},${look.metal},${look.flat},${look.studio}`;
    let image = this.balls.get(key);
    if (image) return image;
    if (this.balls.size > 160) this.balls.clear();
    image = document.createElement("canvas");
    image.width = image.height = 96;
    const context = image.getContext("2d")!;
    const rgb: Look["rgb"] = [r, g, b];
    const body = context.createRadialGradient(57, 32, 4, 48, 48, 48);
    if (alpha < 0.95) {
      // Glass and bubbles: clear in the middle, denser at the rim.
      body.addColorStop(0, css(rgb, 0.7, alpha * 0.55));
      body.addColorStop(0.7, css(rgb, 0.15, alpha * 0.75));
      body.addColorStop(
        1,
        css([r * 0.72, g * 0.78, b * 0.84], 0, Math.min(1, alpha * 1.3)),
      );
    } else if (look.flat) {
      body.addColorStop(0, css(rgb, 0));
      body.addColorStop(1, css(rgb, 0));
    } else {
      body.addColorStop(0, css(rgb, look.metal ? 0.55 : 0.36));
      body.addColorStop(0.32, css(rgb, 0.05));
      body.addColorStop(0.72, css([r * 0.86, g * 0.86, b * 0.86], 0));
      body.addColorStop(1, css([r * 0.6, g * 0.6, b * 0.62], 0));
    }
    context.fillStyle = body;
    context.beginPath();
    context.arc(48, 48, 47, 0, TAU);
    context.fill();
    if (look.studio && !look.flat && alpha >= 0.95) {
      const spot = context.createRadialGradient(61, 27, 0, 61, 27, 13);
      spot.addColorStop(0, "rgba(255,255,255,0.7)");
      spot.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = spot;
      context.fill();
      const rim = context.createRadialGradient(54, 42, 40, 48, 48, 49);
      rim.addColorStop(0, "rgba(214,232,255,0)");
      rim.addColorStop(1, "rgba(214,232,255,0.3)");
      context.fillStyle = rim;
      context.fill();
    }
    this.balls.set(key, image);
    return image;
  }

  /** Small crystal or grain in a pile. */
  private chunk(
    centre: THREE.Vector3,
    radius: number,
    look: Look,
    index: number,
    object: THREE.Object3D,
  ) {
    const depth = -centre.z;
    if (depth < this.near) return;
    const size = (radius * this.scaleY) / depth;
    if (size < 0.4) return;
    const [x, y] = this.project(centre);
    const turn = index * 1.7;
    const light = this.shade(look, SHINE);
    const mid = css(
      [look.rgb[0] * 0.88, look.rgb[1] * 0.88, look.rgb[2] * 0.88],
      0,
    );
    const dark = css(
      [look.rgb[0] * 0.66, look.rgb[1] * 0.66, look.rgb[2] * 0.68],
      0,
    );
    this.add(
      depth - radius - 0.1 - this.lift(object),
      look.alpha,
      (context) => {
        const corner = (k: number): Point => [
          x + Math.cos(turn + (k * TAU) / 5) * size,
          y + Math.sin(turn + (k * TAU) / 5) * size,
        ];
        context.fillStyle = dark;
        polygon(context, [0, 1, 2, 3, 4].map(corner));
        context.fill();
        const peak: Point = [x + size * 0.12, y - size * 0.25];
        context.fillStyle = mid;
        polygon(context, [corner(1), corner(2), peak]);
        context.fill();
        const top = [0, 1, 2, 3, 4].map(corner).sort((a, b) => a[1] - b[1]);
        context.fillStyle = light;
        polygon(context, [top[0], top[1], peak]);
        context.fill();
      },
    );
  }

  private rod(
    object: THREE.Mesh,
    matrix: THREE.Matrix4,
    look: Look,
    v: Record<string, number>,
  ) {
    const top = v.radiusTop ?? 0;
    const bottom = v.radiusBottom ?? v.radius;
    const ring = (radius: number, y: number) => {
      const count = radius > 0.6 ? 36 : 18;
      return Array.from({ length: radius > 0 ? count : 1 }, (_, i) =>
        new THREE.Vector3(
          Math.cos((i / count) * TAU) * radius,
          y,
          Math.sin((i / count) * TAU) * radius,
        ).applyMatrix4(matrix),
      );
    };
    const upper = ring(top, v.height / 2);
    const lower = ring(bottom, -v.height / 2);
    const all = [...upper, ...lower];
    let nearest = Infinity;
    for (const p of all) nearest = Math.min(nearest, -p.z);
    if (nearest < this.near) return;

    const a = new THREE.Vector3(0, v.height / 2, 0).applyMatrix4(matrix);
    const b = new THREE.Vector3(0, -v.height / 2, 0).applyMatrix4(matrix);
    const axis = a.clone().sub(b).normalize();
    const middle = a.clone().add(b).multiplyScalar(0.5);
    const across = new THREE.Vector3().crossVectors(axis, middle).normalize();
    const facing = new THREE.Vector3().crossVectors(across, axis).normalize();
    if (facing.dot(middle) > 0) facing.negate();
    const width =
      Math.max(top, bottom) *
      new THREE.Vector3().setFromMatrixColumn(matrix, 0).length();
    const [x0, y0] = this.project(
      middle.clone().addScaledVector(across, -width),
    );
    const [x1, y1] = this.project(
      middle.clone().addScaledVector(across, width),
    );
    // Animated bonds can collapse to zero scale during a reaction.
    if (![x0, y0, x1, y1].every(Number.isFinite)) return;
    const outline = convex(all.map((p) => this.project(p)));
    const clear = look.alpha < 1;
    const depth = clear ? nearest : -middle.z;
    this.add(depth - this.lift(object), look.alpha, (context) => {
      const gradient = context.createLinearGradient(x0, y0, x1 + 0.01, y1);
      const normal = new THREE.Vector3();
      for (let i = 0; i <= 6; i++) {
        const s = (i / 6) * 1.96 - 0.98;
        normal
          .copy(across)
          .multiplyScalar(s)
          .addScaledVector(facing, Math.sqrt(1 - s * s));
        gradient.addColorStop(i / 6, this.shade(look, normal));
      }
      context.fillStyle = gradient;
      polygon(context, outline);
      context.fill();
      if (clear || v.openEnded) return;
      const toViewer = middle.clone().negate();
      for (const [points, direction] of [
        [upper, 1],
        [lower, -1],
      ] as const) {
        if (points.length < 3 || axis.dot(toViewer) * direction <= 0) continue;
        context.fillStyle = this.shade(
          look,
          axis.clone().multiplyScalar(direction),
        );
        polygon(
          context,
          points.map((p) => this.project(p)),
        );
        context.fill();
      }
    });
  }

  /** Solid silhouette, used for liquids, glass and rounded bodies. */
  private hull(object: THREE.Mesh, matrix: THREE.Matrix4, look: Look) {
    const { vertices } = this.shape(object.geometry);
    const p = new THREE.Vector3();
    const points: Point[] = [];
    let nearest = Infinity;
    let farthest = 0;
    const stride = Math.max(1, Math.floor(vertices.length / 3 / 260)) * 3;
    for (let i = 0; i < vertices.length; i += stride) {
      p.set(vertices[i], vertices[i + 1], vertices[i + 2]).applyMatrix4(matrix);
      nearest = Math.min(nearest, -p.z);
      farthest = Math.max(farthest, -p.z);
      points.push(this.project(p));
    }
    if (nearest < this.near || points.length < 3) return;
    const outline = convex(points);
    if (outline.length < 3 || outline.some(([x, y]) => !Number.isFinite(x) || !Number.isFinite(y))) return;
    let left = Infinity;
    let right = -Infinity;
    for (const [x] of outline) {
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
    const clear = look.alpha < 1;
    const depth =
      (clear ? nearest : (nearest + farthest) / 2) - this.lift(object);
    this.add(depth, look.alpha, (context) => {
      const gradient = context.createLinearGradient(left, 0, right + 0.01, 0);
      for (const [stop, level, white] of clear
        ? [
            [0, 0.8, 0],
            [0.08, 0.96, 0.15],
            [0.2, 1, 0.45],
            [0.32, 1, 0.1],
            [0.85, 0.97, 0.05],
            [1, 0.78, 0],
          ]
        : [
            [0, 0.7, 0],
            [0.35, 0.95, 0],
            [0.65, 1, 0.14],
            [1, 0.74, 0],
          ]) {
        gradient.addColorStop(
          stop,
          css(
            [look.rgb[0] * level, look.rgb[1] * level, look.rgb[2] * level],
            white,
          ),
        );
      }
      context.fillStyle = gradient;
      polygon(context, outline);
      context.fill();
    });
  }

  /** Clear glass of any shape: all faces towards the viewer in one fill. */
  private silhouette(object: THREE.Mesh, matrix: THREE.Matrix4, look: Look) {
    const { vertices, faces } = this.shape(object.geometry);
    const points: THREE.Vector3[] = [];
    let nearest = Infinity;
    for (let i = 0; i < vertices.length; i += 3) {
      const p = new THREE.Vector3(
        vertices[i],
        vertices[i + 1],
        vertices[i + 2],
      ).applyMatrix4(matrix);
      nearest = Math.min(nearest, -p.z);
      points.push(p);
    }
    if (nearest < this.near) return;
    const flat = points.map((p) => this.project(p));
    const front = faces.filter((face) => {
      const [a, b, c] = face.map((index) => flat[index]);
      return (b[0] - a[0]) * (c[1] - a[1]) < (b[1] - a[1]) * (c[0] - a[0]);
    });
    if (!front.length) return;
    let left = Infinity;
    let right = -Infinity;
    for (const [x] of flat) {
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
    this.add(nearest - this.lift(object), look.alpha, (context) => {
      const gradient = context.createLinearGradient(left, 0, right + 0.01, 0);
      for (const [stop, white] of [
        [0, 0.2],
        [0.12, 0],
        [0.3, 0.42],
        [0.42, 0.06],
        [0.88, 0],
        [1, 0.25],
      ])
        gradient.addColorStop(stop, css(look.rgb, white));
      context.fillStyle = gradient;
      context.beginPath();
      for (const face of front) {
        face.forEach((index, i) =>
          i
            ? context.lineTo(flat[index][0], flat[index][1])
            : context.moveTo(flat[index][0], flat[index][1]),
        );
        context.closePath();
      }
      context.fill();
    });
  }

  /** Wires, tubes and rings as rounded strokes. */
  private strand(
    object: THREE.Mesh,
    matrix: THREE.Matrix4,
    look: Look,
    v: Record<string, number>,
  ) {
    const { geometry } = object;
    let path = this.paths.get(geometry);
    if (!path) {
      if (geometry.type === "TorusGeometry") {
        const steps = Math.min(v.tubularSegments, 48);
        path = Array.from({ length: steps + 1 }, (_, i) => {
          const angle = (i / steps) * v.arc;
          return new THREE.Vector3(
            Math.cos(angle) * v.radius,
            Math.sin(angle) * v.radius,
            0,
          );
        });
      } else {
        const curve = v.path as unknown as THREE.Curve<THREE.Vector3>;
        path = curve.getSpacedPoints(
          Math.min(420, Math.max(20, Math.round(v.tubularSegments * 0.6))),
        );
      }
      this.paths.set(geometry, path);
    }
    const thickness =
      (geometry.type === "TorusGeometry" ? v.tube : v.radius) *
      matrix.getMaxScaleOnAxis();
    const points = path.map((p) => p.clone().applyMatrix4(matrix));
    if (points.some((p) => -p.z < this.near)) return;
    const clear = look.alpha < 1;
    // A wide clear tube is one stroke. Everything else is split so it can pass behind objects.
    const span = clear && thickness > 0.09 ? points.length : 4;
    const base = this.shade(
      look,
      new THREE.Vector3(0.3, 0.1, 0.95).normalize(),
    );
    const edge = css(
      [look.rgb[0] * 0.66, look.rgb[1] * 0.66, look.rgb[2] * 0.68],
      0,
    );
    const shine = css(look.rgb, look.metal ? 0.6 : 0.38);
    for (let i = 0; i < points.length - 1; i += span) {
      const part = points.slice(i, i + span + 1);
      const mid = part[Math.floor(part.length / 2)];
      const width = (2 * thickness * this.scaleY) / -mid.z;
      const line = extend(
        part.map((p) => this.project(p)),
        0.7,
      );
      const nearest = Math.min(...part.map((p) => -p.z));
      this.add(
        (clear ? nearest : -mid.z) - thickness - this.lift(object),
        look.alpha,
        (context) => {
          context.lineCap = "butt";
          context.strokeStyle = width > 3 && !clear ? edge : base;
          context.lineWidth = Math.max(0.7, width);
          trace(context, line);
          context.stroke();
          if (width <= 3) return;
          context.strokeStyle = clear ? shine : base;
          context.globalAlpha *= clear ? 0.5 : 1;
          context.lineWidth = width * (clear ? 0.28 : 0.72);
          context.translate(
            clear ? width * 0.16 : 0,
            -width * (clear ? 0.16 : 0.07),
          );
          trace(context, line);
          context.stroke();
          if (!clear) {
            context.strokeStyle = shine;
            context.lineWidth = width * 0.2;
            context.translate(0, -width * 0.12);
            trace(context, line);
            context.stroke();
          }
          context.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
        },
      );
    }
  }

  /** Flat discs and cut-outs, such as liquid surfaces. */
  private sheet(
    object: THREE.Mesh,
    matrix: THREE.Matrix4,
    look: Look,
    v: Record<string, number>,
  ) {
    let path = this.paths.get(object.geometry);
    if (!path) {
      if (object.geometry.type === "CircleGeometry") {
        const steps = v.radius < 0.1 ? 8 : 40;
        const part = v.thetaLength < TAU - 0.01;
        path = Array.from({ length: part ? steps + 1 : steps }, (_, i) => {
          const angle = (v.thetaStart ?? 0) + (i / steps) * v.thetaLength;
          return new THREE.Vector3(
            Math.cos(angle) * v.radius,
            Math.sin(angle) * v.radius,
            0,
          );
        });
      } else {
        const shape = v.shapes as unknown as THREE.Shape | THREE.Shape[];
        path = (Array.isArray(shape) ? shape[0] : shape)
          .getPoints(24)
          .map((p) => new THREE.Vector3(p.x, p.y, 0));
      }
      this.paths.set(object.geometry, path);
    }
    const points = path.map((p) => p.clone().applyMatrix4(matrix));
    let nearest = Infinity;
    let farthest = 0;
    for (const p of points) {
      nearest = Math.min(nearest, -p.z);
      farthest = Math.max(farthest, -p.z);
    }
    if (nearest < this.near) return;
    const normal = new THREE.Vector3()
      .setFromMatrixColumn(matrix, 2)
      .normalize();
    if (normal.dot(points[0]) > 0) {
      if (!look.doubleSide && look.alpha === 1 && farthest - nearest < 4)
        return;
      normal.negate();
    }
    const line = points.map((p) => this.project(p));
    const small = farthest - nearest < 0.12;
    this.add(
      (small ? nearest - 0.05 : farthest) - this.lift(object),
      look.alpha,
      (context) => {
        context.fillStyle = this.shade(look, normal);
        polygon(context, line);
        context.fill();
      },
    );
  }

  /** Text, screens and soft shadows: a flat image placed by three corners. */
  private picture(
    object: THREE.Mesh,
    matrix: THREE.Matrix4,
    look: Look,
    v: Record<string, number>,
    map: THREE.Texture,
  ) {
    const image = map.image as HTMLCanvasElement;
    // Spread the image from its centre, so large floors stay centred in perspective.
    const centre = new THREE.Vector3().setFromMatrixPosition(matrix);
    if (-centre.z < this.near) return;
    const reach = 0.25;
    const at = (x: number, y: number) =>
      this.project(
        new THREE.Vector3(
          x * v.width * reach,
          y * v.height * reach,
          0,
        ).applyMatrix4(matrix),
      );
    const [mx, my] = this.project(centre);
    const [rx, ry] = at(1, 0);
    const [lx, ly] = at(-1, 0);
    const [ux, uy] = at(0, 1);
    const [dx, dy] = at(0, -1);
    const right: Point = [(rx - lx) / (4 * reach), (ry - ly) / (4 * reach)];
    const down: Point = [(dx - ux) / (4 * reach), (dy - uy) / (4 * reach)];
    const [ax, ay] = [mx - right[0] - down[0], my - right[1] - down[1]];
    const [bx, by] = [ax + 2 * right[0], ay + 2 * right[1]];
    const [cx, cy] = [ax + 2 * down[0], ay + 2 * down[1]];
    if ((bx - ax) * (cy - ay) - (by - ay) * (cx - ax) <= 0) return;
    this.add(-centre.z - 0.16 - this.lift(object), look.alpha, (context) => {
      const k = this.ratio;
      context.setTransform(
        ((bx - ax) / image.width) * k,
        ((by - ay) / image.width) * k,
        ((cx - ax) / image.height) * k,
        ((cy - ay) / image.height) * k,
        ax * k,
        ay * k,
      );
      context.drawImage(image, 0, 0);
      context.setTransform(k, 0, 0, k, 0, 0);
    });
  }

  /** Picture wrapped on a curved surface, drawn strip by strip. */
  private wrapped(
    object: THREE.Mesh,
    matrix: THREE.Matrix4,
    look: Look,
    map: THREE.Texture,
  ) {
    const { vertices, faces } = this.shape(object.geometry);
    const uv = object.geometry.getAttribute("uv");
    const image = map.image as HTMLCanvasElement;
    const at = (i: number) =>
      new THREE.Vector3(
        vertices[i * 3],
        vertices[i * 3 + 1],
        vertices[i * 3 + 2],
      ).applyMatrix4(matrix);
    for (const face of faces) {
      if (face.length < 4) continue;
      const corners = face.map((index) => ({
        p: at(index),
        u: uv.getX(index),
        v: uv.getY(index),
      }));
      const normal = corners[1].p
        .clone()
        .sub(corners[0].p)
        .cross(corners[2].p.clone().sub(corners[0].p));
      if (
        normal.dot(corners[0].p) >= 0 ||
        corners.some(({ p }) => -p.z < this.near)
      )
        continue;
      const left = Math.min(...corners.map(({ u }) => u));
      const right = Math.max(...corners.map(({ u }) => u));
      const low = Math.min(...corners.map(({ v }) => v));
      const high = Math.max(...corners.map(({ v }) => v));
      const find = (u: number, v: number) =>
        corners.reduce((best, c) =>
          Math.abs(c.u - u) + Math.abs(c.v - v) <
          Math.abs(best.u - u) + Math.abs(best.v - v)
            ? c
            : best,
        ).p;
      const a = this.project(find(left, high));
      const b = this.project(find(right, high));
      const c = this.project(find(left, low));
      const sx = left * image.width;
      const sy = (1 - high) * image.height;
      const sw = Math.max(1, (right - left) * image.width);
      const sh = Math.max(1, (high - low) * image.height);
      const depth =
        Math.min(...corners.map(({ p }) => -p.z)) - 0.9 - this.lift(object);
      this.add(depth, look.alpha, (context) => {
        const k = this.ratio;
        context.setTransform(
          ((b[0] - a[0]) / sw) * k,
          ((b[1] - a[1]) / sw) * k,
          ((c[0] - a[0]) / sh) * k,
          ((c[1] - a[1]) / sh) * k,
          a[0] * k,
          a[1] * k,
        );
        context.drawImage(image, sx, sy, sw, sh, 0, 0, sw * 1.04, sh);
        context.setTransform(k, 0, 0, k, 0, 0);
      });
    }
  }

  private sprite(object: THREE.Sprite) {
    const { map, opacity, transparent } = object.material;
    const image = map?.image as HTMLCanvasElement | undefined;
    if (!image) return;
    const matrix = this.modelView.multiplyMatrices(
      this.view,
      object.matrixWorld,
    );
    const centre = new THREE.Vector3().setFromMatrixPosition(matrix);
    const depth = -centre.z;
    if (depth < this.near) return;
    const scale = new THREE.Vector3().setFromMatrixScale(object.matrixWorld);
    const width = (scale.x * this.scaleX) / depth;
    const height = (scale.y * this.scaleY) / depth;
    const [x, y] = this.project(centre);
    this.add(
      depth - 0.3 - this.lift(object),
      transparent ? opacity : 1,
      (context) =>
        context.drawImage(image, x - width / 2, y - height / 2, width, height),
    );
  }

  private lines(object: THREE.Line) {
    const { vertices } = this.shape(object.geometry);
    const look = this.look(object.material);
    const matrix = this.modelView.multiplyMatrices(
      this.view,
      object.matrixWorld,
    );
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < vertices.length; i += 3) {
      const p = new THREE.Vector3(
        vertices[i],
        vertices[i + 1],
        vertices[i + 2],
      ).applyMatrix4(matrix);
      if (-p.z < this.near) return;
      points.push(p);
    }
    const color = css(look.rgb, 0);
    const stroke = (part: THREE.Vector3[]) => {
      const line = part.map((p) => this.project(p));
      const depth = part.reduce((sum, p) => sum - p.z, 0) / part.length;
      this.add(depth - this.lift(object), look.alpha, (context) => {
        context.lineCap = "round";
        context.lineWidth = 1.1;
        context.strokeStyle = color;
        trace(context, line);
        context.stroke();
      });
    };
    if (object instanceof THREE.LineSegments) {
      for (let i = 0; i < points.length - 1; i += 2)
        stroke([points[i], points[i + 1]]);
    } else if (points.length > 1) stroke(points);
  }

  /** Anything else: flat shaded faces. */
  private faces(object: THREE.Mesh, matrix: THREE.Matrix4, look: Look) {
    const { vertices, faces } = this.shape(object.geometry);
    const count = vertices.length / 3;
    const points: THREE.Vector3[] = new Array(count);
    for (let i = 0; i < count; i++) {
      points[i] = new THREE.Vector3(
        vertices[i * 3],
        vertices[i * 3 + 1],
        vertices[i * 3 + 2],
      ).applyMatrix4(matrix);
      if (-points[i].z < this.near) return;
    }
    const u = new THREE.Vector3();
    const w = new THREE.Vector3();
    const mirrored = matrix.determinant() < 0;
    for (const face of faces) {
      const first = points[face[0]];
      const normal = u
        .subVectors(points[face[1]], first)
        .cross(w.subVectors(points[face[2]], first))
        .clone();
      if (normal.lengthSq() < 1e-14) continue;
      normal.normalize();
      if (mirrored) normal.negate();
      if (normal.dot(first) > 0) {
        if (!look.doubleSide) continue;
        normal.negate();
      }
      let depth = 0;
      for (const index of face) depth -= points[index].z;
      const line = face.map((index) => this.project(points[index]));
      const color = this.shade(look, normal);
      this.add(
        depth / face.length - this.lift(object),
        look.alpha,
        (context) => {
          context.fillStyle = color;
          polygon(context, line);
          context.fill();
          // A hairline in the same colour hides the joins between faces.
          if (look.alpha === 1) {
            context.strokeStyle = color;
            context.lineWidth = 0.8;
            context.stroke();
          }
        },
      );
    }
  }

  private shape(geometry: THREE.BufferGeometry): Mesh3 {
    const known = this.meshes.get(geometry);
    if (known) return known;
    const position = geometry.getAttribute("position");
    const vertices = new Float32Array(position.count * 3);
    for (let i = 0; i < position.count; i++) {
      vertices[i * 3] = position.getX(i);
      vertices[i * 3 + 1] = position.getY(i);
      vertices[i * 3 + 2] = position.getZ(i);
    }
    const index = geometry.getIndex();
    const total = index ? index.count : position.count;
    const at = (i: number) => (index ? index.getX(i) : i);
    const faces: number[][] = [];
    // Grid shapes store two triangles per square: (a, b, d) and (b, c, d).
    const grid = /^(Box|Plane|Lathe|Cylinder)Geometry$/.test(geometry.type);
    for (let i = 0; i + 2 < total; i += 3) {
      if (
        grid &&
        i + 5 < total &&
        at(i + 1) === at(i + 3) &&
        at(i + 2) === at(i + 5)
      ) {
        faces.push([at(i), at(i + 1), at(i + 4), at(i + 5)]);
        i += 3;
      } else if (
        grid &&
        i + 5 < total &&
        at(i + 1) === at(i + 5) &&
        at(i + 2) === at(i + 4)
      ) {
        faces.push([at(i), at(i + 1), at(i + 3), at(i + 2)]);
        i += 3;
      } else faces.push([at(i), at(i + 1), at(i + 2)]);
    }
    const mesh = { vertices, faces };
    this.meshes.set(geometry, mesh);
    return mesh;
  }

  dispose() {
    this.balls.clear();
    this.items.length = 0;
    this.canvas.width = this.canvas.height = 1;
  }
}

/** Colour with an optional blend towards white. */
function css([r, g, b]: Look["rgb"], white: number, alpha = 1) {
  const mix = (value: number) => {
    const v = Math.min(255, Math.max(0, value));
    return Math.round(v + (255 - v) * white);
  };
  return alpha < 1
    ? `rgba(${mix(r)},${mix(g)},${mix(b)},${alpha.toFixed(3)})`
    : `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}

function trace(context: CanvasRenderingContext2D, points: Point[]) {
  context.beginPath();
  context.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++)
    context.lineTo(points[i][0], points[i][1]);
}

function polygon(context: CanvasRenderingContext2D, points: Point[]) {
  trace(context, points);
  context.closePath();
}

/** Lengthens both ends slightly so neighbouring pieces overlap. */
function extend(points: Point[], by: number): Point[] {
  const push = (end: Point, before: Point): Point => {
    const dx = end[0] - before[0];
    const dy = end[1] - before[1];
    const length = Math.hypot(dx, dy) || 1;
    return [end[0] + (dx / length) * by, end[1] + (dy / length) * by];
  };
  const last = points.length - 1;
  return [
    push(points[0], points[1]),
    ...points.slice(1, last),
    push(points[last], points[last - 1]),
  ];
}

/** Convex outline of a set of points (monotone chain). */
function convex(points: Point[]) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const turn = (o: Point, a: Point, b: Point) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: Point[]) => {
    const chain: Point[] = [];
    for (const p of list) {
      while (
        chain.length > 1 &&
        turn(chain[chain.length - 2], chain[chain.length - 1], p) <= 0
      )
        chain.pop();
      chain.push(p);
    }
    chain.pop();
    return chain;
  };
  return [...half(sorted), ...half(sorted.reverse())];
}
