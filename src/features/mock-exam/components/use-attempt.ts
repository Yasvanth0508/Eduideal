import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { Attempt } from "../exam";

const CHANGE = "mock-exam-change";
/** Used when the browser does not allow saving. */
const memory = new Map<string, string>();

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** The attempt of this chapter. It survives a reload, because an exam takes 3 hours. */
export function useAttempt(key: string) {
  const saved = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null
  );
  const attempt = useMemo<Attempt | null>(() => {
    try {
      return saved ? (JSON.parse(saved) as Attempt) : null;
    } catch {
      return null;
    }
  }, [saved]);
  const save = useCallback(
    (next: Attempt) => {
      const text = JSON.stringify(next);
      memory.set(key, text);
      try {
        window.localStorage.setItem(key, text);
      } catch {
        // The copy in memory is enough for this visit.
      }
      window.dispatchEvent(new Event(CHANGE));
    },
    [key]
  );
  return [attempt, save] as const;
}
