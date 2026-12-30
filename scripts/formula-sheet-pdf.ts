/**
 * Prints the formula sheets to the PDFs that students download.
 * Run `npm run sheet:pdf` after a change of the sheet. Every version gets its
 * own file name, so that nobody opens an old download. It needs Google Chrome
 * or Edge; set CHROME_PATH if it is not found.
 */
import "../tests/helpers/css-modules";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { sheetChapters } from "../src/components/formula-sheet/version";

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((file) => file && existsSync(file));
if (!browser) throw new Error("Chrome was not found. Set CHROME_PATH.");

const source = path.resolve("src/components/formula-sheet");
const css = readFileSync(path.join(source, "sheet.module.css"), "utf8").replaceAll(
  "./fonts/",
  `${pathToFileURL(path.join(source, "fonts")).href}/`,
);
const katex = pathToFileURL(path.resolve("node_modules/katex/dist/katex.min.css"));

// A sheet is 1090 px wide. The zoom fits each one on an A4 page of 755 x 1080 px.
const page = (title: string, sheets: string) => `<!doctype html><html lang="en"><meta charset="utf-8">
<title>${title}</title>
<link rel="stylesheet" href="${katex.href}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=block">
<style>${css}
@page { size: A4; margin: 5mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: Inter, "Segoe UI", Arial, sans-serif; }
.sheet { width: 1090px; max-width: none; margin: 0 auto; border: 0; border-radius: 0; }
.sheet + .sheet { break-before: page; }
.formula { overflow: visible; }
</style><body>${sheets}<script>
const sheets = [...document.querySelectorAll(".sheet")];
document.fonts.ready.then(() => {
  const tallest = Math.max(...sheets.map((sheet) => sheet.offsetHeight));
  for (const sheet of sheets) sheet.style.zoom = Math.min(0.693, 1075 / tallest);
});
</script></body></html>`;

const pdfs = path.resolve("public/formula-sheets");
mkdirSync(pdfs, { recursive: true });
const temporary = mkdtempSync(path.join(tmpdir(), "formula-sheet-"));

async function printSheets(chrome: string) {
  for (const { folder, file } of sheetChapters()) {
    const out = path.join(pdfs, file);
    const constant = path.join(folder, "pdf.ts");
    const current = existsSync(constant) ? readFileSync(constant, "utf8") : "";
    if (existsSync(out) && current.includes(file)) continue;
    if (!current) writeFileSync(constant, 'export const PDF_FILE = "";\n');
    const { default: Sheet } = (await import(
      pathToFileURL(path.resolve(folder, "index.tsx")).href
    )) as { default: React.ComponentType<{ print?: boolean }> };
    const html = path.join(temporary, `${file}.html`);
    const name = file.slice(0, file.lastIndexOf("-"));
    writeFileSync(
      html,
      page(
        name.replaceAll("-", " "),
        renderToStaticMarkup(React.createElement(Sheet, { print: true })),
      ),
    );
    spawnSync(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=10000",
      `--user-data-dir=${path.join(temporary, "profile")}`,
      `--print-to-pdf=${out}`,
      pathToFileURL(html).href,
    ]);
    if (!existsSync(out)) throw new Error("The browser did not write the PDF.");
    for (const old of readdirSync(pdfs))
      if (old.startsWith(`${name}-`) && old !== file)
        rmSync(path.join(pdfs, old));
    writeFileSync(
      constant,
      `/** Written by \`npm run sheet:pdf\`. The name changes with the sheet. */\nexport const PDF_FILE = "${file}";\n`,
    );
    console.log(`Saved ${out}`);
  }
}

printSheets(browser).finally(() =>
  rmSync(temporary, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 300,
  }),
);
