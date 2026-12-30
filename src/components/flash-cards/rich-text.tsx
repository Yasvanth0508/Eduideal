import React from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { TONES, type Tone } from "./flash-card-types";

export function InlineMath({ tex }: { tex: string }) {
  return (
    <span className="mx-0.5 inline-block align-middle leading-none [&_.katex-display]:!m-0 [&_.katex-display]:!inline-block">
      <MathFormula expression={tex} display={false} />
    </span>
  );
}

const TOKEN = /(\$[^$]+\$|\*\*[^*]+\*\*)/g;

/**
 * $math$   -> inline KaTeX
 * **text** -> highlighted phrase, or bold text when `strong` has its classes
 */
export function RichText({
  text,
  tone = "sky",
  highlight = true,
  strong,
}: {
  text: string;
  tone?: Tone;
  highlight?: boolean;
  strong?: string;
}) {
  return (
    <>
      {text
        .split(TOKEN)
        .filter(Boolean)
        .map((part, i) => {
          if (part.length > 2 && part.startsWith("$") && part.endsWith("$")) {
            return <InlineMath key={i} tex={part.slice(1, -1)} />;
          }
          if (
            highlight &&
            part.length > 4 &&
            part.startsWith("**") &&
            part.endsWith("**")
          ) {
            if (strong) {
              return (
                <strong key={i} className={strong}>
                  <RichText text={part.slice(2, -2)} highlight={false} />
                </strong>
              );
            }
            return (
              <mark
                key={i}
                className={`rounded px-1 text-inherit ${TONES[tone].mark}`}
              >
                <RichText text={part.slice(2, -2)} highlight={false} />
              </mark>
            );
          }
          return <React.Fragment key={i}>{part}</React.Fragment>;
        })}
    </>
  );
}
