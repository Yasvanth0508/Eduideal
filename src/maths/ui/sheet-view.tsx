import React from "react";
import type { Sheet } from "../lib/types";
import { Picture } from "../visuals/picture";
import { Print } from "./print";
import { Tex } from "./text";

/** Formula sheet with small pictures. It can be printed. */
export function SheetView({ sheet }: { sheet: Sheet }) {
  return (
    <div>
      <div className="mx-screen mb-5">
        <Print />
      </div>
      {sheet.groups.map((group) => (
        <section key={group.title} className="mb-8">
          <h2 className="mx-pen mb-3 text-[27px] text-[var(--blue)]">
            {group.title}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 print:grid-cols-3 print:gap-2">
            {group.entries.map((entry) => (
              <article
                key={entry.name}
                className="mx-keep flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-white"
              >
                {entry.picture && (
                  <div
                    inert
                    className="mx-thumb mx-auto w-full max-w-[270px] px-3 pt-2 print:max-w-[130px]"
                  >
                    <Picture
                      spec={entry.picture.picture}
                      show={entry.picture.show}
                      controls={false}
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4 print:p-2">
                  <h3 className="text-[15px] font-bold">
                    {entry.name}
                    {entry.extra && (
                      <span className="ml-2 text-[12px] font-semibold text-[var(--amber)]">
                        extra
                      </span>
                    )}
                  </h3>
                  <Tex className="my-2 text-[var(--blue)]">{entry.tex}</Tex>
                  <p className="mt-auto text-[14px] leading-6 text-[var(--soft)]">
                    {entry.use}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
