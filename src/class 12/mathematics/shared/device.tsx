"use client";

import React, { createContext, useContext, type ReactNode } from "react";

export interface Look {
  phone: boolean;
  /** Texts grow by this factor when the drawing gets small. */
  text: number;
}
const Context = createContext<Look>({ phone: false, text: 1 });
export const DeviceLook = Context.Provider;
export const useLook = () => useContext(Context);

/**
 * A drawing on the left and a graph on the right. On a phone the right part
 * moves below the left part.
 */
export function Split({
  left,
  right,
  from,
  to,
  below,
}: {
  left: ReactNode;
  right: ReactNode;
  /** Left edge of the drawing that a phone shows. */
  from: number;
  /** Top left corner of the right part. */
  to: [x: number, y: number];
  /** Its new corner on a phone. */
  below: [x: number, y: number];
}) {
  const { phone } = useLook();
  if (!phone)
    return (
      <>
        {left}
        {right}
      </>
    );
  return (
    <>
      <g transform={`translate(${-from} 0)`}>{left}</g>
      <rect y={below[1] - 12} width="640" height="600" fill="#F5F9FE" />
      <g transform={`translate(${below[0] - to[0]} ${below[1] - to[1]})`}>
        {right}
      </g>
    </>
  );
}
