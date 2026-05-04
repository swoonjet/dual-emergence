LOCKED_JSON:
{
  "stage": "formation",
  "schema_version": 1,
  "fields": {
    "world_name": "Karrek",
    "body": {
      "mass_earth": 4.1,
      "radius_earth": 1.49,
      "surface_gravity_g": 1.85,
      "bulk_density_g_cm3": 6.8,
      "composition_class": "rocky-silicate"
    },
    "thermal": {
      "equilibrium_temp_k": 288,
      "estimated_surface_temp_k": 342,
      "albedo_bond": 0.22
    },
    "rotation": {
      "period_hours": 740,
      "axial_tilt_deg": 38,
      "tidally_locked": false
    },
    "magnetic_field": {
      "present": true,
      "strength_relative_earth": 0.8,
      "mechanism": "liquid iron dynamo, post-peak (early inner-core nucleation, compositional convection past maximum)"
    },
    "tectonics": {
      "regime": "stagnant-lid",
      "notes": "Hadean Theia-class impactor partially desiccated the mantle; raised viscosity and suppressed melt-driven plate generation. At 4.1 Earth-masses the lithosphere is thick enough that mobile-lid is not automatic (Stamenkovic challenge to Valencia scaling)."
    },
    "hydrosphere": {
      "water_mass_fraction": 0.00008,
      "form": "vapor-only"
    },
    "atmosphere": {
      "present": true,
      "surface_pressure_bar": 2.5,
      "primary_composition": [
        {"species": "CO2", "fraction": 0.73},
        {"species": "N2", "fraction": 0.22},
        {"species": "SO2", "fraction": 0.03},
        {"species": "H2O", "fraction": 0.02}
      ]
    },
    "formation_history": {
      "dominant_process": "catastrophist-on-gradualist substrate: equilibrium condensation in a hot inner disk built an iron-enriched proto-body, terminated by a Theia-class giant impact at the end of oligarchic growth",
      "key_events": [
        "pre-main-sequence K-dwarf luminosity (3-10x present) drove anhydrous, refractory-enriched condensation at 0.332 AU, fixing core mass fraction near 40 percent without mantle stripping",
        "oligarchic growth to ~4.1 Earth-masses; accretion shutoff at gas-disk dispersal",
        "terminal Hadean giant impact (Mars-mass projectile, 30-150 Myr) tilted the spin axis to ~38 degrees and vaporized the primary envelope into a magma ocean",
        "magma-ocean crystallization over ~50 Myr coincided with K-dwarf XUV saturation phase (~1 Gyr), stripping much of the impact-degassed steam atmosphere",
        "secondary outgassing rebuilt a 2-3 bar CO2-N2 envelope over the subsequent 5 Gyr of post-saturation quiescence",
        "tidal eccentricity damping timescale ~2.5e13 yr at 0.332 AU around a K dwarf leaves both e=0.154 and the impact-set obliquity essentially frozen on system-age timescales",
        "early inner-core nucleation in the oversized iron core carried the dynamo through a thermal peak; present field is past maximum but still active at ~0.8 Earth"
      ]
    },
    "unresolved_tensions": [
      "Tectonic regime: stagnant-lid (referee's call, following the impact-desiccated mantle picture) versus mobile-lid (Valencia super-Earth scaling). Hinges on whether the Hadean impact stripped enough mantle volatiles to raise viscosity past the convective-stress threshold.",
      "Magnetic field strength: 0.8x Earth is a referee compromise between Verge's 1.1x (oversized core, strong compositional convection) and Cinder's 0.6x (Driscoll & Olson peaked-then-declining super-Earth dynamo). The thermal-evolution literature is genuinely split for 2-6 Earth-mass cores.",
      "Atmospheric mass: 2.5 bar is a midpoint between 3.5 bar gradualist recovery and 2.2 bar saturation-era stripping followed by partial rebuild. The integrated XUV escape budget over 1 Gyr at 0.332 AU is the unsettled term.",
      "Hydrosphere petrology: water mass fraction ~8e-5 follows the post-impact-stripping branch; if the Hadean impact were not invoked, the value would sit closer to 2e-3 with a different crustal hydration profile."
    ],
    "plateau": false,
    "plateau_reason": ""
  }
}

RENDER_PROMPTS:
- Photograph from low planetary orbit of a hot, iron-rich super-Earth at 1.85g: dark basaltic plains streaked with sulfur-yellow flow lobes and rust-orange oxidized highlands, no oceans, a thin grey-tan haze of carbon dioxide and sulfur dioxide blurring the limb against a deep blue-black sky, the K-dwarf primary low and amber on the horizon, terminator running diagonally across a tilted axis.
- Surface-level photograph on a windless equatorial plain of the same world at local noon: cracked iron-stained regolith and ankle-high ridges of glassy impact ejecta, a flat horizon under a pale ochre haze sky, the K-dwarf sun a small but intense amber disc, no liquid water anywhere, faint dust plumes drifting in the heavy thin atmosphere.

NARRATIVE:
The two observers settled, after sharp dispute, on a hot iron-cored super-Earth they came to call Karrek — a 4.1 Earth-mass body circling a quiet old K dwarf at 0.332 AU on a stubbornly eccentric orbit. Verge, the gradualist, won the argument over chemistry and tides: the bulk Fe-enriched core is the fingerprint of inner-disk equilibrium condensation around a luminous pre-main-sequence star, not of a Mercury-style mantle-stripping collision, and the eccentricity of 0.154 is steady-state secular chaos rather than a scar of late instability — a tidal damping timescale on the order of 10^13 years makes the question moot. Cinder, the catastrophist, gave ground on those points but held the line on a terminal Hadean giant impact as the normal end of oligarchic growth, and the referee accepted it: the same near-zero tidal coupling that protects the eccentricity also freezes a 38-degree axial tilt and a slow 740-hour spin into the present, with a stagnant lid floating on a partially desiccated mantle and a thin 2.5-bar carbon dioxide envelope rebuilt from outgassing after the K dwarf's billion-year XUV saturation era ended. Genuine disagreement remains on the strength of Karrek's iron dynamo and on whether mobile-lid tectonics could have survived the early impact — the literature itself does not yet know.
