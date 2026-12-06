export interface NavSectionItem {
  number: string;
  id: string;
  label: string;
  shortLabel: string;
  primary?: boolean;
}

export interface FormationStage {
  step: number;
  title: string;
  shortTitle: string;
  summary: string;
  mechanism: string;
  dominantSpecies: string;
  environmentalShift: string;
}

export interface ChemicalSpecies {
  formula: string;
  name: string;
  role: 'Reactant' | 'Product';
  explanation: string;
}

export interface PollutantItem {
  id: string;
  symbol: string;
  name: string;
  category: 'Anion' | 'Heavy Metal';
  sourceNote: string;
  environmentalSignificance: string;
  potentialHealthConcerns: string;
  mobilityBehavior: string;
  treatmentNotes: string;
}

export interface CaseStudyItem {
  id: string;
  name: string;
  location: string;
  yearHighlight: string;
  coordinatesLabel: string;
  mapX: number; // SVG 0..1000
  mapY: number; // SVG 0..480
  imagePath: string;
  imageAlt: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  pollutantsPresent: string[];
  affectedWaterBodies: string;
  problemOverview: string;
  environmentalImpact: string;
  engineeringSolution: string;
  ethicalIssues: string;
  lessonsLearned: string;
}

export interface TreatmentTechnology {
  id: 'chemical' | 'biological' | 'membrane' | 'adsorption' | 'wetlands';
  code: string;
  name: string;
  category: 'Active' | 'Active / Passive' | 'Passive';
  primaryMechanism: string;
  howItWorks: string;
  steps: string[];
  advantages: string[];
  limitations: string[];
  environmentalBenefits: string[];
  targetContaminants: string;
  sludgeProfile: string;
  energyRequirement: string;
  footprint: string;
  bestSuitedContext: string;
}

export interface EthicsPrinciple {
  id: string;
  number: string;
  title: string;
  coreDuty: string;
  applicationToAmd: string;
  engineeringQuestion: string;
}

