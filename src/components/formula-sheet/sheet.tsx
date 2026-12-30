import React from "react";
import { Download } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { Burst, SheetIcon } from "./icons";
import type { SheetBox } from "./types";
import css from "./sheet.module.css";

/** Colour of each box, and a darker one for the words in it. */
const COLOURS = [
  ["#F0559B", "#C2186B"], // pink
  ["#4B9BFF", "#1560C2"], // blue
  ["#7ACB45", "#3B7D12"], // green
  ["#FF9640", "#BE5200"], // orange
  ["#B07AF5", "#7A34CC"], // purple
  ["#FBC92E", "#8F6400"], // yellow
  ["#2CC4B4", "#0A7468"], // teal
  ["#FB6A55", "#C62F1B"], // red
  ["#4B9BFF", "#1560C2"],
  ["#F0559B", "#C2186B"],
  ["#FBC92E", "#8F6400"],
  ["#7ACB45", "#3B7D12"],
];

type Doodle = React.ComponentType<{ className?: string }>;

export interface FormulaSheetProps {
  /** Name of the chapter, in the heading. */
  title: string;
  boxes: SheetBox[];
  /** Drawings beside the heading. */
  Left: Doodle;
  Right: Doodle;
  /** Meaning of the letters, in one line. */
  letters: string;
  /** Name of the PDF in public/formula-sheets. */
  pdf: string;
  /** Drawings that only this chapter has. */
  icons?: Record<string, React.ReactNode>;
  /** Boxes on each page of the PDF. All on one page by default. */
  perPage?: number[];
  /** For the PDF: no button, and one sheet for each page. */
  print?: boolean;
  /** Named in the line at the foot. */
  subject?: string;
}

/** All formulas of a chapter in coloured boxes, with a PDF to download. */
export function FormulaSheet({
  title,
  boxes,
  Left,
  Right,
  letters,
  pdf,
  icons,
  perPage = [boxes.length],
  print = false,
  subject = "chemistry",
}: FormulaSheetProps) {
  const starts = perPage.map((_, i) =>
    perPage.slice(0, i).reduce((sum, count) => sum + count, 0),
  );
  const pages = print
    ? starts.map((start, i) => boxes.slice(start, start + perPage[i]))
    : [boxes];
  const long =
    title.length > 17 ? css.longer : title.length > 12 ? css.long : "";
  return (
    <>
      {pages.map((part, page) => (
        <article
          key={page}
          className={css.sheet}
          aria-label={`${title} formula sheet`}
        >
          {!print && (
            <a
              href={`/formula-sheets/${pdf}`}
              download={pdf}
              className={css.download}
              title="Download as PDF"
            >
              <Download aria-hidden />
              Download PDF
            </a>
          )}
          <header
            className={`${css.head} ${print ? "" : css.withButton} ${page ? css.compact : ""} ${long}`}
          >
            <Left className={css.doodle} />
            <h1 className={css.title}>
              <span className={css.subject}>{title}</span>{" "}
              <span className={css.brush}>
                <Burst className={css.burst} />
                <span className={css.brushWords}>Formula Sheet</span>
                <Burst className={`${css.burst} ${css.right}`} />
              </span>
            </h1>
            <Right className={css.doodle} />
          </header>
          <div className={css.boxes}>
            {part.map(({ title: name, icon, doodle, formulas }, k) => {
              const i = k + starts[page];
              const [colour, ink] = COLOURS[i % COLOURS.length];
              return (
                <section
                  key={name}
                  className={css.box}
                  style={{ "--c": colour, "--ink": ink } as React.CSSProperties}
                >
                  <h2 className={css.name}>
                    <span className={css.number}>{i + 1}</span>
                    <span className={css.nameText}>{name}</span>
                  </h2>
                  <ul className={css.list}>
                    {formulas.map((formula) => (
                      <li
                        key={formula.name}
                        className={
                          formula.wide ? `${css.item} ${css.wide}` : css.item
                        }
                      >
                        <span className={css.label}>{formula.name}</span>
                        <span className={css.formula}>
                          <MathFormula expression={formula.tex} display={false} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className={css.art} aria-hidden>
                    <SheetIcon name={icon} more={icons} className={css.icon} />
                    <span className={css.scribble}>{doodle}</span>
                  </div>
                </section>
              );
            })}
          </div>
          <footer className={css.foot}>
            <p className={css.cheer}>
              <svg viewBox="0 0 24 24" fill="#FBC92E" aria-hidden>
                <path d="m12 2 3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8Z" />
              </svg>
              Keep practicing, keep learning, and never stop exploring {subject}!
              <svg viewBox="0 0 24 24" fill="#F0559B" aria-hidden>
                <path d="M12 21Q2 14 2 8A5 5 0 0 1 12 6 5 5 0 0 1 22 8Q22 14 12 21Z" />
              </svg>
            </p>
            <p className={css.key}>
              {letters}
              {pages.length > 1 && ` · Page ${page + 1} of ${pages.length}`}
            </p>
          </footer>
        </article>
      ))}
    </>
  );
}
