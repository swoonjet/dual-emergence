#!/usr/bin/env node
// Entry point. Runs a stage of the dual-emergence pipeline.
//
// First run for a seed:    node bin/run.js --seed 42
// Advance an existing world: node bin/run.js --world 000016 --stage chemistry
// Auto-advance to next stage: node bin/run.js --world 000016 --next

import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generateSeed } from "../src/seed.js";
import { runFormation } from "../stages/formation.js";
import { runChemistry } from "../stages/chemistry.js";
import { runReplicators } from "../stages/replicators.js";
import { runComplexLife } from "../stages/complex-life.js";
import { runCognition } from "../stages/cognition.js";
import { runCivilizationArc } from "../stages/civilization-arc.js";
import { runDeepFuture } from "../stages/deep-future.js";
import { generate, ping } from "../src/comfy.js";
import { auditRender } from "../src/auditor.js";
import { captionImage } from "../src/captioner.js";
import { buildFieldGuide } from "../src/fieldguide.js";
import { spawn as spawnProc } from "node:child_process";
import { copyFile } from "node:fs/promises";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

const STAGE_ORDER = ["formation", "chemistry", "replicators", "complex-life", "cognition", "civilization-arc", "deep-future"];

const STAGE_RUNNERS = {
  formation: runFormation,
  chemistry: runChemistry,
  replicators: runReplicators,
  "complex-life": runComplexLife,
  cognition: runCognition,
  "civilization-arc": runCivilizationArc,
  "deep-future": runDeepFuture,
};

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
  const args = { rounds: 3, skipRender: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--seed") args.seed = Number(argv[++i]);
    else if (a === "--world") args.world = argv[++i];
    else if (a === "--stage") args.stage = argv[++i];
    else if (a === "--next") args.next = true;
    else if (a === "--rounds") args.rounds = Number(argv[++i]);
    else if (a === "--skip-render") args.skipRender = true;
  }
  return args;
}

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

async function loadWorld(worldId) {
  const worldDir = join(ROOT, "worlds", worldId);
  if (!(await exists(worldDir))) throw new Error(`world ${worldId} not found at ${worldDir}`);
  const seed = JSON.parse(await readFile(join(worldDir, "seed.json"), "utf8"));
  return { worldDir, seed };
}

async function findNextStage(worldDir) {
  for (const stage of STAGE_ORDER) {
    const lockedPath = join(worldDir, STAGE_DIR_NAME[stage], "locked.json");
    if (!(await exists(lockedPath))) return stage;
  }
  return null;
}

async function loadLocked(worldDir, stage) {
  const p = join(worldDir, STAGE_DIR_NAME[stage], "locked.json");
  return JSON.parse(await readFile(p, "utf8"));
}

