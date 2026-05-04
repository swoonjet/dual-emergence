LOCKED_JSON:
{
  "stage": "chemistry",
  "schema_version": 1,
  "active_chemistry_score": 8,
  "dominant_environments": [
    {
      "name": "mineral-seeded sulfuric-acid haze layer (z 50-90 km)",
      "phase": "gas",
      "temperature_k": 210,
      "pressure_bar": 0.05,
      "key_reactions": [
        "CO2 + hv -> CO + O at lambda < 200 nm",
        "SO2 + hv -> SO + O; O + SO2 + M -> SO3; SO3 + H2O -> H2SO4 condensing on FeS/Fe3O4/silicate nuclei",
        "N2 + hv -> N + N at z > 80 km",
        "N + CO -> NCO; HCN formation via CH4/CO + N radicals",
        "HCN + HCN + HCN + HCN -> diaminomaleonitrile (DAMN) in liquid H2SO4/H2O shell on mineral seed",
        "HCN + H2O -> HCONH2 (formamide) in droplet phase"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "acidic regional surface seas (Fe-photocycle ocean)",
      "phase": "liquid",
      "temperature_k": 271,
      "pressure_bar": 10,
      "key_reactions": [
        "CO2(aq) at 0.5 mol/L; pH 3.5-4 from carbonic + sulfurous acid",
        "Fe2+ + hv + CO2 -> Fe3+ + HCOO- at quantum yield 1e-4 to 1e-3 under penetrating XUV",
        "Fe3+ + organics/H2 -> Fe2+ recycle; ferrihydrite/lepidocrocite precipitation",
        "CO2 + H2S -> OCS + H2O; aqueous OCS + amino acid -> peptide bond (Leman/Orgel/Ghadiri)",
        "olivine + 2H+ -> Mg2+/Fe2+ + silicic acid (acid-controlled dissolution at k ~ 1e-9.5 mol/m2/s)"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "serpentinizing seafloor pore networks (alkaline vent walls)",
      "phase": "liquid",
      "temperature_k": 425,
      "pressure_bar": 250,
      "key_reactions": [
        "(Mg,Fe)2SiO4 + H2O -> Mg3Si2O5(OH)4 + Mg(OH)2 + Fe3O4 + H2 (delta-G ~ -40 kJ/mol Fe at 200-350 C)",
        "CO2 + 4H2 -> CH4 + 2H2O on awaruite (Ni3Fe) and magnetite (Fischer-Tropsch-type)",
        "intermediate formate, acetate, short-chain hydrocarbons accumulate in confined pores",
        "FeS + H2S -> FeS2 + H2 with E ~ -0.6 V at neutral pH driving CO2 -> formate",
        "brucite Mg(OH)2 buffers local pH to 9-11 against acidic bulk ocean"
      ],
      "redox_state": "reducing",
      "active": true
    },
    {
      "name": "polar eutectic evaporite basins (seasonal freeze-thaw under 36 deg obliquity)",
      "phase": "ice",
      "temperature_k": 240,
      "pressure_bar": 10,
      "key_reactions": [
        "ice exclusion concentrates NaCl/MgSO4/FeCl2/CaCl2 brines 10-100x in residual films",
        "formamide (HCONH2) accumulates in residual liquid; hydrolysis half-life ~20 yr at 271 K balanced by photochemical resupply",
        "freeze-concentration drives nucleotide oligomerization to 20-mer scale (Monnard/Trinks regime)",
        "formamide + proton/UV irradiation -> adenine, guanine, cytosine, glycine, glycolaldehyde (Saladino purine inventory)",
        "borate-stabilized ribose at evaporite margins (Benner)"
      ],
      "redox_state": "neutral",
      "active": true
    },
    {
      "name": "equatorial wet-dry lake margins (diurnal hydration cycling)",
      "phase": "liquid",
      "temperature_k": 290,
      "pressure_bar": 10,
      "key_reactions": [
        "14-hour diurnal humidity swings drive hourly wet-dry cycles at lake fringes",
        "staged cyanosulfidic synthesis: HCN + HS- + UV -> ribonucleotide precursors (Sutherland)",
        "HCN tetramerization on Fe3+-doped silica weathered ash with rate enhancement 1e2-1e3 over bulk aqueous",
        "evaporative concentration of formate, formaldehyde, glycolaldehyde from atmospheric rainout"
      ],
      "redox_state": "gradient",
      "active": true
    },
    {
      "name": "volcanic ash-fall mineral surface (heat-pipe deposition zones)",
      "phase": "mineral-surface",
      "temperature_k": 320,
      "pressure_bar": 10,
      "key_reactions": [
        "fresh basaltic glass + quenched ash present 1-10 m2/g specific surface area",
        "olivine carbonation (~1e-9 mol/m2/s) sinks atmospheric CO2 against outgassing source",
        "FeS / pyrrhotite / awaruite / magnetite catalyze surface CO2 + H2 -> formate/CH4",
        "Ti-bearing and Fe-bearing oxides catalyze formamide condensation"
      ],
      "redox_state": "reducing",
      "active": true
    }
  ],
  "key_species_inventory": {
    "inorganic": ["CO2", "N2", "H2O", "SO2", "H2SO4", "H2", "H2S", "CO", "OCS", "olivine (Fo80-90)", "orthopyroxene", "basaltic glass", "FeS (pyrrhotite/troilite)", "FeS2 (pyrite)", "Fe3O4 (magnetite)", "Ni3Fe (awaruite)", "Mg(OH)2 (brucite)", "ferrihydrite", "lepidocrocite", "Fe2+(aq)", "Fe3+(aq)", "HSO3-", "SO3 2-", "HCO3-", "S8 aerosol", "borate"],
    "organic_simple": ["HCN", "HCONH2 (formamide)", "HCOOH (formate)", "HCHO (formaldehyde)", "CH4", "CH3COOH (acetate)", "HNCO", "NH3", "glycolaldehyde", "glycine", "diaminomaleonitrile (DAMN)", "acetonitrile"],
    "organic_complex": ["HCN polymers", "tholin-like macromolecules in stratospheric haze", "formamide-derived purines (adenine, guanine)", "formamide-derived pyrimidines (cytosine, uracil)", "formaldehyde oligomers", "short OCS-ligated peptides (di- to penta-mer)", "borate-stabilized ribose at evaporite margins"]
  },
  "energy_sources": [
    {
      "name": "stellar XUV",
      "magnitude_w_per_m2": 0.03,
      "notes": "5-8x modern solar XUV from 0.33 Gyr G-dwarf at 1.512 AU; magnetopause (1.4x Earth dynamo) deflects most charged-particle flux but penetrating photons drive upper-atmosphere photolysis (CO2, N2, SO2, H2O) and photoreduction of dissolved Fe2+ in acidic surface ocean down to z ~30-50 m photic depth. Drives haze formation, HCN synthesis, and a parallel fluid-phase carbon-fixation channel."
    },
    {
      "name": "stellar UV",
      "magnitude_w_per_m2": 12,
      "notes": "Visible-NUV insolation at TOA ~600 W/m2 peak; surface flux modulated by 36 deg obliquity drives 230-305 K seasonal swings at 60 deg latitude that power the freeze-thaw cycling in polar evaporites and diurnal wet-dry cycling at equatorial lake margins."
    },
    {
      "name": "hydrothermal",
      "magnitude_w_per_m2": 1.0,
      "notes": "0.5-2 W/m2 averaged across wetted seafloor (5-20x modern Earth) on a 1.82 M_E body still riding magma-ocean remnants. Concentrated at heat-pipe vent fields; individual vent generations seal in <10 kyr via palagonite/zeolite cementation, so geometry is many short pulses rather than long-lived cells. Gyr-integrated H2 source order ~1e22 mol; instantaneous flux 1e11-1e12 molecules/cm2/s globally."
    },
    {
      "name": "radiogenic",
      "magnitude_w_per_m2": 0.12,
      "notes": "Young 1.82 M_E body at 0.33 Gyr; U/Th/K decay heat ~3-4x present-Earth specific value, but the planet's surface heat flow is dominated by primordial and impact heat at this stage. Sets the long-timescale floor for mantle convection and dynamo maintenance under the hit-and-run perturbation."
    },
    {
      "name": "impact-driven",
      "magnitude_w_per_m2": 0.0,
      "notes": "The 110 Myr hit-and-run has dissipated thermally but its structural legacy persists: ~2-3% asymmetric mantle stripping and an unrelaxed crustal thickness anomaly produce hemispheric heat-pipe throughput differences of factor 3-5 and an ongoing post-impact re-outgassing transient. Treat as a perpetual disequilibrium injector rather than a primary energy term."
    },
    {
      "name": "chemical disequilibrium",
      "magnitude_w_per_m2": 0.4,
      "notes": "Four-tier redox stack across 50 km vertical extent: reducing mantle (FMQ-2 to FMQ) -> H2-bearing serpentinized vent fluid -> Fe2+/Fe3+ surface ocean -> CO2/SO2 atmosphere -> photochemically processed upper atmosphere. Atmospheric f(H2) ~ 1e-3 (factor of three either way) given Hunten-limited escape against rock-derived H2 source. This is the largest sustained disequilibrium term and is what couples every other zone."
    },
    {
      "name": "tidal",
      "magnitude_w_per_m2": 0.001,
      "notes": "e=0.023, a=1.512 AU, M_star=0.902 M_sun. Negligible. Background only. Both agents agreed."
    }
  ],
  "cycling": {
    "present": true,
    "type": "multi-band cycling: diurnal (14 hr) hydration swings at equatorial lake margins; annual (1.85 yr) freeze-thaw + eutectic separation in 36 deg obliquity polar evaporite basins; Myr-scale heat-pipe resurfacing pulses gardening volcanic ash beds; Gyr-scale post-impact re-outgassing transient still completing",
    "period_typical": "14 hr diurnal + 1.85 yr seasonal + 1e4-1e5 yr vent-generation pulses + 1e9 yr re-outgassing"
  },
  "atmospheric_evolution": "The present 10-bar CO2-N2-H2O-SO2 envelope is a secondary recovery atmosphere. Pre-impact outgassing built a thicker primary; the 110 Myr sub-Mars-class hit-and-run blew off 15-25% of the atmospheric mass; the 230 Myr post-impact recovery re-outgassed against 5-8x modern XUV from the young G-dwarf. Pre-impact spin sat in the Cinder ~30 hr regime, so the dynamo was weaker during the integrated escape window and N escaped preferentially - the present C:N ratio of ~5 against a solar-source ratio of 1-2 is the diagnostic. SO2 photolysis at the magnetopause produces SO3 that condenses with H2O onto FeS/Fe3O4/silicate nuclei from heat-pipe ash columns, building a mineral-templated H2SO4/H2O/HCN/HCHO haze layer at z 50-90 km. HCN tetramerization to DAMN, formamide formation, and tholin-like macromolecules occur in the liquid film around each seed; 30-80% of the HCN-tetramer-and-up flux is enhanced by mineral seed loading versus a hypothetical seedless control, with the mineral effect concentrated in the first ~10 nm of mantle growth and the bulk shell chemistry essentially liquid-phase. The atmosphere is at quasi-steady state between heat-pipe outgassing (CO2, SO2, H2O, H2S, H2 source) and three sinks: olivine carbonation on fresh ash (acid-controlled, kinetics set by medium pH), Hunten-limited hydrodynamic H escape that drops f(H2) from a serpentinization-source-only ceiling of ~1e-2 to a steady ~1e-3, and aerosol rainout that delivers organics and sulfate to the surface continuously.",
  "subsurface_chemistry": "50-70% of the planet's total H inventory remains locked in a young hot mantle (ringwoodite at 1-3 wt% H2O, olivine and pyroxene at 100-500 ppm), leaving the surface hydrosphere thin enough to read as regional seas plus polar lakes rather than a Pacific-style global ocean. Heat-pipe volcanism at 0.33 Gyr drives serpentinization in shallow seafloor pore networks at low water/rock ratio (0.1-1), producing 1e11-1e12 molecules/cm2/s of H2 globally and reducing CO2 to formate, methane, and short hydrocarbons on awaruite (Ni3Fe) and magnetite catalyst surfaces. Brucite Mg(OH)2 buffers vent-fluid pH to 9-11 against the acidic bulk ocean (pH 3.5-4 from 7.9 bar CO2 + 0.1 bar SO2), creating sharp local pH gradients that protect nascent oligomers from acid hydrolysis. Vent generations are short (palagonite and zeolite cementation drop permeability 3-4 orders of magnitude in <1e4 yr), but the heat-pipe regime continually resurfaces and reopens new fields, so total Gyr-integrated fluid throughput is order 1e22 mol H2 source. Asymmetric crustal thickness from the 110 Myr hit-and-run maintains a hemisphere-scale dichotomy in vent throughput (factor 3-5) and dissolved Fe2+ activity (1e-4 vs 1e-3 M).",
  "prebiotic_potential": {
    "score_0_10": 7.5,
    "rationale": "Khoros runs at least five distinct prebiotic-chemistry environments concurrently and they connect through atmospheric and hydrologic transport: (1) mineral-seeded H2SO4 stratospheric haze that produces HCN polymers, formamide, and tholin-like macromolecules via gas-phase + liquid-film chemistry on Fe/S/Si seeds; (2) acidic Fe-photocycle surface ocean with parallel CO2 -> formate fixation under penetrating XUV at ~1e15-1e16 mol/yr global flux; (3) alkaline brucite-buffered serpentinizing vent pores with awaruite-catalyzed CO2 -> CH4/formate/acetate and FeS/FeS2 redox couples; (4) polar eutectic evaporite basins with formamide enrichment and freeze-concentration nucleotide oligomerization to 20-mer; (5) equatorial wet-dry lake margins with staged cyanosulfidic synthesis and borate-stabilized ribose. The reductant economy is mineral-sourced (serpentinization H2 at 1e11-1e12 molecules/cm2/s) and medium-spent (Fe-photocycle, OCS ligation, Sutherland aqueous chemistry); the oxidant economy is photochemically driven through the haze. Two or more energy sources (XUV + hydrothermal + chemical disequilibrium) couple at every chemistry-rich zone. Aqueous OCS-mediated peptide ligation runs without a mineral catalyst; HCN -> adenine accelerates with one. The convergence of geochemist-leaning and solvent-leaning analyses on the same five sites is itself the strongest signal that the substrate is loaded.",
    "limiting_factor": "Bulk-ocean acidity (pH 3.5-4) hydrolyzes nascent oligomers everywhere outside segregated buffered or excluded zones - serpentinizing pore networks (locally pH 9-11 brucite-buffered), polar eutectic brines (water excluded into ice, residual films at high solute and formamide activity), evaporite basins (low water activity), and aerosol liquid films (kinetically isolated from bulk ocean). The chemistry survives only where the medium is locally tamed; on Khoros there are many such places, but the bulk ocean itself is hostile."
  },
  "unresolved_tensions": [
    "Mineral-seed enhancement of stratospheric HCN-tetramer flux: Solvent commits 30-60%, Lithos 60-80%. Both agree heterogeneous nucleation provides the geometry and that mineral effects concentrate in the first ~10 nm of mantle growth; they disagree on the magnitude of the catalytic contribution after a thick H2SO4/H2O liquid shell builds up. Carry as 'between 30 and 80%, weighted toward early growth stages'.",
    "Hemispheric prebiotic dominance: the thinned/hotter/more-volcanic post-impact hemisphere has 3-5x more H2 throughput and 10x higher dissolved Fe2+ favoring vent-wall and Fe-photocycle chemistry; the thicker antipodal hemisphere preserves longer-lived evaporite basins favoring freeze-concentration and formamide chemistry. Stage 3 should track them as separate provinces rather than averaging.",
    "Spatial fingerprint of formamide-derived purines: Lithos predicts secondary enhancement near volcanic ash deposition zones (aerosol-phase synthesis on heat-pipe ash); Solvent predicts primary accumulation in polar evaporite basins and equatorial dry-lake margins. Diagnostic carries forward as a spatial test if chemistry mapping is performed.",
    "Pre-impact dynamo magnetic moment over the 0-110 Myr atmospheric-escape window is parameterized but not committed to a number. Integrated XUV escape budget depends quadratically on it. Live for stage 3 atmospheric initial-condition refinement.",
    "Gyr-integrated H2 source flux from heat-pipe-modulated serpentinization committed at ~1e22 mol H2 over 1 Gyr by Solvent, with Lithos noting it may push higher. This sets the f(H2,homopause) and therefore the haze chemistry's reductant budget."
  ],
  "plateau": false,
  "plateau_reason": ""
}

RENDER_PROMPTS:
- [ORBITAL] high-altitude oblique aerial photograph of a young volcanic planet surface, vast dark basalt plains streaked with bright copper and ochre lava channels, three active heat-pipe volcanic centres venting thick grey ash plumes that fan downwind across the landscape, narrow turquoise-jade regional seas threading between volcanic highlands, a pale yellow-brown sulfuric haze layer drifting at altitude over the terrain, scattered white salt-crust evaporite basins at high latitude rimmed with dirty seasonal ice, fine grey ash mantling the lowlands, photographic, natural daylight from a small white-yellow sun at low angle, no labels, no diagrams, no spacecraft.
- [SURFACE] ground-level photograph at the edge of a polar evaporite basin on a young rocky planet, pale crusty salt-flat foreground cracking into hexagonal tiles stained yellow-green by sulfur and iron precipitates, a frozen rim of dirty granular ice along the basin shore, dark olivine-rich black sand beyond, low jagged basalt ridges on the horizon, the sky filling the upper third in a heavy yellow-brown sulfuric haze, a small white-yellow sun low above the ridge casting long shadows, faint particulate fall visible in the air, photographic, lander camera realism, no humans, no humanoid, not Earth species, no human anatomy, no metal scaffolding, no machinery, no electric light, no industrial equipment.
- [MICRO] extreme close-up macro photograph of a fresh black basaltic ash bed dusted with a thin film of sticky yellow-brown organic residue, individual glassy ash shards iridescent under raking light, a scattering of pale sulfur crystals nucleating along fracture lines, a single droplet of pale amber liquid pooled in a shallow pit beading at the surface, photographic, macro lens shallow depth of field, natural light, no labels, no text, no humans.

NARRATIVE:
The two scientists arrived at Khoros from opposite directions and found themselves, by round three, standing on the same five pieces of prebiotic real estate. Lithos read the planet through its rocks - a heat-pipe-resurfaced, dynamo-shielded, fresh-mineral world where serpentinization at low water-to-rock ratio pumps 10^11-10^12 molecules per square centimetre per second of H2 into the system and where catalyst-loaded volcanic ash seeds the stratospheric haze. Solvent read it through its fluids - a 7.9 bar CO2 plus 0.1 bar SO2 atmosphere over a small acidic ocean, dense liquid films coating every aerosol, formamide cosolvent accumulating in polar evaporites, and a Fe2+ photocycle running CO2 reduction in the surface ocean with no mineral catalyst required. They argued hard about who got credit for what - whether the mineral seed or the wet sulfuric shell did the bond-making in the haze, whether the medium was downstream of the rocks or in the middle of the causal chain, whether atmospheric H2 escape outran the serpentinization source - and the productive concessions came when Lithos did the Hunten-limit arithmetic and Solvent did the C:N ratio diagnostic. They converged on f(H2) about 1e-3, on Cinder's slow ~30 hour pre-impact spin baseline, on a co-controlled steady state where rocks supply reductants and the medium spends them, and on a hemispheric asymmetry inherited from the 110 Myr hit-and-run that pumps disequilibrium into both the volcanic and the evaporite hemispheres on different schedules. Five concurrent prebiotic environments, each with its own catalyst and solvent regime, connected by atmospheric and hydrologic transport. Active chemistry 8 of 10. Prebiotic potential 7.5 of 10. The bulk ocean is hostile - acidic enough to hydrolyse nascent oligomers - but the buffered, excluded, and segregated zones where the chemistry actually survives are everywhere on this planet, and they connect.
