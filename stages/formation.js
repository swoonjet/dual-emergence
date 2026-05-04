// Stage 1: Formation. Verge vs Cinder negotiate planetary properties from the seed.

import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { negotiate } from "../src/referee.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function runFormation({ seed, worldDir, rounds = 3 }) {
  const schemaText = await readFile(join(ROOT, "schemas/formation.json"), "utf8");

  const inputContext = [
    `SEED CONDITIONS:`,
    JSON.stringify(seed, null, 2),
    ``,
    `These are the disk-derived initial conditions. The protoMassEarth is a rough hint`,
    `from accretion, not the final answer — your negotiation can refine it within a`,
    `factor of ~3 if a giant impact, mass loss, or accretion shutoff justifies it.`,
  ].join("\n");

  const stageDir = join(worldDir, "stage-1-formation");
  const result = await negotiate({
    stageDir,
    agentA: { name: "verge", personaPath: join(ROOT, "agents/formation/verge.md") },
    agentB: { name: "cinder", personaPath: join(ROOT, "agents/formation/cinder.md") },
    refereePersonaPath: join(ROOT, "agents/referee.md"),
    inputContext,
    schemaText,
    rounds,
  });

  return result;
}
