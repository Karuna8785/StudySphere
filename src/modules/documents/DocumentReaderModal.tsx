import type { StudyDocument } from '../../types';
import { Modal, Badge } from '../../components';

export function DocumentReaderModal({
  document,
  onClose,
}: {
  document: StudyDocument | null;
  onClose: () => void;
}) {
  if (!document) return null;

  return (
    <Modal open={Boolean(document)} onClose={onClose} title={document.title}>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <Badge variant="plum">{document.subject}</Badge>
        <Badge>{document.pageCount} pages</Badge>
        <Badge>{document.wordCount} words</Badge>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {document.chunks.map((chunk) => (
          <div
            key={chunk.id}
            style={{
              padding: '0.85rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-blush-light)',
              border: '1px solid var(--color-blush-border)',
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.3rem' }}>
              {chunk.heading} (Page {chunk.pageNumber})
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>
              {chunk.text}
            </p>
          </div>
        ))}
      </div>
    </Modal>
  );
}