export interface EthicsScenario {
  id: string;
  title: string;
  context: string;
  options: {
    id: string;
    label: string;
    ethicalRating: 'Aligned with Engineering Ethics' | 'Partially Adequate — Requires Safeguards' | 'Ethically Unacceptable';
    analysis: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  principleTag: string;
}

export interface LegalItem {
  id: string;
  title: string;
  authorityOrScope: string;
  description: string;
  engineeringRelevance: string;
}

export interface MonitoringStationSample {
  id: string;
  name: string;
  role: string;
  ph: number;
  sulfateMgL: number;
  heavyMetalIndex: number;
  groundwaterStatus: 'Nominal' | 'Watch' | 'Elevated';
  riverStatus: 'Nominal' | 'Watch' | 'Elevated';
  soilStatus: 'Nominal' | 'Watch' | 'Elevated';
  plantStatus: 'Nominal' | 'Watch' | 'Elevated';
  monthlyPh: { month: string; value: number }[];
  monthlySulfate: { month: string; value: number }[];
  notes: string;
}

export const PROJECT_METADATA = {
  title: 'Engineering Ethics in Acid Mine Drainage Management',
  fullAcademicTitle:
    'Engineering Ethics in Sulfate and Heavy-Metal Removal from Acid Mine Drainage',
  subtitle:
    'Understanding sulfate and heavy-metal removal through sustainable engineering, environmental responsibility and public health protection.',
  student: 'MANOSHANKAR S G',
  registerNumber: '1912260415',
  institution: 'Saveetha Institute of Medical and Technical Sciences',
  guide: 'VIJAYAKUMAR SIVASUNDHAR',
  heroImage: '/src/assets/images/hero_amd_watershed_1796572632627.jpg',
};

export const NAV_SECTIONS: NavSectionItem[] = [
  { number: '01', id: 'home', label: 'Home', shortLabel: 'Home' },
  { number: '02', id: 'introduction', label: 'Introduction', shortLabel: 'Introduction', primary: true },
  { number: '03', id: 'amd-formation', label: 'AMD Formation', shortLabel: 'Formation', primary: true },
  { number: '04', id: 'pollutants-impacts', label: 'Pollutants and Impacts', shortLabel: 'Pollutants' },
  { number: '05', id: 'case-studies', label: 'Case Studies', shortLabel: 'Case Studies', primary: true },
  { number: '06', id: 'treatment-technologies', label: 'Treatment Technologies', shortLabel: 'Treatments', primary: true },
  { number: '07', id: 'engineering-ethics', label: 'Engineering Ethics', shortLabel: 'Ethics', primary: true },
  { number: '08', id: 'legal-framework', label: 'Legal Framework', shortLabel: 'Legal' },
  { number: '09', id: 'monitoring', label: 'Monitoring', shortLabel: 'Monitoring' },
  { number: '10', id: 'recommendations', label: 'Recommendations', shortLabel: 'Recommendations' },
  { number: '11', id: 'conclusion', label: 'Conclusion', shortLabel: 'Conclusion' },
  { number: '12', id: 'references', label: 'References', shortLabel: 'References' },
];

export const WATERSHED_HOTSPOTS = [
  {
    id: 'excavation',
    label: 'Mining Excavation & Ore Face',
    pathway: 'Source Zone',
    untreatedText:
      'Excavation fractures subsurface rock and exposes sulfide-bearing minerals such as pyrite (FeS₂) that were previously isolated from atmospheric oxygen.',
    treatedText:
      'Source control minimizes exposed sulfide surfaces, diverts clean storm runoff away from active faces, and limits oxygen ingress.',
  },
  {
    id: 'oxidation',
    label: 'Waste Rock & Sulfide Oxidation',
    pathway: 'Acid Generation',
    untreatedText:
      'Rainwater and air infiltrate crushed waste rock and tailings, oxidizing pyrite into ferrous sulfate (FeSO₄) and sulfuric acid (H₂SO₄).',
    treatedText:
      'Engineered drainage collection trenches intercept acidic leachate before it spreads across surrounding terrain.',
  },
  {
    id: 'groundwater',
    label: 'Groundwater Seepage & Soil Zone',
    pathway: 'Subsurface Migration',
    untreatedText:
      'Acidic leachate dissolves heavy metals from host rock and infiltrates permeable soil layers, threatening aquifers and agricultural soils.',
    treatedText:
      'Lined containment basins, interception wells, and monitoring boreholes detect and prevent subsurface plume migration.',
  },
  {
    id: 'treatment-node',
    label: 'Engineered Treatment Facility',
    pathway: 'Intervention Point',
    untreatedText:
      'Without engineered treatment, low-pH, sulfate-rich, metal-laden water flows directly downslope without neutralization or metal precipitation.',
    treatedText:
      'Chemical neutralization, biological sulfate reduction, filtration, adsorption, or passive wetlands neutralize acidity and capture dissolved metals.',
  },
  {
    id: 'river',
    label: 'Receiving River & Downstream Ecosystem',
    pathway: 'Watershed Impact',
    untreatedText:
      'Untreated AMD lowers stream pH, deposits iron hydroxides, harms aquatic habitats, and creates long-term water-quality risks for communities.',
    treatedText:
      'Monitored treated effluent and proper sludge disposal protect aquatic organisms, river quality, and downstream water justice.',
  },
];

export const FORMATION_STAGES: FormationStage[] = [
  {
    step: 1,
    title: 'Mining Exposes Sulfide Minerals',
    shortTitle: 'Mineral Exposure',
    summary:
      'Excavation, blasting, and crushing bring deep sulfide-bearing ore and waste rock to the surface.',
    mechanism:
      'Freshly fractured rock dramatically increases the mineral surface area available for weathering reactions.',
    dominantSpecies: 'FeS₂ (Pyrite) in host rock',
    environmentalShift: 'Geologically stable buried sulfides become exposed to surface conditions.',
  },
  {
    step: 2,
    title: 'Pyrite Contacts Oxygen and Water',
    shortTitle: 'O₂ & H₂O Contact',
    summary:
      'Atmospheric oxygen and infiltrating rainfall or mine-pit water react with exposed pyrite surfaces.',
    mechanism:
      'Water acts as both a chemical reactant and a transport medium carrying dissolved oxygen to mineral grains.',
    dominantSpecies: 'FeS₂ + O₂ + H₂O',
    environmentalShift: 'Oxidation begins at the mineral-water interface, initiating acid generation.',
  },
  {
    step: 3,
    title: 'Chemical Reactions Produce Sulfuric Acid',
    shortTitle: 'Sulfuric Acid Formation',
    summary:
      'Pyrite oxidation converts sulfide sulfur into dissolved sulfate ions and sulfuric acid.',
    mechanism:
      '2FeS₂ + 7O₂ + 2H₂O → 2FeSO₄ + 2H₂SO₄ releases hydrogen ions (H⁺) and ferrous iron (Fe²⁺).',
    dominantSpecies: 'H₂SO₄ & FeSO₄',
    environmentalShift: 'Rapid drop in buffering capacity as strong mineral acidity accumulates.',
  },
  {
    step: 4,
    title: 'Water Becomes Strongly Acidic',
    shortTitle: 'Acidification',
    summary:
      'Accumulated sulfuric acid reduces the pH of mine seepage and pit water.',
    mechanism:
      'High H⁺ activity sustains acidic conditions and accelerates further iron oxidation and hydrolysis.',
    dominantSpecies: 'High H⁺, SO₄²⁻, Fe²⁺ / Fe³⁺',
    environmentalShift: 'Low-pH mine water becomes corrosive and hostile to most aquatic species.',
  },
  {
    step: 5,
    title: 'Acidic Water Dissolves Heavy Metals',
    shortTitle: 'Metal Leaching',
    summary:
      'Acidic drainage leaches trace and major heavy metals from surrounding rock formations.',
    mechanism:
      'At low pH, metals such as iron, lead, cadmium, copper, and zinc remain highly soluble and mobile in solution.',
    dominantSpecies: 'Fe, Pb, Cd, Cu, Zn + SO₄²⁻',
    environmentalShift: 'Drainage evolves from acidic water into a multi-contaminant toxic leachate.',
  },
  {
    step: 6,
    title: 'Contaminated Water Enters Rivers and Groundwater',
    shortTitle: 'Watershed Migration',
    summary:
      'Without interception and treatment, acidic metal-laden water migrates into streams, rivers, soils, and aquifers.',
    mechanism:
      'Surface runoff and subsurface hydraulic gradients transport sulfates and heavy metals downstream for decades.',
    dominantSpecies: 'Migrating AMD Plume',
    environmentalShift: 'Long-term ecological disturbance and water-security risk for downstream communities.',
  },
];

export const REACTION_SPECIES: ChemicalSpecies[] = [
  {
    formula: '2FeS₂',
    name: 'Pyrite (Iron Disulfide)',
    role: 'Reactant',
    explanation:
      'Common iron sulfide mineral found in coal and metal ore deposits; the primary geological source of acidity when exposed to air and moisture.',
  },
  {
    formula: '7O₂',
    name: 'Dissolved / Atmospheric Oxygen',
    role: 'Reactant',
    explanation:
      'Oxidizes sulfide sulfur into sulfate; limiting oxygen contact is a major preventive principle in mine-waste management.',
  },
  {
    formula: '2H₂O',
    name: 'Water (Rainfall / Mine Seepage)',
    role: 'Reactant',
    explanation:
      'Participates directly in pyrite oxidation and serves as the hydraulic transport pathway carrying acid and dissolved ions outward.',
  },
  {
    formula: '2FeSO₄',
    name: 'Ferrous Sulfate',
    role: 'Product',
    explanation:
      'Dissolved iron(II) sulfate salt; can further oxidize and precipitate as orange-ochre iron hydroxides that coat stream beds.',
  },
  {
    formula: '2H₂SO₄',
    name: 'Sulfuric Acid',
    role: 'Product',
    explanation:
      'Strong mineral acid that lowers water pH and drives dissolution of heavy metals from surrounding mineral formations.',
  },
];

export const POLLUTANTS: PollutantItem[] = [
  {
    id: 'sulfates',
    symbol: 'SO₄²⁻',
    name: 'Sulfates',
    category: 'Anion',
    sourceNote: 'Formed directly through the oxidation of pyrite and other sulfide minerals.',
    environmentalSignificance:
      'Increases total dissolved solids and salinity, degrades freshwater quality, alters aquatic community composition, and corrodes concrete or steel infrastructure.',
    potentialHealthConcerns:
      'Elevated sulfate concentrations in drinking water can reduce palatability and are associated with gastrointestinal discomfort, particularly in sensitive populations.',
    mobilityBehavior:
      'Highly persistent and soluble in water; unlike many heavy metals, sulfates do not easily precipitate through simple lime neutralization alone.',
    treatmentNotes:
      'Often addressed using biological sulfate-reducing bacteria, selective membrane filtration, or specialized chemical/adsorption pathways.',
  },
  {
    id: 'iron',
    symbol: 'Fe',
    name: 'Iron',
    category: 'Heavy Metal',
    sourceNote: 'Released directly from pyrite (FeS₂) oxidation and surrounding iron-bearing strata.',
    environmentalSignificance:
      'Oxidizes and precipitates as reddish-orange iron hydroxide ("ochre") smothering benthic habitats, clogging fish gills, and blocking light penetration in streams.',
    potentialHealthConcerns:
      'While iron is an essential trace nutrient in small physiological amounts, excessive exposure via contaminated water degrades water usability and can contribute to systemic overload risks.',
    mobilityBehavior:
      'Soluble as Fe²⁺ in acidic, low-oxygen drainage; precipitates readily as ferric hydroxides as pH increases and aeration occurs.',
    treatmentNotes:
      'Effectively precipitated through aeration and lime neutralization or retained in constructed wetlands, generating metal-rich sludge requiring safe disposal.',
  },
  {
    id: 'lead',
    symbol: 'Pb',
    name: 'Lead',
    category: 'Heavy Metal',
    sourceNote: 'Leached from galena and polymetallic sulfide rock under strongly acidic drainage conditions.',
    environmentalSignificance:
      'Persistent toxic metal that accumulates in sediments and aquatic organisms, causing long-term ecological toxicity across food webs.',
    potentialHealthConcerns:
      'Associated with potential nervous system effects, developmental concerns, and potential kidney damage under chronic exposure to contaminated water.',
    mobilityBehavior:
      'Mobility increases substantially at low pH; binds to sediments and particulate matter as water pH rises.',
    treatmentNotes:
      'Removed via hydroxide/sulfide precipitation, adsorption media (activated carbon/biochar), or high-rejection membrane separation.',
  },
  {
    id: 'cadmium',
    symbol: 'Cd',
    name: 'Cadmium',
    category: 'Heavy Metal',
    sourceNote: 'Commonly associated with zinc-bearing sulfide ores and mobilized by sulfuric acid leaching.',
    environmentalSignificance:
      'Highly toxic to fish and aquatic invertebrates even at low concentrations; persists in soils and can be taken up by crops irrigated with contaminated water.',
    potentialHealthConcerns:
      'Linked to potential kidney damage, potential liver damage, and cumulative skeletal and systemic risks from prolonged contaminated water exposure.',
    mobilityBehavior:
      'Remains dissolved across acidic to near-neutral pH ranges, demanding careful pH control or sulfide precipitation for effective capture.',
    treatmentNotes:
      'Targeted by biological sulfide precipitation, chemical treatment with controlled pH, membrane filtration, and engineered sorbents.',
  },
  {
    id: 'copper',
    symbol: 'Cu',
    name: 'Copper',
    category: 'Heavy Metal',
    sourceNote: 'Mobilized from chalcopyrite and other copper sulfide minerals exposed during mining.',
    environmentalSignificance:
      'Acutely toxic to aquatic life—especially salmonids, fish larvae, and algae—even at low dissolved concentrations; disrupts gill ion regulation.',
    potentialHealthConcerns:
      'Chronic excess intake through contaminated drinking water is associated with gastrointestinal distress and potential liver and kidney stress.',
    mobilityBehavior:
      'Highly soluble in acidic drainage; precipitates as copper hydroxide or copper sulfide during active or biological treatment.',
    treatmentNotes:
      'Amenable to lime precipitation, sulfide precipitation, adsorption, and selective resource recovery approaches.',
  },
  {
    id: 'zinc',
    symbol: 'Zn',
    name: 'Zinc',
    category: 'Heavy Metal',
    sourceNote: 'Dissolved from sphalerite (ZnS) and host rock in polymetallic mine environments.',
    environmentalSignificance:
      'Frequently present at elevated concentrations in AMD; impairs fish reproduction, reduces aquatic biodiversity, and degrades soil microbial activity.',
    potentialHealthConcerns:
      'Excessive chronic exposure from contaminated sources can cause digestive irritation and interfere with essential mineral metabolism.',
    mobilityBehavior:
      'Stays dissolved at acidic and mildly acidic pH; requires adequate alkaline control or sulfide precipitation to prevent redissolution.',
    treatmentNotes:
      'Captured through chemical neutralization, sulfate-reducing bioreactors, wetland substrates, and membrane systems.',
  },
];

export const ENVIRONMENTAL_IMPACTS = [
  {
    title: 'River Contamination',
    detail:
      'Acidic drainage depresses stream pH, discolors channels with metal precipitates, and renders surface water unsuitable for ecological and community uses.',
  },
  {
    title: 'Groundwater Pollution',
    detail:
      'Acidic leachate containing sulfates and dissolved metals percolates through fractured strata into underlying aquifers used for drinking and irrigation.',
  },
  {
    title: 'Soil Degradation',
    detail:
      'Metal accumulation and acidification reduce soil fertility, disrupt beneficial soil microorganisms, and inhibit vegetation establishment around mine sites.',
  },
  {
    title: 'Harm to Fish and Aquatic Organisms',
    detail:
      'Low pH and dissolved metals such as copper, cadmium, and zinc damage fish gills, impair reproduction, and eliminate sensitive benthic invertebrates.',
  },
  {
    title: 'Ecosystem Disturbance',
    detail:
      'Loss of primary producers and keystone aquatic species cascades through food webs, destabilizing riparian and estuarine ecosystems for decades.',
  },
];

export const HUMAN_HEALTH_IMPACTS = [
  {
    title: 'Potential Kidney Damage',
    detail:
      'Long-term exposure to heavy metals such as cadmium and lead in contaminated water is associated with elevated risk of renal dysfunction.',
  },
  {
    title: 'Potential Liver Damage',
    detail:
      'Chronic ingestion of elevated concentrations of metals including copper and cadmium may pose potential hepatotoxic stress over time.',
  },
  {
    title: 'Nervous System Effects',
    detail:
      'Lead and related neurotoxic contaminants present potential risks to neurological function and development when drinking-water safeguards fail.',
  },
  {
    title: 'Risks from Long-Term Exposure',
    detail:
      'Sustained exposure through untreated drinking water, food-chain bioaccumulation, or irrigated crops compounds cumulative public-health vulnerability.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'wheal-jane',
    name: 'Wheal Jane Mine',
    location: 'Cornwall, United Kingdom',
    yearHighlight: '1992 Incident',
    coordinatesLabel: '50.24° N, 5.13° W',
    mapX: 472,
    mapY: 142,
    imagePath: '/src/assets/images/case_wheal_jane_uk_1796572632996.jpg',
    imageAlt: 'Historic tin mine site and modern water treatment settling tanks along a Cornish estuary in the United Kingdom',
    keyMetricLabel: 'Estimated Acidic Water Released',
    keyMetricValue: '~50 Million Litres',
    pollutantsPresent: ['Iron (Fe)', 'Arsenic (As)', 'Cadmium (Cd)', 'Copper (Cu)', 'Zinc (Zn)'],
    affectedWaterBodies: 'Carnon River, Restronguet Creek, and Falmouth Bay',
    problemOverview:
      'Following closure of the historic tin mine and cessation of underground dewatering pumps in 1991, acidic mine water rebounded through underground workings and burst into surface waterways in January 1992.',
    environmentalImpact:
      'Approximately 50 million litres of highly acidic, metal-contaminated water entered the Carnon River, flowing through Restronguet Creek into Falmouth Bay, turning coastal waters vivid orange with iron ochre and elevated arsenic, cadmium, copper, and zinc.',
    engineeringSolution:
      'Emergency and long-term active lime-based chemical treatment facilities were commissioned, paired with dedicated settling tanks to separate and manage metal-rich precipitated sludge alongside pilot passive treatment investigations.',
    ethicalIssues:
      'Demonstrated the ethical hazard of abandoning dewatering and mine-closure planning without funded, long-term post-closure water stewardship—shifting sudden ecological crisis onto local coastal communities.',
    lessonsLearned:
      'Closure planning must begin before mining stops; continuous treatment capacity, institutional accountability, and transparent public risk communication are essential ethical duties.',
  },
  {
    id: 'berkeley-pit',
    name: 'Berkeley Pit',
    location: 'Butte, Montana, USA',
    yearHighlight: '1995 Incident & Ongoing Stewardship',
    coordinatesLabel: '46.01° N, 112.51° W',
    mapX: 196,
    mapY: 158,
    imagePath: '/src/assets/images/case_berkeley_pit_mt_1796572634205.jpg',
    imageAlt: 'Vast terraced open-pit copper mine filled with deep acidic mineral pit lake water in Montana, USA',
    keyMetricLabel: 'Notable Ecological Event',
    keyMetricValue: '1995 Snow Goose Incident',
    pollutantsPresent: ['Sulfates (SO₄²⁻)', 'Heavy Metals (Cu, Zn, Fe, Cd, As)'],
    affectedWaterBodies: 'Nearby alluvial groundwater and Silver Bow Creek watershed (protected via level control)',
    problemOverview:
      'After open-pit copper mining ceased and dewatering pumps were shut off in 1982, groundwater infiltrated the massive pit, creating one of the largest bodies of acidic, sulfate- and heavy-metal-contaminated mine water.',
    environmentalImpact:
      'Rising acidic pit water poses an ongoing risk to surrounding groundwater and downstream surface streams. In 1995, migrating snow geese landed on the acidic pit water and suffered severe mortality, underscoring acute wildlife exposure hazards.',
    engineeringSolution:
      'Continuous water-level monitoring keeps the pit below the critical elevation where outflow to surrounding aquifers would occur, supported by active water-treatment, polishing, and compliant discharge systems plus waterfowl hazing protocols.',
    ethicalIssues:
      'Highlights intergenerational equity: extraction lasted decades, yet active pumping, treatment, and ecological deterrence must be sustained indefinitely to prevent groundwater contamination.',
    lessonsLearned:
      'Long-term environmental responsibility requires permanent financial assurance, uninterrupted hydrologic monitoring, and proactive wildlife protection rather than reactive cleanup.',
  },
  {
    id: 'iron-mountain',
    name: 'Iron Mountain Mine',
    location: 'Redding, California, USA',
    yearHighlight: 'Long-Term Superfund Remediation',
    coordinatesLabel: '40.67° N, 122.52° W',
    mapX: 168,
    mapY: 184,
    imagePath: '/src/assets/images/case_iron_mountain_ca_1796572633898.jpg',
    imageAlt: 'Forested northern California mountain terrain with reddish iron-oxide rock and a modern lime-neutralization water treatment plant',
    keyMetricLabel: 'Reported Metal Removal (Several Metals)',
    keyMetricValue: 'Over 99%',
    pollutantsPresent: ['Copper (Cu)', 'Zinc (Zn)', 'Cadmium (Cd)', 'Iron & Associated Metals'],
    affectedWaterBodies: 'Spring Creek and the Sacramento River watershed',
    problemOverview:
      'Extensive historical mining of massive sulfide deposits fractured Iron Mountain, generating some of the most intensely acidic mine drainage documented anywhere, rich in copper, zinc, cadmium, and iron.',
    environmentalImpact:
      'Historically, substantial quantities of dissolved heavy metals entered nearby waterways, threatening fish populations and downstream water quality in the Sacramento River system.',
    engineeringSolution:
      'Engineered flow diversion and collection feed a dedicated high-density lime-based treatment plant paired with engineered settling systems for sludge management, achieving reported removal of over 99% of several key heavy metals.',
    ethicalIssues:
      'Illustrates the immense long-term cleanup obligations inherited when historical extraction occurred without modern environmental safeguards or waste containment.',
    lessonsLearned:
      'High-reliability engineered treatment plants can dramatically curb metal loading to sensitive rivers, but perpetual maintenance and secure sludge management remain non-negotiable ethical commitments.',
  },
];

export const TREATMENT_TECHNOLOGIES: TreatmentTechnology[] = [
  {
    id: 'chemical',
    code: 'A',
    name: 'Chemical Treatment',
    category: 'Active',
    primaryMechanism: 'Alkaline lime neutralization and hydroxide precipitation',
    howItWorks:
      'Alkaline reagents such as hydrated lime or quicklime are dosed into acidic mine drainage to neutralize sulfuric acid, raise water pH, and precipitate dissolved heavy metals as insoluble metal hydroxides.',
    steps: [
      'Equalization and flow measurement of raw acidic mine drainage.',
      'Controlled dosing and rapid mixing of lime slurry to neutralize acidity.',
      'Aeration and flocculation to oxidize ferrous iron and grow settleable flocs.',
      'Gravity settling in clarifiers to separate clarified water from metal-rich sludge.',
      'Sludge dewatering and compliant long-term disposal or stabilization.',
    ],
    advantages: [
      'Proven reliability across high-flow and highly acidic mine discharges.',
      'Rapid pH adjustment and responsive process control when influent quality varies.',
      'Effective capture of multiple dissolved heavy metals simultaneously.',
    ],
    limitations: [
      'Continuous chemical reagent and operational energy costs.',
      'Generates substantial volumes of metal-rich sludge requiring safe disposal.',
      'Limited sulfate reduction compared to membrane or biological pathways.',
    ],
    environmentalBenefits: [
      'Prevents immediate acidification of receiving rivers and estuaries.',
      'Substantially reduces acute heavy-metal loading to aquatic habitats.',
    ],
    targetContaminants: 'Acidity (H⁺), Fe, Cu, Zn, Cd, Pb',
    sludgeProfile: 'High volume metal-hydroxide sludge requiring secure management',
    energyRequirement: 'Moderate (mixing, pumping, dewatering)',
    footprint: 'Compact engineered plant + sludge storage',
    bestSuitedContext: 'High-volume, strongly acidic active discharges requiring reliable pH control.',
  },
  {
    id: 'biological',
    code: 'B',
    name: 'Biological Treatment',
    category: 'Active / Passive',
    primaryMechanism: 'Microbial sulfate reduction via sulfate-reducing bacteria (SRB)',
    howItWorks:
      'Under anaerobic conditions supplied with an organic carbon source, sulfate-reducing bacteria convert dissolved sulfates (SO₄²⁻) into hydrogen sulfide (H₂S) and alkalinity; the sulfide then reacts with dissolved heavy metals to form dense, low-solubility metal sulfide precipitates.',
    steps: [
      'Pre-conditioning and delivery of AMD with biodegradable organic substrate.',
      'Anaerobic bioreactor zone where sulfate-reducing bacteria reduce SO₄²⁻ to sulfide.',
      'Generation of biological alkalinity that buffers and raises drainage pH.',
      'Reaction of dissolved heavy metals with sulfide to precipitate metal sulfides.',
      'Solid-liquid separation and optional polishing before controlled discharge.',
    ],
    advantages: [
      'Simultaneously targets dissolved sulfates and heavy metals.',
      'Produces denser, less voluminous metal sulfide precipitates than hydroxide sludge.',
      'Potential pathway toward selective metal recovery and circular resource use.',
    ],
    limitations: [
      'Sensitive to extreme acidity, low temperatures, and sudden hydraulic shocks.',
      'Requires ongoing organic electron-donor supply and careful microbial management.',
      'Slower start-up and reaction kinetics compared with chemical dosing.',
    ],
    environmentalBenefits: [
      'Addresses both sulfate salinity and metal toxicity through natural biogeochemical cycles.',
      'Can lower secondary sludge volume and support resource-recovery engineering.',
    ],
    targetContaminants: 'Sulfates (SO₄²⁻), Cu, Zn, Cd, Pb, Fe',
    sludgeProfile: 'Lower-volume, denser metal-sulfide precipitates',
    energyRequirement: 'Low to Moderate depending on bioreactor design',
    footprint: 'Moderate (bioreactors or permeable reactive zones)',
    bestSuitedContext: 'Sites prioritizing sulfate reduction alongside multi-metal capture and lower sludge bulk.',
  },
  {
    id: 'membrane',
    code: 'C',
    name: 'Membrane Filtration',
    category: 'Active',
    primaryMechanism: 'Pressure-driven selective separation (nanofiltration / reverse osmosis)',
    howItWorks:
      'Pre-treated mine water is pressurized across semi-permeable membranes engineered to allow purified water molecules to permeate while rejecting dissolved sulfate ions and heavy-metal ions into a concentrated brine stream.',
    steps: [
      'Pre-treatment (filtration and scale control) to remove suspended solids and iron precipitates.',
      'High-pressure pumping into selective membrane modules.',
      'Selective separation of clean permeate from dissolved sulfates and heavy metals.',
      'Post-treatment remineralization or pH balancing for reuse or discharge.',
      'Engineered management, evaporation, or treatment of concentrated reject brine.',
    ],
    advantages: [
      'Produces high-purity permeate suitable for industrial or agricultural water reuse.',
      'Effectively separates both dissolved sulfates and trace heavy metals.',
      'Modular, compact equipment footprint with precise quality monitoring.',
    ],
    limitations: [
      'High capital investment and significant pumping energy demand.',
      'Susceptible to gypsum scaling and membrane fouling without rigorous pre-treatment.',
      'Produces concentrated brine reject requiring environmentally safe management.',
    ],
    environmentalBenefits: [
      'Enables closed-loop water recycling, reducing freshwater withdrawal in mining regions.',
      'Protects sensitive downstream watersheds from both salinity and trace metals.',
    ],
    targetContaminants: 'Sulfates (SO₄²⁻), total dissolved solids, multi-valent heavy metals',
    sludgeProfile: 'Concentrated liquid brine reject + pre-treatment solids',
    energyRequirement: 'High (high-pressure pumping)',
    footprint: 'Compact modular skid footprint',
    bestSuitedContext: 'Water-scarce regions requiring high-quality water reuse and strict sulfate control.',
  },
  {
    id: 'adsorption',
    code: 'D',
    name: 'Adsorption',
    category: 'Active / Passive',
    primaryMechanism: 'Surface capture onto porous media such as activated carbon or biochar',
    howItWorks:
      'Contaminated mine water passes through packed columns or contact beds containing high-surface-area adsorbents—such as activated carbon, engineered biochar, or valorized industrial waste sorbents—which bind dissolved metal ions and selected contaminants onto active surface sites.',
    steps: [
      'Suspended-solids removal to prevent bed clogging.',
      'Controlled contact through packed-bed columns filled with activated carbon or biochar.',
      'Surface binding (ion exchange, complexation, electrostatic attraction) of dissolved contaminants.',
      'Breakthrough monitoring to detect media saturation.',
      'Media regeneration, metal recovery, or safe stabilization and disposal of spent sorbent.',
    ],
    advantages: [
      'Operationally straightforward and effective as a polishing stage for trace heavy metals.',
      'Biochar and waste-derived sorbents offer sustainable, lower-cost material pathways.',
      'Flexible modular deployment for small to medium contaminated flows.',
    ],
    limitations: [
      'Adsorbent capacity saturates over time, requiring regeneration or replacement.',
      'Competing ions and strongly acidic pH can reduce metal uptake efficiency.',
      'Spent contaminated media must be safely managed to avoid secondary pollution.',
    ],
    environmentalBenefits: [
      'Supports circular economy principles when agricultural waste biochar or industrial by-products are valorized.',
      'Polishes effluent to safeguard sensitive aquatic habitats.',
    ],
    targetContaminants: 'Dissolved heavy metals (Pb, Cd, Cu, Zn, Fe) and selected anions',
    sludgeProfile: 'Spent solid adsorbent media requiring regeneration or secure disposal',
    energyRequirement: 'Low to Moderate (feed pumping)',
    footprint: 'Compact packed-bed column units',
    bestSuitedContext: 'Polishing stage after neutralization or low-to-moderate metal-load streams.',
  },
  {
    id: 'wetlands',
    code: 'E',
    name: 'Constructed Wetlands',
    category: 'Passive',
    primaryMechanism: 'Integrated phytoremediation, microbial activity, and substrate filtration',
    howItWorks:
      'Engineered shallow basins planted with aquatic vegetation and layered organic/limestone substrates harness natural biological, chemical, and physical interactions—including microbial sulfate reduction, plant-root oxygenation, adsorption, and sedimentation—to attenuate pollutants passively.',
    steps: [
      'Influent distribution into an engineered shallow wetland cell.',
      'Substrate interaction (limestone / organic compost) buffers acidity and promotes microbial activity.',
      'Aquatic plants stabilize sediments, foster rhizosphere microbes, and take up selected trace elements.',
      'Natural precipitation, filtration, and biological retention trap metals in wetland sediments.',
      'Polished outflow exits through monitored discharge structures.',
    ],
    advantages: [
      'Low ongoing operational energy and chemical input requirements.',
      'Integrates naturally into post-mining landscapes while providing ecological co-benefits.',
      'Well suited for long-term passive polishing after active remediation.',
    ],
    limitations: [
      'Requires substantial land area and long hydraulic retention times.',
      'Performance varies with season, climate, and high-acidity shock loads.',
      'Accumulated metals in wetland sediments require long-term monitoring and eventual maintenance.',
    ],
    environmentalBenefits: [
      'Restores vegetated buffer zones and supports broader watershed resilience.',
      'Minimizes carbon footprint and reagent transport compared with purely active systems.',
    ],
    targetContaminants: 'Moderate acidity, Fe, Mn, trace heavy metals, polishing sulfates',
    sludgeProfile: 'Metal-enriched wetland sediment requiring periodic long-term stewardship',
    energyRequirement: 'Very Low (gravity-driven passive flow)',
    footprint: 'Large land area required',
    bestSuitedContext: 'Post-closure mine drainage with low-to-moderate flow and available land area.',
  },
];

export const ETHICS_PRINCIPLES: EthicsPrinciple[] = [
  {
    id: 'public-safety',
    number: '01',
    title: 'Public Safety',
    coreDuty: 'Protect people from contaminated water.',
    applicationToAmd:
      'Holding the safety, health, and welfare of communities paramount means treating drinking-water protection as non-negotiable—never compromising discharge standards to cut short-term operating costs.',
    engineeringQuestion:
      'Could any downstream household, school, or farm face contaminated water if this containment or treatment barrier fails?',
  },
  {
    id: 'environmental-responsibility',
    number: '02',
    title: 'Environmental Responsibility',
    coreDuty: 'Prevent pollution of rivers, soil and groundwater.',
    applicationToAmd:
      'Engineers must anticipate acid generation across the full mine lifecycle, preventing untreated leachate from entering surface water bodies, permeable aquifers, and fertile soils.',
    engineeringQuestion:
      'Are all hydrological pathways—surface runoff, seepage, and groundwater plumes—monitored and protected?',
  },
  {
    id: 'accountability',
    number: '03',
    title: 'Accountability',
    coreDuty: 'Take responsibility for treatment failures and environmental damage.',
    applicationToAmd:
      'Transparent reporting of monitoring anomalies, rapid corrective engineering during treatment upsets, and honest communication with regulators and affected communities uphold professional integrity.',
    engineeringQuestion:
      'When water-quality data signals a drift or failure, is it disclosed promptly and corrected transparently?',
  },
  {
    id: 'sustainability',
    number: '04',
    title: 'Sustainability',
    coreDuty: 'Use environmentally responsible treatment methods.',
    applicationToAmd:
      'Selecting energy-conscious processes, minimizing toxic secondary sludge, exploring resource recovery, and designing durable post-closure systems avoid shifting ecological burdens to future generations.',
    engineeringQuestion:
      'Does our treatment design solve today’s discharge without creating an unmanaged hazardous waste legacy tomorrow?',
  },
];

export const ETHICS_SCENARIOS: EthicsScenario[] = [
  {
    id: 'scenario-lime-budget',
    title: 'Scenario 1: Seasonal Monsoon Surge & Reagent Budget Pressure',
    context:
      'Heavy monsoon rainfall doubles acidic inflow into a mine treatment plant. Operations management suggests reducing lime dosing by 30% for two weeks to stay within quarterly chemical budgets, arguing river dilution will mask the lower pH.',
    options: [
      {
        id: 'opt-a',
        label: 'Approve reduced dosing temporarily and rely on river dilution',
        ethicalRating: 'Ethically Unacceptable',
        analysis:
          'Violates Public Safety and Environmental Responsibility. Dilution does not eliminate heavy-metal loading, harms aquatic organisms, and breaches professional ethics codes such as the ASCE Code of Ethics.',
      },
      {
        id: 'opt-b',
        label: 'Maintain full neutralization, activate equalization storage, and escalate budget/compliance risk in writing',
        ethicalRating: 'Aligned with Engineering Ethics',
        analysis:
          'Upholds Public Safety, Accountability, and legal responsibility. Documenting hydraulic surges and protecting discharge integrity ensures transparent engineering governance.',
      },
      {
        id: 'opt-c',
        label: 'Reduce lime slightly while increasing monitoring frequency only',
        ethicalRating: 'Partially Adequate — Requires Safeguards',
        analysis:
          'Monitoring alone cannot prevent acidic metal release. Any operational change must guarantee full compliance with water-quality protection thresholds first.',
      },
    ],
  },
  {
    id: 'scenario-sludge-disposal',
    title: 'Scenario 2: Metal-Rich Sludge Disposal After Neutralization',
    context:
      'Your lime-treatment plant successfully clarifies acidic drainage, but metal-rich hydroxide sludge is accumulating rapidly. A contractor offers a low-cost option to dump the dewatered sludge in an unlined quarry depression near a seasonal stream.',
    options: [
      {
        id: 'opt-a',
        label: 'Reject unlined disposal; specify engineered lined containment and evaluate metal recovery or stabilization',
        ethicalRating: 'Aligned with Engineering Ethics',
        analysis:
          'Embodies Environmental Responsibility and Sustainability. Unlined sludge can re-leach heavy metals under acidic rainfall, converting a water problem into long-term soil and groundwater contamination.',
      },
      {
        id: 'opt-b',
        label: 'Accept the unlined quarry temporarily while applying for a permanent facility later',
        ethicalRating: 'Ethically Unacceptable',
        analysis:
          'Even temporary unlined storage near a seasonal stream risks immediate runoff contamination and demonstrates a breakdown in Accountability.',
      },
    ],
  },
  {
    id: 'scenario-post-closure',
    title: 'Scenario 3: Mine Closure Planning & Long-Term Stewardship',
    context:
      'An ore deposit will be exhausted in three years. Hydrogeological models show pyrite oxidation will continue generating acidic seepage for decades after extraction ends.',
    options: [
      {
        id: 'opt-a',
        label: 'Design a hybrid closure strategy combining source control, passive wetlands, financial assurance, and long-term monitoring',
        ethicalRating: 'Aligned with Engineering Ethics',
        analysis:
          'Directly honors Intergenerational Equity and Sustainability—preventing the historic failures seen at Wheal Jane and Berkeley Pit when pumping stopped without durable post-closure systems.',
      },
      {
        id: 'opt-b',
        label: 'Turn off dewatering pumps upon closure and hand the site over without a treatment plan',
        ethicalRating: 'Ethically Unacceptable',
        analysis:
          'Repeats historical mine-closure disasters, violating Accountability and shifting severe remediation costs and health hazards onto future generations.',
      },
    ],
  },
];

export const ETHICS_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question:
      'Which primary chemical reaction represents the oxidation of pyrite (FeS₂) generating acid mine drainage?',
    options: [
      '2FeS₂ + 7O₂ + 2H₂O → 2FeSO₄ + 2H₂SO₄',
      'CaCO₃ + H₂O → Ca(OH)₂ + CO₂',
      'Fe₂O₃ + 3CO → 2Fe + 3CO₂',
      'NaCl + H₂O → NaOH + HCl',
    ],
    correctIndex: 0,
    explanation:
      'When pyrite (FeS₂) reacts with oxygen (O₂) and water (H₂O), it produces ferrous sulfate (FeSO₄) and sulfuric acid (H₂SO₄), driving acidification and metal leaching.',
    principleTag: 'Scientific Foundation',
  },
  {
    id: 'q2',
    question:
      'In the 1992 Wheal Jane Mine incident (United Kingdom), approximately how much acidic, metal-contaminated water was released into the Carnon River system?',
    options: [
      'Approximately 500,000 litres',
      'Approximately 5 million litres',
      'Approximately 50 million litres',
      'Approximately 500 million litres',
    ],
    correctIndex: 2,
    explanation:
      'Approximately 50 million litres of acidic, metal-laden water entered the Carnon River, Restronguet Creek, and Falmouth Bay after underground pumping ceased.',
    principleTag: 'Case Study Literacy',
  },
  {
    id: 'q3',
    question:
      'Which treatment technology specifically uses sulfate-reducing bacteria (SRB) to convert dissolved sulfates into sulfides that precipitate heavy metals?',
    options: [
      'Lime Chemical Neutralization',
      'Biological Treatment',
      'Activated Carbon Adsorption',
      'Mechanical Screening',
    ],
    correctIndex: 1,
    explanation:
      'Biological treatment harnesses anaerobic sulfate-reducing bacteria to convert sulfates (SO₄²⁻) into sulfides, which bind and precipitate dissolved heavy metals.',
    principleTag: 'Treatment Engineering',
  },
  {
    id: 'q4',
    question:
      'Why is safe management of metal-rich sludge an essential ethical obligation after chemical lime neutralization?',
    options: [
      'Sludge has no environmental impact once water looks clear',
      'Improperly disposed sludge can re-leach toxic metals into soil and groundwater, creating secondary pollution',
      'Sludge evaporates naturally within days',
      'Sludge is only regulated outside India',
    ],
    correctIndex: 1,
    explanation:
      'Circular responsibility requires treating waste containment and potential resource recovery as part of the ethical solution so removed metals do not re-enter ecosystems.',
    principleTag: 'Sustainability & Accountability',
  },
  {
    id: 'q5',
    question:
      'Which two foundational Indian environmental statutes specifically govern water pollution prevention and overarching environmental protection?',
    options: [
      'Water (Prevention and Control of Pollution) Act, 1974 and Environment (Protection) Act, 1986',
      'Factories Act, 1948 and Companies Act, 2013',
      'Motor Vehicles Act, 1988 and Electricity Act, 2003',
      'Patents Act, 1970 and Information Technology Act, 2000',
    ],
    correctIndex: 0,
    explanation:
      'The Water Act (1974) and Environment (Protection) Act (1986), together with clearances, pollution-control consents, and hazardous waste rules, form core legal pillars in India.',
    principleTag: 'Legal Responsibility',
  },
  {
    id: 'q6',
    question:
      'What does "Intergenerational Equity" require of environmental engineers managing acid mine drainage?',
    options: [
      'Maximizing ore extraction speed regardless of post-closure seepage',
      'Designing durable, long-lasting treatment systems that avoid shifting environmental burdens onto future generations',
      'Postponing water treatment until after mining companies close',
      'Relying exclusively on short-term emergency dilution',
    ],
    correctIndex: 1,
    explanation:
      'Intergenerational equity requires engineering resilient, well-funded systems so future generations inherit safe water rather than perpetual toxic drainage liabilities.',
    principleTag: 'Intergenerational Equity',
  },
];

