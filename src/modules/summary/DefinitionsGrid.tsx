import type { DefinitionItem } from '../../types';
import { Card, Badge } from '../../components';

export function DefinitionsGrid({ definitions }: { definitions: DefinitionItem[] }) {
  if (definitions.length === 0) {
    return (
      <Card>
        <p style={{ color: 'var(--text-secondary)' }}>
          No explicit definitions detected in this document. Try a document with &quot;X is defined as...&quot; or &quot;X refers to...&quot; phrasing.
        </p>
      </Card>
    );
  }

  return (
    <div className="grid-2">
      {definitions.map((item) => (
        <Card key={item.term} variant="blush">
          <Badge variant="plum">{item.term}</Badge>
          <p style={{ marginTop: '0.55rem', fontSize: '0.9rem' }}>{item.definition}</p>
        </Card>
      ))}
    </div>
  );
}
