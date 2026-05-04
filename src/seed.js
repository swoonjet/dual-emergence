// Deterministic seed → initial conditions for a planetary system.
// Hard-science grounded ranges: stellar mass [0.4, 2.1] M☉, orbit [0.3, 5.0] AU,
// system age [0.2, 12.5] Gyr. World ID is a 6-char base36 hash of the seed.

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

function range(rng, min, max, decimals = 2) {
  const v = min + rng() * (max - min);
  const m = 10 ** decimals;
  return Math.round(v * m) / m;
}

export function generateSeed(seedInt) {
  const rng = mulberry32(seedInt);
  const stellarType = pick(rng, ["M", "K", "G", "F"]);
  const stellarMassByType = { M: [0.4, 0.6], K: [0.6, 0.9], G: [0.9, 1.1], F: [1.1, 1.4] };
  const [smin, smax] = stellarMassByType[stellarType];

  return {
    seed: seedInt,
    worldId: seedInt.toString(36).padStart(6, "0"),
    star: {
      spectralType: stellarType,
      massSolar: range(rng, smin, smax, 3),
      ageGyr: range(rng, 0.2, 12.5, 2),
    },
    orbit: {
      semiMajorAxisAU: range(rng, 0.3, 5.0, 3),
      eccentricity: range(rng, 0.0, 0.35, 3),
    },
    body: {
      // a coarse mass hint; agents may negotiate the actual outcome.
      protoMassEarth: range(rng, 0.05, 8.0, 3),
    },
    rngSeed: Math.floor(rng() * 2 ** 31),
  };
}

import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const seed = Number(process.argv[2] ?? 42);
  console.log(JSON.stringify(generateSeed(seed), null, 2));
}
