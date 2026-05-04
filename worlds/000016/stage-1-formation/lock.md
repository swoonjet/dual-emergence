LOCKED_JSON:
{
  "stage": "formation",
  "schema_version": 1,
  "fields": {
    "world_name": "Korv",
    "body": {
      "mass_earth": 3.1,
      "radius_earth": 1.45,
      "surface_gravity_g": 1.47,
      "bulk_density_g_cm3": 5.4,
      "composition_class": "rocky-iron-rich"
    },
    "thermal": {
      "equilibrium_temp_k": 156,
      "estimated_surface_temp_k": 158,
      "albedo_bond": 0.18
    },
    "rotation": {
      "period_hours": 14.0,
      "axial_tilt_deg": 38,
      "tidally_locked": false
    },
    "magnetic_field": {
      "present": true,
      "strength_relative_earth": 0.5,
      "mechanism": "liquid iron dynamo in a partially molten ~0.95 M_earth core, sustained by ~25-30% residual radiogenic heat and slow secular cooling on the M^(2/3) timescale"
    },
    "tectonics": {
      "regime": "stagnant-lid",
      "notes": "Dehydrated silicate-iron crust over a desiccated mantle. Slab pull is marginal at 3 M_earth with the post-impact volatile budget; surface temperature near 158 K reinforces the frozen lid. Both agents agreed on the regime; the lid material follows from the rocky-iron-rich composition the referee adopted."
    },
    "hydrosphere": {
      "water_mass_fraction": 0.01,
      "form": "ice-cap"
    },
    "atmosphere": {
      "present": true,
      "surface_pressure_bar": 0.25,
      "primary_composition": [
        {"species": "CO2", "fraction": 0.62},
        {"species": "N2", "fraction": 0.34},
        {"species": "Ar", "fraction": 0.03},
        {"species": "CO", "fraction": 0.01}
      ]
    },
    "formation_history": {
      "dominant_process": "catastrophist — disk accretion beyond the snow line followed by a grazing giant impact during the 50-500 Myr Jupiter-stirred belt-clearing epoch, which preferentially excavated the buoyant outer ice mantle of an already-differentiated body",
      "key_events": [
        "accretion at 3.448 AU as a ~4.2 M_earth ice-rock embryo with ~30% water mass fraction by Lodders condensation",
        "full radiogenic + accretional differentiation within 30-50 Myr, producing ~0.95 M_earth iron core, ~2.0 M_earth silicate mantle, ~1.3 M_earth water-ice outer mantle",
        "early XUV-driven hydrodynamic escape of any primordial H/He envelope during the saturated young-G phase",
        "grazing impact by a ~0.4 M_earth scattered embryo at v_imp ~ 20 km/s in the 50-500 Myr window, ejecting ~1.1 M_earth weighted to the buoyant outer mantle (~0.9 M_earth ice + ~0.2 M_earth silicate lost)",
        "post-impact body settled at 3.1 M_earth with iron mass fraction climbing from 22% to 32%, water mass fraction collapsing from 31% to ~1%",
        "impact-set rotation period of ~14 h and unstabilized axial tilt that drifted chaotically over 10 Gyr in the absence of a large moon",
        "protracted dry-mantle degassing of CO2 and N2 over ~9 Gyr produced a thin 0.25 bar atmosphere; trace polar H2O frost cold-trapped in permanent shadows"
      ]
    },
    "unresolved_tensions": [
      "Composition class — Verge maintained that snow-line accretion mandates an ice-rock body with a deep subsurface ocean; the referee adopted Cinder's differentiation-then-grazing-strip mechanism as the better-supported account, but the prior probability of a Mercury-analog impact at 3.448 AU during the 50-500 Myr window is not settled.",
      "Hydrosphere — the astrobiological stake. The referee did not split it: no global subsurface liquid ocean is recorded. Some residual high-pressure ice or a thin relict aquifer at depth cannot be ruled out and was not modeled.",
      "Axial tilt magnitude — Cinder argued for ~42 degrees (median of unstabilized chaotic drift), Verge for ~27 degrees (Mars-like residence-time density). The referee fixed 38 degrees as the better midpoint given the body's higher impact-set spin angular momentum, but the chaotic distribution remains wide.",
      "Surface albedo precision — 0.18 assumes patchy polar cold-trapped frost on a stripped silicate-iron crust. The exact split between bare regolith and frosted high-latitude terrain depends on obliquity-driven seasonal redistribution that was not integrated."
    ],
    "plateau": false,
    "plateau_reason": ""
  }
}

RENDER_PROMPTS:
- Photographic view of a rocky terrestrial world from low orbit, surface gravity 1.5 g, bulk density of stripped silicate and iron, dark charcoal-grey regolith mottled with rust-brown impact ejecta and faint ochre dust streaks, two off-axis polar frost caps of pale water ice and CO2 frost in permanent shadow regions, thin hazy CO2-N2 atmosphere visible as a faint blue-grey limb arc against the black of space, distant G-type subgiant sun small and slightly yellow casting low-contrast crisp shadows, no city lights, no labels, no text, hard-science accurate planetary photography, shot on a spacecraft narrow-angle camera.
- Surface-level photograph standing on the equatorial plain of a stripped rocky-iron world, dim daylight at roughly 8 percent of Earth solar flux, dark basaltic-iron regolith strewn with angular boulders and glassy impact spherules, low rolling horizon under a thin pale violet sky fading to deep indigo overhead, the small bright G-star sun casting long sharp shadows, faint frost rime on the shaded sides of rocks, no vegetation, no liquid, photorealistic surface lander imagery, dust-coated foreground, no text, no labels.

NARRATIVE:
The two scientists looked at the same disk and read different histories from it. Verge saw arithmetic: a 4.2 Earth-mass embryo accreted beyond the snow line of an aging G-dwarf, retaining its ice budget through ten billion years of mostly quiet integration, ending as a wet ice-rock body with a deep subsurface ocean beneath a frozen lithosphere. Cinder saw the belt zone for what it is — the most collisionally violent terrestrial niche in the disk during its first half-billion years — and traced a grazing impact that excavated the buoyant outer mantle of an already-differentiated body, leaving an iron-enriched survivor with an unstabilized chaotic spin and only patchy polar frost where an ocean had once been. They agreed on the cold (140-160 K), agreed no atmosphere could rescue the surface, agreed no tidal lock at 3.448 AU, agreed on the stagnant lid; they disagreed about whether the lid was structural water ice or dehydrated silicate, and therefore about whether anything liquid survived inside. The referee ruled for Cinder on the impact and on the composition class — the differentiation-then-strip mechanism was mechanically more specific than Verge's tail-event prior — and named the world Korv, the struck world, leaving the surviving subsurface hydrosphere question flagged as the deepest unresolved tension carried into later stages.
