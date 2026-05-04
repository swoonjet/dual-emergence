LOCKED_JSON:
{
  "stage": "formation",
  "schema_version": 1,
  "fields": {
    "world_name": "Khovar",
    "body": {
      "mass_earth": 1.81,
      "radius_earth": 1.17,
      "surface_gravity_g": 1.32,
      "bulk_density_g_cm3": 6.2,
      "composition_class": "rocky-silicate"
    },
    "thermal": {
      "equilibrium_temp_k": 244,
      "estimated_surface_temp_k": 275,
      "albedo_bond": 0.3
    },
    "rotation": {
      "period_hours": 15.0,
      "axial_tilt_deg": 34,
      "tidally_locked": false
    },
    "magnetic_field": {
      "present": true,
      "strength_relative_earth": 1.6,
      "mechanism": "liquid iron dynamo, vigorous convection in a thermally young core"
    },
    "tectonics": {
      "regime": "mobile-lid",
      "notes": "Wet 1.8 Earth-mass super-Earth at 1.07 Gyr; supercritical Rayleigh number (~10^8) and outgassed water lubricating subduction favor steady-state mobile-lid per Valencia/O'Neill scaling. Eccentricity-driven tidal modulation (e=0.207) supplies a modest episodic forcing that keeps the regime borderline."
    },
    "hydrosphere": {
      "water_mass_fraction": 0.00075,
      "form": "liquid-ocean"
    },
    "atmosphere": {
      "present": true,
      "surface_pressure_bar": 1.7,
      "primary_composition": [
        {"species": "CO2", "fraction": 0.83},
        {"species": "N2", "fraction": 0.14},
        {"species": "H2O", "fraction": 0.03}
      ]
    },
    "formation_history": {
      "dominant_process": "gradualist oligarchic accretion with system-level dynamical perturbation; no local giant impact",
      "key_events": [
        "Oligarchic accretion of Kokubo-Ida embryos to a protomass of ~1.92 M_earth at 1.05 AU over the first ~30 Myr",
        "Stellar XUV saturation phase (0-300 Myr) drove hydrodynamic loss of the primordial H/He envelope and eroded ~5-7% of the early secondary atmosphere",
        "No Theia-class moon-forming impact; world has no large stabilizing satellite",
        "System-level Nice-style giant-planet instability ~700 Myr ago pumped orbital eccentricity to 0.207 and delivered a modest cometary water veneer",
        "Gradual mantle outgassing of CO2 and N2 across ~1 Gyr built the current 1.7 bar secondary atmosphere",
        "Axial tilt is chaotic on ~100 Myr timescales (Laskar / Touma & Wisdom) due to absence of a moon-class stabilizer; current snapshot is 34 degrees, drifting in the 10-55 degree band"
      ]
    },
    "unresolved_tensions": [
      "Tectonic regime — Verge defended mobile-lid as the Valencia/O'Neill steady state for a wet super-Earth; Cinder argued episodic on grounds of young hot mantle, e=0.207 tidal modulation, and recent system instability. Referee picked mobile-lid as the better-grounded steady state, but Cinder's case has live mechanical merit and the regime sits near the boundary.",
      "Obliquity is recorded as a 34-degree snapshot but the underlying dynamics are chaotic on 100-Myr timescales; the schema's single value understates the variance.",
      "Atmospheric mass reflects a balance between integrated outgassing (Verge favored 2.2 bar) and XUV-saturation-phase hydrodynamic loss (Cinder favored 1.6 bar); 1.7 bar is the negotiated mid-range and carries factor-of-two uncertainty in the underlying outgassing rate."
    ],
    "plateau": false,
    "plateau_reason": ""
  }
}

RENDER_PROMPTS:
- High orbit photograph of a temperate super-Earth slightly larger than Earth, partial dark blue oceans interrupted by broad continents of weathered rust-brown and ochre basalt, broken bands of white cumulus and stratus cloud catching slanted light from a slightly cooler G-type sun, a sharp day-night terminator with no large moon visible anywhere in the frame, faint thin haze layer at the limb, photographic, natural color, no text or labels.
- Surface-level photograph from a low rocky shoreline at 1.3 g, dark basalt boulders streaked with reddish iron oxidation meeting a choppy steel-grey ocean under a dense 1.7 bar carbon-dioxide and nitrogen sky, towering cumulus clouds backlit by a slightly dim yellow-white sun low on the horizon, fine wind-blown silicate dust caught in the air, no vegetation, no structures, photographic, no text or labels.

NARRATIVE:
The two scientists studied a temperate, slightly iron-grey super-Earth — Khovar — orbiting a young G-dwarf at the inner edge of its habitable zone, and after two rounds they agreed that gradual disk physics, not a single defining catastrophe, had built the body: oligarchic accretion to roughly 1.8 Earth masses, a self-compressed Earth-equivalent silicate composition that only looked iron-rich until the math was redone, a vigorous liquid-iron dynamo, partial cool oceans under a 1.7 bar carbon-dioxide-nitrogen sky, and a surface a few degrees above freezing. They disagreed on the meaning of the orbit's 0.207 eccentricity, on whether the young hot mantle had settled into mobile-lid steady state or was still pulsing in episodic overturns, and on how much of the early atmosphere the star's XUV saturation phase had stripped before the world quieted; they also recognized, almost as an afterthought, that without a large moon to anchor it Khovar's axial tilt is not a fixed parameter but a slowly wandering one, drifting between roughly ten and fifty-five degrees on hundred-million-year timescales — a world whose rotational sky will not look the same twice.
