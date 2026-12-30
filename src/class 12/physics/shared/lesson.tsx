import React, { type ReactNode } from "react";
import { Lightbulb } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import type { Experiment } from "../../chemistry/chemical-kinetics/formulas";
import {
  Formula,
  FormulaStudioButton,
  M,
  Note,
  Section,
  Table,
  View3DButton,
} from "../../chemistry/electrochemistry/topic-ui";

export type ModelLinks = Record<
  string,
  { slug: string; mode?: string; label: string }[]
>;

/** Only key terms are bold. Longer phrases are plain, except labels such as "Case 1: …" or "Note:". */
const isKeyTerm = (text: string) =>
  text.trim().split(/\s+/).length < 8 ||
  /:$|^(Case|Step|Part)\b/.test(text.trim());

/** Bold, italic and `$math$` inside one line. */
function inline(text: string): ReactNode {
  return text
    .split(/(\$[^$]+\$|\*\*.+?\*\*|\*[^*]+\*)/)
    .filter(Boolean)
    .map((part, i) => {
      if (part.startsWith("$")) return <M key={i} tex={part.slice(1, -1)} />;
      if (part.startsWith("**"))
        return isKeyTerm(part.slice(2, -2)) ? (
          <strong key={i}>{inline(part.slice(2, -2))}</strong>
        ) : (
          <React.Fragment key={i}>{inline(part.slice(2, -2))}</React.Fragment>
        );
      if (part.startsWith("*") && part.length > 2)
        return <em key={i}>{inline(part.slice(1, -1))}</em>;
      return part;
    });
}

