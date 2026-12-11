import { describe, it, expect } from 'vitest';
import { computeAnalyticsSnapshot } from '../src/services/analyticsEngine';
import { SAMPLE_DOCUMENTS } from '../src/data/sampleMaterials';

describe('analyticsEngine', () => {
  it('identifies weak areas when quiz average is below 75%', () => {
    const snap = computeAnalyticsSnapshot(
      SAMPLE_DOCUMENTS,
      [
        {
          id: 'q1',
          documentId: 'doc-cs-201',
          documentTitle: 'DS',
          subject: 'Computer Science',
          difficulty: 'medium',
          questions: [],
          userAnswers: {},
          score: 2,
          totalQuestions: 5,
          percentage: 40,
          durationSeconds: 100,
          completedAt: new Date().toISOString(),
        },
      ],
      [],
      60,
    );
    expect(snap.weakAreas.some((w) => w.subject === 'Computer Science')).toBe(true);
  });
});
