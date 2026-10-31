LOCKED_JSON:
{
  "stage": "chemistry",
  "schema_version": 1,
  "active_chemistry_score": 4.8,
  "dominant_environments": [
    {
      "name": "N2-CH4 stratospheric haze",
      "phase": "gas",
      "temperature_k": 130,
      "pressure_bar": 0.0001,
      "key_reactions": [
        "CH4 + hv (Ly-alpha) -> CH3 + H and CH2 + H2",
        "2 CH3 -> C2H6",
        "C2H2 + hv -> C2H + H, polyyne growth",
        "N + CH3 -> HCN, nitrile growth and coagulation into tholin-like solids",
        "H2 accumulation with no clear sink (Jeans escape negligible)"
      ],
      "redox_state": "reducing",
      "active": true
    },
    {
      "name": "polar-summer NH3-H2O eutectic layer in surface ice",
      "phase": "liquid",
      "temperature_k": 180,
      "pressure_bar": 0.5,
      "key_reactions": [
        "HCN + NH3 -> oligomers (adenine-type products, slow per cycle)",
        "HCN + RCHO + NH3 -> amino nitriles (Strecker)",
        "CN- + RCHO -> cyanohydrins",
        "HCN + H2O -> HCONH2 (formamide)",
        "tholin hydrolysis -> amino acids",
        "Fe(CN)6(4-) and Ni(CN)4(2-) photo-storage of CN- from dust metals"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "CO2-frost and CH4-clathrate regolith",
      "phase": "ice",
      "temperature_k": 150,
      "pressure_bar": 0.5,
      "key_reactions": [
        "CO2 sublimation and condensation between poles on a 6.5 yr cycle",
        "CH4 clathrate forms in polar winter and dissociates in polar summer",
        "CO2 + hv -> CO + O in the frost",
        "radiolytic and UV processing of buried haze organics"
      ],
      "redox_state": "neutral",
      "active": true
    },
    {
      "name": "NH3-bearing brine mush in the ice lid (2-7 km)",
      "phase": "liquid",
      "temperature_k": 220,
      "pressure_bar": 600,
      "key_reactions": [
        "partial melt of NH3-H2O ice (3-20% melt at 1 wt% NH3)",
        "buoyant upward brine transport and cryovolcanic release of dissolved CH4",
        "slow hydrolysis of nitriles to amides and carboxylic acids"
      ],
      "redox_state": "reducing",
      "active": true
    },
    {
      "name": "intermediate briny layer under the lid (about 50% to exist)",
      "phase": "liquid",
      "temperature_k": 265,
      "pressure_bar": 3000,
      "key_reactions": [
        "accumulation of Strecker products, formamide, formate and ammonium salts at 0.1-10 mM",
        "hydrolysis of HCN and nitriles to amides and acids over kyr-Myr",
        "release of CH4 and H2 from hydrate-laden ice plumes arriving from below"
      ],
      "redox_state": "neutral",
      "active": true
    },
    {
      "name": "ice VII base and hydrated rock boundary layer",
      "phase": "mineral-surface",
      "temperature_k": 445,
      "pressure_bar": 100000,
      "key_reactions": [
        "IOM thermal maturation -> CH4 + CO2 (knife-edge in activation volume, mostly early)",
        "limited olivine + H2O -> serpentine + brucite + magnetite + H2 (transport-limited)",
        "CH4 and H2 stored as filled-ice hydrate for later release"
      ],
      "redox_state": "gradient",
      "active": false
    },
    {
      "name": "impact-melt oases",
      "phase": "liquid",
      "temperature_k": 285,
      "pressure_bar": 10,
      "key_reactions": [
        "transient hydrothermal circulation in melted and fractured ice",
        "burial of surface organics under melt sheets and ejecta, linking surface to the brine mush"
      ],
      "redox_state": "gradient",
      "active": false
    }
  ],
  "key_species_inventory": {
    "inorganic": ["H2O", "N2", "NH3", "CO2", "H2", "Ar", "CH4 clathrate", "ice VI/VII", "olivine", "pyroxene", "serpentine", "brucite", "magnetite", "troilite", "Fe-Ni metal dust", "ammonium salts", "ferrocyanide", "Ni(CN)4(2-)"],
    "organic_simple": ["CH4", "C2H6", "C2H2", "C2H4", "HCN", "CH3CN", "H2CO", "CO", "HCONH2", "HCOOH", "CH3OH", "amino acids"],
    "organic_complex": ["tholin-like haze solids", "HCN polymers", "nitrile and polyyne aerosols", "insoluble organic matter (inherited)", "adenine-type purines (conditional, eutectic layer)"]
  },
  "energy_sources": [
    {
      "name": "stellar UV",
      "magnitude_w_per_m2": 0.2,
      "notes": "200-320 nm reaches the ice at about 0.15-0.25 W/m2 (about 4e13 photons cm-2 s-1); FUV below 200 nm is about 0.01 W/m2 and Lyman-alpha about 5e-4 W/m2. Top-ranked chemistry driver. Drives haze photochemistry, H2CO, NH3 and nitrile photolysis, and photo-release of CN- from metal complexes. Couples with the seasonal thermal threshold and haze deposition at the polar surface."
    },
    {
      "name": "radiogenic",
      "magnitude_w_per_m2": 0.05,
      "notes": "About 40-50 TW. Sets the ice geotherm (conductive Ih lid fails below about 7 km), the possible intermediate brine layer, the 430-460 K base and early IOM maturation. Mostly background at the surface but the sole driver of the interior."
    },
    {
      "name": "stellar XUV",
      "magnitude_w_per_m2": 0.0004,
      "notes": "Drives upper-atmosphere ion chemistry. Too weak to threaten a 0.5 bar atmosphere at 1.48 g, so the 0.2 Earth-strength dynamo is not required. Energy-limited escape with eps 0.01-0.05 can remove at most about a third of the H2 production."
    },
    {
      "name": "chemical disequilibrium",
      "magnitude_w_per_m2": 0.000001,
      "notes": "About 1e-6 W/m2 from haze organics against CO2, H2O and oxidants. This is Europa-class and about five orders below Earth's photosynthetic input. Serpentinization term is near zero because it is transport-limited at 10 GPa. Higher locally when hydrate-laden plumes arrive."
    },
    {
      "name": "impact-driven",
      "magnitude_w_per_m2": 0.0000001,
      "notes": "Small time-averaged flux. Large craters give transient melt and hydrothermal oases lasting 1e3-1e5 yr, roughly one 50 km event per 1e8-5e8 yr, and are the main route linking the surface to the brine mush."
    },
    {
      "name": "tidal",
      "magnitude_w_per_m2": 0.00000001,
      "notes": "Below 1e-8 W/m2 at 3.5 AU from a stellar tide. Negligible. Seasonal forcing from e = 0.161 is insolation, not tidal."
    }
  ],
  "cycling": {
    "present": true,
    "type": "Seasonal CO2/HCN sublimation, NH3-H2O eutectic melt and refreeze and CH4 clathrate formation and dissociation at the favoured pole (1.9x flux swing, 50 degree tilt). Slower: precession flips the favoured pole, impacts link the surface to the brine mush, and hydrate-laden ice plumes rise from the base.",
    "period_typical": "6.46 yr (seasonal), 1e4-1e5 yr (precession of the favoured pole), 1e8 yr (large-impact linking), 5e7-5e8 yr (CH4 pulse and plume recurrence)"
  },
  "atmospheric_evolution": "The 0.5 bar N2-CH4 atmosphere is a flow-through photochemical reactor and not a steady state. Lyman-alpha destroys CH4 at roughly 1-4e12 mol/yr (lifetime 1.4-6 Myr, possibly 5-15 Myr if CH3 + H recombination recycles part of it), forming C2H6, C2H2, HCN and tholin-like nitrile haze that settles in weeks to years. Each CH4 lost releases 0.5-1.5 H2, which Jeans escape cannot remove (lambda about 60), so H2 would grow by about 1% of the atmosphere per Myr. XUV-driven escape at eps 0.01-0.05 removes at most a third of that. Haze burial also draws down N2 on a 0.5-2 Gyr timescale, so N2 needs NH3-ice resupply. The agents agreed that the locked 5% CH4 cannot be a Gyr steady state. It is a recent pulse of CH4 released from hydrate or clathrate stored in the shell, probably by cryovolcanic or brine-mush venting, and its age is limited to a few Myr by the H2 clock. CO2 stays largely as frost, moving between poles seasonally. The 0.2 Earth-strength dynamo and 0.5 bar of gas at 1.48 g give XUV retention without difficulty.",
  "subsurface_chemistry": "The ice lid is stagnant, so solid-state convection does not carry surface organics down. With the shared flux of 0.05 W/m2 and k = 567/T the conductive Ih lid reaches the melting curve near 7 km, so a 2-7 km NH3 brine mush (melt fraction 3-20% at 1 wt% NH3) is likely if NH3 is present, and a 0-40 km intermediate briny liquid layer at 255-275 K and 1e3-6e3 bar has about a 50-60% chance of existing. Both are buoyant, so cryovolcanic transport runs upward. Downward delivery of haze organics is slow (1e8 to over 1e9 yr, fraction reaching the layer 0.01-0.3) and relies on warm-ward brine-pocket migration and large impacts. Fed this way, the layer could hold 0.1-4 mM of accumulated nitrile hydrolysis and Strecker products for Gyr. It is sealed from rock by about 400 km of ice VI/VII and so has little reductant or mineral surface, apart from slow upward plumes of hydrate-bearing ice (basal instability time about 8e7 yr, unproven). At the base, sub-solidus ice VII at 430-460 K sits on hydrated rock. Serpentinization there is limited by transport and not catalysis (it would need an effective diffusivity of about 1e-9 m2/s). IOM thermal maturation to CH4 and CO2 depends on an activation volume of 3 to 10 cm3/mol and is a knife-edge, so reduced carbon was most likely made early at lower pressure and stored as hydrate. A free fluid film at the base is out of the base case. Hydration lightens the stagnant lid and stabilises it, so mantle overturn is not triggered.",
  "prebiotic_potential": {
    "score_0_10": 3.2,
    "rationale": "Vesk has a real solvent and real photon-driven organic synthesis, but they are separated. Haze photochemistry always runs and delivers fresh nitriles to the ice. The polar-summer eutectic layer (0.1-2 m, 176-185 K) can run HCN, Strecker and cyanohydrin chemistry with seasonal wet and dry cycling and a dust Fe/Ni cyanide buffer, but it requires both a summer peak above 176 K (160-195 K, about 50%) and at least 0.5 wt% NH3 or another freezing-point depressant (40-60%). The joint chance is about 25-35%, and even then the yield per 6.5 yr cycle is small (bulk-equivalent oligomerisation times of 50-1600 yr). A possible intermediate brine layer at about 265 K could keep a Gyr-stable aqueous reservoir with accumulated amino acids, amides and carboxylic acids, but it is fed slowly from above and sealed from rock. Total chemical energy is about 1e-6 W/m2, with no persistent redox gradient at the solvent. Two non-trivial sources (UV and radiogenic heat) operate, but they couple poorly. Impacts and brine migration link them only on a 1e8 yr cadence.",
    "limiting_factor": "Solvent and energy are separated: persistent liquid, if it exists, lies 7-45 km down and is fed slowly (1e8 to over 1e9 yr) with a chemical energy flux of about 1e-6 W/m2 and no rock reductant. Surface liquid is intermittent and conditional on NH3."
  },
  "unresolved_tensions": [
    "Whether the polar-summer surface peak exceeds 176 K for more than weeks: 160-195 K, with about a 50% chance of crossing, depending on atmospheric heat export, CO2 frost reservoir size and haze darkening. Needs a GCM. The referee took 165-185 K for the favoured pole and a duty cycle of 2-20%.",
    "NH3 content of the near-surface ice: 0.01-1 wt% is unconstrained by atmospheric N2. Agents put 40-60% on at least 0.5 wt%, with a joint probability of about 25-35% with the thermal peak. Other depressants (ammonium formate, methanol, formamide, cyanide salts) might lift this.",
    "Existence of the intermediate briny layer (7-45 km, 255-275 K): about 50-60%, depends on a convection model with a melting-curve boundary that nobody has. If absent, the active score drops toward 3.5.",
    "Rock seal: Lithos holds the layer is a bucket sealed by ice VI/VII, while Solvent holds that upward plumes of hydrate-bearing ice are a slow conveyor. The referee kept the seal as nearly total in the base score, with plumes as an upside.",
    "Delivery of surface organics downward: brine-pocket migration and impact linking give f of 0.01-0.3 and a delay of 1e8 to over 1e9 yr. The sign of the brine density difference is unknown.",
    "H2 sink: XUV escape at eps 0.01-0.05 closes at most a third of production, and no surface oxidant is known. The H2 budget is open and limits the CH4 pulse age to a few Myr. Recombination might lengthen the CH4 lifetime by 2-3 times.",
    "Copernican cost: catching a 1-2 Myr CH4 window at one pulse per 5e7 yr has a chance of only 2-4%. Either a sampling accident or a faster CH4 source not yet found.",
    "CH4 trigger and source: hydrate-laden plume arrival, clathrate dissociation by warm excursions and brine-mush cryovolcanism are candidates. IOM maturation depends on an activation volume of 3-10 cm3/mol that nobody has measured at 10 GPa.",
    "Clathrate dissociation pressure at 150 K is 0.002-0.03 bar from van't Hoff extrapolation. Only the seasonal sign (forms in the cold, dissociates in polar summer) survived, not a mean buffer.",
    "Episodic hydrated-mantle overturn from the formation state is not supported: hydrous phases are lighter than dry peridotite and stabilise the lid. It stays out of the base score.",
    "Free fluid film at the ice VII base was dropped by both agents: basal temperature 430-460 K is below the solidus of about 590-600 K for eta = 1e17 Pa s, but remains a hot-tail possibility at 15-20%."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique view of a frozen polar ice plain, pale grey-white frost mottled with dark orange-brown organic staining, with a broad ring of freshly darkened dusty ice where grey slush is actively seeping and refreezing into branching glossy dark ribbons along the melt edge, thin tan haze veils drifting over the cracked surface, flat cold amber light, photographic satellite imagery, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws
- [SURFACE] ground-level lander photograph of a cracked orange-brown dusty ice plain at low summer sun, thin meltwater-dark brine is actively welling up through a fresh split in the frost and spreading in a glossy dark film while white vapour streams off the opening, loose grains sliding into the crack, the sky filling the upper third with a thick butterscotch haze and a small pale amber sun low above the horizon, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws
- [MICRO] close-up macro photograph of a cross-section of dirty ice at the edge of a freezing brine pocket, a glassy dark liquid droplet is slowly shrinking as needle-shaped white ice crystals grow into it, trapping rust-orange organic specks and dark metallic dust grains between the crystals, a thin amber film creeping along the grain boundaries, shallow depth of field, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws

NARRATIVE:
Lithos and Solvent began far apart on Vesk, a 2.7 Earth-mass ice-shrouded rock at 150 K. Lithos put the engine in a hot rock-ice interface, while Solvent held that a cold surface with seasonal liquid and a 0.5 bar N2-CH4 haze could do real chemistry. Across three rounds each corrected the other's arithmetic and conceded a lot. Lithos accepted that the 200-320 nm band makes stellar UV the top energy source, that a polar-summer peak near 183 K can cross the 176 K ammonia-water eutectic, and that the base is a sub-solidus 430-460 K and not a 600 K fluid film. Solvent retracted its yield estimates, its ammonia-inventory certainty, its pH claim, its clathrate buffer and its downward conveyor. Both agreed the 5% methane cannot be a Gyr steady state, because hydrogen from methane photolysis has no good sink, and read it as a recent pulse from stored hydrate, with the shell's trigger still unknown. Lithos found in their shared geotherm that the ice lid cannot stay conductive below about 7 km, which implies a brine mush and possibly an intermediate liquid layer at about 265 K. That gave Vesk a persistent solvent, but one 400 km from its rock, fed slowly from above and delivering only about 1e-6 W/m2 of chemical energy. They still disagree on whether upward ice plumes make the rock seal leaky, how fast organics travel downward, whether the summer surface peak and ammonia content really line up, and whether a 2-4% chance of catching a methane pulse points to a faster source. The referee scored Vesk as moderately active and modestly prebiotic, and did not plateau it.
