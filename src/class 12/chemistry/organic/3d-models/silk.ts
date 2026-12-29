import {
  cloud,
  dice,
  disc,
  fadeOut,
  picture,
  type Theme,
} from "../../electrochemistry/3d-models/stage-themes";

const WIDE = 960;
const TALL = 640;

/**
 * Crimson silk: the background of the organic reactions. White in the middle,
 * so the molecules stand out, and soft rose with thin red threads around them.
 * It is painted by code and costs no download.
 */
export const SILK: Theme = {
  sky: () =>
    picture(WIDE, TALL, (paint) => {
      const back = paint.createRadialGradient(480, 285, 20, 480, 300, 620);
      back.addColorStop(0, "#FFFFFF");
      back.addColorStop(0.34, "#FEF4F5");
      back.addColorStop(0.7, "#F7D8DB");
      back.addColorStop(1, "#E8ACB2");
      paint.fillStyle = back;
      paint.fillRect(0, 0, WIDE, TALL);
      cloud(paint, [60, 470, 380, 270], "192,34,46", 0.2);
      cloud(paint, [910, 150, 340, 260], "192,34,46", 0.18);
      const thread = paint.createLinearGradient(0, 0, WIDE, 0);
      thread.addColorStop(0, "rgba(192,34,46,0.42)");
      thread.addColorStop(0.5, "rgba(192,34,46,0.08)");
      thread.addColorStop(1, "rgba(192,34,46,0.42)");
      paint.strokeStyle = thread;
      paint.lineWidth = 1.3;
      for (let i = 0; i < 26; i++) {
        paint.beginPath();
        paint.moveTo(-20, 210 + i * 13);
        paint.bezierCurveTo(
          190 + i * 5,
          560 + i * 3,
          770 - i * 7,
          585 + i * 2,
          980,
          120 + i * 17,
        );
        paint.stroke();
      }
      // Fine grain, so the soft colours fade without visible steps.
      const roll = dice(93);
      for (const color of ["rgba(255,255,255,0.22)", "rgba(30,41,59,0.03)"]) {
        paint.fillStyle = color;
        for (let i = 0; i < 4500; i++)
          paint.fillRect(roll() * WIDE, roll() * TALL, 1.5, 1.5);
      }
    }),
  lights: () =>
    picture(
      WIDE,
      TALL,
      (paint) => {
        const roll = dice(415);
        for (let i = 0; i < 16; i++) {
          const angle = roll() * Math.PI * 2;
          const reach = 0.72 + roll() * 0.32;
          const x = 480 + Math.cos(angle) * 460 * reach;
          const y = 300 + Math.sin(angle) * 300 * reach;
          const size = 6 + roll() * 9;
          const color = i % 2 ? "240,140,150" : "255,255,255";
          cloud(paint, [x, y, size, size], color, 0.6);
        }
      },
      true,
    ),
  floor: (paint, size) => {
    const half = size / 2;
    paint.strokeStyle = "rgba(206,96,106,0.5)";
    for (const [reach, thick] of [
      [0.4, 2.4],
      [0.62, 1.6],
      [0.86, 1.2],
    ]) {
      paint.lineWidth = thick;
      paint.beginPath();
      paint.arc(half, half, half * reach, 0, Math.PI * 2);
      paint.stroke();
    }
    fadeOut(paint, size, 0.4);
    disc(paint, size, [
      [0, "rgba(255,255,255,0.55)"],
      [0.5, "rgba(255,255,255,0.24)"],
      [1, "rgba(255,255,255,0)"],
    ]);
  },
  label: ["rgba(255,255,255,0.95)", "#e5e5e5"],
};
