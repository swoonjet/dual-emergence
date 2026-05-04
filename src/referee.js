// The referee runs an N-round dialogue between two opposed agents.
// Round 1: each agent makes an opening proposal independently.
// Rounds 2..N: each agent sees the OTHER's prior turn and responds.
// After the last round, a third "lock" call asks one of the agents (alternated)
// to compose the final locked JSON, citing where each side conceded.
//
// The transcript and locked JSON are both saved. No agent has memory across
// stages — only the locked JSON propagates.

import { runAgent, writeContextFile } from "./agent.js";
import { biasBreakPrompts } from "./bias-breaker.js";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export async function negotiate({
  stageDir,         // working dir for this stage's transcripts
  agentA,           // { name, personaPath }
  agentB,           // { name, personaPath }
  refereePersonaPath, // persona for the lock step (neutral synthesizer)
  inputContext,     // string: what agents need to know (seed or prior locked JSON)
  schemaText,       // string: the JSON schema for the locked output
  rounds = 3,
  renderPromptInstructions, // optional: override "1-3 SDXL prompts" with stage-specific guidance
  priorLockedJSONs = {},    // optional: { stageName: lockedJSON } for the bias-breaker context
  skipBiasBreaker = false,  // optional: bypass the third-agent rewrite pass
}) {
  await mkdir(stageDir, { recursive: true });

  const transcriptPath = join(stageDir, "transcript.md");
  const log = [];

  const turns = []; // { round, agent, content }

  for (let r = 1; r <= rounds; r++) {
    for (const agent of [agentA, agentB]) {
      const prior = turns.length
        ? `\n\n---\nPRIOR TURNS (most recent last):\n\n${turns
            .map((t) => `### Round ${t.round} — ${t.agent}\n${t.content}`)
            .join("\n\n")}`
        : "";

      const opening = r === 1;
      const userPrompt = [
        `You are ${agent.name}. This is round ${r} of ${rounds}.`,
        ``,
        `INPUT CONTEXT:`,
        inputContext,
        ``,
        `OUTPUT SCHEMA (you do NOT write JSON yet — that happens after the final round):`,
        schemaText,
        ``,
        opening
          ? `This is your OPENING proposal. Argue for what you believe, hard. Cite real planetary science. Do not concede yet.`
          : `Read the prior turns. Push back where the other agent is wrong. Concede where they are right and you are wrong. Be specific. Do not collapse to consensus — stay in tension where evidence is genuinely ambiguous.`,
        ``,
        `Format your turn as:`,
        `POSITION:`,
        `(your 2-4 paragraph argument)`,
        ``,
        `CONCESSIONS:`,
        `- (what you accept from the other agent, with reasoning) — empty list "- none" allowed in round 1`,
        ``,
        `OPEN QUESTIONS:`,
        `- (what you still disagree on)`,
        prior,
      ].join("\n");

      const outPath = join(stageDir, `r${r}-${agent.name}.md`);
      process.stdout.write(`  round ${r} — ${agent.name}... `);
      const t0 = Date.now();
      const content = await runAgent({
        personaPath: agent.personaPath,
        userPrompt,
        outputPath: outPath,
      });
      console.log(`${((Date.now() - t0) / 1000).toFixed(1)}s`);
      turns.push({ round: r, agent: agent.name, content });
      log.push(`## Round ${r} — ${agent.name}\n\n${content}\n`);
    }
  }

  // Lock step. The referee persona synthesizes a single locked JSON.
  const lockPrompt = [
    `Two agents have negotiated for ${rounds} rounds. Read the full transcript below.`,
    ``,
    `Your job is to produce the LOCKED JSON for this stage.`,
    `- Where the agents agreed, encode that.`,
    `- Where they conceded, follow the concessions.`,
    `- Where genuine disagreement remained, pick the position better supported by the evidence in the transcript and note it in 'unresolved_tensions'.`,
    `- If the agents negotiated a plateau (this world halts here), set "plateau": true and explain in 'plateau_reason'.`,
    ``,
    `INPUT CONTEXT:`,
    inputContext,
    ``,
    `OUTPUT SCHEMA (write valid JSON matching this — no comments, no trailing commas):`,
    schemaText,
    ``,
    renderPromptInstructions
      ? renderPromptInstructions
      : `Also produce 1-3 SDXL prompts. Each prompt MUST follow one of these framings exactly:`,
    ``,
    `  ORBITAL: a satellite-camera-style top-down or oblique view where the planetary SURFACE fills the entire frame edge-to-edge — terrain features, atmosphere, weather, surface coloration. Do NOT describe the planet "as a sphere" or include its limb. Do NOT include any other moon, satellite, or second planet. Do NOT say "from orbit looking at the planet" — say "satellite imagery of [terrain]" or "high-altitude oblique view of [surface]".`,
    ``,
    `  SURFACE: a ground-level photograph as if taken by a surface lander or hand-held camera. The sky fills the upper third. Only the local sun is visible in the sky. No other planets, no moons, no satellites in frame.`,
    ``,
    `  MICRO: a close-up macro photograph of a specific feature (rock formation, atmospheric phenomenon, ice texture). No celestial bodies in frame at all.`,
    ``,
    `These must be photographic and hard-science consistent. No labels, no diagrams, no text in the image. Each prompt: 2-3 sentences, concrete visual detail.`,
    ``,
    `CRITICAL — depict ACTION AND INTERACTION, not just substrates. The most common failure mode of these renders is producing pretty environments and lonely specimens that don't tell the reader what's HAPPENING. For every prompt:`,
    `  - Describe an ACTIVITY in progress, not just a thing on a substrate. "two cohorts converged at a connector site, percussing on shed armour plates and laying chemical traces" is better than "an alien creature standing on a basalt slope".`,
    `  - For organism prompts: show the organism DOING something — laying a trace, capturing prey, being read by another, replicating, percussing, communicating, building. Multiple specimens INTERACTING is better than one alone.`,
    `  - For environment prompts: show what the environment is FOR — vent fluid streaming through the manifold, brine actively cooking in a pan, ash burying a canonical site mid-deposition, plate being inscribed with a stylus mid-stroke.`,
    `  - For inscription/communication prompts: show the act of inscribing or signalling, with the medium being CHANGED in the moment — a stylus tip on calcite carving the next stroke, a chemical trace being laid, a substrate band being read by an active sensor.`,
    `  - Use action verbs. Use the present continuous tense. Specify what is RIGHT NOW happening that the reader's eye will land on first.`,
    ``,
    `Test each prompt before finalising: if you read the prompt aloud, can you tell me what the SUBJECT IS DOING? If the answer is "existing" or "being there", rewrite.`,
    ``,
    `IMPORTANT — write in plain visual language, not planetary-science jargon. Image models render words literally: "impact ejecta" becomes a glowing object in a crater, "terminator" can become a robot, "limb" can become a body part, "the planet" or "the world" or "from orbit" pulls the model into a sphere-portrait composition. Describe what a CAMERA SEES: "cracked red ground", "lava flow scars", "the small amber sun low on the horizon", "fine grey dust haze". Not: "impact ejecta blanket", "terminator line", "planetary limb", "from low orbit looking down".`,
    ``,
    `IMPORTANT — fight Earth/human bias hard. SDXL collapses anything organism-like onto Earth species (fish, crab, lobster, octopus, dinosaur), anything inscription-like onto Mesopotamian/Egyptian/medieval scripts, anything architectural onto temples/pyramids/cathedrals. Apply ALL these rules:`,
    ``,
    `  - For any prompt containing organisms, LEAD with the style anchor: "wayne barlowe alien xenobiology specimen illustration, ..." or "wayne barlowe speculative biology field illustration, ...". Wayne Barlowe is a known xenobiology illustrator SDXL recognises.`,
    `  - DO NOT use the words "individual", "person", "people", "figure", "form", "portrait", "single", "warrior", "priest", "scribe", "engineer", "monk", "tribe", "village" anywhere. Use "specimen", "the creature", "the cohort", "biological subject".`,
    `  - Describe organism anatomy directly (segment count, tentacle/appendage count, armour material, no face, no eyes). Never "fish-like" or "crab-like".`,
    `  - Describe built forms directly (stone-walled channel, basalt vault, rerouted hot-pool basin). Never "temple", "pyramid", "village".`,
    `  - Describe marks directly (parallel incised grooves, stacked compound shapes). Never "cuneiform" or "hieroglyphs".`,
    `  - Append the anti-bias tail to every prompt: "no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws". For modern-civilization scenes, also: "no metal scaffolding, no machinery, no electric light, no industrial equipment, no high-vis vest, no hardhat, no oil rig, no human industry".`,
    ``,
    `Begin each prompt with the framing tag in brackets, e.g., "[ORBITAL] aerial photograph of...".`,
    ``,
    `Format your output file as:`,
    `\`\`\``,
    `LOCKED_JSON:`,
    `(the JSON object, valid)`,
    ``,
    `RENDER_PROMPTS:`,
    `- (prompt 1)`,
    `- (prompt 2 if useful)`,
    ``,
    `NARRATIVE:`,
    `(one paragraph, third-person, describing what the two agents observed and what they disagreed about — for the field guide)`,
    `\`\`\``,
    ``,
    `--- TRANSCRIPT ---`,
    log.join("\n"),
  ].join("\n");

  const lockOutPath = join(stageDir, "lock.md");
  process.stdout.write(`  lock... `);
  const t0 = Date.now();
  const lockContent = await runAgent({
    personaPath: refereePersonaPath,
    userPrompt: lockPrompt,
    outputPath: lockOutPath,
    maxTurns: 24,
    timeoutMs: 1_200_000,
  });
  console.log(`${((Date.now() - t0) / 1000).toFixed(1)}s`);

  await writeContextFile(transcriptPath, log.join("\n"));

  const parsed = parseLock(lockContent);
  await writeFile(join(stageDir, "locked.json"), JSON.stringify(parsed.locked, null, 2));
  await writeFile(join(stageDir, "narrative.md"), parsed.narrative);

  // Pass the proposed prompts through Axiom (bias-breaker) for first-principles
  // rewriting. The original is preserved on disk for audit. Skip-flag exists so
  // a stage can opt out (e.g., for purely physical stages that don't risk bias).
  let finalPrompts = parsed.prompts;
  if (!skipBiasBreaker && parsed.prompts.length > 0) {
    process.stdout.write(`  bias-breaker... `);
    const t1 = Date.now();
    try {
      finalPrompts = await biasBreakPrompts({
        stageDir,
        lockedJSON: parsed.locked,
        prompts: parsed.prompts,
        priorLockedJSONs,
      });
      console.log(`${((Date.now() - t1) / 1000).toFixed(1)}s`);
    } catch (e) {
      console.log(`FAILED: ${e.message} — falling back to original prompts`);
      await writeFile(join(stageDir, "render-prompts.json"), JSON.stringify(parsed.prompts, null, 2));
    }
  } else {
    await writeFile(join(stageDir, "render-prompts.json"), JSON.stringify(parsed.prompts, null, 2));
  }

  parsed.prompts = finalPrompts;
  return parsed;
}

function parseLock(text) {
  const j = text.match(/LOCKED_JSON:\s*\n([\s\S]*?)(?=\n\s*RENDER_PROMPTS:)/);
  const p = text.match(/RENDER_PROMPTS:\s*\n([\s\S]*?)(?=\n\s*NARRATIVE:)/);
  const n = text.match(/NARRATIVE:\s*\n([\s\S]*?)$/);

  if (!j) throw new Error("lock output missing LOCKED_JSON section:\n" + text.slice(0, 500));

  // Strip surrounding code fences if the agent wrapped it.
  let jsonText = j[1].trim();
  jsonText = jsonText.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();

  let locked;
  try {
    locked = JSON.parse(jsonText);
  } catch (e) {
    throw new Error(`could not parse LOCKED_JSON: ${e.message}\n--- payload ---\n${jsonText.slice(0, 800)}`);
  }

  const prompts = (p ? p[1] : "")
    .split(/\n(?=-\s)/)
    .map((line) => line.trim().replace(/^-\s*/, ""))
    .filter(Boolean);

  return {
    locked,
    prompts,
    narrative: (n ? n[1] : "").trim(),
  };
}
