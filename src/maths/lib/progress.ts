"use client";

import { useSyncExternalStore } from "react";

/** What the student has done. It stays in this browser. */
interface Progress {
  /** Finished parts, for example "sum:1.1/5" or "idea:loops". */
  done: string[];
  /** Right answers per variation. */
  score: Record<string, number>;
}
const KEY = "eduideal-maths-copy";
const EMPTY: Progress = { done: [], score: {} };
const listeners = new Set<() => void>();
let raw: string | null = null;
let known: Progress = EMPTY;

function read(): Progress {
  try {
    const text = window.localStorage.getItem(KEY);
    if (text !== raw) {
      raw = text;
      known = text ? { ...EMPTY, ...(JSON.parse(text) as Progress) } : EMPTY;
    }
  } catch {
    // Without storage the page still works, it only forgets.
  }
  return known;
}
function save(next: Progress) {
  known = next;
  raw = JSON.stringify(next);
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    // Nothing to do: private windows can refuse storage.
  }
  listeners.forEach((tell) => tell());
}
function subscribe(tell: () => void) {
  listeners.add(tell);
  window.addEventListener("storage", tell);
  return () => {
    listeners.delete(tell);
    window.removeEventListener("storage", tell);
  };
}

export const useProgress = () =>
  useSyncExternalStore(subscribe, read, () => EMPTY);

export function finish(id: string) {
  const now = read();
  if (!now.done.includes(id)) save({ ...now, done: [...now.done, id] });
}
export function score(variation: string) {
  const now = read();
  save({
    ...now,
    score: { ...now.score, [variation]: (now.score[variation] ?? 0) + 1 },
  });
}
