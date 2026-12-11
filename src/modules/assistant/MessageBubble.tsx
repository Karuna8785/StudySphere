import type { ChatMessage } from '../../types';
import { Badge } from '../../components';

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isUser ? 'flex-end' : 'flex-start',
        gap: '0.35rem',
      }}
    >
      <div
        style={{
          maxWidth: '82%',
          padding: '0.85rem 1.05rem',
          borderRadius: 'var(--radius-lg)',
          background: isUser ? 'var(--color-plum)' : 'var(--color-blush-light)',
          color: isUser ? 'var(--color-blush)' : 'var(--color-plum)',
          border: isUser ? 'none' : '1px solid var(--color-blush-border)',
          whiteSpace: 'pre-wrap',
          fontSize: '0.92rem',
        }}
      >
        {message.content}
      </div>

      {message.citations && message.citations.length > 0 && (
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', maxWidth: '82%' }}>
          {message.citations.map((c) => (
            <Badge key={c.chunkId}>
              {c.documentTitle} • p.{c.pageNumber}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
