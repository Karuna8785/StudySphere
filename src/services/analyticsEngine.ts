import type {
  StudyDocument,
  QuizAttempt,
  Flashcard,
  AnalyticsSnapshot,
  SubjectPerformance,
  WeakArea,
} from '../types';

export function computeAnalyticsSnapshot(
  documents: StudyDocument[],
  attempts: QuizAttempt[],
  flashcards: Flashcard[],
  totalStudyMinutes: number,
): AnalyticsSnapshot {
  const subjects = Array.from(
    new Set([
      ...documents.map((d) => d.subject),
      ...attempts.map((a) => a.subject),
      ...flashcards.map((f) => f.subject),
    ]),
  );

  const subjectPerformances: SubjectPerformance[] = subjects.map((subject) => {
    const subjDocs = documents.filter((d) => d.subject === subject);
    const subjAttempts = attempts.filter((a) => a.subject === subject);
    const subjCards = flashcards.filter((f) => f.subject === subject);

    const averageScore =
      subjAttempts.length > 0
        ? Math.round(
            subjAttempts.reduce((sum, a) => sum + a.percentage, 0) / subjAttempts.length,
          )
        : 0;

    const flashcardMasteryRate =
      subjCards.length > 0
        ? Math.round(
            (subjCards.filter((c) => c.mastered).length / subjCards.length) * 100,
          )
        : 0;

    return {
      subject,
      averageScore,
      quizzesTaken: subjAttempts.length,
      documentsCount: subjDocs.length,
      completedDocuments: subjDocs.filter((d) => d.completed).length,
      flashcardMasteryRate,
    };
  });

  const weakAreas: WeakArea[] = subjectPerformances
    .filter((s) => (s.quizzesTaken > 0 && s.averageScore < 75) || s.quizzesTaken === 0)
    .map((s) => ({
      subject: s.subject,
      averageScore: s.averageScore,
      reason:
        s.quizzesTaken === 0
          ? 'No quizzes attempted yet for this subject.'
          : `Average quiz score is ${s.averageScore}%, below the 75% mastery target.`,
      recommendedAction:
        s.quizzesTaken === 0
          ? `Take an Easy/Medium quiz on ${s.subject} to establish a baseline.`
          : `Review ${s.subject} flashcards and retake a Medium quiz.`,
    }));

  const overallAverageScore =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length,
        )
      : 0;

  return {
    overallAverageScore,
    totalQuizzes: attempts.length,
    totalStudyMinutes,
    completedTopics: documents.filter((d) => d.completed).length,
    totalTopics: documents.length,
    subjectPerformances,
    weakAreas,
  };
}
