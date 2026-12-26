"use client";

import React from "react";
import { Printer } from "lucide-react";

export const Print = () => (
  <button
    type="button"
    onClick={() => window.print()}
    className="inline-flex items-center gap-2 rounded-lg border-2 border-[var(--blue)] bg-white px-4 py-2 text-[14.5px] font-semibold text-[var(--blue)]"
  >
    <Printer size={17} /> Print this sheet
  </button>
);
