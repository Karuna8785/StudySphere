import type { CitationSnippet } from '../../types';
import { Card, Badge } from '../../components';

export function CitationDrawer({ citations }: { citations: CitationSnippet[] }) {
  if (citations.length === 0) return null;

  return (
    <Card variant="blush">
      <h4 style={{ marginBottom: '0.65rem' }}>Grounded Source Passages</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {citations.map((c) => (
          <div
            key={c.chunkId}
            style={{
              padding: '0.7rem',
              borderRadius: 'var(--radius-md)',
              background: '#fff',
              border: '1px solid var(--color-blush-border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
              <strong style={{ fontSize: '0.84rem' }}>{c.heading}</strong>
              <Badge variant="plum">Page {c.pageNumber}</Badge>
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{c.excerpt}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
