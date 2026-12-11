const STOP_WORDS = new Set([
  'the', 'is', 'in', 'at', 'of', 'on', 'and', 'a', 'an', 'to', 'for', 'with',
  'by', 'as', 'that', 'this', 'from', 'are', 'was', 'were', 'be', 'been',
  'being', 'it', 'its', 'or', 'into', 'such', 'which', 'also', 'can', 'may',
  'more', 'most', 'per', 'each', 'all', 'about', 'their', 'these', 'those',
]);

export function splitSentences(text: string): string[] {
  return text
    .replace(/\r\n/g, '\n')
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.replace(/^#+\s*/, '').trim())
    .filter((s) => s.length > 20);
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

export function computeTermFrequencies(text: string): Map<string, number> {
  const freq = new Map<string, number>();
  for (const token of tokenize(text)) {
    freq.set(token, (freq.get(token) ?? 0) + 1);
  }
  return freq;
}

export function scoreSentence(sentence: string, docFreq: Map<string, number>): number {
  const tokens = tokenize(sentence);
  if (tokens.length === 0) return 0;
  let total = 0;
  for (const t of tokens) {
    total += docFreq.get(t) ?? 0;
  }
  const lengthBonus = Math.min(tokens.length / 12, 1.4);
  return (total / tokens.length) * lengthBonus;
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
