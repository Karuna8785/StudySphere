import { describe, it, expect } from 'vitest';
import { recordStudyActivity, evaluateBadges } from '../src/services/gamificationEngine';

describe('gamificationEngine', () => {
  it('increments streak on consecutive days and unlocks badges', () => {
    const state = recordStudyActivity(
      {
        points: 100,
        currentStreak: 6,
        longestStreak: 6,
        lastActiveDate: '2026-12-09',
        activeDates: ['2026-12-09'],
        totalStudyMinutes: 120,
      },
      40,
      15,
      '2026-12-10',
    );
    expect(state.currentStreak).toBe(7);
    expect(state.points).toBe(140);
    const badges = evaluateBadges({
      documentsCount: 3,
      quizzesCount: 3,
      highScoreQuizzes: 1,
      masteredFlashcards: 5,
      currentStreak: state.currentStreak,
      points: 500,
    });
    expect(badges.every((b) => b.unlocked)).toBe(true);
  });
});
