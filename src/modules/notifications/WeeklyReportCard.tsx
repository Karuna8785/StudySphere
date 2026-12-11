import type { WeeklyReport } from '../../types';
import { Card } from '../../components';

export function WeeklyReportCard({ report }: { report: WeeklyReport }) {
  return (
    <Card variant="blush">
      <h3 style={{ marginBottom: '0.35rem' }}>Weekly Learning Report</h3>
      <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        {report.weekStart} to {report.weekEnd}
      </p>

      <div className="grid-3">
        <Card>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Quizzes Completed</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{report.quizzesCompleted}</div>
        </Card>
        <Card>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Average Score</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{report.averageQuizScore}%</div>
        </Card>
        <Card>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Flashcards Reviewed</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{report.flashcardsReviewed}</div>
        </Card>
      </div>

      <div style={{ marginTop: '0.9rem', fontSize: '0.88rem' }}>
        <strong>Top Subject:</strong> {report.topSubject} • <strong>Focus Next:</strong> {report.focusSubject}
      </div>
    </Card>
  );
}
