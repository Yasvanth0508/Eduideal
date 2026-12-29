import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Boxes,
  Calculator,
  FileText,
  Target,
  BarChart3,
  Zap,
  Calendar,
  ArrowRight,
  PencilRuler,
  Shapes,
  ClipboardList,
} from "lucide-react";
import { PATTERN_CHAPTERS } from "@/class 12/mathematics/shared/pattern-chapters";

export interface ChapterModuleDefinition {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: {
    cardBg: string;
    border: string;
    hoverBorder: string;
    hoverShadow: string;
    iconBg: string;
    titleColor: string;
    arrowColor: string;
    inlineBg: string;
    inlineBorder: string;
    inlineIconBg: string;
    inlineText: string;
  };
}

export const CHAPTER_MODULES: ChapterModuleDefinition[] = [
  {
    id: "learning-hub",
    slug: "learning-hub",
    title: "Learning Hub",
    description: "Interactive theory lessons, diagrams, and quick launchers to 3D models.",
    icon: BookOpen,
    color: {
      cardBg: "bg-gradient-to-br from-blue-50 to-white",
      border: "border-blue-200",
      hoverBorder: "hover:border-blue-500",
      hoverShadow: "hover:shadow-[0_12px_28px_rgba(59,130,246,0.18)]",
      iconBg: "bg-blue-600 text-white",
      titleColor: "text-blue-950 group-hover:text-blue-700",
      arrowColor: "text-blue-600",
      inlineBg: "linear-gradient(135deg, rgba(239, 246, 255, 0.9) 0%, rgba(255, 255, 255, 1) 100%)",
      inlineBorder: "#bfdbfe",
      inlineIconBg: "#2563eb",
      inlineText: "#1e3a8a",
    },
  },
  {
    id: "3d-models",
    slug: "3d-models",
    title: "3D Models",
    description: "Explore hands-on 3D models and step-by-step simulations.",
    icon: Boxes,
    color: {
      cardBg: "bg-gradient-to-br from-purple-50 to-white",
      border: "border-purple-200",
      hoverBorder: "hover:border-purple-500",
      hoverShadow: "hover:shadow-[0_12px_28px_rgba(168,85,247,0.18)]",
      iconBg: "bg-purple-600 text-white",
      titleColor: "text-purple-950 group-hover:text-purple-700",
      arrowColor: "text-purple-600",
      inlineBg: "linear-gradient(135deg, rgba(250, 245, 255, 0.9) 0%, rgba(255, 255, 255, 1) 100%)",
      inlineBorder: "#e9d5ff",
      inlineIconBg: "#9333ea",
      inlineText: "#581c87",
    },
  },
  {
    id: "formula-studio",
    slug: "formula-studio",
    title: "Formula Studio",
    description: "Master chapter formulas, variable breakdowns, and interactive graphs.",
    icon: Calculator,
    color: {
      cardBg: "bg-gradient-to-br from-emerald-50 to-white",
      border: "border-emerald-200",
      hoverBorder: "hover:border-emerald-500",
      hoverShadow: "hover:shadow-[0_12px_28px_rgba(16,185,129,0.18)]",
      iconBg: "bg-emerald-600 text-white",
      titleColor: "text-emerald-950 group-hover:text-emerald-700",
      arrowColor: "text-emerald-600",
      inlineBg: "linear-gradient(135deg, rgba(236, 253, 245, 0.9) 0%, rgba(255, 255, 255, 1) 100%)",
      inlineBorder: "#a7f3d0",
      inlineIconBg: "#059669",
      inlineText: "#064e3b",
    },
  },
  {
    id: "notes",
    slug: "notes",
    title: "Notes",
    description: "Your personal chapter notebook for revision takeaways and saved memos.",
    icon: FileText,
    color: {
      cardBg: "bg-gradient-to-br from-amber-50 to-white",
      border: "border-amber-200",
      hoverBorder: "hover:border-amber-500",
      hoverShadow: "hover:shadow-[0_12px_28px_rgba(245,158,11,0.18)]",
      iconBg: "bg-amber-500 text-white",
      titleColor: "text-amber-950 group-hover:text-amber-700",
      arrowColor: "text-amber-600",
      inlineBg: "linear-gradient(135deg, rgba(254, 243, 199, 0.9) 0%, rgba(255, 255, 255, 1) 100%)",
      inlineBorder: "#fde68a",
      inlineIconBg: "#d97706",
      inlineText: "#78350f",
    },
  },
  {
    id: "practice-arena",
    slug: "practice-arena",
    title: "Practice Arena",
    description: "CBSE question banks, PYQs, and timed multi-format practice quizzes.",
    icon: Target,
    color: {
      cardBg: "bg-gradient-to-br from-rose-50 to-white",
      border: "border-rose-200",
      hoverBorder: "hover:border-rose-500",
      hoverShadow: "hover:shadow-[0_12px_28px_rgba(225,29,72,0.18)]",
      iconBg: "bg-[#C0222E] text-white",
      titleColor: "text-rose-950 group-hover:text-[#C0222E]",
      arrowColor: "text-[#C0222E]",
      inlineBg: "linear-gradient(135deg, rgba(255, 241, 242, 0.9) 0%, rgba(255, 255, 255, 1) 100%)",
      inlineBorder: "#fecdd3",
      inlineIconBg: "#C0222E",
      inlineText: "#881337",
    },
  },
  {
    id: "progress",
    slug: "progress",
    title: "Progress",
    description: "Track test accuracy, concept mastery scores, and syllabus milestones.",
    icon: BarChart3,
    color: {
      cardBg: "bg-gradient-to-br from-teal-50 to-white",
      border: "border-teal-200",
      hoverBorder: "hover:border-teal-500",
      hoverShadow: "hover:shadow-[0_12px_28px_rgba(20,184,166,0.18)]",
      iconBg: "bg-teal-600 text-white",
      titleColor: "text-teal-950 group-hover:text-teal-700",
      arrowColor: "text-teal-600",
      inlineBg: "linear-gradient(135deg, rgba(204, 251, 241, 0.9) 0%, rgba(255, 255, 255, 1) 100%)",
      inlineBorder: "#99f6e4",
      inlineIconBg: "#0d9488",
      inlineText: "#134e4a",
    },
  },
  {
    id: "flash-cards",
    slug: "flash-cards",
    title: "Flash Cards",
    description: "Active recall flipcards for high-yield definitions and exam revisions.",
    icon: Zap,
    color: {
      cardBg: "bg-gradient-to-br from-orange-50 to-white",
      border: "border-orange-200",
      hoverBorder: "hover:border-orange-500",
      hoverShadow: "hover:shadow-[0_12px_28px_rgba(249,115,22,0.18)]",
      iconBg: "bg-orange-500 text-white",
      titleColor: "text-orange-950 group-hover:text-orange-700",
      arrowColor: "text-orange-600",
      inlineBg: "linear-gradient(135deg, rgba(255, 237, 213, 0.9) 0%, rgba(255, 255, 255, 1) 100%)",
      inlineBorder: "#fed7aa",
      inlineIconBg: "#ea580c",
      inlineText: "#7c2d12",
    },
  },
  {
    id: "study-planner",
    slug: "study-planner",
    title: "Study Planner",
    description: "Step-by-step chapter study roadmap and revision schedule targets.",
    icon: Calendar,
    color: {
      cardBg: "bg-gradient-to-br from-fuchsia-50 to-white",
      border: "border-fuchsia-200",
      hoverBorder: "hover:border-fuchsia-500",
      hoverShadow: "hover:shadow-[0_12px_28px_rgba(217,70,239,0.18)]",
      iconBg: "bg-fuchsia-600 text-white",
      titleColor: "text-fuchsia-950 group-hover:text-fuchsia-700",
      arrowColor: "text-fuchsia-600",
      inlineBg: "linear-gradient(135deg, rgba(253, 242, 248, 0.9) 0%, rgba(255, 255, 255, 1) 100%)",
      inlineBorder: "#f5d0fe",
      inlineIconBg: "#c026d3",
      inlineText: "#701a75",
    },
  },
];

