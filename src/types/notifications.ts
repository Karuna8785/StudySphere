export type NotificationCategory = 'reminder' | 'revision' | 'exam' | 'achievement';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  createdAt: string;
  read: boolean;
  actionModule?: string;
}

export interface WeeklyReport {
  weekStart: string;
  weekEnd: string;
  quizzesCompleted: number;
  averageQuizScore: number;
  flashcardsReviewed: number;
  studyMinutesLogged: number;
  currentStreak: number;
  topSubject: string;
  focusSubject: string;
}
