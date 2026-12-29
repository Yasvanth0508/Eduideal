import React, { type ReactNode } from "react";
import type { Experiment } from "../chemical-kinetics/formulas";
import {
  Section,
  Table,
  Formula,
  FormulaStudioButton,
  View3DButton,
} from "../electrochemistry/topic-ui";

function inline(text: string) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

// The lesson copy uses a small subset of Markdown: emphasis, nested lists and tables.
const marker = /^( *)(-|\d+\.) /;
function passage(body: string) {
  const lines = body.split("\n").filter((line) => line.trim());
  const blocks: ReactNode[] = [];
  let pos = 0;
  function list(depth: number, ordered: boolean): ReactNode {
    const start = pos;
    const items: ReactNode[] = [];
    while (pos < lines.length) {
      const match = marker.exec(lines[pos]);
      if (!match || match[1].length !== depth || (match[2] !== "-") !== ordered)
        break;
      const key = pos;
      const text = lines[pos++].slice(match[0].length);
      const nested: ReactNode[] = [];
      while (pos < lines.length) {
        const next = marker.exec(lines[pos]);
        if (!next || next[1].length <= depth) break;
        nested.push(list(next[1].length, next[2] !== "-"));
      }
      items.push(
        <li key={key}>
          {inline(text)}
          {nested}
        </li>,
      );
    }
    const Tag = ordered ? "ol" : "ul";
    return (
      <Tag
        key={start}
        className={`space-y-1 pl-5 ${ordered ? "list-decimal" : "list-disc"}`}
      >
        {items}
      </Tag>
    );
  }
  while (pos < lines.length) {
    const start = pos;
    const line = lines[pos];
    const match = marker.exec(line);
    if (match) {
      blocks.push(list(match[1].length, match[2] !== "-"));
    } else if (line.startsWith("|")) {
      const cells: ReactNode[][] = [];
      while (lines[pos]?.startsWith("|")) {
        cells.push(
          lines[pos++]
            .split("|")
            .slice(1, -1)
            .map((cell) => inline(cell.trim())),
        );
      }
      blocks.push(<Table key={start} head={cells[0]} rows={cells.slice(2)} />);
    } else {
      pos++;
      blocks.push(
        /^\*\*[^*]+\*\*$/.test(line) ? (
          <h3 key={start} className="pt-2 font-semibold text-neutral-900">
            {line.slice(2, -2)}
          </h3>
        ) : (
          <p key={start}>{inline(line)}</p>
        ),
      );
    }
  }
  return blocks;
}

export function makeTopic(
  chapterId: string,
  chapterSlug: string,
  copy: string,
  experiments: Experiment[],
  models: Record<string, { slug: string; mode?: string; label: string }[]> = {},
) {
  const sections = copy
    .split(/^#### /m)
    .slice(1)
    .map((section) => {
      const [heading, ...lines] = section.trim().split("\n");
      const [id, ...title] = heading.split(" ");
      const [topic, n] = id.split(".").map(Number);
      return { topic, n, id, title: title.join(" "), body: lines.join("\n") };
    });
  return (number: number) => {
    const selected = sections.filter((section) => section.topic === number);
    return function OrganicTopic() {
      return (
        <article className="w-full text-neutral-900 [overflow-wrap:anywhere]">
          {selected.map(({ id, n, title, body }) => (
            <Section
              key={id}
              chapterId={chapterId}
              topic={number}
              n={n}
              title={title}
            >
              {passage(body)}
              {models[id] && (
                <div className="flex flex-wrap gap-x-2">
                  {models[id].map((link) => (
                    <View3DButton
                      key={`${link.slug}-${link.mode}`}
                      chapterSlug={chapterSlug}
                      modelSlug={link.slug}
                      mode={link.mode}
                      label={`View 3D · ${link.label}`}
                    />
                  ))}
                </div>
              )}
              {experiments
                .filter((item) => item.sections.includes(id))
                .map((item) => (
                  <div key={item.slug} className="space-y-2">
                    <Formula
                      chapterSlug={chapterSlug}
                      expression={item.formula}
                      formulaSlug={item.slug}
                    />
                    <FormulaStudioButton
                      chapterSlug={chapterSlug}
                      formulaSlug={item.slug}
                      eq="graph"
                      label={`View graph · ${item.graph}`}
                    />
                  </div>
                ))}
            </Section>
          ))}
        </article>
      );
    };
  };
}
