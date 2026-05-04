LOCKED_JSON:
{
  "stage": "formation",
  "schema_version": 1,
  "fields": {
    "world_name": "Karn",
    "body": {
      "mass_earth": 5.9,
      "radius_earth": 1.6,
      "surface_gravity_g": 2.31,
      "bulk_density_g_cm3": 7.85,
      "composition_class": "rocky-silicate"
    },
    "thermal": {
      "equilibrium_temp_k": 240,
      "estimated_surface_temp_k": 305,
      "albedo_bond": 0.30
    },
    "rotation": {
      "period_hours": 11,
      "axial_tilt_deg": 30,
      "tidally_locked": false
    },
    "magnetic_field": {
      "present": true,
      "strength_relative_earth": 1.2,
      "mechanism": "liquid iron outer-core dynamo, sustained by elevated radiogenic inventory at 5.9 Earth masses; high prior, contingent on post-impact thermal trajectory"
    },
    "tectonics": {
      "regime": "episodic",
      "notes": "Thicker lithosphere from higher gravity; intermittent overturn on a ~500 Myr cadence. Proximate driver unresolved between post-impact hemispheric thermal asymmetry and terminal-accretion lumpiness damped through 6.7 Gyr of mantle convection."
    },
    "hydrosphere": {
      "water_mass_fraction": 0.0012,
      "form": "liquid-ocean"
    },
    "atmosphere": {
      "present": true,
      "surface_pressure_bar": 2.5,
      "primary_composition": [
        {"species": "CO2", "fraction": 0.88},
        {"species": "N2", "fraction": 0.11},
        {"species": "H2O", "fraction": 0.008},
        {"species": "Ar", "fraction": 0.002}
      ]
    },
    "formation_history": {
      "dominant_process": "Mixed: integrated terminal-accretion sweep-up plus 6.7 Gyr of mantle convection and secular outgassing set mass, composition, dynamo realization, net atmospheric inventory, and present tectonic regime; the single largest terminal merger set rotation, axial tilt, and the closing magma-ocean episode.",
      "key_events": [
        "oligarchic growth inside the snow line built a ~5.5 Earth-mass proto-Karn",
        "terminal-accretion sweep-up delivered the final ~10% of mass through a handful of large mergers",
        "largest terminal impactor (~0.5 Earth masses, oblique ~45 degrees, v_imp/v_esc ~ 1.1) opened a global magma ocean and deposited the dominant single contribution to the present spin and 30 degree tilt",
        "magma-ocean degassing front-loaded the secondary atmosphere (CO2, N2, H2O) during the rock-vapor phase",
        "discrete chondritic planetesimal showers delivered a late veneer with D/H near SMOW, water mass fraction ~1.2e-3",
        "6.7 Gyr of mantle convection, weathering, and crustal carbon sequestration partially offset the front-loaded carbon inventory, settling the present atmosphere near 2.5 bar",
        "outer-core dynamo survived the post-impact thermal trajectory and sustains a present field at ~1.2x Earth"
      ]
    },
    "unresolved_tensions": [
      "Rotation period: vector-sum across multiple terminal mergers (Verge, ~14 h) versus single-event-dominated central value given top-heavy mass distribution (Cinder, ~10 h). Schema fixes ~11 h with broad uncertainty 8-18 h; downstream consequences for atmospheric circulation and dynamo vigor differ between the two pictures.",
      "Late-veneer delivery mechanism: drift-dominated continuous inward flux of volatile-bearing planetesimals (Verge) versus instability-triggered discrete showers (Cinder). Number converged at ~1.2e-3; D/H near SMOW favors drift, but a past secularly-damped instability would leave no fingerprint in present orbital elements. Noble-gas Xe/Kr fractionation patterning is the open discriminator.",
      "Tectonic proximate driver: post-impact hemispheric thermal asymmetry (Cinder) versus terminal-accretion lumpiness damped through 6.7 Gyr of mantle convection (Verge). Same episodic regime, different protagonist; resolution depends on whether impact-induced thermal anomaly decays faster or slower than mantle overturn time at this Rayleigh number, uncomputed by either side."
    ],
    "plateau": false,
    "plateau_reason": ""
  }
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique satellite imagery of a warm rocky super-Earth surface filling the entire frame, vast cratered basalt plains in deep oxidised red-brown crossed by long curved fracture systems, a faint pale beige carbon-dioxide haze layer hugging the terrain, scattered shallow stained playa lakes catching light, no clouds in tight rosette formations, photographic, natural lighting, no labels, no diagrams, no text, no second planet, no moon
- [SURFACE] ground-level photograph from a stationary lander on a dry rocky plain, cracked iron-stained red ground strewn with dark angular basalt blocks and fine ochre dust, a distant low ridge of weathered shield-volcano slopes on the horizon, the small pale yellow sun sitting low in a hazy peach-coloured sky, faint dust suspended in the still air, photographic, natural lighting, no labels, no text, no second sun, no moon, no humans, no human anatomy
- [MICRO] close-up macro photograph of fractured basalt bedrock at the edge of a shallow brackish pool, dark grey vesicular rock crusted with pale carbonate rinds and rust-coloured iron oxide staining, salt residue rimming the water in fine white crystalline bands, shallow ripples on the pool surface, photographic, natural daylight, no labels, no text, no organisms, no humans, no human anatomy

NARRATIVE:
The two scientists studied a 5.9-Earth-mass rocky-silicate world at 1.08 AU around an aging G-dwarf and converged on most of its biography: a dense iron-cored body of bulk density near 7.85 g/cm-cubed, an episodic-lid tectonic regime, a 1.2-Earth dynamo sustained by elevated radiogenic heating, a 2.5-bar carbon-dioxide-dominated secondary atmosphere with a small nitrogen component and trace water, a surface temperature near 305 K under modest greenhouse forcing, a thin water inventory of about 0.12 percent by mass delivered as a chondritic planetesimal late veneer, and a moonless, large-tilt rotational state inherited from a single oblique terminal merger that also opened the closing magma ocean. They disagreed on three things they refused to collapse: whether the present rotation period is closer to ten hours or fourteen hours (the schema fixes eleven, honouring the unresolved vector-sum-versus-single-event argument), whether the late veneer arrived as continuous inward drift or as discrete instability-triggered showers (D/H favours drift, noble-gas isotopes remain the open test), and whether the proximate driver of the episodic-lid regime is the post-impact hemispheric thermal asymmetry or the integrated lumpiness of terminal accretion damped through 6.7 Gyr of mantle convection. The world they built is neither the gradualist's quiet super-Earth nor the catastrophist's hard-reset post-impact body; it is named Karn, and its biography is written partly in slow integrals and partly in the fingerprint of one large oblique impact at the close of accretion.
