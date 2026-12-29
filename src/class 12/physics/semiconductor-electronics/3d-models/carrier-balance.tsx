"use client";

import React from "react";
import * as THREE from "three";
import { clamp, scientific, Stage, type Lab } from "../../shared/lab";
import { tag } from "../../shared/optics";
import { hole, roam, SOLID } from "../../shared/solid";

/** Intrinsic concentration of silicon at room temperature, per m³. */
const NI = 1.5e16;
/** The slider goes from strong p-doping (−1) over pure (0) to strong n-doping (+1). */
const majority = (value: number) => NI * 10 ** (Math.abs(value) * 6.523);
const electrons = (value: number) =>
  value >= 0 ? majority(value) : NI ** 2 / majority(value);
const holes = (value: number) => NI ** 2 / electrons(value);
const kind = (value: number) =>
  Math.abs(value) < 0.03 ? "pure" : value > 0 ? "n-type" : "p-type";

const lab: Lab = {
  title: "Balance of Electrons and Holes",
  badge: "nₑ × n_h = nᵢ²",
  view: { position: [0.2, 3.1, 9.3], target: [0, 2, 0] },
  controls: [
    {
      id: "d",
      label: "Doping",
      min: -1,
      max: 1,
      step: 0.05,
      initial: 0,
      display: (value) =>
        kind(value) === "pure"
          ? "none, pure silicon"
          : `${value > 0 ? "arsenic" : "boron"}, ${scientific(majority(value))} per m³`,
    },
  ],
  readouts: (v) => [
    ["Free electrons n_e per m³", scientific(electrons(v.d))],
    ["Holes n_h per m³", scientific(holes(v.d))],
    ["Product n_e × n_h", scientific(NI ** 2)],
    ["Kind of crystal", kind(v.d)],
  ],
  modes: [
    {
      id: "seesaw",
      label: "The seesaw",
      steps: [
        {
          title: "Pure silicon",
          text: "In a pure crystal there are equally many free electrons and holes. The height of each bowl shows the number, so the seesaw is level.",
          equation: "n_e = n_h = n_i",
          set: { d: 0 },
        },
        {
          title: "Add donors",
          text: "Arsenic brings many free electrons, and their side goes up. The electrons meet the holes and fill them, so the holes become fewer.",
          equation: "n-type: n_e ≫ n_h",
          set: { d: 0.5 },
        },
        {
          title: "The example of the lesson",
          text: "One arsenic atom in a million gives 5 × 10²² electrons per m³. Only 4.5 × 10⁹ holes per m³ are left.",
          equation: "n_h = n_i²/n_e",
          set: { d: 1 },
        },
        {
          title: "Add acceptors",
          text: "With boron the seesaw tilts the other way. Holes are now the majority carriers and free electrons the minority carriers.",
          equation: "p-type: n_h ≫ n_e",
          set: { d: -0.7 },
        },
      ],
      legend: [
        [SOLID.electron, "Free electrons"],
        [SOLID.hole, "Holes"],
      ],
      takeaway:
        "More of one kind always means less of the other. The product stays the same. Each step of the height stands for ten times more.",
    },
    {
      id: "current",
      label: "Better conductor",
      steps: [
        {
          title: "Pure: almost dark",
          text: "The pure crystal has too few carriers. The lamp does not light.",
          set: { d: 0 },
        },
        {
          title: "n-type: bright",
          text: "The same crystal with a little arsenic conducts many thousand times better. The free electrons carry the current.",
          equation: "Majority carriers: electrons",
          set: { d: 0.9 },
        },
        {
          title: "p-type: bright too",
          text: "With boron the holes carry the current. With equal doping it is a little weaker, because holes move more slowly than free electrons.",
          equation: "Majority carriers: holes",
          set: { d: -0.9 },
        },
      ],
      legend: [
        [SOLID.electron, "Free electrons"],
        [SOLID.hole, "Holes"],
        ["#94A3B8", "Crystal"],
      ],
      takeaway:
        "Doping changes the conductivity much more than heating does, and it does not need any energy later.",
    },
  ],
  build(kit, mode) {
    const free = kit.electrons(26);
    const empty = Array.from({ length: 26 }, () => hole(kit, 0.105));
    const count = (value: number) =>
      Math.round(clamp(5 + value * 22, value > -0.25 ? 1 : 0, 26));

    if (mode === "current") {
      const y = 2.75;
      kit.box([4.6, 1.5, 1.3], kit.material("#9DB4D0", { opacity: 0.26 }), [
        0,
        y,
        0,
      ]);
      for (const x of [-2.42, 2.42])
        kit.box([0.24, 1.7, 1.45], kit.metal("#94A3B8"), [x, y, 0]);
      kit.shadow(0, 0.3, 8, 3);
      kit.wire(
        [
          [-2.5, y, 0],
          [-3.6, y, 0],
          [-3.6, 0.5, 0],
          [-0.7, 0.5, 0],
        ],
        "#475569",
        0.05,
      );
      kit.wire(
        [
          [0.7, 0.5, 0],
          [3.6, 0.5, 0],
          [3.6, 1.05, 0],
        ],
        "#475569",
        0.05,
      );
      kit.wire(
        [
          [3.6, 1.45, 0],
          [3.6, y, 0],
          [2.5, y, 0],
        ],
        "#475569",
        0.05,
      );
      const battery = kit.group([0, 0.5, 0]);
      const shell = kit.cylinder(
        0.3,
        0.95,
        kit.material("#334155"),
        [-0.18, 0, 0],
        battery,
      );
      shell.rotation.z = Math.PI / 2;
      const cap = kit.cylinder(
        0.305,
        0.4,
        kit.material("#E9A20B"),
        [0.48, 0, 0],
        battery,
      );
      cap.rotation.z = Math.PI / 2;
      kit.text("−", 0.6, "#ffffff", [-0.4, 0, 0.32], battery);
      kit.text("+", 0.6, "#ffffff", [0.48, 0, 0.32], battery);
      const bulb = kit.bulb([3.6, 1.2, 0]);
      const name = tag(kit, "");
      let drift = 0;
      const spot = (i: number, t: number, go: number) => {
        const [x, py, pz] = roam(i, t, [0, y, 0], [4.2, 1.2, 1], 1.8);
        return [((((x + 2.1 + go) % 4.2) + 4.2) % 4.2) - 2.1, py, pz] as const;
      };
      return ({ t, dt, v }) => {
        const strong = Math.abs(v.d) ** 0.7 * (v.d < 0 ? 0.72 : 1);
        drift += dt * (0.12 + 0.9 * strong);
        const [ne, nh] = [count(v.d), count(-v.d)];
        free.forEach((ball, i) => {
          ball.visible = i < ne;
          ball.position.set(...spot(i, t, drift));
        });
        empty.forEach((ball, i) => {
          ball.visible = i < nh;
          ball.position.set(...spot(i + 40, t, -drift * 0.7));
        });
        bulb.set(clamp(strong * 1.05));
        name(
          [0, y + 1.1],
          true,
          kind(v.d) === "pure" ? "Pure silicon" : `${kind(v.d)} silicon`,
        );
      };
    }

    kit.shadow(0, 0, 8, 3);
    const stand = kit.mesh(
      new THREE.ConeGeometry(0.62, 1.7, 4),
      kit.material("#475569"),
      [0, 0.85, 0],
    );
    stand.rotation.y = Math.PI / 4;
    const beam = kit.group([0, 1.75, 0]);
    kit.box([6.3, 0.13, 0.5], kit.metal("#94A3B8"), [0, 0, 0], beam);
    const axle = kit.cylinder(0.14, 0.7, kit.metal("#475569"), [0, 0, 0], beam);
    axle.rotation.x = Math.PI / 2;
    const bowls = [-2.6, 2.6].map((x, i) => {
      const bowl = kit.group([x, 0, 0]);
      const glass = kit.cylinder(
        0.98,
        1.5,
        kit.material(i ? "#FBD5D8" : "#FDF0B8", { opacity: 0.34 }),
        [0, 0.92, 0],
        bowl,
      );
      glass.renderOrder = 4;
      kit.cylinder(
        1.02,
        0.1,
        kit.material(i ? SOLID.hole : "#EAB308"),
        [0, 0.13, 0],
        bowl,
      );
      return bowl;
    });
    const names = [tag(kit, "", "#CA8A04"), tag(kit, "", SOLID.hole)];
    const plate = tag(kit, "");
    return ({ t, v }) => {
      const tilt = v.d * 0.3;
      beam.rotation.z = -tilt;
      bowls.forEach((bowl, i) => {
        const x = i ? 2.6 : -2.6;
        bowl.position.set(x * Math.cos(tilt), 1.75 - x * Math.sin(tilt), 0);
      });
      const [ne, nh] = [count(v.d), count(-v.d)];
      const fill = (
        ball: THREE.Object3D,
        bowl: THREE.Group,
        i: number,
        seen: boolean,
      ) => {
        ball.visible = seen;
        const [x, y, z] = roam(i, t, [0, 0.92, 0], [1.25, 1.15, 1.1], 1.6);
        ball.position.set(bowl.position.x + x, bowl.position.y + y, z);
      };
      free.forEach((ball, i) => fill(ball, bowls[0], i, i < ne));
      empty.forEach((ball, i) => fill(ball, bowls[1], i + 40, i < nh));
      names[0](
        [bowls[0].position.x, bowls[0].position.y + 2, 0],
        true,
        `electrons: ${scientific(electrons(v.d))}`,
      );
      names[1](
        [bowls[1].position.x, bowls[1].position.y + 2, 0],
        true,
        `holes: ${scientific(holes(v.d))}`,
      );
      plate(
        [0, 0.42, 0.75],
        true,
        kind(v.d) === "pure" ? "Pure crystal" : `${kind(v.d)} crystal`,
      );
    };
  },
};

export default function CarrierBalance() {
  return <Stage lab={lab} />;
}
