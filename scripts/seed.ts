import "dotenv/config";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

import { eq } from "drizzle-orm";
import { db } from "../src/lib/db";
import { branches, boards, classes, subjects, users } from "../src/lib/db/schema";
import { createAdminClient } from "../src/lib/supabase/admin";

async function seed() {
  console.log("🌱 Starting Eduideal database seeding...\n");

  // 1. Seed Branches
  console.log("1. Seeding branches...");
  const branchData = [
    {
      id: "b0000000-0000-0000-0000-000000000001",
      name: "Perambur",
      slug: "perambur",
      isActive: true,
    },
    {
      id: "b0000000-0000-0000-0000-000000000002",
      name: "Kodungaiyur",
      slug: "kodungaiyur",
      isActive: true,
    },
    {
      id: "b0000000-0000-0000-0000-000000000003",
      name: "Agaram, Jn.",
      slug: "agaram",
      isActive: true,
    },
  ];

  for (const b of branchData) {
    await db
      .insert(branches)
      .values(b)
      .onConflictDoUpdate({
        target: branches.slug,
        set: { name: b.name, isActive: b.isActive, updatedAt: new Date() },
      });
  }
  const existingBranches = await db
    .select({ id: branches.id, slug: branches.slug })
    .from(branches);
  const peramburBranch = existingBranches.find((b) => b.slug === "perambur");
  const actualBranchId = peramburBranch?.id || branchData[0].id;
  console.log("   ✅ Branches seeded (Perambur, Kodungaiyur, Agaram).\n");

  // 2. Seed Boards
  console.log("2. Seeding boards...");
  const cbseBoard = {
    id: "c0000000-0000-0000-0000-000000000001",
    name: "CBSE",
    slug: "cbse",
    isActive: true,
  };
  await db
    .insert(boards)
    .values(cbseBoard)
    .onConflictDoUpdate({
      target: boards.slug,
      set: { name: cbseBoard.name, isActive: cbseBoard.isActive },
    });

  const [existingBoard] = await db
    .select({ id: boards.id })
    .from(boards)
    .where(eq(boards.slug, "cbse"))
    .limit(1);
  const actualBoardId = existingBoard?.id || cbseBoard.id;
  console.log(`   ✅ Board seeded (CBSE, ID: ${actualBoardId}).\n`);

  // 3. Seed Classes
  console.log("3. Seeding classes...");
  const class12 = {
    id: "d0000000-0000-0000-0000-000000000012",
    boardId: actualBoardId,
    name: "12",
    slug: "12",
    displayOrder: 12,
    isActive: true,
  };
  await db
    .insert(classes)
    .values(class12)
    .onConflictDoUpdate({
      target: [classes.boardId, classes.slug],
      set: {
        name: class12.name,
        displayOrder: class12.displayOrder,
        isActive: class12.isActive,
      },
    });

  const [existingClass] = await db
    .select({ id: classes.id })
    .from(classes)
    .where(eq(classes.slug, "12"))
    .limit(1);
  const actualClassId = existingClass?.id || class12.id;
  console.log(`   ✅ Class seeded (CBSE Class 12, ID: ${actualClassId}).\n`);

  // 4. Seed Subjects
  console.log("4. Seeding subjects...");
  const subjectList = [
    {
      id: "e0000000-0000-0000-0000-000000000001",
      classId: actualClassId,
      name: "Chemistry",
      slug: "chemistry",
      description:
        "Master physical, inorganic, and organic chemistry concepts through interactive 3D simulations, reaction visualizers, and step-by-step NCERT formula solvers.",
      thumbnailUrl: "/assets/eduideal-logo-BUtjWTvV.png",
      displayOrder: 1,
      isPublished: true,
    },
    {
      id: "e0000000-0000-0000-0000-000000000002",
      classId: actualClassId,
      name: "Physics",
      slug: "physics",
      description:
        "Understand electromagnetic fields, wave optics, and modern physics through intuitive interactive sandboxes, verified derivations, and numerical practice.",
      thumbnailUrl: "/assets/eduideal-logo-BUtjWTvV.png",
      displayOrder: 2,
      isPublished: true,
    },
    {
      id: "e0000000-0000-0000-0000-000000000003",
      classId: actualClassId,
      name: "Mathematics",
      slug: "mathematics",
      description:
        "Visualize calculus, vectors, 3D coordinate geometry, and matrices with real-time dynamic graphers and step-by-step NCERT problem solving.",
      thumbnailUrl: "/assets/eduideal-logo-BUtjWTvV.png",
      displayOrder: 3,
      isPublished: true,
    },
  ];

  for (const s of subjectList) {
    await db
      .insert(subjects)
      .values(s)
      .onConflictDoUpdate({
        target: [subjects.classId, subjects.slug],
        set: {
          name: s.name,
          description: s.description,
          displayOrder: s.displayOrder,
          isPublished: s.isPublished,
          updatedAt: new Date(),
        },
      });
  }
  console.log("   ✅ Subjects seeded (Chemistry, Physics, Mathematics).\n");

  // 5. Seed Admin User
  console.log("5. Checking Admin account...");
  const adminEmail = process.env.ADMIN_EMAIL || "admin@eduideal.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123456";

  try {
    const supabaseAdmin = createAdminClient();

    // Check if auth user already exists
    let authUserId: string | null = null;
    const { data: usersList } = await supabaseAdmin.auth.admin.listUsers();
    const existingAuthUser = usersList?.users?.find(
      (u) => u.email?.toLowerCase() === adminEmail.toLowerCase()
    );

    if (existingAuthUser) {
      authUserId = existingAuthUser.id;
      console.log(`   ℹ️ Auth user found for ${adminEmail} (ID: ${authUserId})`);
    } else {
      const { data: createdAuth, error: createError } =
        await supabaseAdmin.auth.admin.createUser({
          email: adminEmail,
          password: adminPassword,
          email_confirm: true,
        });

      if (createError) {
        console.warn(`   ⚠️ Warning: Could not create admin in Supabase Auth: ${createError.message}`);
      } else if (createdAuth?.user) {
        authUserId = createdAuth.user.id;
        console.log(`   ✅ Created Supabase Auth admin user for ${adminEmail}`);
      }
    }

    if (authUserId) {
      await db
        .insert(users)
        .values({
          id: authUserId,
          email: adminEmail.toLowerCase(),
          name: "Branch Admin (Perambur)",
          role: "ADMIN",
          branchId: actualBranchId, // Perambur branch
          registerNumber: null,
          classId: null,
          isActive: true,
        })
        .onConflictDoUpdate({
          target: users.id,
          set: {
            role: "ADMIN",
            branchId: actualBranchId,
            isActive: true,
            updatedAt: new Date(),
          },
        });
      console.log(`   ✅ Admin linked in database users table (Branch: Perambur).\n`);
    }
  } catch (authErr) {
    console.warn("   ℹ️ Skipped automatic admin user creation (Supabase credentials not configured or unreachable).");
  }

  console.log("🎉 Seeding completed successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed with error:", err);
  process.exit(1);
});
