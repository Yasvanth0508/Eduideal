"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, Stage, type Lab, type V3 } from "../../shared/lab";
import { compass, globe } from "../../shared/magnets";

const TILT = (11 * Math.PI) / 180;
const rad = (a: number) => (a * Math.PI) / 180;
/** Angle of the magnetic north from the true north, positive to the east. */
const angleAt = (longitude: number, latitude: number) => {
  const a = rad(longitude);
  const b = rad(latitude);
  const up = new THREE.Vector3(
    Math.cos(b) * Math.sin(a),
    Math.sin(b),
    Math.cos(b) * Math.cos(a),
  );
  const pole = new THREE.Vector3(Math.sin(TILT), Math.cos(TILT), 0);
  const north = new THREE.Vector3(0, 1, 0)
    .addScaledVector(up, -Math.sin(b))
    .normalize();
  const east = new THREE.Vector3()
    .crossVectors(new THREE.Vector3(0, 1, 0), up)
    .normalize();
  const flat = pole.clone().addScaledVector(up, -pole.dot(up)).normalize();
  return {
    angle: (Math.atan2(flat.dot(east), flat.dot(north)) * 180) / Math.PI,
    up,
  };
};
const lab: Lab = {
  title: "True North and Compass North",
  badge: "Magnetic declination",
  view: { position: [0.4, 3.6, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "lon",
      label: "Travel east or west",
      unit: "°",
      min: -80,
      max: 80,
      step: 5,
      initial: -50,
    },
    {
      id: "lat",
      label: "Travel north or south",
      unit: "°",
      min: -40,
      max: 60,
      step: 5,
      initial: 25,
    },
  ],
  readouts: (v) => {
    const { angle } = angleAt(v.lon, v.lat);
    return [
      [
        "Declination in this simple model",
        `${num(Math.abs(angle), 1)}° ${angle > 0.05 ? "east" : angle < -0.05 ? "west" : ""}`,
      ],
      [
        "Compass points",
        Math.abs(angle) < 0.5
          ? "to the true north"
          : `to the ${angle > 0 ? "right" : "left"} of the true north`,
      ],
    ];
  },
  modes: [
    {
      id: "map",
      label: "Two axes, two norths",
      steps: [
        {
          title: "Two axes",
          text: "The gold axis goes through the geographic poles. The purple axis goes through the magnetic poles. They do not coincide.",
          set: { lon: -50, lat: 25 },
        },
        {
          title: "Two meridians",
          text: "From your place draw one line to the geographic pole and one to the magnetic pole. The angle between them is the declination.",
        },
        {
          title: "On your compass",
          text: "The red needle points to the magnetic north. The gold mark shows the true north.",
          set: { lon: 0 },
        },
        {
          title: "A lucky line",
          text: "Here both poles lie in the same direction, so the declination is zero.",
          set: { lon: 80, lat: 20 },
        },
        {
          title: "Closer to the pole",
          text: "The angle grows quickly in high latitudes. Ships and planes must correct their course.",
          set: { lon: -10, lat: 60 },
        },
      ],
      legend: [
        [INK.gold, "Geographic axis and meridian"],
        [INK.voltage, "Magnetic axis and meridian"],
        [INK.positive, "Compass needle"],
      ],
      takeaway:
        "Declination is the angle between the geographic meridian and the magnetic meridian at a place.",
    },
  ],
  build(kit) {
    const C: V3 = [-1.7, 2.1, 0];
    const R = 1.5;
    kit.shadow(C[0], 0, 4.4, 2.8);
    kit.shadow(2.4, 0, 3, 2.4);
    globe(kit, C, R, undefined, 0.75);
    kit.cylinder(0.03, 3.9, kit.material(INK.gold), C);
    const magnetic = kit.cylinder(0.03, 3.9, kit.material(INK.voltage), C);
    magnetic.rotation.z = -TILT;
    kit.label("Geographic", [C[0] - 0.85, 4.1, 0], { tone: INK.gold });
    kit.label("Magnetic", [C[0] + 1.15, 4.05, 0], { tone: INK.voltage });
    const place = kit.ion("", "#16A34A", 0.12);
    const trails = [INK.gold, INK.voltage].map((color) =>
      Array.from({ length: 26 }, () => kit.ion("", color, 0.04)),
    );
    const dial = compass(kit, [2.4, 1.15, 0.4], 1.2);
    dial.group.rotation.x = 0.55;
    const mark = kit.box(
      [0.08, 0.05, 0.5],
      kit.material(INK.gold),
      [0, 0.13, -0.85],
      dial.group,
    );
    mark.userData.lift = 1.6;
    kit.text("N", 0.6, INK.gold, [0, 0.35, -1.5], dial.group);
    const tag = kit.label("", [2.4, 3.15, 0], { tone: INK.voltage });
    const poles = [
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(Math.sin(TILT), Math.cos(TILT), 0),
    ];
    let shown = 90;
    return ({ dt, v }) => {
      const { angle, up } = angleAt(v.lon, v.lat);
      place.position.set(
        C[0] + up.x * R * 1.03,
        C[1] + up.y * R * 1.03,
        up.z * R * 1.03,
      );
      trails.forEach((dots, k) =>
        dots.forEach((dot, i) => {
          // Shortest way over the globe from the place to the pole.
          const share = (i + 1) / dots.length;
          const whole = Math.acos(Math.min(1, up.dot(poles[k])));
          const a = Math.sin((1 - share) * whole) / Math.sin(whole);
          const b = Math.sin(share * whole) / Math.sin(whole);
          dot.position.set(
            C[0] + (up.x * a + poles[k].x * b) * R * 1.025,
            C[1] + (up.y * a + poles[k].y * b) * R * 1.025,
            (up.z * a + poles[k].z * b) * R * 1.025,
          );
        }),
      );
      shown += (90 - angle - shown) * Math.min(1, dt * 4);
      dial.set(shown);
      tag(
        `Declination ${num(Math.abs(angle), 0)}° ${angle > 0.5 ? "E" : angle < -0.5 ? "W" : ""}`,
      );
    };
  },
};

export default function Declination() {
  return <Stage lab={lab} />;
}
