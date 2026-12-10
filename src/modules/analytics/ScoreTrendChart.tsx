import type { QuizAttempt } from '../../types';
import { Card } from '../../components';
import { formatShortDate } from '../../utils/dateUtils';

export function ScoreTrendChart({ attempts }: { attempts: QuizAttempt[] }) {
  const recent = [...attempts].slice(0, 8).reverse();

  return (
    <Card>
      <h3 style={{ marginBottom: '0.85rem' }}>Quiz Score Trend</h3>
      {recent.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>Complete a quiz to see your score progression.</p>
      ) : (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.75rem', height: 180, paddingTop: '1rem' }}>
          {recent.map((a) => (
            <div
              key={a.id}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.35rem',
                height: '100%',
                justifyContent: 'flex-end',
              }}
            >
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{a.percentage}%</span>
              <div
                style={{
                  width: '100%',
                  maxWidth: 44,
                  height: `${Math.max(12, a.percentage)}%`,
                  borderRadius: '8px 8px 0 0',
                  background: 'linear-gradient(180deg, var(--color-plum) 0%, var(--color-plum-light) 100%)',
                }}
                title={`${a.documentTitle}: ${a.percentage}%`}
              />
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                {formatShortDate(a.completedAt)}
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
