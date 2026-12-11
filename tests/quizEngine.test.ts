import { describe, it, expect } from 'vitest';
import { generateQuizFromDocument, evaluateAnswer } from '../src/services/quizEngine';
import { SAMPLE_DOCUMENTS } from '../src/data/sampleMaterials';

describe('quizEngine', () => {
  it('generates requested number of questions and evaluates answers', () => {
    const questions = generateQuizFromDocument(SAMPLE_DOCUMENTS[0], {
      documentId: SAMPLE_DOCUMENTS[0].id,
      difficulty: 'medium',
      count: 4,
      questionTypes: ['mcq', 'true-false'],
    });
    expect(questions).toHaveLength(4);
    expect(evaluateAnswer(questions[0], questions[0].correctAnswer)).toBe(true);
  });
});
