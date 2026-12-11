export interface DocumentChunk {
  id: string;
  documentId: string;
  pageNumber: number;
  heading: string;
  text: string;
}

export interface StudyDocument {
  id: string;
  title: string;
  fileName: string;
  fileType: 'pdf' | 'txt' | 'md' | 'note';
  subject: string;
  uploadedAt: string;
  pageCount: number;
  wordCount: number;
  rawText: string;
  chunks: DocumentChunk[];
  completed: boolean;
}
