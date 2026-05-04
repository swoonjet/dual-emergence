#!/usr/bin/env node
// Relabel rendered images with a title + caption baked into a specimen card.
// For each rendered PNG in a world's render dir, look up the prompt, call the
// captioner agent for {title, caption}, and run label.py to overwrite with a
// labelled version. Originals are preserved in renders/<id>/-originals/.
//
//   node bin/relabel.js --world 0001b1
//   node bin/relabel.js --all
//   node bin/relabel.js --world 0001b1 --stage cognition

import { readFile, readdir, mkdir, copyFile, stat } from "node:fs/promises";
import { join, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { captionImage } from "../src/captioner.js";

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

const STAGE_LABELS = {
  formation: "formation",
  chemistry: "chemistry",
  replicators: "replicators",
  "complex-life": "complex life",
  cognition: "cognition",
  "civilization-arc": "civilization arc",
  "deep-future": "deep future",
};

async function exists(p) { try { await stat(p); return true; } catch { return false; } }

async function readJSON(p) { return JSON.parse(await readFile(p, "utf8")); }

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--world") args.world = argv[++i];
    else if (a === "--stage") args.stage = argv[++i];
    else if (a === "--all") args.all = true;
    else if (a === "--force") args.force = true;
  }
  return args;
}

async function runLabelPy({ inputPath, outputPath, name, stage, kind, description }) {
  return new Promise((res, rej) => {
    const proc = spawn("python3", [
      join(ROOT, "src/label.py"),
      inputPath, outputPath, name, stage, kind, description,
    ], { stdio: ["ignore", "pipe", "pipe"] });
    let err = "";
    proc.stderr.on("data", (d) => (err += d.toString()));
    proc.on("close", (code) => code === 0 ? res() : rej(new Error(`label.py exit ${code}: ${err}`)));
    proc.on("error", rej);
  });
}

async function relabelWorld(worldId, onlyStage = null, force = false) {
  const worldDir = join(ROOT, "worlds", worldId);
  const renderDir = join(ROOT, "renders", worldId);
  if (!(await exists(renderDir))) {
    console.log(`  ${worldId}: no renders dir, skipping`);
    return;
  }

  const seed = await readJSON(join(worldDir, "seed.json"));

  // For each stage with locked.json + render-prompts.json, find rendered files
  // in renderDir matching <stage>-XX.png.
  const allRenderFiles = (await readdir(renderDir)).filter((f) => f.endsWith(".png"));
  const originalsDir = join(renderDir, "-originals");
  await mkdir(originalsDir, { recursive: true });

  const priorLockedJSONs = {};

  for (const stage of Object.keys(STAGE_DIR_NAME)) {
    if (onlyStage && stage !== onlyStage) {
      // still load locked for prior context
      const lp = join(worldDir, STAGE_DIR_NAME[stage], "locked.json");
      if (await exists(lp)) priorLockedJSONs[stage] = await readJSON(lp);
      continue;
    }
    const stageDir = join(worldDir, STAGE_DIR_NAME[stage]);
    const lockedPath = join(stageDir, "locked.json");
    const promptsPath = join(stageDir, "render-prompts.json");
    if (!(await exists(lockedPath)) || !(await exists(promptsPath))) {
      // pass through prior context if locked exists
      if (await exists(lockedPath)) priorLockedJSONs[stage] = await readJSON(lockedPath);
      continue;
    }
    const locked = await readJSON(lockedPath);
    const prompts = await readJSON(promptsPath);

    const stageRenders = allRenderFiles
      .filter((f) => f.startsWith(`${stage}-`))
      .sort();

    for (let i = 0; i < stageRenders.length; i++) {
      const filename = stageRenders[i];
      const inputPath = join(renderDir, filename);
      const originalPath = join(originalsDir, filename);
      const prompt = prompts[i];
      if (!prompt) {
        console.log(`    skip ${filename} — no matching prompt`);
        continue;
      }

      // Stash the original on first relabel.
      if (!(await exists(originalPath))) {
        await copyFile(inputPath, originalPath);
      } else if (!force) {
        // Already labelled — re-label only if --force.
        // We detect this by the presence of an originals copy, which means
        // the in-place file may already be labelled. To be safe, re-render
        // from the original.
        await copyFile(originalPath, inputPath);
      }

      // Caption.
      process.stdout.write(`    ${worldId}/${filename} caption... `);
      const t0 = Date.now();
      const captionDir = join(stageDir, "captions");
      await mkdir(captionDir, { recursive: true });
      const captionMd = join(captionDir, `${basename(filename, ".png")}.md`);
      let cap;
      try {
        cap = await captionImage({
          prompt,
          lockedJSON: locked,
          priorLockedJSONs,
          stage,
          imageFilename: filename,
          outputPath: captionMd,
        });
      } catch (e) {
        console.log(`FAILED: ${e.message}`);
        continue;
      }
      const capDt = ((Date.now() - t0) / 1000).toFixed(1);

      // Always source the original for label.py so we don't double-label.
      const labelSource = await exists(originalPath) ? originalPath : inputPath;

      // Run label.py to write labelled version over the source path.
      try {
        await runLabelPy({
          inputPath: labelSource,
          outputPath: inputPath,
          name: cap.title,
          stage: STAGE_LABELS[stage] || stage,
          kind: "scene",
          description: cap.caption,
        });
        console.log(`${capDt}s · "${cap.title}"`);
      } catch (e) {
        console.log(`label FAILED: ${e.message}`);
      }
    }

    priorLockedJSONs[stage] = locked;
  }
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.world && !args.all) {
    console.error("usage: --world ID [--stage NAME] [--force]\n   or  --all");
    process.exit(1);
  }

  const worldsRoot = join(ROOT, "worlds");
  const targets = args.all
    ? (await readdir(worldsRoot)).filter((f) => !f.startsWith("."))
    : [args.world];

  for (const wid of targets) {
    console.log(`\n=== relabel world ${wid} ===`);
    await relabelWorld(wid, args.stage || null, args.force);
  }
}

main().catch((e) => {
  console.error("FAILED:", e.message);
  if (e.stack) console.error(e.stack);
  process.exit(1);
});
