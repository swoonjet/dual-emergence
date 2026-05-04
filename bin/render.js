#!/usr/bin/env node
// Re-renders a stage from its existing render-prompts.json.
// Use when ComfyUI was busy or a previous render failed.
//
//   node bin/render.js --world 00003t --stage formation

import { mkdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generate, ping } from "../src/comfy.js";
import { buildFieldGuide } from "../src/fieldguide.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

const STAGE_DIR_NAME = {
  formation: "stage-1-formation",
  chemistry: "stage-2-chemistry",
  replicators: "stage-3-replicators",
  "complex-life": "stage-4-complex-life",
  cognition: "stage-5-cognition",
  "civilization-arc": "stage-6-civilization-arc",
  "deep-future": "stage-7-deep-future",
};

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--world") args.world = argv[++i];
    else if (a === "--stage") args.stage = argv[++i];
  }
  return args;
}

async function main() {
  const { world, stage } = parseArgs(process.argv);
  if (!world || !stage) throw new Error("usage: --world ID --stage NAME");
  const sd = STAGE_DIR_NAME[stage];
  if (!sd) throw new Error(`unknown stage '${stage}'`);

  const worldDir = join(ROOT, "worlds", world);
  const seed = JSON.parse(await readFile(join(worldDir, "seed.json"), "utf8"));
  const prompts = JSON.parse(
    await readFile(join(worldDir, sd, "render-prompts.json"), "utf8")
  );

  if (!(await ping())) throw new Error("ComfyUI not reachable");

  const renderDir = join(ROOT, "renders", world);
  await mkdir(renderDir, { recursive: true });

  for (let i = 0; i < prompts.length; i++) {
    const out = join(renderDir, `${stage}-${String(i + 1).padStart(2, "0")}.png`);
    process.stdout.write(`render ${i + 1}/${prompts.length}... `);
    const t0 = Date.now();
    try {
      await generate({ prompt: prompts[i], seed: seed.rngSeed + i, outputPath: out });
      console.log(`${((Date.now() - t0) / 1000).toFixed(1)}s → ${out}`);
    } catch (e) {
      console.log(`FAILED: ${e.message}`);
    }
  }

  const fgPath = join(ROOT, "fieldguide", `${world}.html`);
  await buildFieldGuide({
    worldDir,
    fieldGuidePath: fgPath,
    rendersRoot: join(ROOT, "renders"),
    seed,
  });
  console.log(`field guide: ${fgPath}`);
}

main().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
