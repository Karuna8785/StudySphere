import React, { useState } from 'react';
import type { PriorityLevel } from '../../types';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button, Badge } from '../../components';

export function SubjectPrioritiesPanel() {
  const { priorities, upsertSubjectPriority } = useStudySphere();
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState<PriorityLevel>('high');
  const [weeklyHoursTarget, setWeeklyHoursTarget] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    upsertSubjectPriority({ subject: subject.trim(), priority, weeklyHoursTarget });
    setSubject('');
  };

  return (
    <Card>
      <h3 style={{ marginBottom: '0.85rem' }}>Subject Priorities</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1rem' }}>
        {priorities.map((p) => (
          <div
            key={p.subject}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.65rem 0.85rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-blush-light)',
              border: '1px solid var(--color-blush-border)',
            }}
          >
            <div>
              <strong>{p.subject}</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
                {p.weeklyHoursTarget} hrs/week
              </span>
            </div>
            <Badge variant={p.priority === 'high' ? 'danger' : p.priority === 'medium' ? 'warning' : 'blush'}>
              {p.priority.toUpperCase()}
            </Badge>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <input
          className="input"
          style={{ flex: 1, minWidth: 130 }}
          placeholder="Subject name"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />
        <select
          className="select"
          style={{ width: 120 }}
          value={priority}
          onChange={(e) => setPriority(e.target.value as PriorityLevel)}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <input
          type="number"
          min={1}
          max={40}
          className="input"
          style={{ width: 85 }}
          value={weeklyHoursTarget}
          onChange={(e) => setWeeklyHoursTarget(Number(e.target.value))}
        />
        <Button type="submit" size="sm">Save</Button>
      </form>
    </Card>
  );
}
