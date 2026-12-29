import type { Exercise, ExerciseInfo, Question } from "./exercises";

interface Book {
  /** Titles, formula sheets and core patterns of all exercises. */
  outline: () => Promise<ExerciseInfo[]>;
  /** The questions of one exercise. Only this one is loaded. */
  exercise: (id: string) => Promise<Exercise>;
}
/** A chapter that lies in one file. */
const whole = (load: () => Promise<Exercise[]>): Book => ({
  outline: () =>
    load().then((list) =>
      list.map((one) => ({ ...one, count: one.questions.length })),
    ),
  exercise: (id) =>
    load().then((list) => list.find((one) => one.id === id) ?? list[0]),
});

/** A chapter with one file for each exercise. */
const parted = (
  outline: () => Promise<{ outline: ExerciseInfo[] }>,
  files: Record<string, () => Promise<Question[]>>,
): Book => ({
  outline: () => outline().then((m) => m.outline),
  exercise: async (id) => {
    const [{ outline: list }, questions] = await Promise.all([
      outline(),
      files[id](),
    ]);
    return { ...list.find((one) => one.id === id)!, questions };
  },
});

const books: Record<string, Book> = {
  "relations-and-functions": parted(
    () => import("../relations-and-functions/outline"),
    {
      "1.1": () =>
        import("../relations-and-functions/exercise-1-1").then(
          (m) => m.questions11,
        ),
      "1.2": () =>
        import("../relations-and-functions/exercise-1-2").then(
          (m) => m.questions12,
        ),
      miscellaneous: () =>
        import("../relations-and-functions/miscellaneous").then(
          (m) => m.questionsMisc,
        ),
    },
  ),
  "inverse-trigonometric-functions": parted(
    () => import("../inverse-trigonometric-functions/outline"),
    {
      "2.1": () =>
        import("../inverse-trigonometric-functions/exercise-2-1").then(
          (m) => m.questions21,
        ),
      "2.2": () =>
        import("../inverse-trigonometric-functions/exercise-2-2").then(
          (m) => m.questions22,
        ),
      miscellaneous: () =>
        import("../inverse-trigonometric-functions/miscellaneous").then(
          (m) => m.questionsMisc,
        ),
    },
  ),
  matrices: parted(() => import("../matrices/outline"), {
    "3.1": () => import("../matrices/exercise-3-1").then((m) => m.questions31),
    "3.2": () => import("../matrices/exercise-3-2").then((m) => m.questions32),
    "3.3": () => import("../matrices/exercise-3-3").then((m) => m.questions33),
    "3.4": () => import("../matrices/exercise-3-3").then((m) => m.questions34),
    miscellaneous: () =>
      import("../matrices/miscellaneous").then((m) => m.questionsMisc),
  }),
  determinants: parted(() => import("../determinants/outline"), {
    "4.1": () =>
      import("../determinants/exercise-4-1").then((m) => m.questions41),
    "4.2": () =>
      import("../determinants/exercise-4-2").then((m) => m.questions42),
    "4.3": () =>
      import("../determinants/exercise-4-3").then((m) => m.questions43),
    "4.4": () =>
      import("../determinants/exercise-4-4").then((m) => m.questions44),
    "4.5": () =>
      import("../determinants/exercise-4-5").then((m) => m.questions45),
    miscellaneous: () =>
      import("../determinants/miscellaneous").then((m) => m.questionsMisc4),
  }),
  "continuity-and-differentiability": parted(
    () => import("../continuity-and-differentiability/outline"),
    {
      "5.1": () =>
        import("../continuity-and-differentiability/exercise-5-1").then(
          (m) => m.questions51,
        ),
      "5.2": () =>
        import("../continuity-and-differentiability/exercise-5-2").then(
          (m) => m.questions52,
        ),
      "5.3": () =>
        import("../continuity-and-differentiability/exercise-5-3").then(
          (m) => m.questions53,
        ),
      "5.4": () =>
        import("../continuity-and-differentiability/exercise-5-4").then(
          (m) => m.questions54,
        ),
      "5.5": () =>
        import("../continuity-and-differentiability/exercise-5-5").then(
          (m) => m.questions55,
        ),
      "5.6": () =>
        import("../continuity-and-differentiability/exercise-5-6").then(
          (m) => m.questions56,
        ),
      "5.7": () =>
        import("../continuity-and-differentiability/exercise-5-7").then(
          (m) => m.questions57,
        ),
      miscellaneous: () =>
        import("../continuity-and-differentiability/miscellaneous").then(
          (m) => m.questionsMisc5,
        ),
    },
  ),
  "application-of-derivatives": whole(() =>
    import("../application-of-derivatives/exercises").then(
      (m) => m.derivativesExercises,
    ),
  ),
  integrals: parted(() => import("../integrals/outline"), {
    "7.1": () => import("../integrals/exercise-7-1").then((m) => m.questions71),
    "7.2": () => import("../integrals/exercise-7-2").then((m) => m.questions72),
    "7.3": () => import("../integrals/exercise-7-3").then((m) => m.questions73),
    "7.4": () => import("../integrals/exercise-7-4").then((m) => m.questions74),
    "7.5": () => import("../integrals/exercise-7-5").then((m) => m.questions75),
    "7.6": () => import("../integrals/exercise-7-6").then((m) => m.questions76),
    "7.7": () => import("../integrals/exercise-7-7").then((m) => m.questions77),
    "7.8": () => import("../integrals/exercise-7-8").then((m) => m.questions78),
    "7.9": () => import("../integrals/exercise-7-9").then((m) => m.questions79),
    "7.10": () =>
      import("../integrals/exercise-7-10").then((m) => m.questions710),
    miscellaneous: () =>
      import("../integrals/miscellaneous").then((m) => m.questionsMisc7),
  }),
  "application-of-integrals": whole(() =>
    import("../application-of-integrals/exercises").then(
      (m) => m.integralsExercises,
    ),
  ),
  "differential-equations": parted(
    () => import("../differential-equations/outline"),
    {
      "9.1": () =>
        import("../differential-equations/exercise-9-1").then(
          (m) => m.questions91,
        ),
      "9.2": () =>
        import("../differential-equations/exercise-9-2").then(
          (m) => m.questions92,
        ),
      "9.3": () =>
        import("../differential-equations/exercise-9-3").then(
          (m) => m.questions93,
        ),
      "9.4": () =>
        import("../differential-equations/exercise-9-4").then(
          (m) => m.questions94,
        ),
      "9.5": () =>
        import("../differential-equations/exercise-9-5").then(
          (m) => m.questions95,
        ),
      miscellaneous: () =>
        import("../differential-equations/miscellaneous").then(
          (m) => m.questionsMisc9,
        ),
    },
  ),
  "vector-algebra": parted(() => import("../vector-algebra/outline"), {
    "10.1": () =>
      import("../vector-algebra/exercise-10-1").then((m) => m.questions101),
    "10.2": () =>
      import("../vector-algebra/exercise-10-2").then((m) => m.questions102),
    "10.3": () =>
      import("../vector-algebra/exercise-10-3").then((m) => m.questions103),
    "10.4": () =>
      import("../vector-algebra/exercise-10-4").then((m) => m.questions104),
    miscellaneous: () =>
      import("../vector-algebra/miscellaneous").then((m) => m.questionsMisc10),
  }),
  "three-dimensional-geometry": whole(() =>
    import("../three-dimensional-geometry/exercises").then(
      (m) => m.geometryExercises,
    ),
  ),
  "linear-programming": whole(() =>
    import("../linear-programming/exercises").then(
      (m) => m.programmingExercises,
    ),
  ),
  probability: parted(() => import("../probability/outline"), {
    "13.1": () =>
      import("../probability/exercise-13-1").then((m) => m.questions131),
    "13.2": () =>
      import("../probability/exercise-13-2").then((m) => m.questions132),
    "13.3": () =>
      import("../probability/exercise-13-3").then((m) => m.questions133),
    miscellaneous: () =>
      import("../probability/miscellaneous").then((m) => m.questionsMisc13),
  }),
};

/** React needs the same promise each time, so every one is kept. */
const kept = new Map<string, Promise<unknown>>();
function keep<T>(key: string, load: () => Promise<T>) {
  if (!kept.has(key)) kept.set(key, load());
  return kept.get(key) as Promise<T>;
}
const none: Promise<null> = Promise.resolve(null);

/** Chapters that are finished, in book order. */
export const bookSlugs = Object.keys(books);
export const outlineOf = (slug: string) =>
  books[slug] ? keep(slug, books[slug].outline) : none;
export const exerciseOf = (slug: string, id: string) =>
  books[slug] ? keep(`${slug}/${id}`, () => books[slug].exercise(id)) : none;
