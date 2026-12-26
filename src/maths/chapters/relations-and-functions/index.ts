import type { Exercise, Variation } from "../../lib/types";
import { examples } from "./examples";
import { exercise11 } from "./exercise-1-1";
import { exercise12 } from "./exercise-1-2";
import { miscellaneous } from "./miscellaneous";
import { variations11 } from "./variations-1-1";
import { variations12 } from "./variations-1-2";
import { variationsMisc } from "./variations-misc";

export const HOME = "/maths/relations-and-functions";
export const chapter = {
  number: 1,
  title: "Relations and Functions",
  subject: "Mathematics, Class XII",
};
export const exercises: Exercise[] = [exercise11, exercise12, miscellaneous];
/** Everything that opens in the sum player. */
export const collections: Exercise[] = [...exercises, examples];
export const variations: Variation[] = [
  ...variations11,
  ...variations12,
  ...variationsMisc,
];

/** Web address of an exercise: "1.1" becomes "1-1". */
export const slug = (id: string) => id.replace(".", "-");
export const bySlug = (text: string) =>
  collections.find(({ id }) => slug(id) === text);
export const variation = (id: string) => {
  const found = variations.find((item) => item.id === id);
  if (!found) throw new Error(`No variation "${id}"`);
  return found;
};
/** NCERT sums that belong to a variation. */
export const sumsOf = (id: string) =>
  collections.flatMap((exercise) =>
    exercise.sums
      .filter((sum) => sum.variation === id)
      .map((sum) => ({ exercise, n: sum.n })),
  );
