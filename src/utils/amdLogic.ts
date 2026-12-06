import {
  ACADEMIC_REFERENCES,
  CASE_STUDIES,
  CLOSING_STATEMENT,
  CONCLUSION_PILLARS,
  ETHICS_PRINCIPLES,
  FORMATION_STAGES,
  INDIAN_LEGAL_FRAMEWORK,
  POLLUTANTS,
  PROJECT_METADATA,
  QuizQuestion,
  RECOMMENDATIONS,
  TREATMENT_TECHNOLOGIES,
} from '../data/amdContent';

export interface AmdSimulationInput {
  /** 0 to 100 percentage of exposed pyrite / sulfide rock */
  pyriteExposure: number;
  /** 0 to 100 percentage of oxygen availability */
  oxygenLevel: number;
  /** 0 to 100 percentage of water infiltration */
  waterInfiltration: number;
}

export interface AmdSimulationResult {
  /** Illustrative reaction intensity index (0-100) for educational demonstration */
  oxidationIndex: number;
  /** Illustrative modeled pH estimate (2.2 to 7.2) — educational model, not field data */
  illustrativePh: number;
  /** Qualitative acid generation level */
  acidityBand: 'Near Neutral' | 'Mildly Acidic' | 'Strongly Acidic' | 'Severely Acidic';
  /** Qualitative heavy-metal mobility risk */
  metalMobilityRisk: 'Low' | 'Moderate' | 'Elevated' | 'Severe';
  /** Illustrative sulfuric acid intensity (0-100) */
  sulfuricAcidIndex: number;
  /** Active stage 1..6 corresponding to current oxidation severity */
  recommendedStage: number;
  /** Limiting factor explanation for educational feedback */
  limitingFactorNote: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Deterministic educational model illustrating how pyrite exposure, oxygen,
 * and water infiltration interact in 2FeS2 + 7O2 + 2H2O -> 2FeSO4 + 2H2SO4.
 * Outputs are clearly identified as illustrative educational estimates.
 */
export function simulateAmdChemistry(input: AmdSimulationInput): AmdSimulationResult {
  const pyrite = clamp(input.pyriteExposure, 0, 100);
  const oxygen = clamp(input.oxygenLevel, 0, 100);
  const water = clamp(input.waterInfiltration, 0, 100);

  // Geometric-weighted interaction: all three reactants are required for strong oxidation
  const productFactor = Math.pow((pyrite / 100) * (oxygen / 100) * (water / 100), 1 / 3);
  const weightedMean = (pyrite * 0.4 + oxygen * 0.35 + water * 0.25) / 100;
  const oxidationIndex = Math.round(clamp((productFactor * 0.72 + weightedMean * 0.28) * 100, 0, 100));

  // If any core reactant is zero, active pyrite oxidation halts
  const effectiveIndex = pyrite === 0 || oxygen === 0 || water === 0 ? 0 : oxidationIndex;

  // Map 0..100 index onto illustrative educational pH 7.2 down to 2.2
  const illustrativePh = Number((7.2 - (effectiveIndex / 100) * 5.0).toFixed(1));
  const sulfuricAcidIndex = effectiveIndex;

  let acidityBand: AmdSimulationResult['acidityBand'] = 'Near Neutral';
  let metalMobilityRisk: AmdSimulationResult['metalMobilityRisk'] = 'Low';
  let recommendedStage = 1;

  if (effectiveIndex === 0) {
    acidityBand = 'Near Neutral';
    metalMobilityRisk = 'Low';
    recommendedStage = pyrite > 0 ? 1 : 1;
  } else if (effectiveIndex < 30) {
    acidityBand = 'Mildly Acidic';
    metalMobilityRisk = 'Moderate';
    recommendedStage = 2;
  } else if (effectiveIndex < 55) {
    acidityBand = 'Strongly Acidic';
    metalMobilityRisk = 'Elevated';
    recommendedStage = 4;
  } else if (effectiveIndex < 78) {
    acidityBand = 'Strongly Acidic';
    metalMobilityRisk = 'Elevated';
    recommendedStage = 5;
  } else {
    acidityBand = 'Severely Acidic';
    metalMobilityRisk = 'Severe';
    recommendedStage = 6;
  }

  let limitingFactorNote =
    'All three reactants (pyrite, oxygen, and water) are abundant, accelerating sulfuric acid generation and metal leaching.';
  if (pyrite === 0) {
    limitingFactorNote =
      'No exposed sulfide minerals: without pyrite (FeS₂), oxidative sulfuric acid generation does not initiate.';
  } else if (oxygen === 0) {
    limitingFactorNote =
      'Oxygen excluded: limiting O₂ ingress is a core source-control strategy to suppress pyrite oxidation.';
  } else if (water === 0) {
    limitingFactorNote =
      'Water excluded: diverting rainwater away from exposed sulfides inhibits reaction and prevents downstream migration.';
  } else if (oxygen <= pyrite && oxygen <= water && oxygen < 40) {
    limitingFactorNote =
      'Oxygen availability is currently the primary limiting factor slowing pyrite oxidation.';
  } else if (water <= pyrite && water <= oxygen && water < 40) {
    limitingFactorNote =
      'Water infiltration is currently limiting both acid formation and contaminant transport.';
  } else if (pyrite < 40) {
    limitingFactorNote =
      'Limited pyrite surface exposure restricts overall acid generation potential.';
  }

  return {
    oxidationIndex: effectiveIndex,
    illustrativePh,
    acidityBand,
    metalMobilityRisk,
    sulfuricAcidIndex,
    recommendedStage,
    limitingFactorNote,
  };
}

export interface SearchDocument {
  id: string;
  sectionId: string;
  sectionTitle: string;
  title: string;
  snippet: string;
  keywords: string;
}

export function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [
    {
      id: 'sec-intro',
      sectionId: 'introduction',
      sectionTitle: 'Introduction',
      title: 'Introduction to Acid Mine Drainage (AMD)',
      snippet:
        'Acid Mine Drainage (AMD) is acidic wastewater formed when sulfide minerals such as pyrite react with air and water during mining activities.',
      keywords: 'amd pyrite sulfide wastewater rivers groundwater soil responsibility',
    },
    ...FORMATION_STAGES.map((stage) => ({
      id: `stage-${stage.step}`,
      sectionId: 'amd-formation',
      sectionTitle: 'AMD Formation',
      title: `Step ${stage.step}: ${stage.title}`,
      snippet: stage.summary,
      keywords: `${stage.dominantSpecies} ${stage.mechanism} 2FeS2 7O2 2H2O 2FeSO4 2H2SO4 sulfuric acid`,
    })),
    ...POLLUTANTS.map((p) => ({
      id: `pollutant-${p.id}`,
      sectionId: 'pollutants-impacts',
      sectionTitle: 'Pollutants & Impacts',
      title: `${p.name} (${p.symbol}) — ${p.category}`,
      snippet: p.environmentalSignificance,
      keywords: `${p.symbol} ${p.name} ${p.potentialHealthConcerns} ${p.sourceNote} kidney liver nervous system`,
    })),
    ...CASE_STUDIES.map((c) => ({
      id: `case-${c.id}`,
      sectionId: 'case-studies',
      sectionTitle: 'Case Studies',
      title: `${c.name} — ${c.location} (${c.yearHighlight})`,
      snippet: c.problemOverview,
      keywords: `${c.affectedWaterBodies} ${c.pollutantsPresent.join(' ')} ${c.engineeringSolution} ${c.keyMetricValue}`,
    })),
    ...TREATMENT_TECHNOLOGIES.map((t) => ({
      id: `treat-${t.id}`,
      sectionId: 'treatment-technologies',
      sectionTitle: 'Treatment Technologies',
      title: `${t.code}. ${t.name} (${t.category})`,
      snippet: t.howItWorks,
      keywords: `${t.primaryMechanism} ${t.targetContaminants} lime bacteria membrane biochar wetlands`,
    })),
    ...ETHICS_PRINCIPLES.map((e) => ({
      id: `ethics-${e.id}`,
      sectionId: 'engineering-ethics',
      sectionTitle: 'Engineering Ethics',
      title: `${e.number}. ${e.title}`,
      snippet: `${e.coreDuty} ${e.applicationToAmd}`,
      keywords: 'ethics public safety environmental responsibility accountability sustainability asce quiz',
    })),
    ...INDIAN_LEGAL_FRAMEWORK.map((l) => ({
      id: `legal-${l.id}`,
      sectionId: 'legal-framework',
      sectionTitle: 'Legal Framework in India',
      title: l.title,
      snippet: l.description,
      keywords: `${l.authorityOrScope} ${l.engineeringRelevance} 1974 1986 india sludge clearance`,
    })),
    {
      id: 'sec-monitoring',
      sectionId: 'monitoring',
      sectionTitle: 'Monitoring & Challenges',
      title: 'Environmental Monitoring Dashboard & Challenges',
      snippet:
        'Illustrative monitoring of water pH, sulfate concentration, heavy metals, groundwater, rivers, soil, and treatment plant performance.',
      keywords: 'dashboard sample data ph sulfate monitoring cost sludge toxic',
    },
    ...RECOMMENDATIONS.map((r) => ({
      id: `rec-${r.number}`,
      sectionId: 'recommendations',
      sectionTitle: 'Recommendations',
      title: r.title,
      snippet: r.detail,
      keywords: 'recommendation eco-friendly testing waste disposal sustainable mining',
    })),
    {
      id: 'sec-conclusion',
      sectionId: 'conclusion',
      sectionTitle: 'Conclusion',
      title: 'Core Obligation, Intergenerational Equity & Circular Responsibility',
      snippet: CLOSING_STATEMENT,
      keywords: 'water justice intergenerational equity circular responsibility resource recovery',
    },
    ...ACADEMIC_REFERENCES.map((ref) => ({
      id: ref.id,
      sectionId: 'references',
      sectionTitle: 'References',
      title: `Reference [${ref.number}]`,
      snippet: ref.citation,
      keywords: `${ref.citation} ${ref.focus}`,
    })),
  ];

