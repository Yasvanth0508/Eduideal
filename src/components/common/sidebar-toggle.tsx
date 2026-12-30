"use client";

import React, { useCallback, useSyncExternalStore } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

const STORAGE_KEY = "eduideal-sidebar";
const CHANGE_EVENT = "eduideal-sidebar-change";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readIsOpen() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "closed";
  } catch {
    return true;
  }
}

/** Open state of the desktop sidebar. It is remembered and shared by all study pages. */
export function useSidebarOpen() {
  const isOpen = useSyncExternalStore(subscribe, readIsOpen, () => true);
  const toggle = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, readIsOpen() ? "closed" : "open");
    } catch {
      return;
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);
  return { isOpen, toggle };
}

/** Desktop button that opens and closes the left sidebar. */
export function SidebarToggle({
  isOpen,
  onToggle,
  className = "",
}: {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const Icon = isOpen ? PanelLeftClose : PanelLeftOpen;
  const label = isOpen ? "Close sidebar" : "Open sidebar";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-expanded={isOpen}
      title={label}
      className={`h-10 w-10 shrink-0 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-200/70 hover:text-black cursor-pointer ${className}`}
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}
