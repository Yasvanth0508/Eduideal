import React from "react";

export interface FooterProps {
  className?: string;
}

export function Footer({ className = "" }: FooterProps) {
  return (
    <footer
      className={`py-6 text-center text-xs text-neutral-500 ${className}`.trim()}
    >
      EDUiDEAL Academy &copy; 2027 — Digitalized Learning World
    </footer>
  );
}

export default Footer;
