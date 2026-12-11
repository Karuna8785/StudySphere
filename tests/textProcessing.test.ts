import { describe, it, expect } from 'vitest';
import { splitSentences, tokenize, countWords } from '../src/utils/textProcessing';

describe('textProcessing utilities', () => {
  it('splits sentences cleanly', () => {
    const res = splitSentences('Cellular respiration produces ATP. Glycolysis occurs in the cytoplasm!');
    expect(res).toHaveLength(2);
  });

  it('tokenizes and removes stopwords', () => {
    const tokens = tokenize('The mitochondria is the powerhouse of the cell.');
    expect(tokens).toContain('mitochondria');
    expect(tokens).not.toContain('the');
  });

  it('counts words accurately', () => {
    expect(countWords('StudySphere helps students learn faster')).toBe(5);
  });
});
