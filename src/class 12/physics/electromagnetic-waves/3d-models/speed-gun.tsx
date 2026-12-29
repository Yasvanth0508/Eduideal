"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  num,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

const GUN = -3.1;
const lab: Lab = {
  title: "How Fast Was That Ball?",
  badge: "Microwaves: radar",
  view: { position: [0.6, 3.3, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "v",
      label: "Speed of the ball",
      unit: "km/h",
      min: 0,
      max: 160,
      step: 5,
      initial: 140,
    },
  ],
  readouts: ({ v }) => [
    ["Microwave of the gun (example)", "24 GHz, λ = 1.25 cm"],
    ["Change of the frequency 2v/λ", `${num((2 * (v / 3.6)) / 0.0125, 0)} Hz`],
    ["Speed on the display", `${num(v, 0)} km/h`],
  ],
  modes: [
    {
      id: "ball",
      label: "Radar speed gun",
      steps: [
        {
          title: "Send microwaves",
          text: "The gun sends out microwaves of one fixed frequency. They run to the ball with the speed of light.",
          set: { v: 0 },
        },
        {
          title: "Catch the echo",
          text: "The ball reflects a part of them. From a ball at rest the echo has the same wavelength.",
          set: { v: 0 },
        },
        {
          title: "Now the ball flies",
          text: "The ball runs towards the waves and squeezes them together. The echo comes back with a shorter wavelength and a higher frequency.",
          equation: "faster ball → higher frequency",
          set: { v: 140 },
        },
        {
          title: "A slow ball",
          text: "The echo is changed only a little. From this change the gun calculates the speed. In the picture the change is drawn much too large.",
          set: { v: 60 },
        },
      ],
      legend: [
        [INK.velocity, "Microwave from the gun"],
        [INK.voltage, "Echo from the ball"],
        [INK.current, "Cricket ball"],
      ],
      takeaway:
        "Microwaves are short enough to form narrow beams. So radar can find aircraft, cars and cricket balls.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.4, 2.4);
    const Y = 2.35;
    const grass = kit.box(
      [8, 0.06, 2.2],
      kit.material("#A7D7A0"),
      [0, 0.03, 0],
    );
    grass.userData.lift = -3;
    kit.box(
      [5, 0.04, 0.8],
      kit.material("#E5D3A8"),
      [0.6, 0.08, 0],
    ).userData.lift = -2;
    for (const z of [-0.2, 0, 0.2])
      rod(kit, "#E2B872", 0.035)([-1.75, 0.08, z], [-1.75, 0.95, z]);
    // Radar gun on a stand
    kit.cylinder(0.07, 1.7, kit.material("#64748B"), [GUN, 0.95, 0]);
    kit.box([0.85, 0.62, 0.6], kit.material("#334155"), [GUN, Y - 0.02, 0]);
    const horn = kit.mesh(
      new THREE.CylinderGeometry(0.42, 0.24, 0.42, 28, 1, true),
      kit.material("#475569", { side: THREE.DoubleSide }),
      [GUN + 0.62, Y, 0],
    );
    horn.rotation.z = -Math.PI / 2;
    const meter = kit.meter([GUN + 0.05, 3.65, 0]);
    // Ball with a seam
    const ball = kit.group([2, Y, 0]);
    kit.mesh(
      new THREE.SphereGeometry(0.34, 30, 22),
      kit.material(INK.current, { clearcoat: 1 }),
      [0, 0, 0],
      ball,
    );
    for (const s of [-0.05, 0.05]) {
      const seam = kit.mesh(
        new THREE.TorusGeometry(0.338, 0.014, 6, 44),
        kit.material("#F8FAFC"),
        [0, 0, s],
        ball,
      );
      seam.userData.lift = 0.3;
    }
    const out = string(kit, INK.velocity, 0.04);
    const echo = string(kit, INK.voltage, 0.04);
    kit.label("sent out", [-0.6, 3.35, 0], { tone: INK.velocity });
    const back = kit.label("", [-0.6, 1.2, 0], { tone: INK.voltage });
    const go = vector(kit, INK.dark, 0.05);
    let x = 3.2;
    let phase = 0;
    let shown = 0;
    return ({ dt, t, v }) => {
      const speed = v.v / 160;
      x -= speed * dt * 1.35;
      if (x < -0.9) x = 3.4;
      if (v.v < 1) x += (2.2 - x) * Math.min(1, dt * 3);
      ball.position.set(x, Y, 0);
      ball.rotation.z = t * speed * 7;
      phase += dt * 1.6;
      const from = GUN + 0.85;
      const to = x - 0.36;
      const line = (lambda: number, sense: number, y: number, wide: number) =>
        Array.from({ length: 161 }, (_, i): V3 => {
          const px = from + (i / 160) * (to - from);
          return [
            px,
            y + Math.sin(((px - sense * phase) / lambda) * Math.PI * 2) * wide,
            0,
          ];
        });
      out.draw(line(0.62, 1, Y + 0.34, 0.15), to - from > 0.3);
      echo.draw(
        line(0.62 / (1 + speed * 0.95), -1, Y - 0.34, 0.12),
        to - from > 0.3,
      );
      back(v.v < 3 ? "echo: same wavelength" : "echo: shorter wavelength");
      go(
        [x - 0.45, Y + 0.85, 0],
        [x - 0.45 - speed * 1.1, Y + 0.85, 0],
        speed > 0.04,
      );
      shown += (v.v - shown) * Math.min(1, dt * 3);
      meter.set(`${num(shown, 0)} km/h`);
    };
  },
};

export default function SpeedGun() {
  return <Stage lab={lab} />;
}
