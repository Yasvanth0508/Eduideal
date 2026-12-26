"use client";

import React, { useEffect, useRef } from "react";
import katex from "katex";

/** Formula on its own line. On a small screen it shrinks until it fits. */
export function Tex({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outer = box.current!;
    const inner = outer.firstElementChild as HTMLElement;
    const fit = () => {
      inner.style.fontSize = "";
      const line = inner.querySelector<HTMLElement>(".katex-display") ?? inner;
      const share = line.clientWidth / line.scrollWidth;
      if (share && share < 1)
        inner.style.fontSize = `${Math.max(0.66, share * 0.97) * 100}%`;
    };
    fit();
    // The maths font changes the width when it arrives.
    void document.fonts?.ready.then(fit);
    const watch = new ResizeObserver(fit);
    watch.observe(outer);
    return () => watch.disconnect();
  }, [children]);
  return (
    <div ref={box} className={className}>
      <div
        dangerouslySetInnerHTML={{
          __html: katex.renderToString(children, {
            throwOnError: false,
            strict: false,
            displayMode: true,
          }),
        }}
      />
    </div>
  );
}
