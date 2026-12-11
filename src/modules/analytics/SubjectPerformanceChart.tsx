import type { SubjectPerformance } from '../../types';
import { Card, ProgressBar } from '../../components';

export function SubjectPerformanceChart({ subjects }: { subjects: SubjectPerformance[] }) {
  return (
    <Card>
      <h3 style={{ marginBottom: '0.85rem' }}>Subject-wise Performance</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        {subjects.map((s) => (
          <div key={s.subject}>
            <ProgressBar
              value={s.averageScore}
              max={100}
              label={`${s.subject} (${s.quizzesTaken} quizzes • ${s.flashcardMasteryRate}% cards mastered)`}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
