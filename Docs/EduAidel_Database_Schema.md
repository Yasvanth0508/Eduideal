# EduAidel (Learnova) — Database Architecture & Schema Specification

**System:** Learnova by EDUiDEAL Academy  
**Platform:** Supabase PostgreSQL  
**ORM Definition:** Drizzle ORM (`src/lib/db/schema.ts`)  
**Production DDL:** `supabase/schema.sql`  
**Scope:** CBSE Class 12 (Chemistry, Physics, Mathematics) with Multi-Branch Support (Perambur, Kodungaiyur, Agaram)

---

## 1. Architectural Philosophy: Code Curriculum vs. Dynamic Database

EduAidel maintains a strict boundary between static curriculum content and dynamic multi-tenant transactional data:

1. **Curriculum Structure & Lessons are in Code (`src/content/`):**
   - Subjects, chapters, topics, formulas, 3D simulations, graphs, and lesson content blocks are version-controlled TypeScript modules resolved via `ContentRegistry`.
   - Content changes are deployed via Git releases, providing zero-latency server-side rendering, instant builds, and immutable lesson revision histories.
   - Stable string IDs (such as `chem-c01`, `phy-c01-t01`) identify curriculum entities across the application.

2. **Dynamic Database Records are in PostgreSQL (`Supabase`):**
   - Exactly **10 tables** store dynamic institutional data: branch organizations, board definitions, class metadata, user credentials/profiles, subject enrollment access, private student notes, student bookmarks, diagnostic practice questions, and student quiz results.
   - There are **no database tables** for chapters, topics, or content blocks.

---

## 2. Entity Relationship Diagram

```text
branches (Perambur, Kodungaiyur, Agaram)
   │
   ├──< users (ADMIN / STUDENT)
   │       │
   │       ├──< student_subjects >─── subjects ──> classes ──> boards (CBSE)
   │       │                                 │
   │       ├──< topic_notes                  └──< questions (MCQ / NUMERICAL)
   │       │                                          │
   │       ├──< topic_bookmarks                       └──< question_results
   │       │                                                    │
   │       └────────────────────────────────────────────────────┘
```

---

## 3. Data Types & Enums

### `user_role`
- Values: `'ADMIN'`, `'STUDENT'`
- Default: `'STUDENT'`

### `question_type`
- Values: `'MCQ'`, `'NUMERICAL'`
- Enforces question format validation via PostgreSQL table check constraints.

---

## 4. Complete Table Specifications

### 4.1. `branches`
Multi-tenant branch organization.
- `id` (`uuid`, PK, `default gen_random_uuid()`): Stable branch identifier.
- `name` (`text`, NOT NULL): Display name (e.g. `"Perambur"`, `"Kodungaiyur"`, `"Agaram, Jn."`).
- `slug` (`text`, NOT NULL, UNIQUE): URL/system slug (e.g. `"perambur"`).
- `is_active` (`boolean`, NOT NULL, default `true`): Branch active status.
- `created_at` / `updated_at` (`timestamptz`, default `NOW()`).

### 4.2. `boards`
Educational board definitions.
- `id` (`uuid`, PK, `default gen_random_uuid()`): Stable board identifier.
- `name` (`text`, NOT NULL): Display name (e.g. `"CBSE"`).
- `slug` (`text`, NOT NULL, UNIQUE): URL/system slug (e.g. `"cbse"`).
- `is_active` (`boolean`, NOT NULL, default `true`).
- `created_at` (`timestamptz`, default `NOW()`).

### 4.3. `classes`
Grade/standard level under an educational board.
- `id` (`uuid`, PK, `default gen_random_uuid()`).
- `board_id` (`uuid`, NOT NULL, FK -> `boards.id`).
- `name` (`text`, NOT NULL): Class level (e.g. `"12"`).
- `slug` (`text`, NOT NULL): Slug (e.g. `"12"`).
- `display_order` (`integer`, NOT NULL, default `0`).
- `is_active` (`boolean`, NOT NULL, default `true`).
- `created_at` (`timestamptz`, default `NOW()`).
- **Constraints:** UNIQUE `(board_id, slug)`, Index on `board_id`.

