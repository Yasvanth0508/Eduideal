"use client";

import React from "react";
import * as THREE from "three";
import { num, smooth, Stage, wrap, type Lab, type V3 } from "../../shared/lab";
import {
  along,
  beam,
  bend,
  bounce,
  deg,
  direction,
  pointer,
  rad,
  RAY,
  sparks,
  tag,
  toLine,
  type P,
} from "../../shared/optics";

const CORE = 1.5;
const CLAD = 1.4;
const LIMIT = deg(Math.asin(CLAD / CORE));
/** Largest angle in air at which the light is still guided. */
const ACCEPT = deg(Math.asin(Math.sqrt(CORE ** 2 - CLAD ** 2)));
const HALF = 0.42;
const Y = 2.05;
const LEFT = -2.7;
const RIGHT = 2.9;
const inside = (a: number) => deg(Math.asin(Math.sin(rad(a)) / CORE));

/** Path in a straight fibre. The light may leave through the cladding. */
function guided(angle: number) {
  const entry: P = [LEFT, Y];
  const way = direction(-angle);
  const points: P[] = [along(entry, way, -1.15), entry];
  const hits: P[] = [];
  let p = entry;
  let d = direction(-inside(angle));
  for (let i = 0; i < 40; i++) {
    const up = d[1] > 0;
    const wall = Y + (up ? HALF : -HALF);
    const far = Math.abs(d[1]) > 1e-4 ? (wall - p[1]) / d[1] : 99;
    const end = (RIGHT - p[0]) / d[0];
    if (end < far) {
      p = along(p, d, end);
      points.push(p);
      const out = bend(d, [1, 0], CORE, 1) ?? d;
      points.push(along(p, out, 1));
      return { points, hits, lost: false };
    }
    p = along(p, d, far);
    points.push(p);
    const next = bend(d, [0, 1], CORE, CLAD);
    if (next) {
      points.push(along(p, next, 1.1));
      return { points, hits, lost: true };
    }
    hits.push(p);
    d = bounce(d, [0, 1]);
  }
  return { points, hits, lost: false };
}