/** A quoted text that begins like this gets its own box. */
const ANALOGY = "**Simple analogy:**";
function Analogy({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-xl border border-[#B9D3F0] bg-[#EDF5FD] px-4 py-4 sm:px-5">
      <p className="mb-1.5 flex items-center gap-2 font-bold text-[#0B4A84]">
        <Lightbulb className="h-5 w-5 shrink-0" aria-hidden="true" />
        Simple analogy
      </p>
      {children}
    </aside>
  );
}

const bullet = /^( *)(-|\d+\.) /;
const math = /^\$\$(.+)\$\$$/;

/** Turns the lesson notes, a small part of Markdown, into page elements. */
export function passage(source: string): ReactNode[] {
  const lines = source.split("\n").filter((line) => line.trim());
  const blocks: ReactNode[] = [];
  let at = 0;

  function list(depth: number, ordered: boolean): ReactNode {
    const key = at;
    const start = parseInt(lines[at].trim());
    const items: ReactNode[] = [];
    while (at < lines.length) {
      const match = bullet.exec(lines[at]);
      if (!match || match[1].length !== depth || (match[2] !== "-") !== ordered)
        break;
      const item = at;
      const text = lines[at++].slice(match[0].length);
      const nested: ReactNode[] = [];
      while (at < lines.length) {
        const next = bullet.exec(lines[at]);
        if (!next || next[1].length <= depth) break;
        nested.push(list(next[1].length, next[2] !== "-"));
      }
      items.push(
        <li key={item}>
          {inline(text)}
          {nested}
        </li>,
      );
    }
    return ordered ? (
      <ol key={key} start={start} className="list-decimal space-y-1 pl-5">
        {items}
      </ol>
    ) : (
      <ul key={key} className="list-disc space-y-1 pl-5">
        {items}
      </ul>
    );
  }

  while (at < lines.length) {
    const key = at;
    const line = lines[at];
    const point = bullet.exec(line);
    if (math.test(line.trim())) {
      // Steps of one derivation share a panel, so the working reads as a unit.
      const steps: string[] = [];
      while (at < lines.length) {
        const step = math.exec(lines[at].trim());
        if (!step) break;
        steps.push(step[1]);
        at++;
      }
      blocks.push(
        <div
          key={key}
          className="formula-card overflow-x-auto rounded-lg px-4 py-2 [&_.katex-display]:!my-0"
        >
          {steps.map((step, i) => (
            <MathFormula key={i} expression={step} className="!my-0 !py-1.5" />
          ))}
        </div>,
      );
    } else if (point) {
      blocks.push(list(point[1].length, point[2] !== "-"));
    } else if (line.startsWith(">")) {
      const quoted: string[] = [];
      while (lines[at]?.startsWith(">")) {
        quoted.push(lines[at++].slice(1).trim());
        // An analogy is one line. The definition below it gets its own box.
        if (quoted[0].startsWith(ANALOGY)) break;
      }
      const text = quoted.join("\n");
      blocks.push(
        text.startsWith(ANALOGY) ? (
          <Analogy key={key}>
            {passage(text.slice(ANALOGY.length).trim())}
          </Analogy>
        ) : (
          <Note key={key}>
            <div className="space-y-2">{passage(text)}</div>
          </Note>
        ),
      );
    } else if (line.startsWith("|")) {
      const cells: ReactNode[][] = [];
      while (lines[at]?.startsWith("|"))
        cells.push(
          lines[at++]
            .split("|")
            .slice(1, -1)
            .map((cell) => inline(cell.trim())),
        );
      blocks.push(<Table key={key} head={cells[0]} rows={cells.slice(2)} />);
    } else {
      at++;
      const heading = /^(?:#### (.+)|\*\*((?:(?!\*\*).)+)\*\*)$/.exec(
        line.trim(),
      );
      blocks.push(
        heading ? (
          <h3 key={key} className="pt-2 font-semibold text-neutral-900">
            {inline((heading[1] ?? heading[2]).replaceAll("**", ""))}
          </h3>
        ) : (
          <p key={key}>{inline(line.trim())}</p>
        ),
      );
    }
  }
  return blocks;
}

/** TeX without spacing, to compare two ways of writing one formula. */
const plain = (tex: string) =>
  tex
    .replace(/\\(?:[,; ]|q?quad)|\s/g, "")
    .replaceAll("{,}", ",")
    .replace(/\{(\w)\}/g, "$1");

/** Topic pages of one physics chapter, made from its notes. */
export function makeTopics(
  chapterId: string,
  chapterSlug: string,
  notes: string,
  experiments: Experiment[],
  models: ModelLinks = {},
  {
    subjectSlug = "physics",
    extras = {},
    end,
  }: {
    subjectSlug?: string;
    /** Shown after the text of a section, for example a moving picture. */
    extras?: Record<string, ReactNode>;
    /** Shown once below the last section of a topic. */
    end?: (topic: number) => ReactNode;
  } = {},
) {
  const sections = notes
    .split(/^### /m)
    .slice(1)
    .map((section) => {
      const [heading, ...body] = section.split("\n");
      const [id, ...title] = heading.trim().split(" ");
      const [topic, n] = id.split(".").map(Number);
      return { id, topic, n, title: title.join(" "), body: body.join("\n") };
    });
  const link = { subjectSlug, chapterSlug };
  return (number: number) =>
    function PhysicsTopic() {
      return (
        <article className="w-full text-neutral-900 [overflow-wrap:anywhere]">
          {sections
            .filter(({ topic }) => topic === number)
            .map(({ id, n, title, body }) => (
              <Section
                key={id}
                chapterId={chapterId}
                topic={number}
                n={n}
                title={inline(title)}
              >
                {passage(body)}
                {extras[id]}
                {models[id] && (
                  <div className="flex flex-wrap gap-x-2">
                    {models[id].map(({ slug, mode, label }) => (
                      <View3DButton
                        key={`${slug}-${mode}`}
                        {...link}
                        modelSlug={slug}
                        mode={mode}
                        label={`View 3D · ${label}`}
                      />
                    ))}
                  </div>
                )}
                {experiments
                  .filter((item) => item.sections.includes(id))
                  .map(({ slug, title: name, formula, graph, sketch }) => {
                    // The panel repeats a formula only if the text lacks it.
                    const shown =
                      sketch || plain(body).includes(plain(formula));
                    return (
                      <div key={slug} className="space-y-1">
                        {!shown && (
                          <Formula
                            {...link}
                            expression={formula}
                            formulaSlug={slug}
                          />
                        )}
                        <div className="flex flex-wrap gap-x-2">
                          {shown && !sketch && (
                            <FormulaStudioButton
                              {...link}
                              formulaSlug={slug}
                              label={`Formula Studio · ${name}`}
                            />
                          )}
                          <FormulaStudioButton
                            {...link}
                            formulaSlug={slug}
                            eq="graph"
                            label={`View graph · ${graph}`}
                          />
                        </div>
                      </div>
                    );
                  })}
              </Section>
            ))}
          {end?.(number)}
        </article>
      );
    };
}
