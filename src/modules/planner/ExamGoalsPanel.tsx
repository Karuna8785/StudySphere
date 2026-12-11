import React, { useState } from 'react';
import { Trash2, Calendar } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button, Badge } from '../../components';
import { daysUntil } from '../../utils/dateUtils';

export function ExamGoalsPanel() {
  const { exams, addExamGoal, deleteExamGoal } = useStudySphere();
  const [subject, setSubject] = useState('');
  const [examTitle, setExamTitle] = useState('');
  const [examDate, setExamDate] = useState('');
  const [targetScore, setTargetScore] = useState(90);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !examTitle.trim() || !examDate) return;
    addExamGoal({ subject: subject.trim(), examTitle: examTitle.trim(), examDate, targetScore });
    setSubject('');
    setExamTitle('');
    setExamDate('');
  };

  return (
    <Card>
      <h3 style={{ marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        <Calendar size={18} /> Examination Countdowns
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1rem' }}>
        {exams.map((ex) => {
          const left = daysUntil(ex.examDate);
          return (
            <div
              key={ex.id}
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
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{ex.examTitle}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {ex.subject} • {ex.examDate} • Target {ex.targetScore}%
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Badge variant={left <= 7 ? 'danger' : 'plum'}>
                  {left >= 0 ? `${left}d left` : 'Passed'}
                </Badge>
                <button className="btn btn-ghost btn-sm" onClick={() => deleteExamGoal(ex.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div className="grid-2" style={{ gap: '0.6rem' }}>
          <input className="input" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} required />
          <input className="input" placeholder="Exam Title" value={examTitle} onChange={(e) => setExamTitle(e.target.value)} required />
        </div>
        <div className="grid-2" style={{ gap: '0.6rem' }}>
          <input type="date" className="input" value={examDate} onChange={(e) => setExamDate(e.target.value)} required />
          <input type="number" min={50} max={100} className="input" value={targetScore} onChange={(e) => setTargetScore(Number(e.target.value))} />
        </div>
        <Button type="submit" size="sm">Add Exam Date</Button>
      </form>
    </Card>
  );
}