const lab: Lab = {
  title: "The Light Pipe",
  badge: "μ_core > μ_cladding",
  night: true,
  view: { position: [0.7, 3, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "a",
      label: "Angle of the light at the end",
      unit: "°",
      min: 0,
      max: 45,
      step: 1,
      initial: 24,
      modes: ["core"],
    },
    {
      id: "b",
      label: "Bend of the fibre",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 0.4,
      modes: ["bend"],
      display: (value) =>
        value < 0.1 ? "straight" : value < 0.6 ? "curved" : "strongly curved",
    },
  ],
  readouts: (v, mode) => {
    if (mode === "core")
      return [
        ["Refractive index: core, cladding", "1.50 and 1.40"],
        ["Critical angle at the boundary", `${num(LIMIT, 0)}°`],
        ["Angle of incidence there", `${num(90 - inside(v.a), 0)}°`],
        ["The light", v.a < ACCEPT ? "stays in the core" : "leaks out"],
      ];
    if (mode === "bend")
      return [
        ["Reflections in 1 m", "thousands"],
        ["Loss of light", "very small"],
      ];
    return [
      ["Fibres in one bundle", "tens of thousands"],
      ["Each fibre carries", "one point of the picture"],
    ];
  },
  modes: [
    {
      id: "core",
      label: "Inside a fibre",
      steps: [
        {
          title: "Core and cladding",
          text: "An optical fibre is a glass thread, thinner than a hair. The core in the middle has a larger refractive index than the cladding around it. A plastic jacket protects both.",
          equation: "μ_core > μ_cladding",
          set: { a: 0 },
        },
        {
          title: "Zigzag",
          text: "Light enters at a small angle. At the boundary of core and cladding its angle of incidence is greater than the critical angle, so it is totally reflected, again and again.",
          equation: "i > i_c at every hit",
          set: { a: 24 },
        },
        {
          title: "Too steep",
          text: "Send the light in at a large angle. Now it hits the boundary at less than the critical angle and leaks out through the cladding.",
          equation: "i < i_c → light is lost",
          set: { a: 40 },
        },
      ],
      legend: [
        [RAY.red, "Light in the core"],
        ["#8CC8F8", "Core"],
        ["#8B7CF6", "Cladding"],
      ],
      takeaway:
        "Repeated total internal reflection keeps the light in the core over long distances.",
    },
    {
      id: "bend",
      label: "Round the corner",
      steps: [
        {
          title: "Light in a curve",
          text: "Light always travels straight. But in a bent fibre it is reflected so often that it follows every curve and comes out at the other end.",
          set: { b: 0.4 },
        },
        {
          title: "A message in flashes",
          text: "A computer switches the laser on and off billions of times a second. These flashes carry telephone calls, films and the internet through cables under the sea.",
          equation: "Flash = 1, dark = 0",
          set: { b: 0.9 },
        },
      ],
      legend: [
        [RAY.red, "Flashes of light"],
        ["#8CC8F8", "Optical fibre"],
      ],
      takeaway:
        "Optical fibres carry signals as light. They are light, cheap and do not disturb each other.",
    },
    {
      id: "endoscope",
      label: "Endoscope",
      view: { position: [0.4, 3.1, 9], target: [0, 2.05, 0] },
      steps: [
        {
          title: "Light goes in",
          text: "A doctor wants to look into the stomach without an operation. One bundle of fibres carries light through the mouth into the body.",
        },
        {
          title: "The picture comes out",
          text: "A second bundle carries the reflected light back. Each fibre brings one point of the picture, and together they show the inside of the stomach on a screen.",
          equation: "Endoscopy",
        },
      ],
      legend: [
        [RAY.sun, "Light into the body"],
        [RAY.cyan, "Picture to the doctor"],
      ],
      takeaway:
        "An endoscope lets a doctor see parts of the body which cannot be reached in another way.",
    },
  ],
  build(kit, mode) {
    if (mode === "core") {
      const long = RIGHT - LEFT;
      const middle = (LEFT + RIGHT) / 2;
      const pipe = (
        radius: number,
        color: string,
        opacity: number,
        lift: number,
      ) => {
        const tube = kit.cylinder(
          radius,
          long,
          kit.material(color, { opacity }),
          [middle, Y, 0],
        );
        tube.rotation.z = Math.PI / 2;
        tube.userData.lift = lift;
        tube.renderOrder = 4;
        for (const x of [LEFT, RIGHT]) {
          const ring = kit.mesh(
            new THREE.TorusGeometry(radius, 0.014, 6, 48),
            new THREE.MeshBasicMaterial({ color }),
            [x, Y, 0],
          );
          ring.rotation.y = Math.PI / 2;
        }
      };
      pipe(HALF, RAY.glass, 0.26, -0.4);
      pipe(0.72, "#8B7CF6", 0.2, -0.8);
      // The front half of the jacket is cut away, so the inside can be seen.
      const skin = kit.mesh(
        new THREE.CylinderGeometry(0.86, 0.86, long, 24, 1, true, 0, Math.PI),
        kit.material("#3E4C66", { side: THREE.DoubleSide }),
        [middle, Y, 0],
      );
      skin.rotation.set(0, 0, Math.PI / 2);
      skin.rotateY(Math.PI / 2);
      skin.userData.lift = -3;
      kit.label("Core", [2.1, Y + 0.12, 0.45], { tone: RAY.glass });
      kit.label("Cladding", [1.2, Y + 0.6, 0.45], { tone: "#8B7CF6" });
      kit.label("Plastic jacket", [0.1, Y + 1.12, 0], { tone: "#94A3B8" });
      const torch = pointer(kit, RAY.red);
      const line = beam(kit, RAY.red, { parts: 16, radius: 0.028 });
      const run = sparks(kit, "#FFB3A6", 5, 0.3);
      const marks = Array.from({ length: 12 }, () => kit.halo(RAY.cyan, 0.4));
      const lost = tag(kit, "Light leaks out", RAY.red);
      const kept = tag(kit, "Total internal reflection", RAY.cyan);
      return ({ t, v }) => {
        const { points, hits, lost: leak } = guided(v.a);
        torch.aim(points[0], direction(-v.a));
        line(points);
        run(points, t * 0.16);
        marks.forEach((mark, i) => {
          mark.visible = i < hits.length;
          if (hits[i]) mark.position.set(hits[i][0], hits[i][1], 0.1);
        });
        const end = points[points.length - 1];
        lost([end[0] + 0.4, end[1] - 0.25], leak);
        kept([-0.6, Y - 1.15], !leak && hits.length > 0);
      };
    }

    if (mode === "bend") {
      const count = 90;
      const fibre = kit.mesh(
        new THREE.BufferGeometry(),
        kit.material(RAY.glass, { opacity: 0.32 }),
      );
      const outer = kit.mesh(
        new THREE.BufferGeometry(),
        kit.material("#8B7CF6", { opacity: 0.16 }),
      );
      fibre.userData.lift = -0.3;
      outer.userData.lift = -0.6;
      const inner = beam(kit, RAY.red, {
        parts: 60,
        radius: 0.018,
        heads: false,
        halo: 0.2,
      });
      const flashes = sparks(kit, "#FF8A7A", 9, 0.5);
      const box = kit.group([-3.6, 2.6, 0]);
      kit.box([0.8, 0.7, 0.7], kit.material("#4A5C80"), [-0.1, 0, 0], box);
      const signal = kit.halo(RAY.red, 0.8, [0.3, 0, 0.1], box);
      const goal = kit.group([3.6, 2.6, 0]);
      kit.box([0.8, 0.7, 0.7], kit.material("#4A5C80"), [0.1, 0, 0], goal);
      const got = kit.halo("#7CFFB2", 0.8, [-0.3, 0, 0.1], goal);
      kit.label("Laser", [-3.6, 3.2, 0], { tone: RAY.red });
      kit.label("Receiver", [3.55, 3.2, 0], { tone: "#7CFFB2" });
      let drawn = -1;
      let path: P[] = [];
      return ({ t, v, step }) => {
        const key = Math.round(v.b * 60);
        if (key !== drawn) {
          drawn = key;
          const middle = (u: number): P => [
            -3.2 + 6.4 * u,
            2.6 +
              v.b * (1.25 * Math.sin(u * Math.PI * 3) * Math.sin(u * Math.PI)),
          ];
          const radius = 0.2;
          const course = Array.from({ length: count + 1 }, (_, i) =>
            middle(i / count),
          );
          const curve = new THREE.CatmullRomCurve3(
            course.map(([x, y]) => new THREE.Vector3(x, y, 0)),
          );
          for (const [mesh, r] of [
            [fibre, radius],
            [outer, radius + 0.13],
          ] as const) {
            mesh.geometry.dispose();
            mesh.geometry = new THREE.TubeGeometry(curve, 110, r, 12);
          }
          const side = (u: number, sign: number): P => {
            const p = middle(u);
            const q = middle(Math.min(1, u + 0.002));
            const o = middle(Math.max(0, u - 0.002));
            const s = Math.hypot(q[0] - o[0], q[1] - o[1]);
            return [
              p[0] - ((q[1] - o[1]) / s) * radius * sign,
              p[1] + ((q[0] - o[0]) / s) * radius * sign,
            ];
          };
          // Follow the light from wall to wall of the curved core.
          const walls = [1, -1].map((sign) =>
            Array.from({ length: 241 }, (_, i) => side(i / 240, sign)),
          );
          path = [middle(0)];
          let p = middle(0);
          let d = direction(-20);
          let last = -1;
          for (let k = 0; k < 56; k++) {
            let best = 99;
            let where = -1;
            let which = 0;
            walls.forEach((wall, w) => {
              for (let i = 0; i < 240; i++) {
                if (w * 1000 + i === last) continue;
                if (Math.abs(wall[i][0] - p[0]) > 2.4) continue;
                const far = toLine(p, d, wall[i], wall[i + 1]);
                if (far < 0.02 || far >= best) continue;
                const at = along(p, d, far);
                const within =
                  Math.min(wall[i][0], wall[i + 1][0]) - 1e-3 <= at[0] &&
                  at[0] <= Math.max(wall[i][0], wall[i + 1][0]) + 1e-3 &&
                  Math.min(wall[i][1], wall[i + 1][1]) - 1e-3 <= at[1] &&
                  at[1] <= Math.max(wall[i][1], wall[i + 1][1]) + 1e-3;
                if (!within) continue;
                best = far;
                where = i;
                which = w;
              }
            });
            if (where < 0) break;
            p = along(p, d, best);
            path.push(p);
            last = which * 1000 + where;
            const a = walls[which][where];
            const b = walls[which][where + 1];
            const size = Math.hypot(b[0] - a[0], b[1] - a[1]);
            d = bounce(d, [-(b[1] - a[1]) / size, (b[0] - a[0]) / size]);
          }
          path.push(middle(1));
        }
        inner(path);
        const message = step === 1;
        const beat = wrap(t * 1.4);
        const on =
          !message ||
          [0, 0.32, 0.45, 0.8].some((x) => Math.abs(beat - x) < 0.07);
        flashes(path, t * (message ? 0.3 : 0.18));
        signal.material.opacity = on ? 1 : 0.15;
        got.material.opacity = on ? 0.95 : 0.15;
      };
    }

    // Endoscope: a head in section, the stomach and a doctor's screen.
    const skin = kit.material("#E9B08C", { opacity: 0.3 });
    kit.mesh(
      new THREE.SphereGeometry(0.62, 28, 20),
      skin,
      [-1.25, 3.6, 0],
    ).userData.lift = -1;
    const chest = kit.mesh(
      new THREE.CapsuleGeometry(0.95, 1.35, 8, 24),
      skin,
      [-1.25, 1.55, 0],
    );
    chest.userData.lift = -1.4;
    kit.cylinder(0.24, 0.5, skin, [-1.25, 2.95, 0]).userData.lift = -1;
    const stomach = kit.mesh(
      new THREE.SphereGeometry(0.55, 26, 18),
      kit.material("#E2557A", { opacity: 0.5 }),
      [-1.1, 1.35, 0],
    );
    stomach.scale.set(1.15, 0.8, 0.8);
    stomach.userData.lift = -0.7;
    const spot = kit.halo("#FFE9A8", 0.9, [-1.02, 1.32, 0.1]);
    const course = kit.path([
      [2.1, 2.2, 0],
      [1.2, 2.75, 0],
      [0.1, 3.55, 0],
      [-0.75, 3.55, 0],
      [-1.18, 3.2, 0],
      [-1.25, 2.5, 0],
      [-1.2, 1.9, 0],
      [-1.08, 1.55, 0],
    ]);
    kit.mesh(
      new THREE.TubeGeometry(course, 80, 0.075, 8),
      kit.material("#1E293B"),
    ).userData.lift = 0.1;
    const strip = (shift: number, tone: string) => {
      const points = course
        .getSpacedPoints(60)
        .map((p): V3 => [p.x, p.y + shift, 0.085]);
      kit.mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3(
            points.map((p) => new THREE.Vector3(...p)),
          ),
          80,
          0.02,
          6,
        ),
        new THREE.MeshBasicMaterial({ color: tone }),
      ).userData.lift = 0.3;
      return points;
    };
    const inward = strip(0.03, RAY.sun);
    const outward = strip(-0.03, RAY.cyan).reverse();
    const going = sparks(kit, RAY.sun, 6, 0.32);
    const coming = sparks(kit, RAY.cyan, 6, 0.32);
    kit.box([1.75, 1.25, 0.12], kit.material("#0F172A"), [3, 2.35, 0]);
    kit.box([1.9, 1.4, 0.08], kit.metal("#64748B"), [3, 2.35, -0.06]);
    kit.box([0.12, 1.6, 0.12], kit.metal("#64748B"), [3, 0.9, -0.06]);
    const pixels = Array.from({ length: 108 }, (_, i) => {
      const x = i % 12;
      const y = Math.floor(i / 12);
      const u = (x - 5.5) / 5.5;
      const w = (y - 4) / 4;
      const r = Math.hypot(u, w);
      const fold = 0.5 + 0.5 * Math.sin(5 * Math.atan2(w, u) + r * 5);
      const tone = new THREE.Color("#F39AA8")
        .lerp(new THREE.Color("#7A1F3A"), Math.min(1, r * 0.65 + fold * 0.3))
        .lerp(new THREE.Color("#2A0A18"), r < 0.22 ? 0.85 : 0);
      const dot = kit.box(
        [0.115, 0.115, 0.01],
        new THREE.MeshBasicMaterial({ color: tone }),
        [3 + (x - 5.5) * 0.128, 2.35 + (y - 4) * 0.128, 0.07],
      );
      dot.userData.lift = 0.4;
      return { dot, order: ((i * 47) % 108) / 108 };
    });
    kit.label("Stomach", [-2.35, 1.2, 0], { tone: "#E2557A" });
    kit.label("Endoscope", [0.75, 3.75, 0]);
    kit.label("Screen", [3, 3.35, 0]);
    let clock = 0;
    let before = -1;
    return ({ t, dt, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      going(inward, t * 0.22);
      coming(outward, t * 0.22, step === 1);
      spot.scale.setScalar(0.85 + 0.1 * Math.sin(t * 4));
      const share = step ? smooth(clock, 0.6, 3) : 0;
      pixels.forEach(({ dot, order }) => (dot.visible = order < share));
    };
  },
};

export default function LightPipe() {
  return <Stage lab={lab} />;
}
