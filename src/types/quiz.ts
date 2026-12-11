export type QuestionType = 'mcq' | 'true-false' | 'short-answer';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  sourcePage?: number;
}

export interface QuizConfig {
  documentId: string;
  questionTypes: QuestionType[];
  difficulty: DifficultyLevel;
  count: number;
}

export interface QuizAttempt {
  id: string;
  documentId: string;
  documentTitle: string;
  subject: string;
  difficulty: DifficultyLevel;
  questions: QuizQuestion[];
  userAnswers: Record<string, string>;
  score: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds: number;
  completedAt: string;
}
