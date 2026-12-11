import { AlertTriangle } from 'lucide-react';
import type { WeakArea } from '../../types';
import { Card, Button, Badge } from '../../components';

export function WeakAreasPanel({
  weakAreas,
  onPractice,
}: {
  weakAreas: WeakArea[];
  onPractice: () => void;
}) {
  return (
    <Card variant="blush">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <AlertTriangle size={18} /> Identified Weak Areas
        </h3>
        <Button size="sm" onClick={onPractice}>Practice Now</Button>
      </div>

      {weakAreas.length === 0 ? (
        <p style={{ color: 'var(--color-success)', fontWeight: 600 }}>
          Great job! All subjects are currently above the 75% mastery threshold.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {weakAreas.map((w) => (
            <div
              key={w.subject}
              style={{
                padding: '0.75rem 0.95rem',
                borderRadius: 'var(--radius-md)',
                background: '#fff',
                border: '1px solid var(--color-blush-border)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <strong>{w.subject}</strong>
                <Badge variant="warning">{w.averageScore}% avg</Badge>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{w.reason}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-plum)', marginTop: '0.25rem', fontWeight: 600 }}>
                Tip: {w.recommendedAction}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
