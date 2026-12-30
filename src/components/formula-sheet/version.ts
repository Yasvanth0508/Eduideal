import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const SHARED = "src/components/formula-sheet";
const PHYSICS_ICONS = "src/class 12/physics/shared/sheet-icons.tsx";

/**
 * Changes with every change of a sheet or of the shared design. `folder` is the
 * formula-sheet folder of the chapter. For the PDF script and its test.
 */
export function sheetVersion(folder: string) {
  const hash = createHash("sha256");
  for (const file of [
    `${SHARED}/icons.tsx`,
    `${SHARED}/sheet.tsx`,
    `${SHARED}/sheet.module.css`,
    ...(folder.includes("/physics/") ? [PHYSICS_ICONS] : []),
    `${folder}/data.ts`,
    `${folder}/art.tsx`,
    `${folder}/index.tsx`,
  ].filter((file) => existsSync(file)))
    hash.update(
      readFileSync(path.resolve(file), "utf8").replaceAll("\r\n", "\n"),
    );
  return hash.digest("hex").slice(0, 6);
}

const SUBJECTS = ["chemistry", "physics"];

/** Every chapter with a formula sheet, with the name of its PDF. */
export function sheetChapters() {
  return SUBJECTS.flatMap((subject) =>
    readdirSync(`src/class 12/${subject}`)
      .map((slug) => ({
        subject,
        slug,
        folder: `src/class 12/${subject}/${slug}/formula-sheet`,
      }))
      .filter(({ folder }) => existsSync(`${folder}/index.tsx`))
      .map((chapter) => ({
        ...chapter,
        file: `${chapter.slug.replace(/(^|-)[a-z]/g, (part) => part.toUpperCase())}-Formula-Sheet-${sheetVersion(chapter.folder)}.pdf`,
      })),
  );
}
