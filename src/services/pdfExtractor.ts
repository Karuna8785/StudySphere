import type { DocumentChunk } from '../types';
import { countWords } from '../utils/textProcessing';
import { generateId } from '../utils/idGenerator';

export interface ExtractedDocumentData {
  rawText: string;
  pageCount: number;
  wordCount: number;
  chunks: DocumentChunk[];
}

export function chunkTextIntoSections(documentId: string, rawText: string, pageCountHint = 1): DocumentChunk[] {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const sections: { heading: string; body: string[] }[] = [];
  let currentHeading = 'Section 1: Overview';
  let currentBody: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    const isMarkdownHeading = /^#{1,3}\s+/.test(trimmed);
    const isChapterLine = /^(chapter|unit|module|section|topic)\s+\d+/i.test(trimmed);
    if (isMarkdownHeading || isChapterLine) {
      if (currentBody.join(' ').trim().length > 0) {
        sections.push({ heading: currentHeading, body: currentBody });
      }
      currentHeading = trimmed.replace(/^#+\s*/, '');
      currentBody = [];
    } else if (trimmed.length > 0) {
      currentBody.push(trimmed);
    }
  }

  if (currentBody.join(' ').trim().length > 0) {
    sections.push({ heading: currentHeading, body: currentBody });
  }

  if (sections.length === 0) {
    return [
      {
        id: generateId('chunk'),
        documentId,
        pageNumber: 1,
        heading: 'Document Content',
        text: rawText.trim(),
      },
    ];
  }

  return sections.map((sec, idx) => ({
    id: generateId('chunk'),
    documentId,
    pageNumber: Math.min(pageCountHint > 1 ? idx + 1 : idx + 1, Math.max(pageCountHint, sections.length)),
    heading: sec.heading,
    text: sec.body.join(' '),
  }));
}

export async function extractDocumentFromFile(
  file: File,
  documentId: string,
): Promise<ExtractedDocumentData> {
  const lower = file.name.toLowerCase();

  if (lower.endsWith('.pdf')) {
    const pdfjs = await import('pdfjs-dist');
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.min.mjs',
      import.meta.url,
    ).toString();

    const buffer = await file.arrayBuffer();
    const pdf = await pdfjs.getDocument({ data: buffer }).promise;
    const chunks: DocumentChunk[] = [];
    const pagesText: string[] = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();

      if (pageText) {
        pagesText.push(`# Page ${pageNum}\n${pageText}`);
        chunks.push({
          id: generateId('chunk'),
          documentId,
          pageNumber: pageNum,
          heading: `Page ${pageNum}`,
          text: pageText,
        });
      }
    }

    const rawText = pagesText.join('\n\n') || 'No selectable text found in PDF.';
    return {
      rawText,
      pageCount: pdf.numPages,
      wordCount: countWords(rawText),
      chunks: chunks.length > 0 ? chunks : chunkTextIntoSections(documentId, rawText, pdf.numPages),
    };
  }

  const text = await file.text();
  const chunks = chunkTextIntoSections(documentId, text);
  return {
    rawText: text,
    pageCount: Math.max(1, chunks.length),
    wordCount: countWords(text),
    chunks,
  };
}
