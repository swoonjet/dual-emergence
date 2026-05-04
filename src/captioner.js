// Generate a {title, caption} pair for a rendered image, using the prompt
// that produced it plus the world's locked-state context.

import { mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runAgent } from "./agent.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function captionImage({
  prompt,
  lockedJSON,
  priorLockedJSONs = {},
  stage,
  imageFilename,
  outputPath,
}) {
  await mkdir(join(outputPath, ".."), { recursive: true });

  const priorContext = Object.entries(priorLockedJSONs)
    .map(([name, payload]) => `=== PRIOR STAGE: ${name} ===\n${JSON.stringify(payload, null, 2).slice(0, 2500)}`)
    .join("\n\n");

  const userPrompt = [
    `Generate a title and caption for this rendered image.`,
    ``,
    `STAGE: ${stage}`,
    `IMAGE FILENAME: ${imageFilename}`,
    ``,
    `PROMPT THAT PRODUCED THE IMAGE:`,
    `"""`,
    prompt,
    `"""`,
    ``,
    `LOCKED STATE for this stage:`,
    `"""`,
    JSON.stringify(lockedJSON, null, 2).slice(0, 6000),
    `"""`,
    ``,
    priorContext ? priorContext : "",
    ``,
    `Output the JSON in a \`\`\`json fence as specified in your persona.`,
  ].join("\n");

  const content = await runAgent({
    personaPath: join(ROOT, "agents/captioner.md"),
    userPrompt,
    outputPath,
    maxTurns: 12,
    timeoutMs: 240_000,
  });

  let jsonText;
  const fence = content.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
  if (fence) jsonText = fence[1];
  else {
    const trimmed = content.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) jsonText = trimmed;
    else {
      const m = trimmed.match(/\{[\s\S]*\}/);
      if (!m) throw new Error(`captioner output had no JSON: ${content.slice(0, 400)}`);
      jsonText = m[0];
    }
  }

  let parsed;
  try { parsed = JSON.parse(jsonText); }
  catch (e) { throw new Error(`captioner JSON parse failed: ${e.message}`); }

  if (!parsed.title || !parsed.caption) {
    throw new Error(`captioner missing title/caption: ${JSON.stringify(parsed).slice(0, 300)}`);
  }
  return { title: parsed.title, caption: parsed.caption };
}
