LOCKED_JSON:
{
  "stage": "chemistry",
  "schema_version": 1,
  "active_chemistry_score": 6,
  "dominant_environments": [
    {
      "name": "alkaline serpentinizing vent fields",
      "phase": "liquid",
      "temperature_k": 360,
      "pressure_bar": 350,
      "key_reactions": [
        "Fe2SiO4 + H2O -> serpentine + magnetite + H2",
        "CO2 + 4 H2 -> CH4 + 2 H2O on Fe-Ni-S",
        "CO + H2 -> HCOOH, CH3OH, CH3COOH (FTT, percent-level functionalized C)",
        "H2 + CO + RSH -> CH3-S-CO-CH3 thioester precursors on FeS"
      ],
      "redox_state": "reducing",
      "active": true
    },
    {
      "name": "buffered surface ocean integrating column",
      "phase": "liquid",
      "temperature_k": 305,
      "pressure_bar": 2.5,
      "key_reactions": [
        "HCN + HCHO -> HOCH2CN (glycolonitrile) at k ~1e-1 M^-1 s^-1",
        "HCN + RCHO + NH3 -> alpha-aminonitrile (Strecker)",
        "Fe2+ + 6 CN- -> [Fe(CN)6]4- ferrocyanide deposition at grain interfaces",
        "HNCO + H2O -> NH4+ + CO2 / HCN tautomerization"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "polar winter eutectic + grain-surface dehydration zones",
      "phase": "ice",
      "temperature_k": 200,
      "pressure_bar": 2.5,
      "key_reactions": [
        "eutectic exclusion concentrates HCN, HCHO, formamide 100-1000x in residual liquid",
        "near-NEAT formamide on TiO2/FeS/montmorillonite -> adenine, guanine, cytosine, uracil (Saladino)",
        "HCN tetramerization -> diaminomaleonitrile -> adenine on montmorillonite (Ferris, 1e2-1e4x rate vs solution)",
        "freeze-concentrated CN- + Fe2+ -> ferrocyanide salts"
      ],
      "redox_state": "neutral",
      "active": true
    },
    {
      "name": "stratospheric photochemical layer",
      "phase": "gas",
      "temperature_k": 200,
      "pressure_bar": 0.001,
      "key_reactions": [
        "CO2 + hv -> CO + O at z>50 km",
        "H2O + hv -> OH + H (Lyman-alpha dominant where H2O overlaps)",
        "N2 + hv -> 2 N(2D); N(2D) + H2O -> NH + OH",
        "NH + CO -> HNCO; downstream HCN tautomer; rains out to ocean"
      ],
      "redox_state": "oxidizing",
      "active": true
    },
    {
      "name": "deep pore-fluid network (feedstock amplifier, not complexifier)",
      "phase": "liquid",
      "temperature_k": 500,
      "pressure_bar": 2000,
      "key_reactions": [
        "continuous serpentinization of fresh fayalite-rich peridotite producing 5-30 mmol/kg dissolved H2",
        "reductive C fixation to formate, acetate, methanol, methanethiol",
        "retro-Strecker, retro-aldol, decarboxylation of any imported complex organics (hydrolysis regime)"
      ],
      "redox_state": "reducing",
      "active": true
    }
  ],
  "key_species_inventory": {
    "inorganic": ["CO2", "N2", "H2O", "Ar", "H2", "CO", "NH3", "H2S", "SO2", "Fe2+", "Fe3O4 (magnetite)", "FeS (pyrrhotite/troilite)", "FeS2 (pyrite)", "olivine (fayalite-enriched)", "orthopyroxene", "clinopyroxene", "serpentine", "brucite", "montmorillonite", "TiO2 (rutile)", "carbonate", "NaCl", "MgCl2", "[Fe(CN)6]4-", "HCO3-", "CN-", "OH", "H2O2"],
    "organic_simple": ["CH4", "HCOOH (formate)", "CH3OH", "CH3COOH (acetate)", "HCHO (formaldehyde)", "HCN", "HNCO", "HOCH2CN (glycolonitrile)", "HCONH2 (formamide)", "CH3SH (methanethiol)", "alpha-aminonitriles", "glycine", "C2-C6 alkanes/alkenes/short alcohols"],
    "organic_complex": ["HCN polymers / diaminomaleonitrile", "adenine", "guanine", "cytosine", "uracil (eutectic-locus only)", "ferrocyanide salt deposits", "thioester precursors on FeS", "formaldehyde oligomers (formose-type, transient)"]
  },
  "energy_sources": [
    {
      "name": "stellar UV",
      "magnitude_w_per_m2": 30,
      "notes": "Bolometric ~1280 W/m^2 TOA at 1.078 AU around 0.939 Msun G star; UV<200 nm absorbed by CO2 in stratosphere, drives CO2/H2O/N2 photolysis at z>50 km. Surface UV negligible under 2.5 bar column."
    },
    {
      "name": "stellar XUV",
      "magnitude_w_per_m2": 0.0005,
      "notes": "G star at 6.74 Gyr post-peak; ~1-5 erg cm^-2 s^-1 at 1.08 AU. Drives Hunten-limited H2 escape ~1e10 cm^-2 s^-1, photolyzes water column above cold trap. 1.2x Earth dynamo retains atmosphere effectively."
    },
    {
      "name": "radiogenic",
      "magnitude_w_per_m2": 0.4,
      "notes": "~230 TW global (Earth scaled by mass and elevated inventory). Drives mantle convection, episodic 500 Myr overturn, and locally concentrated hydrothermal flux at vents."
    },
    {
      "name": "hydrothermal",
      "magnitude_w_per_m2": 50,
      "notes": "30-50 TW globally during overturn pulses, concentrated at fresh ridges. Higher gravity (2.31 g) drives deeper pore-fluid circulation than Earth's; brittle-ductile transition ~25 km. Lost-City-analog vents at pH 10-11.5 with 5-30 mmol/kg dissolved H2 (elevated above Earth due to fayalite enrichment)."
    },
    {
      "name": "chemical disequilibrium",
      "magnitude_w_per_m2": 5,
      "notes": "CO2-rich ocean (70-80 mmol/kg [CO2(aq)]) against Fe2+-bearing fayalite-enriched peridotite. Cross-locus: photochemical oxidized stream (HCN, HCHO, OH) meets vent reductive stream (H2, CH4, formate) in the buffered ocean column. The dominant prebiotic free-energy reservoir."
    },
    {
      "name": "tidal",
      "magnitude_w_per_m2": 0.001,
      "notes": "Negligible. e=0.031, no moon noted."
    },
    {
      "name": "impact-driven",
      "magnitude_w_per_m2": 0,
      "notes": "Late veneer is buried at 6.74 Gyr; not active."
    }
  ],
  "cycling": {
    "present": true,
    "type": "Multi-scale cycling: 11 h diurnal photochemical column variation; seasonal high-latitude eutectic freeze/thaw at 30 deg axial tilt (NaCl-H2O eutectic 252 K, MgCl2-H2O 240 K, formamide-H2O 217 K all reachable in polar winter at T_eq=240 K); evaporative pond wet/dry cycles at low-latitude margins of fragmented seas; 500 Myr episodic tectonic overturn refreshes catalyst bed and ultramafic surface area.",
    "period_typical": "11 h (diurnal), 1 orbital year (seasonal eutectic), ~500 Myr (tectonic catalyst-bed refresh)"
  },
  "atmospheric_evolution": "Front-loaded by magma-ocean degassing during the terminal-impact rock-vapor phase; partially offset by 6.7 Gyr of silicate weathering and crustal carbonate sequestration, settling near 2.5 bar with CO2 dominant (88%), N2 secondary (11%), H2O at saturation-limited 0.8%, Ar trace. Stratospheric photolysis maintains a steady CO mixing ratio of 1e-5 to 1e-4 and produces a HOx/NOx radical pool that drives a methane-free HCN flux of 1e7-1e9 molecules cm^-2 s^-1 (converged value), with magnitude pinned to homopause [H2] ~1e-4 set by serpentinization H2 outgassing balanced against Hunten-limited escape at ~1e10 cm^-2 s^-1. The silicate-carbonate thermostat is rate-limited by the WMF 1.2e-3 water budget rather than by CO2 supply, so the 2.5 bar CO2 atmosphere is stable on Gyr timescales. The 1.2x Earth magnetic field protects the atmosphere from G-star XUV at this post-peak stellar age.",
  "subsurface_chemistry": "Pore fluid down to ~25 km brittle-ductile transition at 5% porosity integrates to ~1e19 kg of water in continuous mineral contact across 305-800 K — comparable to or larger than the fragmented surface ocean inventory. Fayalite-enriched peridotite serpentinizes more reductively than Earth's pyrolite (Mg# ~80-82 vs 89-90), releasing 5-30 mmol/kg dissolved H2 and producing a brucite + serpentine + magnetite assemblage that buffers fluid pH to 10-11.5. At 400-600 K depth this is a feedstock amplifier — net production of H2, CH4, formate, acetate, methanol, methanethiol, ammonia exported upward to cooler interfaces — but hydrolysis kinetics destroy any complex organics drifting downward in seconds to minutes. A potential warm-shallow-aquifer locus (320-380 K, 1-3 km depth) where residence times are long, hydrolysis is slow, and mineral catalysis runs remains under-analyzed. The chemistry credit at depth is the catalyst bed (~1e11-1e12 m^2 of fresh ultramafic surface per m^2 of crustal column), resupplied each 500 Myr overturn.",
  "prebiotic_potential": {
    "score_0_10": 5,
    "rationale": "Karn has every input the modern prebiotic literature asks for: a multi-source coupled energy budget (radiogenic-driven hydrothermal + stellar UV/XUV photochemistry + chemical disequilibrium across atmosphere/ocean/crust); a four-locus reactor architecture (vent fields running reductive C fixation and FTT; buffered ocean integrating Strecker, glycolonitrile and ferrocyanide chemistry at sub-uM to low-uM CN-; polar winter eutectic zones running Saladino formamide-on-mineral nucleobase synthesis seasonally; pore-fluid network amplifying feedstock); and genuine multi-scale cycling (diurnal photochemistry, seasonal eutectic freeze/thaw, evaporative wet/dry, 500 Myr tectonic refresh). The fayalite-enriched mantle biases the organic product distribution measurably reducing — accelerating Russell/Waechtershaeuser thioester and acetyl-CoA-analog pathways and suppressing Sutherland-style cyanosulfidic photoredox by collapsing Cu2+/Cu+ cycling. The throttle is the WMF 1.2e-3 distributed-water budget, which gives many parallel small reactors (pore fluid + seasonal brines + small standing oceans + evaporative ponds) but no integrating reservoir to select a single dominant network across the planet, and a 305 K bulk-ocean hydrolysis baseline that resets the medium between 500 Myr overturns. Feedstock production is robust; whether any single locus climbs from feedstock through autocatalysis to replicators is genuinely uncertain but not foreclosed.",
    "limiting_factor": "Fragmented water budget (WMF 1.2e-3) prevents planet-scale aqueous selection, and 305 K ocean hydrolysis combined with 500 Myr overturn reset throttles sustained autocatalytic emergence at any single locus. Energy, catalysts, feedstock, and cycling are all present; selection across reactors is the bottleneck."
  },
  "unresolved_tensions": [
    "Sign of the reducing bias for autocatalysis: Solvent leans mildly favorable (Russell/Waechtershaeuser thioester networks are prebiotically credible without ribose); Lithos did not commit. The mantle composition propagates measurably reducing through the network in either case.",
    "Pore fluid as fourth complexification reactor (Lithos) versus feedstock amplifier only (Solvent). Both agree on volume (~1e19 kg) and on planetary connectedness; they disagree on whether selection of autocatalytic networks runs at 400-600 K depth or only at the cooler upper interfaces. Hydrolysis kinetics favor Solvent's framing; chromatographic-selection-on-mineral-assemblages framing favors Lithos's. A warm-shallow-aquifer envelope (320-380 K, 1-3 km depth) is the geometry that could split the difference and was not analyzed by either side.",
    "HCN deposition flux pinned to homopause [H2], itself pinned to serpentinization H2 outgassing flux from ocean and Hunten-limited escape. Converged on 1e7-1e9 cm^-2 s^-1 assuming homopause [H2] ~1e-4; if true outgassing flux is lower, the network slows by an order of magnitude and feedstock CN- in the ocean drops to 0.01-1 uM. Single ill-constrained parameter doing load-bearing work in the score.",
    "Whether the 500 Myr surface renewal cadence is net favorable (catalyst-bed refresh and mineral inventory reseeded) or net unfavorable (hydrolysis and burial reset the medium between overturns and prevent the 1e6-1e8 yr sustained-network durations autocatalytic emergence plausibly requires). Both effects are real; their balance was not computed.",
    "Whether climb-to-replicator emergence happens in any parallel local reactor on Gyr timescales (Solvent: plausibly yes) or whether the WMF fragmentation forecloses it (Lithos: would not bet on it, would not call it dead). Score reflects the uncertainty rather than resolving it."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique photograph of a fragmented dark basaltic coastline meeting a small inland sea, the water rust-tinted from dissolved ferrous iron, white salt evaporite rings around shrinking pond margins, faint pale carbonate-mineral plumes drifting from low conical mounds at the shore, thin dust-laden CO2-rich haze softening the horizon, polar latitudes in the upper frame showing white-grey winter frost mottling on dark serpentinite ridges, low warm-yellow sun glancing across the terrain. Photographic, satellite imagery aesthetic, high dynamic range, no labels, no text.
- [SURFACE] ground-level photograph at the edge of a small alkaline pool on dark green-black serpentinite bedrock, pale chimney structures of porous carbonate-brucite rising 1-2 meters from the shallow water with faint shimmer of warm fluid emerging at their bases, fine rust-coloured iron precipitate staining cracks in the surrounding rock, sky filling the upper third in a thick pale-amber haze under 2.5 bar of CO2 atmosphere with a small bright sun low above the horizon, scattered patches of white salt crust on cooler ground, no other celestial bodies in the sky, photographic, lander-camera realism, no humans, no humanoid, no machinery.
- [MICRO] macro photograph of a single dark fayalite-rich mineral grain about two centimeters across, its pitted surface coated in a thin glassy film of clear residual liquid that has frozen at the edges into delicate pale formamide-water eutectic crystals, faint yellow ferrocyanide salt staining at one corner, fine reddish iron-oxide dusting in the deeper pits, sharp focus and shallow depth of field under cold even daylight, scientific specimen photography, no text, no labels.

NARRATIVE:
Two planetary chemists studied Karn — a 5.9-Earth-mass iron-rich super-Earth with a 2.5 bar CO2 atmosphere, a 305 K surface, and a distributed 0.12% water budget — and found a world that runs real prebiotic chemistry across multiple coupled venues without obviously climbing to life. Lithos argued from the rocks: a fayalite-enriched mantle exposed by 500-Myr episodic overturn delivers fresh ultramafic catalyst surface to deep alkaline serpentinizing fluids, raising vent pH to 10-11.5 and dissolved H2 to 5-30 mmol/kg, and biasing the entire organic product distribution measurably reducing toward the Russell-Waechtershaeuser thioester and acetate pathways. Solvent argued from the medium: stratospheric photolysis of CO2/N2/H2O delivers HCN at 10^7-10^9 molecules per square centimeter per second to a buffered ocean where Strecker and glycolonitrile chemistry run in solution, while seasonal polar-winter eutectics at the 30-degree axial tilt cross the formamide-water eutectic at 217 K and concentrate near-NEAT formamide against TiO2, FeS and montmorillonite grains, running Saladino's nucleobase synthesis in pulses each year. They converged on a four-locus architecture — vents, ocean column, polar eutectics, and a 10^19 kg pore-fluid network at depth that amplifies feedstock but hydrolyzes anything complex — and on a 6/10 active-chemistry score throttled at 5/10 prebiotic potential by the fragmented water budget, with no single integrating reservoir to select a dominant autocatalytic network. The unresolved tensions they leave behind are the sign of the reducing bias for autocatalysis, whether a warm-shallow-aquifer envelope at 320-380 K could host sustained networks neither of them analyzed, and a single ill-constrained homopause-H2 mixing ratio that determines whether the HCN-fed cyanide chemistry runs at full strength or an order of magnitude slower.
