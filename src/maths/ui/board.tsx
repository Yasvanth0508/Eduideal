"use client";

import React, { useState } from "react";
import { Eye } from "lucide-react";
import {
  board,
  type BoardQuestion,
} from "../chapters/relations-and-functions/extras";
import { finish, useProgress } from "../lib/progress";
import { Say } from "./text";

const mark = (value: number) =>
  `${value % 1 ? `${Math.floor(value) || ""}½` : value} ${value > 1 ? "marks" : "mark"}`;

function Question({ item, no }: { item: BoardQuestion; no: number }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [got, setGot] = useState<number[]>([]);
  const shown = open || chosen !== null;
  const total = got.reduce((sum, i) => sum + item.lines[i].marks, 0);
  return (
    <section className="mx-squares mx-margin rounded-xl border border-[var(--line)] pr-4 sm:pr-6">
      <div className="relative py-5">
        <span className="mx-pen mx-no top-4">{no}.</span>
        <p className="mb-1 flex items-center justify-between gap-3 text-[13px] font-semibold text-[var(--soft)]">
          <span>{item.kind}</span>
          <span>[{mark(item.marks)}]</span>
        </p>
        <p className="text-[16px] leading-8">
          <Say>{item.ask}</Say>
        </p>
        {item.options && (
          <div
            className={`mt-3 grid grid-cols-1 gap-2 ${item.options.every(({ length }) => length < 45) ? "sm:grid-cols-2" : ""}`}
          >
            {item.options.map((option, i) => {
              const good = chosen !== null && i === item.right;
              const bad = chosen === i && i !== item.right;
              return (
                <button
                  key={option}
                  type="button"
                  disabled={chosen !== null}
                  onClick={() => {
                    setChosen(i);
                    finish(`board:${item.id}`);
                  }}
                  className={`flex gap-3 rounded-lg border-2 px-3.5 py-2 text-left text-[15px] leading-6 ${good ? "border-[var(--green)] bg-[var(--green-tint)]" : bad ? "border-[var(--red)] bg-[var(--red-tint)]" : "border-[var(--line)] bg-white"}`}
                >
                  <b>({"ABCD"[i]})</b>{" "}
                  <span>
                    <Say>{option}</Say>
                  </span>
                </button>
              );
            })}
          </div>
        )}
        {!item.options && !open && (
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              finish(`board:${item.id}`);
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--blue)] bg-white px-4 py-2 text-[14.5px] font-semibold text-[var(--blue)]"
          >
            <Eye size={16} /> I wrote it down. Show the answer
          </button>
        )}
        {shown && (
          <div className="mx-rise mt-3 rounded-xl bg-white/90 p-3 sm:p-4">
            {!item.options && (
              <p className="mb-2 text-[14px] text-[var(--soft)]">
                Tick each line that you have in your answer.
              </p>
            )}
            <ul className="grid grid-cols-1 gap-1.5">
              {item.lines.map((line, i) => (
                <li key={i}>
                  {item.options ? (
                    <p className="text-[15.5px] leading-7">
                      <Say>{line.text}</Say>
                    </p>
                  ) : (
                    <label className="flex cursor-pointer items-start gap-3 rounded-lg px-1.5 py-1 hover:bg-[var(--blue-tint)]">
                      <input
                        type="checkbox"
                        className="mt-2 size-4 accent-[var(--green)]"
                        checked={got.includes(i)}
                        onChange={() =>
                          setGot(
                            got.includes(i)
                              ? got.filter((v) => v !== i)
                              : [...got, i],
                          )
                        }
                      />
                      <span className="flex-1 text-[15.5px] leading-7">
                        <Say>{line.text}</Say>
                      </span>
                      <span className="mx-pen shrink-0 text-[19px] text-[var(--red)]">
                        {mark(line.marks)}
                      </span>
                    </label>
                  )}
                </li>
              ))}
            </ul>
            {!item.options && (
              <p className="mx-pen mt-2 text-right text-[22px] text-[var(--red)]">
                {total} / {item.marks}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export function Board() {
  const { done } = useProgress();
  const seen = board.filter(({ id }) => done.includes(`board:${id}`)).length;
  return (
    <div>
      <p className="mb-4 text-[14.5px] font-semibold text-[var(--soft)]">
        {seen} of {board.length} questions done,{" "}
        {board.reduce((sum, { marks }) => sum + marks, 0)} marks in all
      </p>
      <div className="grid grid-cols-1 gap-4">
        {board.map((item, i) => (
          <Question key={item.id} item={item} no={i + 1} />
        ))}
      </div>
    </div>
  );
}
