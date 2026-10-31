LOCKED_JSON:
{
  "stage": "replicators",
  "schema_version": 1,
  "emergence_occurred": true,
  "time_to_emergence_myr": 600,
  "replicator_classes": [
    {
      "name": "Frostlace",
      "chemistry_class": "peptide-like",
      "physical_description": "Pale, hair-fine cross-beta fibrils of depsipeptide (Strecker amino acids interleaved with cyanohydrin-derived hydroxy acids) lining the walls of ammonia-water eutectic veins in polar ice. In bulk they look like a faint white lace or frost-fur in the vein walls, 1-5 cm below the haze-darkened surface where UV is cut by 3-5 optical depths. Buried fibrils survive the long closed epochs between wet seasons.",
      "characteristic_size": "5-10 nm wide, 0.1-5 micron long fibrils; register domains of 30-70 stacked layers",
      "replication_mechanism": "Seeded elongation at fibril ends plus fragmentation driven by ice-lens growth and the 6.46-yr thermal wave. Fragmentation roughly once per 100 seasons gives doubling times of order 1e3 yr. Inheritance is polymorph-level (prion-strain-like, per-event fidelity about 0.999) with a weaker stacking-order register. Per-layer error is about 0.005-0.01, so short domains carry roughly 40-80 bits and sit at or just under the Eigen threshold.",
      "fidelity_regime": "lineage",
      "energy_source": "Nitrile hydration and cyanamide-type condensation of tholin hydrolysis products, UV-activated. No phosphate. Scavenged carbon from haze and stored tholin.",
      "ecological_niche": "Wet-season eutectic vein walls at the favoured pole, with buried dormant stock at the other pole and in sub-polar refugia during closed epochs.",
      "abundance": "common",
      "emerged_from": "Wet-dry ester-mediated amide formation of Strecker amino acids and cyanohydrin hydroxy acids in the polar-summer NH3-H2O eutectic layer. The first strain needs only one open season for spontaneous amyloid nucleation, not a sustained gate."
    },
    {
      "name": "Tholin Scab",
      "chemistry_class": "autocatalytic-network",
      "physical_description": "Rust-brown to near-black crusts a fraction of a millimetre to a centimetre thick, spread across the dusty polar surface ice. They are a self-sustaining HCN to diaminomaleonitrile to purine and amino-acid network. Grains lofted by wind or sublimation jets land on fresh ice and seed daughter films.",
      "characteristic_size": "mm-scale films; 0.1-1 cm thick crusts over m2 patches",
      "replication_mechanism": "Network closure with compositional heredity. A film fragment carrying the full catalytic set seeds a new film. Photo-autocatalysis runs through ferrocyanide and Ni(CN)4 electron release. Heredity is the messiest on the planet (compositional only, so limited in open-ended evolution).",
      "fidelity_regime": "cloud",
      "energy_source": "Near-UV photons (200-400 nm) captured by Fe/Ni cyanide complexes and dust metals, coupled to haze-derived nitriles.",
      "ecological_niche": "Sunlit top centimetre of the polar surface. It is the photon-capturing producer and also the UV shield for the layers below.",
      "abundance": "common",
      "emerged_from": "Haze nitrile and HCN deposition into the eutectic layer, with Fe(CN)6(4-) and Ni(CN)4(2-) photo-storage and release of CN-."
    },
    {
      "name": "Rime Cloud (Seam Ligators)",
      "chemistry_class": "hybrid-rna-peptide",
      "physical_description": "A library of amide-linked 4-6-mer blocks that cross-ligate into 20-30-unit assemblies. It sits on Frostlace fibril walls and on Prussian Lattice faces in the shielded layer under the Scab. There is no visible structure. It exists as a chemical film on the vein wall. Short hairpin parasites arise inside it.",
      "characteristic_size": "20-30 unit amide-backbone assemblies built from 4-6-mer blocks",
      "replication_mechanism": "Surface-templated block ligation on an immobilised template. Free-solution Watson-Crick denature/anneal is not available, because pH-12 NH3 eutectic melts duplexes but also deprotonates G and U analogues and erases the alphabet. Product release needs fibril fragmentation or ice-lens shear. Sigma is about 1.2-2. Junction error is 0.01-0.03, so the cloud is at the edge of the Eigen threshold. Block swapping at each ligation is recombination that weakens Muller's ratchet but spreads parasites.",
      "fidelity_regime": "cloud",
      "energy_source": "Cyanamide and nitrile-hydration condensation, fed by Scab-derived CN-, aminonitriles and formamide percolating down in summer melt.",
      "ecological_niche": "Shielded heterotroph layer 1-5 cm down under the Scab. The seasonal thermal wave (skin depth about 15 m) reaches it undamped.",
      "abundance": "rare",
      "emerged_from": "Block oligomers from HCN and Strecker chemistry in the eutectic, after a surface-templating hypothesis (about 25-30% credence) supplies selection."
    },
    {
      "name": "Prussian Lattice",
      "chemistry_class": "mineral-template",
      "physical_description": "Pale blue-grey Hofmann- and Prussian-blue-type coordination crystals of Fe(CN)6 and Ni(CN)4 frameworks on Fe-Ni dust grains. They are speckles in the Scab and vein walls. They act as templating faces for the Rime Cloud and as the Scab's photoredox partner.",
      "characteristic_size": "10-100 micron crystals on dust grains",
      "replication_mechanism": "Epitaxial stacking and defect-sequence inheritance (Cairns-Smith style). Low information content.",
      "fidelity_regime": "lineage",
      "energy_source": "Photoaquation of ferrocyanide gives about 1e-7 W/m2 at the grain layer and about 1e-10 W/m2 averaged over the surface. This also adds to the H2 budget.",
      "ecological_niche": "Dust-laden polar ice surface layer. A surface partner to the Scab and Rime Cloud, not an independent pillar.",
      "abundance": "rare",
      "emerged_from": "Cyanide complexes from Fe/Ni dust metals and CN- photo-release in the eutectic layer."
    },
    {
      "name": "Mush Cells",
      "chemistry_class": "lipid-compartmental",
      "physical_description": "Sub-micron fatty-acid-like vesicles suspended in pockets of the 2-7 km ammonia brine mush at about 220 K. They are made from nitrile-hydrolysis carboxylic acids and haze hydrocarbon chains. They are a slow reservoir and not a visible structure.",
      "characteristic_size": "0.2-2 micron vesicles",
      "replication_mechanism": "Growth by uptake and fission when brine pockets migrate along a thermal gradient and are sheared. Heredity is composition-only (Vasas-Szathmary-Santos limit) until a Frostlace or Seam set is enclosed through impact burial, on a 1e8-1e9 yr cadence.",
      "fidelity_regime": "intermediate",
      "energy_source": "Buried organics, slow nitrile hydrolysis, and CH4/H2 released from hydrate-laden plumes.",
      "ecological_niche": "NH3 brine mush in the ice lid, and the intermediate brine layer if it exists (about 50%).",
      "abundance": "rare",
      "emerged_from": "Carboxylic acids and hydrocarbons from tholin hydrolysis delivered by brine-pocket migration and impact linking (delivery fraction 0.01-0.3)."
    }
  ],
  "competitive_dynamics": "Vesk is a K-selected world punctuated by rare r-selected bursts. Fresh haze feedstock exists only during CH4 pulses (2-4% duty), and the polar eutectic gate is open 2-20% of the time, so true overlap is of order 1e-3. The long gaps are bridged by stored tholin, buried hydrolysis products and cyanide held as ferrocyanide and Ni(CN)4. Durable fibril lineages and buried short strands outcompete any turnover-dependent cloud, because a cloud that needs continuous feed cannot hold a master over a roughly 48 Myr quiet interval. The Tholin Scab supplies photon-captured feedstock and shields the layers below, and the Rime Cloud is its shielded consumer. Frostlace and the Rime Cloud form a lopsided and unclosed hypercycle. The fast leg is Seam products nucleating fibrils. The slow leg is fibril-catalysed ligation, perhaps 1e-3 times as fast at 176 K as at 298 K. Closure is likely to need Mush Cell compartments or the rare hot-tail ice VII contact (15-20%). Short hairpin parasites (Shortcut Thieves) arise inside the Rime Cloud, copying faster because they are short, and are held in check by pocket isolation. Search power is not the limit, since 4^24 sequences are sampled exhaustively in one open season across about 1e28 pockets. Amplification and retention are the limits.",
  "selection_pressures_active": [
    "Scarcity of fresh feedstock between CH4 pulses (roughly 48 Myr gaps)",
    "Pole-flip closure of the eutectic every 1e4-1e5 yr with founder bottlenecks",
    "UV damage in the top centimetre (about 0.8 lesions per nt per cycle bare), favouring burial under the Scab",
    "Seasonal freeze-thaw and 1.9x flux swing, giving fragmentation shear",
    "Ionising dose of about 1 mGy/yr during dormancy",
    "Parasite pressure from short hairpins in the block library",
    "Competition for surface templating faces on fibrils and Lattice crystals"
  ],
  "selection_pressures_emerging": [
    "Compartmentalisation to close the lopsided Frostlace-Seam hypercycle",
    "Slow decline of the dynamo and radiogenic heat reducing brine mush volume",
    "Pulse-driven CH4 and H2 shifts in haze supply as the atmosphere drifts",
    "Competition between surface-templated chemistry and Mush Cell reservoirs after impact burial",
    "Need for a phosphate or alternative condensing-agent source as nitrile feedstock ages"
  ],
  "proto_metabolism": {
    "energy_currency": "Nitrile hydration (R-CN to R-CONH2, exergonic by tens of kJ/mol) and cyanamide/carbodiimide-type condensing agents from HCN/NH3 photochemistry. No phosphate species in the inventory.",
    "carbon_source": "Scavenged from haze tholins, stored tholin and HCN. Not fixed.",
    "key_cycles": [
      "HCN -> aminonitrile -> amino acid",
      "cyanohydrin -> hydroxy acid",
      "Fe(CN)6(4-) photo-storage and release of CN-",
      "NH3-H2O eutectic melt and refreeze on a 6.46 yr cycle",
      "CH4 clathrate formation in polar winter and dissociation in polar summer"
    ]
  },
  "diversity_score_0_10": 4.0,
  "stability_score_0_10": 5.8,
  "evolvability_score_0_10": 4.0,
  "emergent_phenomena": [
    "Vertical trophic stratification: Tholin Scab as UV-capturing producer on top and a shielded Rime Cloud consumer below",
    "Two-speed system: durable Frostlace fibrils as scaffold and archive, with a conditional sloppy block library exploring on top",
    "Short hairpin parasites inside the block library, controlled by pocket isolation",
    "A lopsided and unclosed hypercycle between fibril nucleation and Seam ligation",
    "Fibrils that are lineages in shape and clouds in register over short domains",
    "Pulse-and-stock ecology: quiet dormancy over tens of Myr between CH4-driven feedstock bursts",
    "Seasonal pulsing synchronised to the 6.46 yr eutectic melt and refreeze"
  ],
  "unresolved_tensions": [
    "Time to emergence: Drift held 550 Myr and Stem 650 Myr. The referee set 600 Myr, leaning toward Stem's feed-limited first round. Emergence credence is 50-55%, so Vesk is a marginal world.",
    "Who supplies novelty: Stem favours register variation inside durable Frostlace lineages, and Drift favours the oligomer block library. The referee conceded Frostlace is the base actor with limited exploration and kept the Rime Cloud as conditional.",
    "Rime Cloud copying mechanism: solution Watson-Crick denature/anneal is 25% or less. The surface-templated alternative is 25-30% (Stem) to 35-40% (Drift) and needs a named product-release step. Sigma is 1.2-2, which keeps the cloud on the Eigen edge.",
    "Whether amyloid-templated ligation and fibril fragmentation work at 176-185 K. There is no measurement, so the hypercycle is flagged as emergent but not closed.",
    "Whether the Tholin Scab counts as a true replicator (compositional heredity only) or is habitat plus producer. It is listed as a low-evolvability autocatalytic-network class.",
    "Prussian Lattice: a bounded and speculative upside of about 1e-10 W/m2 surface-averaged, kept as a rare surface partner.",
    "Mush Cells depend on the intermediate brine layer (about 50%) and slow downward delivery (1e8-1e9 yr). They are a reservoir and an upside, not a base-case pillar.",
    "Overlap of the CH4 pulse (1-2 Myr, 2-4% duty) with the open eutectic gate is about 1e-3 of the time. Stored feedstock bridges the gap, but the feedstock budget is uncertain.",
    "No phosphorus species is in the inventory. A schreibersite-derived phosphite route is an unaccepted upside, so the base backbone is amide and depsipeptide, not phosphodiester.",
    "The hot-tail ice VII/rock contact (15-20%) is an upside only and was not accepted as a pillar by either agent."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- [MICRO] wayne barlowe speculative biology field illustration, macro photograph of a cross-section of dark grey polar ice with a hair-thin vein of glistening liquid, its walls lined with pale white lace-like fibrils that are visibly splitting at their ends as a hairline crack widens, daughter fibril tufts sprouting along the vein wall while a thin rusty-brown crust of tholin film overhead filters faint amber light, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws
- [SURFACE] ground-level photograph on a flat cold plain of dirty grey-white ice under a dim butter-orange sky with a small pale sun low on the horizon, rust-brown crusted patches of dark film creeping outward as fine grains lift off in a sublimation jet and settle on clean ice, a shallow vein of wet slush refreezing in a crack in the foreground with frost crystals growing along its edges, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws
- [MICRO] wayne barlowe alien xenobiology specimen illustration, macro photograph of blue-grey cubic crystals on a dark metallic dust grain embedded in translucent ice, fine pale amber filaments of chemical film stretching between the crystal faces and gathering into small knots as a drop of meltwater slides across the grain, rust-brown crust fragments drifting in the liquid, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws

NARRATIVE:
Drift and Stem argued over whether chemistry on Vesk, a cold and dim 1.48 g world with a 0.5 bar N2-CH4 haze, could stabilise into self-replicating systems. Drift opened with a sloppy-cloud quasispecies living in polar ammonia-water eutectic veins. Stem's Eigen-threshold arithmetic and Arrhenius penalties forced Drift to withdraw the 40-nt cloud, the PCR-thermocycler idea, the 1e3-1e5 freeze-concentration factor and the sunlit habitat. The agents converged on a vertical, two-speed ecology. A Tholin Scab on the top centimetre captures UV. Beneath it lie durable Frostlace depsipeptide fibrils with polymorph and short-register inheritance, and a conditional surface-templated block library, the Rime Cloud. Prussian Lattice crystals are a speculative surface partner, and Mush Cell vesicles in the deep brine are a slow reservoir. Stem's CH4-pulse clock argued the world is K-selected, with feedstock bursts only 2-4% of the time and lineages that sit out the quiet intervals favoured. Drift held that amplification, not search, is the limit, and that the cloud supplies novelty. The two still disagreed on who supplies novelty, on how products are released from surface templates at 176 K, on whether the Scab counts as a replicator, and on emergence timing (550 versus 650 Myr, settled at 600). The referee kept emergence true at about 50-55% credence, flagged Vesk as marginal, and did not plateau it.
