import type {
  StudyDocument,
  DocumentSummary,
  ChapterSummary,
  DefinitionItem,
  ConceptItem,
} from '../types';
import {
  splitSentences,
  computeTermFrequencies,
  scoreSentence,
} from '../utils/textProcessing';
import { generateId } from '../utils/idGenerator';

const DEFINITION_REGEX =
  /^([A-Z][A-Za-z0-9\s()-]{2,45}?)\s+(?:is defined as|refers to|is the|are defined as|means)\s+(.{15,220}[.!?]?)/i;

export function extractDefinitions(rawText: string): DefinitionItem[] {
  const sentences = splitSentences(rawText);
  const definitions: DefinitionItem[] = [];
  const seen = new Set<string>();

  for (const sentence of sentences) {
    const match = sentence.match(DEFINITION_REGEX);
    if (match) {
      const term = match[1].trim();
      const def = match[2].trim();
      const key = term.toLowerCase();
      if (!seen.has(key) && term.split(' ').length <= 6) {
        seen.add(key);
        definitions.push({ term, definition: def });
      }
    }
  }
  return definitions.slice(0, 12);
}

export function extractConcepts(rawText: string, docFreq: Map<string, number>): ConceptItem[] {
  const sortedTerms = Array.from(docFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const sentences = splitSentences(rawText);
  return sortedTerms.map(([term, count], index) => {
    const matchingSentence =
      sentences.find((s) => s.toLowerCase().includes(term)) ??
      `Appears ${count} times as a key topic in this study material.`;
    const capitalized = term.charAt(0).toUpperCase() + term.slice(1);
    return {
      name: capitalized,
      explanation: matchingSentence,
      importance: index < 5 ? 'core' : 'supporting',
    };
  });
}

export function generateDocumentSummary(
  doc: StudyDocument,
  detailLevel: 'concise' | 'detailed' = 'detailed',
): DocumentSummary {
  const docFreq = computeTermFrequencies(doc.rawText);
  const sentencesPerChapter = detailLevel === 'concise' ? 2 : 4;

  const chapters: ChapterSummary[] = doc.chunks.map((chunk) => {
    const sentences = splitSentences(chunk.text);
    const ranked = sentences
      .map((s) => ({ s, score: scoreSentence(s, docFreq) }))
      .sort((a, b) => b.score - a.score);

    const topSentences = ranked.slice(0, sentencesPerChapter).map((r) => r.s);
    const summaryText =
      topSentences.length > 0 ? topSentences.join(' ') : chunk.text.slice(0, 260);

    return {
      id: generateId('chap'),
      title: chunk.heading,
      summary: summaryText,
      keyTakeaways: ranked.slice(0, detailLevel === 'concise' ? 2 : 3).map((r) => r.s),
    };
  });

  const allSentences = splitSentences(doc.rawText);
  const importantPoints = allSentences
    .map((s) => ({ s, score: scoreSentence(s, docFreq) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, detailLevel === 'concise' ? 5 : 8)
    .map((item) => item.s);

  const definitions = extractDefinitions(doc.rawText);
  const concepts = extractConcepts(doc.rawText, docFreq);

  const overview =
    importantPoints.slice(0, 2).join(' ') ||
    `Summary of ${doc.title} (${doc.subject}) covering ${chapters.length} sections.`;

  return {
    documentId: doc.id,
    generatedAt: new Date().toISOString(),
    detailLevel,
    overview,
    chapters,
    importantPoints,
    definitions,
    concepts,
  };
}
