import "dotenv/config";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

import { eq } from "drizzle-orm";
import { db } from "../src/lib/db";
import { subjects, questions } from "../src/lib/db/schema";

async function seedPracticeQuestions() {
  console.log("🌱 Seeding Chemical Kinetics questions into database...");

  const [chem] = await db
    .select({ id: subjects.id })
    .from(subjects)
    .where(eq(subjects.slug, "chemistry"))
    .limit(1);

  if (!chem) {
    console.error("❌ Chemistry subject not found in DB. Please run main seed first.");
    process.exit(1);
  }

  const chemistryId = chem.id;
  const chapterId = "chemical-kinetics";

  const questionData = [
    // 1. rate-of-reaction
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "rate-of-reaction",
      questionType: "MCQ" as const,
      questionText: "What is the SI unit for the rate of a chemical reaction in aqueous solution?",
      optionA: "mol L⁻¹ s⁻¹",
      optionB: "L mol⁻¹ s⁻¹",
      optionC: "mol⁻¹ s⁻¹",
      optionD: "s⁻¹",
      answer: "A",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "rate-of-reaction",
      questionType: "NUMERICAL" as const,
      questionText: "For the reaction 2N₂O₅ → 4NO₂ + O₂, if the rate of formation of NO₂ is 0.048 mol L⁻¹ s⁻¹, what is the overall rate of reaction in mol L⁻¹ s⁻¹?",
      answer: "0.012",
      displayOrder: 2,
      isActive: true,
    },

    // 2. rate-law-order-molecularity-rate-constant
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "rate-law-order-molecularity-rate-constant",
      questionType: "MCQ" as const,
      questionText: "Which of the following statements regarding the molecularity of an elementary reaction is FALSE?",
      optionA: "It is always an integer greater than zero",
      optionB: "It can be zero or a fractional value",
      optionC: "It is deduced from the balanced elementary step",
      optionD: "It rarely exceeds three due to low probability of multi-particle collisions",
      answer: "B",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "rate-law-order-molecularity-rate-constant",
      questionType: "MCQ" as const,
      questionText: "The rate constant of a reaction is given as k = 3.5 × 10⁻³ L mol⁻¹ s⁻¹. What is the overall order of this reaction?",
      optionA: "Zero order",
      optionB: "First order",
      optionC: "Second order",
      optionD: "Third order",
      answer: "C",
      displayOrder: 2,
      isActive: true,
    },

    // 3. finding-order-and-rate-law-from-data
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "finding-order-and-rate-law-from-data",
      questionType: "MCQ" as const,
      questionText: "When the concentration of reactant A is doubled while keeping all else constant, the initial rate increases fourfold (by factor of 4). What is the reaction order with respect to A?",
      optionA: "0",
      optionB: "1",
      optionC: "2",
      optionD: "3",
      answer: "C",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "finding-order-and-rate-law-from-data",
      questionType: "NUMERICAL" as const,
      questionText: "In a reaction A + B → Products, keeping [B] constant while tripling [A] increases the rate by a factor of 3. What is the partial order with respect to A?",
      answer: "1",
      displayOrder: 2,
      isActive: true,
    },

    // 4. integrated-rate-equations-and-half-life
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "integrated-rate-equations-and-half-life",
      questionType: "MCQ" as const,
      questionText: "A first-order reaction has a half-life (t₁/₂) of 20 minutes. What fraction of the initial reactant remains after 60 minutes?",
      optionA: "1/2",
      optionB: "1/4",
      optionC: "1/8",
      optionD: "1/16",
      answer: "C",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "integrated-rate-equations-and-half-life",
      questionType: "NUMERICAL" as const,
      questionText: "For a zero-order reaction with initial concentration [A]₀ = 0.50 mol L⁻¹ and rate constant k = 0.025 mol L⁻¹ min⁻¹, calculate the half-life t₁/₂ in minutes.",
      answer: "10",
      displayOrder: 2,
      isActive: true,
    },

    // 5. first-order-numericals
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "first-order-numericals",
      questionType: "NUMERICAL" as const,
      questionText: "A first-order decomposition reaction has half-life t₁/₂ = 69.3 seconds. Calculate its rate constant k in s⁻¹ (take ln 2 = 0.693).",
      answer: "0.01",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "first-order-numericals",
      questionType: "NUMERICAL" as const,
      questionText: "For a first order reaction, time required to complete 75% of the reaction is how many times the half-life t₁/₂?",
      answer: "2",
      displayOrder: 2,
      isActive: true,
    },

    // 6. pseudo-first-order-reactions
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "pseudo-first-order-reactions",
      questionType: "MCQ" as const,
      questionText: "Acid-catalyzed hydrolysis of ethyl acetate (CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH) in large excess of water is categorized as:",
      optionA: "True second order",
      optionB: "Pseudo first-order",
      optionC: "Zero order",
      optionD: "Third order",
      answer: "B",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "pseudo-first-order-reactions",
      questionType: "MCQ" as const,
      questionText: "Inversion of cane sugar in aqueous solution follows pseudo-first order kinetics because:",
      optionA: "Sugar concentration is constant",
      optionB: "Water is present in large excess such that its concentration remains virtually unchanged",
      optionC: "Acid catalyst is consumed",
      optionD: "It is an endothermic process",
      answer: "B",
      displayOrder: 2,
      isActive: true,
    },

    // 7. temperature-dependence-arrhenius-equation-activation-energy
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "temperature-dependence-arrhenius-equation-activation-energy",
      questionType: "MCQ" as const,
      questionText: "According to the Arrhenius equation, a plot of ln(k) versus 1/T yields a straight line with a slope equal to:",
      optionA: "-Eₐ / R",
      optionB: "+Eₐ / R",
      optionC: "-Eₐ / 2.303",
      optionD: "-R / Eₐ",
      answer: "A",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "temperature-dependence-arrhenius-equation-activation-energy",
      questionType: "MCQ" as const,
      questionText: "What is the primary effect of adding a positive catalyst to an equilibrium reaction?",
      optionA: "Increases activation energy of the forward reaction",
      optionB: "Lowers activation energy equally for both forward and reverse reactions without altering ΔH",
      optionC: "Shifts the equilibrium constant K_eq towards products",
      optionD: "Increases enthalpy change ΔH",
      answer: "B",
      displayOrder: 2,
      isActive: true,
    },

    // 8. arrhenius-numericals
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "arrhenius-numericals",
      questionType: "NUMERICAL" as const,
      questionText: "The rate constant of a reaction doubles when the temperature increases from 298 K to 308 K. Calculate the activation energy Eₐ in kJ mol⁻¹ (R = 8.314 J K⁻¹ mol⁻¹, ln 2 = 0.693, rounded to 1 decimal place).",
      answer: "52.9",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "arrhenius-numericals",
      questionType: "NUMERICAL" as const,
      questionText: "If a reaction has activation energy Eₐ = 0, what is the value of the ratio k / A at any temperature T according to k = A e^(-Ea/RT)?",
      answer: "1",
      displayOrder: 2,
      isActive: true,
    },

    // 9. collision-theory-and-catalysis
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "collision-theory-and-catalysis",
      questionType: "MCQ" as const,
      questionText: "According to collision theory, an effective collision that leads to product formation requires:",
      optionA: "Only threshold kinetic energy",
      optionB: "Only proper spatial / steric orientation",
      optionC: "Both threshold energy and proper steric orientation of reactant particles",
      optionD: "Very high reactant gas pressure only",
      answer: "C",
      displayOrder: 1,
      isActive: true,
    },
    {
      subjectId: chemistryId,
      chapterId,
      topicId: "collision-theory-and-catalysis",
      questionType: "MCQ" as const,
      questionText: "In the modified collision theory rate equation Rate = P · Z_AB · e^(-Ea/RT), the steric factor 'P' represents:",
      optionA: "Collision frequency per unit volume",
      optionB: "Fraction of molecules having proper mutual orientation during collision",
      optionC: "Gas pressure of the reactants",
      optionD: "Probability of catalyst poisoning",
      answer: "B",
      displayOrder: 2,
      isActive: true,
    },
  ];

  console.log(`Inserting ${questionData.length} questions...`);

  // Clear any existing questions for chemical kinetics to prevent duplicate keys
  await db
    .delete(questions)
    .where(eq(questions.chapterId, chapterId));

  await db.insert(questions).values(questionData);

  console.log("✅ Successfully seeded 18 Chemical Kinetics questions across all 9 topics!\n");
}

seedPracticeQuestions()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Seed error:", err);
    process.exit(1);
  });
