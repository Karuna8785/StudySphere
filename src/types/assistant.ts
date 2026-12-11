export interface CitationSnippet {
  chunkId: string;
  documentTitle: string;
  pageNumber: number;
  heading: string;
  excerpt: string;
  relevanceScore: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  citations?: CitationSnippet[];
}

export interface AssistantThread {
  documentId: string;
  messages: ChatMessage[];
}
