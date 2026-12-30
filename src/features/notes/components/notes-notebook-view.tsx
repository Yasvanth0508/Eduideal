"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  Pencil,
  Check,
  X,
  Plus,
  Trash2,
  Loader2,
  Menu,
  ChevronLeft,
  FileText,
} from "lucide-react";
import {
  saveNoteAction,
  deleteNoteAction,
  getStudentNotesAction,
} from "../actions";
import { SidebarToggle, useSidebarOpen } from "@/components/common/sidebar-toggle";
import { EnrichedTopicNote } from "../queries";

export interface AvailableTopicItem {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
}

export interface NotesNotebookViewProps {
  chapterName: string;
  subjectName?: string;
  chapterOrder?: number;
  initialNotes?: EnrichedTopicNote[];
  availableTopics?: AvailableTopicItem[];
  defaultTopicTitle?: string;
  defaultTopicId?: string;
}

interface NoteItem {
  id: string;
  topic: string;
  content: string;
  topicId?: string;
  chapterName?: string;
  isTemp?: boolean;
}

export function NotesNotebookView({
  chapterName,
  initialNotes = [],
  availableTopics = [],
  defaultTopicId = "",
}: NotesNotebookViewProps) {
  // Format unit label (e.g. "Chemistry Unit-03")
  const { isOpen: isDesktopOpen, toggle: toggleDesktop } = useSidebarOpen();
  const fadeClass = `transition-[opacity,visibility] duration-300 ${
    isDesktopOpen ? "" : "md:invisible md:opacity-0"
  }`;
  const [isLoading, setIsLoading] = useState<boolean>(initialNotes.length === 0);
  const [notes, setNotes] = useState<NoteItem[]>(
    initialNotes.map((n) => ({
      id: n.id,
      topic: n.topic || "Untitled Note",
      content: n.content,
      topicId: n.topicId,
      chapterName: n.chapterName,
    }))
  );

  const [activeNoteId, setActiveNoteId] = useState<string | null>(
    initialNotes[0]?.id || null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Form states for active note editing
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // Fetch real notes from database on mount if initialNotes is empty
  useEffect(() => {
    let isMounted = true;

    async function loadNotes() {
      try {
        const res = await getStudentNotesAction();
        if (isMounted && res.ok && res.notes) {
          const chapterTopicIds = availableTopics.map((t) => t.id);
          const relevant = res.notes.filter((n) => {
            const baseId = (n.topicId || "").split("__")[0].split(":")[0];
            const matchesChapterName =
              n.chapterName &&
              n.chapterName.toLowerCase() === chapterName.toLowerCase();
            const matchesTopicId =
              chapterTopicIds.includes(n.topicId) ||
              chapterTopicIds.includes(baseId);
            return matchesChapterName || matchesTopicId;
          });

          const mapped = relevant.map((n) => ({
            id: n.id,
            topic: n.topic || "Untitled Note",
            content: n.content,
            topicId: n.topicId,
            chapterName: n.chapterName,
          }));

          setNotes(mapped);
          if (mapped.length > 0) {
            setActiveNoteId((prev) =>
              prev && mapped.some((m) => m.id === prev) ? prev : mapped[0].id
            );
          } else {
            setActiveNoteId(null);
          }
        }
      } catch (err) {
        console.error("Failed to load student notes from database:", err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadNotes();

    return () => {
      isMounted = false;
    };
  }, [chapterName, availableTopics]);

  // Current active note
  const activeNote = useMemo(() => {
    if (!activeNoteId) return notes[0] || null;
    return notes.find((n) => n.id === activeNoteId) || notes[0] || null;
  }, [notes, activeNoteId]);

  // Synchronize edit inputs when active note changes or edit mode toggles
  useEffect(() => {
    if (activeNote) {
      setEditTitle(activeNote.topic);
      setEditContent(activeNote.content);
    } else {
      setEditTitle("");
      setEditContent("");
    }
  }, [activeNoteId, activeNote]);

  // Filter notes by search query
  const filteredNotes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.topic.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
  }, [notes, searchQuery]);

  // Handle Create New Note
  const handleCreateNewNote = () => {
    const newNote: NoteItem = {
      id: `temp-${Date.now()}`,
      topic: "",
      content: "",
      topicId: defaultTopicId || availableTopics[0]?.id || "",
      isTemp: true,
    };

    setNotes((prev) => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
    setEditTitle("");
    setEditContent("");
    setIsEditing(true);
    setIsMobileSidebarOpen(false);
  };

  // Handle Save Note
  const handleSave = async () => {
    if (!editTitle.trim()) {
      alert("Please enter a note title.");
      return;
    }

    setIsSaving(true);
    try {
      const topicId =
        activeNote?.topicId || defaultTopicId || availableTopics[0]?.id || "";
      const isRealDbId = activeNote && !activeNote.isTemp && !activeNote.id.startsWith("temp-");

      const res = await saveNoteAction({
        topic: editTitle.trim(),
        content: editContent.trim(),
        topicId: topicId || undefined,
        noteId: isRealDbId ? activeNote.id : undefined,
      });

      if (res.ok && res.note) {
        const savedNote: NoteItem = {
          id: res.note.id,
          topic: res.note.topic || editTitle.trim(),
          content: res.note.content,
          topicId: res.note.topicId,
          chapterName:
            ("chapterName" in res.note
              ? (res.note as EnrichedTopicNote).chapterName
              : undefined) || chapterName,
          isTemp: false,
        };

        setNotes((prev) =>
          prev.map((n) => (n.id === activeNoteId ? savedNote : n))
        );
        setActiveNoteId(savedNote.id);
        setIsEditing(false);
      } else {
        // Fallback local update if offline or preview
        setNotes((prev) =>
          prev.map((n) =>
            n.id === activeNoteId
              ? { ...n, topic: editTitle.trim(), content: editContent.trim(), isTemp: false }
              : n
          )
        );
        setIsEditing(false);
      }
    } catch (err) {
      console.error("Error saving note:", err);
      // Keep optimistic local update
      setNotes((prev) =>
        prev.map((n) =>
          n.id === activeNoteId
            ? { ...n, topic: editTitle.trim(), content: editContent.trim(), isTemp: false }
            : n
        )
      );
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  // Handle Cancel Edit
  const handleCancel = () => {
    // If cancelling a newly created temp note that was never saved, remove it
    if (activeNote?.isTemp) {
      setNotes((prev) => prev.filter((n) => n.id !== activeNote.id));
      setActiveNoteId(notes.find((n) => !n.isTemp)?.id || null);
    } else if (activeNote) {
      setEditTitle(activeNote.topic);
      setEditContent(activeNote.content);
    }
    setIsEditing(false);
  };

  // Handle Delete Note
  const handleDelete = async (noteId: string) => {
    if (!confirm("Are you sure you want to delete this note?")) {
      return;
    }

    setIsDeleting(true);
    try {
      if (!noteId.startsWith("temp-")) {
        await deleteNoteAction(noteId);
      }

      setNotes((prev) => {
        const remaining = prev.filter((n) => n.id !== noteId);
        if (remaining.length > 0) {
          setActiveNoteId(remaining[0].id);
        } else {
          setActiveNoteId(null);
        }
        return remaining;
      });
      setIsEditing(false);
    } catch (err) {
      console.error("Error deleting note:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col md:flex-row bg-white overflow-hidden">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-[#E5E5E5] bg-white shrink-0">
        <div>
          <h2 className="text-base font-bold text-black">{chapterName}</h2>
        </div>
        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="p-2 rounded-xl border border-[#E5E5E5] hover:bg-neutral-100 text-black flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
        >
          <Menu className="w-4 h-4" />
          <span>Notes List</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* LEFT SIDEBAR: Notes List & Search                        */}
      {/* ======================================================== */}
      <aside
        className={`${
          isMobileSidebarOpen ? "flex" : "hidden"
        } h-full w-full shrink-0 flex-col overflow-hidden border-r border-[#E5E5E5] bg-white transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
          isDesktopOpen ? "md:w-72" : "md:w-14"
        }`}
      >
        {/* Chapter title and the open/close button */}
        <div className="relative flex h-16 shrink-0 items-center">
          <h2 className={`w-72 shrink-0 truncate pl-4 pr-14 text-lg font-bold leading-snug tracking-tight text-black sm:pl-5 ${fadeClass}`}>
            {chapterName}
          </h2>
          <SidebarToggle
            isOpen={isDesktopOpen}
            onToggle={toggleDesktop}
            className="absolute right-2 top-3 hidden md:flex"
          />
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label="Close notes list"
            className="absolute right-2 top-3 flex h-10 w-10 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 hover:text-black cursor-pointer md:hidden"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Keeps its width, so the text does not reflow while the sidebar moves */}
        <div className={`flex min-h-0 w-full flex-1 flex-col border-t border-[#E5E5E5] md:w-72 ${fadeClass}`}>
          {/* Search for notes */}
          <div className="p-3.5 border-b border-[#E5E5E5] shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for notes"
                className="w-full pl-9 pr-3.5 py-2 text-xs bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl text-black placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Notes Cards List */}
          <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-3.5 space-y-3">
            {isLoading ? (
              /* Skeleton Loading Animation for Notes Cards */
              <div className="space-y-3 animate-pulse">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA]/70 space-y-2.5"
                  >
                    <div className="h-4 bg-neutral-200 rounded-md w-2/5" />
                    <div className="space-y-1.5 pt-1">
                      <div className="h-2.5 bg-neutral-200/70 rounded-md w-full" />
                      <div className="h-2.5 bg-neutral-200/70 rounded-md w-4/5" />
                      <div className="h-2.5 bg-neutral-200/70 rounded-md w-3/5" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredNotes.length === 0 ? (
              <div className="p-8 text-center flex flex-col items-center justify-center">
                <FileText className="w-8 h-8 text-neutral-300 mb-2 stroke-[1.5]" />
                <p className="text-xs font-semibold text-neutral-600 mb-1">
                  {searchQuery ? "No matching notes" : "No notes yet"}
                </p>
                {searchQuery && (
                  <p className="text-xs text-neutral-500">Try a different keyword.</p>
                )}
              </div>
            ) : (
              filteredNotes.map((note) => {
                const isActive = note.id === activeNoteId;

                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => {
                      setActiveNoteId(note.id);
                      setIsEditing(false);
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer block ${
                      isActive
                        ? "border-neutral-900 bg-neutral-50/60 shadow-xs"
                        : "border-[#E5E5E5] bg-white hover:border-neutral-300"
                    }`}
                  >
                    <h3 className="text-sm font-bold text-black tracking-tight mb-1 truncate">
                      {note.topic || "Untitled Note"}
                    </h3>
                    <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3">
                      {note.content || "Empty note content..."}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Add Note Button at Bottom */}
          <div className="p-3 border-t border-[#E5E5E5] shrink-0 bg-white">
            <button
              type="button"
              onClick={handleCreateNewNote}
              disabled={isLoading}
              className="w-full py-2 px-3 rounded-xl border border-dashed border-neutral-300 hover:border-black hover:bg-neutral-50 text-xs font-semibold text-neutral-700 hover:text-black transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>New Note</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* RIGHT CONTENT PANE: Note Viewing & Editing               */}
      {/* ======================================================== */}
      <main className="flex-1 min-h-0 flex flex-col bg-white overflow-hidden">
        {/* Top Header Bar */}
        <header className="px-6 py-4 sm:px-8 sm:py-5 border-b border-[#E5E5E5] flex items-center justify-between shrink-0 bg-white">
          <h1 className="text-lg sm:text-xl font-bold text-black tracking-tight">
            Notes
          </h1>

          <div className="flex items-center gap-2">
            {isLoading ? (
              <div className="w-20 h-8 rounded-xl bg-neutral-100 animate-pulse" />
            ) : isEditing ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-3.5 py-1.5 rounded-xl border border-[#E5E5E5] text-xs font-semibold text-neutral-600 hover:text-black hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#C0222E] hover:bg-[#a51c27] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  )}
                  <span>Save</span>
                </button>
              </div>
            ) : activeNote ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#C0222E] hover:bg-[#a51c27] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5 fill-white" />
                <span>Edit</span>
              </button>
            ) : null}
          </div>
        </header>

        {/* Note Body Area */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {isLoading ? (
            /* Skeleton Loading Animation for Main Content Pane */
            <div className="max-w-4xl space-y-6 animate-pulse">
              <div className="h-8 bg-neutral-200 rounded-lg w-1/4" />
              <div className="space-y-3 pt-2">
                <div className="h-4 bg-neutral-100 rounded-md w-full" />
                <div className="h-4 bg-neutral-100 rounded-md w-11/12" />
                <div className="h-4 bg-neutral-100 rounded-md w-4/5" />
                <div className="h-4 bg-neutral-100 rounded-md w-full" />
                <div className="h-4 bg-neutral-100 rounded-md w-3/4" />
              </div>
              <div className="space-y-3 pt-4">
                <div className="h-4 bg-neutral-100 rounded-md w-full" />
                <div className="h-4 bg-neutral-100 rounded-md w-5/6" />
                <div className="h-4 bg-neutral-100 rounded-md w-2/3" />
              </div>
            </div>
          ) : activeNote ? (
            <div className="max-w-4xl space-y-4">
              {isEditing ? (
                /* Edit Mode */
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-1.5">
                      Note Title
                    </label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="e.g. Rate Law and Molecularity"
                      className="w-full text-2xl sm:text-3xl font-bold text-black border-b border-[#E5E5E5] focus:border-black outline-none pb-2 transition-colors placeholder:text-neutral-300"
                      autoFocus
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-1.5">
                      Note Content
                    </label>
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      placeholder="Type your notes here..."
                      rows={14}
                      className="w-full text-base sm:text-lg text-neutral-800 leading-relaxed p-4 border border-[#E5E5E5] rounded-2xl focus:border-black outline-none transition-colors resize-y placeholder:text-neutral-400 font-normal"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSave}
                        disabled={isSaving}
                        className="px-5 py-2 rounded-xl bg-[#C0222E] hover:bg-[#a51c27] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {isSaving ? "Saving..." : "Save Changes"}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="px-4 py-2 rounded-xl border border-[#E5E5E5] text-xs font-semibold text-neutral-600 hover:text-black hover:bg-neutral-50 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    {!activeNote.isTemp && (
                      <button
                        type="button"
                        onClick={() => handleDelete(activeNote.id)}
                        disabled={isDeleting}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 p-2 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete this note"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete Note</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* View Mode */
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight mb-4">
                    {activeNote.topic}
                  </h2>
                  <div className="text-base sm:text-lg text-neutral-800 leading-relaxed font-normal whitespace-pre-wrap">
                    {activeNote.content ? (
                      activeNote.content
                    ) : (
                      <span className="text-neutral-400 italic">
                        No content written yet. Click &quot;Edit&quot; above to add notes.
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Empty Notebook State */
            <div className="flex-1 min-h-[360px] flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/mascots/07-notes-page.png"
                alt="Notes Mascot"
                className="w-28 h-28 object-contain select-none mb-3"
              />
              <h3 className="text-lg font-bold text-black mb-4">
                No notes yet
              </h3>
              <button
                type="button"
                onClick={handleCreateNewNote}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C0222E] hover:bg-[#a51c27] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create First Note</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default NotesNotebookView;
