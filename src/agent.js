// Wraps `claude --print` to run a single agent turn.
// The agent is given a persona (as system prompt) plus a user prompt and asked
// to write its response to an output file. We then read that file and return
// the contents as a string.

import { spawn } from "node:child_process";
import { readFile, stat, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

const CLAUDE_BIN = process.env.CLAUDE_BIN || "claude";

export async function runAgent({
  personaPath,
  userPrompt,
  outputPath,
  maxTurns = 24,
  timeoutMs = 1_500_000,
}) {
  const persona = await readFile(personaPath, "utf8");
  await mkdir(dirname(outputPath), { recursive: true });

  // Tell the agent explicitly where to write. Tools are restricted so it can
  // only Read (its persona/inputs) and Write (its single response file).
  const wrappedPrompt = [
    userPrompt.trim(),
    "",
    `Write your full response to this exact path: ${outputPath}`,
    "Do not write to any other path. Do not include code fences in the file.",
  ].join("\n");

  const args = [
    "--print",
    "--system-prompt", persona,
    "--allowedTools", "Read,Write",
    "--max-turns", String(maxTurns),
    wrappedPrompt,
  ];

  await new Promise((resolve, reject) => {
    const proc = spawn(CLAUDE_BIN, args, { stdio: ["ignore", "pipe", "pipe"] });
    let stderr = "";
    let stdout = "";
    proc.stdout.on("data", (d) => (stdout += d.toString()));
    proc.stderr.on("data", (d) => (stderr += d.toString()));
    const timer = setTimeout(() => {
      proc.kill("SIGTERM");
      reject(new Error(`agent timed out after ${timeoutMs}ms`));
    }, timeoutMs);
    proc.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        reject(new Error(
          `claude exited ${code}\nstderr: ${stderr}\nstdout: ${stdout.slice(0, 800)}`
        ));
      } else {
        resolve();
      }
    });
    proc.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });

  try {
    await stat(outputPath);
  } catch {
    throw new Error(`agent produced no output at ${outputPath}`);
  }
  const content = await readFile(outputPath, "utf8");
  if (!content.trim()) throw new Error(`agent wrote empty file at ${outputPath}`);
  return content;
}

export async function writeContextFile(path, content) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
}
