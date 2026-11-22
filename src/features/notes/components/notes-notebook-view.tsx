"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  Trash2,
  Search,
  Calendar,
  Sparkles,
  Tag,
  Loader2,
  BookOpen,
} from "lucide-react";
import { TopicNote } from "@/types";
import { AddNoteButton } from "./add-note-button";
import { deleteNoteAction, getStudentNotesAction } from "../actions";
import { EnrichedTopicNote } from "../queries";

export interface AvailableTopicItem {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
}

export interface NotesNotebookViewProps {
  chapterName: string;
  initialNotes?: EnrichedTopicNote[];
  availableTopics?: AvailableTopicItem[];
  defaultTopicTitle?: string;
  defaultTopicId?: string;
}

export function NotesNotebookView({
  chapterName,
  initialNotes = [],
  availableTopics = [],
  defaultTopicTitle = "",
  defaultTopicId = "",
}: NotesNotebookViewProps) {
  const [notes, setNotes] = useState<EnrichedTopicNote[]>(initialNotes);
  const [filterMode, setFilterMode] = useState<"chapter" | "all">("chapter");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(initialNotes.length === 0);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Normalize available topics for the modal
  const modalTopics = availableTopics.map((t) => ({
    id: t.id,
    title: t.title || t.name || t.id,
    slug: t.slug,
  }));

  const chapterTopicIds = modalTopics.map((t) => t.id).filter(Boolean);

  // Fetch real notes from database on mount if initialNotes was empty
  useEffect(() => {
    let isMounted = true;

    async function loadNotes() {
      try {
        const res = await getStudentNotesAction();
        if (isMounted && res.ok && res.notes) {
          setNotes(res.notes);
        }
      } catch (err) {
        console.error("Failed to load notes:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadNotes();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleNoteAdded = (newNote: TopicNote | EnrichedTopicNote) => {
    setNotes((prev) => {
      const existingIdx = prev.findIndex((n) => n.id === newNote.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = newNote as EnrichedTopicNote;
        return updated;
      }
      return [newNote as EnrichedTopicNote, ...prev];
    });
  };

  const handleDelete = async (noteId: string) => {
    if (!confirm("Are you sure you want to delete this study note?")) {
      return;
    }

    setDeletingId(noteId);
    try {
      const res = await deleteNoteAction(noteId);
      if (res.ok) {
        setNotes((prev) => prev.filter((n) => n.id !== noteId));
      } else {
        alert(res.error || "Could not delete note.");
      }
    } catch (err) {
      console.error("Error deleting note:", err);
      alert("Failed to delete note.");
    } finally {
      setDeletingId(null);
    }
  };

  // Filter notes by chapter scope and search query
  const filteredNotes = notes.filter((n) => {
    // 1. Chapter scope filter
    if (filterMode === "chapter" && chapterTopicIds.length > 0) {
      const belongsToThisChapter =
        chapterTopicIds.includes(n.topicId) ||
        (n.chapterName && n.chapterName.toLowerCase() === chapterName.toLowerCase());
      if (!belongsToThisChapter) return false;
    }

    // 2. Search query filter
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    const titleMatch = (n.topic || "").toLowerCase().includes(q);
    const contentMatch = n.content.toLowerCase().includes(q);
    const chapterMatch = (n.chapterName || "").toLowerCase().includes(q);
    return titleMatch || contentMatch || chapterMatch;
  });

  return (
    <div className="space-y-6">
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs">
        {/* Header with Title and Add Note Button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-6 border-b border-[#E5E5E5]">
          <div>
            <h2 className="text-xl font-bold text-black tracking-tight mb-1">
              Student Study Notebook — {chapterName}
            </h2>
            <p className="text-xs sm:text-sm text-[#555555]">
              Write, save, and review your personal notes, key formulas, and exam reminders.
            </p>
          </div>

          <AddNoteButton
            defaultTopicTitle={defaultTopicTitle}
            defaultTopicId={defaultTopicId}
            availableTopics={modalTopics}
            onNoteSaved={handleNoteAdded}
            buttonText="Add Study Note"
            variant="amber"
          />
        </div>

        {/* Search bar and scope toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes by topic, chapter, or keyword..."
              className="w-full pl-9 pr-3.5 py-2 text-xs bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl text-black placeholder:text-neutral-400 focus:outline-none focus:border-[#d97706] transition-colors"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center p-1 bg-neutral-100 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setFilterMode("chapter")}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  filterMode === "chapter"
                    ? "bg-white text-black shadow-2xs font-bold"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                {chapterName} ({notes.filter((n) => chapterTopicIds.includes(n.topicId) || (n.chapterName && n.chapterName.toLowerCase() === chapterName.toLowerCase())).length})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  filterMode === "all"
                    ? "bg-white text-black shadow-2xs font-bold"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                All Notes ({notes.length})
              </button>
            </div>
          </div>
        </div>

        {/* Notes Feed */}
        {isLoading ? (
          <div className="p-12 text-center text-neutral-400">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#d97706]" />
            <p className="text-xs font-medium">Loading your study notes...</p>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="p-10 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/60 text-center">
            <FileText className="w-9 h-9 text-neutral-400 mx-auto mb-2.5 stroke-[1.8]" />
            <h3 className="text-sm font-bold text-neutral-800 mb-1">
              {searchQuery ? "No matching notes found" : "Your notebook is empty"}
            </h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-4 leading-relaxed">
              {searchQuery
                ? `No notes match "${searchQuery}". Try a different keyword.`
                : `Click "Add Study Note" above to record key observations, derivations, or reminders for ${chapterName}.`}
            </p>
            {!searchQuery && (
              <AddNoteButton
                defaultTopicTitle={defaultTopicTitle}
                defaultTopicId={defaultTopicId}
                availableTopics={modalTopics}
                onNoteSaved={handleNoteAdded}
                buttonText="+ Create First Note"
                variant="outline"
                className="mx-auto"
              />
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotes.map((note) => {
              const formattedDate = new Date(
                note.updatedAt || note.createdAt
              ).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });

              return (
                <div
                  key={note.id}
                  className="p-5 rounded-2xl bg-white border border-[#E5E5E5] hover:border-amber-300/80 transition-all shadow-2xs group flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      {/* Topic Title (stores in `topic` column) */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200/80 text-[11px] font-bold tracking-tight">
                          <Tag className="w-3 h-3 text-[#d97706]" />
                          {note.topic || "General Note"}
                        </span>
                        {note.chapterName && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-700 text-[11px] font-medium border border-neutral-200/70">
                            <BookOpen className="w-3 h-3 text-neutral-500" />
                            {note.chapterName}
                          </span>
                        )}
                        <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formattedDate}
                        </span>
                      </div>

                      {/* Content (stores in `content` column) */}
                      <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed whitespace-pre-wrap pt-1 font-normal">
                        {note.content}
                      </p>
                    </div>

                    {/* Delete Action */}
                    <button
                      type="button"
                      onClick={() => handleDelete(note.id)}
                      disabled={deletingId === note.id}
                      className="text-neutral-400 hover:text-rose-600 transition-colors p-1.5 rounded-lg hover:bg-rose-50 cursor-pointer disabled:opacity-50 shrink-0"
                      title="Delete note"
                      aria-label="Delete note"
                    >
                      {deletingId === note.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default NotesNotebookView;
