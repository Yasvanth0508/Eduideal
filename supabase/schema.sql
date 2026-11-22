-- ==============================================================================
-- Eduideal (Learnova) — Production PostgreSQL Database Schema
-- Generated from: src/lib/db/schema.ts (Drizzle ORM)
-- Platform: Supabase PostgreSQL
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. ENUMS
-- ------------------------------------------------------------------------------

DO $$ BEGIN
  CREATE TYPE "user_role" AS ENUM ('ADMIN', 'STUDENT');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "question_type" AS ENUM ('MCQ', 'NUMERICAL');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- ------------------------------------------------------------------------------
-- 2. BRANCHES TABLE (Multi-tenant branch management)
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "branches" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "slug" text NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "branches_slug_unique" UNIQUE ("slug")
);

-- ------------------------------------------------------------------------------
-- 3. BOARDS TABLE (e.g., CBSE)
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "boards" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "slug" text NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "boards_slug_unique" UNIQUE ("slug")
);

-- ------------------------------------------------------------------------------
-- 4. CLASSES TABLE (e.g., Class 12 under CBSE)
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "classes" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "board_id" uuid NOT NULL REFERENCES "boards"("id") ON DELETE NO ACTION,
  "name" text NOT NULL,
  "slug" text NOT NULL,
  "display_order" integer DEFAULT 0 NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "classes_board_id_slug_unique" UNIQUE ("board_id", "slug")
);

CREATE INDEX IF NOT EXISTS "classes_board_id_idx" ON "classes" ("board_id");

-- ------------------------------------------------------------------------------
-- 5. USERS TABLE (Accounts synchronized with auth.users)
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "users" (
  "id" uuid PRIMARY KEY NOT NULL,
  "email" text NOT NULL,
  "name" text NOT NULL,
  "role" "user_role" DEFAULT 'STUDENT' NOT NULL,
  "branch_id" uuid NOT NULL REFERENCES "branches"("id") ON DELETE NO ACTION,
  "register_number" text,
  "class_id" uuid REFERENCES "classes"("id") ON DELETE NO ACTION,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "users_email_unique" UNIQUE ("email"),
  CONSTRAINT "users_register_number_unique" UNIQUE ("register_number")
);

CREATE INDEX IF NOT EXISTS "users_branch_id_idx" ON "users" ("branch_id");
CREATE INDEX IF NOT EXISTS "users_class_id_idx" ON "users" ("class_id");

-- ------------------------------------------------------------------------------
-- 6. SUBJECTS TABLE (Chemistry, Physics, Mathematics)
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "subjects" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "class_id" uuid NOT NULL REFERENCES "classes"("id") ON DELETE NO ACTION,
  "name" text NOT NULL,
  "slug" text NOT NULL,
  "description" text,
  "thumbnail_url" text,
  "display_order" integer DEFAULT 0 NOT NULL,
  "is_published" boolean DEFAULT false NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "subjects_class_id_slug_unique" UNIQUE ("class_id", "slug")
);

CREATE INDEX IF NOT EXISTS "subjects_class_id_idx" ON "subjects" ("class_id");

-- ------------------------------------------------------------------------------
-- 7. STUDENT_SUBJECTS TABLE (Access control / subject assignments)
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "student_subjects" (
  "student_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "subject_id" uuid NOT NULL REFERENCES "subjects"("id") ON DELETE CASCADE,
  "assigned_at" timestamp with time zone DEFAULT now() NOT NULL,
  "assigned_by" uuid REFERENCES "users"("id") ON DELETE SET NULL,
  "revoked_at" timestamp with time zone,
  "revoked_by" uuid REFERENCES "users"("id") ON DELETE SET NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  CONSTRAINT "student_subjects_student_id_subject_id_pk" PRIMARY KEY ("student_id", "subject_id")
);

CREATE INDEX IF NOT EXISTS "student_subjects_student_idx" ON "student_subjects" ("student_id");
CREATE INDEX IF NOT EXISTS "student_subjects_subject_idx" ON "student_subjects" ("subject_id");

-- ------------------------------------------------------------------------------
-- 8. TOPIC_NOTES TABLE (Student personal notes per topic)
-- NOTE: topic_id references code-defined topic IDs without a database foreign key.
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "topic_notes" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "topic_id" text NOT NULL,
  "topic" text,
  "content" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "topic_notes_student_topic_unique" UNIQUE ("student_id", "topic_id")
);

CREATE INDEX IF NOT EXISTS "topic_notes_student_idx" ON "topic_notes" ("student_id");
CREATE INDEX IF NOT EXISTS "topic_notes_topic_idx" ON "topic_notes" ("topic_id");

-- ------------------------------------------------------------------------------
-- 9. TOPIC_BOOKMARKS TABLE (Student bookmarked topics)
-- NOTE: topic_id references code-defined topic IDs without a database foreign key.
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "topic_bookmarks" (
  "student_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "topic_id" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "topic_bookmarks_student_id_topic_id_pk" PRIMARY KEY ("student_id", "topic_id")
);

