import {
  FileText,
  Sparkles,
  HelpCircle,
  Layers,
  CalendarClock,
  Flame,
  ArrowRight,
  MessageSquareText,
} from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import { toISODate, daysUntil } from '../../utils/dateUtils';

export function DashboardOverview() {
  const {
    currentUser,
    documents,
    flashcards,
    analytics,
    gamification,
    exams,
    studySessions,
    setActiveModule,
  } = useStudySphere();

  const today = toISODate();
  const dueCards = flashcards.filter((c) => c.nextReviewDate <= today).length;
  const todaysSessions = studySessions.filter((s) => s.date === today);
  const nextExam = [...exams].sort((a, b) => a.examDate.localeCompare(b.examDate))[0];

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      <Card variant="plum">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <Badge>Welcome back, {currentUser?.name}</Badge>
            <h1 style={{ color: 'var(--color-blush)', marginTop: '0.5rem', fontSize: '1.75rem' }}>
              Your Personalized Study Command Center
            </h1>
            <p style={{ opacity: 0.88, marginTop: '0.35rem', maxWidth: 620 }}>
              Upload textbooks or PDFs, generate chapter summaries, quiz yourself, and stay on track for your upcoming exams.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <Button variant="secondary" onClick={() => setActiveModule('documents')}>
              <FileText size={16} /> Upload Material
            </Button>
            <Button
              variant="ghost"
              style={{ color: 'var(--color-blush)', border: '1px solid rgba(247,213,220,0.35)' }}
              onClick={() => setActiveModule('assistant')}
            >
              <MessageSquareText size={16} /> Ask AI Assistant
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid-4">
        <Card variant="blush">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Study Materials</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.25rem 0' }}>{documents.length}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {analytics.completedTopics} topics completed
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Quiz Average</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.25rem 0' }}>
            {analytics.overallAverageScore}%
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Across {analytics.totalQuizzes} completed quizzes
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Flashcards Due</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.25rem 0' }}>{dueCards}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {flashcards.filter((f) => f.mastered).length} / {flashcards.length} mastered
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Daily Streak & XP</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.25rem 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Flame size={22} /> {gamification.currentStreak}d
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{gamification.points} learning points</div>
        </Card>
      </div>

      <div className="grid-2">
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
            <h3>Today&apos;s Study Plan</h3>
            <Button size="sm" variant="secondary" onClick={() => setActiveModule('planner')}>
              Open Planner <ArrowRight size={14} />
            </Button>
          </div>
          {todaysSessions.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No sessions scheduled for today. Generate a plan in Study Planner.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {todaysSessions.map((s) => (
                <div
                  key={s.id}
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
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{s.topic}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {s.subject} • {s.durationMinutes} min
                    </div>
                  </div>
                  <Badge variant={s.completed ? 'success' : 'blush'}>
                    {s.completed ? 'Done' : s.activityType}
                  </Badge>
                </div>
              ))}
            </div>
          )}
          {nextExam && (
            <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid var(--color-blush-border)' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                Next Exam: {nextExam.examTitle} ({Math.max(0, daysUntil(nextExam.examDate))} days left)
              </div>
            </div>
          )}
        </Card>

        <Card>
          <h3 style={{ marginBottom: '0.85rem' }}>Quick Launch AI Tools</h3>
          <div className="grid-2" style={{ gap: '0.75rem' }}>
            <Button variant="secondary" onClick={() => setActiveModule('summary')}>
              <Sparkles size={16} /> Generate Summary
            </Button>
            <Button variant="secondary" onClick={() => setActiveModule('quiz')}>
              <HelpCircle size={16} /> Start AI Quiz
            </Button>
            <Button variant="secondary" onClick={() => setActiveModule('flashcards')}>
              <Layers size={16} /> Review Flashcards
            </Button>
            <Button variant="secondary" onClick={() => setActiveModule('planner')}>
              <CalendarClock size={16} /> Exam Schedule
            </Button>
          </div>
          <div style={{ marginTop: '1.15rem' }}>
            <ProgressBar
              value={analytics.completedTopics}
              max={Math.max(analytics.totalTopics, 1)}
              label="Document Completion Progress"
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
