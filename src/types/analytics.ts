export interface SubjectPerformance {
  subject: string;
  averageScore: number;
  quizzesTaken: number;
  documentsCount: number;
  completedDocuments: number;
  flashcardMasteryRate: number;
}

export interface WeakArea {
  subject: string;
  reason: string;
  averageScore: number;
  recommendedAction: string;
}

export interface AnalyticsSnapshot {
  overallAverageScore: number;
  totalQuizzes: number;
  totalStudyMinutes: number;
  completedTopics: number;
  totalTopics: number;
  subjectPerformances: SubjectPerformance[];
  weakAreas: WeakArea[];
}
