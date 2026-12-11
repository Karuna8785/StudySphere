import { describe, it, expect } from 'vitest';
import { generateAutomatedStudyPlan } from '../src/services/plannerEngine';
import { SAMPLE_DOCUMENTS, SAMPLE_EXAMS, SAMPLE_PRIORITIES } from '../src/data/sampleMaterials';

describe('plannerEngine', () => {
  it('generates multi-day prioritized study sessions', () => {
    const sessions = generateAutomatedStudyPlan(
      SAMPLE_EXAMS,
      SAMPLE_PRIORITIES,
      SAMPLE_DOCUMENTS,
      90,
      5,
    );
    expect(sessions.length).toBeGreaterThanOrEqual(5);
  });
});
