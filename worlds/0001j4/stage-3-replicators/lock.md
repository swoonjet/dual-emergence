LOCKED_JSON:
{
  "stage": "replicators",
  "schema_version": 1,
  "emergence_occurred": true,
  "time_to_emergence_myr": 75,
  "replicator_classes": [
    {
      "name": "Salt-Cloud",
      "chemistry_class": "alien (HCN-polymer / formamide-derived heteropolymer quasispecies, sulfate-charge-balanced, silicate-stabilized)",
      "physical_description": "A diffuse population of 25-60-monomer purine-biased HCN/formamide heteropolymers suspended in seasonal sulfuric-acid brine films across mid-latitude ash-loaded regolith ice. Chains are charge-balanced by SO4-2 counterions and stabilized against acid hydrolysis by orthosilicic-acid complexation of pentose-like intermediates (Lambert chemistry). The cloud is invisible to the eye but loads brine puddles to 1e14-1e15 polymer copies per cubic meter at peak summer; visually the puddles read as faintly ochre-tinted meltwater on grey ash. The cloud has no master sequence in the strict sense; it is a moving distribution on a degenerate neutral network of catalytically-competent HCN-polymer sequences.",
      "characteristic_size": "25-60 monomer oligomer cloud at 1e14-1e15 copies/m^3 brine; sequence-space radius spans 1e3-1e6 sequences within Hamming-2 of any local consensus",
      "replication_mechanism": "Template-directed Mg2+/Fe2+/H4SiO4 Lewis-acid catalyzed condensation of haze-rain-supplied HCN, HCHO, formamide, HC3N monomers in the brine fluid phase; per-step error rate epsilon ~ 0.03; selective superiority operates at the neutral-network level (sigma_neighborhood ~ 10-15) rather than on a single master sequence",
      "fidelity_regime": "cloud",
      "energy_source": "redox couples between haze-delivered oxidants (SO3, H2SO4, OH, H2O2) and cryo-volcanic reductants (H2, H2S, FeS, CO) dissolved into the brine; haze CHN monomers are simultaneously the feedstock and the energy substrate",
      "ecological_niche": "summer mid-latitude H2SO4 brine films at 220-240 K on ash-loaded regolith ice; active during the ~1-5 percent of the orbital cycle when liquid brine is present",
      "abundance": "dominant",
      "emerged_from": "haze-delivered HCN/HCHO/formamide/HC3N rain (1e13-1e15 g/yr global) condensed into seasonal H2SO4 brine films loaded with mineral leachate (Mg2+, Fe2+/Fe3+, H4SiO4, SO4-2) from forsterite/pyroxene ash"
    },
    {
      "name": "Chert-stitch",
      "chemistry_class": "mineral-template",
      "physical_description": "Short (18-35 monomer) purine-biased HCN/formamide oligomers physisorbed onto the basal {110} faces of fresh forsterite ash grains exuded by cryo-volcanic injection sites. They form barely-visible faint amber smears on otherwise glassy olivine grain surfaces, concentrated where summer brine has receded and left a thin acid-leached rim. Each grain reads as a pinhead of catalytic real estate; collectively, fresh ash deposits run a planet-wide thin film of templated polymer at ~1e9 copies per square meter of grain surface per orbital cycle. Chert-stitch is the planet's information-bearing class: where Salt-Cloud explores, Chert-stitch records.",
      "characteristic_size": "18-35 nt-equivalent oligomer; ~1e9 copies per m^2 fresh forsterite per orbital cycle; lineage lifetime 1e4-1e5 generations",
      "replication_mechanism": "Surface-templated condensation on forsterite {110} basal faces with kinetic discrimination giving epsilon ~ 0.02-0.04 (Ferris-class clay/oxide selectivity); generation paced by brine availability at one copy per several orbital cycles",
      "fidelity_regime": "lineage",
      "energy_source": "monomer rain plus mineral-leachate redox; activated nucleotide-analogue formation driven by H2SO4 brine pH and Fenton-like Fe-cycling at the grain interface",
      "ecological_niche": "freshly-exuded forsterite ash grains within recently active cryo-volcanic deposits and their windblown aprons, wetted by the late-summer brine season",
      "abundance": "common",
      "emerged_from": "Saladino-pathway nucleobase-analogue condensation in H2SO4 brine biased toward selective deposition on fresh olivine surfaces (per the Saladino TiO2/olivine selectivity gap of ~3 orders of magnitude over bulk-formamide chemistry)"
    },
    {
      "name": "Frost-thread",
      "chemistry_class": "alien (eutectic-glass-stabilized heteropolymer lineage with cross-templating local cloud structure)",
      "physical_description": "25-60 monomer HCN/formamide heteropolymers immobilized in glassy eutectic intergranular brine veins of the winter frost cap. The veins are micron-scale dark threads running through bulk water-ice grains at 195 K, glassy-amber where polymer load is heavy, otherwise nearly clear. Within each vein the polymer population is locally cloud-like (multiple sequences cross-template), but the matrix-immobilization of mismatched intermediates raises effective fidelity to epsilon ~ 0.01 and supports L ~ 100 monomer lineages. Frost-thread is the seasonal archive: the population that the brine reactor re-seeds from each spring.",
      "characteristic_size": "25-60 monomer polymers in micron-thick brine veins; effective lineage L ~ 100; lineage lifetime 1e6 orbital cycles when the matrix is undisturbed",
      "replication_mechanism": "Cross-templating non-enzymatic extension within glassy eutectic veins (Trinks-Schroder-Biebricher-class freeze-template kinetics); slow grain-boundary proton diffusion supports activation; one generation per orbital cycle",
      "fidelity_regime": "lineage",
      "energy_source": "stored monomer pools concentrated by freeze-exclusion plus radiolytic H2O2/OH from XUV penetration of the surface skin",
      "ecological_niche": "winter polar and high-latitude frost cap eutectic vein networks; quiescent for most of the orbital cycle, active during freeze-down and spring melt fronts",
      "abundance": "common",
      "emerged_from": "freeze-exclusion concentration of summer Salt-Cloud and Chert-stitch products into intergranular brine veins, where glassy immobilization stabilizes longer polymers than the bulk acid brine can support"
    },
    {
      "name": "Ashlace",
      "chemistry_class": "autocatalytic-network",
      "physical_description": "Reflexively-autocatalytic-and-food-generated (RAF) reaction sets riding on H2SO4-jacketed tholin aerosol grains drifting through the photochemical haze layer at 150 K and 0.01 bar. Each grain is a sub-micron amber bead carrying an 8-15 reaction catalytic graph that runs HCN + HC3N -> DAMN -> nucleobase-precursor and cofactor-mimic condensations during a hours-to-days residence before sedimentation. Ashlace replicates by grain fission during sedimentation, with daughters inheriting the graph topology when catalyst stoichiometry permits. It does not template a sequence; it propagates a network shape.",
      "characteristic_size": "0.1-1 micron aerosol grain carrying 8-15 reaction RAF; lineage lifetime 1e2-1e3 fissions",
      "replication_mechanism": "Grain fission during atmospheric sedimentation with inheritance of RAF graph topology; per-fission closure preservation 60-90 percent depending on critical-catalyst copy number (Hordijk-Steel closure inheritance modulated by stochastic partitioning)",
      "fidelity_regime": "intermediate",
      "energy_source": "stellar UV/XUV photons driving photolysis of CO2, SO2, N2 and continuous monomer regeneration in the aerosol coat; flare excursions are episodic energy spikes that both feed and prune the population",
      "ecological_niche": "upper-atmosphere photochemical haze layer between cloud tops and the top of the SO2/H2SO4 column; couples downward to Salt-Cloud via sedimentation",
      "abundance": "rare",
      "emerged_from": "tholin haze aerosol grains coated with H2SO4 that protect HCN oligomerization in flight, allowing closure-set catalytic graphs to assemble during multi-day residence"
    },
    {
      "name": "Cheat-snip",
      "chemistry_class": "alien (short HCN-polymer parasite, sub-catalytic length)",
      "physical_description": "10-15 monomer fragments that template-bind to Salt-Cloud and Chert-stitch catalysts without contributing back to the catalytic closure. Indistinguishable from Salt-Cloud by sight; revealed only by population-level kinetics where catalyst utilization runs ahead of polymer extension. By 1 Myr after Salt-Cloud emergence, every well-mixed brine pool carries a cheater layer; by 10 Myr, Chert-stitch grain populations carry their own surface-bound parasites that bind to forsterite-templated polymerization sites without extending past 12-mer.",
      "characteristic_size": "10-15 monomer fragments at 1e-2 to 1e-1 of host concentration",
      "replication_mechanism": "Catalyst-hijack: short fragments bind host catalyst, are extended only enough to release, recycle host machinery without contributing to closure; freeze cycle purges them (eutectic concentration favors slower-but-faithful long-template extension)",
      "fidelity_regime": "cloud",
      "energy_source": "parasitism on Salt-Cloud and Chert-stitch monomer activation",
      "ecological_niche": "every brine pool and ash deposit hosting Salt-Cloud or Chert-stitch; suppressed but not eliminated by the freeze season",
      "abundance": "common",
      "emerged_from": "Lincoln-Joyce universal cheater emergence within 1e5 generations of any cross-replicating catalytic system"
    }
  ],
  "competitive_dynamics": "The four primary classes form a single coupled system rather than independent niches. Salt-Cloud and Ashlace compete head-on for haze-rain monomers (HCN, HCHO, formamide, HC3N at 1e13-1e15 g/yr globally), partitioned spatially: Ashlace skims the flux during atmospheric residence while Salt-Cloud captures whatever sediments into brine. Within Salt-Cloud, Cheat-snip parasites emerge inside the first 1e5 generations and stabilize at 1-10 percent of host abundance, kept in check by freeze-cycle purging that favors slower faithful extension over fast promiscuous oligomerization. Chert-stitch and Salt-Cloud are coupled rather than competitive: brine-cloud variants adsorb onto fresh forsterite at ~1e8-1e10 events per orbital cycle planet-wide, of which a much smaller fraction initiate stable templated lineages. The information topology is asymmetric - Salt-Cloud is the variant generator, Chert-stitch is the integrator that selects on specific catalytic phenotypes the cloud cannot preserve. Frost-thread is the cross-seasonal archive into which both feed during freeze-down and from which both re-seed in spring. Ashlace couples downward via sedimentation but does not feed information back upward. Early kernels of a hypercycle (three or four mutually-templating Chert-stitch lineages on adjacent grain micro-environments) appear by 200-500 Myr and are the closest thing on Iskel to ecological cooperation.",
  "selection_pressures_active": [
    "freeze-thaw bottleneck-and-bloom on the 1.21-yr orbital cycle - selects for survival across glass-transition immobilization and re-mobilization",
    "acid hydrolysis under H2SO4 brine (H0 ~ -10) - caps brine-phase polymer length and selects for sulfate/silicate-protected backbones",
    "M-dwarf flare UV pulses on hours-to-days cadence - sterilize the haze layer and select for deep-frost refuge",
    "cryo-volcanic redox shocks on 1e3-1e5 yr cadence - kill >=90 percent of grain-bound populations per event and select for fast resettlement",
    "Cheat-snip parasitism - selects for compartmentalization and for catalysts that resist hijack",
    "monomer-rain limitation during the 95-99 percent of orbit when brines are absent - selects for dormancy-tolerant polymer chemistry",
    "competition between high-throughput cloud regeneration and high-fidelity surface templating for the same monomer pool"
  ],
  "selection_pressures_emerging": [
    "secular cooling of the M-dwarf and Iskel's atmospheric column - shrinking brine season, narrowing the duty cycle for active chemistry",
    "exhaustion of fresh forsterite surfaces in regions between cryo-volcanic events - selecting for grain-mobility or for non-mineral templating",
    "Cheat-snip co-evolution toward longer parasites that approach catalytic competence themselves - blurring the host/parasite distinction",
    "compartmentalization pressure - any vesicle-like enclosure of Salt-Cloud variants would gain a large fitness advantage by excluding parasites; no obvious lipid pathway is currently active",
    "alphabet exhaustion - with only ~4 productive monomer types, the system is approaching the limit of what its chemistry can encode without recruiting new functional groups"
  ],
  "proto_metabolism": {
    "energy_currency": "redox gradient between haze-derived oxidants (H2SO4, SO3, H2O2, OH) and cryo-volcanic reductants (H2, H2S, FeS, CO), transduced through Fe2+/Fe3+ cycling and HCN-polymer-bound thiol/sulfide pairs in the brine; no phosphoanhydride or thioester analogue has stabilized as a universal carrier",
    "carbon_source": "scavenged from atmospheric photochemical haze rain (HCN, HCHO, formamide, HC3N); no autotrophic CO2-fixation pathway; the entire system is heterotrophic on a slowly-depleting top-of-atmosphere monomer budget",
    "key_cycles": [
      "atmospheric CO2/SO2 -> haze CHN monomers -> brine polymer pool -> hydrolyzed back to small organics -> partial atmospheric re-volatilization on freeze-thaw",
      "Fe2+ <-> Fe3+ Fenton-adjacent radical cycling between brine and grain interface",
      "SO2 / H2S / S8 / SO4-2 disproportionation between cryo-volcanic vents and haze fallout",
      "HCN -> DAMN -> adenine/guanine analogue closure within Ashlace RAFs and Salt-Cloud brines",
      "freeze-exclusion concentration / spring re-dilution of all brine solutes on the 1.21-yr orbital cycle"
    ]
  },
  "diversity_score_0_10": 6,
  "stability_score_0_10": 6,
  "evolvability_score_0_10": 6,
  "emergent_phenomena": [
    "asymmetric two-compartment evolution: a high-throughput brine cloud generates variance which is integrated by low-throughput mineral-templated lineages, in close analogue to Eigen's original two-compartment hypercycle proposal",
    "Lincoln-Joyce universal cheater emergence at <=1 Myr post-replication, producing layered host/parasite populations in every active environment",
    "RAF graph-topology inheritance as a non-sequence form of replication on tholin aerosol grains - heritable network shape rather than heritable string",
    "freeze-cycle parasite purging: eutectic concentration kinetically favors faithful long-template extension over short cheater oligomerization, giving the orbital metronome a built-in immune function",
    "early hypercycle kernels of 3-4 mutually-templating Chert-stitch lineages on adjacent grain micro-environments by 200-500 Myr",
    "vertical coupling of haze-layer Ashlace -> brine-layer Salt-Cloud -> grain-layer Chert-stitch -> frost-cap Frost-thread as a single planet-wide information cascade gated by the orbital cycle",
    "plateau-adjacency: the system is genuinely alive in the operational sense (information preserved across generations, competition for feedstock, parasites, proto-cooperation) but shows no path to recruit a wider monomer alphabet within Iskel's remaining stellar lifetime"
  ],
  "unresolved_tensions": [
    "Whether sigma_neighborhood preservation in Salt-Cloud counts as inheritance. Drift argued yes - neutral-network membership is a selectable, heritable property at the population level. Stem argued no - preserving 'is in the catalytic neighborhood' without preserving specific activity is exploration, not selection, because Hayden-Lehman and Jimenez et al. show catalytic rate varies by 3-30x across a Hamming-2 neighborhood. Referee adopted Stem's framing (Salt-Cloud is cloud/chemistry-with-coupling, Chert-stitch and Frost-thread carry the lineage signal) because Stem's correction of the Eigen-formula master fraction (22 percent at sigma=10, epsilon=0.03, L=40) is mechanically decisive and Drift's 60-75 percent figure required redefining 'phenotype carrier' away from specific activity.",
    "Whether cloud-to-lineage information transfer is symmetric two-compartment (Drift) or lineage-dominated (Stem). Referee adopted asymmetric per Eigen's original construction: cloud generates variance, lineage integrates and selects. Drift's brine-volume/grain-surface throughput argument is correct on raw count but wrong on information flow.",
    "Ashlace lineage lifetime. Stem derived 1e2-1e3 fissions from catalyst-stoichiometry partitioning math (n>=10 per critical catalyst required for 85-95 percent closure fidelity). Drift implied longer from a pure Hordijk-Steel topology argument. Referee adopted Stem's 1e2-1e3 fissions as the working number because it is the only quantitatively grounded estimate; both agents agreed grain size and catalyst copy number are unconstrained.",
    "Whether mineral templating is required for primary inheritance (Stem) or runs in parallel with homogeneous Lewis-acid catalysis (Drift). Both conceded 'in parallel' is correct framing - grain interface produces selectively while brine produces in volume.",
    "Final scoring spread. Drift landed at 7/5/7 (diversity/stability/evolvability), Stem at 6/6/6. Referee adopted 6/6/6 because Stem's correction of the sigma_neighborhood interpretation was decisive and the four-class coupling raises stability above pure cloud turnover but caps evolvability where cloud variance is not consolidated into specific phenotypes.",
    "Long-horizon plateau-adjacency. Both agents implicitly agreed Iskel is unlikely to recruit a wider monomer alphabet within its remaining stellar lifetime; system is alive but capped. Logged as a shared concern not yet a plateau."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- [SURFACE] photograph from a low tripod on a vast pale-grey ice plain streaked with fresh black volcanic ash, foreground showing shallow ochre-tinted meltwater pools rimmed with yellow sulphur crust and dull olivine-green grit, mid-distance dotted with low cryo-volcanic mounds venting wisps of pale vapour, the sky a thick amber sulphuric-acid haze with a small dim orange-red sun low on the horizon, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws, no metal scaffolding, no machinery, no electric light, no industrial equipment.
- [MICRO] extreme close-up macro photograph of a chunk of glassy water-ice at minus eighty Celsius, lit from one side, with a network of micron-scale amber-coloured intergranular brine threads running through clear ice grains, each thread loaded with suspended dark grey ash particles and tiny pale yellow sulphate crystals, surface frosted with fine white rime, very shallow depth of field, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws.
- [ORBITAL] high-altitude oblique aerial photograph of a frozen mid-latitude region filling the whole frame, mottled white and pale blue ice plains crossed by long dark ash plumes radiating from a cluster of small dark cryo-volcanic vents, scattered shallow ochre summer meltwater ponds visible as small irregular stains, a thick translucent amber haze layer softening the view toward the far edge of the frame, no humans, no humanoid, not Earth species, no human anatomy, no human hand, no fingers, no claws, no metal scaffolding, no machinery, no electric light, no industrial equipment.

NARRATIVE:
Drift and Stem agreed within rounding that Iskel did produce life, and that emergence took roughly 50-100 Myr after stage-2 conditions came online, but they fought hard over what to count as a replicator. Drift saw the orbital freeze-thaw cycle as a quasispecies engine and proposed Salt-Cloud, a planet-wide population of 25-60-monomer HCN-polymer heteropolymers riding the seasonal sulfuric-acid brine films and exploring sequence space at speeds no clean lineage could match; Stem accepted the engine but corrected Drift's Eigen-threshold math, showing that the cloud preserves only neutral-network membership and not specific catalytic activity, and pushed Chert-stitch - short purine-biased oligomers templated on freshly-exuded forsterite ash - as the actual information-bearing class. Both eventually accepted a coupled four-class system: Salt-Cloud as variance generator, Chert-stitch and the eutectic-glass Frost-thread as the lineage integrators, and Ashlace as a marginal RAF-class replicator drifting through the photochemical haze on tholin aerosols, with Cheat-snip cheaters layered into every active environment within the first million years. The remaining genuine disagreement was whether to score evolvability high (Drift, weighting cloud exploration as full credit) or moderate (Stem, weighting only consolidated phenotype as credit); the referee took Stem's reading because Stem's polymer-fraction calculation under classical mutation-selection balance was decisive. Both agents quietly agreed that Iskel's chemistry, with only four productive monomer types and a cooling stellar host, is unlikely ever to recruit a wider alphabet - the world is alive in every operational sense, but plateau-adjacent on the long horizon.
