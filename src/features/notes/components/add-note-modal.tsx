"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, StickyNote, Loader2, AlertCircle, Check } from "lucide-react";
import { saveNoteAction } from "../actions";
import { TopicNote } from "@/types";

export interface AvailableTopicOption {
  id: string;
  title: string;
  slug?: string;
}

export interface AddNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopicTitle?: string;
  defaultTopicId?: string;
  availableTopics?: AvailableTopicOption[];
  onNoteSaved?: (note: TopicNote) => void;
}

export function AddNoteModal({
  isOpen,
  onClose,
  defaultTopicTitle = "",
  defaultTopicId = "",
  availableTopics = [],
  onNoteSaved,
}: AddNoteModalProps) {
  const [topicTitle, setTopicTitle] = useState(defaultTopicTitle);
  const [content, setContent] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState(defaultTopicId);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState(false);

  const topicInputRef = useRef<HTMLInputElement>(null);

  // Sync defaults when modal opens or defaults change
  useEffect(() => {
    if (isOpen) {
      setTopicTitle(defaultTopicTitle);
      setSelectedTopicId(defaultTopicId);
      setContent("");
      setErrorMessage(null);
      setSuccessNotice(false);

      // Focus first input on open
      setTimeout(() => {
        topicInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen, defaultTopicTitle, defaultTopicId]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !isSubmitting) {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleTopicSelection = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const chosenId = e.target.value;
    setSelectedTopicId(chosenId);
    const matched = availableTopics.find((t) => t.id === chosenId);
    if (matched) {
      setTopicTitle(matched.title);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicTitle.trim()) {
      setErrorMessage("Please enter a topic title for your note.");
      return;
    }
    if (!content.trim()) {
      setErrorMessage("Please enter some content for your note.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await saveNoteAction({
        topic: topicTitle.trim(),
        content: content.trim(),
        topicId: selectedTopicId || undefined,
      });

      if (!res.ok || !res.note) {
        setErrorMessage(res.error || "Failed to save note. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setSuccessNotice(true);
      if (onNoteSaved) {
        onNoteSaved(res.note);
      }

      // Close modal after brief success cue
      setTimeout(() => {
        setIsSubmitting(false);
        onClose();
      }, 400);
    } catch (err) {
      console.error("[AddNoteModal] Submission error:", err);
      setErrorMessage("An unexpected network error occurred.");
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 animate-in fade-in duration-150"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-note-modal-title"
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white border border-[#E5E5E5] p-6 sm:p-7 shadow-2xl animate-in zoom-in-95 duration-150 text-black font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 text-[#d97706] flex items-center justify-center shrink-0">
              <StickyNote className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3
                id="add-note-modal-title"
                className="font-bold text-lg sm:text-xl text-black tracking-tight"
              >
                Add Study Note
              </h3>
              <p className="text-xs text-[#555555]">
                Save key formulas, observations, or exam reminders.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1.5 text-neutral-400 hover:text-black rounded-xl hover:bg-neutral-100 transition-colors disabled:opacity-50 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Note Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Optional Topic Picker (if availableTopics provided) */}
          {availableTopics.length > 0 && (
            <div>
              <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                Select Chapter Topic (Optional)
              </label>
              <select
                value={selectedTopicId}
                onChange={handleTopicSelection}
                disabled={isSubmitting}
                className="w-full p-3 text-xs bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl text-black focus:outline-none focus:border-[#d97706] transition-colors"
              >
                <option value="">-- Choose a topic or type custom below --</option>
                {availableTopics.map((top) => (
                  <option key={top.id} value={top.id}>
                    {top.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Topic Title (stores in `topic` column) */}
          <div>
            <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
              Topic / Title <span className="text-[#C0222E]">*</span>
            </label>
            <input
              ref={topicInputRef}
              type="text"
              value={topicTitle}
              onChange={(e) => setTopicTitle(e.target.value)}
              disabled={isSubmitting}
              placeholder="e.g. Rate of Reaction, Arrhenius Equation, First-Order Half-Life..."
              className="w-full p-3.5 text-xs bg-white border border-[#E5E5E5] rounded-xl text-black placeholder:text-neutral-400 focus:outline-none focus:border-[#d97706] transition-colors"
              maxLength={255}
              required
            />
          </div>

          {/* Note Content (stores in `content` column) */}
          <div>
            <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
              Note Content <span className="text-[#C0222E]">*</span>
            </label>
            <textarea
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={isSubmitting}
              placeholder="Write your personal study note here... (e.g. key derivation steps, formulas, exceptions, or quick revision points)"
              className="w-full p-3.5 text-xs bg-white border border-[#E5E5E5] rounded-xl text-black placeholder:text-neutral-400 focus:outline-none focus:border-[#d97706] transition-colors resize-none leading-relaxed"
              required
            />
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E5E5E5]">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !topicTitle.trim() || !content.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white text-xs font-bold transition-all cursor-pointer shadow-xs disabled:opacity-50 active:scale-98"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : successNotice ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Saved!</span>
                </>
              ) : (
                <span>Save Note</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
