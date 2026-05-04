LOCKED_JSON:
{
  "stage": "chemistry",
  "schema_version": 1,
  "active_chemistry_score": 3,
  "dominant_environments": [
    {
      "name": "upper-meter regolith ice mantle (radiolytic reactor)",
      "phase": "ice",
      "temperature_k": 22,
      "pressure_bar": 0.03,
      "key_reactions": [
        "CO2 ice + GCR -> CO + O(3P) + O3 + CO3 + C2O + C3O2",
        "N2 + CO ice + GCR -> CN + OCN + C2N2",
        "H released by spallation of structural OH/HAC -> HCO -> H2CO",
        "N + CHx recombination -> HCN, HNCO trapped in ice matrix"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "silicate-ice interface sliver (work-function biased layer)",
      "phase": "mineral-surface",
      "temperature_k": 22,
      "pressure_bar": 0.03,
      "key_reactions": [
        "Fe2+ olivine / CO2 ice work-function step ~1-2 eV biases interfacial radical recombination",
        "trapped electrons reduce CO -> HCO at biased interface",
        "Fe2+ -> Fe3+ slow oxidation at adsorbed-O sites under continuous GCR dosing"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "seasonal sublimation envelope (volatile cycle)",
      "phase": "gas",
      "temperature_k": 35,
      "pressure_bar": 0.03,
      "key_reactions": [
        "N2 + WD-FUV -> N + N at column maximum",
        "CO2 + WD-FUV -> CO + O in thin gas column",
        "physical sublimation/condensation transport of CO/N2/CO2 between subsolar release zones and winter pole cold traps"
      ],
      "redox_state": "oxidizing",
      "active": true
    },
    {
      "name": "deep warm-zone horizon (35-50 km, decoupled)",
      "phase": "mineral-surface",
      "temperature_k": 250,
      "pressure_bar": 8000,
      "key_reactions": [
        "slow grain-boundary dehydration of serpentine/brucite/amphibole releasing H2O vapor into pore space",
        "Fe2+ + adsorbed H2O -> Fe3O4 + H2 (slow, integrated 10^11-10^13 kg H2 in pore space)",
        "no mass exchange with surface chemistry on geologic timescales"
      ],
      "redox_state": "reducing",
      "active": true
    }
  ],
  "key_species_inventory": {
    "inorganic": [
      "CO2",
      "N2",
      "CO",
      "Ar",
      "O3",
      "CO3",
      "trapped O atoms",
      "olivine (Mg,Fe)2SiO4",
      "orthopyroxene",
      "FeS",
      "Fe3O4 magnetite",
      "Fe0 / FeNi metal fragments",
      "serpentine",
      "brucite",
      "amphibole",
      "SiC",
      "amorphous carbon",
      "MgS",
      "structural OH"
    ],
    "organic_simple": [
      "HCN",
      "HNCO",
      "OCN-",
      "H2CO",
      "C2N2",
      "C3O2",
      "C2O",
      "HCO radical (transient)"
    ],
    "organic_complex": [
      "polymerized C/N/O matrix species in ice (10^-5 to 10^-3 mole fraction)",
      "HCN oligomer traces",
      "AGB-delivered HAC mantles and PAH residues (factor-of-100 abundance uncertainty pending C/O ratio)",
      "tholin-like radiolytic residue at destruction-limited steady state"
    ]
  },
  "energy_sources": [
    {
      "name": "stellar XUV",
      "magnitude_w_per_m2": 0.023,
      "notes": "Total bolometric flux from cooling C/O white dwarf at 2.448 AU; L_WD ~10^-4 L_sun. Most output is in optical/near-UV with a small but persistent FUV tail; subsolar Teq peaks near 30-35 K at perihelion."
    },
    {
      "name": "stellar UV",
      "magnitude_w_per_m2": 0.0001,
      "notes": "FUV component of WD spectrum, sufficient to drive thin photolytic column in seasonal sublimation envelope but not to penetrate ice mantles."
    },
    {
      "name": "radiogenic",
      "magnitude_w_per_m2": 0.015,
      "notes": "Conductive heat flux at base of stagnant lid from 232Th (~55% retained at 12.18 Gyr) and 238U (~15% retained); 40K essentially gone. Sustains 200-300 K horizon at 35-50 km depth. Decoupled from surface chemistry."
    },
    {
      "name": "chemical disequilibrium",
      "magnitude_w_per_m2": 0.00001,
      "notes": "Standing 0.5-0.8 V redox potential between CO2-dominant atmosphere and Fe2+ silicate / Fe0 / FeS regolith. Kinetically inaccessible thermally; only relaxes through GCR/UV-opened transient reaction windows. Concedes lithos's thermodynamic framing while honoring solvent's kinetic objection."
    }
  ],
  "cycling": {
    "present": true,
    "type": "seasonal sublimation cycle of CO/N2/CO2 frost between summer-pole/subsolar release zones and winter-pole cold traps, with perihelion-aphelion modulation stacked on 52-degree obliquity; physically sorts and mixes radiolytically aged volatiles between hemispheres",
    "period_typical": "3.49 Earth years (one Kyrn orbit), with eccentricity e=0.257 stacking a perihelion-aphelion modulation on the obliquity-driven season"
  },
  "atmospheric_evolution": "Endogenic CO2/N2 outgassing during the main-sequence stagnant-lid epoch built a thicker atmosphere whose upper layers were progressively stripped by AGB superwind ablation and by Parker-wind-class radiation-driven loss during the late stellar evolution. The current 0.03 bar inventory is not a stable residue but a working sublimation envelope: vapor pressures of N2 and CO2 at 22 K are 10^-7 bar and 10^-30 bar respectively, so the bulk gas column is sustained by warmer subsolar/summer-pole patches reaching 30-40 K and collapses substantially onto winter-pole cold traps each orbit. Photochemistry in the thin column produces transient CO and atomic N from FUV photolysis, but most molecules spend their integrated lifetime physisorbed onto regolith grains as ice mantles where GCR radiolysis dominates. The 1% CO fraction is the accumulated radiolytic offgas of CO2 frost. Net atmospheric mass is now in slow steady decline as heavy molecules cold-trap permanently in deep polar regolith.",
  "subsurface_chemistry": "The upper meter of regolith is a radiolytic reactor: 1-50 m^2/g specific surface area gardened by micrometeorites, mantled by 10-100 monolayer films of CO2/N2/CO ice, dosed at ~10^9-10^10 Gy integrated over 7 Gyr of cold storage. Bulk-ice radiolysis dominates yielding closed-shell C/N/O products; the 1-3 nm interfacial sliver between Fe2+ silicate and condensed ice runs work-function-biased redox chemistry contributing 1-10 percent of total yield. Below the radiolytic skin the regolith is electrically and chemically dark down to ~35 km. From 35-50 km a radiogenically warmed horizon at 200-300 K runs slow grain-boundary dehydration of serpentine/brucite/amphibole and continued Fe2+ oxidation by trace adsorbed water, generating an estimated 10^11-10^13 kg of H2 trapped in deep pore space. This deep system is decoupled from the surface chemistry on geologic timescales: with a stagnant lid, no liquid hydrosphere, and only impact gardening as a deep-to-shallow pathway, the two reservoirs run in parallel without exchanging mass.",
  "prebiotic_potential": {
    "score_0_10": 0,
    "rationale": "Both agents converged on a hard zero. Kyrn produces inventory but not architecture. The molecular-ice medium at 22 K has dielectric permittivity near 2.6 (versus liquid water at 80), no hydrogen-bond network to stabilize transition states, no molecular mobility above grain-surface diffusion of physisorbed radicals, and no concentration mechanism beyond cold-trap fractionation by volatility. There is no liquid solvent anywhere on the body: water is structural OH locked in deep silicates, ammonia and methane are solid, supercritical CO2 requires 73 bar and Kyrn has 0.03 bar. Without a fluid medium the products of radiolysis cannot run autocatalytic loops, narrow oligomer-length distributions, break chiral symmetry, or assemble the network topology that distinguishes prebiotic chemistry from radiolytic soot.",
    "limiting_factor": "no liquid solvent at any depth or season; dielectric and mobility floors block network assembly even where energy and redox gradient are present"
  },
  "unresolved_tensions": [
    "Whether deep warm-zone chemistry should be folded into the 'active chemistry' score or reported as a parallel decoupled system. Solvent argued for separate reporting because the deep H2 reservoir does not exchange mass with the surface radiolytic system on geologic timescales; lithos accepted the rate retraction but wanted it counted. The locked state lists the deep horizon as a distinct active environment with cycling=none for that zone, which honors solvent's mass-balance argument while preserving lithos's deep-time chemistry framing.",
    "Whether the deep zone runs active serpentinization (lithos) or slow dehydration plus Fe2+ oxidation by adsorbed water (solvent). Solvent's argument is stronger: serpentinization is a hydration reaction requiring liquid water, that window closed at end of the magma-ocean epoch ~11.5 Gyr ago, and after that the upper mantle holds already-hydrated phases that can only devolatilize. Locked state takes solvent's position.",
    "AGB progenitor C/O ratio. C-rich superwind delivers HAC + PAH + amorphous carbon + SiC; O-rich delivers silicate + corundum + spinel + MgS. The locked formation state does not specify, and the difference shifts the regolith organic feedstock by roughly two orders of magnitude. Locked with explicit factor-of-100 uncertainty on organic_complex inventory.",
    "Net mass balance of AGB superwind deposition versus ablation. Geometry was near-grazing; small grains decelerate and deposit, large grains penetrate and ablate. Without the dust grain-size distribution the H budget and the carbon feedstock both carry wide error bars.",
    "Quantitative magnitude of work-function-biased interfacial chemistry. Both agents agree the silicate-ice work-function step (~1-2 eV) exists, that ice conductivity at 22 K is low enough for the DC potential to persist, and that the interfacial sliver runs biased radical chemistry. The contribution is bounded at 1-10% of bulk-ice yields by interfacial volume fraction; whether the bias accelerates ion-radical recombination beyond simple geometric scaling is a lab-experiment question (Fe2+ olivine / CO2 ice / keV-MeV electron secondaries at 22 K) that has not been done in the right regime.",
    "Steady-state versus integrated organic inventory. At 10^9-10^10 Gy integrated dose, complex products are destroyed by continued GCR exposure once their density exceeds a threshold. Steady-state organic_complex mole fraction is plausibly orders of magnitude lower than time-integrated yield; reported values reflect destruction-limited steady state, not raw integrated production."
  ],
  "plateau": true,
  "plateau_reason": "Kyrn is chemically active but architecturally sterile. The radiolytic surface system converges to a steady state where production of closed-shell C/N/O radicals and trace nitriles is balanced by GCR-driven destruction of accumulating complex products. The seasonal sublimation engine sorts and mixes those products between hemispheres but cannot concentrate them in a fluid medium. The deep warm-zone produces locked H2 that cannot reach the surface without a tectonic pathway the body has lacked for 11+ Gyr. There is no liquid solvent, no autocatalytic loop, no concentration mechanism beyond volatility fractionation, and no future heat source capable of melting ice or unfreezing the lid. The system is meta-stable on Gyr timescales rather than truly frozen, and a future large impactor gardening to ~10 km depth could in principle reset the chemistry, but absent that exogenous shock the world halts here: chemistry runs, biology does not."
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique view of dark grey-black iron-rich silicate plains streaked with creeping tongues of pale blue-white carbon-dioxide and nitrogen frost migrating outward from a polar cap, fine wind-sculpted ridges of ash-grey dust gardened over billions of years, scattered shallow circular depressions from ancient impacts partly filled with brighter frost, faint ochre staining where radiolytic residue colors the regolith, the entire surface uniformly dim under a tiny faint white-dwarf sun roughly one ten-thousandth solar brightness, no humans, no humanoid, not Earth species, no human anatomy, no metal scaffolding, no machinery, no electric light, no industrial equipment.
- [SURFACE] ground-level photograph of a pitch-black plain of fine iron-bearing silicate dust under an extremely faint dark-violet sky, a single tiny bluish-white pinpoint sun barely brighter than a bright star sitting low above the horizon and casting almost no shadow, scattered patches of pale carbon-dioxide frost in shallow hollows, ancient pitted regolith rocks coated with thin condensed nitrogen ice glinting faintly, the air thin and hazy with a near-vacuum chill, no humans, no humanoid, not Earth species, no human anatomy, no metal scaffolding, no machinery, no electric light, no industrial equipment.
- [MICRO] close-up macro photograph of a dark fractured silicate grain a few millimetres across mantled by a translucent crystalline carbon-dioxide ice film with embedded pale yellow and ochre stains of polymerized radiolytic residue, hairline cracks in the ice mantle catching dim ambient light, brown-black iron-oxide crust visible through gaps in the mantle, no celestial bodies in frame, no humans, no humanoid, not Earth species, no human anatomy.

NARRATIVE:
The two agents arrived at Kyrn from opposite ends of the same problem and walked toward each other under pressure. Lithos opened with the mineral substrate: a 1.45 Earth-mass body whose hit-and-run impact had exposed reduced silicate mantle and whose 7 Gyr of cold storage around a cooling carbon-oxygen white dwarf had dosed the upper meter of regolith with ~10^9-10^10 Gy of galactic cosmic ray radiolysis on grains carrying 1-50 m^2/g of catalytic surface. Solvent countered that at 22 K, condensed CO2 and N2 ice mantles every grain before any radical sees bare silicate, so the chemistry that radiolysis runs is the chemistry of molecular ice, not of olivine, and a hydrogen-starved closed-shell radical inventory (CO, O3, CO3, C2O, C3O2, trace HCN and HNCO) cannot oligomerize without a polar protic medium. Lithos retracted the Pirim-and-Krim Fischer-Tropsch rates by eight to ten orders of magnitude, accepted the ice-mantle frame, and pushed back on the deep interior: long-lived 232Th retention sustains a 200-300 K horizon at 35-50 km depth where slow dehydration generates trapped H2. Solvent accepted the deep warm zone but argued it runs dehydration and Fe2+ oxidation rather than active serpentinization, and that the deep system is mass-decoupled from the surface on geologic timescales. Both converged on a 3/10 active-chemistry score driven primarily by the seasonal sublimation engine on Kyrn's 52-degree obliquity and 0.257-eccentricity orbit, and on a hard zero for prebiotic potential: the molecular-ice medium has neither the dielectric screening, hydrogen-bond network, nor molecular mobility to assemble a replicator. They left genuine ambiguity around the AGB progenitor's C/O ratio, the net mass balance of the superwind episode, and whether the silicate-ice work-function step contributes more than its 1-10 percent volume share to interfacial chemistry. Kyrn does chemistry; Kyrn does not do biology; the plateau holds for the right reason.