CREATE INDEX IF NOT EXISTS "topic_bookmarks_student_idx" ON "topic_bookmarks" ("student_id");
CREATE INDEX IF NOT EXISTS "topic_bookmarks_topic_idx" ON "topic_bookmarks" ("topic_id");

-- ------------------------------------------------------------------------------
-- 10. QUESTIONS TABLE (MCQ and Numerical questions per chapter)
-- NOTE: chapter_id references code-defined chapter IDs without a database foreign key.
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "questions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "subject_id" uuid NOT NULL REFERENCES "subjects"("id") ON DELETE CASCADE,
  "chapter_id" text NOT NULL,
  "topic_id" text,
  "question_type" "question_type" NOT NULL,
  "question_text" text NOT NULL,
  "option_a" text,
  "option_b" text,
  "option_c" text,
  "option_d" text,
  "answer" text NOT NULL,
  "display_order" integer DEFAULT 0 NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "questions_type_fields_check" CHECK (
    (
      "question_type" = 'MCQ'
      AND "option_a" IS NOT NULL
      AND "option_b" IS NOT NULL
      AND "option_c" IS NOT NULL
      AND "option_d" IS NOT NULL
      AND "answer" IN ('A', 'B', 'C', 'D')
    ) OR (
      "question_type" = 'NUMERICAL'
      AND "option_a" IS NULL
      AND "option_b" IS NULL
      AND "option_c" IS NULL
      AND "option_d" IS NULL
    )
  )
);

CREATE INDEX IF NOT EXISTS "questions_subject_id_idx" ON "questions" ("subject_id");
CREATE INDEX IF NOT EXISTS "questions_chapter_id_idx" ON "questions" ("chapter_id");
CREATE INDEX IF NOT EXISTS "questions_topic_id_idx" ON "questions" ("topic_id");
CREATE INDEX IF NOT EXISTS "questions_subject_chapter_idx" ON "questions" ("subject_id", "chapter_id");

-- ------------------------------------------------------------------------------
-- 11. QUESTION_RESULTS TABLE (Student question attempts and score records)
-- ------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "question_results" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "question_id" uuid NOT NULL REFERENCES "questions"("id") ON DELETE CASCADE,
  "selected_answer" text NOT NULL,
  "is_correct" boolean NOT NULL,
  "attempted_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "question_results_student_idx" ON "question_results" ("student_id");
CREATE INDEX IF NOT EXISTS "question_results_question_idx" ON "question_results" ("question_id");
CREATE INDEX IF NOT EXISTS "question_results_student_question_idx" ON "question_results" ("student_id", "question_id");

-- ------------------------------------------------------------------------------
-- 12. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------

ALTER TABLE "branches" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "boards" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "classes" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "subjects" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "student_subjects" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "topic_notes" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "topic_bookmarks" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "questions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "question_results" ENABLE ROW LEVEL SECURITY;

-- Read policies for published/active academic metadata
CREATE POLICY "Public read active branches" ON "branches"
  FOR SELECT USING ("is_active" = true);

CREATE POLICY "Public read active boards" ON "boards"
  FOR SELECT USING ("is_active" = true);

CREATE POLICY "Public read active classes" ON "classes"
  FOR SELECT USING ("is_active" = true);

CREATE POLICY "Public read published subjects" ON "subjects"
  FOR SELECT USING ("is_published" = true);

-- Users policies
CREATE POLICY "Users view own record" ON "users"
  FOR SELECT USING (auth.uid() = "id");

CREATE POLICY "Admins view users in own branch" ON "users"
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM "users" admin_user
      WHERE admin_user."id" = auth.uid()
        AND admin_user."role" = 'ADMIN'
        AND admin_user."branch_id" = "users"."branch_id"
    )
  );

-- Student subject assignments policies
CREATE POLICY "Students view own assigned subjects" ON "student_subjects"
  FOR SELECT USING (auth.uid() = "student_id" AND "is_active" = true);

-- Student personal notes policies
CREATE POLICY "Students manage own notes" ON "topic_notes"
  FOR ALL USING (auth.uid() = "student_id")
  WITH CHECK (auth.uid() = "student_id");

-- Student personal bookmarks policies
CREATE POLICY "Students manage own bookmarks" ON "topic_bookmarks"
  FOR ALL USING (auth.uid() = "student_id")
  WITH CHECK (auth.uid() = "student_id");

-- Questions policies (Students with active subject enrollment can view active questions)
CREATE POLICY "Students view active questions for enrolled subjects" ON "questions"
  FOR SELECT USING (
    "is_active" = true
    AND EXISTS (
      SELECT 1 FROM "student_subjects" ss
      WHERE ss."student_id" = auth.uid()
        AND ss."subject_id" = "questions"."subject_id"
        AND ss."is_active" = true
    )
  );

-- Question results policies
CREATE POLICY "Students manage own question results" ON "question_results"
  FOR ALL USING (auth.uid() = "student_id")
  WITH CHECK (auth.uid() = "student_id");
