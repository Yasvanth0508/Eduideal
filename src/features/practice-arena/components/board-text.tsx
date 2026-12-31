import React from "react";
import { MathFormula, MathText } from "@/components/ui/math-formula";

function OrDivider() {
  return <p className="py-1 text-center text-sm font-bold opacity-75">OR</p>;
}

/** The text of a board question. */
export function QuestionText({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2.5 break-words text-lg font-[550] leading-relaxed [word-spacing:0.09em] sm:text-[1.25rem]">
      {lines.map((line, index) =>
        line === "OR" ? (
          <OrDivider key={index} />
        ) : (
          <p key={index}>
            <MathText text={line} />
          </p>
        )
      )}
    </div>
  );
}

/** Splits LaTeX before each `=` that is not inside braces: "a = b = c" -> ["a", "= b", "= c"]. */
function splitAtEquals(latex: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < latex.length; index++) {
    const char = latex[index];
    if (char === "{") depth++;
    else if (char === "}") depth--;
    else if (char === "=" && depth === 0 && index > start) {
      parts.push(latex.slice(start, index).trim());
      start = index;
    }
  }
  parts.push(latex.slice(start).trim());
  return parts.filter(Boolean);
}

/** A centred equation. On narrow screens it continues on a new line that starts with "=". */
function Equation({ expression }: { expression: string }) {
  const statements = expression
    .replace(/\\;\\Rightarrow\\;/g, "\\qquad\\Rightarrow\\ ")
    .split("\\qquad")
    .map((statement) => statement.trim());

  return (
    <div className="flex flex-wrap items-baseline justify-center gap-x-5 gap-y-3 py-2">
      {statements.map((statement, index) => (
        <div
          key={index}
          className="flex max-w-full flex-wrap items-baseline justify-center gap-x-1.5 gap-y-3"
        >
          {splitAtEquals(statement).map((part, partIndex) => (
            <MathFormula
              key={partIndex}
              display={false}
              expression={`\\displaystyle ${part.replace(/^=/, "{}=")}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/** A model answer. The format is described in `board-types.ts`. */
export function AnswerText({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2.5 text-base leading-relaxed">
      {lines.map((line, index) => {
        if (line === "OR") return <OrDivider key={index} />;
        if (line.startsWith("**")) {
          return (
            <h3 key={index} className="pt-3 first:pt-0 text-base font-bold text-black">
              {line.slice(2, -2)}
            </h3>
          );
        }
        if (line.startsWith("$$")) {
          return <Equation key={index} expression={line.slice(2)} />;
        }
        if (line.startsWith("=> ")) {
          return (
            <p
              key={index}
              className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 font-semibold text-emerald-950"
            >
              {line.slice(3).replace("K_f", "Kf")}
            </p>
          );
        }
        return (
          <p key={index}>
            <MathText text={line} />
          </p>
        );
      })}
    </div>
  );
}
