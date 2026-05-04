// Stage 4: Complex Life. Niche vs Crash negotiate the assembly of multicellular
// life and ecosystem-level complexity from the locked stage-3 replicators.

import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { negotiate } from "../src/referee.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function runComplexLife({
  seed,
  worldDir,
  formationLocked,
  chemistryLocked,
  replicatorsLocked,
  rounds = 3,
}) {
  const schemaText = await readFile(join(ROOT, "schemas/complex-life.json"), "utf8");

  const inputContext = [
    `SEED CONDITIONS:`,
    JSON.stringify(seed, null, 2),
    ``,
    `LOCKED FORMATION (the body, fixed):`,
    JSON.stringify(formationLocked, null, 2),
    ``,
    `LOCKED CHEMISTRY (the prebiotic environment, fixed):`,
    JSON.stringify(chemistryLocked, null, 2),
    ``,
    `LOCKED REPLICATORS (the seed populations, fixed):`,
    JSON.stringify(replicatorsLocked, null, 2),
    ``,
    `Your job: negotiate what happens when these replicator populations run for`,
    `another 1-3 billion years. Specifically:`,
    `- Does multicellularity emerge? In which lineage(s)? How many independent times?`,
    `- What ecosystem layers form (primary producers, herbivores, predators, decomposers)?`,
    `- What body plans appear? Be specific — name them, describe them, root them in`,
    `  the stage-3 replicator classes.`,
    `- What major innovations occur (sexual reproduction, hard parts, photosynthesis-`,
    `  equivalent, motility, sensory organs, communication)?`,
    `- Are there mass extinctions? What triggered them, what survived, what radiated?`,
    `- What ecological dynamics emerge — predator-prey arms races, mutualisms,`,
    `  parasitism, communal organisms?`,
    ``,
    `Be SPECIFIC. Name your organisms, describe them like a field biologist would,`,
    `and ground them in the actual world conditions and replicator inheritance.`,
    ``,
    `If the world's chemistry, energy budget, or replicator architecture genuinely`,
    `cannot support the assembly of complex life (e.g., insufficient redox energy,`,
    `freezing, no concentrating mechanism), be honest and negotiate a plateau.`,
  ].join("\n");

  const stageDir = join(worldDir, "stage-4-complex-life");
  return negotiate({
    stageDir,
    agentA: { name: "niche", personaPath: join(ROOT, "agents/complex-life/niche.md") },
    agentB: { name: "crash", personaPath: join(ROOT, "agents/complex-life/crash.md") },
    refereePersonaPath: join(ROOT, "agents/referee.md"),
    inputContext,
    schemaText,
    rounds,
    priorLockedJSONs: {
      formation: formationLocked,
      chemistry: chemistryLocked,
      replicators: replicatorsLocked,
    },
  });
}
