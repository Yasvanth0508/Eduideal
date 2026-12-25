"use client";

import React from "react";
import * as THREE from "three";
import { COLORS, noise, smooth, wrap, type V3 } from "./kit";
import { Stage, type Lab, type Step } from "./stage";

const surfaceView = {
  position: [1.5, 2.1, 4.4] as V3,
  target: [0.45, 1.25, 0] as V3,
};

interface Couple {
  strip: string;
  stripColor: string;
  ionOut: string;
  outColor: string;
  ionIn: string;
  inColor: string;
  deposit: string;
  depositColor: string;
  /** Ions of the incoming metal used per atom dissolved. */
  ratio: number;
  before: [string, number];
  after: [string, number];
}
const COUPLES: Record<string, Couple> = {
  zinc: {
    strip: "Zn",
    stripColor: COLORS.zinc,
    ionOut: "Zn²⁺",
    outColor: COLORS.zincIon,
    ionIn: "Cu²⁺",
    inColor: COLORS.copperIon,
    deposit: "Cu",
    depositColor: "#A9552A",
    ratio: 1,
    before: ["#1F78DB", 0.5],
    after: ["#D7E8F2", 0.24],
  },
  silver: {
    strip: "Cu",
    stripColor: COLORS.copper,
    ionOut: "Cu²⁺",
    outColor: COLORS.copperIon,
    ionIn: "Ag⁺",
    inColor: "#94A3B8",
    deposit: "Ag",
    depositColor: "#DDE3EA",
    ratio: 2,
    before: ["#DCE9F2", 0.24],
    after: ["#3C8FE4", 0.32],
  },
};

function reactionSteps(kind: "zinc" | "silver"): Step[] {
  const zinc = kind === "zinc";
  return [
    {
      title: zinc
        ? "Zinc meets copper sulphate"
        : "Copper meets silver nitrate",
      text: zinc
        ? "The solution is blue because of Cu²⁺ ions. Zinc sits above copper in the series, so zinc is the stronger reducing agent."
        : "The silver nitrate solution starts colourless. Copper sits above silver in the series, so copper is the stronger reducing agent.",
      set: { progress: 5 },
    },
    {
      title: "Electrons change hands at the surface",
      text: zinc
        ? "A zinc atom leaves as Zn²⁺. The two electrons it gives up turn an arriving Cu²⁺ ion into a copper atom."
        : "A copper atom leaves as Cu²⁺. Its two electrons turn two arriving Ag⁺ ions into two silver atoms.",
      equation: zinc ? "Zn + Cu²⁺ → Zn²⁺ + Cu" : "Cu + 2Ag⁺ → Cu²⁺ + 2Ag",
      set: { progress: 20 },
      view: surfaceView,
    },
    {
      title: zinc ? "The blue fades" : "The solution turns blue",
      text: zinc
        ? "Cu²⁺ ions are used up, so the colour fades. A red-brown coat of copper grows on the zinc."
        : "Cu²⁺ ions build up and colour the solution blue, while silver needles grow on the copper.",
      set: { progress: 65 },
    },
    {
      title: zinc ? "Copper displaced" : "Silver displaced",
      text: "Drag the progress slider to replay the change at your own pace.",
      equation: zinc
        ? "Zn + CuSO₄ → ZnSO₄ + Cu↓"
        : "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓",
      set: { progress: 100 },
    },
  ];
}

