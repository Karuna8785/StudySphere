import { CheckCircle2, Circle } from 'lucide-react';
import type { Milestone } from '../../types';
import { Card, Badge } from '../../components';

export function MilestonesTracker({ milestones, points }: { milestones: Milestone[]; points: number }) {
  return (
    <Card>
      <h3 style={{ marginBottom: '0.85rem' }}>Learning Milestones ({points} XP)</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {milestones.map((m) => (
          <div
            key={m.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.7rem 0.9rem',
              borderRadius: 'var(--radius-md)',
              background: m.reached ? 'var(--color-blush)' : 'var(--color-blush-light)',
              border: '1px solid var(--color-blush-border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              {m.reached ? <CheckCircle2 size={18} color="var(--color-plum)" /> : <Circle size={18} />}
              <div>
                <div style={{ fontWeight: 700 }}>{m.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{m.rewardText}</div>
              </div>
            </div>
            <Badge variant={m.reached ? 'plum' : 'blush'}>{m.pointsRequired} XP</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
