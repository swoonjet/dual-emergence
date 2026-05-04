LOCKED_JSON:
{
  "stage": "replicators",
  "schema_version": 1,
  "emergence_occurred": true,
  "time_to_emergence_myr": 125,
  "replicator_classes": [
    {
      "name": "Frostgrain",
      "chemistry_class": "hybrid-rna-peptide",
      "physical_description": "A 40-60 nucleotide RNA-like oligomer carrying a sheath of 8-12 Strecker-derived amino-acid cofactors (poly-Glu/poly-Lys-rich) bound electrostatically along its backbone. Lives in micron-scale eutectic brine veins inside polycrystalline sea ice at high and excursion-mid latitudes, and in CaCl2-eutectic pockets concentrated 10^5 to 10^6 fold by freeze-front exclusion. Each pocket holds a quasispecies cloud of roughly 10^3 to 10^4 sequence variants clustered around a GC-rich master, the master being a statistical attractor reconstructed each thaw rather than any single durable copy. Polar refugia exist as deep-ice brine inclusions that persist tens of Myr without thawing.",
      "characteristic_size": "40-60 nt master sequence, 10^3-10^4 variant cloud per pocket, 10^5-10^6 pockets globally giving 10^8-10^10 active replicating units",
      "replication_mechanism": "Non-enzymatic templated copying on imidazole- and formamide-activated 2',3'-cyclic phosphate monomers, with the bound peptide cofactor sterically excluding shorter cheater oligomers and electrostatically protecting the backbone, lowering effective per-base mismatch rate from 0.05-0.15 to 0.015-0.025. Generation = one freeze/thaw, weeks at high latitude to one Khovar-year at excursion latitudes.",
      "fidelity_regime": "cloud",
      "energy_source": "Photochemical HCN, HCHO and HNCO rained in from the upper-atmosphere haze and concentrated by eutectic exclusion; secondary supply of thioesters and short organic acids transported in from Vent RAF outflow.",
      "ecological_niche": "Eutectic brine pockets in sea ice and high-latitude land ice; mid-latitude ice during obliquity excursions; dominates wherever freeze-thaw cycling concentrates HCN-derived feedstock.",
      "abundance": "common",
      "emerged_from": "Eutectic sea-ice brine pocket chemistry crossing with Strecker amino-acid synthesis in the same concentrating brines; seeded by oligomer feedstock from Tholin Drizzle aerosol rain-out and HCN oligomerization to diaminomaleonitrile."
    },
    {
      "name": "Spire-9",
      "chemistry_class": "rna-like",
      "physical_description": "A 50-90 nucleotide RNA-like oligomer adsorbed to interlayer surfaces of selected montmorillonite and TiO2 placer grains in evaporite playa basins. Visible only as a faint biofilm-like staining on damp clay during the wet phase of the cycle; in the dry phase the lineage rides the clay surface as adsorbed polymer, surviving desiccation by intercalation. Lives in scattered patches of catalytically competent smectite (1-3 percent of clay surface meets the Ferris specification) across roughly 50-60 percent of subaerial Khovar, with continuously regenerated fresh basalt feeding new substrate as mobile-lid tectonics weather it.",
      "characteristic_size": "50-90 nt clay-templated oligomer, 10^6-10^8 copies per active basin, 10^9-10^11 active replicating units globally on 10^11-10^12 m^2 of catalytically competent surface",
      "replication_mechanism": "Ferris-class clay-surface templating on selected montmorillonite interlayers, per-base mismatch 0.008-0.012, with desiccation-driven concentration on the dry half of the cycle. One generation per wet/dry cycle, weeks to months wall-clock; lineages persist across cycles by clay adsorption.",
      "fidelity_regime": "intermediate",
      "energy_source": "Activated monomers from formamide neat-film chemistry on TiO2/clay/carbonate substrates, plus HCN-derived feedstock from photochemical rain-out into playa pools; thioester and short-organic-acid input from Vent RAF where coastal playa intersect hydrothermal outflow.",
      "ecological_niche": "Equatorial and mid-latitude evaporite playa with selected clay substrate; refugial during obliquity excursions because equatorial belts remain habitable through the full 10-55 degree tilt range.",
      "abundance": "common",
      "emerged_from": "Evaporite playa and weathered-basalt regolith chemistry, specifically Saladino formamide chemistry on TiO2/clay/carbonate plus Strecker amino-acid synthesis in concentrating brine pools."
    },
    {
      "name": "Vent RAF",
      "chemistry_class": "autocatalytic-network",
      "physical_description": "Centimetre-to-decimetre patches of catalytically interconnected greigite, mackinawite and awaruite microdomains coating the inner walls of alkaline serpentinizing chimneys and the upper few millimetres of their sub-floor permeable matrix. Looks like dark, slightly iridescent metallic crust streaked with adsorbed organic film. Each patch is a flow-driven reflexively autocatalytic network (RAF) maintained far from equilibrium by continuous fluid flux through the chimney; daughter patches budding off and re-attaching downstream inherit the parent network's catalytic-set membership (which catalysts are present and connected) even though their bulk compositional ratios regress toward fluid equilibrium.",
      "characteristic_size": "cm-to-dm-scale mineral patches with autocatalytic film, ~10^3-10^4 patches per active vent field, dozens of vent fields globally fixing ~10^9 mol C/yr",
      "replication_mechanism": "Topological (network-membership) inheritance under continuous flow per Hordijk-Steel: catalytic-set closure persists across patch fragmentation events because network membership is a topological invariant of the flow-driven reactor, not a bulk concentration property. Daughter patches catalyse the reactions that re-build the parent's network on attachment to fresh substrate.",
      "fidelity_regime": "intermediate",
      "energy_source": "Serpentinization-derived H2 (10-20 mmol/kg in vent fluid) reducing CO2 at ~0.3 V overpotential on Ni-Fe sulfide; net fixation ~10^9 mol C/yr globally as thioesters, formate and acetate.",
      "ecological_niche": "Inner walls of alkaline serpentinizing chimneys and the immediate sub-floor permeable matrix; the redox-gradient interface where deep H2/Fe2+ meets photochemical H2O2/peroxynitrite from above. Outflow plumes feed Frostgrain and Spire-9 with reduced organics.",
      "abundance": "common",
      "emerged_from": "Alkaline serpentinizing vent chimney chemistry: Roldan-style CO2 reduction on greigite, Fischer-Tropsch chemistry on awaruite, and the bulk H2 budget from harzburgite + seawater serpentinization in the upper 6 km of fractured crust."
    }
  ],
  "competitive_dynamics": "Three reactor classes coexist in a transport-coupled metapopulation rather than competing on a single resource axis. Frostgrain dominates feedstock conversion at the cold end, searching sequence space fast in 10^8-10^10 parallel cloud variants but length-bounded near 50 nt by its dance on the Eigen error threshold (mu*L ~ 0.75-1.25 against ln(sigma) ~ 1.1). Spire-9 dominates the warm subaerial end, accumulating slowly to 60-90 nt ribozyme candidates on Ferris-competent clay where mu*L stays comfortably below threshold. Vent RAF dominates the deep redox gradient as a proto-metabolic engine, fixing ~10^9 mol C/yr and exporting thioesters and short organic acids that subsidise both sequence replicators downstream. The bulk ocean is transport, not reactor. Non-specific short-oligomer cheating is present from the first cohort because the photochemical HCN conveyor seeds short sequences continuously, but specific templated parasitism (cheater oligomers exploiting Frostgrain master sequences without recruiting peptide cofactors) only crystallises in the late half of the 50-200 Myr Earth-equivalent window once master abundance makes template-template encounter outcompete master-monomer encounter. Cofactor recruitment in Frostgrain is partly a defence response to that pressure. Closed Eigen-Schuster hypercycles do not yet exist (they require stable molecular identities the cloud cannot supply), but proto-hypercycles, where one Frostgrain master's replication preferentially synthesises the peptide cofactor used by a second master, are plausible in the late window in transport-coupled pocket pairs.",
  "selection_pressures_active": [
    "Eigen error-threshold pressure on Frostgrain selecting masters that recruit peptide cofactors and stabilise GC-rich cores",
    "Freeze-thaw cycling at weeks-to-Khovar-year cadence imposing periodic dilution-concentration shocks",
    "Wet-dry cycling on playa imposing desiccation tolerance on Spire-9",
    "Non-specific short-oligomer competition for activated monomers (early-cohort cheating)",
    "Obliquity-excursion climate-belt migration on 100-Myr Laskar timescales periodically exterminating mid-latitude pockets and rewarding equatorial refugia and deep-ice refugia",
    "Eccentricity-driven 30 percent perihelion-aphelion irradiance modulation imposing seasonal-equivalent stress on every cohort",
    "Hydrothermal seawater turnover at ~200 kyr flushing Vent RAF patches and preventing long-term compositional fixation while preserving network-membership inheritance",
    "Catalyst poisoning at natural vent fluid composition (As/Sb/Hg/polysulfide) derating Vent RAF rates by an order of magnitude versus clean lab numbers",
    "Photochemical oxidant rain-out (H2O2, NOx, peroxynitrite) damaging surface-exposed sequence replicators and selecting for adsorbed or shielded variants"
  ],
  "selection_pressures_emerging": [
    "Specific templated parasitism on Frostgrain masters once master density crosses the template-encounter threshold",
    "Length-ceiling pressure on Frostgrain pushing toward proper proofreading peptides or compartmentalisation that lowers effective mu",
    "Length-ceiling pressure on Spire-9 pushing toward mineral-peptide cofactor coupling to break past 90 nt",
    "Proto-hypercycle formation between cofactor-sharing Frostgrain masters in transport-coupled pocket pairs",
    "Vertical redox gradient stability inherited from stage 2: a collapse would cull Vent RAF and starve sequence replicators of organic-acid subsidy without killing them outright",
    "Silicate-weathering CO2 drawdown of 10^13-10^14 mol C/yr slowly cooling the climate, lengthening the freeze portion of Frostgrain cycles, expanding ice-refugia, contracting playa",
    "Continued obliquity drift in the 10-55 degree band continuing to reshuffle mid-latitude habitats every ~100 Myr"
  ],
  "proto_metabolism": {
    "energy_currency": "thioesters and short organic acids generated by Vent RAF CO2 reduction; peptide-mediated electrostatic activation of 2',3'-cyclic phosphate monomers in Frostgrain; phosphoanhydride bonds not yet established as a generalised currency",
    "carbon_source": "fixed at vent fields by Vent RAF (CO2 + H2 -> formate/acetate/thioester at ~10^9 mol C/yr) and scavenged from atmospheric photochemistry (HCN, HCHO, HNCO rain-out) by Frostgrain and Spire-9",
    "key_cycles": [
      "CO2 -> formate -> acetate -> thioester on greigite/awaruite at vent walls",
      "CO + H2 -> HCHO -> glycolonitrile -> short oligomers on Fe-Ni-S surfaces",
      "HCN -> diaminomaleonitrile -> adenine precursors -> 30-mer oligomers in eutectic ice",
      "HCN + HCHO + NH3 -> Strecker amino acids -> peptide cofactors recruited by Frostgrain",
      "Fe2+ (deep) <-> Fe3+ (surface) vertical redox shuttle maintained by serpentinization below and atmospheric H2O2 rain-out above"
    ]
  },
  "diversity_score_0_10": 7,
  "stability_score_0_10": 5,
  "evolvability_score_0_10": 7,
  "emergent_phenomena": [
    "Quasispecies cloud-with-master dynamics in Frostgrain dancing on the Eigen error threshold",
    "Topological (network-membership) inheritance in Vent RAF as a category of heredity distinct from sequence inheritance and from refuted GARD-style compositional inheritance",
    "Cofactor recruitment in Frostgrain as a defence against specific templated parasitism, simultaneously raising effective fidelity and creating the architecture for proto-hypercycles",
    "Two-replicator structural niche partitioning: Frostgrain searches fast at L<=50, Spire-9 accumulates slowly to L<=90, neither can do both",
    "Polar deep-ice brine inclusions persisting tens of Myr without thawing, acting as Frostgrain refugia complementary to Spire-9's equatorial-playa refugia",
    "Transport-coupled metapopulation across vent / ice / playa / ocean reactors with the bulk ocean as conveyor rather than reactor",
    "Late-window proto-hypercycles: cross-catalytic peptide-cofactor sharing between distinct Frostgrain masters in transport-coupled pocket pairs",
    "Spatial pattern formation: greigite-mackinawite-awaruite microdomain mosaics on chimney walls inheriting their topology across patch fragmentation"
  ],
  "unresolved_tensions": [
    "Frostgrain length ceiling: at L=50, mu=0.015-0.025, sigma=3, mu*L straddles ln(sigma) ~ 1.1. Both agents agree this is the operating point; whether the cloud can extend past 50 nt without proper proofreading machinery is the load-bearing evolvability question and is deferred to the next stage.",
    "Spire-9 vs Frostgrain dominance: Drift argued Frostgrain dominates by 1-2 orders of magnitude on count; Stem argued Spire-9 reaches 10^9-10^11 units across 10^11-10^12 m^2 of catalytically competent clay, putting them within an order of magnitude. Referee scored both 'common' because Stem's planetary-surface multiplication is the better-grounded calculation and because the strategic difference (search vs accumulate) matters more than the headcount difference.",
    "Whether early non-specific short-oligomer competition counts as 'parasitism' in the Eigen-Schuster sense or only as monomer competition. Recorded as non-specific cheating in active pressures; specific templated parasitism deferred to emerging pressures.",
    "Vertical redox gradient stability inherited from stage 2 is load-bearing for Vent RAF. If the gradient collapses (Fe2+ upwelling overwhelming photochemical oxidant rain-out), Vent RAF collapses and sequence replicators lose their organic-acid subsidy but persist on photochemical HCN; this is the opposite of the 'sequence-replicators-fail-first' intuition.",
    "Time-to-emergence of 100-150 Myr wall-clock (Stem's proposal) vs Drift's earlier round 1 framing of 'simultaneous with first cohort'. Referee took Stem's number as the better-grounded estimate given the kinetic compression (5-20x Arrhenius slowdown from 275 K mean and eutectic excursions to 218 K), giving roughly 10-20 Myr Earth-equivalent for clay-templated lineage establishment.",
    "Catalyst poisoning at natural vent fluid composition: Roldan's 10^6 lab rate enhancements on clean Ni-Fe sulfide are derated by an order of magnitude on Khovar's hotter and younger fluids carrying As/Sb/Hg/polysulfide loads, but the inhibition curve is unmeasured.",
    "Whether closed Eigen-Schuster hypercycles will form within the 1.07 Gyr clock or only later. Both agents agreed proto-hypercycles plausible in the late window; closure is deferred."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique satellite photograph of a coastal evaporite playa basin on a wet super-Earth at low sun angle, showing pale ochre and grey-green clay flats fractured into polygonal mud-crack tiles, threaded with shallow brine channels glinting deep blue, where the channels meet a steaming dark basalt shoreline of an ocean under a thin tan-yellow CO2 haze. Wisps of pink-grey aerosol haze drift across the scene, casting long soft shadows, and a band of white sea-ice fringes the far coastline.
- [SURFACE] ground-level photograph from a low tripod on the edge of a frozen brine pool at high latitude, looking out across a polycrystalline ice plain shot through with networks of dark amber liquid veins between the ice grains, the small pale-yellow sun sitting low above a flat horizon under a hazy buttery sky, fine ice-crystal fog hanging close to the ground, with a near-foreground shard of clear ice showing the trapped amber brine inside.
- [MICRO] macro photograph of the inner wall of a hydrothermal chimney vent, showing a dark iridescent metallic crust of greigite and awaruite microdomains in a fine speckled mosaic of black, oily blue and brassy grey, streaked with translucent yellow-brown organic film and faint plumes of warm fluid rising past the surface, illuminated by directional cool light revealing the granular three-dimensional texture of the mineral patches.

NARRATIVE:
The agents agreed that Khovar crossed into replicator dynamics roughly 100 to 150 Myr after the chemistry stage stabilised and observed three coexisting reactor classes rather than a single protagonist. Frostgrain, an intermediate-fidelity hybrid RNA-peptide quasispecies dancing on the Eigen error threshold in eutectic brine pockets, dominates the cold high-throughput search regime; Spire-9, a clay-templated RNA-like lineage on selected montmorillonite in equatorial playa, accumulates slowly to 60-90 nucleotide ribozyme candidates and provides the durable lineage memory the cloud cannot. A third class, Vent RAF, runs CO2 reduction at 0.3 V overpotential on greigite and awaruite chimney walls and exhibits topological network-membership inheritance under continuous flow, a weaker form of heredity that survives the Vasas-Szathmary-Santos refutation of GARD-style compositional inheritance because it is governed by Hordijk-Steel network closure rather than by bulk concentration. The agents disagreed sharply at first about whether the cloud or the lineage was the unit of selection; both conceded by round two that Eigen's master-sequence formulation makes them the same object viewed at different resolutions, and that the structural niche partitioning between Frostgrain and Spire-9 is the actual story. Live tensions remain over their relative abundance, over whether short-oligomer cheating in the first cohort counts as parasitism, and over the fragility of the vertical redox gradient that Vent RAF depends on. Closed hypercycles have not yet formed, but proto-hypercycles built from cross-catalytic peptide-cofactor sharing are plausible in the late half of the window. The world has crossed into evolutionary dynamics; whether it can extend past the present length ceilings is the question the next stage will have to answer.