const lab: Lab = {
  title: "Metal Displacement",
  badge: "5.6 · USING THE SERIES",
  view: { position: [1.6, 3.6, 8], target: [0, 1.7, 0] },
  controls: [
    {
      id: "progress",
      label: "Reaction progress",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 5,
    },
  ],
  readouts: (_, mode) =>
    ({
      zinc: [
        ["E°cell", "0.34 − (−0.76) = +1.10 V"],
        ["Result", "Reaction runs"],
      ],
      silver: [
        ["E°cell", "0.80 − 0.34 = +0.46 V"],
        ["Result", "Reaction runs"],
      ],
      none: [
        ["E°cell", "−0.76 − 0.34 = −1.10 V"],
        ["Result", "No reaction"],
      ],
    })[mode] as [string, string][],
  modes: [
    {
      id: "zinc",
      label: "Zn in CuSO₄",
      steps: reactionSteps("zinc"),
      legend: [
        [COLORS.zincIon, "Zn²⁺ leaving"],
        [COLORS.copperIon, "Cu²⁺ arriving"],
        ["#A9552A", "Copper deposit"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "A metal displaces any metal below it in the series from its salt solution.",
    },
    {
      id: "silver",
      label: "Cu in AgNO₃",
      steps: reactionSteps("silver"),
      legend: [
        [COLORS.copperIon, "Cu²⁺ leaving"],
        ["#94A3B8", "Ag⁺ arriving"],
        ["#DDE3EA", "Silver needles"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "Electrons must balance: one copper atom supplies two silver ions.",
    },
    {
      id: "none",
      label: "Cu in ZnSO₄",
      steps: [
        {
          title: "Copper meets zinc sulphate",
          text: "Copper sits below zinc in the series. Copper holds its electrons too tightly to give them to Zn²⁺.",
        },
        {
          title: "Nothing happens",
          text: "Zn²⁺ ions touch the copper and leave unchanged. No coat forms and the colour stays the same, wherever you set the slider.",
          equation: "Cu + Zn²⁺ → no reaction",
          set: { progress: 100 },
          view: surfaceView,
        },
      ],
      legend: [
        [COLORS.zincIon, "Zn²⁺"],
        [COLORS.copper, "Copper strip"],
      ],
      takeaway: "A metal cannot displace one that sits above it.",
    },
  ],
  build(kit, mode) {
    const couple = COUPLES[mode];
    const [startColor, startAlpha] = couple?.before ?? ["#D7E8F2", 0.24];
    const beaker = kit.beaker([0, 0, 0], 1.6, 2.7, startColor, 2.1);
    const strip = kit.box(
      [0.8, 3.1, 0.18],
      kit.metal(couple?.stripColor ?? COLORS.copper, 0.36),
      [0, 1.95, 0],
    );
    kit.cylinder(
      0.06,
      3.7,
      kit.material("#A98B63", { roughness: 0.8 }),
      [0, 3.55, 0],
    ).rotation.z = Math.PI / 2;

    // Deposit: rounded grains for copper, needles for silver.
    const grains = 150;
    const needles = mode === "silver";
    let coat: THREE.InstancedMesh | undefined;
    const seeds = Array.from({ length: grains }, (_, i) => {
      const face = i % 5;
      const y = 0.45 + noise(i, 2) * 1.6;
      const side = face < 2 ? 1 : -1;
      if (face === 4) {
        const edge = i % 2 ? 1 : -1;
        return {
          at: new THREE.Vector3(edge * 0.4, y, (noise(i, 3) - 0.5) * 0.16),
          out: new THREE.Vector3(edge, noise(i, 5) * 0.6, 0).normalize(),
        };
      }
      return {
        at: new THREE.Vector3((noise(i, 1) - 0.5) * 0.78, y, side * 0.09),
        out: new THREE.Vector3(
          (noise(i, 4) - 0.5) * 0.9,
          (noise(i, 5) - 0.2) * 0.8,
          side,
        ).normalize(),
      };
    });
    if (couple) {
      coat = new THREE.InstancedMesh(
        needles
          ? new THREE.ConeGeometry(0.035, 0.42, 7).translate(0, 0.2, 0)
          : new THREE.IcosahedronGeometry(0.1, 1),
        needles
          ? kit.metal(couple.depositColor, 0.18)
          : kit.material(couple.depositColor, {
              roughness: 0.75,
              metalness: 0.25,
            }),
        grains,
      );
      coat.castShadow = true;
      coat.frustumCulled = false;
      kit.root.add(coat);
    }

    const edgeX = 0.52;
    const leaving = kit.ion(
      couple?.ionOut ?? "Zn²⁺",
      couple?.outColor ?? COLORS.zincIon,
      0.17,
    );
    const arriving = Array.from({ length: couple?.ratio ?? 1 }, () =>
      kit.ion(couple?.ionIn ?? "Zn²⁺", couple?.inColor ?? COLORS.zincIon, 0.17),
    );
    const settled = arriving.map(() =>
      kit.ion(
        couple?.deposit ?? "",
        couple?.depositColor ?? "#ffffff",
        0.16,
        undefined,
        needles ? "#1f2937" : "#ffffff",
      ),
    );
    const electrons = kit.electrons(2);

    kit.label(
      couple
        ? `${couple.strip === "Zn" ? "Zinc" : "Copper"} strip`
        : "Copper strip",
      [-1.7, 3.1, 0],
      { to: [-0.4, 2.8, 0] },
    );
    if (couple) {
      kit.label(
        needles ? "Silver needles" : "Copper deposit",
        [-2.35, 1.5, 0.4],
        { to: [-0.45, 1.3, 0.1], steps: [2, 3], tone: couple.depositColor },
      );
    }
    kit.label(
      mode === "zinc"
        ? "CuSO₄ solution"
        : mode === "silver"
          ? "AgNO₃ solution"
          : "ZnSO₄ solution",
      [0, -0.2, 1.6],
      { steps: [0] },
    );

    const matrix = new THREE.Matrix4();
    const turn = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const size = new THREE.Vector3();
    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));
    const first = new THREE.Color(startColor);
    const final = new THREE.Color(couple?.after[0] ?? startColor);
    const tint = new THREE.Color();

    return ({ t, v }) => {
      const progress = couple ? v.progress / 100 : 0;
      beaker.liquid.setColor(
        tint.copy(first).lerp(final, progress),
        startAlpha + ((couple?.after[1] ?? startAlpha) - startAlpha) * progress,
      );
      strip.scale.set(1 - progress * 0.12, 1, 1 - progress * 0.4);
      if (coat) {
        seeds.forEach(({ at, out }, i) => {
          const grown = smooth(progress * 1.5 - (i / grains) * 0.5, 0, 1);
          size.setScalar(Math.max(0.0001, grown * (0.6 + noise(i, 7) * 0.8)));
          matrix.compose(at, turn.setFromUnitVectors(up, out), size);
          coat!.setMatrixAt(i, matrix);
        });
        coat.instanceMatrix.needsUpdate = true;
      }

      const u = wrap(t / 4.5);
      if (!couple) {
        // Zn²⁺ approaches, touches and drifts away unchanged.
        leaving.visible = false;
        settled.forEach((atom) => (atom.visible = false));
        electrons.forEach((electron) => (electron.visible = false));
        const near = Math.sin(u * Math.PI);
        slide(arriving[0], [1.25, 1.5, 0.35], [edgeX + 0.07, 1.25, 0.1], near);
        return;
      }
      const running = progress < 0.995;
      leaving.visible = running && u > 0.1;
      slide(
        leaving,
        [edgeX - 0.05, 0.85, 0.12],
        [1.22, 0.55, 0.4],
        (u - 0.15) / 0.65,
      );
      leaving.scale.setScalar(
        Math.max(0.01, smooth(u, 0.1, 0.2) * (1 - smooth(u, 0.9, 1))),
      );
      electrons.forEach((electron, i) => {
        electron.visible = running && u > 0.2 && u < 0.62;
        slide(
          electron,
          [0.42, 0.9 + i * 0.2, 0.2],
          [0.46, 1.45 + i * 0.22, 0.2],
          (u - 0.2) / 0.38,
        );
      });
      arriving.forEach((ion, i) => {
        const y = 1.45 + i * 0.4;
        ion.visible = running && u < 0.62;
        slide(
          ion,
          [1.22, y + 0.15, 0.4],
          [edgeX + 0.06, y, 0.14],
          (u - 0.05) / 0.5,
        );
        ion.scale.setScalar(Math.max(0.01, smooth(u, 0, 0.08)));
        settled[i].visible = running && u >= 0.62;
        settled[i].position.set(edgeX, y, 0.14);
        settled[i].scale.setScalar(1 - 0.6 * smooth(u, 0.88, 1));
      });
    };
  },
};

export default function MetalDisplacement({ preview }: { preview?: boolean }) {
  return <Stage lab={lab} preview={preview} />;
}
