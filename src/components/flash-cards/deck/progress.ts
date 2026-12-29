import { useCallback, useSyncExternalStore } from "react";

export interface Progress {
  /** Cards still to go in this round, the next one first. */
  queue: string[];
  known: string[];
  /** Rounds that were finished. */
  rounds: number;
}

const EVENT = "revision-deck";
const fresh = (ids: string[], rounds = 0): Progress => ({
  queue: ids,
  known: [],
  rounds,
});

/** Reads a saved round. Anything that does not fit the deck starts a new one. */
export function parseProgress(saved: string | null, ids: string[]): Progress {
  try {
    const value = JSON.parse(saved ?? "") as Progress;
    const all = [...value.queue, ...value.known];
    const same =
      all.length === ids.length && ids.every((id) => all.includes(id));
    return same ? { ...value, rounds: Number(value.rounds) || 0 } : fresh(ids);
  } catch {
    return fresh(ids);
  }
}

/** Known cards leave the round. The others come back after the rest. */
export function rate(progress: Progress, id: string, knows: boolean): Progress {
  const rest = progress.queue.filter((one) => one !== id);
  const known = progress.known.filter((one) => one !== id);
  if (!knows) return { ...progress, queue: [...rest, id], known };
  return {
    queue: rest,
    known: [...known, id],
    rounds: progress.rounds + (rest.length ? 0 : 1),
  };
}

/** Puts one card on top, also when it is already known. */
export const pick = (progress: Progress, id: string): Progress => ({
  ...progress,
  queue: [id, ...progress.queue.filter((one) => one !== id)],
  known: progress.known.filter((one) => one !== id),
});

export function shuffled(ids: string[]) {
  const list = [...ids];
  for (let i = list.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [list[i], list[k]] = [list[k], list[i]];
  }
  return list;
}

/** Progress of one deck, kept in this browser. */
export function useProgress(deck: string, ids: string[]) {
  const key = `revision-deck:${deck}`;
  const saved = useSyncExternalStore(
    useCallback((changed: () => void) => {
      window.addEventListener(EVENT, changed);
      window.addEventListener("storage", changed);
      return () => {
        window.removeEventListener(EVENT, changed);
        window.removeEventListener("storage", changed);
      };
    }, []),
    () => {
      try {
        return localStorage.getItem(key) ?? memory.get(key) ?? null;
      } catch {
        return memory.get(key) ?? null;
      }
    },
    () => null,
  );
  const save = (next: Progress) => {
    const text = JSON.stringify(next);
    memory.set(key, text);
    try {
      localStorage.setItem(key, text);
    } catch {
      // Private windows may refuse to save. The round then lasts for this visit.
    }
    window.dispatchEvent(new Event(EVENT));
  };
  const again = (rounds: number) => save(fresh(shuffled(ids), rounds));
  return { progress: parseProgress(saved, ids), save, again };
}
const memory = new Map<string, string>();
