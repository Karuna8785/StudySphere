export interface ChapterSummary {
  id: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
}

export interface DefinitionItem {
  term: string;
  definition: string;
}

export interface ConceptItem {
  name: string;
  explanation: string;
  importance: 'core' | 'supporting';
}

export interface DocumentSummary {
  documentId: string;
  generatedAt: string;
  detailLevel: 'concise' | 'detailed';
  overview: string;
  chapters: ChapterSummary[];
  importantPoints: string[];
  definitions: DefinitionItem[];
  concepts: ConceptItem[];
}
