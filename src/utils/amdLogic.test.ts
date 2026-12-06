import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProjectSummaryText,
  buildSearchIndex,
  evaluateEthicsQuiz,
  searchPlatformContent,
  simulateAmdChemistry,
} from './amdLogic';
import { ETHICS_QUIZ, PROJECT_METADATA } from '../data/amdContent';

test('simulateAmdChemistry halts oxidation when any essential reactant is zero', () => {
  const noOxygen = simulateAmdChemistry({
    pyriteExposure: 90,
    oxygenLevel: 0,
    waterInfiltration: 85,
  });
  assert.equal(noOxygen.oxidationIndex, 0);
  assert.equal(noOxygen.illustrativePh, 7.2);
  assert.equal(noOxygen.acidityBand, 'Near Neutral');
  assert.equal(noOxygen.metalMobilityRisk, 'Low');
});

test('simulateAmdChemistry yields severe acidity and high metal mobility at high inputs', () => {
  const highAmd = simulateAmdChemistry({
    pyriteExposure: 95,
    oxygenLevel: 90,
    waterInfiltration: 90,
  });
  assert.ok(highAmd.oxidationIndex >= 80);
  assert.ok(highAmd.illustrativePh <= 3.2);
  assert.equal(highAmd.acidityBand, 'Severely Acidic');
  assert.equal(highAmd.metalMobilityRisk, 'Severe');
  assert.equal(highAmd.recommendedStage, 6);
});

test('searchPlatformContent finds case studies, laws, and chemical equations accurately', () => {
  const index = buildSearchIndex();
  const whealResults = searchPlatformContent('Wheal Jane', index);
  assert.ok(whealResults.length >= 1);
  assert.equal(whealResults[0].sectionId, 'case-studies');

  const lawResults = searchPlatformContent('1974', index);
  assert.ok(lawResults.some((item) => item.sectionId === 'legal-framework'));

  const emptyResults = searchPlatformContent('   ', index);
  assert.equal(emptyResults.length, 0);
});

test('evaluateEthicsQuiz computes accurate totals and completion status', () => {
  const partial = evaluateEthicsQuiz({ q1: 0, q2: 1 }, ETHICS_QUIZ);
  assert.equal(partial.answeredCount, 2);
  assert.equal(partial.correctCount, 1);
  assert.equal(partial.isComplete, false);

  const allCorrect: Record<string, number> = {};
  for (const q of ETHICS_QUIZ) {
    allCorrect[q.id] = q.correctIndex;
  }
  const perfect = evaluateEthicsQuiz(allCorrect, ETHICS_QUIZ);
  assert.equal(perfect.isComplete, true);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.correctCount, ETHICS_QUIZ.length);
});

test('buildProjectSummaryText includes academic attribution, reaction, and closing quote', () => {
  const summary = buildProjectSummaryText();
  assert.ok(summary.includes(PROJECT_METADATA.student));
  assert.ok(summary.includes(PROJECT_METADATA.registerNumber));
  assert.ok(summary.includes('2FeS2 + 7O2 + 2H2O -> 2FeSO4 + 2H2SO4'));
  assert.ok(summary.includes('how safely we return water to tomorrow'));
});
