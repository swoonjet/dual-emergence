#!/usr/bin/env node
// Scan worlds/ and build blog/index.html — a portfolio of every world the
// pipeline has produced. Each card shows: world name, seed/star summary,
// stages completed, plateau verdict, a one-line headline, a hero render,
// and links to its field guide + artifact gallery.

import { readFile, writeFile, mkdir, readdir, stat } from "node:fs/promises";
import { join, resolve, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

const STAGE_DIRS = [
  "stage-1-formation",
  "stage-2-chemistry",
  "stage-3-replicators",
  "stage-4-complex-life",
  "stage-5-cognition",
  "stage-6-civilization-arc",
  "stage-7-deep-future",
];

const STAGE_LABELS = {
  "stage-1-formation": "Formation",
  "stage-2-chemistry": "Chemistry",
  "stage-3-replicators": "Replicators",
  "stage-4-complex-life": "Complex Life",
  "stage-5-cognition": "Cognition",
  "stage-6-civilization-arc": "Civilization Arc",
  "stage-7-deep-future": "Deep Future",
};

async function exists(p) { try { await stat(p); return true; } catch { return false; } }

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

async function readJSON(p) { return JSON.parse(await readFile(p, "utf8")); }
async function readMaybe(p) { try { return await readFile(p, "utf8"); } catch { return ""; } }

// Pull a world's display name out of any locked-stage JSON. Tolerates the old
// `fields` wrapper bug from early stage-1 runs.
function findWorldName(lockedStages) {
  for (const [stage, locked] of lockedStages) {
    const f = locked?.fields ?? locked;
    const n = f?.world_name || locked?.species_portrait?.common_name?.split(/[(;]/)[0]?.trim();
    if (n) return n;
  }
  return null;
}

// Pick a representative one-line description.
function findHeadline(lockedStages, worldName) {
  // Prefer cognition-arc / cognition narrative if present.
  for (const stage of ["civilization-arc", "cognition", "complex-life", "replicators", "chemistry", "formation"]) {
    const found = lockedStages.find(([s]) => s === stage);
    if (!found) continue;
    const [, locked] = found;
    if (stage === "civilization-arc" && locked?.species_portrait?.common_name) {
      return `Home of the ${locked.species_portrait.common_name.split(/[(;]/)[0].trim()}.`;
    }
    if (stage === "cognition" && locked?.cognitive_lineage) {
      return locked.cognitive_lineage.slice(0, 200);
    }
    if (stage === "complex-life") {
      const n = locked?.body_plan_classes?.length;
      if (n) return `${n} body plans across ${locked?.ecosystem_layers ?? "?"} trophic layers.`;
    }
    if (stage === "replicators") {
      const n = locked?.replicator_classes?.length;
      if (n) return `${n} replicator class${n === 1 ? "" : "es"} emerged.`;
      if (locked?.plateau) return locked?.plateau_reason?.slice(0, 200) || "Plateau at chemistry.";
    }
    if (stage === "chemistry" && locked?.plateau) {
      return locked?.plateau_reason?.slice(0, 200) || "Plateau at chemistry.";
    }
    if (stage === "formation") {
      const f = locked?.fields ?? locked;
      const c = f?.body?.composition_class;
      if (c) return `${c} world.`;
    }
  }
  return "World in progress.";
}

function findVerdict(lockedStages) {
  // Find the highest stage reached, and whether it plateaued.
  const order = ["formation", "chemistry", "replicators", "complex-life", "cognition", "civilization-arc", "deep-future"];
  let highest = null;
  let plateauStage = null;
  for (const stage of order) {
    const found = lockedStages.find(([s]) => s === stage);
    if (!found) break;
    highest = stage;
    if (found[1]?.plateau) { plateauStage = stage; break; }
  }
  if (!highest) return { highest: "—", plateauStage: null };
  return { highest, plateauStage };
}

async function loadWorld(worldDir, worldId) {
  const seed = await readJSON(join(worldDir, "seed.json"));
  const lockedStages = [];
  for (const sd of STAGE_DIRS) {
    const lp = join(worldDir, sd, "locked.json");
    if (await exists(lp)) {
      const stage = sd.replace(/^stage-\d+-/, "");
      lockedStages.push([stage, await readJSON(lp)]);
    }
  }
  return { worldId, seed, lockedStages };
}

async function pickHero(worldId) {
  // Prefer a complex-life or cognition render if present, else go back to formation.
  const renderDir = join(ROOT, "renders", worldId);
  if (!(await exists(renderDir))) return null;
  const all = (await readdir(renderDir)).filter(f => f.endsWith(".png"));
  const byStage = {};
  for (const f of all) {
    const stage = f.match(/^([a-z-]+)-\d/)?.[1];
    if (!stage) continue;
    (byStage[stage] ||= []).push(f);
  }
  const preferred = ["civilization-arc", "cognition", "complex-life", "replicators", "chemistry", "formation"];
  for (const s of preferred) {
    if (byStage[s]?.length) {
      // pick the second render — often more representative than the orbital first
      const f = byStage[s][1] || byStage[s][0];
      return join(renderDir, f);
    }
  }
  return null;
}

async function buildBlog() {
  const worldsRoot = join(ROOT, "worlds");
  const worldIds = (await readdir(worldsRoot)).filter(f => !f.startsWith("."));

  const cards = [];
  for (const wid of worldIds) {
    const worldDir = join(worldsRoot, wid);
    if (!(await stat(worldDir)).isDirectory()) continue;
    const w = await loadWorld(worldDir, wid);
    const name = findWorldName(w.lockedStages) || `World ${wid}`;
    const headline = findHeadline(w.lockedStages, name);
    const verdict = findVerdict(w.lockedStages);
    const hero = await pickHero(wid);
    const fgPath = join(ROOT, "fieldguide", `${wid}.html`);
    const artifactsPath = join(ROOT, "artifacts", `${wid}.html`);
    cards.push({
      id: wid,
      seed: w.seed.seed,
      name,
      headline,
      star: `${w.seed.star.spectralType}-class · ${w.seed.star.massSolar} M☉ · ${w.seed.star.ageGyr} Gyr`,
      orbit: `${w.seed.orbit.semiMajorAxisAU} AU · e=${w.seed.orbit.eccentricity}`,
      stagesReached: w.lockedStages.length,
      stages: w.lockedStages.map(([s]) => s),
      verdict,
      hero,
      fieldGuide: (await exists(fgPath)) ? fgPath : null,
      artifactGallery: (await exists(artifactsPath)) ? artifactsPath : null,
    });
  }

  // Order: highest stage reached descending, then by seed
  cards.sort((a, b) => b.stagesReached - a.stagesReached || a.seed - b.seed);

  const outPath = join(ROOT, "blog", "index.html");
  await mkdir(dirname(outPath), { recursive: true });
  const outDir = dirname(resolve(outPath));

  const cardHTML = cards.map(c => {
    const heroSrc = c.hero ? esc(relative(outDir, c.hero)) : null;
    const fgSrc = c.fieldGuide ? esc(relative(outDir, c.fieldGuide)) : null;
    const galSrc = c.artifactGallery ? esc(relative(outDir, c.artifactGallery)) : null;
    const verdictText = c.verdict.plateauStage
      ? `Plateaued at ${esc(STAGE_LABELS["stage-" + (1 + ["formation","chemistry","replicators","complex-life","cognition","civilization-arc","deep-future"].indexOf(c.verdict.plateauStage)) + "-" + c.verdict.plateauStage].toLowerCase())}`
      : c.verdict.highest === "deep-future"
      ? "Reached Deep Future"
      : c.verdict.highest === "civilization-arc"
      ? "Civilization fully traced"
      : c.verdict.highest
      ? `Reached ${esc(STAGE_LABELS["stage-" + (1 + ["formation","chemistry","replicators","complex-life","cognition","civilization-arc","deep-future"].indexOf(c.verdict.highest)) + "-" + c.verdict.highest].toLowerCase())}`
      : "—";
    return `
    <article class="card" id="${esc(c.id)}">
      ${heroSrc ? `<a class="hero" href="${fgSrc || "#"}"><img src="${heroSrc}" alt="${esc(c.name)} hero render" loading="lazy" /></a>` : ""}
      <div class="meta">
        <h2>${esc(c.name)}</h2>
        <div class="row">
          <span class="seed">seed ${esc(c.seed)} · ${esc(c.id)}</span>
          <span class="dot">·</span>
          <span class="verdict">${verdictText}</span>
        </div>
        <p class="headline">${esc(c.headline)}</p>
        <div class="row star">${esc(c.star)}</div>
        <div class="row star">${esc(c.orbit)}</div>
        <div class="links">
          ${fgSrc ? `<a href="${fgSrc}">field guide →</a>` : ""}
          ${galSrc ? `<a href="${galSrc}">artifact gallery →</a>` : ""}
        </div>
      </div>
    </article>`;
  }).join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Dual-Emergence Worlds</title>
<style>
  :root { color-scheme: dark; }
  body { font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace;
         background: #0a0a0a; color: #e8e8e8; margin: 0;
         padding: 5rem 2rem 6rem; line-height: 1.55; }
  header { max-width: 1180px; margin: 0 auto 4rem; }
  h1 { font-family: 'Space Grotesk', system-ui, sans-serif; font-weight: 600;
       font-size: 3rem; letter-spacing: -0.02em; margin: 0 0 0.4em; }
  .subtitle { color: #888; max-width: 60ch; font-size: 0.95rem; }
  .grid { display: grid; grid-template-columns: 1fr; gap: 3.5rem;
          max-width: 1180px; margin: 0 auto; }
  @media (min-width: 900px) { .grid { grid-template-columns: 1fr 1fr; } }
  .card { display: flex; flex-direction: column; }
  .card .hero { display: block; aspect-ratio: 4 / 3; overflow: hidden;
                border-radius: 2px; background: #111; }
  .card .hero img { width: 100%; height: 100%; object-fit: cover; display: block;
                    transition: transform 0.4s ease; }
  .card:hover .hero img { transform: scale(1.02); }
  .card .meta { padding: 1.25rem 0 0; }
  .card h2 { font-family: 'Space Grotesk', system-ui, sans-serif;
             font-size: 1.6rem; font-weight: 600; letter-spacing: -0.01em;
             margin: 0 0 0.4em; }
  .card .row { color: #888; font-size: 0.82rem; }
  .card .row.star { color: #777; }
  .card .row .dot { margin: 0 0.5em; }
  .card .verdict { color: #c9a962; }
  .card .headline { font-size: 1rem; margin: 0.7em 0 0.9em;
                    color: #d6d6d6; max-width: 60ch; }
  .card .links { margin-top: 0.9em; display: flex; gap: 1.5rem; }
  .card .links a { color: #c9a962; text-decoration: none;
                   font-size: 0.85rem; border-bottom: 1px solid transparent; }
  .card .links a:hover { border-bottom-color: #c9a962; }
  footer { max-width: 1180px; margin: 5rem auto 0; color: #666;
           font-size: 0.78rem; border-top: 1px solid #1f1f1f; padding-top: 1.5rem; }
</style>
</head>
<body>
<header>
  <h1>Dual-Emergence Worlds</h1>
  <p class="subtitle">A staged emergent world generator. Two opposed agents negotiate at each evolutionary stage; only a locked JSON artifact passes forward. Each world below is the result of a different seed, run through up to seven stages — formation, chemistry, replicators, complex life, cognition, civilization arc, deep future. Some plateau early. Some reach civilization. None reference humanity by design.</p>
</header>
<section class="grid">
${cardHTML}
</section>
<footer>${esc(cards.length)} worlds · generated ${new Date().toISOString().slice(0, 10)}</footer>
</body>
</html>`;

  await writeFile(outPath, html);
  console.log(`blog: ${outPath} (${cards.length} worlds)`);
}

buildBlog().catch(e => {
  console.error("FAILED:", e.message);
  if (e.stack) console.error(e.stack);
  process.exit(1);
});
