#!/usr/bin/env node
// Build a labelled artifact gallery for a world.
//
//   node bin/artifacts.js --world 00003t
//
// Steps:
//   1. Curator agent reads all locked stage JSONs + narratives, writes manifest.
//   2. For each artifact: render via ComfyUI, composite label, save.
//   3. Build artifacts/<worldId>.html gallery.

import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { join, resolve, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { curate } from "../src/curator.js";
import { generate, ping } from "../src/comfy.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

const ASPECT_DIMS = {
  landscape: { width: 1216, height: 832 },
  portrait: { width: 832, height: 1216 },
  square: { width: 1024, height: 1024 },
  macro: { width: 1216, height: 832 },
};

function parseArgs(argv) {
  const args = { skipExisting: true };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--world") args.world = argv[++i];
    else if (a === "--force") args.skipExisting = false;
    else if (a === "--max") args.max = Number(argv[++i]);
  }
  return args;
}

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

async function runLabel({ inputPath, outputPath, name, stage, kind, description }) {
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

async function buildGallery({ outPath, worldId, worldName, seed, artifacts, results }) {
  const cards = artifacts.map((a, i) => {
    const r = results[i];
    if (!r) return "";
    const labelledRel = relative(dirname(outPath), r.labelledPath);
    return `
      <article class="card" id="${esc(slug(a.name))}">
        <a href="${esc(labelledRel)}" target="_blank">
          <img src="${esc(labelledRel)}" alt="${esc(a.name)} — ${esc(a.kind)}" loading="lazy" />
        </a>
      </article>`;
  }).join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(worldName)} — artifact field guide</title>
<style>
  :root { color-scheme: dark; }
  body { font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace;
         background: #0a0a0a; color: #e8e8e8;
         margin: 0; padding: 4rem 2rem; }
  header { max-width: 1280px; margin: 0 auto 4rem; }
  h1 { font-family: 'Space Grotesk', system-ui, sans-serif; font-weight: 600;
       font-size: 3rem; letter-spacing: -0.02em; margin: 0 0 0.25em; }
  .seed { color: #888; font-size: 0.85rem; }
  .grid { display: grid; grid-template-columns: 1fr; gap: 2rem;
          max-width: 1280px; margin: 0 auto; }
  @media (min-width: 1100px) {
    .grid { grid-template-columns: 1fr 1fr; }
  }
  .card { margin: 0; }
  .card img { width: 100%; height: auto; display: block; border-radius: 2px; }
  .card a { display: block; }
</style>
</head>
<body>
<header>
  <h1>${esc(worldName)}</h1>
  <div class="seed">artifact field guide · ${esc(artifacts.length)} entries · seed ${esc(seed.seed)} · world ${esc(worldId)}</div>
</header>
<section class="grid">
${cards}
</section>
</body>
</html>`;
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, html);
  return outPath;
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.world) throw new Error("usage: --world ID");

  const worldDir = join(ROOT, "worlds", args.world);
  const seed = JSON.parse(await readFile(join(worldDir, "seed.json"), "utf8"));

  console.log(`\n=== artifact pipeline ===`);
  console.log(`world: ${args.world} · seed ${seed.seed}\n`);

  // 1. Curate
  let manifest;
  const existingManifest = join(worldDir, "artifacts-manifest.json");
  if (args.skipExisting && (await exists(existingManifest))) {
    console.log(`using cached manifest: ${existingManifest}`);
    manifest = JSON.parse(await readFile(existingManifest, "utf8"));
  } else {
    console.log(`curating manifest...`);
    const t0 = Date.now();
    manifest = await curate({ worldDir });
    console.log(`  curated in ${((Date.now() - t0) / 1000).toFixed(1)}s — ${manifest.artifacts.length} artifacts`);
  }

  let artifacts = manifest.artifacts;
  if (args.max) artifacts = artifacts.slice(0, args.max);

  if (!(await ping())) {
    console.error("ComfyUI not reachable; aborting.");
    process.exit(1);
  }

  const renderDir = join(ROOT, "artifacts", args.world, "raw");
  const labelledDir = join(ROOT, "artifacts", args.world, "labelled");
  await mkdir(renderDir, { recursive: true });
  await mkdir(labelledDir, { recursive: true });

  const results = [];
  for (let i = 0; i < artifacts.length; i++) {
    const a = artifacts[i];
    const s = `${String(i + 1).padStart(2, "0")}-${slug(a.name)}`;
    const rawPath = join(renderDir, `${s}.png`);
    const labelledPath = join(labelledDir, `${s}.png`);

    if (args.skipExisting && (await exists(labelledPath))) {
      console.log(`  ${i + 1}/${artifacts.length} ${a.name} — cached`);
      results.push({ rawPath, labelledPath });
      continue;
    }

    const dims = ASPECT_DIMS[a.aspect] || ASPECT_DIMS.landscape;
    process.stdout.write(`  ${i + 1}/${artifacts.length} ${a.name} ... render `);
    const t0 = Date.now();
    try {
      await generate({
        prompt: a.prompt,
        seed: seed.rngSeed + i * 7 + 1000,
        outputPath: rawPath,
        width: dims.width,
        height: dims.height,
      });
      process.stdout.write(`${((Date.now() - t0) / 1000).toFixed(1)}s · label `);
      const t1 = Date.now();
      await runLabel({
        inputPath: rawPath,
        outputPath: labelledPath,
        name: a.name,
        stage: a.stage,
        kind: a.kind,
        description: a.description,
      });
      console.log(`${((Date.now() - t1) / 1000).toFixed(1)}s`);
      results.push({ rawPath, labelledPath });
    } catch (e) {
      console.log(`FAILED: ${e.message}`);
      results.push(null);
    }
  }

  const galleryPath = join(ROOT, "artifacts", `${args.world}.html`);
  await buildGallery({
    outPath: galleryPath,
    worldId: args.world,
    worldName: manifest.world_name || `World ${args.world}`,
    seed,
    artifacts,
    results,
  });
  console.log(`\ngallery: ${galleryPath}`);
}

main().catch((e) => {
  console.error("\nFAILED:", e.message);
  if (e.stack) console.error(e.stack);
  process.exit(1);
});
