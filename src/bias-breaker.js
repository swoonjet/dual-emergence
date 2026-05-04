// Run a third agent (Axiom) over a stage's proposed render prompts. The agent
// reads the locked state plus the prompts and rewrites each prompt in
// first-principles language. The original prompts are preserved on disk for
// transparency; the rewritten set replaces render-prompts.json.

import { readFile, writeFile, copyFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runAgent } from "./agent.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function biasBreakPrompts({ stageDir, lockedJSON, prompts, priorLockedJSONs = {} }) {
  if (!prompts || !prompts.length) return prompts;

  const contextLines = [
    `STAGE LOCKED STATE (the actual emergent parameters of this world for THIS stage):`,
    JSON.stringify(lockedJSON, null, 2),
    ``,
  ];

  for (const [name, payload] of Object.entries(priorLockedJSONs)) {
    contextLines.push(`PRIOR LOCKED STATE: ${name}`);
    contextLines.push(JSON.stringify(payload, null, 2));
    contextLines.push(``);
  }

  const proposed = prompts
    .map((p, i) => `${i + 1}. ${p}`)
    .join("\n");

  const userPrompt = [
    `Read the locked parameters below, then rewrite the following ${prompts.length} render`,
    `prompts in strict first-principles language. Do not add or drop prompts. Do not change`,
    `the framing tag. Just translate the body using only the actual emergent parameters.`,
    ``,
    contextLines.join("\n"),
    ``,
    `--- PROPOSED PROMPTS (numbered) ---`,
    proposed,
    ``,
    `Output strict JSON in a \`\`\`json fence as specified in your persona.`,
  ].join("\n");

  const outPath = join(stageDir, "bias-breaker.md");
  const content = await runAgent({
    personaPath: join(ROOT, "agents/bias-breaker.md"),
    userPrompt,
    outputPath: outPath,
    maxTurns: 20,
    timeoutMs: 360_000,
  });

  // Parse JSON fence; tolerate bare JSON.
  const fence = content.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
  let jsonText;
  if (fence) jsonText = fence[1];
  else {
    const trimmed = content.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) jsonText = trimmed;
    else {
      const m = trimmed.match(/\{[\s\S]*\}/);
      if (!m) throw new Error(`bias-breaker output had no JSON:\n${content.slice(0, 600)}`);
      jsonText = m[0];
    }
  }

  let parsed;
  try { parsed = JSON.parse(jsonText); }
  catch (e) { throw new Error(`bias-breaker JSON parse failed: ${e.message}`); }

  const rewritten = Array.isArray(parsed.rewritten) ? parsed.rewritten : null;
  if (!rewritten || rewritten.length !== prompts.length) {
    throw new Error(`bias-breaker returned ${rewritten?.length} prompts, expected ${prompts.length}`);
  }

  // Save the original alongside the rewrite so the user can audit.
  const originalPath = join(stageDir, "render-prompts-original.json");
  const finalPath = join(stageDir, "render-prompts.json");
  await writeFile(originalPath, JSON.stringify(prompts, null, 2));
  await writeFile(finalPath, JSON.stringify(rewritten, null, 2));

  return rewritten;
}
