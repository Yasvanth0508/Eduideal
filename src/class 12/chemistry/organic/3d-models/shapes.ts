import * as THREE from "three";
import {
  noise,
  wrap,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import {
  hexagon,
  reaction,
  type Atom,
  type Process,
} from "../../electrochemistry/3d-models/reaction";
import { gauge } from "../../chemical-kinetics/3d-models/parts";
import { grow } from "../../biomolecules/3d-models/mol";
import { at, ATOM, L, NEW } from "../../amines/3d-models/bits";

export {
  at,
  ATOM,
  GOLD,
  gas,
  hotplate,
  HUE,
  icebath,
  L,
  NEW,
  R,
  Y,
} from "../../amines/3d-models/bits";
export {
  hexagon,
  processLab,
  reaction,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";

export const METAL = {
  Na: "#8B5CF6",
  Mg: "#4F8A7B",
  Ag: "#8493A8",
  Zn: "#71839B",
  Fe: "#8A6A55",
  Cu: "#C8713A",
  P: "#E08A1E",
  B: "#C9656F",
};
export const HEAT = "#F2590D";
/** Unpaired electron of a free radical. */
export const DOT = "#E11D8F";

type Links = [string, string, string, string?][];
export interface Parts {
  atoms: Record<string, Atom>;
  links: Links;
}
/** Short form of an atom with one place per key frame. */
export const a = (
  text: string,
  places: (V3 | 0)[],
  more: Partial<Atom> = {},
): Atom => ({ text, at: places, ...more });

/** Like `reaction`, for atoms that come from the builders below. */
export const mixed = (value: Process<string>): Process => value;

/** Adds up groups of atoms and links. */
export const parts = (...groups: Parts[]): Parts => ({
  atoms: Object.assign({}, ...groups.map(({ atoms }) => atoms)),
  links: groups.flatMap(({ links }) => links),
});

type Corner = (corner: number, reach?: number) => V3;
/**
 * "A" and "B" are the two Kekulé pictures. A number is the attacked corner.
 * A list names the double bonds directly: bond i joins corners i and i + 1.
 */
export type Phase = "A" | "B" | number | number[];
const doubles = (phase: Phase) =>
  Array.isArray(phase)
    ? phase
    : phase === "A"
      ? [0, 2, 4]
      : phase === "B"
        ? [1, 3, 5]
        : [(phase + 1) % 6, (phase + 3) % 6];

/**
 * Six ring carbons with real double bonds that shift between frames. While a
 * corner is under attack it holds four single bonds and the charge sits beside it.
 */
export function kekule(
  id: string,
  corner: Corner | Corner[],
  phases: Phase[],
  sign: "+" | "-" = "+",
): Parts {
  const corners = Array.isArray(corner) ? corner : [corner];
  const atoms: Record<string, Atom> = {};
  const links: Links = [];
  for (let i = 0; i < 6; i++) {
    const charge = phases
      .map((phase) =>
        typeof phase === "number" && (phase + 5) % 6 === i ? sign : " ",
      )
      .join("");
    atoms[`${id}${i}`] = a(
      "",
      corners.map((place) => place(i)),
      { r: 0.18, charge: charge.trim() ? charge : undefined },
    );
    links.push([
      `${id}${i}`,
      `${id}${(i + 1) % 6}`,
      phases.map((phase) => (doubles(phase).includes(i) ? "2" : "1")).join(""),
    ]);
  }
  return { atoms, links };
}

export type Tag = [text: string, color: string, r?: number];
/** Turns a direction about the vertical axis, so no group hides behind another. */
export const spin = ([x, y, z]: V3, degrees: number): V3 => {
  const angle = (degrees * Math.PI) / 180;
  return [
    x * Math.cos(angle) + z * Math.sin(angle),
    y,
    z * Math.cos(angle) - x * Math.sin(angle),
  ];
};
/** Four corners of a tetrahedron, the first one on top. */
export const TETRA: V3[] = (
  [
    [0, 1.22, 0],
    [1.15, -0.41, 0],
    [-0.57, -0.41, 1],
    [-0.57, -0.41, -1],
  ] as V3[]
).map((place) => spin(place, 32));
/** Three places around a horizontal axis: top, lower front and lower back. */
export const around = (x: number, size: number): V3[] =>
  [86, 298, 206].map((degrees) => {
    const angle = (degrees * Math.PI) / 180;
    return at(x, Math.sin(angle) * size, Math.cos(angle) * size);
  });
/**
 * Backside attack. Three groups fold over like an umbrella while the
 * nucleophile joins on the left and the leaving group goes right.
 */
export function umbrella({
  nu,
  groups,
  leaving,
  x = 0,
  charges = ["-- ", "  -"],
}: {
  nu: Tag;
  groups: [Tag, Tag, Tag];
  leaving: Tag;
  x?: number;
  charges?: [string | undefined, string | undefined];
}): Parts {
  const slots = (lean: number) => around(x + lean, 1.02);
  const folds = [slots(-0.42), slots(0), slots(0.42)];
  const names = ["g0", "g1", "g2"];
  return {
    atoms: {
      C: a("C", [at(x, 0)], { r: 0.36 }),
      Nu: a(nu[0], [at(x - 3, 0), at(x - 1.75, 0), at(x - 1.35, 0)], {
        color: nu[1],
        r: nu[2] ?? 0.38,
        charge: charges[0],
      }),
      X: a(leaving[0], [at(x + 1.4, 0), at(x + 1.75, 0), at(x + 3, 0)], {
        color: leaving[1],
        r: leaving[2] ?? 0.42,
        charge: charges[1],
      }),
      ...Object.fromEntries(
        names.map((name, i) => [
          name,
          a(
            groups[i][0],
            folds.map((fold) => fold[i]),
            { color: groups[i][1], r: groups[i][2] },
          ),
        ]),
      ),
    },
    links: [
      ["Nu", "C", "0.1", NEW],
      ["C", "X", "1.0"],
      ...names.map((name): Links[number] => ["C", name, "1"]),
    ],
  };
}
export const H: Tag = ["H", ATOM.H, 0.2];
export const ME: Tag = ["CH₃", ATOM.C, 0.38];

/** Bars that compare measured values. */
export function columns(
  kit: Kit,
  items: { name: string; value: string; share: number; color: string }[],
  {
    x = 0,
    gap = 1.6,
    height = 2.8,
    radius = 0.34,
    z = 0,
    steps,
  }: {
    x?: number;
    gap?: number;
    height?: number;
    radius?: number;
    z?: number;
    steps?: number[];
  } = {},
) {
  const set = items.map(({ name, value, color, share }, i) => {
    const place = x + (i - (items.length - 1) / 2) * gap;
    // Close bars carry plain text, so names never overlap on a phone.
    if (gap < 1) {
      kit.text(name, gap * 0.95, color, [place, 0.06, z + radius + 0.45]);
      kit.text(value, gap * 0.95, "#334155", [
        place,
        0.52 + share * height,
        z + radius + 0.1,
      ]);
    } else {
      // Many bars: names take turns on two rows, so they stay readable on a phone.
      const row = items.length > 4 && i % 2 ? -0.42 : 0.06;
      kit.label(name, [place, row, z + radius + 0.45], { tone: color });
      kit.label(value, [place, 0.55 + share * height, z + 0.2], { steps });
    }
    return gauge(kit, [place, 0.24, z], height, color, radius);
  });
  return (grown = 1) => items.forEach(({ share }, i) => set[i](share * grown));
}

/** Lamp whose light falls towards the lower left. */
export function lamp(kit: Kit, place: V3, lean = -0.5) {
  const group = kit.group(place);
  group.rotation.z = lean;
  kit.cylinder(0.14, 0.36, kit.metal("#64748B"), [0, 0.28, 0], group);
  kit.cylinder(0.42, 0.4, kit.material("#334155"), [0, 0, 0], group, 0.14);
  const beam = kit.cylinder(
    0.95,
    2.3,
    kit.material("#FDE047", { opacity: 0.22 }),
    [0, -1.35, 0],
    group,
    0.32,
  );
  const rays = Array.from({ length: 7 }, () =>
    kit.ion("", "#FACC15", 0.07, group),
  );
  return (t: number, on: boolean) => {
    beam.visible = on;
    rays.forEach((ray, i) => {
      const u = wrap(t * 0.8 + i / rays.length);
      ray.position.set(
        (noise(i, 2) - 0.5) * (0.4 + u * 1.2),
        -0.3 - u * 2.1,
        (noise(i, 5) - 0.5) * 0.6,
      );
      grow(ray, on ? 1 : 0);
    });
  };
}

/** Round stand under a molecule, with its name. */
export function stand(
  kit: Kit,
  x: number,
  text: string,
  good?: boolean,
  radius = 1.55,
) {
  kit.cylinder(radius, 0.12, kit.material(good ? "#DCFCE7" : "#E2E8F0"), [
    x,
    0.07,
    0,
  ]);
  kit.label(text, [x, 0.32, radius * 0.86], { tone: good ? NEW : "#64748B" });
}

export interface Place {
  corner: 1 | 3 | 5;
  name: string;
  major: boolean;
}
/**
 * Electrophilic substitution on a ring that already carries a group. One ring
 * reacts at ortho, the other at para, so both products are seen together.
 */
export function directed(options: {
  id: string;
  label: string;
  group: Tag;
  e: Tag;
  x: Tag;
  /** Name of the group once it is on the ring, when it changes. */
  final?: Tag;
  /** The electrophile arrives on its own, as a cation or a neutral molecule. */
  ion?: boolean | "neutral";
  major?: "para" | "ortho" | "both";
  product: string;
  texts: [string, string, string];
  equation: string;
  takeaway: string;
  reagent?: string;
}): Process {
  const { group, e, x, ion, final, major = "para" } = options;
  const build = (id: string, cx: number, k: 1 | 3): Parts => {
    const corner = hexagon(at(cx, 0.15), 0.78, 90);
    const ortho = k === 1;
    const [ex, ey] = corner(k, 2.05);
    const start = ortho ? at(cx - 1.2, 1.55) : at(cx + 1.2, -1.1);
    const far = ortho ? at(cx - 2.15, 1.55) : at(cx + 2.15, -1.1);
    const tilt: V3 = ortho
      ? [ex + 0.18, ey + 0.32, 0.25]
      : [ex + 0.36, ey + 0.08, 0.25];
    const lean: V3 = ortho
      ? [ex - 0.05, ey - 0.45, 0]
      : [ex - 0.42, ey + 0.2, 0];
    const free = ortho ? at(cx - 1.65, -0.75) : at(cx + 1.4, -1.15);
    const freeX = ortho ? at(cx - 1.65, -1.4) : at(cx + 2.05, -1.15);
    return parts(kekule(id, corner, ["A", k, "A"]), {
      atoms: {
        [`${id}G`]: a(group[0], [corner(0, 2)], {
          color: group[1],
          r: group[2],
        }),
        [`${id}H`]: a("H", [corner(k, 1.65), lean, free], { r: 0.16 }),
        ...(final && {
          [`${id}F`]: a(final[0], [0, 0, [ex, ey, 0]], {
            color: final[1],
            r: final[2],
            ball: true,
          }),
        }),
        [`${id}E`]: a(e[0], [start, tilt, final ? 0 : [ex, ey, 0]], {
          color: e[1],
          r: e[2] ?? 0.34,
          ball: true,
          charge: ion === true ? "+  " : undefined,
        }),
        [`${id}X`]: a(
          x[0],
          [far, ortho ? at(cx - 1.75, -1.2) : at(cx + 1.95, -1.1), freeX],
          {
            color: x[1],
            r: x[2] ?? 0.34,
            charge: ion ? "-- " : " - ",
          },
        ),
      },
      links: [
        [`${id}0`, `${id}G`, "1"],
        [`${id}${k}`, `${id}H`, "110"],
        [`${id}${k}`, `${id}E`, "011", NEW],
        ...(final ? ([[`${id}${k}`, `${id}F`, "001", NEW]] as Links) : []),
        [`${id}E`, `${id}X`, ion ? "000" : "100"],
        [`${id}H`, `${id}X`, "001"],
      ],
    });
  };
  const both = parts(build("o", -1.75, 1), build("p", 1.75, 3));
  return reaction({
    id: options.id,
    label: options.label,
    final: 2,
    ...both,
    view: { position: [0.1, 3.3, 10], target: [0, 2.05, 0] },
    glow: [
      ["o1", "100"],
      ["p3", "100"],
    ],
    steps: [
      {
        f: 0,
        title: "Two places are open",
        text: options.texts[0],
        equation: options.reagent,
      },
      { f: 1, title: "The ring bonds to the newcomer", text: options.texts[1] },
      {
        f: 2,
        title: options.product,
        text: options.texts[2],
        equation: options.equation,
      },
    ],
    labels: [
      ["Ortho", ["o1", -0.1, -0.5], [0], "#E9A20B"],
      ["Para", ["p3", -0.6, -0.1], [0], "#E9A20B"],
    ],
    legend: [
      [group[1], `${group[0]} group`],
      [e[1], `Incoming ${e[0]}`],
      L.H,
      ["#C0222E", "Positive charge"],
      L.bond,
    ],
    takeaway: options.takeaway,
    extra(kit) {
      const word = (place: "ortho" | "para") =>
        major === "both" ? "" : major === place ? " · major" : " · minor";
      stand(kit, -1.75, `Ortho${word("ortho")}`, major !== "para", 1.35);
      stand(kit, 1.75, `Para${word("para")}`, major !== "ortho", 1.35);
      return () => undefined;
    },
  });
}

/** Tube on a small stand. */
export function testTube(
  kit: Kit,
  x: number,
  color: string,
  level = 1.5,
  z = 0,
) {
  kit.box([1.1, 0.16, 0.9], kit.material("#94A3B8"), [x, 0.1, z]);
  return kit.beaker([x, 0.18, z], 0.42, 2.5, color, level).liquid;
}
export const mixColor = (from: string, to: string, part: number) =>
  new THREE.Color(from).lerp(new THREE.Color(to), part);
