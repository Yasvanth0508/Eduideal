"use client";

import React from "react";
import { num, smooth, Stage, type Lab } from "../../shared/lab";
import {
  bar,
  beam,
  crystal,
  eye,
  pointer,
  RAY,
  sparks,
  tag,
  throughBlock,
  type P,
  type Wall,
} from "../../shared/optics";

const INDEX = 1.52;
const walls = (corners: P[]): Wall[] =>
  corners.map((a, i) => ({ a, b: corners[(i + 1) % corners.length] }));

const lab: Lab = {
  title: "Prisms as Mirrors",
  badge: "45° > i_c",
  night: true,
  view: { position: [0.9, 3, 8.9], target: [0, 2, 0] },
  readouts: (_, mode) => [
    ["Critical angle of the glass", "41.1°"],
    ["Angle at the inner face", mode === "flip" ? "73°" : "45°"],
    [
      "The light is turned by",
      mode === "right"
        ? "90°"
        : mode === "back"
          ? "180°"
          : mode === "flip"
            ? "0°, image inverted"
            : "90° + 90°",
    ],
  ],
  modes: [
    {
      id: "right",
      label: "Turn by 90°",
      steps: [
        {
          title: "Straight into the glass",
          text: "This prism has angles of 45°, 90° and 45°. The two rays fall along the normal on the first face, so they are not bent.",
        },
        {
          title: "A perfect mirror",
          text: "Inside they meet the long face at 45°. The critical angle of this glass is about 41°, so all the light is reflected. The rays leave the prism turned by 90°.",
          equation: "i = 45° > i_c",
        },
      ],
      legend: [
        [RAY.red, "Ray A"],
        [RAY.cyan, "Ray B"],
      ],
      takeaway:
        "A right-angled prism reflects all the light. A silvered mirror always loses a few percent.",
    },
    {
      id: "back",
      label: "Turn by 180°",
      steps: [
        {
          title: "In through the long face",
          text: "The same prism, turned round. The rays enter through the long face and meet the first short face at 45°.",
        },
        {
          title: "Two reflections",
          text: "They are totally reflected twice and come back parallel to the way they came. Ray A and ray B have changed places, so the image is upside down.",
          equation: "2 × 90° = 180°",
        },
      ],
      legend: [
        [RAY.red, "Ray A"],
        [RAY.cyan, "Ray B"],
      ],
      takeaway:
        "Binoculars use such prisms. They fold the light path and turn the image upright.",
    },
    {
      id: "flip",
      label: "Turn the image over",
      steps: [
        {
          title: "Bent to the long face",
          text: "The rays now fall on a sloping face, parallel to the long side. They are refracted towards the long face.",
        },
        {
          title: "Upside down, same size",
          text: "After one total reflection the rays leave in their first direction. But ray A was above and is now below. The image is inverted and its size has not changed.",
          equation: "Inverted, same size",
        },
      ],
      legend: [
        [RAY.red, "Ray A"],
        [RAY.cyan, "Ray B"],
      ],
      takeaway:
        "One prism can turn a picture over without making it larger or smaller.",
    },
    {
      id: "scope",
      label: "Periscope",
      steps: [
        {
          title: "Look over a wall",
          text: "Two right-angled prisms stand at the ends of a tube. Light from the ship falls on the upper prism and is turned down.",
        },
        {
          title: "Down and out again",
          text: "The lower prism turns the light by 90° once more, into the eye. In a submarine the crew can see the ships above the water.",
          equation: "Two total internal reflections",
        },
      ],
      legend: [
        [RAY.sun, "Light from the ship"],
        [RAY.glass, "Glass prisms"],
      ],
      takeaway:
        "Good periscopes use prisms and not mirrors, because prisms give a clear and bright image.",
    },
  ],
  build(kit, mode) {
    if (mode === "scope") {
      const x = 0.35;
      const top: P[] = [
        [x - 0.45, 3.05],
        [x + 0.45, 3.05],
        [x - 0.45, 3.95],
      ];
      const low: P[] = [
        [x + 0.45, 0.65],
        [x + 0.45, 1.55],
        [x - 0.45, 1.55],
      ];
      crystal(kit, bar(top, 0.8), [0, 0, 0], { opacity: 0.4 });
      crystal(kit, bar(low, 0.8), [0, 0, 0], { opacity: 0.4 });
      const tube = kit.material("#7E93B8", { opacity: 0.2 });
      kit.box([1.1, 3.6, 1], tube, [x, 2.3, 0]).userData.lift = -0.5;
      // Water and a small ship.
      kit.box(
        [3.4, 0.5, 2],
        kit.material("#2F7FD0", { opacity: 0.5 }),
        [-2.5, 2.55, 0],
      );
      const ship = kit.group([-2.75, 2.85, 0]);
      const hull = kit.material("#D9363E");
      kit.box([1.25, 0.24, 0.5], hull, [0, 0.08, 0], ship);
      kit.box(
        [0.6, 0.26, 0.36],
        kit.material("#F1F5F9"),
        [-0.05, 0.32, 0],
        ship,
      );
      kit.cylinder(0.08, 0.4, kit.material("#F59E0B"), [0.05, 0.62, 0], ship);
      kit.cylinder(0.08, 0.36, kit.material("#F59E0B"), [-0.22, 0.6, 0], ship);
      kit.label("Ship", [-2.75, 4.05, 0]);
      const look = eye(kit, [3.1, 1.1, 0], 0.34);
      kit.label("Eye", [3.1, 1.75, 0]);
      kit.label("Prism 1", [x + 1.05, 3.6, 0]);
      kit.label("Prism 2", [x - 1.05, 0.8, 0]);
      const paths = [0.16, -0.16].map((shift): P[] => {
        const inY = 3.5 + shift;
        // Reflection at the 45° faces of both prisms.
        const first: P = [x - 0.45 + (3.95 - inY), inY];
        const second: P = [first[0], 1.55 - (first[0] - (x - 0.45))];
        return [[-2.1, inY], first, second, [2.8, second[1]]];
      });
      const lines = paths.map((path) => ({
        path,
        line: beam(kit, RAY.sun, { parts: 3, radius: 0.026 }),
        run: sparks(kit, RAY.sun, 3, 0.3),
      }));
      let clock = 0;
      let before = -1;
      return ({ t, dt, step }) => {
        clock = step === before ? clock + dt : 0;
        before = step;
        ship.position.y = 2.85 + 0.04 * Math.sin(t * 1.4);
        const share = step ? Math.max(0.5, smooth(clock, -1, 1.6)) : 0.5;
        lines.forEach(({ path, line, run }, i) => {
          line(path, true, share);
          run(path, t * 0.25 + i * 0.1, true, share);
        });
        look.rotation.z = 0;
      };
    }

    const shapes: Record<string, { corners: P[]; from: P[]; way: P }> = {
      right: {
        corners: [
          [-0.95, 1.05],
          [0.95, 1.05],
          [-0.95, 2.95],
        ],
        from: [
          [-3.1, 2.15],
          [-3.1, 1.65],
        ],
        way: [1, 0],
      },
      back: {
        corners: [
          [-0.35, 0.55],
          [1.15, 2.05],
          [-0.35, 3.55],
        ],
        from: [
          [-3.1, 2.95],
          [-3.1, 2.45],
        ],
        way: [1, 0],
      },
      flip: {
        corners: [
          [-2, 1.2],
          [2, 1.2],
          [0.75, 2.45],
          [-0.75, 2.45],
        ],
        from: [
          [-3.1, 1.95],
          [-3.1, 1.55],
        ],
        way: [1, 0],
      },
    };
    const { corners, from, way } = shapes[mode];
    crystal(kit, bar(corners, 1.2), [0, 0, 0], { opacity: 0.32 });
    const lines = from.map((start, i) => {
      const tone = i ? RAY.cyan : RAY.red;
      const path = throughBlock(start, way, walls(corners), INDEX, {
        reach: mode === "back" ? 2.9 : 1.6,
      });
      const torch = pointer(kit, tone);
      torch.aim(start, way);
      torch.group.scale.setScalar(0.85);
      return {
        path,
        line: beam(kit, tone, { parts: 6, radius: 0.026 }),
        run: sparks(kit, tone, 3, 0.28),
        start: tag(kit, i ? "B" : "A", tone),
        end: tag(kit, i ? "B′" : "A′", tone),
      };
    });
    const marks = lines[0].path.hits.filter(({ total }) => total);
    const names = marks.map(({ at, angle }) => {
      const label = tag(kit, `${num(angle, 0)}°`, RAY.sun);
      return { at, label };
    });
    let clock = 0;
    let before = -1;
    const early = mode === "back" ? 0.5 : mode === "flip" ? 0.42 : 0.62;
    return ({ t, dt, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      const share = step ? early + (1 - early) * smooth(clock, 0, 1.8) : early;
      lines.forEach(({ path, line, run, start, end }, i) => {
        line(path.points, true, share);
        run(path.points, t * 0.22, true, share);
        const first = path.points[0];
        start([first[0] + 0.35, first[1] + (i ? -0.26 : 0.26)]);
        const last = path.points[path.points.length - 1];
        const up = Math.abs(path.way[1]) > 0.5;
        end(
          [last[0] + (up ? 0 : path.way[0] * 0.25), last[1] + (up ? 0.2 : 0)],
          share > 0.97,
        );
      });
      names.forEach(({ at, label }, i) =>
        label(
          mode === "flip"
            ? [at[0], at[1] - 0.32]
            : [at[0] + 0.45, at[1] + (i ? -0.25 : 0.25)],
          step > 0,
        ),
      );
    };
  },
};

export default function PrismMirrors() {
  return <Stage lab={lab} />;
}
