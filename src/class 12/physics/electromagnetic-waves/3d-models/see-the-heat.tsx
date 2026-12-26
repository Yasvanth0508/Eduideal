"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  mixColor,
  num,
  rod,
  smooth,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

/** False colours of a thermal camera, from cold to hot. */
const STOPS = [
  "#1E1B4B",
  "#4338CA",
  "#A21CAF",
  "#EF4444",
  "#F59E0B",
  "#FEF08A",
];
const thermal = (celsius: number) => {
  const place = clamp(celsius / 72, 0, 0.999) * (STOPS.length - 1);
  const i = Math.floor(place);
  return mixColor(STOPS[i], STOPS[i + 1], place - i);
};
const CODE = [1, 0, 1, 1, 0, 1, 0, 0];
const lab: Lab = {
  title: "Seeing with Heat",
  badge: "Infrared rays",
  view: { position: [0.4, 3.1, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "t",
      label: "Temperature of the tea",
      unit: "°C",
      min: 5,
      max: 95,
      step: 5,
      initial: 85,
      modes: ["camera"],
    },
    {
      id: "g",
      label: "Picture on the screen",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      modes: ["camera"],
      display: (value) => (value > 0.5 ? "infrared" : "visible light"),
    },
    {
      id: "p",
      label: "Press the button",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["remote"],
      display: (value) => (value > 0.5 ? "TV on" : "TV off"),
    },
  ],
  readouts: (v, mode) =>
    mode === "camera"
      ? [
          ["Tea", `${num(v.t, 0)} °C`],
          ["Hand", "33 °C"],
          ["Ice", "0 °C"],
          ["Source of infrared rays", "every warm body"],
        ]
      : [
          ["Infrared LED", "about 940 nm"],
          ["Can you see it?", "no, the eye stops near 750 nm"],
        ],
  modes: [
    {
      id: "camera",
      label: "Thermal camera",
      steps: [
        {
          title: "Three things on a table",
          text: "A cup of tea, a hand and an ice cube. In visible light you cannot tell how hot the tea is.",
          set: { t: 85, g: 0 },
        },
        {
          title: "Switch to infrared",
          text: "All warm bodies send out infrared rays, because their molecules vibrate. The camera turns them into colours: yellow is hot, dark blue is cold.",
          set: { t: 85, g: 1 },
        },
        {
          title: "Let the tea cool",
          text: "A cooler cup sends out much weaker rays. At the temperature of the hand both have the same colour.",
          set: { t: 35, g: 1 },
        },
        {
          title: "Iced tea",
          text: "Cold things are not dark for the camera because of their paint, but because they send out little infrared.",
          set: { t: 5, g: 1 },
        },
      ],
      legend: [
        ["#FEF08A", "Very hot"],
        ["#EF4444", "Warm"],
        ["#4338CA", "Cold"],
        [INK.heat, "Infrared rays"],
      ],
      takeaway:
        "Infrared rays are heat waves. Thermal cameras, weather satellites and night vision use them.",
    },
    {
      id: "remote",
      label: "TV remote",
      steps: [
        {
          title: "An invisible lamp",
          text: "At the tip of the remote control sits a small infrared lamp. Our eyes cannot see its light.",
          set: { p: 0 },
        },
        {
          title: "Press the button",
          text: "The lamp flashes a pattern of long and short pauses. A sensor in the TV reads the code and switches on.",
          set: { p: 1 },
        },
        {
          title: "Press again",
          text: "The same trick switches it off.",
          set: { p: 0 },
        },
      ],
      legend: [
        [INK.heat, "Pulses of infrared light"],
        [INK.current, "Infrared sensor"],
      ],
      takeaway:
        "The remote sends a code of infrared pulses, not a steady light.",
    },
  ],
  build(kit, mode) {
    if (mode === "remote") {
      kit.shadow(-2.6, 0, 3, 2);
      kit.shadow(2.2, 0, 4, 2.4);
      const remote = kit.group([-3, 1.55, 0.2]);
      remote.rotation.z = 0.12;
      kit.box([1.7, 0.3, 0.72], kit.material("#1F2937"), [0, 0, 0], remote);
      for (let i = 0; i < 8; i++)
        kit.cylinder(
          0.075,
          0.06,
          kit.material("#94A3B8"),
          [-0.6 + (i % 4) * 0.26, 0.17, -0.14 + Math.floor(i / 4) * 0.28],
          remote,
        );
      const key = kit.cylinder(
        0.11,
        0.1,
        kit.material(INK.current),
        [0.56, 0.18, 0],
        remote,
      );
      const lamp = kit.ion("", "#7F1D1D", 0.13, remote);
      lamp.position.set(0.9, 0.02, 0);
      kit.box([3.1, 1.95, 0.16], kit.material("#111827"), [2.35, 2.35, 0]);
      kit.box([0.3, 0.45, 0.3], kit.material("#334155"), [2.35, 1.15, 0]);
      kit.box([1.4, 0.08, 0.7], kit.material("#334155"), [2.35, 0.9, 0]);
      const glass = new THREE.MeshBasicMaterial({ color: "#0F172A" });
      kit.box([2.85, 1.65, 0.02], glass, [2.35, 2.38, 0.1]).userData.lift = 0.4;
      const picture = [
        "#EF4444",
        "#F59E0B",
        "#FACC15",
        "#22C55E",
        "#38BDF8",
        "#6366F1",
      ].map((tone, i) => {
        const bar = kit.box(
          [2.7 / 6, 1.5, 0.02],
          new THREE.MeshBasicMaterial({ color: tone }),
          [1.225 + i * 0.45, 2.38, 0.13],
        );
        bar.userData.lift = 0.7;
        return bar;
      });
      const sensor = kit.ion("", INK.current, 0.07);
      sensor.position.set(0.98, 1.47, 0.14);
      const pulses = CODE.map(() => string(kit, INK.heat, 0.04));
      const code = CODE.map((bit, i) => {
        const cell = kit.box(
          [0.26, 0.3, 0.05],
          kit.material(bit ? INK.heat : "#E2E8F0"),
          [-3.4 + i * 0.32, 3.55, 0],
        );
        return cell;
      });
      kit.label("Code of the pulses", [-2.3, 4.05, 0], { tone: INK.heat });
      const word = kit.label("", [2.35, 3.75, 0]);
      let was = -1;
      let clock = 99;
      let on = 0;
      return ({ dt, v }) => {
        const wanted = v.p > 0.5 ? 1 : 0;
        if (wanted !== was) {
          if (was >= 0 || wanted) clock = 0;
          was = wanted;
        }
        clock += dt;
        const gap = 0.32;
        key.position.y = clock < 0.35 ? 0.13 : 0.18;
        const now = Math.floor(clock / gap);
        const lit = clock < CODE.length * gap && CODE[now] === 1;
        (
          lamp.children[0] as THREE.Mesh<
            THREE.BufferGeometry,
            THREE.MeshStandardMaterial
          >
        ).material.color.set(lit ? "#FB923C" : "#7F1D1D");
        lamp.scale.setScalar(lit ? 1.5 : 1);
        code.forEach((cell, i) => cell.scale.setScalar(i === now ? 1.25 : 1));
        pulses.forEach((pulse, i) => {
          const head = -2.05 + (clock - i * gap) * 2.4;
          const tail = head - gap * 2.4 * 0.86;
          const a = Math.max(-2.05, tail);
          const b = Math.min(0.92, head);
          pulse.draw(
            Array.from({ length: 41 }, (_, k): V3 => {
              const x = a + ((b - a) * k) / 40;
              return [
                x,
                1.68 - (x + 2.05) * 0.07 + Math.sin(x * 26) * 0.12,
                0.2,
              ];
            }),
            CODE[i] === 1 && b - a > 0.08,
          );
        });
        if (clock > CODE.length * gap + 1.25)
          on += (wanted - on) * Math.min(1, dt * 5);
        picture.forEach((bar, i) => {
          bar.visible = on > 0.03;
          bar.scale.y = Math.max(0.01, smooth(on, i * 0.08, 0.5 + i * 0.08));
        });
        word(on > 0.5 ? "TV on" : "TV off");
      };
    }
    kit.shadow(-2.2, 0, 4.6, 2.8);
    kit.shadow(2.35, 0, 3, 2);
    kit.box([4.2, 0.12, 1.9], kit.material("#C8A27A"), [-2.05, 0.75, 0]);
    for (const x of [-3.9, -0.2])
      for (const z of [-0.8, 0.8])
        rod(kit, "#A97C4E", 0.06)([x, 0.72, z], [x, 0.02, z]);
    /** Builds the three things once for the table and once for the screen. */
    const things = (parent: THREE.Object3D, flat: boolean) => {
      const paint = (tone: string) =>
        flat
          ? new THREE.MeshBasicMaterial({ color: tone })
          : kit.material(tone, { roughness: 0.45 });
      const cup = paint("#F1F5F9");
      const tea = paint("#92400E");
      const skin = paint("#EDBB95");
      const ice = paint("#BAE6FD");
      kit.cylinder(0.42, 0.75, cup, [-1.15, 0.38, 0], parent);
      const top = kit.cylinder(0.36, 0.03, tea, [-1.15, 0.77, 0], parent);
      top.userData.lift = 0.4;
      const handle = kit.mesh(
        new THREE.TorusGeometry(0.2, 0.05, 8, 24),
        cup,
        [-1.62, 0.4, 0],
        parent,
      );
      handle.userData.lift = -0.2;
      const palm = kit.mesh(
        new THREE.SphereGeometry(0.34, 22, 16),
        skin,
        [0.05, 0.42, 0],
        parent,
      );
      palm.scale.set(0.95, 1.1, 0.55);
      for (let i = 0; i < 4; i++) {
        const x = -0.2 + i * 0.165;
        const tall = [0.42, 0.52, 0.5, 0.38][i];
        kit.cylinder(0.075, tall, skin, [x, 0.72 + tall / 2, 0], parent);
        kit.mesh(
          new THREE.SphereGeometry(0.076, 12, 10),
          skin,
          [x, 0.72 + tall, 0],
          parent,
        );
      }
      const thumb = kit.cylinder(0.08, 0.42, skin, [0.42, 0.62, 0.02], parent);
      thumb.rotation.z = -0.75;
      kit.box([0.5, 0.5, 0.5], ice, [1.2, 0.26, 0], parent).rotation.y = 0.4;
      return { cup, tea, skin, ice };
    };
    const table = kit.group([-2.05, 0.82, 0.1]);
    things(table, false);
    const board = kit.group([2.4, 2.25, 0]);
    kit.box([3.05, 2.35, 0.14], kit.material("#1F2937"), [0, 0, 0], board);
    kit.cylinder(0.07, 1.1, kit.material("#475569"), [2.4, 0.55, -0.05]);
    const back = new THREE.MeshBasicMaterial({ color: "#1E1B4B" });
    kit.box([2.8, 2.1, 0.02], back, [0, 0, 0.08], board).userData.lift = 0.3;
    const small = kit.group([0, -0.72, 0.42], board);
    small.scale.setScalar(0.82);
    const screen = things(small, true);
    small.traverse((part) => {
      if (part instanceof THREE.Mesh)
        part.userData.lift = (part.userData.lift ?? 0) + 1.6;
    });
    const rays = [-3.2, -2, -0.85].map((x) => ({
      x,
      lines: Array.from({ length: 2 }, () => string(kit, INK.heat, 0.028)),
    }));
    const word = kit.label("", [2.4, 3.8, 0], { tone: INK.heat });
    const tag = kit.label("", [-3.2, 2.75, 0.2], { tone: INK.heat });
    const plain = {
      cup: "#F1F5F9",
      tea: "#92400E",
      skin: "#EDBB95",
      ice: "#BAE6FD",
    };
    const steam = Array.from({ length: 5 }, () => kit.ion("", "#E2E8F0", 0.07));
    let look = 0;
    return ({ dt, t, v }) => {
      look += ((v.g > 0.5 ? 1 : 0) - look) * Math.min(1, dt * 5);
      const heat = { cup: v.t * 0.86 + 3, tea: v.t, skin: 33, ice: 0 };
      (Object.keys(plain) as (keyof typeof plain)[]).forEach((name) =>
        screen[name].color
          .copy(mixColor(plain[name], "#000000", 0))
          .lerp(thermal(heat[name]), look),
      );
      back.color
        .copy(mixColor("#CBD5E1", "#000000", 0))
        .lerp(thermal(20), look);
      const temps = [v.t, 33, 0];
      rays.forEach(({ x, lines }, k) => {
        // The rays grow with the fourth power of the absolute temperature.
        const strong = ((temps[k] + 273) / 368) ** 4;
        lines.forEach((line, i) => {
          const shift = (i - 0.5) * 0.36;
          line.draw(
            Array.from({ length: 41 }, (_, j): V3 => {
              const u = j / 40;
              return [
                x + shift + Math.sin(u * 15 - t * 7) * 0.09 * strong * 1.5,
                (k === 2 ? 1.55 : 2) + u * (0.25 + strong * 0.75),
                0.1,
              ];
            }),
          );
        });
      });
      steam.forEach((puff, i) => {
        const u = (t * 0.45 + i / 5) % 1;
        puff.visible = v.t > 55;
        puff.position.set(
          -3.2 + Math.sin(u * 6 + i) * 0.14,
          1.75 + u * 0.7,
          -0.1,
        );
        puff.scale.setScalar(Math.max(0.01, (1 - u) * clamp((v.t - 50) / 40)));
      });
      word(look > 0.5 ? "Infrared picture" : "Ordinary picture");
      tag(`${num(v.t, 0)} °C`);
    };
  },
};

export default function SeeTheHeat() {
  return <Stage lab={lab} />;
}
