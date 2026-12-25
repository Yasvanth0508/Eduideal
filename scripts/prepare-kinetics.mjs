// Keep original lab sources private. Only the split browser bundles and posters go to public.
import { unzipSync } from "fflate";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const zip = readFileSync(
  "src/class 12/chemistry/chemical-kinetics/3d-models/uploaded-labs.zip",
);
const assets = unzipSync(zip, {
  filter: ({ name }) =>
    /^dist\/(?:fonts\/)?[\w-]+\.(?:css|js|webp|woff2)$/.test(name),
});
for (const [name, bytes] of Object.entries(assets)) {
  const path = `public/kinetics/${name.slice(5)}`;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, bytes);
}
