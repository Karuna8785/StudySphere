import type {
  AppNotification,
  ExamGoal,
  Flashcard,
  QuizAttempt,
  WeeklyReport,
  AnalyticsSnapshot,
} from '../types';
import { daysUntil, toISODate, addDays } from '../utils/dateUtils';
import { generateId } from '../utils/idGenerator';

export function buildSmartNotifications(
  exams: ExamGoal[],
  flashcards: Flashcard[],
  currentStreak: number,
): AppNotification[] {
  const today = toISODate();
  const notifications: AppNotification[] = [];

  const dueCards = flashcards.filter((c) => c.nextReviewDate <= today);
  if (dueCards.length > 0) {
    notifications.push({
      id: generateId('notif'),
      title: 'Spaced Repetition Due',
      message: `You have ${dueCards.length} flashcard${dueCards.length > 1 ? 's' : ''} due for revision today.`,
      category: 'revision',
      createdAt: new Date().toISOString(),
      read: false,
      actionModule: 'flashcards',
    });
  }

  for (const exam of exams) {
    const remaining = daysUntil(exam.examDate);
    if (remaining >= 0 && remaining <= 10) {
      notifications.push({
        id: generateId('notif'),
        title: `Upcoming Exam: ${exam.examTitle}`,
        message: `${exam.subject} exam is in ${remaining} day${remaining === 1 ? '' : 's'}. Target score: ${exam.targetScore}%.`,
        category: 'exam',
        createdAt: new Date().toISOString(),
        read: false,
        actionModule: 'planner',
      });
    }
  }

  notifications.push({
    id: generateId('notif'),
    title: 'Daily Study Reminder',
    message: `Keep your ${currentStreak}-day streak alive! Complete a quick quiz or 5 flashcards today.`,
    category: 'reminder',
    createdAt: new Date().toISOString(),
    read: false,
    actionModule: 'quiz',
  });

  return notifications;
}

export function buildWeeklyReport(
  attempts: QuizAttempt[],
  flashcards: Flashcard[],
  analytics: AnalyticsSnapshot,
  currentStreak: number,
): WeeklyReport {
  const today = toISODate();
  const weekStart = addDays(today, -6);

  const recentAttempts = attempts.filter(
    (a) => a.completedAt.slice(0, 10) >= weekStart,
  );
  const reviewedThisWeek = flashcards.filter(
    (c) => c.lastReviewedAt && c.lastReviewedAt.slice(0, 10) >= weekStart,
  ).length;

  const sortedSubjects = [...analytics.subjectPerformances].sort(
    (a, b) => b.averageScore - a.averageScore,
  );

  return {
    weekStart,
    weekEnd: today,
    quizzesCompleted: recentAttempts.length,
    averageQuizScore: analytics.overallAverageScore,
    flashcardsReviewed: reviewedThisWeek,
    studyMinutesLogged: analytics.totalStudyMinutes,
    currentStreak,
    topSubject: sortedSubjects[0]?.subject ?? 'N/A',
    focusSubject: analytics.weakAreas[0]?.subject ?? 'All on track',
  };
}
