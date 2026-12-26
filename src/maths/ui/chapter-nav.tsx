"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BASE = "/maths/relations-and-functions";
const LINKS: [name: string, href: string, group: string][] = [
  ["Contents", BASE, ""],
  ["Ideas", `${BASE}/ideas/relations`, "ideas"],
  ["Sums", `${BASE}/sums/1-1`, "sums"],
  ["Variations", `${BASE}/variations/1-1`, "variations"],
  ["Formula sheets", `${BASE}/formulas/chapter`, "formulas"],
  ["Proofs", `${BASE}/practice/proofs`, "proofs"],
  ["Find the slip", `${BASE}/practice/slips`, "slips"],
  ["Board corner", `${BASE}/practice/board`, "board"],
];
export function ChapterNav() {
  const path = usePathname();
  const parts = path.slice(BASE.length + 1).split("/");
  const here = parts[0] === "practice" ? parts[1] : parts[0];
  return (
    <nav
      aria-label="Chapter"
      className="mx-screen overflow-x-auto border-b border-[var(--line)] bg-white"
    >
      <ul className="mx-auto flex max-w-6xl gap-1 px-3 sm:px-6">
        {LINKS.map(([name, href, group]) => (
          <li key={name} className="shrink-0">
            <Link
              href={href}
              aria-current={here === group ? "page" : undefined}
              className={`block border-b-[3px] px-3 py-3 text-[14px] font-semibold ${here === group ? "border-[var(--red)] text-[var(--ink)]" : "border-transparent text-[var(--soft)] hover:text-[var(--ink)]"}`}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Links between the pages of one kind. */
export function Tabs({
  list,
  here,
}: {
  list: { id: string; name: string; href: string }[];
  here: string;
}) {
  return (
    <div className="mx-screen mb-6 flex flex-wrap gap-2">
      {list.map(({ id, name, href }) => (
        <Link
          key={id}
          href={href}
          aria-current={id === here ? "page" : undefined}
          className={`rounded-full border-2 px-4 py-1.5 text-[14px] font-semibold ${id === here ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--line)] bg-white text-[var(--soft)] hover:border-[var(--ink)]"}`}
        >
          {name}
        </Link>
      ))}
    </div>
  );
}
export function Title({
  children,
  about,
}: {
  children: React.ReactNode;
  about?: string;
}) {
  return (
    <header className="mb-5">
      <h1 className="mx-pen text-[36px] leading-tight sm:text-[44px]">
        {children}
      </h1>
      {about && (
        <p className="mt-1 max-w-3xl text-[16px] leading-7 text-[var(--soft)]">
          {about}
        </p>
      )}
    </header>
  );
}
