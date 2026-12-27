"use client";

import React, { useId, type ComponentType } from "react";
import { useLook } from "./device";
import { cardsHigh, FactCards, type Fact } from "./facts";
import type { Story } from "./frames";

/* A picture with cards: the scene stands on the right, or above the cards on
   a phone. */

export interface Scene {
  v: number;
  /** Size of the drawing. */
  W: number;
  H: number;
  phone: boolean;
  id: string;
}
export interface StageSpec {
  title: string;
  control: Omit<Story["control"], "id" | "step"> & { step?: number };
  cards: (v: number) => Fact[];
  caption: (v: number) => string;
  Draw: ComponentType<Scene>;
  ground?: string;
  /** Height of the drawing on a phone. */
  tall?: number;
  tests?: NonNullable<Story["facts"]>["pairs"];
  seconds?: number;
}
export function stage({
  title,
  control,
  cards,
  caption,
  Draw,
  ground = "#F0F9FF",
  tall = 296,
  tests,
  seconds,
}: StageSpec): Story {
  const count = cards(control.initial).length;
  const phoneHigh = tall + cardsHigh(count);
  return {
    title,
    control: {
      id: "v",
      step: (control.max - control.min) / 200,
      ...control,
    },
    readouts: (v) =>
      cards(v)
        .slice(0, 3)
        .map(({ name, value }) => [name, value]),
    phone: { view: [0, 0, 360, phoneHigh] },
    seconds,
    facts: tests && { range: [control.min, control.max], pairs: tests },
    caption,
    scene: function Stage({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const side = phone ? 0 : 184;
      const [W, H] = phone ? [360, tall] : [456, 380];
      return (
        <>
          <defs>
            <clipPath id={`${id}-stage`}>
              <rect width={W} height={H} />
            </clipPath>
          </defs>
          <rect
            width={phone ? 360 : 640}
            height={phone ? phoneHigh : 380}
            fill="#F8FAFC"
          />
          <g transform={`translate(${side} 0)`} clipPath={`url(#${id}-stage)`}>
            <rect width={W} height={H} fill={ground} />
            <Draw v={v} W={W} H={H} phone={phone} id={id} />
          </g>
          <FactCards list={cards(v)} phone={phone} top={H} />
        </>
      );
    },
  };
}
