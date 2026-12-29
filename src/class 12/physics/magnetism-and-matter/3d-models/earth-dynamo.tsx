"use client";

import React from "react";
import * as THREE from "three";
import {
  fieldLine,
  flow,
  INK,
  lineOfForce,
  noise,
  Stage,
  vector,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { globe, poleField } from "../../shared/magnets";

const R = 1.05;
const lab: Lab = {
  title: "The Magnet Inside the Earth",
  badge: "Earth's magnetism",
  view: { position: [0.5, 3.2, 9], target: [0, 2.1, 0] },
  controls: [
    {
      id: "w",
      label: "Speed of the rotation",
      unit: "×",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0.5,
    },
  ],
  modes: [
    {
      id: "field",
      label: "Field round the earth",
      steps: [
        {
          title: "A tilted magnet",
          text: "The earth behaves like a huge bar magnet. Its axis is tilted by about 11° to the axis of rotation.",
          set: { w: 0.4 },
        },
        {
          title: "Which pole is in the north?",
          text: "The north end of a compass is pulled to the north. So the magnetic pole near the geographic north is a south pole in the sense of a bar magnet.",
        },
        {
          title: "The lines leave in the south",
          text: "Field lines come out in the southern half and enter in the northern half. They protect us from fast particles of the Sun.",
        },
      ],
      legend: [
        [INK.gold, "Axis of rotation"],
        [INK.voltage, "Magnetic axis"],
        [INK.magnetic, "Field line"],
      ],
      takeaway:
        "The field of the earth is like that of a dipole placed near its centre.",
    },
    {
      id: "core",
      label: "Inside: the dynamo",
      steps: [
        {
          title: "Cut the earth open",
          text: "Below the crust and the mantle lies the liquid outer core of molten iron. It begins about 3500 km from the centre.",
          set: { w: 0.5 },
        },
        {
          title: "Moving metal, large currents",
          text: "Heat and rotation keep the liquid metal moving. Huge electric currents flow in it.",
          set: { w: 0.8 },
        },
        {
          title: "Currents make the field",
          text: "These currents produce the magnetic field, like a current in a coil. This is the dynamo effect.",
          set: { w: 1 },
        },
        {
          title: "Other suggestions",
          text: "Ions in the upper atmosphere and the rotation of charged matter have also been named as causes. Their share is small.",
        },
      ],
      legend: [
        ["#C98A5B", "Mantle"],
        [INK.heat, "Liquid outer core"],
        [INK.gold, "Solid inner core"],
        [INK.current, "Electric current"],
      ],
      takeaway:
        "The most accepted cause is electric current in the molten metal of the core.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 5.6, 3);
    const C: V3 = [0, 2.1, 0];
    const tilt = (11 * Math.PI) / 180;
    if (mode === "core") {
      const stage = kit.group(C);
      const shells: [number, string, number][] = [
        [1.85, "#C98A5B", 0.28],
        [1.05, INK.heat, 0.4],
        [0.42, INK.gold, 1],
      ];
      shells.forEach(([radius, color, opacity], i) => {
        const shell = kit.mesh(
          new THREE.SphereGeometry(radius, 36, 24),
          kit.material(color, { opacity }),
          [0, 0, 0],
          stage,
        );
        shell.renderOrder = 3 - i;
      });
      kit.label("Mantle", [1.55, 1.35, 0.6], {
        parent: stage,
        tone: "#C98A5B",
      });
      kit.label("Liquid core", [1.95, 0, 0.6], {
        parent: stage,
        tone: INK.heat,
      });
      kit.label("Inner core", [0, -0.62, 0.9], {
        parent: stage,
        tone: INK.gold,
      });
      const rolls = [0.42, 0, -0.42].map((y) => {
        const r = Math.sqrt(0.75 * 0.75 - y * y * 0.6);
        return flow(
          kit,
          new THREE.CatmullRomCurve3(
            Array.from(
              { length: 18 },
              (_, k) =>
                new THREE.Vector3(
                  Math.cos((k * Math.PI) / 9) * r,
                  y,
                  Math.sin((k * Math.PI) / 9) * r,
                ),
            ),
            true,
          ),
          8,
          () => kit.ion("", INK.current, 0.085, stage),
          0.001,
        );
      });
      const drops = Array.from({ length: 18 }, (_, i) => ({
        ball: kit.ion("", "#FDBA74", 0.06, stage),
        a: noise(i, 1) * Math.PI * 2,
        u: noise(i, 2),
      }));
      const field = vector(kit, INK.magnetic, 0.08, stage);
      return ({ dt, t, v, step }) => {
        rolls.forEach((run) => run(dt, v.w * 0.16, step > 0));
        drops.forEach(({ ball, a, u }) => {
          const r = 0.5 + wrap(u + t * 0.09 * (0.3 + v.w)) * 0.5;
          const angle = a + t * v.w * 0.5;
          ball.position.set(
            Math.cos(angle) * r,
            Math.sin(a * 3) * 0.45,
            Math.sin(angle) * r,
          );
        });
        const size = step > 1 ? 0.6 + v.w * 1.1 : 0;
        field([0, size, 0.05], [0, -size - 0.3, 0.05], size > 0);
      };
    }
    const spin = globe(kit, C, R);
    const axis = kit.cylinder(0.025, 3.7, kit.material(INK.gold), C);
    axis.renderOrder = 0;
    const magnet = kit.group(C);
    magnet.rotation.z = -tilt;
    kit.cylinder(0.025, 3.6, kit.material(INK.voltage), [0, 0, 0], magnet);
    const field = poleField(0.32);
    const holder = kit.group([0, 0, 0], magnet);
    holder.rotation.z = -Math.PI / 2;
    for (const degrees of [38, 58, 80]) {
      for (const side of [1, -1]) {
        const angle = (degrees * Math.PI) / 180;
        const line = fieldLine(
          field,
          [Math.cos(angle) * R * 1.01, side * Math.sin(angle) * R * 1.01],
          (x, y) =>
            Math.hypot(x, y) < R || Math.abs(x) > 1.95 || Math.abs(y) > 3.6,
        );
        lineOfForce(kit, line, INK.magnetic, {
          radius: 0.024,
          heads: [0.5],
          parent: holder,
        });
        if (line[line.length - 1][0] > 1.9)
          lineOfForce(
            kit,
            line.map(([x, y]): V3 => [-x, y, 0]).reverse(),
            INK.magnetic,
            { radius: 0.024, heads: [0.5], parent: holder },
          );
      }
    }
    kit.label("Geographic north", [-1.35, 4.05, 0], { tone: INK.gold });
    kit.label("Magnetic axis, 11°", [1.6, 3.95, 0], { tone: INK.voltage });
    kit.label("Acts like a south pole", [2, 3.35, 0.2], {
      tone: "#2F6FE0",
      steps: [1],
    });
    kit.label("Acts like a north pole", [-2, 0.75, 0.2], {
      tone: "#D9363E",
      steps: [1],
    });
    return ({ dt, v }) => {
      spin.rotation.y += dt * v.w * 0.9;
    };
  },
};

export default function EarthDynamo() {
  return <Stage lab={lab} />;
}