### 4.4. `users`
Accounts synchronized with Supabase `auth.users`.
- `id` (`uuid`, PK): Exact ID matching Supabase Auth `auth.users.id`.
- `email` (`text`, NOT NULL, UNIQUE): Case-insensitive login email.
- `name` (`text`, NOT NULL): Student or Admin full name.
- `role` (`user_role`, NOT NULL, default `'STUDENT'`).
- `branch_id` (`uuid`, NOT NULL, FK -> `branches.id`): Branch tenancy.
- `register_number` (`text`, UNIQUE): Student registration number (e.g. `"edui1001"`, NULL for admins).
- `class_id` (`uuid`, FK -> `classes.id`): Enrolled class for students.
- `is_active` (`boolean`, NOT NULL, default `true`).
- `created_at` / `updated_at` (`timestamptz`, default `NOW()`).
- **Constraints:** Indexes on `branch_id`, `class_id`.

### 4.5. `subjects`
Dynamic subject catalog linked to class level.
- `id` (`uuid`, PK, `default gen_random_uuid()`).
- `class_id` (`uuid`, NOT NULL, FK -> `classes.id`).
- `name` (`text`, NOT NULL): Subject name (e.g. `"Chemistry"`, `"Physics"`, `"Mathematics"`).
- `slug` (`text`, NOT NULL): URL slug (`"chemistry"`, `"physics"`, `"mathematics"`).
- `description` (`text`): Subject overview and curriculum summary.
- `thumbnail_url` (`text`): Subject icon or asset URL.
- `display_order` (`integer`, NOT NULL, default `0`).
- `is_published` (`boolean`, NOT NULL, default `false`).
- `created_at` / `updated_at` (`timestamptz`, default `NOW()`).
- **Constraints:** UNIQUE `(class_id, slug)`, Index on `class_id`.

### 4.6. `student_subjects`
Explicit subject enrollment and permission boundary.
- `student_id` (`uuid`, NOT NULL, FK -> `users.id` ON DELETE CASCADE).
- `subject_id` (`uuid`, NOT NULL, FK -> `subjects.id` ON DELETE CASCADE).
- `assigned_at` (`timestamptz`, NOT NULL, default `NOW()`).
- `assigned_by` (`uuid`, FK -> `users.id` ON DELETE SET NULL).
- `revoked_at` (`timestamptz`): Timestamp if access revoked.
- `revoked_by` (`uuid`, FK -> `users.id` ON DELETE SET NULL).
- `is_active` (`boolean`, NOT NULL, default `true`).
- **Constraints:** Composite PK `(student_id, subject_id)`, Indexes on `student_id`, `subject_id`.

### 4.7. `topic_notes`
Private student study notebook entries.
- `id` (`uuid`, PK, `default gen_random_uuid()`).
- `student_id` (`uuid`, NOT NULL, FK -> `users.id` ON DELETE CASCADE).
- `topic_id` (`text`, NOT NULL): Code-defined topic identifier (e.g. `"phy-c01-t01"`).
- `content` (`text`, NOT NULL): Note body.
- `created_at` / `updated_at` (`timestamptz`, default `NOW()`).
- **Constraints:** UNIQUE `(student_id, topic_id)`, Indexes on `student_id`, `topic_id`.
- *Note:* Backward-compatible TypeScript export alias `studentNotes` is provided in `schema.ts`.

### 4.8. `topic_bookmarks`
Student bookmarked topics.
- `student_id` (`uuid`, NOT NULL, FK -> `users.id` ON DELETE CASCADE).
- `topic_id` (`text`, NOT NULL): Code-defined topic identifier.
- `created_at` (`timestamptz`, default `NOW()`).
- **Constraints:** Composite PK `(student_id, topic_id)`, Indexes on `student_id`, `topic_id`.

