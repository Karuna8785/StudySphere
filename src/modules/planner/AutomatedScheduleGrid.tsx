import { CheckCircle2, Circle } from 'lucide-react';
import type { StudySession } from '../../types';
import { Card, Badge } from '../../components';
import { formatShortDate } from '../../utils/dateUtils';

export function AutomatedScheduleGrid({
  sessions,
  onToggle,
}: {
  sessions: StudySession[];
  onToggle: (id: string) => void;
}) {
  return (
    <Card>
      <h3 style={{ marginBottom: '0.85rem' }}>Automated 7-Day Study Schedule</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {sessions.map((session) => (
          <div
            key={session.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 0.95rem',
              borderRadius: 'var(--radius-md)',
              background: session.completed ? 'var(--color-success-bg)' : 'var(--color-blush-light)',
              border: '1px solid var(--color-blush-border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button onClick={() => onToggle(session.id)} aria-label="Toggle session">
                {session.completed ? (
                  <CheckCircle2 size={20} color="var(--color-success)" />
                ) : (
                  <Circle size={20} color="var(--color-plum)" />
                )}
              </button>
              <div>
                <div style={{ fontWeight: 700, textDecoration: session.completed ? 'line-through' : 'none' }}>
                  {session.topic}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {formatShortDate(session.date)} • {session.subject} • {session.durationMinutes} min
                </div>
              </div>
            </div>
            <Badge variant={session.completed ? 'success' : 'plum'}>{session.activityType}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