export const INDIAN_LEGAL_FRAMEWORK: LegalItem[] = [
  {
    id: 'water-act-1974',
    title: 'Water (Prevention and Control of Pollution) Act, 1974',
    authorityOrScope: 'Central & State Pollution Control Boards (CPCB / SPCBs)',
    description:
      'Establishes institutional frameworks to prevent and control water pollution, maintain or restore wholesomeness of water, and regulate industrial and mining effluent discharges into streams, wells, and land.',
    engineeringRelevance:
      'Requires mine operators and engineers to obtain consent before discharging treated effluents and to keep discharge quality within stipulated standards.',
  },
  {
    id: 'epa-1986',
    title: 'Environment (Protection) Act, 1986',
    authorityOrScope: 'Umbrella Environmental Legislation in India',
    description:
      'Empowers the central government to set national environmental quality standards, regulate industrial locations, manage hazardous substances, and coordinate environmental protection measures.',
    engineeringRelevance:
      'Provides the statutory foundation for Environmental Impact Assessments (EIA), environmental standards, and waste-management rules applicable to mining sites.',
  },
  {
    id: 'env-clearances',
    title: 'Environmental Clearances (EC)',
    authorityOrScope: 'Pre-Project Appraisal & Environmental Management Plans',
    description:
      'Mandatory prior appraisal for covered mining and mineral-processing projects, evaluating baseline hydrology, acid-generation potential, mitigation designs, and post-closure rehabilitation plans.',
    engineeringRelevance:
      'Engineers must incorporate realistic AMD prevention, monitoring, and water-treatment provisions into Environmental Management Plans before project execution.',
  },
  {
    id: 'pollution-permissions',
    title: 'Pollution-Control Permissions (CTE / CTO)',
    authorityOrScope: 'Consent to Establish & Consent to Operate',
    description:
      'Site-specific authorizations issued by pollution-control authorities governing treatment infrastructure installation, discharge monitoring schedules, and periodic compliance reporting.',
    engineeringRelevance:
      'Ensures treatment facilities are actually built, commissioned, and continuously operated in alignment with approved engineering specifications.',
  },
  {
    id: 'sludge-disposal',
    title: 'Safe Disposal of Metal-Rich Sludge',
    authorityOrScope: 'Containment, Stabilization & Authorized Facilities',
    description:
      'Precipitated chemical and biological sludges from AMD treatment often concentrate arsenic, cadmium, lead, copper, zinc, and iron and must be isolated from surface runoff and groundwater.',
    engineeringRelevance:
      'Engineers must design lined containment, leachate collection, stabilization, or authorized disposal pathways to prevent secondary soil and water contamination.',
  },
  {
    id: 'waste-management',
    title: 'Applicable Waste-Management Requirements',
    authorityOrScope: 'Hazardous & Other Wastes Management Frameworks',
    description:
      'Encompasses classification, labeling, storage, manifest tracking, treatment, and environmentally sound disposal or co-processing of hazardous industrial and mining treatment residues.',
    engineeringRelevance:
      'Encourages waste minimization, responsible documentation, and where safe and compliant, circular resource recovery over open dumping.',
  },
];

