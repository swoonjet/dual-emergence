// Stage 5: Cognition. Tongue vs Tool negotiate the emergence of representational,
// communicative, technologically-capable minds from the locked stage-4 ecosystem.

import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { negotiate } from "../src/referee.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function runCognition({
  seed,
  worldDir,
  formationLocked,
  chemistryLocked,
  replicatorsLocked,
  complexLifeLocked,
  rounds = 3,
}) {
  const schemaText = await readFile(join(ROOT, "schemas/cognition.json"), "utf8");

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
    `LOCKED COMPLEX LIFE (the ecosystem, body plans, and cognitive precursors, fixed):`,
    JSON.stringify(complexLifeLocked, null, 2),
    ``,
    `Your job: negotiate whether cognition (in the strong sense — representational,`,
    `communicative, technologically capable minds) emerges from this ecosystem, and`,
    `if so, what shape it takes. Specifically:`,
    ``,
    `- Which body plan(s) become cognitive lineages? Why them?`,
    `- What is the cognitive substrate — neural, electromagnetic, chemical, hybrid?`,
    `- How do they communicate? Compositional language, pheromone-cipher, EM field`,
    `  modulation, something genuinely strange?`,
    `- What is their representational capacity — reference, composition, theory of`,
    `  mind, abstraction, self-modeling?`,
    `- What technologies emerge? What energy sources do they capture? Do they ever`,
    `  cross the agriculture-equivalent or industry-equivalent thresholds?`,
    `- What is their social structure? Their relationship to their environment?`,
    `- What is their worldview — how do they understand themselves and their world?`,
    `- Are they detectable from other star systems?`,
    `- If they met another alien civilization that emerged under different rules,`,
    `  what would the collision look like?`,
    ``,
    `Be SPECIFIC. Don't deliver "humanoid sapients with language and tools." This`,
    `civilization emerged with NO reference to humanity. If it has language, the`,
    `language has a specific structure rooted in its sensory and motor world. If it`,
    `has technology, the technology is rooted in the energy sources of its world.`,
    `Make it strange.`,
    ``,
    `If the world's body plans, energy budget, or environmental stability genuinely`,
    `cannot support cognitive emergence (no manipulators, no energy concentration`,
    `pathway, ecosystem too unstable, etc.), be honest and negotiate a plateau.`,
  ].join("\n");

  const stageDir = join(worldDir, "stage-5-cognition");
  return negotiate({
    stageDir,
    agentA: { name: "tongue", personaPath: join(ROOT, "agents/cognition/tongue.md") },
    agentB: { name: "tool", personaPath: join(ROOT, "agents/cognition/tool.md") },
    refereePersonaPath: join(ROOT, "agents/referee.md"),
    inputContext,
    schemaText,
    rounds,
    priorLockedJSONs: {
      formation: formationLocked,
      chemistry: chemistryLocked,
      replicators: replicatorsLocked,
      "complex-life": complexLifeLocked,
    },
  });
}
