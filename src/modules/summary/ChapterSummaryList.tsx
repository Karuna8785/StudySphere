import type { ChapterSummary } from '../../types';
import { Card } from '../../components';

export function ChapterSummaryList({ chapters }: { chapters: ChapterSummary[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      {chapters.map((chapter) => (
        <Card key={chapter.id}>
          <h4 style={{ marginBottom: '0.45rem' }}>{chapter.title}</h4>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '0.65rem' }}>
            {chapter.summary}
          </p>
          {chapter.keyTakeaways.length > 0 && (
            <ul style={{ paddingLeft: '1.2rem', fontSize: '0.86rem', color: 'var(--text-primary)' }}>
              {chapter.keyTakeaways.map((pt, idx) => (
                <li key={idx} style={{ marginBottom: '0.25rem' }}>
                  {pt}
                </li>
              ))}
            </ul>
          )}
        </Card>
      ))}
    </div>
  );
}
