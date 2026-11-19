-- ==============================================================================
-- Eduideal / Learnova Database Seed Script
-- Target Architecture: Multi-tenant branch curriculum with CBSE Class 12
-- Compatible with: Supabase PostgreSQL & Drizzle ORM Schema
-- ==============================================================================

BEGIN;

-- ------------------------------------------------------------------------------
-- 1. SEED BRANCHES
-- ------------------------------------------------------------------------------
INSERT INTO "branches" ("id", "name", "slug", "is_active", "created_at", "updated_at")
VALUES
  ('b0000000-0000-0000-0000-000000000001', 'Perambur', 'perambur', true, NOW(), NOW()),
  ('b0000000-0000-0000-0000-000000000002', 'Kodungaiyur', 'kodungaiyur', true, NOW(), NOW()),
  ('b0000000-0000-0000-0000-000000000003', 'Agaram, Jn.', 'agaram', true, NOW(), NOW())
ON CONFLICT ("slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "is_active" = EXCLUDED."is_active",
  "updated_at" = NOW();

-- ------------------------------------------------------------------------------
-- 2. SEED BOARDS
-- ------------------------------------------------------------------------------
INSERT INTO "boards" ("id", "name", "slug", "is_active", "created_at")
VALUES
  ('c0000000-0000-0000-0000-000000000001', 'CBSE', 'cbse', true, NOW())
ON CONFLICT ("slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "is_active" = EXCLUDED."is_active";

-- ------------------------------------------------------------------------------
-- 3. SEED CLASSES (Under CBSE)
-- ------------------------------------------------------------------------------
INSERT INTO "classes" ("id", "board_id", "name", "slug", "display_order", "is_active", "created_at")
SELECT
  'd0000000-0000-0000-0000-000000000012',
  b.id,
  '12',
  '12',
  12,
  true,
  NOW()
FROM "boards" b
WHERE b.slug = 'cbse'
ON CONFLICT ("board_id", "slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "display_order" = EXCLUDED."display_order",
  "is_active" = EXCLUDED."is_active";

-- ------------------------------------------------------------------------------
-- 4. SEED SUBJECTS (Under CBSE Class 12)
-- ------------------------------------------------------------------------------
INSERT INTO "subjects" (
  "id",
  "class_id",
  "name",
  "slug",
  "description",
  "thumbnail_url",
  "display_order",
  "is_published",
  "created_at",
  "updated_at"
)
SELECT
  s.id,
  c.id,
  s.name,
  s.slug,
  s.description,
  s.thumbnail_url,
  s.display_order,
  s.is_published,
  NOW(),
  NOW()
FROM (
  VALUES
    (
      'e0000000-0000-0000-0000-000000000001'::uuid,
      'chemistry',
      'Chemistry',
      'Master physical, inorganic, and organic chemistry concepts through interactive 3D simulations, reaction visualizers, and step-by-step NCERT formula solvers.',
      '/assets/eduideal-logo-BUtjWTvV.png',
      1,
      true
    ),
    (
      'e0000000-0000-0000-0000-000000000002'::uuid,
      'physics',
      'Physics',
      'Understand electromagnetic fields, wave optics, and modern physics through intuitive interactive sandboxes, verified derivations, and numerical practice.',
      '/assets/eduideal-logo-BUtjWTvV.png',
      2,
      true
    ),
    (
      'e0000000-0000-0000-0000-000000000003'::uuid,
      'mathematics',
      'Mathematics',
      'Visualize calculus, vectors, 3D coordinate geometry, and matrices with real-time dynamic graphers and step-by-step NCERT problem solving.',
      '/assets/eduideal-logo-BUtjWTvV.png',
      3,
      true
    )
) AS s(id, slug, name, description, thumbnail_url, display_order, is_published)
CROSS JOIN "classes" c
WHERE c.slug = '12'
ON CONFLICT ("class_id", "slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "description" = EXCLUDED."description",
  "display_order" = EXCLUDED."display_order",
  "is_published" = EXCLUDED."is_published",
  "updated_at" = NOW();

COMMIT;
