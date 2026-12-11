import type { ConceptItem } from '../../types';
import { Card, Badge } from '../../components';

export function KeyConceptsPanel({ concepts }: { concepts: ConceptItem[] }) {
  return (
    <div className="grid-2">
      {concepts.map((c) => (
        <Card key={c.name}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <h4>{c.name}</h4>
            <Badge variant={c.importance === 'core' ? 'plum' : 'blush'}>
              {c.importance === 'core' ? 'Core Concept' : 'Supporting'}
            </Badge>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{c.explanation}</p>
        </Card>
      ))}
    </div>
  );
}