// Clearly marked illustrative sample datasets for the educational monitoring dashboard
export const MONITORING_SAMPLES: MonitoringStationSample[] = [
  {
    id: 'influent',
    name: 'Station A — Raw Mine Adit Influent',
    role: 'Untreated Acidic Drainage Entry (Illustrative Sample)',
    ph: 2.9,
    sulfateMgL: 1680,
    heavyMetalIndex: 86,
    groundwaterStatus: 'Watch',
    riverStatus: 'Elevated',
    soilStatus: 'Elevated',
    plantStatus: 'Nominal',
    monthlyPh: [
      { month: 'Jan', value: 3.1 },
      { month: 'Feb', value: 3.0 },
      { month: 'Mar', value: 2.8 },
      { month: 'Apr', value: 2.7 },
      { month: 'May', value: 2.9 },
      { month: 'Jun', value: 2.9 },
    ],
    monthlySulfate: [
      { month: 'Jan', value: 1520 },
      { month: 'Feb', value: 1590 },
      { month: 'Mar', value: 1740 },
      { month: 'Apr', value: 1810 },
      { month: 'May', value: 1710 },
      { month: 'Jun', value: 1680 },
    ],
    notes:
      'Illustrative raw acidic inflow prior to treatment: strong mineral acidity and high dissolved sulfate/metal load require uninterrupted active neutralization and polishing.',
  },
  {
    id: 'effluent',
    name: 'Station B — Post-Treatment Discharge',
    role: 'Clarified & Polished Plant Outfall (Illustrative Sample)',
    ph: 7.3,
    sulfateMgL: 340,
    heavyMetalIndex: 11,
    groundwaterStatus: 'Nominal',
    riverStatus: 'Nominal',
    soilStatus: 'Nominal',
    plantStatus: 'Nominal',
    monthlyPh: [
      { month: 'Jan', value: 7.2 },
      { month: 'Feb', value: 7.4 },
      { month: 'Mar', value: 7.1 },
      { month: 'Apr', value: 7.3 },
      { month: 'May', value: 7.2 },
      { month: 'Jun', value: 7.3 },
    ],
    monthlySulfate: [
      { month: 'Jan', value: 360 },
      { month: 'Feb', value: 350 },
      { month: 'Mar', value: 390 },
      { month: 'Apr', value: 375 },
      { month: 'May', value: 345 },
      { month: 'Jun', value: 340 },
    ],
    notes:
      'Illustrative treated effluent demonstrating neutralized pH and sharply reduced dissolved metal index; sludge generated in settling tanks is routed to lined containment.',
  },
  {
    id: 'river',
    name: 'Station C — Downstream River Compliance Point',
    role: 'Receiving Surface Water Body (Illustrative Sample)',
    ph: 7.1,
    sulfateMgL: 185,
    heavyMetalIndex: 8,
    groundwaterStatus: 'Nominal',
    riverStatus: 'Nominal',
    soilStatus: 'Nominal',
    plantStatus: 'Nominal',
    monthlyPh: [
      { month: 'Jan', value: 7.1 },
      { month: 'Feb', value: 7.2 },
      { month: 'Mar', value: 7.0 },
      { month: 'Apr', value: 6.9 },
      { month: 'May', value: 7.1 },
      { month: 'Jun', value: 7.1 },
    ],
    monthlySulfate: [
      { month: 'Jan', value: 175 },
      { month: 'Feb', value: 180 },
      { month: 'Mar', value: 210 },
      { month: 'Apr', value: 220 },
      { month: 'May', value: 190 },
      { month: 'Jun', value: 185 },
    ],
    notes:
      'Illustrative downstream river station confirming stable near-neutral pH and aquatic habitat protection during controlled plant operation.',
  },
  {
    id: 'borehole',
    name: 'Station D — Perimeter Groundwater Borehole',
    role: 'Subsurface Aquifer Early-Warning Well (Illustrative Sample)',
    ph: 5.8,
    sulfateMgL: 520,
    heavyMetalIndex: 34,
    groundwaterStatus: 'Watch',
    riverStatus: 'Nominal',
    soilStatus: 'Watch',
    plantStatus: 'Nominal',
    monthlyPh: [
      { month: 'Jan', value: 6.4 },
      { month: 'Feb', value: 6.2 },
      { month: 'Mar', value: 6.1 },
      { month: 'Apr', value: 5.9 },
      { month: 'May', value: 5.8 },
      { month: 'Jun', value: 5.8 },
    ],
    monthlySulfate: [
      { month: 'Jan', value: 410 },
      { month: 'Feb', value: 435 },
      { month: 'Mar', value: 460 },
      { month: 'Apr', value: 495 },
      { month: 'May', value: 510 },
      { month: 'Jun', value: 520 },
    ],
    notes:
      'Illustrative early-warning seepage drift: slight downward pH trend and rising sulfate trigger engineering inspection of tailings liner integrity and interception pumping.',
  },
];

