// Stage 2: Chemistry. Lithos vs Solvent negotiate the chemical state of the world,
// constrained by the locked formation JSON.

import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { negotiate } from "../src/referee.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export async function runChemistry({ seed, worldDir, formationLocked, rounds = 3 }) {
  const schemaText = await readFile(join(ROOT, "schemas/chemistry.json"), "utf8");

  const inputContext = [
    `SEED CONDITIONS:`,
    JSON.stringify(seed, null, 2),
    ``,
    `LOCKED FORMATION STATE (this is the world you are doing chemistry on — its mass,`,
    `temperature, pressure, surface composition, and history are FIXED. You may not`,
    `re-negotiate them. You are arguing about what chemistry happens GIVEN this body.):`,
    JSON.stringify(formationLocked, null, 2),
    ``,
    `Pay special attention to:`,
    `- Surface and subsurface temperatures (kinetic floor for any chemistry)`,
    `- Atmospheric composition and pressure (photochemistry substrate)`,
    `- Hydrosphere form and mass fraction (solvent availability)`,
    `- Tectonic regime (mantle-crust exchange, hydrothermal viability)`,
    `- Magnetic field (atmospheric retention against XUV)`,
    `- Composition class (mineral inventory)`,
    `- Unresolved tensions from formation — these are still open and may shape chemistry`,
    ``,
    `ENERGY SOURCE SURVEY (do not under-credit, work through each one):`,
    `Identify the magnitude (W/m^2 or W globally) and locality of EACH of these`,
    `where the formation state allows them, and rank them by which actually drives`,
    `chemistry vs which is background:`,
    `  - Stellar visible/UV (photolysis, photochemistry — function of distance, atmosphere, magnetic field)`,
    `  - Stellar XUV / flares (atmospheric escape, upper-atmosphere ion chemistry)`,
    `  - Radiogenic heat in the mantle and crust (drives long-timescale convection, deep brine activity)`,
    `  - Hydrothermal flux at vent fields (serpentinization H2 production, redox gradients, mineral surface area)`,
    `  - Tidal dissipation (libration, eccentricity-driven heating)`,
    `  - Impact-driven (transient hot zones, post-impact magma ocean chemistry)`,
    `  - Chemical disequilibrium between reservoirs (atmosphere/ocean, ocean/crust, crust/mantle)`,
    `  - Cosmic-ray penumbra at surface (radiolytic chemistry, especially in ice or low-atmosphere worlds)`,
    `A planet that has TWO OR MORE non-trivial energy sources operating simultaneously`,
    `at compatible scales is much more likely to host complex chemistry than one with a`,
    `single dominant source. Note in your output where multiple sources couple.`,
  ].join("\n");

  const stageDir = join(worldDir, "stage-2-chemistry");
  const result = await negotiate({
    stageDir,
    agentA: { name: "lithos", personaPath: join(ROOT, "agents/chemistry/lithos.md") },
    agentB: { name: "solvent", personaPath: join(ROOT, "agents/chemistry/solvent.md") },
    refereePersonaPath: join(ROOT, "agents/referee.md"),
    inputContext,
    schemaText,
    rounds,
    priorLockedJSONs: { formation: formationLocked },
  });

  return result;
}
