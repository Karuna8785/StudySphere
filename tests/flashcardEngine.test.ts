import { describe, it, expect } from 'vitest';
import { generateFlashcardsFromDocument, applySpacedRepetition } from '../src/services/flashcardEngine';
import { SAMPLE_DOCUMENTS } from '../src/data/sampleMaterials';

describe('flashcardEngine', () => {
  it('applies SM-2 spaced repetition intervals', () => {
    const cards = generateFlashcardsFromDocument(SAMPLE_DOCUMENTS[0]);
    expect(cards.length).toBeGreaterThan(0);
    const updated1 = applySpacedRepetition(cards[0], 'good', '2026-12-10');
    expect(updated1.intervalDays).toBe(1);
    const updated2 = applySpacedRepetition(updated1, 'easy', '2026-12-11');
    expect(updated2.intervalDays).toBe(6);
  });
});