  return docs;
}

export function searchPlatformContent(query: string, docs: SearchDocument[]): SearchDocument[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [];
  }
  const tokens = normalized.split(/\s+/).filter(Boolean);

  return docs
    .map((doc) => {
      const haystack = `${doc.title} ${doc.sectionTitle} ${doc.snippet} ${doc.keywords}`.toLowerCase();
      const titleLower = doc.title.toLowerCase();
      let score = 0;

      for (const token of tokens) {
        if (!haystack.includes(token)) {
          return { doc, score: 0 };
        }
        score += titleLower.includes(token) ? 3 : 1;
      }

      if (titleLower.includes(normalized)) {
        score += 4;
      }
      return { doc, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.doc);
}

export interface QuizEvaluation {
  answeredCount: number;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  isComplete: boolean;
  readinessLabel: string;
}

export function evaluateEthicsQuiz(
  answers: Record<string, number>,
  questions: QuizQuestion[]
): QuizEvaluation {
  const totalQuestions = questions.length;
  let answeredCount = 0;
  let correctCount = 0;

  for (const q of questions) {
    if (typeof answers[q.id] === 'number') {
      answeredCount += 1;
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    }
  }

  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const isComplete = answeredCount === totalQuestions && totalQuestions > 0;

  let readinessLabel = 'In Progress';
  if (isComplete) {
    if (percentage >= 85) {
      readinessLabel = 'Strong Ethical & Technical Mastery';
    } else if (percentage >= 65) {
      readinessLabel = 'Solid Foundation — Review Missed Concepts';
    } else {
      readinessLabel = 'Needs Review — Revisit Key Modules';
    }
  }

  return {
    answeredCount,
    totalQuestions,
    correctCount,
    percentage,
    isComplete,
    readinessLabel,
  };
}

export function buildProjectSummaryText(): string {
  const lines: string[] = [
    '====================================================================',
    PROJECT_METADATA.fullAcademicTitle.toUpperCase(),
    '====================================================================',
    '',
    `Student:         ${PROJECT_METADATA.student}`,
    `Register Number: ${PROJECT_METADATA.registerNumber}`,
    `Institution:     ${PROJECT_METADATA.institution}`,
    `Project Guide:   ${PROJECT_METADATA.guide}`,
    '',
    '1. INTRODUCTION TO ACID MINE DRAINAGE (AMD)',
    'Acid Mine Drainage (AMD) is acidic wastewater formed when sulfide minerals',
    'such as pyrite (FeS2) react with atmospheric oxygen and water during mining.',
    'Primary Reaction: 2FeS2 + 7O2 + 2H2O -> 2FeSO4 + 2H2SO4',
    '',
    '2. KEY CONTAMINANTS',
    ...POLLUTANTS.map((p) => `- ${p.name} (${p.symbol}): ${p.environmentalSignificance}`),
    '',
    '3. REAL-WORLD CASE STUDIES',
    ...CASE_STUDIES.map(
      (c) => `- ${c.name} (${c.location}, ${c.yearHighlight}): ${c.keyMetricLabel}: ${c.keyMetricValue}. ${c.engineeringSolution}`
    ),
    '',
    '4. TREATMENT TECHNOLOGIES',
    ...TREATMENT_TECHNOLOGIES.map((t) => `- ${t.code}. ${t.name} [${t.category}]: ${t.primaryMechanism}`),
    '',
    '5. ENGINEERING ETHICS PRINCIPLES',
    ...ETHICS_PRINCIPLES.map((e) => `- ${e.title}: ${e.coreDuty}`),
    '',
    '6. LEGAL FRAMEWORK IN INDIA (EDUCATIONAL OVERVIEW — NOT LEGAL ADVICE)',
    ...INDIAN_LEGAL_FRAMEWORK.map((l) => `- ${l.title}: ${l.description}`),
    '',
    '7. RECOMMENDATIONS',
    ...RECOMMENDATIONS.map((r) => `- ${r.number}. ${r.title}: ${r.detail}`),
    '',
    '8. CONCLUSION',
    ...CONCLUSION_PILLARS.map((p) => `- ${p.title}: ${p.body}`),
    '',
    `"${CLOSING_STATEMENT}"`,
    '',
    '9. REFERENCES',
    ...ACADEMIC_REFERENCES.map((r) => `[${r.number}] ${r.citation}`),
    '',
  ];

  return lines.join('\n');
}