export const MONITORING_CHALLENGES = [
  {
    title: 'High Treatment and Maintenance Costs',
    detail:
      'Continuous chemical reagents, pumping energy, instrumentation calibration, and skilled staffing impose substantial multi-decade financial commitments.',
  },
  {
    title: 'Continuous Formation of Acidic Wastewater',
    detail:
      'Sulfide oxidation persists long after active mining ends, turning AMD into a chronic hydrogeological challenge rather than a one-time spill.',
  },
  {
    title: 'Multi-Contaminant Removal Complexity',
    detail:
      'Simultaneously removing persistent dissolved sulfates (SO₄²⁻) alongside diverse heavy metals with different precipitation chemistries often requires integrated multi-stage treatment.',
  },
  {
    title: 'Safe Disposal of Toxic Metal-Rich Sludge',
    detail:
      'Neutralization transfers metals from water into solid sludge; without engineered containment, stabilization, or resource recovery, sludge poses secondary environmental risks.',
  },
];

export const RECOMMENDATIONS = [
  {
    number: '01',
    title: 'Cost-Effective and Eco-Friendly Treatment Methods',
    detail:
      'Adopt hybrid active-passive treatment trains, biochar/waste-derived adsorbents, and biological sulfate reduction where site hydrology allows, lowering energy and reagent burdens.',
  },
  {
    number: '02',
    title: 'Regular Water-Quality Testing',
    detail:
      'Maintain transparent, scheduled testing of pH, sulfates, and heavy metals across mine inflows, treatment discharges, rivers, groundwater boreholes, and adjacent soils.',
  },
  {
    number: '03',
    title: 'Proper Waste and Sludge Disposal',
    detail:
      'Isolate metal-rich treatment sludges in engineered lined containment or authorized hazardous-waste facilities, and evaluate safe stabilization or metal recovery pathways.',
  },
  {
    number: '04',
    title: 'Sustainable Mining Practices',
    detail:
      'Integrate acid-prevention strategies from project inception—including selective sulfide encapsulation, clean-water diversion, and progressive site rehabilitation.',
  },
  {
    number: '05',
    title: 'Long-Term Environmental Monitoring',
    detail:
      'Establish funded post-closure monitoring networks and institutional governance so environmental stewardship endures decades after ore extraction concludes.',
  },
  {
    number: '06',
    title: 'Prioritize Public Health and Ecological Protection',
    detail:
      'Place community drinking-water security, aquatic biodiversity, and water justice above short-term cost reductions in every engineering decision.',
  },
];

