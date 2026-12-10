import { useStudySphere } from '../../hooks/useStudySphere';
import { Card } from '../../components';
import { ScoreTrendChart } from './ScoreTrendChart';
import { SubjectPerformanceChart } from './SubjectPerformanceChart';
import { WeakAreasPanel } from './WeakAreasPanel';

export function AnalyticsPage() {
  const { analytics, quizAttempts, setActiveModule } = useStudySphere();

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="grid-4">
        <Card variant="blush">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Overall Average</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800 }}>{analytics.overallAverageScore}%</div>
        </Card>
        <Card>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Quizzes Taken</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800 }}>{analytics.totalQuizzes}</div>
        </Card>
        <Card>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Completed Topics</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800 }}>
            {analytics.completedTopics} / {analytics.totalTopics}
          </div>
        </Card>
        <Card>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Study Time</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800 }}>{analytics.totalStudyMinutes}m</div>
        </Card>
      </div>

      <div className="grid-2">
        <ScoreTrendChart attempts={quizAttempts} />
        <SubjectPerformanceChart subjects={analytics.subjectPerformances} />
      </div>

      <WeakAreasPanel weakAreas={analytics.weakAreas} onPractice={() => setActiveModule('quiz')} />
    </div>
  );
}