### 4.9. `questions`
Practice Arena questions (MCQs and Numerical problems) linked to subject and code chapter.
- `id` (`uuid`, PK, `default gen_random_uuid()`).
- `subject_id` (`uuid`, NOT NULL, FK -> `subjects.id` ON DELETE CASCADE).
- `chapter_id` (`text`, NOT NULL): Code-defined chapter identifier (e.g. `"chem-c01"`).
- `question_type` (`question_type`, NOT NULL): `'MCQ'` or `'NUMERICAL'`.
- `question_text` (`text`, NOT NULL): Problem statement or prompt.
- `option_a`, `option_b`, `option_c`, `option_d` (`text`): Answer options for MCQs (NULL for numerical).
- `answer` (`text`, NOT NULL): Correct answer (`'A'|'B'|'C'|'D'` for MCQ, exact numeric value string for numerical).
- `display_order` (`integer`, NOT NULL, default `0`).
- `is_active` (`boolean`, NOT NULL, default `true`).
- `created_at` / `updated_at` (`timestamptz`, default `NOW()`).
- **Check Constraint (`questions_type_fields_check`):**
  ```sql
  CHECK (
    (
      question_type = 'MCQ'
      AND option_a IS NOT NULL AND option_b IS NOT NULL
      AND option_c IS NOT NULL AND option_d IS NOT NULL
      AND answer IN ('A', 'B', 'C', 'D')
    ) OR (
      question_type = 'NUMERICAL'
      AND option_a IS NULL AND option_b IS NULL
      AND option_c IS NULL AND option_d IS NULL
    )
  )
  ```
- **Constraints:** Indexes on `subject_id`, `chapter_id`, and composite `(subject_id, chapter_id)`.

### 4.10. `question_results`
Student question attempts and test records.
- `id` (`uuid`, PK, `default gen_random_uuid()`).
- `student_id` (`uuid`, NOT NULL, FK -> `users.id` ON DELETE CASCADE).
- `question_id` (`uuid`, NOT NULL, FK -> `questions.id` ON DELETE CASCADE).
- `selected_answer` (`text`, NOT NULL): Submitted answer.
- `is_correct` (`boolean`, NOT NULL): True if submitted answer matches correct answer.
- `attempted_at` (`timestamptz`, NOT NULL, default `NOW()`).
- **Constraints:** Indexes on `student_id`, `question_id`, and composite `(student_id, question_id)`.

---

## 5. Drizzle ORM Relations

All relations are defined using `drizzle-orm` in `src/lib/db/schema.ts`:

- `branchesRelations`: `users: many(users)`
- `boardsRelations`: `classes: many(classes)`
- `classesRelations`: `board: one(boards)`, `subjects: many(subjects)`, `students: many(users)`
- `usersRelations`: `branch: one(branches)`, `class: one(classes)`, `studentSubjects: many(studentSubjects)`, `notes: many(topicNotes)`, `bookmarks: many(topicBookmarks)`, `questionResults: many(questionResults)`
- `subjectsRelations`: `class: one(classes)`, `studentAssignments: many(studentSubjects)`, `questions: many(questions)`
- `studentSubjectsRelations`: `student: one(users)`, `subject: one(subjects)`, `assignedByUser: one(users)`, `revokedByUser: one(users)`
- `topicNotesRelations`: `student: one(users)`
- `topicBookmarksRelations`: `student: one(users)`
- `questionsRelations`: `subject: one(subjects)`, `results: many(questionResults)`
- `questionResultsRelations`: `student: one(users)`, `question: one(questions)`

---

## 6. Access Control & Row Level Security (RLS)

1. **Admin Authorization:**
   - Admins can manage student accounts within their own branch (`users.branch_id = admin.branch_id`).
   - Admins assign and revoke subject enrollments in `student_subjects`.
   - Passwords are never stored in plaintext; credentials are issued securely via Supabase Auth admin API.

2. **Student Authorization:**
   - Authenticated students can only view subjects where `student_subjects.is_active = true`.
   - Students can only read and mutate their own notes (`topic_notes.student_id = auth.uid()`).
   - Students can only read and mutate their own bookmarks (`topic_bookmarks.student_id = auth.uid()`).
   - Students can only submit and view their own question results (`question_results.student_id = auth.uid()`).

3. **Public Preview Allowlist:**
   - Visitors without credentials can view designated preview chapters (e.g. Chapter 1 in Physics, Chemistry, and Mathematics) via server-side allowlists without requiring database access.
