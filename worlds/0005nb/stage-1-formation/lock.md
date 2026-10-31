LOCKED_JSON:
{
  "stage": "formation",
  "schema_version": 1,
  "fields": {
    "world_name": "Vesk",
    "body": {
      "mass_earth": 2.7,
      "radius_earth": 1.35,
      "surface_gravity_g": 1.48,
      "bulk_density_g_cm3": 6.05,
      "composition_class": "rocky-silicate"
    },
    "thermal": {
      "equilibrium_temp_k": 139,
      "estimated_surface_temp_k": 150,
      "albedo_bond": 0.3
    },
    "rotation": {
      "period_hours": 9,
      "axial_tilt_deg": 50,
      "tidally_locked": false
    },
    "magnetic_field": {
      "present": true,
      "strength_relative_earth": 0.2,
      "mechanism": "weak thermally driven liquid iron dynamo with inner-core growth under a stagnant lid"
    },
    "tectonics": {
      "regime": "stagnant-lid",
      "notes": "150 K surface and a thick sealed ice layer give no strong convective stress on the lithosphere. Episodic overturn of a hydrated mantle is possible but neither agent had a mechanism or number for it."
    },
    "hydrosphere": {
      "water_mass_fraction": 0.045,
      "form": "subsurface-only"
    },
    "atmosphere": {
      "present": true,
      "surface_pressure_bar": 0.5,
      "primary_composition": [
        {"species": "N2", "fraction": 0.93},
        {"species": "CH4", "fraction": 0.05},
        {"species": "Ar", "fraction": 0.01},
        {"species": "other", "fraction": 0.01}
      ]
    },
    "formation_history": {
      "dominant_process": "Gradual pebble accretion of a dry-seeded embryo inside a migrating snow line, with growth cut off at about 0.4 of pebble isolation mass by the pressure bump of an outer giant planet near 5.2 AU, and a roughly even chance of one late graze-and-merge with a dry 0.4 Earth-mass impactor.",
      "key_events": [
        "embryo accretes mostly dry pebbles while the snow line sits at 3-5 AU during the high-accretion phase",
        "outer giant at about 5.2 AU opens a pressure bump, cutting pebble flux and stopping growth near 2.6 Earth masses",
        "late wet pebble increment of about 0.1 Earth masses leaves a bulk water fraction near 4-5 wt%",
        "secular forcing from the giant pumps eccentricity to 0.161 without any scattering instability",
        "possible single graze-and-merge with a dry 0.4 Earth-mass body within about 100 Myr after gas dispersal, setting spin and diluting water by about 13%",
        "core formation and a thermally driven dynamo that weakens over 5.5 Gyr under a stagnant lid",
        "slow outgassing and possible cryovolcanism resupply a cold N2-CH4 atmosphere while CO2 stays cold-trapped as frost"
      ]
    },
    "unresolved_tensions": [
      "Water fraction: Verge held 0.05 and Cinder 0.04. It depends on how much wet pebble flux survived the giant's filter, so the referee set 0.045. In both cases the water is sealed in ice VI/VII at about 9-10 GPa, so no surface-ocean contact with rock exists.",
      "Whether a neighbouring embryo existed and merged (Verge 50%, Cinder 60%). The mass of 2.7 Earth masses hedges between no merger (about 2.6-2.7) and merger (about 2.8-3.0).",
      "Spin is bimodal. 9 h at 50 degrees is the middle of two histories: 8 h at 55 degrees if one graze-and-merge set the spin, or 11 h at 40 degrees if many small prograde-biased hits did.",
      "Dominant-process label: gradual build-up bounded by a giant (Verge) versus a boundary-condition event set by the giant plus a probable merger (Cinder). Both give the same values.",
      "Lid mode: stagnant is the base case, but episodic overturn of an impact-hydrated mantle was not excluded.",
      "Whether the outer giant migrated or was unstable and scattered volatile-rich material inward (Cinder) or stayed quiet (Verge). The data do not discriminate.",
      "The CH4 abundance of about 5% depends on weak outgassing or cryovolcanic resupply against a photolytic lifetime of tens of Myr. It is uncertain by a factor of a few either way.",
      "Possible hot ice-VII/rock interface giving a thin fluid contact layer was not accepted as a mechanism by either agent."
    ],
    "plateau": false,
    "plateau_reason": ""
  }
}

RENDER_PROMPTS:
- [ORBITAL] satellite imagery of a cold dim plain of cracked grey-brown rock coated in pale nitrogen frost, where a long dark fissure is actively venting a plume of slushy ice that spreads outward in a fresh pale fan across the older frost. Thin yellow-tan methane haze is drifting in streaks over the terrain, and wind-blown frost is streaming off the ridge crests in faint parallel lines. Photographic, muted colour, fine detail, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws.
- [SURFACE] ground-level lander photograph of a frozen basalt plain under a deep orange-grey sky, where a tongue of slushy ice is slowly oozing from a low vent and spilling over frost-covered boulders while thin fog curls off its surface. The small, pale, shrunken sun is low in the upper third of the hazy sky, casting long soft shadows, and fine frost dust is lifting from the rocks in the cold wind. Photographic, dim light, sharp foreground detail, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws.
- [MICRO] close-up macro photograph of dark silicate rock whose surface is being coated with fresh feathery nitrogen frost crystals that are growing outward from a hairline crack as a thin cold vapour seeps out and freezes in place. Tiny frost needles are bending and breaking as the vapour pushes through, and a thin film of tan methane-stained ice is spreading across the grains beside them. Photographic, shallow depth of field, cold blue-grey light, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws.

NARRATIVE:
Verge and Cinder began far apart. Verge argued that a 2.6 Earth-mass body at 3.47 AU was a textbook smooth pebble-accretion product with a 25% water mass fraction and a rock-floored ocean. Cinder argued that a giant impact had stripped it down to a dry rocky world. Over three rounds the arithmetic took both positions apart. Verge gave up the "textbook isolation" label, the 20 km/s escape speed, the CO2-bearing atmosphere and the 25% and 10% water fractions, because ice VII would seal any ocean away from the rock. Cinder gave up his mass-stripping impact, the 1.2% and 1.5% water fractions and the steam-loss argument, once the energy and mass budgets failed to close. They converged on a 2.7 Earth-mass rocky-silicate world with a sealed high-pressure ice layer holding about 4-5% water, a cold 0.5 bar N2-CH4 atmosphere, a weak dynamo, a stagnant lid and a spin set by an uncertain history. They agreed that an outer giant near 5.2 AU cut off the pebble flux and forced the 0.161 eccentricity. They still disagreed over whether a neighbouring embryo ever merged with it, whether its spin came from one graze or many small hits, whether the lid ever overturned, whether the giant migrated, and whether the history should be called gradual or catastrophic. The referee kept those open as tensions.
