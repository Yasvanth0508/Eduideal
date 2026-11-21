# EduAidel — AI Agent Codebase Rules & Standards

## 1. Core Architectural Rules
- Follow `Docs/EduAidel_Requirements.md`, `Docs/EduAidel_System_Architecture.md`, `Docs/EduAidel_Database_Schema.md`, and `Docs/EduAidel_Tech_Stack_Updated.md` before coding.
- Keep changes small, modular, typed, and consistent with existing patterns. Do not introduce dependencies or architecture layers without a clear need.
- Separate UI, business logic, database access, and lesson content. Keep database queries out of UI components.
- Validate all external input with Zod; handle loading, empty, and error states explicitly.
- Never weaken authentication, authorization, RLS, or type checks to make a feature work.
- After changes, always run type-check (`npx tsc --noEmit`), unit tests (`npm test`), and lint.

---

## 2. Database & Data Authenticity Rules
- **10 Tables Only:** `branches`, `boards`, `classes`, `users`, `subjects`, `student_subjects`, `topic_notes`, `topic_bookmarks`, `questions`, `question_results`.
- **No Database Chapters/Topics/Blocks:** Educational curriculum structure and lesson content are code-defined in `src/content/` and resolved via `ContentRegistry`.
- **No Migrations in Repo:** The single source of truth for PostgreSQL DDL is `supabase/schema.sql`. Do not create or leave legacy migration files.
- **ZERO MOCK DATA POLICY:** Never introduce hardcoded mock metrics, fake test results, or dummy study notes in user workspaces. Empty or in-preparation states must accurately reflect genuine readiness.

---

## 3. CBSE Class 12 Syllabus & Chapter Workspaces
- Scope: Class 12 Senior Secondary Chemistry (10 official units), Physics, and Mathematics.
- Every chapter provides exactly 8 standard study workspaces:
  1. `learning-hub` — Theory, concepts, NCERT statements, and applications.
  2. `3d-models` — Spatial 3D geometry and molecular visualizers.
  3. `formula-studio` — Equations, variable breakdowns, and interactive calculators.
  4. `notes` — Personal student study notebook.
  5. `practice-arena` — Chapter questions (MCQs & numericals) and PYQ drills.
  6. `progress` — Genuine student completion and test metrics.
  7. `flash-cards` — Spaced-repetition active recall cards.
  8. `study-planner` — Structured 4-phase examination roadmap.
- **Card UI Integrity:** Do NOT add artificial badge clutter (e.g. "8 modules", "Interactive", "Core") to workspace cards. Keep cards focused and clean.

---

## 4. Design & UI Specifications
- **Desktop Login (`lg:` and up):**
  - 62% Left White Section: Titlebar logo, "Welcome back" heading, 48px (`h-12`) inputs, show/hide password toggle, `#B83437` sign-in button, grounded study desk illustration (`login-study-illustration.png`) in bottom-left corner.
  - 38% Right Crimson Section: Dark crimson `#B83437` background, high-res doodle pattern overlay (`login-doodle-pattern-alpha.png`), atmospheric radial lighting glow, and 3 glassmorphism feature cards with backdrop blur.
  - Mobile login is preserved below `lg:`.
- **Student Navigation & Modals:**
  - Header: Clean breadcrumbs and student profile pill.
  - Profile Popover: Compact `w-72` card with student name, email, register number, class, branch, and branch administrator.
  - Logout Modal: Compact confirmation modal (`max-w-[350px]`, `p-5 sm:p-6`) with concise confirmation text.
- **Typography:**
  - Display & Headings: `Inter` (`font-heading`, weights 500, 600, 700, 800, 900).
  - UI/Body: `Inter` (`font-sans`, weights 400, 500, 600, 700).
  - Formulas: KaTeX renderer with bundled math fonts.
  - Colors: Brand Crimson `#C0222E` / `#B83437`, White `#FFFFFF`, Surface `#FAFAFA`, Borders `#E5E5E5`.

---

## 5. Security & Credentials
- Use Supabase Auth as the identity provider. Never store plaintext passwords.
- Keep Supabase service-role keys server-only.
- Enforce role, active-account, and subject-enrollment checks on every protected server route.
- Scope student notes, bookmarks, and question results strictly to the authenticated `auth.uid()`.
- Admins reset credentials via administrative API; they never view existing passwords.
