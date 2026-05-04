// Stage 6: Civilization Arc. Tongue and Tool argue the multi-era developmental
// trajectory of cognition from emergence (stage 5) through to the civilization's
// present state. Same agent voices, new question.

import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { negotiate } from "../src/referee.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function runCivilizationArc({
  seed,
  worldDir,
  formationLocked,
  chemistryLocked,
  replicatorsLocked,
  complexLifeLocked,
  cognitionLocked,
  rounds = 3,
}) {
  const schemaText = await readFile(join(ROOT, "schemas/civilization-arc.json"), "utf8");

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
    `LOCKED REPLICATORS (seed populations, fixed):`,
    JSON.stringify(replicatorsLocked, null, 2),
    ``,
    `LOCKED COMPLEX LIFE (ecosystem and body plans, fixed):`,
    JSON.stringify(complexLifeLocked, null, 2),
    ``,
    `LOCKED COGNITION (the moment cognition emerged — substrate, communication, technology, fixed):`,
    JSON.stringify(cognitionLocked, null, 2),
    ``,
    `Stage 5 captured the threshold. Your job in stage 6 is to fill in THE ARC.`,
    ``,
    `From the moment cognition emerged in this lineage to the civilization's PRESENT,`,
    `negotiate the developmental panels. There should be at least 5 distinct eras,`,
    `usually 6-8. For each era, give:`,
    `  - the dominant technology grade (pre-tool through information-equivalent)`,
    `  - the energy basis they harness`,
    `  - their social organisation`,
    `  - what NEW capabilities appeared in this era`,
    `  - named artifacts and practices that index the era`,
    `  - a daily-life vignette — what does an ordinary member do across a day`,
    `  - the conflict, mythology, art form of the era`,
    `  - what triggered the transition to the next era`,
    ``,
    `Then: a deep species portrait. Anatomy, senses (be specific to their sensory`,
    `world), lifecycle, reproduction, sociality, communication modes for daily vs`,
    `ceremonial vs technical contexts.`,
    ``,
    `Then: the modern state. Population estimate, settlement pattern, institutions,`,
    `current concerns, internal diversity, external awareness, trajectory.`,
    ``,
    `Then: ONE individual or archetype, named or sketched. Tell me one paragraph`,
    `from their life. The reader should leave with that person in their head.`,
    ``,
    `Be RIGOROUSLY non-Earth. They are not us. They never had hands like ours, never`,
    `had fire, never had a face like ours. Don't smuggle in human archetypes —`,
    `priest, scribe, engineer, soldier, merchant. Their roles are their own.`,
    `Don't smuggle in human writing systems, human architecture, human mythology.`,
    `Tell me what THEIR scribes-equivalent does, in their materials, with their`,
    `body geometry, in their world.`,
  ].join("\n");

  const renderPromptInstructions = [
    `Also produce 8-10 SDXL prompts that visualise this civilization arc:`,
    ``,
    `  - 2 prompts that depict an INDIVIDUAL of this species: one showing the body in full, one a close-up of a sensory or manipulator detail.`,
    `  - 1 prompt per ERA panel (~6 prompts total) showing a characteristic SCENE from that era — daily life, a key artifact in use, the social unit at work. Tag each by era name in the prompt for traceability.`,
    `  - 1 prompt depicting the modern state — a present-day scene that captures the civilization as it exists now.`,
    ``,
    `Each prompt MUST follow one of these framings exactly:`,
    ``,
    `  WIDE: a wide environmental shot — a hot-pool basin in use, a manifold under construction, an archive hall with members of the species working at the plates. Sweeping but specific.`,
    ``,
    `  CLOSE: a tight shot of a body part, a tool in use, an inscription being cut, an awaruite nodule being shaped. Specific and tactile.`,
    ``,
    `  PORTRAIT: a single individual with their characteristic posture and gear, in their natural element.`,
    ``,
    `These must be photographic and hard-science consistent. No labels, no diagrams, no text in image. Each prompt: 3-5 sentences. Begin each with the framing tag and the era name (or "PRESENT" or "PORTRAIT") in brackets.`,
    ``,
    `CRITICAL — depict ACTION AND INTERACTION, not just substrates. Don't render a lonely specimen on a basalt slope; render two of them mid-activity, percussing, inscribing, hunting, mound-tending, signalling, reading. For each era panel, show the era's CHARACTERISTIC ACTIVITY mid-moment — the hand at the inscription, the cohort at the manifold, the priest-engineer at the mound — not the empty stage. Use action verbs in the present continuous tense.`,
    ``,
    `IMPORTANT — these are ALIENS. Fight Earth/human bias hard:`,
    `  - Describe their actual anatomy directly. Do NOT use the words "fish", "crab", "lobster", "octopus", "humanoid", "person", "people", "warrior", "priest", "scribe", "engineer", "monk", "tribe", "village".`,
    `  - Describe their actual built forms. Do NOT use "temple", "ziggurat", "pyramid", "cathedral", "mosque", "shrine", "village".`,
    `  - Describe the actual marks they make. Do NOT use "cuneiform", "hieroglyphs", "Sanskrit", or name any human writing system.`,
    `  - Add to every prompt: "no humans, no humanoid, not Earth species, alien xenobiology, speculative biology illustration".`,
    ``,
    `These prompts will be the reader's MAIN entry point into this civilization — they need to make the species feel real, specific, and unmistakably not us.`,
  ].join("\n");

  const stageDir = join(worldDir, "stage-6-civilization-arc");
  return negotiate({
    stageDir,
    agentA: { name: "tongue", personaPath: join(ROOT, "agents/cognition/tongue.md") },
    agentB: { name: "tool", personaPath: join(ROOT, "agents/cognition/tool.md") },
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
    },
  });
}
