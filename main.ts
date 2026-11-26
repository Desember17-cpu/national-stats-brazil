// main.ts — Hand-in entrypoint for "Brazil in Numbers" (@desember179).
// Written from scratch for this bounty. Node 22+, standard library only.
// Copies app/ and screenshots/ into MAKEFUN_OUTPUT_DIR (default /output)
// and writes /output/dossier.json via the kit's buildDossier helper.
// No network, no build step, no external dependencies.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

const appSrc = join(repoRoot, "app");
const shotsSrc = join(repoRoot, "screenshots");
const appDst = join(outDir, "app");
const shotsDst = join(outDir, "screenshots");

mkdirSync(outDir, { recursive: true });
mkdirSync(appDst, { recursive: true });
if (existsSync(shotsSrc)) mkdirSync(shotsDst, { recursive: true });

cpSync(appSrc, appDst, { recursive: true });
if (existsSync(shotsSrc)) cpSync(shotsSrc, shotsDst, { recursive: true });

const dossier = await buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

const dossierOut = join(outDir, "dossier.json");
if (dossier instanceof Uint8Array) {
  writeFileSync(dossierOut, dossier);
} else {
  writeFileSync(dossierOut, JSON.stringify(dossier, null, 2) + "\n");
}
console.log(`Brazil in Numbers hand-in written to ${outDir}`);
console.log(`app files copied, ${existsSync(shotsDst) ? "screenshots copied" : "no screenshots dir"}, dossier.json written`);
