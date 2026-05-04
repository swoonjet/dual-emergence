LOCKED_JSON:
{
  "stage": "chemistry",
  "schema_version": 1,
  "active_chemistry_score": 8,
  "dominant_environments": [
    {
      "name": "alkaline serpentinizing vent chimneys",
      "phase": "liquid",
      "temperature_k": 360,
      "pressure_bar": 250,
      "key_reactions": [
        "Fo90 olivine + H2O -> serpentine + brucite + magnetite + H2",
        "CO2 + 2 H+ + 2 e- -> HCOOH on greigite (Fe3S4) at ~0.3 V overpotential",
        "CO2 + 4 H2 -> CH4 + 2 H2O on awaruite (Ni3Fe) Fischer-Tropsch surface",
        "CO + H2 -> HCHO; HCHO + HCN -> glycolonitrile on Fe-Ni-S walls"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "subsurface hydrothermal aquifer (fractured upper crust 0-6 km)",
      "phase": "liquid",
      "temperature_k": 420,
      "pressure_bar": 600,
      "key_reactions": [
        "harzburgite + seawater -> serpentine + brucite + magnetite + H2 (bulk H2 generator, 10^13-10^14 mol/yr)",
        "Fe2+ + 2 OH- -> Fe(OH)2 -> magnetite at grain boundaries",
        "basalt + CO2-charged brine -> Mg/Fe carbonate + amorphous silica"
      ],
      "redox_state": "reducing",
      "active": true
    },
    {
      "name": "open surface ocean",
      "phase": "liquid",
      "temperature_k": 275,
      "pressure_bar": 1.7,
      "key_reactions": [
        "CO2 + H2O <-> H2CO3 <-> HCO3- (carbonate buffering, pH 5.8-6.4)",
        "HCN hydrolysis -> HCOOH + NH3 (k ~10^-7 s-1 at 275 K)",
        "Fe2+ upwelling + atmospheric H2O2 rain-out -> Fe3+ oxide rain (vertical redox gradient)"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "eutectic sea-ice brine pockets (high-latitude and obliquity-excursion mid-latitude)",
      "phase": "liquid",
      "temperature_k": 235,
      "pressure_bar": 1.7,
      "key_reactions": [
        "freeze-front concentration: 10^3 (NaCl-eutectic) to 10^5-10^6 (CaCl2-eutectic) of HCN, HCHO, HNCO",
        "HCN oligomerization -> diaminomaleonitrile -> adenine precursors",
        "RNA-monomer condensation in eutectic ice (Trinks/Kanavarioti-type oligomers to ~30-mer)"
      ],
      "redox_state": "neutral",
      "active": true
    },
    {
      "name": "evaporite playa and weathered-basalt regolith (subaerial basins ~50-60% land)",
      "phase": "mineral-surface",
      "temperature_k": 290,
      "pressure_bar": 1.7,
      "key_reactions": [
        "wet/dry cycling concentrates formamide to neat film on TiO2/clay/carbonate -> nucleobase condensation (Saladino tree)",
        "olivine + CO2 + H2O -> magnesite + amorphous silica (silicate weathering thermostat, 10^13-10^14 mol C/yr drawdown)",
        "Strecker amino-acid synthesis from HCN + HCHO + NH3 in concentrating brine pools"
      ],
      "redox_state": "oxidizing",
      "active": true
    },
    {
      "name": "upper atmosphere photochemical layer (z > 50 km)",
      "phase": "gas",
      "temperature_k": 200,
      "pressure_bar": 0.001,
      "key_reactions": [
        "CO2 + hv -> CO + O(1D) at lambda < 200 nm",
        "N2 + hv -> N(2D) + N(4S) in 80-100 nm Lyman band",
        "N + CO -> NCO; NCO + H -> HNCO -> HCN (HCN flux 10^7-10^8 cm-2 s-1)",
        "H2O + hv -> OH + H; recombination chains -> H2O2, HO2 (column production 10^9-10^10 cm-2 s-1)"
      ],
      "redox_state": "oxidizing",
      "active": true
    },
    {
      "name": "tropospheric aerosol droplets",
      "phase": "liquid",
      "temperature_k": 260,
      "pressure_bar": 0.5,
      "key_reactions": [
        "Henry's-law partitioning of HCN/HCHO/HNCO into droplet -> millimolar effective concentration",
        "in-droplet aldol/Strecker condensations during weeks-long residence",
        "haze precipitation feeds ocean DOC at ~10^-15 g cm-2 s-1"
      ],
      "redox_state": "gradient",
      "active": true
    }
  ],
  "key_species_inventory": {
    "inorganic": [
      "CO2", "N2", "H2O", "H2", "CO", "H2O2", "OH", "HO2", "NOx", "HONO",
      "Fe2+", "Fe3+", "Mg2+", "Ca2+", "Na+", "Cl-", "HCO3-", "SO4 2-",
      "olivine (Fo90)", "harzburgite", "serpentine", "brucite", "magnetite",
      "mackinawite (FeS)", "greigite (Fe3S4)", "awaruite (Ni3Fe)",
      "smectite clays", "TiO2 placers", "magnesite", "amorphous silica",
      "halite", "gypsum", "calcite"
    ],
    "organic_simple": [
      "HCN", "HCHO", "HNCO", "HCOOH", "CH4", "CH3OH",
      "NH3", "NH2OH", "HCONH2 (formamide)",
      "glycine", "alanine", "glycolate", "pyruvate",
      "urea", "cyanamide", "glycolonitrile", "diaminomaleonitrile (DAMN)"
    ],
    "organic_complex": [
      "HCN polymers / cyanide hydrolysate",
      "formaldehyde oligomers (formose-tree sugars)",
      "Saladino-type nucleobase set (adenine, guanine, cytosine, uracil traces)",
      "tholin-like aerosol haze",
      "RNA-monomer oligomers to ~30-mer in eutectic ice horizons",
      "kerogen-analog DOC in ocean column"
    ]
  },
  "energy_sources": [
    {
      "name": "stellar XUV",
      "magnitude_w_per_m2": 0.06,
      "notes": "Young G-star at 1.07 Gyr still 1.5-2x modern Sun in FUV per Ribas et al. saturation curves; drives upper-atmosphere photochemistry that produces HCN, H2O2, NOx and the abiotic oxidant flux into the surface ocean."
    },
    {
      "name": "stellar UV",
      "magnitude_w_per_m2": 50,
      "notes": "Surface-relevant near-UV penetrates the 1.7 bar CO2/N2 atmosphere; drives surface photochemistry on evaporite playa and ocean surface. CO2 absorption shields lambda < 200 nm above the troposphere."
    },
    {
      "name": "hydrothermal",
      "magnitude_w_per_m2": 0.15,
      "notes": "Globally averaged; locally O(10-100) W/m2 at vent fields. ~1.6x modern Earth heat flux from young-mantle radiogenic + secular cooling; drives serpentinization H2 production at 10^13-10^14 mol/yr and 200-kyr seawater cycling through fractured upper crust."
    },
    {
      "name": "chemical disequilibrium",
      "magnitude_w_per_m2": 0.02,
      "notes": "Vertical redox gradient: H2/CH4/Fe2+ injected from below by serpentinization and mantle outgassing meets H2O2/NOx/peroxynitrite injected from above by photochemistry. Free-energy density at chimney walls ~200-300 mV per electron transfer across 3-5 unit pH gradient."
    },
    {
      "name": "tidal",
      "magnitude_w_per_m2": 0.005,
      "notes": "Eccentricity e=0.207 supplies ~30% perihelion-aphelion irradiance modulation and modest tidal heating; episodic forcing on borderline mobile-lid keeps subduction lubricated."
    },
    {
      "name": "radiogenic",
      "magnitude_w_per_m2": 0.08,
      "notes": "1.81 M_earth budget of U/Th/40K at 1.07 Gyr produces enhanced mantle heat over Earth's; couples into convection driving the magnetic dynamo and ridge-axis serpentinization."
    }
  ],
  "cycling": {
    "present": true,
    "type": "stacked multi-mode cycling: orbital (e=0.207, ~30% irradiance modulation), seasonal (34-deg obliquity drifting 10-55 deg on 100-Myr Laskar timescales, pole-to-pole insolation swings >400 W/m2), eutectic freeze/thaw at high and excursion-mid latitudes concentrating to 10^3-10^6, evaporite wet/dry in subaerial basins, hydrothermal seawater turnover (~200 kyr full cycle), and aerosol condensation/rain-out (weeks).",
    "period_typical": "0.5-1 Khovar year for orbital and seasonal; ~200 kyr for hydrothermal seawater turnover; weeks for aerosol; 100 Myr for obliquity-driven climate-belt migration."
  },
  "atmospheric_evolution": "The 1.7 bar CO2/N2/H2O envelope is the negotiated balance between Gyr-integrated mantle outgassing (which Verge favored toward 2.2 bar) and XUV-saturation hydrodynamic erosion in the first 300 Myr (which Cinder favored toward 1.6 bar), with mineral CO2 sequestration by silicate weathering on continental basalt now pulling 10^13-10^14 mol C/yr out of the atmosphere as the dominant present-day sink. Above ~50 km, photolysis at lambda < 200 nm cracks CO2 into CO + O(1D) and N2 into N atoms, and the recombination chemistry produces a steady HCN flux of 10^7-10^8 cm-2 s-1, an H2O2/HO2/OH flux of 10^9-10^10 cm-2 s-1, NOx from N2/CO2 dissociation, and a photochemical haze deposition of ~10^-15 g cm-2 s-1 that rains tholin-like material into the ocean over Gyr. The 1.6x Earth magnetic field suppresses pickup-ion loss so photochemical products reach the surface rather than escaping; net atmospheric mass is now nearly steady-state, slowly drifting toward lower CO2 as silicate weathering outpaces outgassing on the cooled mantle.",
  "subsurface_chemistry": "The upper ~6 km of fractured basaltic and ultramafic crust is a permeable, convecting hydrothermal reactor with Darcy fluxes of 10^-9 to 10^-8 m/s (Davis-Elderfield scaling), cycling a full ocean volume through the rock column every ~200 kyr and presenting ~5x10^13 m^2 of macroscopic flow surface (with grain-boundary area orders of magnitude greater). This is where the bulk H2 budget of 10^13-10^14 mol/yr is actually generated by olivine + H2O serpentinization; vent chimneys are simply where the reduced fluid exits and meets oxidants. Brines circulating through fresh harzburgite produce serpentine + brucite + magnetite + H2 with steady-state H2 of 10-20 mmol/kg, dissolved Fe2+ in the 10-100 uM range, and trace dissolved CH4 from deeper Fischer-Tropsch chemistry on awaruite. Below the permeability cutoff (~6-10 km) chemistry slows to grain-boundary diffusion and is effectively frozen on Gyr timescales. Continental subsurface aquifers under weathered basalt host slower carbonate-dominated chemistry, with CO2-charged meteoric brines reacting basalt to Mg/Fe carbonate plus amorphous silica.",
  "prebiotic_potential": {
    "score_0_10": 7,
    "rationale": "Khovar assembles every component of the canonical prebiotic toolkit at credible flux. Atmospheric photochemistry delivers HCN to surface waters at 10^-7 to 10^-5 M steady state — feedstock for Strecker, Oro, and Powner-Sutton trees. Alkaline serpentinizing vents host the Russell-Martin chemiosmotic engine with 200-300 mV per electron across a 3-5 unit pH gradient, with greigite/awaruite catalysts dropping CO2-reduction overpotentials by ~0.7 V (Roldan 2015) and lifting exchange currents 10^4-10^5. Eutectic sea-ice brines concentrate solutes by 10^3-10^6 and have demonstrated 30-mer RNA-monomer oligomerization in lab analogs. Evaporite playa on a ~50-60% subaerial surface sustain neat-formamide films on TiO2/clay/carbonate substrates that drive Saladino nucleobase chemistry. The bulk ocean is a transport network connecting these concentrated phases, with a steady vertical redox gradient maintained by atmospheric H2O2 rain-out from above and serpentinization-derived H2/Fe2+ from below. The limiting factor is the kinetic clock: 275 K mean with eutectic excursions to 218 K gives an Arrhenius slowdown of 5-20x relative to Hadean Earth, so 1.07 Gyr of wall-clock time integrates to roughly 50-200 Myr of Earth-equivalent prebiotic exposure — comparable to Earth's late-heavy-bombardment-end-to-first-biosignature window, but at the low end. The chemistry is live and stocked; whether combinatorial search has yet found a self-replicating attractor is genuinely open.",
    "limiting_factor": "kinetic clock — cold mean temperature with eutectic deep excursions slows Arrhenius rates 5-20x and integrates 1.07 Gyr to only 50-200 Myr of Earth-equivalent prebiotic time"
  },
  "unresolved_tensions": [
    "Vertical redox gradient stability: Cinder argues atmospheric H2O2/peroxynitrite rain-out at 10^9-10^10 cm-2 s-1 maintains a stratified surface-oxidant / deep-reductant steady state; Lithos has not contested but Fe2+ upwelling from serpentinization-charged deep water could collapse the gradient toward bulk anoxia. Referee leaves stratified gradient as the working assumption — it is consistent with the photochemical flux numbers and with mobile-lid mantle outgassing rates — but the question of whether mixing or scavenging dominates is genuinely live.",
    "Aerosol-phase chemistry as an independent reactor: Cinder credits weeks-long droplet residence with HCN/HCHO/HNCO partitioning into Henry's-law-loaded millimolar phases, producing oligomers that rain into the ocean as pre-formed seed material. Lithos did not directly contest but implicitly weighted vent and substrate chemistry higher. Referee includes the aerosol environment as active but secondary.",
    "Catalyst poisoning at natural vent fluid composition: Roldan-Russell 10^6 rate enhancements on Ni-Fe sulfide are lab numbers on clean substrates; natural Khovar fluids may carry As/Sb/Hg/polysulfide loads that poison Ni active sites. Lost City analogs do not show inhibition concentrations but Khovar is hotter and younger. Referee assumes the catalysis survives at order-of-magnitude reduced rate, but this is unresolved.",
    "Reactor framing: Cinder prefers 'network of concentrated solvent phases connected by ocean transport'; Lithos prefers 'chimney-and-substrate with bulk ocean as inert dilution sink.' Both agents converged on the synthesis that bulk ocean transports between concentrated phases without itself doing condensation chemistry. The framing difference is partly resolved but the relative weighting of vent vs. surface vs. ice-brine vs. aerosol contributions to the prebiotic inventory remains unsettled.",
    "Wall-clock sufficiency: at 1.07 Gyr with effective 5-20x kinetic slowdown, Khovar has had 50-200 Myr of Earth-equivalent prebiotic time. Both agents scored prebiotic potential at 7 — neither knows whether combinatorial chemistry has closed an autocatalytic loop. This is the load-bearing uncertainty: the chemistry is happening, the components are stocked, but whether the loop has closed is empirically unresolved within the seed."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- Photographic orbital view of a 1.17-Earth-radius rocky world from 8000 km altitude, 50% subaerial basaltic continents in mottled rust-and-ochre tones with extensive bright-white evaporite playa in subtropical basins, deep teal-green carbonate-buffered ocean cut by long mid-ocean-ridge linear vent fields visible as faint greenish-blue plumes, polar sea-ice caps with fractured marginal pancake ice extending into mid-latitudes, thin high-altitude pale-yellow photochemical haze layer scattering near the limb, scattered cyclonic cloud systems over warm equatorial water, hard sunlight, no compass labels, no annotations, photoreal, shot on a planetary survey spacecraft camera.
- Photographic surface view standing at the edge of a Khovaran serpentinizing vent field on a shallow seafloor terrace at 360 K fluid temperature, tall slender carbonate-and-brucite chimney towers in pale cream and grey-green precipitating from milky alkaline plume water, dark mackinawite and rust-orange iron-oxide staining at chimney bases, sparse drifts of olivine sand on a basaltic floor, no biology, lit only by the faint green-blue Rayleigh column above and an artificial submersible spotlight, particles suspended in fluid catching the beam, hyperreal underwater photography, deep-sea ROV camera perspective.
- Photographic surface view of a high-latitude Khovaran sea-ice margin under a low yellow-white G-star sun, fractured first-year ice with brine-channel networks visible as dark veins between pale crystalline blocks, eutectic brine pools holding meltwater the color of weak tea, distant low ridges of dark basaltic land dusted with frost, thin pale haze layer overhead, sky a deep teal blue from CO2-rich Rayleigh scattering, long shadows, hard light, scientific field-camera realism, no instruments visible, no labels.

NARRATIVE:
Lithos and Solvent walked Khovar like two engineers assigned the same reactor and given different blueprints. Lithos, working from the rock outward, found a 1.81-Earth-mass mobile-lid super-Earth with a young hot mantle pumping seawater through fractured ultramafic crust at 200-kyr turnover, generating 10^13-10^14 mol of H2 per year and precipitating greigite, mackinawite and awaruite at vent walls whose d-band electronics drop CO2-reduction overpotentials by seven-tenths of a volt. Solvent, working from the medium inward, pointed out that without water's high dielectric, none of those electrons cross gradients into chemistry, and that the actual prebiotic feedstock — millimolar HCN, formamide, formaldehyde, hydrogen peroxide — is manufactured upstairs in a CO2/N2 atmosphere under a still-bright young G-star, not at the seafloor. By round two each had conceded the other's load-bearing claim: the catalytic step is mineralogical, the medium is solvent-phase, and the prebiotic reactor is a network of concentrated phases — vents, eutectic ice brines, evaporite playa, aerosol droplets, formamide films on clay — connected by a bulk ocean that transports reductants from below and oxidants from above. They disagreed about how much of the chemistry to credit to aerosols versus surfaces, whether atmospheric oxidant rain sustains a stratified redox column or gets scavenged into anoxia, and whether 1.07 Gyr at 275 K mean (with eutectic excursions to 218 K) is enough wall-clock time for combinatorial chemistry to close the autocatalytic loop. They both scored the world at 7 for prebiotic potential, which is the honest answer for a planet that has every ingredient stocked and a kinetic clock that has been running, but slowly, and not yet long enough to know.
