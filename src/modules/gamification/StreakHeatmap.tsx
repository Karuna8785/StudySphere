import { Card } from '../../components';
import { getLastNDays, formatShortDate } from '../../utils/dateUtils';

export function StreakHeatmap({ activeDates }: { activeDates: string[] }) {
  const days = getLastNDays(14);
  const activeSet = new Set(activeDates);

  return (
    <Card>
      <h3 style={{ marginBottom: '0.85rem' }}>14-Day Study Consistency</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '0.5rem' }}>
        {days.map((d) => {
          const active = activeSet.has(d);
          return (
            <div
              key={d}
              style={{
                padding: '0.65rem 0.4rem',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center',
                background: active ? 'var(--color-plum)' : 'var(--color-blush-light)',
                color: active ? 'var(--color-blush)' : 'var(--text-secondary)',
                border: '1px solid var(--color-blush-border)',
                fontSize: '0.75rem',
                fontWeight: 600,
              }}
            >
              {formatShortDate(d)}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
