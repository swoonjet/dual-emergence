LOCKED_JSON:
{
  "stage": "formation",
  "schema_version": 1,
  "fields": {
    "world_name": "Tharn",
    "body": {
      "mass_earth": 3.5,
      "radius_earth": 1.42,
      "surface_gravity_g": 1.74,
      "bulk_density_g_cm3": 6.6,
      "composition_class": "rocky-silicate"
    },
    "thermal": {
      "equilibrium_temp_k": 207,
      "estimated_surface_temp_k": 262,
      "albedo_bond": 0.30
    },
    "rotation": {
      "period_hours": 18,
      "axial_tilt_deg": 35,
      "tidally_locked": false
    },
    "magnetic_field": {
      "present": true,
      "strength_relative_earth": 1.7,
      "mechanism": "liquid iron dynamo driven by secular core cooling and compositional convection from light-element exclusion at an inner-core boundary that nucleated 1.5-2.0 Gyr ago"
    },
    "tectonics": {
      "regime": "episodic",
      "notes": "At 3.5 M_earth with thicker lithosphere and steeper Rayleigh number, the planet sits near the stagnant-episodic boundary. Long stagnant intervals are punctuated by overturn pulses on Gyr timescales when lithospheric stress exceeds yield strength. Regime is set by mass and thermal history, not by the early impact."
    },
    "hydrosphere": {
      "water_mass_fraction": 0.0005,
      "form": "liquid-ocean"
    },
    "atmosphere": {
      "present": true,
      "surface_pressure_bar": 1.4,
      "primary_composition": [
        {"species": "CO2", "fraction": 0.85},
        {"species": "N2", "fraction": 0.10},
        {"species": "H2O", "fraction": 0.03},
        {"species": "SO2", "fraction": 0.01},
        {"species": "Ar", "fraction": 0.01}
      ]
    },
    "formation_history": {
      "dominant_process": "Late-stage oligarchic accretion concluded by a moderate grazing impact at approximately 150 Myr, shedding 3-10% of the proto-mantle, modestly enhancing core mass fraction to 0.35, setting axial tilt near 35 degrees and spinning the body to an 18-hour day. Subsequent 3 Gyr of secular cooling, atmospheric evolution, and inner-core nucleation produced the present state.",
      "key_events": [
        "pebble accretion and oligarchic growth inside the H2O snow line at 0.647 AU around a 0.65 solar-mass K-dwarf",
        "K-dwarf XUV-saturated phase lasting ~600 Myr-1 Gyr stripped most primordial steam at 100-400x modern Earth flux",
        "moderate grazing impact at ~150 Myr shed 3-10% of proto-mantle, set axial tilt to 35 degrees, spun body to ~18-hour day",
        "post-impact volatile release pulse plus 2.5 Gyr of slow loss balanced by silicate weathering and modest volcanism produced present 1.4 bar CO2-dominant atmosphere",
        "inner-core nucleation onset 1.5-2.0 Gyr ago initiated compositional convection now driving 1.7x Earth dynamo",
        "tidal circularization over ~1-2 Gyr relaxed orbital eccentricity from impact-pumped ~0.1 to present 0.025",
        "chondritic late veneer plus impactor-delivered water built water mass fraction ~5e-4, sufficient for partial ocean banded by polar ice caps"
      ]
    },
    "unresolved_tensions": [
      "Atmospheric mechanism is genuinely unresolved: event-shaped (early XUV stripping plus post-impact degassing pulse plus slow loss) versus integrated outgassing. Both produce indistinguishable present pressure and bulk composition to first order, but predict different D/H enrichment and different noble-gas depletion patterns. Below the resolution of this stage.",
      "Core mass fraction 0.35 is a compromise meeting point, not a derivation. Verge lands at 0.34-0.35 from modal accretionary physics; Cinder lands at 0.36-0.38 from conditional erosive probability across 1-3 late impactors. Density and gravity carry residual ~3% uncertainty.",
      "Obliquity point estimate of 35 degrees is fragile. The 1-sigma variance on a single dominant late-impactor draw spans roughly 20 to 55 degrees given the Kokubo-Ida top-heavy mass distribution and partial survival of prior accretion spin. The number handed forward is a best estimate, not a tight constraint.",
      "Final mass uncertainty of approximately plus or minus 0.2 Earth masses propagates to radius, gravity and density. The erosive-tail probability cannot be tightened further without a compositional measurement."
    ],
    "plateau": false,
    "plateau_reason": ""
  }
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique satellite photograph of a ragged shoreline where a dark cobalt sea meets a wide carbon-dioxide frost margin, thin curling streaks of bright water-ice cloud being sheared apart by a cyclone wrapping over the polar frost cap, a basalt lava flow steaming as it advances into the frost edge and pushing a band of white vapor along the coast, the orange-amber light of a small K-dwarf raking across the scene from the lower right at a low angle, fine grey volcanic dust haze tinting the air, no labels, no diagrams, photographic, hard science consistent.
- [SURFACE] ground-level lander photograph at a rocky coast, dark basaltic boulders rimed in pale carbon-dioxide frost, dark olive-green brine slowly lapping at the frost edge and lifting thin ice plates that crack and tilt as the swell rolls under them, a thin amber sun low on the horizon casting long shadows through fine volcanic dust, the upper third of the frame a dim ochre sky banded with high water-ice cirrus, no humans, no humanoid, no human anatomy, no machinery, no metal scaffolding, no electric light.
- [MICRO] macro photograph of a fresh basalt slab being eaten by a creeping film of supercooled brine, hexagonal carbon-dioxide frost crystals dissolving at the advancing wet line and re-precipitating as fine needles a centimetre back from the front, dark red iron-stained mineral crusts being stripped grain by grain, cold amber sidelight catching the wet edge, no labels, no diagrams, no humans, no human hand, no fingers.

NARRATIVE:
The two scientists walked into the seed file disagreeing about almost everything and walked out agreeing about most of the numbers. Verge read the 0.025 eccentricity as a clear gradualist signature and proposed a calm, well-behaved K-dwarf super-Earth, untouched and steadily outgassing. Cinder demolished the eccentricity argument by pointing out that tidal circularization at this orbit runs on a timescale comparable to the system's age, and that mainstream late-stage accretion delivers one to three giant impacts whose erosive tail is more likely than not to leave a fingerprint. The crux was a conditional-probability move: given that 1-3 large late impactors actually occur, the chance that at least one is non-merging is roughly half, which forced Verge off a strictly accretionary core mass fraction. Verge in turn forced Cinder off a Mercury-class mantle-stripping reading by pointing out that erosive in the Stewart-Leinhardt sense is usually shallow, not deep, and off an impact-memory dynamo entirely: a 4-Gyr-old thermal pulse cannot still be powering a vigorous field at a body this size. The negotiated world is Tharn, 3.5 Earth masses with a modestly enhanced 0.35 core mass fraction, tilted to 35 degrees by a moderate grazing impact at 150 Myr, spinning on an 18-hour day, holding a 1.4 bar carbon-dioxide-dominated atmosphere over a partial ocean banded by carbon-dioxide-frost ice caps under the orange light of a 3.26-Gyr-old K-dwarf, with an episodic lid set by mass and thermal history rather than by the early impact, and a 1.7x-Earth secular dynamo driven by an inner core that nucleated 1.5-2.0 Gyr ago. They flagged but did not resolve the atmospheric mechanism: same pressure and composition, different histories, distinguishable only by isotopic signatures below the resolution of this stage.
