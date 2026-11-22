"use client";

import React, { useState } from "react";
import { Plus, StickyNote } from "lucide-react";
import { AddNoteModal, AvailableTopicOption } from "./add-note-modal";
import { TopicNote } from "@/types";

export interface AddNoteButtonProps {
  /** Optional pre-filled topic/title */
  defaultTopicTitle?: string;
  /** Optional associated topic ID */
  defaultTopicId?: string;
  /** List of chapter topics for quick selection */
  availableTopics?: AvailableTopicOption[];
  /** Callback fired when a note is successfully created/saved */
  onNoteSaved?: (note: TopicNote) => void;
  /** Button label text */
  buttonText?: string;
  /** Visual button style */
  variant?: "amber" | "primary" | "outline" | "compact" | "ghost";
  /** Optional custom class name */
  className?: string;
  /** Whether to show the icon */
  showIcon?: boolean;
}

export function AddNoteButton({
  defaultTopicTitle = "",
  defaultTopicId = "",
  availableTopics = [],
  onNoteSaved,
  buttonText = "Add Study Note",
  variant = "amber",
  className = "",
  showIcon = true,
}: AddNoteButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Variant styles
  const variantStyles = {
    amber:
      "bg-[#d97706] hover:bg-[#b45309] text-white shadow-2xs font-bold",
    primary:
      "bg-[#C0222E] hover:bg-[#A01A24] text-white shadow-2xs font-bold",
    outline:
      "bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 font-semibold shadow-2xs",
    compact:
      "bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 font-bold px-3 py-1.5 text-xs rounded-xl",
    ghost:
      "bg-transparent hover:bg-neutral-100 text-neutral-700 font-semibold",
  };

  const baseClasses =
    variant === "compact"
      ? ""
      : "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs transition-all cursor-pointer active:scale-98 select-none";

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`${baseClasses} ${variantStyles[variant]} ${className}`}
      >
        {showIcon && (
          variant === "compact" ? (
            <Plus className="w-3.5 h-3.5 inline mr-1 stroke-[2.5]" />
          ) : (
            <Plus className="w-4 h-4 stroke-[2.2]" />
          )
        )}
        <span>{buttonText}</span>
      </button>

      <AddNoteModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        defaultTopicTitle={defaultTopicTitle}
        defaultTopicId={defaultTopicId}
        availableTopics={availableTopics}
        onNoteSaved={(note) => {
          if (onNoteSaved) {
            onNoteSaved(note);
          }
        }}
      />
    </>
  );
}

export default AddNoteButton;
