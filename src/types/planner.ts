export type PriorityLevel = 'high' | 'medium' | 'low';

export interface ExamGoal {
  id: string;
  subject: string;
  examTitle: string;
  examDate: string;
  targetScore: number;
}

export interface SubjectPriority {
  subject: string;
  priority: PriorityLevel;
  weeklyHoursTarget: number;
}

export interface StudySession {
  id: string;
  date: string;
  subject: string;
  topic: string;
  durationMinutes: number;
  activityType: 'reading' | 'quiz' | 'flashcards' | 'revision';
  completed: boolean;
}

export interface StudyPlanConfig {
  dailyTargetMinutes: number;
  daysToGenerate: number;
}
