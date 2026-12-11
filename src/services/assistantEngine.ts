import type { StudyDocument, CitationSnippet } from '../types';
import { tokenize, splitSentences } from '../utils/textProcessing';

export interface AssistantReply {
  answer: string;
  citations: CitationSnippet[];
}

export function retrieveRelevantCitations(
  question: string,
  documents: StudyDocument[],
  topK = 3,
): CitationSnippet[] {
  const queryTokens = new Set(tokenize(question));
  const scored: CitationSnippet[] = [];

  for (const doc of documents) {
    for (const chunk of doc.chunks) {
      const chunkTokens = tokenize(`${chunk.heading} ${chunk.text}`);
      if (chunkTokens.length === 0) continue;

      let overlap = 0;
      for (const token of chunkTokens) {
        if (queryTokens.has(token)) overlap += 1;
      }

      if (overlap > 0) {
        const relevanceScore = overlap / Math.sqrt(chunkTokens.length);
        scored.push({
          chunkId: chunk.id,
          documentTitle: doc.title,
          pageNumber: chunk.pageNumber,
          heading: chunk.heading,
          excerpt: chunk.text.slice(0, 240) + (chunk.text.length > 240 ? '...' : ''),
          relevanceScore,
        });
      }
    }
  }

  return scored.sort((a, b) => b.relevanceScore - a.relevanceScore).slice(0, topK);
}

export function answerQuestionFromDocuments(
  question: string,
  documents: StudyDocument[],
): AssistantReply {
  if (documents.length === 0) {
    return {
      answer: 'Please upload or select a study document first so I can ground my answer in your materials.',
      citations: [],
    };
  }

  const citations = retrieveRelevantCitations(question, documents, 3);
  if (citations.length === 0) {
    return {
      answer:
        'I could not find a direct match for that question in the selected document(s). Try rephrasing with key terms from your notes or selecting another document.',
      citations: [],
    };
  }

  const queryTokens = new Set(tokenize(question));
  const matchedSentences: string[] = [];

  for (const doc of documents) {
    for (const chunk of doc.chunks) {
      if (!citations.some((c) => c.chunkId === chunk.id)) continue;
      const sentences = splitSentences(chunk.text);
      for (const s of sentences) {
        const sTokens = tokenize(s);
        const hits = sTokens.filter((t) => queryTokens.has(t)).length;
        if (hits > 0) {
          matchedSentences.push(s);
        }
      }
    }
  }

  const synthesized =
    matchedSentences.length > 0
      ? matchedSentences.slice(0, 3).join(' ')
      : citations[0].excerpt;

  const sourceList = citations
    .map((c) => `${c.documentTitle} (Page ${c.pageNumber} — ${c.heading})`)
    .join('; ');

  return {
    answer: `${synthesized}\n\nGrounded in: ${sourceList}.`,
    citations,
  };
}
