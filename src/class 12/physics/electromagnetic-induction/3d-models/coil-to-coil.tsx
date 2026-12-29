"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  fieldLine,
  INK,
  lineOfForce,
  num,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { currentCoil, galvanometer, lead } from "../../shared/coils";
import { coilField } from "../../shared/magnets";

const lab: Lab = {
  title: "Two Coils That Talk Without a Wire",
  badge: "Mutual induction",
  view: { position: [0.8, 3.4, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "k",
      label: "Key of the primary coil",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "pressed" : "released"),
      modes: ["key"],
    },
    {
      id: "iron",
      label: "Iron rod through both coils",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "in" : "out"),
      modes: ["key"],
    },
    {
      id: "d",
      label: "Distance phone – pad",
      unit: "mm",
      min: 2,
      max: 40,
      step: 1,
      initial: 4,
      modes: ["phone"],
    },
    {
      id: "f",
      label: "Current in the pad",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      display: (value) => (value > 0.5 ? "alternating" : "steady"),
      modes: ["phone"],
    },
  ],
  modes: [
    {
      id: "key",
      label: "Key and galvanometer",
      steps: [
        {
          title: "No contact at all",
          text: "The primary coil has a battery and a key. The secondary coil has only a galvanometer. No wire joins the two.",
          set: { k: 0, iron: 0 },
        },
        {
          title: "Press the key",
          text: "The primary current grows and so does its field. Part of it passes through the secondary coil: the needle kicks for a moment.",
          equation: "φ₂ = M I₁",
          set: { k: 1 },
        },
        {
          title: "Keep it pressed",
          text: "Now the current is steady. The field is strong but constant, and the needle rests at zero.",
          set: { k: 1 },
        },
        {
          title: "Release the key",
          text: "The field dies away. The needle kicks to the other side.",
          equation: "ε₂ = −M dI₁/dt",
          set: { k: 0 },
        },
        {
          title: "Add an iron rod",
          text: "Iron guides much more flux to the secondary coil. The kick is far stronger.",
          set: { k: 1, iron: 1 },
        },
      ],
      legend: [
        [INK.copper, "Primary coil"],
        ["#0E9AA7", "Secondary coil"],
        [INK.magnetic, "Field of the primary coil"],
        [INK.current, "Current"],
      ],
      takeaway:
        "Only a changing primary current induces an emf in the secondary coil.",
    },
    {
      id: "phone",
      label: "Wireless charger",
      steps: [
        {
          title: "You use it every day",
          text: "A charging pad hides a flat primary coil. Its current alternates all the time, here shown in slow motion. The coil in the phone is the secondary coil.",
          set: { d: 4, f: 1 },
        },
        {
          title: "Lift the phone",
          text: "Fewer field lines reach the phone. The mutual inductance is small and the charging nearly stops.",
          set: { d: 34 },
        },
        {
          title: "What if the current were steady?",
          text: "The field is there, but it does not change. The phone gets nothing.",
          set: { d: 4, f: 0 },
        },
      ],
      legend: [
        [INK.copper, "Coil in the pad"],
        ["#0E9AA7", "Coil in the phone"],
        [INK.magnetic, "Field"],
      ],
      takeaway:
        "A wireless charger is mutual induction at work. It needs a changing current and a small distance.",
    },
  ],
  build(kit, mode) {
    if (mode === "phone") {
      kit.shadow(-0.6, 0, 6.4, 3.4);
      const spiral = (color: string, parent: THREE.Object3D) => {
        const points = Array.from({ length: 100 }, (_, i) => {
          const angle = (i / 99) * Math.PI * 2 * 4;
          const r = 0.45 + (i / 99) * 0.75;
          return new THREE.Vector3(
            Math.cos(angle) * r,
            0,
            -Math.sin(angle) * r,
          );
        });
        kit.mesh(
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(points),
            150,
            0.05,
            6,
          ),
          kit.metal(color),
          [0, 0, 0],
          parent,
        );
        return points;
      };
      const pad = kit.group([-0.9, 0.55, 0]);
      kit.cylinder(1.65, 0.22, kit.material("#334155"), [0, -0.2, 0], pad);
      const path = new THREE.CatmullRomCurve3(spiral(INK.copper, pad));
      const phone = kit.group([-0.9, 1, 0]);
      const second = new THREE.CatmullRomCurve3(spiral("#0E9AA7", phone));
      const body = kit.box(
        [1.75, 0.12, 3],
        kit.material("#475569", { opacity: 0.4 }),
        [0, 0.12, 0],
        phone,
      );
      body.userData.lift = 1;
      const dots = Array.from({ length: 10 }, () =>
        kit.ion("", INK.current, 0.08, pad),
      );
      const twins = Array.from({ length: 10 }, () =>
        kit.ion("", INK.current, 0.08, phone),
      );
      const field = Array.from({ length: 5 }, (_, i) => {
        const x = (i - 2) * 0.36;
        const bend = x * 0.55;
        const points: V3[] = Array.from({ length: 41 }, (_, k) => {
          const u = k / 40;
          return [x + bend * (u - 0.1) ** 2 * 1.6, u * 2.2, 0];
        });
        const up = lineOfForce(kit, points, "#60A5FA", {
          radius: 0.022,
          heads: [0.75],
          parent: pad,
        });
        const down = lineOfForce(kit, [...points].reverse(), "#60A5FA", {
          radius: 0.022,
          heads: [0.35],
          parent: pad,
        });
        return { up, down };
      });
      // Screen with the battery, standing beside the bench.
      const screen = kit.group([2.7, 2.1, 0]);
      kit.box([1.5, 2.5, 0.12], kit.material("#1F2937"), [0, 0, 0], screen);
      kit.box(
        [1.3, 2.25, 0.02],
        new THREE.MeshBasicMaterial({ color: "#0B1F17" }),
        [0, 0, 0.08],
        screen,
      ).userData.lift = 0.4;
      kit.box(
        [0.66, 1.3, 0.02],
        new THREE.MeshBasicMaterial({ color: "#E2E8F0" }),
        [0, 0.12, 0.1],
        screen,
      ).userData.lift = 0.6;
      const green = new THREE.MeshBasicMaterial({ color: "#22C55E" });
      const charge = kit.box([0.56, 1, 0.02], green, [0, 0, 0.12], screen);
      charge.userData.lift = 0.8;
      const word = kit.label("", [2.7, 3.65, 0], { tone: INK.good });
      let full = 0.25;
      let phase = 0;
      let first = 0;
      let other = 0;
      return ({ dt, v }) => {
        const lift = 0.32 + v.d * 0.035;
        phone.position.y = 0.55 + lift;
        const changing = v.f > 0.5;
        if (changing) phase += dt * 3.2;
        const current = changing ? Math.sin(phase) : 1;
        const emf = changing ? -Math.cos(phase) * 1 : 0;
        const link = Math.exp(-(v.d - 2) / 12);
        first = wrap(first + current * dt * 0.09);
        other = wrap(other + emf * link * dt * 0.09);
        dots.forEach((dot, i) =>
          path.getPointAt(wrap(first + i / 10), dot.position),
        );
        twins.forEach((dot, i) => {
          dot.visible = changing && link > 0.03;
          second.getPointAt(wrap(other + i / 10), dot.position);
        });
        field.forEach(({ up, down }) => {
          up.visible = current > 0.12;
          down.visible = current < -0.12;
          const tall = 0.35 + 0.65 * Math.abs(current);
          up.scale.y = down.scale.y = tall;
        });
        const power = changing ? link : 0;
        full += power * dt * 0.09;
        if (full > 1) full = 0.05;
        charge.scale.y = full;
        charge.position.y = 0.12 - 0.62 + (full * 1.0) / 2 + 0.12;
        word(
          power > 0.3
            ? `Charging: ${num(link * 100, 0)} %`
            : power > 0.02
              ? `Too far: ${num(link * 100, 0)} %`
              : "Not charging",
        );
      };
    }
    kit.shadow(0, 0, 8, 2.8);
    const Y = 2.75;
    const primary = currentCoil(kit, [-1.75, Y, 0], 0.72, 1.7, 6, {
      count: 18,
    });
    const secondary = currentCoil(kit, [1.55, Y, 0], 0.72, 1.7, 6, {
      count: 18,
      color: "#0E9AA7",
    });
    kit.label("Primary P₁P₂", [-1.75, 4.05, 0], { tone: INK.copper });
    kit.label("Secondary S₁S₂", [1.55, 4.05, 0], { tone: "#0E9AA7" });
    const meter = galvanometer(kit, [1.55, 0.82, 0.35], 0.95);
    for (const side of [-1, 1]) {
      lead(
        kit,
        [
          [1.55 + side * 0.85, Y, 0.72],
          [1.55 + side * 0.85, 2, 0.72],
          [1.55 + side * 0.5, 1.72, 0.5],
          [1.55 + side * 0.5, 1.4, 0.4],
        ],
        undefined,
        "#0E9AA7",
      );
      lead(kit, [
        [-1.75 + side * 0.85, Y, 0.72],
        [-1.75 + side * 0.85, 0.75, 0.72],
        [-1.75 + side * 0.6, 0.62, 0.6],
      ]);
    }
    // Battery box with a key that moves
    kit.box([1.4, 0.55, 0.6], kit.material("#334155"), [-1.75, 0.5, 0.5]);
    kit.text("+  −", 0.8, "#ffffff", [-1.75, 0.45, 0.83]);
    const button = kit.cylinder(
      0.2,
      0.22,
      kit.material(INK.current),
      [-1.75, 0.9, 0.5],
    );
    const rodBar = kit.cylinder(0.3, 6.2, kit.metal("#64748B"), [0, Y, 0]);
    rodBar.rotation.z = Math.PI / 2;
    const material = kit.material("#60A5FA", { opacity: 0.5 });
    // Real lines of the primary coil, traced from its middle in both directions.
    const field = coilField(
      Array.from({ length: 7 }, (_, i) => (i - 3) * 0.28),
      0.72,
    );
    const back = (x: number, y: number): [number, number] => {
      const [bx, by] = field(x, y);
      return [-bx, -by];
    };
    const loops = [0.12, 0.28, 0.43, 0.56].flatMap((start) =>
      [1, -1].map((side) => {
        const stop = (x: number, y: number) =>
          x < -2.3 ||
          x > 5 ||
          Math.abs(y) > 1.75 ||
          (Math.abs(x) < 0.03 && Math.abs(y) > 0.8);
        const ahead = fieldLine(field, [0, side * start], stop, 0.05, 260);
        const behind = fieldLine(back, [0, side * start], stop, 0.05, 260);
        const points = [...behind.reverse(), ...ahead.slice(1)];
        const group = lineOfForce(kit, points, "#60A5FA", {
          radius: 0.022,
          heads: [0.2, 0.5, 0.8],
        });
        group.position.set(-1.75, Y, 0.02);
        group.traverse((part) => {
          if (part instanceof THREE.Mesh) part.material = material;
        });
        return group;
      }),
    );
    let current = 0;
    let iron = 0;
    return ({ dt, v }) => {
      const on = v.k > 0.5;
      iron += ((v.iron > 0.5 ? 1 : 0) - iron) * Math.min(1, dt * 3);
      const before = current;
      current += ((on ? 1 : 0) - current) * Math.min(1, dt * 1.5);
      const link = 0.3 + iron * 0.7;
      const change = dt > 0 ? (current - before) / dt : 0;
      primary.run(dt, current * 0.12, current > 0.02);
      const emf = -link * change;
      secondary.run(dt, emf * 0.25);
      meter.set(emf * 1.05, dt);
      button.position.y = on ? 0.82 : 0.9;
      rodBar.visible = iron > 0.02;
      rodBar.position.x = -0.1 - (1 - iron) * 7;
      material.opacity = clamp(current * (0.45 + iron * 0.5));
      loops.forEach((group) => {
        group.visible = current > 0.04;
        group.scale.setScalar(0.7 + current * 0.3);
      });
    };
  },
};

export default function CoilToCoil() {
  return <Stage lab={lab} />;
}
