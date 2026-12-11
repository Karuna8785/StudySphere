export type SpacedRepetitionRating = 'again' | 'hard' | 'good' | 'easy';

export interface Flashcard {
  id: string;
  documentId: string;
  subject: string;
  front: string;
  back: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewedAt?: string;
  mastered: boolean;
}

export interface FlashcardDeckStats {
  total: number;
  dueToday: number;
  mastered: number;
}
