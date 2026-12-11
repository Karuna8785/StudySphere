import { describe, it, expect } from 'vitest';
import { generateDocumentSummary } from '../src/services/summaryEngine';
import { SAMPLE_DOCUMENTS } from '../src/data/sampleMaterials';

describe('summaryEngine', () => {
  it('generates chapter summaries, definitions, and concepts', () => {
    const summary = generateDocumentSummary(SAMPLE_DOCUMENTS[0], 'detailed');
    expect(summary.chapters.length).toBeGreaterThan(0);
    expect(summary.importantPoints.length).toBeGreaterThan(0);
    expect(summary.definitions.length).toBeGreaterThan(0);
    expect(summary.concepts.length).toBeGreaterThan(0);
  });
});
