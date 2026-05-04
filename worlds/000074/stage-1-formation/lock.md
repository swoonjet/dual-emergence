LOCKED_JSON:
{
  "stage": "formation",
  "schema_version": 1,
  "fields": {
    "world_name": "Kyrn",
    "body": {
      "mass_earth": 1.45,
      "radius_earth": 1.10,
      "surface_gravity_g": 1.20,
      "bulk_density_g_cm3": 5.95,
      "composition_class": "rocky-iron-rich"
    },
    "thermal": {
      "equilibrium_temp_k": 22,
      "estimated_surface_temp_k": 25,
      "albedo_bond": 0.12
    },
    "rotation": {
      "period_hours": 16.0,
      "axial_tilt_deg": 52,
      "tidally_locked": false
    },
    "magnetic_field": {
      "present": true,
      "strength_relative_earth": 0.05,
      "mechanism": "extinct early dynamo, crustal remanence only"
    },
    "tectonics": {
      "regime": "stagnant-lid",
      "notes": "Magma ocean and episodic overturn in the first ~500 Myr; cold stagnant lid stable for the remaining >11 Gyr after radiogenic budget decayed."
    },
    "hydrosphere": {
      "water_mass_fraction": 0.00003,
      "form": "none"
    },
    "atmosphere": {
      "present": true,
      "surface_pressure_bar": 0.03,
      "primary_composition": [
        {"species": "CO2", "fraction": 0.62},
        {"species": "N2", "fraction": 0.33},
        {"species": "Ar", "fraction": 0.04},
        {"species": "CO", "fraction": 0.01}
      ]
    },
    "formation_history": {
      "dominant_process": "event-punctuated long cooling: oligarchic accretion shaped by one late hit-and-run impact, then ~5 Gyr of slow stagnant-lid evolution, then an AGB superwind ablation episode and a mean-motion resonance crossing, then ~7 Gyr of white-dwarf-era cold storage",
      "key_events": [
        "Oligarchic accretion at ~1.20 AU around a 1.21 solar-mass F-type main-sequence star produced a proto-body of ~1.68 Earth masses.",
        "Single hit-and-run impact at ~80 Myr stripped roughly 15 percent of the mantle, leaving a 1.45 Earth-mass body with a 40 percent iron core fraction and setting rotation to ~16 hours and obliquity to ~52 degrees.",
        "Vigorous core dynamo persisted for ~5 Gyr, freezing out as the radiogenic heat budget decayed and writing a fossil crustal remanence at ~0.05 Earth-equivalent.",
        "Endogenic mantle outgassing built a thin CO2/N2 atmosphere across the main-sequence epoch.",
        "AGB superwind episode at ~5 Gyr drove intense radiative and ram-pressure ablation of the dayside crust and atmosphere over ~10^5 years; geometry was near-grazing, not common-envelope.",
        "Concurrent adiabatic orbital expansion (initial mass / final mass ratio ~2.0) carried the body from ~1.20 AU to its present 2.448 AU; the orbit swept a mean-motion resonance with a residual giant during widening, pumping eccentricity to 0.257.",
        "~7 Gyr of cold storage around the cooling carbon-oxygen white dwarf reduced equilibrium temperature to ~22 K and froze all volatile cycling."
      ]
    },
    "unresolved_tensions": [
      "Mass and core fraction: Verge held 1.55 Earth masses with a 36 percent iron core (no impact required); Cinder held 1.45 Earth masses with a 40 percent core (one hit-and-run required to keep the dynamo running long enough to write the fossil field). Cinder's argument tied the impact directly to the agreed-upon crustal remanence, so the locked state takes the iron-rich position; Verge's pristine-accretion alternative is not falsified by the available evidence.",
      "Axial tilt: Cassini-state capture during disk dispersal (Verge, ~38 deg) versus impact-set obliquity fossilized by the absence of post-MS tidal partners (Cinder, ~55 deg). Locked at 52 deg consistent with the impact biography, but no thermal-history signature actually discriminates.",
      "Narrative weight of the AGB phase: Verge frames it as fast Parker-wind-class radiation-driven loss; Cinder frames it as an event-class consequence even without a collision. The integrated atmospheric loss is agreed; the language is not.",
      "Equilibrium temperature: both agents converged on ~110 K, but white-dwarf cooling physics at this system age (cooling age ~6-7 Gyr, L_WD ~10^-4 L_sun) gives Te closer to 15-25 K. The referee enforced physical plausibility over the agents' agreement and locked Te at 22 K."
    ],
    "plateau": true,
    "plateau_reason": "Kyrn is a cold, dry, iron-rich silicate corpse orbiting a cooling carbon-oxygen white dwarf at 2.448 AU. Equilibrium temperature is ~22 K, the dynamo froze billions of years ago, the atmosphere has been ablated to a 0.03-bar CO2/N2 residue, and there is no remaining heat source, no liquid water, and no incoming flux capable of restarting volatile cycling. No further interesting planetary process can occur."
  }
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique satellite imagery of a frozen iron-rich plain filling the entire frame edge to edge, deep rust-red and charcoal-grey ridged terrain veined with dark basalt fracture networks, ancient circular basins half-buried under fine pale grey dust, faint thin blue-violet haze along the lowest layer of an almost-airless sky, no liquid water, no clouds, harsh low-angle illumination from a tiny sharp white point sun, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws.
- [SURFACE] ground-level lander photograph on cracked rust-coloured iron-rich ground scattered with dark angular basalt fragments and pale grey dust drifts, thin frost lines of frozen carbon dioxide tracing the shadow side of every rock, a deep black sky filling the upper third of the frame with a single intensely small bright white pinpoint sun no larger than a grain of rice, the horizon lit cold and metallic with no warmth, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws.
- [MICRO] macro photograph of a fractured iron-rich silicate rock surface showing fine layered banding of deep red oxidised crust over dark metallic-grey interior, hairline magnetite veins running diagonally across the break, micro-pits glittering with frozen carbon-dioxide frost crystals, extreme close detail with no celestial bodies in frame, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws.

NARRATIVE:
The two scientists studying Kyrn agreed on the corpse but argued over the autopsy. Both observed an iron-enriched silicate body of roughly 1.45 Earth masses, locked into a cold 16-hour rotation around a cooling white dwarf, its thin CO2-nitrogen residue pressed flat against a 25 K surface and its long-extinct dynamo legible only in faint crustal magnetisation. They agreed that the present orbit at 2.448 AU is a post-mass-loss figure, that the dynamo froze billions of years ago, that the world halts at formation, and that the atmosphere is the residue of mantle outgassing minus AGB-era ablation. They disagreed about how punctuated the biography was: Verge read Kyrn as a slow rock that lost its volatiles to the star's giant phase across hundreds of millennia and reached its current eccentricity through a slow resonance sweep, while Cinder read the same body as the product of a late hit-and-run impact that set its iron fraction, rotation, and obliquity in a single afternoon. The referee sided with Cinder on the iron-rich interior because the agreed-upon fossil crustal field needs a longer-lived dynamo than a normal-Earth core would supply, sided with Verge on the absence of common-envelope engulfment after Cinder retracted the AGB-radius claim, and overrode both agents on equilibrium temperature where their convergence on 110 K conflicted with cold-white-dwarf cooling physics.
