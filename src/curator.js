// Calls the Curator persona via claude --print, asking it to produce a JSON
// manifest of artifacts extracted from a world's full set of locked stage JSONs.

import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runAgent } from "./agent.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

const STAGE_DIR_NAME = {
  formation: "stage-1-formation",
  chemistry: "stage-2-chemistry",
  replicators: "stage-3-replicators",
  "complex-life": "stage-4-complex-life",
  cognition: "stage-5-cognition",
};

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

async function readMaybe(p) {
  return (await exists(p)) ? readFile(p, "utf8") : "";
}

export async function curate({ worldDir }) {
  const seed = JSON.parse(await readFile(join(worldDir, "seed.json"), "utf8"));

  const stagePayloads = [];
  for (const [stage, dirName] of Object.entries(STAGE_DIR_NAME)) {
    const lockedPath = join(worldDir, dirName, "locked.json");
    const narrativePath = join(worldDir, dirName, "narrative.md");
    if (!(await exists(lockedPath))) continue;
    const locked = JSON.parse(await readFile(lockedPath, "utf8"));
    const narrative = await readMaybe(narrativePath);
    stagePayloads.push({ stage, locked, narrative });
  }

  const inputContext = [
    `WORLD SEED:`,
    JSON.stringify(seed, null, 2),
    ``,
    ...stagePayloads.flatMap((p) => [
      `=== STAGE: ${p.stage} ===`,
      ``,
      `LOCKED STATE:`,
      JSON.stringify(p.locked, null, 2),
      ``,
      `NARRATIVE:`,
      p.narrative,
      ``,
    ]),
  ].join("\n");

  const userPrompt = [
    `Read the world's full evolutionary record below and produce an artifact`,
    `manifest. 15-25 artifacts total, ranging across all completed stages.`,
    ``,
    `Output strict JSON only, in this shape:`,
    ``,
    `{`,
    `  "world_name": "string",`,
    `  "world_id": "string",`,
    `  "artifacts": [`,
    `    {`,
    `      "name": "string",`,
    `      "stage": "formation | chemistry | replicators | complex-life | cognition",`,
    `      "kind": "location | organism | replicator | structure | tool | inscription | concept-with-form",`,
    `      "description": "1-2 sentence specimen-card text",`,
    `      "prompt": "SDXL prompt — plain visual photographic description",`,
    `      "aspect": "landscape | portrait | square | macro"`,
    `    }`,
    `  ]`,
    `}`,
    ``,
    `Wrap the JSON in a single \`\`\`json ... \`\`\` code fence so I can find it.`,
    `No commentary outside the fence.`,
    ``,
    `--- WORLD RECORD ---`,
    inputContext,
  ].join("\n");

  const outPath = join(worldDir, "artifacts-manifest.md");
  const content = await runAgent({
    personaPath: join(ROOT, "agents/curator.md"),
    userPrompt,
    outputPath: outPath,
    maxTurns: 20,
    timeoutMs: 360_000,
  });

  // Try a code fence first; fall back to parsing the full body, then to a
  // greedy outer-braces match.
  let jsonText;
  const fence = content.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
  if (fence) {
    jsonText = fence[1];
  } else {
    const trimmed = content.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      jsonText = trimmed;
    } else {
      const braces = trimmed.match(/\{[\s\S]*\}/);
      if (!braces) throw new Error(`curator output had no JSON:\n${content.slice(0, 500)}`);
      jsonText = braces[0];
    }
  }

  let manifest;
  try {
    manifest = JSON.parse(jsonText);
  } catch (e) {
    throw new Error(`curator JSON parse failed: ${e.message}\n${jsonText.slice(0, 500)}`);
  }

  await writeFile(join(worldDir, "artifacts-manifest.json"), JSON.stringify(manifest, null, 2));
  return manifest;
}
