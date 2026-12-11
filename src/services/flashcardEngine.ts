import type { StudyDocument, Flashcard, SpacedRepetitionRating } from '../types';
import { extractDefinitions } from './summaryEngine';
import { splitSentences } from '../utils/textProcessing';
import { addDays, toISODate } from '../utils/dateUtils';
import { generateId } from '../utils/idGenerator';

export function generateFlashcardsFromDocument(doc: StudyDocument): Flashcard[] {
  const definitions = extractDefinitions(doc.rawText);
  const today = toISODate();

  if (definitions.length > 0) {
    return definitions.map((d) => ({
      id: generateId('fc'),
      documentId: doc.id,
      subject: doc.subject,
      front: `What is ${d.term}?`,
      back: d.definition,
      easeFactor: 2.5,
      intervalDays: 0,
      repetitions: 0,
      nextReviewDate: today,
      mastered: false,
    }));
  }

  const sentences = splitSentences(doc.rawText).slice(0, 6);
  return sentences.map((s, idx) => ({
    id: generateId('fc'),
    documentId: doc.id,
    subject: doc.subject,
    front: `${doc.title} — Key Point #${idx + 1}`,
    back: s,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    nextReviewDate: today,
    mastered: false,
  }));
}

/**
 * SM-2 Spaced Repetition algorithm
 */
export function applySpacedRepetition(
  card: Flashcard,
  rating: SpacedRepetitionRating,
  todayIso: string = toISODate(),
): Flashcard {
  const qualityMap: Record<SpacedRepetitionRating, number> = {
    again: 1,
    hard: 3,
    good: 4,
    easy: 5,
  };
  const q = qualityMap[rating];

  let repetitions = card.repetitions;
  let intervalDays = card.intervalDays;
  let easeFactor = card.easeFactor;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    repetitions += 1;
  }

  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)),
  );

  return {
    ...card,
    repetitions,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReviewDate: addDays(todayIso, intervalDays),
    lastReviewedAt: new Date().toISOString(),
    mastered: repetitions >= 3 && intervalDays >= 6,
  };
}
