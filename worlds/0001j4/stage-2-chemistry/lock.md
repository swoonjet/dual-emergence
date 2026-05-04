LOCKED_JSON:
{
  "stage": "chemistry",
  "schema_version": 1,
  "active_chemistry_score": 6,
  "dominant_environments": [
    {
      "name": "upper-atmosphere photochemical haze layer",
      "phase": "gas",
      "temperature_k": 150,
      "pressure_bar": 0.01,
      "key_reactions": [
        "SO2 + hv -> SO + O at 200 nm",
        "SO + SO -> SO2 + S then S + S -> S2 ... -> S8 aerosol",
        "CO2 + hv -> CO + O at 121.6 nm",
        "O + SO + M -> SO3, SO3 + H2O -> H2SO4 aerosol",
        "N2 + hv (XUV photoelectrons) -> N + N",
        "N + CH -> HCN; HCN + HCN -> DAMN (in aerosol-coated grains)",
        "polymerization of HCN and HC3N into CHN tholin precursors"
      ],
      "redox_state": "oxidizing",
      "active": true
    },
    {
      "name": "seasonal sulfuric-acid brine films on ash-loaded regolith ice",
      "phase": "liquid",
      "temperature_k": 230,
      "pressure_bar": 5,
      "key_reactions": [
        "formamide + H2SO4 (H0 ~ -10) -> protonated carbonyl -> purine/pyrimidine ring closure",
        "HCN + HCN -> diaminomaleonitrile -> adenine at 0.1 M, k2 ~ 1e-4 M-1 s-1",
        "forsterite + H2SO4(aq) -> Mg2+ + Fe2+ + H4SiO4 + SO4-2 (mineral leaching at 1e-10 to 1e-11 mol m-2 s-1)",
        "Fe2+ + H2O2 -> Fe3+ + OH (Fenton-like radical chemistry under XUV)",
        "dissolved orthosilicic acid stabilizes pentose intermediates (Lambert-style)",
        "FeS + 2H2O + 1/2 O2 -> FeOOH + H2S at ash-grain interfaces",
        "SO2 + H2S disproportionation on sulfide grains -> elemental S, polysulfides"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "winter frost cap with eutectic concentration pockets",
      "phase": "ice",
      "temperature_k": 195,
      "pressure_bar": 5,
      "key_reactions": [
        "freeze-exclusion concentration of HCN, HCHO, formamide, sulfate, chloride into intergranular brine veins",
        "stabilization of HCN polymers and DAMN in glassy eutectic matrices",
        "slow grain-boundary diffusion of H2 and protons through ice",
        "radiolytic generation of H2O2 and OH at the surface skin from XUV"
      ],
      "redox_state": "neutral",
      "active": true
    },
    {
      "name": "cryo-volcanic injection sites and fresh ash deposits",
      "phase": "melt",
      "temperature_k": 320,
      "pressure_bar": 5,
      "key_reactions": [
        "serpentinization of fresh forsterite + H2O -> Mg-serpentine + magnetite + H2",
        "FeO + H2O -> FeOOH + 1/2 H2 at chilled margin",
        "delivery of juvenile FeS, H2S, SO2, CO, HCl, HF, juvenile Cl- and F- to brine system",
        "HCl + N2 photoproducts at margin -> trace NH4Cl crusts",
        "rapid quenching to glass with high defect density (1e15-1e16 cm-2)"
      ],
      "redox_state": "reducing",
      "active": true
    },
    {
      "name": "deep liquid water layer between Ice VI and high-pressure ice",
      "phase": "liquid",
      "temperature_k": 270,
      "pressure_bar": 1500000,
      "key_reactions": [
        "proton transport through Ice VI/VII at 1e-9 to 1e-7 m2/s",
        "ion transport suppressed by orders of magnitude relative to proton mobility",
        "negligible exchange with silicate floor at 50-100 GPa"
      ],
      "redox_state": "neutral",
      "active": false
    }
  ],
  "key_species_inventory": {
    "inorganic": [
      "CO2",
      "H2O",
      "N2",
      "SO2",
      "SO3",
      "H2SO4",
      "S8",
      "H2S",
      "H2",
      "CO",
      "HCl",
      "HF",
      "FeS",
      "FeOOH",
      "magnetite",
      "forsterite",
      "Mg-serpentine",
      "olivine ash",
      "pyroxene ash",
      "H4SiO4",
      "Mg2+",
      "Fe2+",
      "Fe3+",
      "SO4-2",
      "Cl-",
      "F-",
      "H2O2",
      "OH radical"
    ],
    "organic_simple": [
      "HCN",
      "HCHO",
      "HCOOH",
      "formamide",
      "HC3N",
      "CH4 (trace)",
      "CN radical",
      "C2N2",
      "urea (trace)"
    ],
    "organic_complex": [
      "HCN polymers (DAMN-derived)",
      "formaldehyde oligomers (formose products)",
      "tholin-like CHN haze aerosol",
      "adenine and trace pyrimidines (percent-level in summer brines per Saladino-in-acid pathway)",
      "S8 / polysulfide-coupled organosulfur tars",
      "glycine and simple amino-acid traces"
    ]
  },
  "energy_sources": [
    {
      "name": "stellar XUV",
      "magnitude_w_per_m2": 4,
      "notes": "M0.55 host at 3.38 Gyr post-saturation-cliff; quiescent FUV around 10-30 erg/cm2/s with 1e2-1e3x flare excursions. Drives haze production, photolysis, and Fenton-like radical generation. Effective UV-relevant flux at top of atmosphere is order 1-10 W/m2 averaged with flare contribution; surface UV is heavily attenuated by SO2/H2SO4 column."
    },
    {
      "name": "stellar UV",
      "magnitude_w_per_m2": 1,
      "notes": "Bolometric stellar flux at 0.931 AU around an 0.552 Msun M-dwarf is roughly 220 W/m2; UV-relevant fraction reaching haze-altitude reactions is small but well above the threshold for SO2 and H2O photolysis."
    },
    {
      "name": "radiogenic",
      "magnitude_w_per_m2": 0.06,
      "notes": "Super-Earth radiogenic budget at 3.4 Gyr drives episodic mantle overturn on 1e3-1e5 yr cadence; powers cryo-volcanic resupply of SO2, H2S, H2, CO, HCl, HF and juvenile FeS/FeO at 1e15-1e18 kg per event."
    },
    {
      "name": "chemical disequilibrium",
      "magnitude_w_per_m2": 0.01,
      "notes": "Standing redox gap between atmospheric oxidants (SO3, H2SO4, OH, H2O2) and cryo-volcanically delivered reductants (H2, H2S, FeS, CO) is the operating budget for surface and brine chemistry. Intermittent but real."
    },
    {
      "name": "tidal",
      "magnitude_w_per_m2": 0.001,
      "notes": "Negligible. e=0.215 at 0.931 AU around a 0.552 Msun host yields no meaningful tidal dissipation in a rocky body of this mass. Both agents converged on this."
    }
  ],
  "cycling": {
    "present": true,
    "type": "orbital and diurnal sublimation/freeze cycle with eutectic concentration of solutes; episodic cryo-volcanic redox resetting on millennial cadence; flare-driven photochemical pulses on hours-to-days",
    "period_typical": "1.21 Earth-year orbital cycle (P = sqrt(0.931^3 / 0.552)) drives the dominant brine season; 10-hour rotation overlays diurnal forcing at e=0.215; cryo-volcanic resupply on 1e3-1e5 year cadence"
  },
  "atmospheric_evolution": "The primary CO2-H2O-SO2-N2 mixture vented from the impact-induced magma ocean has been continuously processed by M-dwarf XUV for 3.38 Gyr. SO2 photolyzes on a 1e3-1e4 year timescale into S8 haze and (via O + SO + M) into SO3 / H2SO4 aerosol; CO2 photolyzes at Lyman-alpha into CO + O; N2 is dissociated by XUV photoelectrons and scavenged into HCN through reaction with C-bearing radicals. The H2O column is largely cold-trapped (saturation vapor pressure at 195 K is ~2e-4 bar), so the nominal 0.75 bar H2O partial pressure is mostly condensed as cloud and surface frost, leaving haze particles to transit a thin water-vapor column with H2SO4 aerosol coatings that protect HCN against hydrolysis. Net result: a top-of-atmosphere haze flux of 1e8-1e10 molecules cm-2 s-1 (1e13-1e15 g/yr CHN globally) of which roughly 10 percent reaches the surface intact. Atmospheric escape post-saturation-cliff is slow but non-zero, balanced at quasi-steady state by cryo-volcanic resupply of SO2, H2, H2S, CO, HCl, and HF on millennial cadence; without that backstop the SO2 column would deplete in 1e3-1e4 years. The 0.07 N2 and 0.03 SO2 fractions are therefore not primordial but actively maintained.",
  "subsurface_chemistry": "Most subsurface chemistry on Iskel is shallow, not deep. The hydrosphere's bulk fluid layer (if present) sits between Ice VI and a deeper high-pressure ice column at 50-100 GPa above the silicate floor; ion transport across either interface is suppressed by orders of magnitude and the deep layer is effectively chemically inactive on Gyr timescales. The action is in the upper meters to kilometers: ash-laden regolith ice that hosts seasonal H2SO4 brine films, freeze-concentration pockets in the winter frost cap that stabilize HCN polymers and DAMN in glassy eutectic matrices, and transient cryo-volcanic conduits that deliver fresh forsterite, FeS, magnetite, juvenile chloride and fluoride, and reduced volatiles to the near-surface. Serpentinization runs at the chilled margins of these conduits with H2 yields of order 0.1 mol per mol Mg-olivine. Brines pooling on volcanic deposits become saturated mineral leachates within a single summer season (10-5 to 10-4 M Mg2+, Fe2+/Fe3+, H4SiO4, SO4-2), and the dissolved silicate and iron then drive homogeneous catalysis in the fluid phase rather than templating on grain surfaces. The deep ocean is a curiosity; the regolith-ice-brine interface is the planet's chemical reactor.",
  "prebiotic_potential": {
    "score_0_10": 4,
    "rationale": "Iskel has four independent prebiotic arrows working in its favor: (1) a top-of-atmosphere CHN monomer factory delivering 1e13-1e15 g/yr of HCN, HCHO, formamide, and HC3N; (2) seasonal H2SO4-H2O brines at 220-240 K with Brønsted acidity H0 ~ -10 that run the Saladino formamide-to-nucleobase pathway homogeneously at percent-level yields without needing mineral templating; (3) freeze-thaw-eutectic concentration cycling on every orbit (Levy and Miller-style) that boosts HCN-to-adenine yields by orders of magnitude over dilute-aqueous controls; (4) mineral-leachate Fe/Mg/Si/sulfate loading of the brines that supplies homogeneous Lewis-acid silicate catalysis and Fe2+/Fe3+ Fenton-adjacent radical chemistry. Against these, no environment on Iskel sustains liquid + minerals + redox + warmth simultaneously for more than 1-10 percent of the orbital cycle, surface brine fraction at peak summer is only 1-5 percent of mid-latitudes, and HCN-derived oligomers face acid hydrolysis when brines persist past the freeze-stabilization window. The world is genuinely on the prebiotic edge - real chemistry, real complexification, no obvious path to a sustained replicator-supporting reactor.",
    "limiting_factor": "intermittency - no environment sustains liquid water, minerals, redox gradient, and reaction-relevant warmth simultaneously for more than 1-10 percent of the orbital cycle; complexification stalls in the freeze phase before networks can close"
  },
  "unresolved_tensions": [
    "Prebiotic score: Solvent argued 5/10 with eutectic-cycling-as-multiplier (Levy and Miller 1998, Saladino 2017 H2SO4 pathway); Lithos held at 4/10 with intermittency-as-ceiling. Referee adopted 4/10 because the absence of any environment with all four ingredients simultaneously is a hard structural limit that the cycling argument mitigates but does not erase, and because Solvent's late push to 5 came without a rebuttal round.",
    "Haze surface-delivery efficiency: Solvent's 10^-1 of TOA flux (HCN protected by H2SO4 aerosol coating, water vapor mostly cold-trapped, hydrolysis half-life 1e9 years at 195 K) is mechanistically stronger than Lithos's 10^-1 to 10^-3 range. Referee adopted 10 percent surface delivery as the working number.",
    "Mineral catalysis vs homogeneous acid catalysis: Lithos argued mineral templating is required for nucleobase selectivity (Saladino 1 percent on TiO2/olivine vs 0.001 percent in pure formamide); Solvent argued the H2SO4-in-aqueous regime is a different chemistry where homogeneous proton activity substitutes adequately and dissolved silicate/Fe from leached ash supplies the catalytic ions in solution. Both are partially right and the brines almost certainly host both pathways in parallel; the disagreement is about which dominates the yield. Logged as unresolved because it bears on whether complex organic networks close.",
    "Whether the haze layer is itself a chemical environment (aerosol-phase reactions during hours-to-days residence) or merely a delivery vehicle. Referee logged it as an active environment because aerosol-coated grains can run HCN oligomerization in flight, but this remained underargued.",
    "Cryo-volcanic event size-frequency distribution is unconstrained, leaving the Cl, F, and reduced-S inventories in brines uncertain to a factor of 100 - this propagates into the perchlorate / sulfide / halide budget and the redox-front strength."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique satellite photograph of a frozen super-earth surface, vast pale blue-white water-ice plains streaked with sulfur-yellow and ochre stains where seasonal sulfuric-acid brines have seeped through ash-laden regolith, dark grey volcanic plume deposits radiating from low broad cryo-volcanic vents with concentric collapse rings, dirty pinkish-brown haze layer of organic tholin aerosol settling over the ice in patchy bands, faint ripples of refrozen brine flow at mid-latitudes, the small dim red-orange parent star casting low-angle warm light across the terrain, photographic, hard science consistent, no labels, no diagrams, no humans, no humanoid, not Earth species, no human anatomy
- [SURFACE] ground-level lander photograph from a dirty regolith plain on a cold super-earth, foreground of frosted grey-brown ash mixed with lemon-yellow sulfur crust and dark glassy basaltic shards, wet-looking pale amber sulfuric acid brine seeping in shallow channels between ice clods, faint orange-pink tholin haze hanging in the middle distance, the upper third of the frame dominated by a thick hazy salmon-coloured sky with the small deep-orange parent star low and dim near the horizon casting long shadows, no other moons or planets in the sky, photographic, hard science consistent, no labels, no humans, no humanoid, not Earth species, no human anatomy, no metal scaffolding, no machinery
- [MICRO] extreme macro photograph of a single centimetre-scale fragment of ash-laden water ice with a translucent film of pale yellow sulfuric-acid brine wetting its surface, fine olivine and pyroxene grains visible as dark green-black specks frozen into the ice matrix, delicate pale-yellow sulfur crystal needles efflorescing along a fracture, a thin rust-coloured iron oxide stain bleeding from a sulfide grain, soft cold lighting, shallow depth of field, photographic, hard science consistent, no labels, no humans, no humanoid, not Earth species, no human anatomy

NARRATIVE:
The two specialists arrived at Iskel from opposite ends of the same problem: Lithos read the world as a stratified water column with a 50-to-100 gigapascal ice barrier between any liquid and the silicate mantle, arguing that real chemistry could only happen at the two thin mineral interfaces - the ash-loaded surface frost and the unreachable deep silicate floor - and was driven by cryo-volcanic resupply of SO2, H2S, H2, FeS, and chloride on millennial cadence. Solvent countered that the medium itself was the reactor: a 5-bar CO2-H2O-SO2-N2 atmosphere drenched in M-dwarf XUV running a Titan-scale haze factory at 1e13 to 1e15 grams per year of CHN monomers, all raining onto seasonal sulfuric-acid brines that the H2SO4-H2O eutectic at 200 K keeps liquid above the 195 K bulk surface temperature wherever 34-degree obliquity and 0.215 eccentricity warm mid-latitude summers to 220-240 K. Both conceded substantially - Lithos accepting that atmospheric photochemistry, not volcanism, is the dominant carbon source and that the bulk hydrosphere is a passive layer beneath the action; Solvent accepting that the brines are mineral-leachate fluids backstopped by cryo-volcanic resupply of every halide and reduced volatile. They converged on an active-chemistry score of 6 and disagreed only on the prebiotic ceiling: Solvent pushing to 5 on the strength of eutectic-cycling-as-multiplier (Levy-Miller freeze concentration, Saladino acid-mediated nucleobase synthesis, dissolved-silicate pentose stabilization), Lithos holding at 4 on the grounds that no environment on Iskel ever holds liquid, minerals, redox, and warmth all at once for more than a few percent of the orbital year. The referee adopted 4. Iskel is a real, complexifying chemical world - haze, brines, leachates, redox fronts, percent-level adenine in summer pools - but its intermittency keeps it on the edge rather than over the line.
