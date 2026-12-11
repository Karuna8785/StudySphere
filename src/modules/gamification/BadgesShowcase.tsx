import { Award } from 'lucide-react';
import type { Badge as BadgeModel } from '../../types';
import { Card, Badge, ProgressBar } from '../../components';

export function BadgesShowcase({ badges }: { badges: BadgeModel[] }) {
  return (
    <div className="grid-3">
      {badges.map((b) => (
        <Card key={b.id} variant={b.unlocked ? 'blush' : 'default'}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <Award size={20} color="var(--color-plum)" />
            <Badge variant={b.unlocked ? 'plum' : 'warning'}>
              {b.unlocked ? 'Unlocked' : 'In Progress'}
            </Badge>
          </div>
          <h4 style={{ marginBottom: '0.25rem' }}>{b.title}</h4>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            {b.description}
          </p>
          <ProgressBar value={b.progress} max={b.target} />
        </Card>
      ))}
    </div>
  );
}