export const CONCLUSION_PILLARS = [
  {
    title: 'Core Obligation',
    body: 'Sulfate and heavy-metal removal is a fundamental duty to protect public health, ecosystems and water justice.',
  },
  {
    title: 'Intergenerational Equity',
    body: 'Engineers must design long-lasting treatment systems to prevent shifting environmental burdens onto future generations.',
  },
  {
    title: 'Circular Responsibility',
    body: 'Transitioning from waste disposal to resource recovery can reduce secondary environmental impacts.',
  },
];

export const CLOSING_STATEMENT =
  'Our true measure of success is not just how well we extract resources today, but how safely we return water to tomorrow.';

export const ACADEMIC_REFERENCES = [
  {
    id: 'ref-1',
    number: 1,
    citation:
      'Kefeni, K. K., Msagati, T. A. M., & Mamba, B. B. (2017). Acid mine drainage: Prevention, treatment options, and resource recovery: A review. Journal of Cleaner Production, 151, 475–493.',
    focus: 'Comprehensive review of AMD prevention, active/passive treatment options, and circular resource recovery.',
  },
  {
    id: 'ref-2',
    number: 2,
    citation:
      'Skousen, J., Zipf, A., & Ziemkiewicz, (2017). Acid mine drainage treatment. In Bio-Geotechnologies for Mine Site Rehabilitation (pp. 211–234). Elsevier.',
    focus: 'Engineering design and field application of chemical and passive AMD treatment systems for mine rehabilitation.',
  },
  {
    id: 'ref-3',
    number: 3,
    citation:
      'Simate, G. S., & Ndlovu, S. (2014). The removal of heavy metals in a packed bed column using industrial wastes: An ethical and sustainable approach. Journal of Hazardous Materials, 272, 48–56.',
    focus: 'Ethical and sustainable heavy-metal adsorption in packed-bed columns using valorized industrial waste materials.',
  },
  {
    id: 'ref-4',
    number: 4,
    citation: 'American Society of Civil Engineers (ASCE). (2020). Code of Ethics.',
    focus: 'Foundational professional ethical canons emphasizing public health, safety, welfare, sustainability, and accountability.',
  },
];
