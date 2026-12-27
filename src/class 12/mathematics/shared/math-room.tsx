"use client";

import React, { useEffect, useRef, type ReactNode } from "react";

/** Formulas never get smaller than this part of their normal size. */
const SMALLEST = 0.7;

/** Makes a formula a little smaller if it is wider than its place. */
function fit(host: HTMLElement) {
  const list = [...host.querySelectorAll<HTMLElement>(".katex")];
  for (const math of list) math.style.removeProperty("font-size");
  const sizes = list.map((math) => {
    const html = math.querySelector<HTMLElement>(".katex-html");
    if (!html) return null;
    const large = math.closest<HTMLElement>(".katex-display");
    let block = (large ?? math).parentElement;
    // A large formula stands in a box that can scroll.
    const passes = (box: CSSStyleDeclaration) =>
      large ? box.overflowX === "visible" : box.display.startsWith("inline");
    while (block && block !== host && passes(getComputedStyle(block)))
      block = block.parentElement;
    if (!block) return null;
    const { paddingLeft, paddingRight } = getComputedStyle(block);
    const need = large
      ? html.scrollWidth
      : Math.max(
          0,
          ...[...html.querySelectorAll<HTMLElement>(":scope > .base")].map(
            (base) => base.offsetWidth,
          ),
        );
    return {
      need,
      have:
        block.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight),
    };
  });
  const fonts = list.map((math) => parseFloat(getComputedStyle(math).fontSize));
  sizes.forEach((size, i) => {
    if (!size || size.have <= 0 || size.need <= size.have) return;
    const share = Math.max(SMALLEST, (size.have - 1) / size.need);
    list[i].style.setProperty(
      "font-size",
      `${(fonts[i] * share).toFixed(2)}px`,
      "important",
    );
  });
}

/** Place for texts with formulas. Long formulas fit on a phone too. */
export function MathRoom({
  children,
  className,
  still = false,
}: {
  children: ReactNode;
  className?: string;
  /** The texts inside never change. */
  still?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = box.current;
    if (!host) return;
    let wide = 0;
    let frame = 0;
    const later = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => fit(host));
    };
    const resize = new ResizeObserver(() => {
      if (host.clientWidth === wide) return;
      wide = host.clientWidth;
      later();
    });
    resize.observe(host);
    // New steps bring new formulas.
    const change = new MutationObserver(later);
    if (!still) change.observe(host, { childList: true, subtree: true });
    document.fonts.ready.then(later);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      change.disconnect();
    };
  }, [still]);
  return (
    <div ref={box} className={className}>
      {children}
    </div>
  );
}
