// Stage 3: Prebiotic Chemistry & Replicators. Drift vs Stem negotiate what
// self-replicating structures emerge given the locked stage-2 chemistry.

import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { negotiate } from "../src/referee.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function runReplicators({ seed, worldDir, formationLocked, chemistryLocked, rounds = 3 }) {
  const schemaText = await readFile(join(ROOT, "schemas/replicators.json"), "utf8");

  const inputContext = [
    `SEED CONDITIONS:`,
    JSON.stringify(seed, null, 2),
    ``,
    `LOCKED FORMATION STATE (the body — fixed, do not re-negotiate):`,
    JSON.stringify(formationLocked, null, 2),
    ``,
    `LOCKED CHEMISTRY STATE (the prebiotic conditions — fixed, do not re-negotiate):`,
    JSON.stringify(chemistryLocked, null, 2),
    ``,
    `Your job is to negotiate what happens when this chemistry actually RUNS for`,
    `tens of millions to billions of years. Specifically:`,
    `- Do self-replicating structures form? If so, what? RNA-like, peptide-like,`,
    `  mineral-templated, autocatalytic networks, vesicle-compartmental, or something`,
    `  that does not map to Earth analogues?`,
    `- How do they compete for the energy sources and feedstock identified in the`,
    `  chemistry stage?`,
    `- What is their fidelity regime — clouds near the error threshold, durable`,
    `  lineages, or somewhere in between?`,
    `- What environmental stresses (temperature swings, radiation spikes, scarcity,`,
    `  cycling) shape their evolution?`,
    `- What ecological niches form? Are there parasites? Cooperators? Hypercycles?`,
    ``,
    `Be SPECIFIC. Give the replicators names, sizes, materials, behaviors. Don't`,
    `abstract them as "replicator X". They are the first inhabitants of this world`,
    `— describe them like a field biologist would.`,
    ``,
    `If the chemistry truly cannot support replication (low active_chemistry, no`,
    `concentrating environment, no energy source, etc.), be honest and negotiate a`,
    `plateau. Not every world produces life.`,
  ].join("\n");

  const stageDir = join(worldDir, "stage-3-replicators");
  const result = await negotiate({
    stageDir,
    agentA: { name: "drift", personaPath: join(ROOT, "agents/replicators/drift.md") },
    agentB: { name: "stem", personaPath: join(ROOT, "agents/replicators/stem.md") },
    refereePersonaPath: join(ROOT, "agents/referee.md"),
    inputContext,
    schemaText,
    rounds,
    priorLockedJSONs: { formation: formationLocked, chemistry: chemistryLocked },
  });

  return result;
}
