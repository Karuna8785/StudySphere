import { describe, it, expect } from 'vitest';
import { answerQuestionFromDocuments } from '../src/services/assistantEngine';
import { SAMPLE_DOCUMENTS } from '../src/data/sampleMaterials';

describe('assistantEngine', () => {
  it('retrieves grounded citations for a document question', () => {
    const reply = answerQuestionFromDocuments('Where does Glycolysis occur?', SAMPLE_DOCUMENTS);
    expect(reply.citations.length).toBeGreaterThan(0);
    expect(reply.answer.toLowerCase()).toContain('glycolysis');
  });
});
