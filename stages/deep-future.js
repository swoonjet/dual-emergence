// Stage 7: Deep Future. Holdfast vs Carry argue the trajectory of the world
// across the next 1-3 Gyr — what happens to the cognitive lineage and the
// planet's accumulated memory under stellar evolution and continuing tectonic
// forcing.

import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { negotiate } from "../src/referee.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function runDeepFuture({
  seed,
  worldDir,
  formationLocked,
  chemistryLocked,
  replicatorsLocked,
  complexLifeLocked,
  cognitionLocked,
  civilizationArcLocked,
  rounds = 3,
}) {
  const schemaText = await readFile(join(ROOT, "schemas/deep-future.json"), "utf8");

  const inputContext = [
    `SEED CONDITIONS:`,
    JSON.stringify(seed, null, 2),
    ``,
    `LOCKED FORMATION (the body, fixed):`,
    JSON.stringify(formationLocked, null, 2),
    ``,
    `LOCKED CHEMISTRY:`,
    JSON.stringify(chemistryLocked, null, 2),
    ``,
    `LOCKED REPLICATORS:`,
    JSON.stringify(replicatorsLocked, null, 2),
    ``,
    `LOCKED COMPLEX LIFE:`,
    JSON.stringify(complexLifeLocked, null, 2),
    ``,
    `LOCKED COGNITION:`,
    JSON.stringify(cognitionLocked, null, 2),
    ``,
    `LOCKED CIVILIZATION ARC (cognitive history through the present):`,
    JSON.stringify(civilizationArcLocked, null, 2),
    ``,
    `Stages 1-6 captured the world up to its present. Stage 7 is the DEEP FUTURE.`,
    `Project this world's trajectory forward across geological time — at least the`,
    `next 1-3 Gyr, ending at or near the host star's transition out of main sequence`,
    `(subgiant phase) where applicable. Negotiate:`,
    ``,
    `- Stellar-evolution forcing: when does insolation rise enough to threaten the`,
    `  surface biosphere? When does the deep aquifer come under threat? When does`,
    `  the host star leave main sequence?`,
    `- Cognitive lineage fate epoch by epoch: do the existing cognitive lineages`,
    `  persist (Holdfast), transform, get succeeded by descendant lineages, or get`,
    `  replaced by successor lineages from other stage-4 body plans (Carry)?`,
    `- The memory substrate question: does the accumulated indexical/environmental`,
    `  record persist into deep time? Does it get READ by successors? Eroded?`,
    `  Rewritten? A planet that has been writing on itself for billions of years —`,
    `  what does that record look like at +2 Gyr depth?`,
    `- Manipulator emergence: does a successor lineage with manipulators ever`,
    `  appear, finally reading what the predecessors wrote? Or does the world end`,
    `  manipulator-less?`,
    `- Refugia: where does life retreat as the surface degrades? Deep aquifer,`,
    `  high-latitude crust, polar ice caps?`,
    `- First-contact window: is there any epoch in the projection during which`,
    `  this civilization or its successors would be detectable from another star?`,
    ``,
    `Be concrete. Give epoch names, durations, specific events. Track named`,
    `lineages from prior stages and give them fates. End with a closing scene at`,
    `the projection horizon — either a survivor at endpoint, or a successor`,
    `reading the dead's inscriptions.`,
    ``,
    `If the world is sterilized completely at endpoint, be honest and set plateau`,
    `true with a real plateau_reason.`,
  ].join("\n");

  const renderPromptInstructions = [
    `Also produce 4-6 SDXL prompts that visualise the deep-future arc:`,
    ``,
    `  - 1-2 prompts depicting a near-term epoch (within 0-500 Myr of present): how the world's biosphere or cognitive lineage looks under early stellar-evolution forcing`,
    `  - 1-2 prompts depicting a mid-term epoch (500 Myr - 1.5 Gyr): refugia, succession events, or substrate transitions`,
    `  - 1 prompt depicting the terminal state: the planet at the projection horizon, either with a survivor or with traces being read by a successor`,
    `  - Optionally 1 prompt of a memory-substrate close-up: an inscription stack at deep time depth being read`,
    ``,
    `Each prompt MUST follow one of these framings:`,
    ``,
    `  WIDE: a wide environmental shot — a deep-future basin, a ruined surface,`,
    `  a successor settlement-equivalent, a stratigraphy of accumulated traces.`,
    ``,
    `  CLOSE: a tight shot of a body part, a substrate feature, a trace being`,
    `  read.`,
    ``,
    `  PORTRAIT: a single specimen of a deep-future organism in their natural`,
    `  element.`,
    ``,
    `CRITICAL — depict ACTION and INTERACTION, not just substrates. Show the moment-of-change, the activity in progress: an aquifer reader pressing a chemoreceptive plate against an ancestral inscription stratum mid-read, a refugium being colonised, a successor lineage cutting its first marks beside the dead's last marks, the moist-greenhouse front advancing across an abandoned canonical site. Action verbs, present continuous tense.`,
    ``,
    `IMPORTANT — these are ALIENS, possibly successor species different from the`,
    `civilization-arc cognitive lineage. Apply the same anti-Earth rules as`,
    `previous stages: lead with "wayne barlowe alien xenobiology specimen`,
    `illustration, ..."; describe actual anatomy directly (no "fish-like",`,
    `"crab-like", "humanoid"); describe built forms directly; describe inscriptions`,
    `as the actual marks; never use "person", "people", "individual", "warrior",`,
    `"priest", "scribe", "village", "temple". Append the standard anti-bias tail.`,
    ``,
    `Begin each prompt with the framing tag and the epoch name in brackets, e.g.`,
    `"[WIDE/Subgiant-Flicker] ...".`,
  ].join("\n");

  const stageDir = join(worldDir, "stage-7-deep-future");
  return negotiate({
    stageDir,
    agentA: { name: "holdfast", personaPath: join(ROOT, "agents/deep-future/holdfast.md") },
    agentB: { name: "carry", personaPath: join(ROOT, "agents/deep-future/carry.md") },
    refereePersonaPath: join(ROOT, "agents/referee.md"),
    inputContext,
    schemaText,
    rounds,
    renderPromptInstructions,
    priorLockedJSONs: {
      formation: formationLocked,
      chemistry: chemistryLocked,
      replicators: replicatorsLocked,
      "complex-life": complexLifeLocked,
      cognition: cognitionLocked,
      "civilization-arc": civilizationArcLocked,
    },
  });
}