async function main() {
  const args = parseArgs(process.argv);

  let worldDir, seed, stage;

  if (args.world) {
    ({ worldDir, seed } = await loadWorld(args.world));
    if (args.next) stage = await findNextStage(worldDir);
    else stage = args.stage;
    if (!stage) throw new Error(`no stage to run; --stage <name> or --next`);
  } else {
    if (typeof args.seed !== "number") throw new Error(`provide --seed N or --world ID`);
    seed = generateSeed(args.seed);
    worldDir = join(ROOT, "worlds", seed.worldId);
    await mkdir(worldDir, { recursive: true });
    await writeFile(join(worldDir, "seed.json"), JSON.stringify(seed, null, 2));
    stage = args.stage || "formation";
  }

  console.log(`\n=== dual-emergence ===`);
  console.log(`world ${seed.worldId} · seed ${seed.seed}`);
  console.log(`star: ${seed.star.spectralType} · ${seed.star.massSolar} M☉ · ${seed.star.ageGyr} Gyr · orbit ${seed.orbit.semiMajorAxisAU} AU`);
  console.log(`stage: ${stage}\n`);

  // Build per-stage input by collecting all earlier locked states.
  const runner = STAGE_RUNNERS[stage];
  if (!runner) throw new Error(`no runner for stage '${stage}'`);

  let result;
  if (stage === "formation") {
    result = await runner({ seed, worldDir, rounds: args.rounds });
  } else if (stage === "chemistry") {
    const formationLocked = await loadLocked(worldDir, "formation");
    result = await runner({ seed, worldDir, formationLocked, rounds: args.rounds });
  } else if (stage === "replicators") {
    const formationLocked = await loadLocked(worldDir, "formation");
    const chemistryLocked = await loadLocked(worldDir, "chemistry");
    result = await runner({ seed, worldDir, formationLocked, chemistryLocked, rounds: args.rounds });
  } else if (stage === "complex-life") {
    const formationLocked = await loadLocked(worldDir, "formation");
    const chemistryLocked = await loadLocked(worldDir, "chemistry");
    const replicatorsLocked = await loadLocked(worldDir, "replicators");
    result = await runner({
      seed, worldDir, formationLocked, chemistryLocked, replicatorsLocked, rounds: args.rounds,
    });
  } else if (stage === "cognition") {
    const formationLocked = await loadLocked(worldDir, "formation");
    const chemistryLocked = await loadLocked(worldDir, "chemistry");
    const replicatorsLocked = await loadLocked(worldDir, "replicators");
    const complexLifeLocked = await loadLocked(worldDir, "complex-life");
    result = await runner({
      seed, worldDir, formationLocked, chemistryLocked, replicatorsLocked, complexLifeLocked,
      rounds: args.rounds,
    });
  } else if (stage === "civilization-arc") {
    const formationLocked = await loadLocked(worldDir, "formation");
    const chemistryLocked = await loadLocked(worldDir, "chemistry");
    const replicatorsLocked = await loadLocked(worldDir, "replicators");
    const complexLifeLocked = await loadLocked(worldDir, "complex-life");
    const cognitionLocked = await loadLocked(worldDir, "cognition");
    result = await runner({
      seed, worldDir, formationLocked, chemistryLocked, replicatorsLocked, complexLifeLocked,
      cognitionLocked, rounds: args.rounds,
    });
  } else if (stage === "deep-future") {
    const formationLocked = await loadLocked(worldDir, "formation");
    const chemistryLocked = await loadLocked(worldDir, "chemistry");
    const replicatorsLocked = await loadLocked(worldDir, "replicators");
    const complexLifeLocked = await loadLocked(worldDir, "complex-life");
    const cognitionLocked = await loadLocked(worldDir, "cognition");
    const civilizationArcLocked = await loadLocked(worldDir, "civilization-arc");
    result = await runner({
      seed, worldDir, formationLocked, chemistryLocked, replicatorsLocked, complexLifeLocked,
      cognitionLocked, civilizationArcLocked, rounds: args.rounds,
    });
  }

  console.log(`\nlocked: ${join(worldDir, STAGE_DIR_NAME[stage], "locked.json")}`);
  console.log(`narrative: ${result.narrative.slice(0, 220)}${result.narrative.length > 220 ? "..." : ""}`);
  console.log(`render prompts: ${result.prompts.length}`);

  // Renders
  const renderPaths = [];
  if (args.skipRender) {
    console.log(`\nskip-render: not calling ComfyUI`);
  } else {
    const reachable = await ping().catch(() => false);
    if (!reachable) {
      console.log(`\nComfyUI not reachable — skipping renders.`);
      for (const p of result.prompts) console.log(`  - ${p}`);
    } else {
      const renderDir = join(ROOT, "renders", seed.worldId);
      const originalsDir = join(renderDir, "-originals");
      await mkdir(originalsDir, { recursive: true });
      const auditRoot = join(worldDir, STAGE_DIR_NAME[stage], "audits");
      const captionDir = join(worldDir, STAGE_DIR_NAME[stage], "captions");
      await mkdir(captionDir, { recursive: true });
      const MAX_AUDIT_RETRIES = 2;
      // Build prior-locked context for captioner.
      const priorLockedForCaption = {};
      for (const s of STAGE_ORDER) {
        if (s === stage) break;
        try {
          priorLockedForCaption[s] = await loadLocked(worldDir, s);
        } catch {}
      }
      const runLabelPy = ({ inputPath, outputPath, name, stageLabel, kind, description }) =>
        new Promise((res, rej) => {
          const proc = spawnProc("python3", [
            join(ROOT, "src/label.py"),
            inputPath, outputPath, name, stageLabel, kind, description,
          ], { stdio: ["ignore", "pipe", "pipe"] });
          let err = "";
          proc.stderr.on("data", (d) => (err += d.toString()));
          proc.on("close", (code) => code === 0 ? res() : rej(new Error(`label.py exit ${code}: ${err}`)));
          proc.on("error", rej);
        });
      for (let i = 0; i < result.prompts.length; i++) {
        let prompt = result.prompts[i];
        const out = join(renderDir, `${stage}-${String(i + 1).padStart(2, "0")}.png`);
        const auditDir = join(auditRoot, `${String(i + 1).padStart(2, "0")}`);
        let attempt = 1;
        let auditedClean = false;
        while (attempt <= MAX_AUDIT_RETRIES + 1) {
          process.stdout.write(`  render ${i + 1}/${result.prompts.length} att${attempt}... `);
          const t0 = Date.now();
          try {
            await generate({
              prompt,
              seed: seed.rngSeed + i + STAGE_ORDER.indexOf(stage) * 100 + (attempt - 1) * 991,
              outputPath: out,
            });
            console.log(`render ${((Date.now() - t0) / 1000).toFixed(1)}s · audit `);
          } catch (e) {
            console.log(`render FAILED: ${e.message}`);
            break;
          }
          // Audit the rendered image.
          const t1 = Date.now();
          let verdict;
          try {
            verdict = await auditRender({
              imagePath: out,
              prompt,
              lockedJSON: result.locked,
              auditDir,
              attempt,
            });
          } catch (e) {
            console.log(`    audit ERROR: ${e.message} (treating as PASS to avoid loop)`);
            auditedClean = true;
            break;
          }
          const auditDt = ((Date.now() - t1) / 1000).toFixed(1);
          if (verdict.verdict === "PASS") {
            console.log(`    audit ${auditDt}s · PASS`);
            auditedClean = true;
            break;
          }
          console.log(`    audit ${auditDt}s · FAIL — ${(verdict.reasoning || "").slice(0, 100)}`);
          if (attempt > MAX_AUDIT_RETRIES) {
            console.log(`    max retries reached, keeping last render`);
            break;
          }
          // Use rewritten prompt for next attempt.
          if (verdict.rewritten_prompt && verdict.rewritten_prompt.trim()) {
            prompt = verdict.rewritten_prompt.trim();
          }
          attempt++;
        }
        // Caption + label the final render. Stash an unlabelled copy first.
        const filename = `${stage}-${String(i + 1).padStart(2, "0")}.png`;
        const originalCopy = join(originalsDir, filename);
        try { await copyFile(out, originalCopy); } catch {}
        process.stdout.write(`    caption... `);
        const t2 = Date.now();
        try {
          const cap = await captionImage({
            prompt,
            lockedJSON: result.locked,
            priorLockedJSONs: priorLockedForCaption,
            stage,
            imageFilename: filename,
            outputPath: join(captionDir, `${String(i + 1).padStart(2, "0")}.md`),
          });
          await runLabelPy({
            inputPath: originalCopy,
            outputPath: out,
            name: cap.title,
            stageLabel: stage.replace(/-/g, " "),
            kind: "scene",
            description: cap.caption,
          });
          console.log(`${((Date.now() - t2) / 1000).toFixed(1)}s · "${cap.title}"`);
        } catch (e) {
          console.log(`caption FAILED: ${e.message}`);
        }
        renderPaths.push(out);
      }
    }
  }

  // Field guide rebuild from disk (covers all stages run so far).
  const fgPath = join(ROOT, "fieldguide", `${seed.worldId}.html`);
  await buildFieldGuide({
    worldDir,
    fieldGuidePath: fgPath,
    rendersRoot: join(ROOT, "renders"),
    seed,
  });

  console.log(`\nfield guide: ${fgPath}`);
  console.log(`world dir:   ${worldDir}\n`);
}

main().catch((e) => {
  console.error("\nFAILED:", e.message);
  if (e.stack) console.error(e.stack);
  process.exit(1);
});
