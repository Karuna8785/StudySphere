import type { Badge, Milestone, GamificationState } from '../types';
import { toISODate, addDays } from '../utils/dateUtils';

export function recordStudyActivity(
  state: GamificationState,
  pointsEarned: number,
  minutesEarned = 10,
  todayIso: string = toISODate(),
): GamificationState {
  const alreadyActiveToday = state.activeDates.includes(todayIso);
  const yesterday = addDays(todayIso, -1);

  let currentStreak = state.currentStreak;
  if (!alreadyActiveToday) {
    if (state.lastActiveDate === yesterday) {
      currentStreak += 1;
    } else if (state.lastActiveDate !== todayIso) {
      currentStreak = 1;
    }
  }

  const activeDates = alreadyActiveToday
    ? state.activeDates
    : [...state.activeDates, todayIso];

  return {
    points: state.points + pointsEarned,
    currentStreak,
    longestStreak: Math.max(state.longestStreak, currentStreak),
    lastActiveDate: todayIso,
    activeDates,
    totalStudyMinutes: state.totalStudyMinutes + minutesEarned,
  };
}

export function evaluateBadges(params: {
  documentsCount: number;
  quizzesCount: number;
  highScoreQuizzes: number;
  masteredFlashcards: number;
  currentStreak: number;
  points: number;
}): Badge[] {
  return [
    {
      id: 'badge-first-doc',
      title: 'Knowledge Collector',
      description: 'Upload or maintain 3+ study documents',
      icon: 'BookOpen',
      unlocked: params.documentsCount >= 3,
      progress: Math.min(params.documentsCount, 3),
      target: 3,
    },
    {
      id: 'badge-quiz-starter',
      title: 'Quiz Challenger',
      description: 'Complete 3 AI-generated quizzes',
      icon: 'CheckCircle2',
      unlocked: params.quizzesCount >= 3,
      progress: Math.min(params.quizzesCount, 3),
      target: 3,
    },
    {
      id: 'badge-ace',
      title: 'Honor Roll Ace',
      description: 'Score 85%+ on a quiz',
      icon: 'Award',
      unlocked: params.highScoreQuizzes >= 1,
      progress: Math.min(params.highScoreQuizzes, 1),
      target: 1,
    },
    {
      id: 'badge-flash-pro',
      title: 'Memory Architect',
      description: 'Master 5 spaced-repetition flashcards',
      icon: 'Layers',
      unlocked: params.masteredFlashcards >= 5,
      progress: Math.min(params.masteredFlashcards, 5),
      target: 5,
    },
    {
      id: 'badge-streak-7',
      title: '7-Day Consistency',
      description: 'Maintain a 7-day daily study streak',
      icon: 'Flame',
      unlocked: params.currentStreak >= 7,
      progress: Math.min(params.currentStreak, 7),
      target: 7,
    },
    {
      id: 'badge-scholar-500',
      title: 'StudySphere Scholar',
      description: 'Earn 500 learning points (XP)',
      icon: 'Sparkles',
      unlocked: params.points >= 500,
      progress: Math.min(params.points, 500),
      target: 500,
    },
  ];
}

export function evaluateMilestones(points: number): Milestone[] {
  const tiers = [
    { id: 'm1', title: 'Apprentice Learner', pointsRequired: 100, rewardText: 'Unlocked Study Consistency Tracker' },
    { id: 'm2', title: 'Focused Scholar', pointsRequired: 300, rewardText: 'Unlocked Honor Roll Target' },
    { id: 'm3', title: 'Master Strategist', pointsRequired: 600, rewardText: 'Unlocked Exam Readiness Seal' },
    { id: 'm4', title: 'Grand Polymath', pointsRequired: 1000, rewardText: 'Top 1% StudySphere Distinction' },
  ];
  return tiers.map((t) => ({ ...t, reached: points >= t.pointsRequired }));
}
