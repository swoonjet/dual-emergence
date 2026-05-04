// Audit a rendered image for Earth-bias leakage. Spawns the Auditor agent
// (via claude --print with Read tool) and parses its JSON verdict.

import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { runAgent } from "./agent.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function auditRender({ imagePath, prompt, lockedJSON, auditDir, attempt = 1 }) {
  await mkdir(auditDir, { recursive: true });

  const userPrompt = [
    `Read the rendered image at this path with the Read tool — it supports PNG:`,
    imagePath,
    ``,
    `It was produced by this SDXL prompt:`,
    `"""`,
    prompt,
    `"""`,
    ``,
    `For reference, the world's locked first-principles parameters relevant to`,
    `what's depicted (use these if you need to write a rewrite):`,
    `"""`,
    JSON.stringify(lockedJSON, null, 2).slice(0, 4000),
    `"""`,
    ``,
    `Apply your audit rules. Output the JSON verdict in a \`\`\`json fence as`,
    `specified in your persona. Read the image first, then write the verdict.`,
  ].join("\n");

  const outPath = join(auditDir, `audit-attempt-${attempt}.md`);
  const content = await runAgent({
    personaPath: join(ROOT, "agents/auditor.md"),
    userPrompt,
    outputPath: outPath,
    maxTurns: 12,
    timeoutMs: 240_000,
  });

  // Parse JSON verdict.
  let jsonText;
  const fence = content.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
  if (fence) jsonText = fence[1];
  else {
    const trimmed = content.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) jsonText = trimmed;
    else {
      const m = trimmed.match(/\{[\s\S]*\}/);
      if (!m) throw new Error(`auditor output had no JSON: ${content.slice(0, 400)}`);
      jsonText = m[0];
    }
  }

  let verdict;
  try { verdict = JSON.parse(jsonText); }
  catch (e) { throw new Error(`auditor JSON parse failed: ${e.message}`); }

  if (!verdict.verdict || !["PASS", "FAIL"].includes(verdict.verdict)) {
    throw new Error(`auditor returned invalid verdict: ${JSON.stringify(verdict).slice(0, 300)}`);
  }

  return verdict;
}