const [hub, models, studio, ...others] = CHAPTER_MODULES;
const arena = others.find(({ id }) => id === "practice-arena")!;
/** Mathematics also has its exercises and a sheet with all formulas. */
const MATHS_MODULES: ChapterModuleDefinition[] = [
  hub,
  {
    id: "exercises",
    slug: "exercises",
    title: "Exercises",
    description: "Every NCERT question with a picture you can move and a step by step solution.",
    icon: PencilRuler,
    color: arena.color,
  },
  studio,
  {
    id: "formula-sheet",
    slug: "formula-sheet",
    title: "Formula Sheet",
    description: "All formulas of the exercise on one page for a quick recap.",
    icon: ClipboardList,
    color: studio.color,
  },
  models,
  ...others,
];
/** Core patterns stand in the place of the flash cards. */
const PATTERN_MODULES = MATHS_MODULES.map((module) =>
  module.id === "flash-cards"
    ? {
        ...module,
        id: "core-patterns",
        slug: "core-patterns",
        title: "Core Patterns",
        icon: Shapes,
        description: "Recognise the type of a question and follow its steps. Made for last-minute revision.",
      }
    : module
);
export const modulesFor = (subjectSlug: string, chapterSlug = "") =>
  subjectSlug.toLowerCase().trim() !== "mathematics"
    ? CHAPTER_MODULES
    : PATTERN_CHAPTERS.includes(chapterSlug)
      ? PATTERN_MODULES
      : MATHS_MODULES;

export interface ChapterWorkspaceGridProps {
  subjectSlug: string;
  chapterSlug: string;
  chapterName: string;
  subjectName: string;
  className?: string;
}

export function ChapterWorkspaceGrid({
  subjectSlug,
  chapterSlug,
  className = "",
}: ChapterWorkspaceGridProps) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}
      data-testid="chapter-workspace-grid"
    >
      {modulesFor(subjectSlug, chapterSlug).map((module) => {
        const IconComponent = module.icon;
        const targetHref = `/${subjectSlug}/${chapterSlug}/${module.slug}`;
        const { color } = module;

        return (
          <Link
            key={module.id}
            href={targetHref}
            className="group flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3.5 hover:border-neutral-300 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer select-none"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                style={{ backgroundColor: color.inlineIconBg }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs transition-transform duration-200 group-hover:scale-105"
              >
                <IconComponent className="w-5 h-5 stroke-[2]" />
              </div>

              <h3 className="text-[15px] font-semibold text-neutral-900 group-hover:text-[#C0222E] transition-colors truncate">
                {module.title}
              </h3>
            </div>

            <ArrowRight className="w-4 h-4 shrink-0 text-neutral-300 group-hover:text-neutral-700 group-hover:translate-x-0.5 transition-all" />
          </Link>
        );
      })}
    </div>
  );
}

export default ChapterWorkspaceGrid;
