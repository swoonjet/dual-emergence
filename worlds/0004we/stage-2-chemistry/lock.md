LOCKED_JSON:
{
  "stage": "chemistry",
  "schema_version": 1,
  "active_chemistry_score": 8,
  "dominant_environments": [
    {
      "name": "equatorial serpentinizing vent fields with overlying rock-buffered basin water",
      "phase": "liquid",
      "temperature_k": 523,
      "pressure_bar": 350,
      "key_reactions": [
        "6 Mg2SiO4 + 7 H2O -> 3 Mg3Si2O5(OH)4 + Mg(OH)2 + magnetite + H2",
        "Fischer-Tropsch on awaruite/pentlandite: CO + H2 -> HCHO/HCOOH/CH3OH/CH4",
        "FeS + H2S -> FeS2 + H2 at sulfide chimney walls",
        "Strecker in plume mixing zone: HCN + HCHO + NH3 -> alpha-aminonitrile -> glycine/alanine",
        "Mg2SiO4 + 2 CO2 -> 2 MgCO3 + SiO2 (carbonate weathering of fresh peridotite)"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "polar ice-cap eutectic brine margins",
      "phase": "liquid",
      "temperature_k": 245,
      "pressure_bar": 1.4,
      "key_reactions": [
        "HCN concentration to 1e-4 to 1e-3 M at brine-ice interface (10^2-10^4 enrichment)",
        "Ferris-Oro HCN polymerization -> insoluble HCN polymer -> hydrolysis to glycine, alanine, urea, orotic acid, adenine precursors",
        "Saladino formamide route on Fe-oxyhydroxide grains: HCONH2 -> cytosine, uracil, adenine, hypoxanthine",
        "Fe(OH)3 + HS- redox titration at oxidative air-brine interface",
        "MgCl2/CaCl2 eutectic exclusion concentrating organic monomers seasonally"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "basin water column with suspended Fe-oxyhydroxide colloidal sediment",
      "phase": "liquid",
      "temperature_k": 275,
      "pressure_bar": 50,
      "key_reactions": [
        "Fe2+ + photochemical OH/H2O2 -> Fe(OH)3 colloid (50-200 m2/g)",
        "dispersed surface electron transfer between vent H2/HS- and atmospheric O/OH",
        "Fe2+/Fe3+ shuttle mediating HCN + HCHO -> HCN oligomers on colloid surface",
        "carbonate-bicarbonate buffering Mg2+/Ca2+/Fe2+ release vs CO2 acid load",
        "siderite/ankerite/magnesite precipitation at oxidation fronts"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "upper atmosphere FUV-driven photochemical layer",
      "phase": "gas",
      "temperature_k": 180,
      "pressure_bar": 0.001,
      "key_reactions": [
        "CO2 + hv -> CO + O(1D) at 130-170 nm",
        "H2O + hv -> OH + H",
        "N2 + hv -> 2 N at 80-100 km (cross-section ~1e-17 cm2)",
        "SO2 + hv -> SO + O followed by S8/H2SO4 aerosol formation",
        "GCR-driven N2+ + e- -> 2 N (column ~1e9 cm-2 s-1, suppressed ~30% by 1.7x dynamo)",
        "lightning N2 + O2 -> 2 NO -> NO + H -> HNO -> aqueous HCN/HNCO at ~1e8-1e9 mol N/yr"
      ],
      "redox_state": "oxidizing",
      "active": true
    },
    {
      "name": "equatorial coastal wet-dry zone",
      "phase": "liquid",
      "temperature_k": 268,
      "pressure_bar": 1.4,
      "key_reactions": [
        "diurnal evaporation concentrating solutes on 18-hour cadence",
        "evaporite playa formation (carbonate, sulfate, halide)",
        "tidal redox-front movement at olivine-pyroxene beach sands",
        "atmospheric monomer rainout and brief surface contact"
      ],
      "redox_state": "gradient",
      "active": true
    }
  ],
  "key_species_inventory": {
    "inorganic": [
      "CO2",
      "N2",
      "H2O",
      "SO2",
      "Ar",
      "H2",
      "CO",
      "O(1D)",
      "OH",
      "H2O2",
      "NH3",
      "NH4+",
      "HNO",
      "NO",
      "H2S",
      "HS-",
      "S8",
      "H2SO4",
      "HCO3-",
      "CO3 2-",
      "Fe2+",
      "Fe3+",
      "Mg2+",
      "Ca2+",
      "Cl-",
      "FeS",
      "FeS2",
      "Fe3O4",
      "Fe-oxyhydroxide",
      "Mg2SiO4 (forsterite)",
      "(Mg,Fe)SiO3 (pyroxene)",
      "Mg3Si2O5(OH)4 (serpentine)",
      "Mg(OH)2 (brucite)",
      "MgCO3",
      "FeCO3 (siderite)",
      "CaCO3",
      "SiO2",
      "awaruite (Ni3Fe)",
      "pentlandite ((Fe,Ni)9S8)"
    ],
    "organic_simple": [
      "HCN",
      "CN-",
      "HNCO",
      "OCS",
      "HCHO",
      "HCOOH",
      "HCONH2 (formamide)",
      "CH3OH",
      "CH4",
      "glycine",
      "alanine",
      "urea",
      "cyanamide",
      "glycolaldehyde"
    ],
    "organic_complex": [
      "HCN polymers (insoluble black tholin-like residue)",
      "formaldehyde oligomers (formose-pathway sugars, traces)",
      "adenine",
      "guanine precursors",
      "cytosine",
      "uracil",
      "hypoxanthine",
      "orotic acid",
      "stratospheric sulfate-organic aerosol haze",
      "short peptide oligomers on Fe-oxyhydroxide colloid surfaces"
    ]
  },
  "energy_sources": [
    {
      "name": "stellar UV",
      "magnitude_w_per_m2": 5,
      "notes": "K-dwarf at 3.26 Gyr delivers FUV (110-200 nm) at 1-3x present-solar and Ly-alpha at 3-8x (MUSCLES scaling). NUV suppressed but FUV is the relevant band for CO2/H2O/N2/SO2 photolysis. Drives the only nitrogen-monomer source on the planet — vents cannot crack N2 at 350 C. Couples to ocean by atmospheric deposition of HCN, HCHO, HNCO, sulfate aerosol on year timescales."
    },
    {
      "name": "hydrothermal",
      "magnitude_w_per_m2": 5,
      "notes": "1-10 W/m2 locally at active vent fields, ~0.05 W/m2 globally. Serpentinization delivers 0.5-2 mol H2 per kg peridotite reacted; Fischer-Tropsch on awaruite/pentlandite makes HCHO/HCOOH/CH4 in situ. Episodic-tectonic regime resets accessible peridotite surface area on Gyr cadence; secondary mineral armoring decays buffering capacity over 0.5-1 Gyr quiescent intervals."
    },
    {
      "name": "chemical disequilibrium",
      "magnitude_w_per_m2": 2,
      "notes": "FeO-bearing mantle vs CO2-H2O-SO2 surface stores ~250-350 kJ/mol of olivine consumed. Productive coupling is fluid-mediated: vent H2 + HS- + Fe2+ meet atmospheric OH + O + sulfate aerosol on suspended Fe-oxyhydroxide colloidal catalyst dispersed through the basin water column. Tropospheric mixing connects reservoirs on year scales; ocean overturning at 10^2-10^3 years (high-obliquity Pierrehumbert scaling)."
    },
    {
      "name": "radiogenic",
      "magnitude_w_per_m2": 0.15,
      "notes": "Sets kinetic floor for subsurface aquifers beneath polar caps; sustains the 1.7x Earth dynamo; drives slow conductive heating of deep brines."
    },
    {
      "name": "stellar XUV",
      "magnitude_w_per_m2": 0.05,
      "notes": "Post-saturated K-dwarf; the 1.7x Earth magnetosphere shields the atmosphere effectively at 3.26 Gyr. Ionic chemistry in the thermosphere produces minor NO and reactive nitrogen that downwells."
    },
    {
      "name": "tidal",
      "magnitude_w_per_m2": 0.001,
      "notes": "Negligible at e=0.025 with no large moon; background only."
    },
    {
      "name": "impact-driven",
      "magnitude_w_per_m2": 0.0001,
      "notes": "Background gardening at 3.26 Gyr; no chemistry-driving role except local transient hot zones."
    }
  ],
  "cycling": {
    "present": true,
    "type": "nested multi-cadence: orbital-year freeze/thaw eutectic concentration at polar ice-margin brines, diurnal wet-dry on equatorial coastlines, atmosphere-ocean-silicate weathering oscillation on Myr scales, and Gyr-scale episodic-tectonic overturn dumping fresh peridotite into the hydrosphere",
    "period_typical": "18 hours (diurnal); ~340 days (orbital freeze-thaw); 1-10 Myr (silicate-weathering oscillation); 0.5-1 Gyr (tectonic overturn pulse)"
  },
  "atmospheric_evolution": "The 1.4 bar CO2-dominant atmosphere is a long-cooled steady state, not an evolving curve. Primordial steam was stripped during the K-dwarf XUV-saturated phase before 1 Gyr; the post-impact degassing pulse repressurised the column with CO2, N2 and SO2; since then silicate weathering on episodically-refreshed peridotite has held CO2 partial pressure near 1.19 bar against modest volcanic resupply. FUV photolysis runs continuously above 50-70 km altitude — CO2 to CO + O, H2O to OH + H, N2 to atomic N at 80-100 km, SO2 to SO + O — feeding a stratospheric H2SO4-S8 aerosol layer with year-scale residence time and seeding the troposphere with HCN, HNCO and HCHO. Atomic-N chemistry is partly starved by the absence of a methyl pool but is rescued by GCR ionisation (column ~10^9 cm-2 s-1, suppressed ~30% by the 1.7x dynamo) and by suppressed but non-trivial CO2-atmosphere lightning (10^8-10^9 mol N yr-1). Combined HCN delivery to the surface ocean lands at 10^22.5-10^23.5 molecules s-1, giving steady-state ocean [HCN] of 10^-6-10^-5 M before eutectic enrichment. Net atmospheric escape at 3.26 Gyr is small — the magnetosphere is doing its job — and the column composition is buffered on Myr timescales by the carbonate-silicate cycle.",
  "subsurface_chemistry": "The crust below the basin ocean is being actively serpentinised wherever fresh peridotite is exposed, which on this episodic-tectonic world means concentrated in fracture corridors and on the most recently overturned terrains. Serpentinisation runs at 200-350 C in deep aquifers, producing 0.5-2 mol H2 per kg of rock, oxidising Fe2+ to Fe3+ in magnetite, and feeding Fischer-Tropsch chemistry on awaruite and pentlandite to generate HCHO, HCOOH, CH3OH and CH4 directly at the rock-water interface. Beneath the polar ice caps, radiogenic and conductive heat hold subsurface brine reservoirs above 252 K despite the surface caps; these brines run slow grain-boundary chemistry — Fe2+/Fe3+ shuttling, carbonate-silicate buffering, and HCN-polymer hydrolysis on Myr residence times. During long stagnant intervals between overturn pulses, secondary mineral armouring (serpentine, carbonate, silica coatings) progressively reduces accessible peridotite surface area, narrowing the pH-buffer envelope by ~0.5 unit late in stagnant phase before the next overturn pulse resets it. The deep ocean stratifies aggressively under the CO2-thick atmosphere, extending dissolved-H2 residence time against oxidation to 10^4-10^5 years and allowing redox gradients to persist between vent-overlying water and the surface mixed layer.",
  "prebiotic_potential": {
    "score_0_10": 7,
    "rationale": "Tharn presents the cleanest dual-reservoir architecture short of Hadean Earth: the atmosphere delivers nitrogen monomers (HCN, HNCO, NH3) that serpentinising vents cannot make because N2 will not crack at 350 C, while the rocks deliver C-H reductants (H2, CO, HCHO, HCOOH, CH4) that atmospheric chemistry alone cannot supply. They couple through a cold dense ocean (water dielectric ~88 at 262 K, favouring ionic chemistry) on suspended Fe-oxyhydroxide colloids that distribute Wachtershauser-Russell electron-transfer surfaces through the basin water column, with pH set firmly inside the Strecker window (6.5-7.5) by olivine-CO2-H2O equilibrium. Two spatially differentiated reactors run different chemistry: equatorial vent fields drive Strecker amino-acid synthesis from atmospheric monomer rain meeting vent reductants, and polar ice-cap eutectic margins concentrate dilute solutes by 10^2-10^4 every orbital year and drive HCN polymerisation, formamide-mediated nucleobase synthesis (Saladino route), and oligomerisation. Tropospheric mixing couples them on year scales; high-obliquity ocean overturning couples them on 10^2-10^3 year scales. Cycling is genuinely nested across diurnal, orbital, Myr and Gyr cadences. The score is held below 8-9 by three constraints: the partial-ocean throughput penalty (basin geometry concentrates at margins but the absolute monomer inventory is one to two orders below Hadean Earth), HCN brine concentrations sitting near the Ferris-Oro polymerisation floor in the Lithos middle case, and stagnant-interval mineral armouring periodically narrowing the operating window.",
    "limiting_factor": "good potential — energy, cycling, redox gradients, dual-reservoir monomer supply, dispersed colloidal catalysis and a cold high-dielectric solvent are all present; the binding constraint is absolute monomer abundance in a partial rather than globe-girdling ocean, and the unresolved magnitude of CO2-atmosphere lightning N-fixation"
  },
  "unresolved_tensions": [
    "Lightning N-fixation rate on a 1.4 bar CO2-N2-H2O atmosphere with 3% H2O over a high-obliquity partial ocean is the single largest uncertainty in the HCN budget. Venus scaling (10^-2 to 10^-3 Earth) is too aggressive given Venus has no surface water and no moist convection; modern Earth scaling (10^0) is too generous given suppressed CAPE in a CO2-thick column. The defensible bracket is 10^-1 to 10^-0.5 Earth, but no coupled-climate paper exists for this exact geometry, and the answer determines whether brine [HCN] sits at the Ferris-Oro polymerisation floor or 1.5 orders above it.",
    "Active-chemistry score 7.5 (lithos) vs 8.0 (solvent). Resolved here at 8 on the strength of solvent's mechanical case that Venus is the wrong analog for lightning suppression and that the formamide co-solvent pathway is load-bearing at polar margins, but the underlying HCN flux question remains open.",
    "Whether the suspended colloidal Fe-oxyhydroxide catalytic architecture is best framed as 'rock-driven' (mineral substrate, mineral surface area, mineral-set pH window) or 'fluid-driven' (kinetics, selectivity, residence time and aggregation all set by the solvent). Mechanistically it is both; the framing dispute is genuinely undecidable and propagates forward.",
    "Total integrated organic carbon inventory in the basin water column at steady state is unbounded by chemistry alone; somewhere between Hadean Earth (10^15-10^16 kg DOC) and effectively zero, with the active monomer sources and concentration mechanisms supporting 10^13-10^15 kg DOC against the partial-ocean throughput penalty. No literature calculation exists for this geometry.",
    "Secondary mineral armouring during 0.5-1 Gyr stagnant intervals progressively coats accessible peridotite with serpentine, carbonate and silica, narrowing the Strecker pH window by ~0.5 unit late in each stagnant phase before the next overturn pulse resets it. The 3.26 Gyr system age spans only ~3 episodic overturn cycles; the present sample sits at a fractionally indeterminate phase of the cycle.",
    "Carry-forward from formation: obliquity point estimate of 35 degrees has a 1-sigma envelope of roughly 20-55 degrees, which propagates directly into the strength of seasonal eutectic cycling at polar margins and therefore into HCN polymerisation yield."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique photographic view of the boundary where pale ochre brine pools are actively crystallising salt rinds along the foot of a buckled grey-white ice front, dark filaments of meltwater bleeding outward into a cracked rust-red plain of olivine sand, sediment plumes streaming from a half-frozen pool where seasonal thaw is mixing brine into open liquid right now. A weak amber sun glances off the ice edge from low angle; thin yellow sulfate haze drifts overhead. Hard-science satellite imagery, photographic, no labels, no text, no other planets, no moons, no spacecraft.
- [SURFACE] ground-level photograph from a low ridge looking across a banded equatorial coastline where dark teal water is surging against a beach of green-black olivine sand, white CO2 frost is sublimating off shaded pebbles in pale streamers, and orange-yellow sulfur scum is being pushed up the strand by an incoming wave. The small amber K-dwarf sun sits low in a hazy violet-grey sky filling the upper third, faint stratospheric aerosol bands catching the light. Photographic lander camera, no humans, no humanoid, no machinery, no industrial equipment, no other celestial bodies, no moons, no labels, no text.
- [MICRO] extreme close-up macro photograph of a brine-ice contact face, translucent bladed ice crystals being actively pushed apart by golden-rust iron-oxyhydroxide flocs precipitating along a hairline meltwater channel, fine gas bubbles rising through a clear brine layer, pale yellow sulfur dust embedded in the matrix, a black tarry residue of insoluble polymer condensing at the base of one crystal. Razor-sharp focus on the precipitating flocculation front. Photographic, no labels, no text, no celestial bodies, no humans, no human anatomy, no instruments in frame.

NARRATIVE:
Lithos opened with a rock-driven engine — FeO-bearing mantle, 0.35 core mass fraction, episodic resurfacing of fresh peridotite, serpentinisation delivering molecular hydrogen, iron-sulfide catalysis, and carbonate weathering keeping 1.4 bar of CO2 in a long steady state. Solvent answered with a fluid case: a cold dense ocean at dielectric 88, carbonic-acid leaching, FUV-driven atmospheric photochemistry making HCN, formaldehyde and formamide that vents cannot synthesise, and eutectic concentration at polar ice margins compressing dilute monomers by four orders of magnitude. Across three rounds they corrected each other in both directions. Solvent conceded that K-dwarf-corrected, oxidising-atmosphere HCN production is two orders below the early-Earth literature numbers, and that the pH window inside which the Strecker network runs is set by mineral chemistry. Lithos conceded that nitrogen monomers cannot be made at vents at any temperature, that the Fe-oxyhydroxide catalytic surfaces that actually run the redox titration are dispersed colloidally through the water column rather than localised at vent throats, and that high-obliquity ocean overturning runs faster than they had priced. They converged on a coupled bipolar architecture — equatorial vents as the production reactor for amino acids, polar eutectic brines as the concentration and polymerisation reactor for HCN-derived polymers and formamide-mediated nucleobases, weakly hydrologically coupled but strongly atmospherically coupled. The remaining genuine disagreement is the absolute lightning N-fixation rate on this exact 1.4 bar CO2 high-obliquity geometry, which sets whether brine HCN sits at the polymerisation floor or 1.5 orders above it; the active-chemistry score is locked at 8 on the strength of solvent's mechanical case that Venus is the wrong analog for lightning suppression. The world is not at chemical equilibrium and does not plateau here.
