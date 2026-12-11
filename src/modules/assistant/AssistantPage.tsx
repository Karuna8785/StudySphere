import React, { useState } from 'react';
import { Send, MessageSquareText } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button, EmptyState } from '../../components';
import { MessageBubble } from './MessageBubble';
import { CitationDrawer } from './CitationDrawer';
import { SuggestedPrompts } from './SuggestedPrompts';
import { answerQuestionFromDocuments } from '../../services/assistantEngine';
import { askOptionalGemini } from '../../services/optionalLlmClient';

export function AssistantPage() {
  const { documents, threads, appendChatMessage, currentUser } = useStudySphere();
  const [scopeId, setScopeId] = useState<string>(documents[0]?.id ?? 'ALL');
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);

  if (documents.length === 0) {
    return (
      <EmptyState
        icon={<MessageSquareText size={24} />}
        title="Upload a document to chat"
        description="The AI Study Assistant grounds every answer in your uploaded PDFs and study notes."
      />
    );
  }

  const activeDocs =
    scopeId === 'ALL' ? documents : documents.filter((d) => d.id === scopeId);
  const thread = threads[scopeId] ?? { documentId: scopeId, messages: [] };
  const latestCitations =
    [...thread.messages].reverse().find((m) => m.citations && m.citations.length > 0)
      ?.citations ?? [];

  const handleAsk = async (questionText: string) => {
    const q = questionText.trim();
    if (!q || thinking) return;
    setInput('');
    appendChatMessage(scopeId, 'user', q);
    setThinking(true);

    try {
      const localReply = answerQuestionFromDocuments(q, activeDocs);
      const apiKey = currentUser?.preferences.geminiApiKey;

      if (apiKey && localReply.citations.length > 0) {
        const contextText = localReply.citations
          .map((c) => `[${c.documentTitle} p.${c.pageNumber}]: ${c.excerpt}`)
          .join('\n');
        const llmAnswer = await askOptionalGemini(
          apiKey,
          `Answer the student's question strictly using this context:\n${contextText}\n\nQuestion: ${q}`,
        );
        appendChatMessage(
          scopeId,
          'assistant',
          llmAnswer || localReply.answer,
          localReply.citations,
        );
      } else {
        appendChatMessage(scopeId, 'assistant', localReply.answer, localReply.citations);
      }
    } finally {
      setThinking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleAsk(input);
  };

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Card variant="blush">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
          <div>
            <h3>AI Study Assistant</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Ask questions and get answers grounded directly in your study materials.
            </p>
          </div>
          <select
            className="select"
            style={{ maxWidth: 320 }}
            value={scopeId}
            onChange={(e) => setScopeId(e.target.value)}
          >
            <option value="ALL">All Study Documents ({documents.length})</option>
            {documents.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title} ({d.subject})
              </option>
            ))}
          </select>
        </div>
      </Card>

      <div className="grid-2" style={{ gridTemplateColumns: latestCitations.length > 0 ? '2fr 1fr' : '1fr' }}>
        <Card style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minHeight: 420 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem', overflowY: 'auto', maxHeight: 420 }}>
            {thread.messages.length === 0 ? (
              <div style={{ padding: '1rem 0' }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                  Ask anything about your selected study materials, or try a starter prompt:
                </p>
                <SuggestedPrompts onSelect={(p) => void handleAsk(p)} />
              </div>
            ) : (
              thread.messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)
            )}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.6rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-blush-border)' }}>
            <input
              className="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question grounded in your notes..."
            />
            <Button type="submit" disabled={thinking || !input.trim()}>
              <Send size={15} /> {thinking ? 'Thinking...' : 'Ask'}
            </Button>
          </form>
        </Card>

        <CitationDrawer citations={latestCitations} />
      </div>
    </div>
  );
}
