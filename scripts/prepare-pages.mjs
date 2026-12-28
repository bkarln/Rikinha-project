import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates = ["dist/client", "dist", ".output/public"];
const dir = candidates.find((candidate) => existsSync(join(candidate, "index.html")));

if (!dir) {
  console.error("Static build did not produce index.html.");
  process.exit(1);
}

copyFileSync(join(dir, "index.html"), join(dir, "404.html"));
writeFileSync(join(dir, ".nojekyll"), "");
console.log(`Prepared GitHub Pages files in ${dir}`);
