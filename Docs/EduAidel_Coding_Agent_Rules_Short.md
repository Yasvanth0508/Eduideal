# EduAidel — Coding Agent Rules & Design System

## 1. Goal
Keep the codebase **clean, modular, type-safe, secure, performant, and authentic**. Every feature must follow verified requirements without introducing mock data, unnecessary libraries, or outdated patterns.

---

## 2. Tech Stack
- **Framework:** Next.js 16 (App Router, strict TypeScript 5, React 19)
- **Database:** Supabase PostgreSQL
- **ORM:** Drizzle ORM (`src/lib/db/schema.ts`, production DDL in `supabase/schema.sql`)
- **Styling:** Tailwind CSS v4 (`src/app/globals.css`, `@tailwindcss/postcss`)
- **Icons:** `lucide-react`
- **Animation:** Motion
- **Math / Chemistry:** KaTeX (bundled fonts, accessible LaTeX rendering)
- **Validation:** Zod v4
- **Testing:** Node.js native test runner with `tsx` (`node --import tsx --test tests/**/*.test.ts`)

---

## 3. Database Architecture (10 Tables)
PostgreSQL strictly stores dynamic multi-tenant institutional and student state. Educational lesson content is version-controlled in code (`src/content/`) and resolved via `ContentRegistry`.

**Active Tables:**
1. `branches` — Multi-tenant branches (Perambur, Kodungaiyur, Agaram)
2. `boards` — Educational boards (CBSE)
3. `classes` — Grades/classes (Class 12)
4. `users` — Admin and student user profiles (linked to Supabase `auth.users`)
5. `subjects` — Academic subjects (Chemistry, Physics, Mathematics)
6. `student_subjects` — Access control & subject enrollment boundaries
7. `topic_notes` — Private student study notes (keyed by code-defined `topic_id`)
8. `topic_bookmarks` — Student bookmarked topics (keyed by code-defined `topic_id`)
9. `questions` — Diagnostic & practice questions (MCQ / NUMERICAL, keyed by code `chapter_id`)
10. `question_results` — Student test attempts and score tracking

*Rules:*
- Never create database tables for chapters, topics, or content blocks.
- No migration folder or historical migration scripts are retained; `supabase/schema.sql` is the definitive PostgreSQL DDL.
- Store password hashes in Supabase Auth only, never plaintext.

---

## 4. CBSE Class 12 Curriculum Scope
- **Chemistry (10 Complete Units):**
  - *Physical Chemistry:* Solutions (7m), Electrochemistry (9m), Chemical Kinetics (7m)
  - *Inorganic Chemistry:* d- & f-Block Elements (7m), Coordination Compounds (7m)
  - *Organic Chemistry:* Haloalkanes & Haloarenes (6m), Alcohols Phenols & Ethers (6m), Aldehydes Ketones & Carboxylic Acids (8m), Amines (6m), Biomolecules (7m)
- **Physics & Mathematics:** Integrated senior secondary syllabus foundations.

---

## 5. Chapter Study Workspaces (Standard 8 Modules)
Every chapter in the curriculum provides 8 dedicated study workspaces:
1. **Learning Hub** (`/learning-hub`) — Core lesson theory, original NCERT statements, real-world examples, and breakdowns.
2. **3D Models** (`/3d-models`) — Spatial visualizers, crystal lattices, and interactive reaction sandboxes.
3. **Formula Studio** (`/formula-studio`) — Mathematical equations, variable definitions, SI units, and dynamic calculators.
4. **Notes** (`/notes`) — Personal student study notebook with add/delete functionality.
5. **Practice Arena** (`/practice-arena`) — Topic quizzes, CBSE PYQ question banks, and numerical problem drills.
6. **Progress** (`/progress`) — Chapter mastery, quiz completion, and real-time student metrics.
7. **Flash Cards** (`/flash-cards`) — Active-recall spaced repetition flipcards.
8. **Study Planner** (`/study-planner`) — 4-phase structured study roadmap for board examinations.

### Workspace Card UI Rules:
- **NO BADGE CLUTTER:** Do NOT add artificial badges (e.g. "8 modules", "Interactive", "Core", "New") on cards.
- Cards must remain crisp, clean, and focus purely on the module title, colored icon badge, and concise 1–2 sentence description.
- **ZERO MOCK DATA POLICY:** Never display hardcoded mock progress percentages, fake quiz scores, or dummy notes. If content is being authored, display honest "In Preparation" or unauthored empty states.

---

## 6. Desktop Login Design System
- **Breakpoint:** `lg:` and above switches to desktop split layout; mobile stacked view is preserved for screens `< lg`.
- **62% Left White Panel:**
  - High-resolution brand logo (`public/assets/titlebar-logo.png` / `public/assets/eduideal-logo-BUtjWTvV.png`).
  - "Welcome back" display title (Outfit bold) with "Please enter your details" subtitle (Inter).
  - Spacious 48px height (`h-12`) inputs with rounded corners and clean borders.
  - Show / hide password visibility toggle using Lucide icons (`Eye` / `EyeOff`).
  - Crimson sign-in button (`#B83437`).
  - Grounded educational desk illustration (`public/assets/login-study-illustration.png`) in the bottom-left corner.
  - Help text: "Forgot password? contact you branch admin".
- **38% Right Crimson Showcase:**
  - Solid crimson `#B83437` background.
  - Seamless educational doodle pattern overlay (`public/assets/login-doodle-pattern-alpha.png`).
  - Atmospheric lighting radial glow.
  - 3 frosted glassmorphism feature cards with backdrop blur (`bg-white/10 backdrop-blur-md border border-white/15`).

---

## 7. Student Header & Modal System
- **Top Bar:** Clean, sticky navigation with breadcrumbs and student profile pill.
- **Profile Popover:** Compact `w-72` card (`p-4.5`) displaying user avatar, name, email, register number, class, branch, and branch administrator.
- **Logout Confirmation Modal:** Compact modal (`max-w-[350px]`, `p-5 sm:p-6`) with clear title, concise confirmation copy, and rounded compact action buttons.

---

## 8. Typography & Theme Tokens
- **Display Font:** `Outfit` (`font-heading`, geometric display, weights 600, 700, 800, 900) for hero titles, section headings, and cards.
- **UI & Body Font:** `Inter` (`font-sans`, weights 400, 500, 600, 700) for body copy, form inputs, buttons, and navigation.
- **Math / Science:** `KaTeX` renderer with bundled math fonts for LaTeX equations and formulas.
- **Color Palette:**
  - Brand Crimson: Primary `#C0222E`, Showcase Dark Crimson `#B83437`
  - Neutral Backgrounds: Pure White `#FFFFFF`, Neutral Surface `#FAFAFA`
  - Borders: Light Neutral `#E5E5E5`
  - Text: High-contrast Black `#000000`, Secondary `#555555`, Subdued `#737373`

---

## 9. Definition of Done
- TypeScript type-check passes with 0 errors (`npx tsc --noEmit`).
- All unit tests pass cleanly (`npm test`).
- No mock data or dummy fixtures in production components.
- No dead code, debug statements, or obsolete schema files.
