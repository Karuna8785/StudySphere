import type {
  ExamGoal,
  SubjectPriority,
  StudySession,
  StudyDocument,
} from '../types';
import { addDays, daysUntil, toISODate } from '../utils/dateUtils';
import { generateId } from '../utils/idGenerator';

const PRIORITY_WEIGHT = {
  high: 3,
  medium: 2,
  low: 1,
};

const ACTIVITIES: StudySession['activityType'][] = [
  'reading',
  'flashcards',
  'quiz',
  'revision',
];

export function generateAutomatedStudyPlan(
  exams: ExamGoal[],
  priorities: SubjectPriority[],
  documents: StudyDocument[],
  dailyTargetMinutes: number,
  daysToGenerate = 7,
): StudySession[] {
  const subjects = new Set<string>([
    ...priorities.map((p) => p.subject),
    ...exams.map((e) => e.subject),
    ...documents.map((d) => d.subject),
  ]);

  const subjectList = Array.from(subjects);
  if (subjectList.length === 0) return [];

  const weightedPool: string[] = [];
  for (const subj of subjectList) {
    const p = priorities.find((pr) => pr.subject === subj)?.priority ?? 'medium';
    const upcomingExam = exams.find((e) => e.subject === subj);
    const urgencyBoost =
      upcomingExam && daysUntil(upcomingExam.examDate) <= 10 ? 2 : 0;
    const weight = PRIORITY_WEIGHT[p] + urgencyBoost;
    for (let i = 0; i < weight; i++) {
      weightedPool.push(subj);
    }
  }

  const sessions: StudySession[] = [];
  const today = toISODate();
  const sessionDuration = Math.max(25, Math.min(60, Math.round(dailyTargetMinutes / 2)));

  for (let dayIdx = 0; dayIdx < daysToGenerate; dayIdx++) {
    const date = addDays(today, dayIdx);
    const sessionsPerDay = Math.max(1, Math.round(dailyTargetMinutes / sessionDuration));

    for (let slot = 0; slot < sessionsPerDay; slot++) {
      const subject = weightedPool[(dayIdx * 2 + slot) % weightedPool.length];
      const matchingDoc = documents.find((d) => d.subject === subject);
      const activityType = ACTIVITIES[(dayIdx + slot) % ACTIVITIES.length];
      const topic = matchingDoc
        ? `${matchingDoc.title} (${activityType})`
        : `${subject} Core ${activityType}`;

      sessions.push({
        id: generateId('plan'),
        date,
        subject,
        topic,
        durationMinutes: sessionDuration,
        activityType,
        completed: false,
      });
    }
  }

  return sessions;
}
