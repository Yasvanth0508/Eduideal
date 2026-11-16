"use client";

import React from "react";
import {
  Sparkles,
  Bookmark,
  BookOpen,
  Calculator,
  GraduationCap,
  AlertOctagon,
  GitCompare,
} from "lucide-react";

export type CalloutType =
  | "IMPORTANT CONCEPT"
  | "REMEMBER"
  | "KEY DEFINITION"
  | "IMPORTANT FORMULA"
  | "EXAM TIP"
  | "COMMON MISTAKE"
  | "KEY DIFFERENCE";

interface TeachingCalloutProps {
  type: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const CALLOUT_CONFIG: Record<
  CalloutType,
  {
    icon: React.ElementType;
    bg: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    iconColor: string;
    titleColor: string;
  }
> = {
  "IMPORTANT CONCEPT": {
    icon: Sparkles,
    bg: "bg-indigo-50/60",
    border: "border-indigo-200",
    badgeBg: "bg-indigo-100",
    badgeText: "text-indigo-900",
    iconColor: "text-indigo-600",
    titleColor: "text-indigo-950",
  },
  REMEMBER: {
    icon: Bookmark,
    bg: "bg-amber-50/60",
    border: "border-amber-200",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-900",
    iconColor: "text-amber-600",
    titleColor: "text-amber-950",
  },
  "KEY DEFINITION": {
    icon: BookOpen,
    bg: "bg-teal-50/60",
    border: "border-teal-200",
    badgeBg: "bg-teal-100",
    badgeText: "text-teal-900",
    iconColor: "text-teal-600",
    titleColor: "text-teal-950",
  },
  "IMPORTANT FORMULA": {
    icon: Calculator,
    bg: "bg-emerald-50/60",
    border: "border-emerald-200",
    badgeBg: "bg-emerald-100",
    badgeText: "text-emerald-900",
    iconColor: "text-emerald-600",
    titleColor: "text-emerald-950",
  },
  "EXAM TIP": {
    icon: GraduationCap,
    bg: "bg-purple-50/60",
    border: "border-purple-200",
    badgeBg: "bg-purple-100",
    badgeText: "text-purple-900",
    iconColor: "text-purple-600",
    titleColor: "text-purple-950",
  },
  "COMMON MISTAKE": {
    icon: AlertOctagon,
    bg: "bg-rose-50/60",
    border: "border-rose-200",
    badgeBg: "bg-rose-100",
    badgeText: "text-rose-900",
    iconColor: "text-[#C0222E]",
    titleColor: "text-rose-950",
  },
  "KEY DIFFERENCE": {
    icon: GitCompare,
    bg: "bg-sky-50/60",
    border: "border-sky-200",
    badgeBg: "bg-sky-100",
    badgeText: "text-sky-900",
    iconColor: "text-sky-600",
    titleColor: "text-sky-950",
  },
};

export function TeachingCallout({
  type,
  title,
  children,
  className = "",
}: TeachingCalloutProps) {
  const config = CALLOUT_CONFIG[type] || CALLOUT_CONFIG["IMPORTANT CONCEPT"];
  const Icon = config.icon;

  return (
    <aside
      className={`p-4 sm:p-5 rounded-2xl border ${config.bg} ${config.border} space-y-2 text-xs sm:text-sm shadow-2xs ${className}`}
      role="note"
      aria-label={type}
    >
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${config.badgeBg} ${config.badgeText}`}
        >
          <Icon className={`w-3.5 h-3.5 ${config.iconColor}`} />
          {type}
        </span>
        {title && (
          <h4 className={`font-bold text-xs sm:text-sm ${config.titleColor}`}>
            {title}
          </h4>
        )}
      </div>

      <div className="text-slate-800 leading-relaxed space-y-2 pl-0.5">
        {children}
      </div>
    </aside>
  );
}
