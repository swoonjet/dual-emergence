// Renders an HTML field guide entry for a world by reading all stage-N-*
// directories inside the world dir. Re-runnable: each call rebuilds the HTML
// from the current state on disk.

import { readFile, writeFile, mkdir, readdir, stat } from "node:fs/promises";
import { dirname, relative, resolve, join } from "node:path";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

const STAGE_LABELS = {
  formation: "Formation",
  chemistry: "Chemistry",
  replicators: "Prebiotic Chemistry & Replicators",
  "complex-life": "Complex Life",
  cognition: "Cognition",
  "civilization-arc": "Civilization Arc",
  "deep-future": "Deep Future",
};

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

async function readJSON(p) {
  return JSON.parse(await readFile(p, "utf8"));
}

async function readMaybe(p) {
  try { return await readFile(p, "utf8"); } catch { return ""; }
}

async function listRenders(rendersRoot, worldId, stageKey) {
  const dir = join(rendersRoot, worldId);
  if (!(await exists(dir))) return [];
  const all = await readdir(dir);
  return all
    .filter((f) => f.startsWith(`${stageKey}-`) && f.endsWith(".png"))
    .sort()
    .map((f) => join(dir, f));
}

export async function buildFieldGuide({ worldDir, fieldGuidePath, rendersRoot, seed }) {
  const stageDirs = (await readdir(worldDir))
    .filter((d) => d.startsWith("stage-"))
    .sort(); // stage-1-formation, stage-2-chemistry, ...

  const stages = [];
  for (const sd of stageDirs) {
    const stageKey = sd.replace(/^stage-\d+-/, ""); // 'formation', 'chemistry'
    const lockedPath = join(worldDir, sd, "locked.json");
    if (!(await exists(lockedPath))) continue;
    const locked = await readJSON(lockedPath);
    const narrative = await readMaybe(join(worldDir, sd, "narrative.md"));
    const renderPaths = await listRenders(rendersRoot, seed.worldId, stageKey);
    stages.push({
      key: stageKey,
      label: STAGE_LABELS[stageKey] || stageKey,
      locked,
      narrative,
      renderPaths,
    });
  }

  await mkdir(dirname(fieldGuidePath), { recursive: true });
  const outDir = dirname(resolve(fieldGuidePath));
  const worldName =
    stages[0]?.locked?.world_name ||
    stages[0]?.locked?.fields?.world_name ||
    `World ${seed.worldId}`;

  const stageHTML = stages.map((s) => {
    const renders = s.renderPaths
      .map((p) => `<img src="${esc(relative(outDir, p))}" alt="${esc(s.label)} render" loading="lazy" />`)
      .join("\n");
    return `
      <section class="stage">
        <h2>${esc(s.label)}</h2>
        ${renders ? `<div class="renders">${renders}</div>` : ""}
        ${s.narrative ? `<p class="narrative">${esc(s.narrative)}</p>` : ""}
        <details>
          <summary>Locked state</summary>
          <pre>${esc(JSON.stringify(s.locked, null, 2))}</pre>
        </details>
      </section>`;
  }).join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(worldName)} — dual-emergence</title>
<style>
  :root { color-scheme: dark; }
  body { font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace;
         background: #0a0a0a; color: #e8e8e8; max-width: 920px; margin: 4rem auto;
         padding: 0 2rem; line-height: 1.55; }
  h1 { font-family: 'Space Grotesk', system-ui, sans-serif; font-weight: 600;
       font-size: 3rem; letter-spacing: -0.02em; margin: 0 0 0.25em; }
  h2 { font-family: 'Space Grotesk', system-ui, sans-serif; font-size: 1.4rem;
       margin-top: 3rem; padding-top: 1rem; border-top: 1px solid #2a2a2a; }
  .seed { color: #888; font-size: 0.85rem; margin-bottom: 3rem; }
  .renders { display: grid; grid-template-columns: 1fr; gap: 0.5rem;
             margin: 1rem 0 1.5rem; }
  .renders img { width: 100%; height: auto; display: block; border-radius: 2px; }
  .narrative { font-size: 1.05rem; max-width: 64ch; }
  details { margin-top: 1.5rem; }
  summary { cursor: pointer; color: #888; font-size: 0.85rem; }
  pre { background: #141414; padding: 1rem; border-radius: 2px; overflow-x: auto;
        font-size: 0.78rem; color: #c8c8c8; }
</style>
</head>
<body>
<h1>${esc(worldName)}</h1>
<div class="seed">seed ${esc(seed.seed)} · world ${esc(seed.worldId)} · ${esc(seed.star.spectralType)}-class star (${esc(seed.star.massSolar)} M☉, ${esc(seed.star.ageGyr)} Gyr) · orbit ${esc(seed.orbit.semiMajorAxisAU)} AU</div>
${stageHTML}
</body>
</html>`;
  await writeFile(fieldGuidePath, html);
  return fieldGuidePath;
}
